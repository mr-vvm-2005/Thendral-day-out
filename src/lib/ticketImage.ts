import QRCode from 'qrcode';

export interface TicketImageParams {
  bookingId: string;
  customerName: string;
  customerPhone?: string;
  bookingDate: string;
  amount: number;
  advanceAmount?: number;
  paidAmount?: number;
  bookingStatus: string;
  paymentStatus: string;
  paymentMethod?: string;
  paymentReference?: string;
  qrCodeUrl?: string;
  verifyUrl?: string;
  location?: string;
  phone?: string;
}

/**
 * Helper to load an image safely into HTMLImageElement
 */
function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Draw an image using CSS object-fit: cover behavior
 */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  alignY = 0.5
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = dw / dh;
  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    // Source is wider than destination box — crop sides
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    // Source is taller than destination box — crop top/bottom
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) * alignY;
  }

  ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
}

/**
 * Draw crisp vector phone handset icon matching the reference ticket pill
 */
function drawPhoneIcon(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string) {
  ctx.save();
  ctx.translate(cx, cy);
  const scale = size / 24;
  ctx.scale(scale, scale);
  ctx.translate(-12, -12);
  ctx.fillStyle = color;

  const path = new Path2D(
    'M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z'
  );
  ctx.fill(path);
  ctx.restore();
}

/**
 * Draw realistic barcode lines matching the reference ticket stub
 */
function drawBarcode(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number) {
  ctx.save();
  ctx.fillStyle = '#072b4a';
  const pattern = [
    2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3,
    1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1,
  ];
  const totalUnits = pattern.reduce((acc, v) => acc + v, 0);
  const unitW = width / totalUnits;
  let curX = x;
  for (let i = 0; i < pattern.length; i++) {
    const barW = pattern[i] * unitW;
    if (i % 2 === 0) {
      ctx.fillRect(curX, y, barW, height);
    }
    curX += barW;
  }
  ctx.restore();
}

/**
 * Helper to draw rounded rectangle
 */
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | { tl: number; tr: number; br: number; bl: number }
) {
  let tl = 0;
  let tr = 0;
  let br = 0;
  let bl = 0;
  if (typeof r === 'number') {
    tl = tr = br = bl = r;
  } else {
    tl = r.tl;
    tr = r.tr;
    br = r.br;
    bl = r.bl;
  }

  ctx.beginPath();
  ctx.moveTo(x + tl, y);
  ctx.lineTo(x + w - tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + tr);
  ctx.lineTo(x + w, y + h - br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
  ctx.lineTo(x + bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - bl);
  ctx.lineTo(x, y + tl);
  ctx.quadraticCurveTo(x, y, x + tl, y);
  ctx.closePath();
}

/**
 * Date formatter (e.g. "26 Dec 2026")
 */
function formatDate(dateStr: string): string {
  try {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
}

/**
 * Draw text with subtle tracking (letter-spacing) fallback across browsers
 */
function fillTextSpaced(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  spacing: number,
  align: 'left' | 'center' = 'left'
) {
  if (!spacing) {
    ctx.textAlign = align;
    ctx.fillText(text, x, y);
    return;
  }

  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0) + spacing * (chars.length - 1);

  let curX = align === 'center' ? x - totalWidth / 2 : x;
  ctx.textAlign = 'left';
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], curX, y);
    curX += widths[i] + spacing;
  }
}

/**
 * Draw text truncated with ellipsis if wider than maxWidth
 */
function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let clipped = text;
  while (clipped.length > 3 && ctx.measureText(`${clipped}…`).width > maxWidth) {
    clipped = clipped.slice(0, -1);
  }
  return `${clipped}…`;
}

/**
 * Generate a high-resolution horizontal event pass PNG matching the official Thendral Day Out ticket design
 */
export async function generateTicketImage(params: TicketImageParams): Promise<string> {
  // Ensure web fonts (Plus Jakarta Sans / Outfit) are loaded before drawing to canvas
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback fonts
    }
  }

  // Logical design space 1200 × 520, exported at 1.5x (1800 × 780) for ultra-crisp rendering
  const scale = 1.5;
  const width = 1200;
  const height = 520;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context not available');

  ctx.scale(scale, scale);

  // Outer canvas background (crisp subtle off-white so frame and notches stand out cleanly)
  const canvasBg = '#f8fafc';
  ctx.fillStyle = canvasBg;
  ctx.fillRect(0, 0, width, height);

  // Outer Ticket Card Dimensions
  const cardX = 20;
  const cardY = 18;
  const cardW = width - 40; // 1160
  const cardH = height - 36; // 484
  const cardRadius = 24;

  // Outer Frame (Deep Navy #072b4a) with subtle drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(7, 43, 74, 0.16)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#072b4a';
  roundRect(ctx, cardX, cardY, cardW, cardH, cardRadius);
  ctx.fill();
  ctx.restore();

  // Inner ticket body (Pure White #ffffff, inset 8px)
  const borderW = 8;
  const innerX = cardX + borderW; // 28
  const innerY = cardY + borderW; // 26
  const innerW = cardW - borderW * 2; // 1144
  const innerH = cardH - borderW * 2; // 468
  const innerRadius = cardRadius - 7; // 17

  ctx.save();
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, innerX, innerY, innerW, innerH, innerRadius);
  ctx.fill();
  ctx.restore();

  // Load visual assets in parallel
  const [splashBgImg, logoImg] = await Promise.all([
    loadImage('/images/ticket-splash-bg.jpg'),
    loadImage('/images/ticket-logo.png'),
  ]);
  const fallbackLogo = logoImg || (await loadImage('/images/logo.png'));

  // ──────────────────────────────────────────────────────────────
  // LEFT PANEL: Branded Sky, Tropical Leaves & Splashing Water
  // ──────────────────────────────────────────────────────────────
  const panelW = 296;
  const panelH = innerH;

  ctx.save();
  roundRect(ctx, innerX, innerY, panelW, panelH, {
    tl: innerRadius,
    tr: 0,
    br: 0,
    bl: innerRadius,
  });
  ctx.clip();

  if (splashBgImg) {
    drawCoverImage(ctx, splashBgImg, innerX, innerY, panelW, panelH, 0.5);
  } else {
    const pGrad = ctx.createLinearGradient(innerX, innerY, innerX, innerY + panelH);
    pGrad.addColorStop(0, '#bfe8fb');
    pGrad.addColorStop(0.55, '#f2fbff');
    pGrad.addColorStop(0.75, '#59c7ec');
    pGrad.addColorStop(1, '#0284c7');
    ctx.fillStyle = pGrad;
    ctx.fillRect(innerX, innerY, panelW, panelH);
  }

  // Soft white radial halo behind the logo so text and emblem pop vibrantly against sky
  const glowCenterX = innerX + panelW / 2;
  const glowCenterY = innerY + 195;
  const logoGlow = ctx.createRadialGradient(
    glowCenterX,
    glowCenterY,
    20,
    glowCenterX,
    glowCenterY,
    155
  );
  logoGlow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  logoGlow.addColorStop(0.65, 'rgba(255, 255, 255, 0.25)');
  logoGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = logoGlow;
  ctx.fillRect(innerX, innerY, panelW, panelH);

  // Ensure centered logo fits nicely inside the bright sky gap
  if (fallbackLogo) {
    const aspect = fallbackLogo.naturalWidth / fallbackLogo.naturalHeight;
    const drawW = 266;
    const drawH = drawW / aspect;
    const drawX = innerX + (panelW - drawW) / 2;
    const drawY = innerY + 90;
    ctx.drawImage(fallbackLogo, drawX, drawY, drawW, drawH);
  }

  // Dark teal-navy pill badge over the bottom splashing water
  const badgePadX = 14;
  const badgeH = 58;
  const badgeW = panelW - badgePadX * 2;
  const badgeX = innerX + badgePadX;
  const badgeY = innerY + panelH - badgeH - 14;

  ctx.fillStyle = 'rgba(5, 58, 92, 0.86)';
  roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 16);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 12px "Plus Jakarta Sans", "Outfit", sans-serif';
  fillTextSpaced(ctx, 'SWIM  •  PLAY  •  CELEBRATE', badgeX + badgeW / 2, badgeY + 25, 0.45, 'center');
  ctx.font = '600 12px "Plus Jakarta Sans", "Outfit", sans-serif';
  fillTextSpaced(ctx, 'MAKE MEMORIES', badgeX + badgeW / 2, badgeY + 45, 0.9, 'center');

  ctx.restore();

  // ──────────────────────────────────────────────────────────────
  // PERFORATION & NOTCH CUTOUTS (Between Center and Right Stub)
  // ──────────────────────────────────────────────────────────────
  const stubW = 304;
  const stubX = innerX + innerW - stubW; // ~868
  const notchRadius = 11;

  ctx.save();
  ctx.fillStyle = canvasBg;

  // Top semicircle notch cutting cleanly through the navy outer border
  ctx.beginPath();
  ctx.arc(stubX, cardY, notchRadius, 0, Math.PI);
  ctx.fill();

  // Bottom semicircle notch cutting cleanly through the navy outer border
  ctx.beginPath();
  ctx.arc(stubX, cardY + cardH, notchRadius, Math.PI, 0);
  ctx.fill();

  // Vertical dashed perforation line
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.setLineDash([7, 7]);
  ctx.beginPath();
  ctx.moveTo(stubX, innerY + 14);
  ctx.lineTo(stubX, innerY + innerH - 14);
  ctx.stroke();
  ctx.restore();

  // ──────────────────────────────────────────────────────────────
  // CENTER SECTION: Event Pass Details
  // ──────────────────────────────────────────────────────────────
  const centerX = innerX + panelW + 30;
  const centerMaxW = stubX - centerX - 24;

  // Brand Row: Clean transparent logo mark + THENDRAL DAY OUT + subtitle
  const headerY = innerY + 46;
  if (fallbackLogo) {
    const aspect = fallbackLogo.naturalWidth / fallbackLogo.naturalHeight;
    const h = 44;
    const w = h * aspect;
    ctx.drawImage(fallbackLogo, centerX, headerY, w, h);
  }

  const brandTextX = centerX + 58;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 22px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('THENDRAL DAY OUT', brandTextX, headerY + 21);

  ctx.fillStyle = '#059669';
  ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BY THENDRAL GROUPS • PANPOLI', brandTextX, headerY + 39);

  // Kicker
  const kickerY = headerY + 76;
  ctx.fillStyle = '#0284c7';
  ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
  fillTextSpaced(ctx, 'EXCLUSIVE FULL-DAY PRIVATE PASS', centerX, kickerY, 0.35, 'left');

  // Headline
  const headlineY = kickerY + 36;
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 26.5px "Outfit", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Swim, Splash & Celebrate.', centerX, headlineY);
  ctx.fillText('Your entire private place.', centerX, headlineY + 34);

  // Booking Details Grid (Clean white surface, no background box)
  const detailsRow1Y = headlineY + 78;
  const detailsRow2Y = detailsRow1Y + 31;
  const col2X = centerX + 258;

  ctx.textAlign = 'left';

  // Row 1 Left: GUEST
  ctx.font = '700 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('GUEST: ', centerX, detailsRow1Y);
  const guestLabelW = ctx.measureText('GUEST: ').width;
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';
  const maxGuestW = col2X - (centerX + guestLabelW) - 14;
  ctx.fillText(
    fitText(ctx, params.customerName.toUpperCase(), maxGuestW),
    centerX + guestLabelW,
    detailsRow1Y
  );

  // Row 1 Right: DATE
  ctx.font = '700 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('DATE: ', col2X, detailsRow1Y);
  const dateLabelW = ctx.measureText('DATE: ').width;
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(formatDate(params.bookingDate), col2X + dateLabelW, detailsRow1Y);

  // Row 2 Left: TIME
  ctx.font = '700 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('TIME: ', centerX, detailsRow2Y);
  const timeLabelW = ctx.measureText('TIME: ').width;
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('09:00 AM – 06:00 PM', centerX + timeLabelW, detailsRow2Y);

  // Row 2 Right: PASS
  const paidAmount =
    params.paidAmount !== undefined
      ? params.paidAmount
      : params.paymentStatus === 'PAID'
        ? params.amount
        : 0;
  const balanceDue = Math.max(0, params.amount - paidAmount);

  ctx.font = '700 13.5px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('PASS: ', col2X, detailsRow2Y);
  const passLabelW = ctx.measureText('PASS: ').width;
  ctx.font = '800 13.5px "Plus Jakarta Sans", sans-serif';

  const maxPassW = stubX - (col2X + passLabelW) - 18;
  if (paidAmount >= params.amount && params.amount > 0) {
    ctx.fillStyle = '#059669';
    ctx.fillText(
      fitText(ctx, `₹${paidAmount.toLocaleString('en-IN')} Paid`, maxPassW),
      col2X + passLabelW,
      detailsRow2Y
    );
  } else if (paidAmount > 0) {
    ctx.fillStyle = '#d97706';
    ctx.fillText(
      fitText(
        ctx,
        `₹${paidAmount.toLocaleString('en-IN')} Paid • Bal ₹${balanceDue.toLocaleString('en-IN')}`,
        maxPassW
      ),
      col2X + passLabelW,
      detailsRow2Y
    );
  } else {
    ctx.fillStyle = '#d97706';
    ctx.fillText(
      fitText(ctx, `₹${params.amount.toLocaleString('en-IN')} Due`, maxPassW),
      col2X + passLabelW,
      detailsRow2Y
    );
  }

  // Amenities Feature Pills
  const pillsY = detailsRow2Y + 42;
  const pills = ['Adult Pool', 'Waterfalls', 'Kids Pool', 'Party Hall', 'Garden'];
  let curPillX = centerX;
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';

  pills.forEach((label) => {
    const textW = ctx.measureText(label).width;
    const pillW = textW + 22;
    const pillH = 29;

    ctx.save();
    ctx.fillStyle = '#eef7ff';
    roundRect(ctx, curPillX, pillsY, pillW, pillH, 14.5);
    ctx.fill();
    ctx.strokeStyle = '#cde5f8';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#0c6aa8';
    ctx.textAlign = 'left';
    ctx.fillText(label, curPillX + 11, pillsY + 19);
    ctx.restore();

    curPillX += pillW + 9;
  });

  // Emerald Action Pill with crisp coral-pink phone icon + phone numbers
  const actionPillY = pillsY + 50;
  const rawPhone = (params.phone || '8778038383').trim();
  const secondaryPhone = '7598611585';
  const phoneVal = rawPhone.includes(secondaryPhone) ? rawPhone : `${rawPhone} / ${secondaryPhone}`;
  const leftText = 'thendraldayout.com • ';
  ctx.font = '700 14.2px "Plus Jakarta Sans", sans-serif';
  const leftTextW = ctx.measureText(leftText).width;
  const iconSize = 14;
  const iconGap = 6;
  const phoneW = ctx.measureText(phoneVal).width;
  const padX = 22;
  const actionW = Math.min(centerMaxW, padX + leftTextW + iconSize + iconGap + phoneW + padX);
  const actionH = 44;

  ctx.save();
  ctx.fillStyle = '#06845b';
  roundRect(ctx, centerX, actionPillY, actionW, actionH, 22);
  ctx.fill();

  const textBaselineY = actionPillY + 27;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.fillText(leftText, centerX + padX, textBaselineY);

  const iconCenterX = centerX + padX + leftTextW + iconSize / 2;
  const iconCenterY = actionPillY + actionH / 2;
  drawPhoneIcon(ctx, iconCenterX, iconCenterY, iconSize, '#fb4b6a');

  ctx.fillStyle = '#ffffff';
  ctx.fillText(phoneVal, centerX + padX + leftTextW + iconSize + iconGap, textBaselineY);
  ctx.restore();

  // ──────────────────────────────────────────────────────────────
  // RIGHT STUB: Entry Pass Tear-Off with QR & Barcode
  // ──────────────────────────────────────────────────────────────
  const stubCenterX = stubX + stubW / 2;

  ctx.textAlign = 'center';
  ctx.fillStyle = '#64748b';
  ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
  fillTextSpaced(ctx, 'ENTRY PASS', stubCenterX, innerY + 68, 0.5, 'center');

  ctx.textAlign = 'center';
  ctx.fillStyle = '#072b4a';
  ctx.font = '800 19px monospace';
  ctx.fillText(`No. ${params.bookingId}`, stubCenterX, innerY + 96);

  // Generate QR Code data URL if not provided
  let qrDataUrl = params.qrCodeUrl;
  if (!qrDataUrl) {
    try {
      const verifyTarget = params.verifyUrl || `https://thendraldayout.com/verify/${params.bookingId}`;
      qrDataUrl = await QRCode.toDataURL(verifyTarget, {
        margin: 1,
        width: 280,
        color: { dark: '#0B4F8A', light: '#FFFFFF' },
      });
    } catch {
      // ignore
    }
  }

  // Draw QR Code inside crisp rounded border box
  const qrSize = 152;
  const qrPad = 9;
  const qrBoxX = stubCenterX - (qrSize + qrPad * 2) / 2;
  const qrBoxY = innerY + 114;
  const qrX = qrBoxX + qrPad;
  const qrY = qrBoxY + qrPad;

  ctx.save();
  ctx.shadowColor = 'rgba(7, 43, 74, 0.06)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 2;
  ctx.fillStyle = '#ffffff';
  roundRect(ctx, qrBoxX, qrBoxY, qrSize + qrPad * 2, qrSize + qrPad * 2, 14);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = '#cfe5f7';
  ctx.lineWidth = 1.5;
  roundRect(ctx, qrBoxX, qrBoxY, qrSize + qrPad * 2, qrSize + qrPad * 2, 14);
  ctx.stroke();

  if (qrDataUrl) {
    const qrImg = await loadImage(qrDataUrl);
    if (qrImg) {
      ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
    }
  }
  ctx.restore();

  // "SCAN AT THE GATE"
  const scanY = qrBoxY + qrSize + qrPad * 2 + 24;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#0284c7';
  ctx.font = '700 11.5px "Plus Jakarta Sans", sans-serif';
  fillTextSpaced(ctx, 'SCAN AT THE GATE', stubCenterX, scanY, 0.3, 'center');

  // Barcode Graphic & Booking ID underneath
  const barcodeY = scanY + 14;
  const barcodeW = 180;
  const barcodeH = 31;
  const barcodeX = stubCenterX - barcodeW / 2;
  drawBarcode(ctx, barcodeX, barcodeY, barcodeW, barcodeH);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 10.5px monospace';
  ctx.fillText(`* ${params.bookingId} *`, stubCenterX, barcodeY + barcodeH + 17);

  // Helpline at bottom of stub
  ctx.fillStyle = '#059669';
  ctx.font = '700 10.2px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`HELPDESK: ${phoneVal}`, stubCenterX, barcodeY + barcodeH + 35);

  return canvas.toDataURL('image/png');
}

/**
 * Trigger file download in browser
 */
export function downloadTicketDataUrl(dataUrl: string, bookingId: string, customerName: string) {
  const cleanName = customerName.replace(/[^a-zA-Z0-9]/g, '_').toLowerCase();
  const filename = `ThendralDayOut_Ticket_${bookingId}_${cleanName}.png`;

  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
