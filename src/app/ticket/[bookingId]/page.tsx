'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Download,
  Share2,
  MapPin,
  Phone,
  ArrowLeft,
  AlertCircle,
  FileImage,
  Navigation,
} from 'lucide-react';
import { generateTicketImage, downloadTicketDataUrl } from '@/lib/ticketImage';

export default function TicketPage() {
  const params = useParams();
  const bookingId = params?.bookingId as string;

  const [ticketData, setTicketData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [downloadingImage, setDownloadingImage] = useState(false);

  useEffect(() => {
    async function loadTicket() {
      try {
        setLoading(true);
        const res = await fetch(`/api/ticket?id=${bookingId}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          setError(data.error || 'Ticket not found.');
        } else {
          setTicketData(data.ticket);
        }
      } catch {
        setError('Failed to load booking ticket.');
      } finally {
        setLoading(false);
      }
    }
    if (bookingId) {
      loadTicket();
    }
  }, [bookingId]);

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadImage = async () => {
    if (!ticketData) return;
    try {
      setDownloadingImage(true);
      const dataUrl = await generateTicketImage({
        bookingId: ticketData.booking_id,
        customerName: ticketData.customer_name,
        bookingDate: ticketData.booking_date,
        amount: ticketData.amount,
        advanceAmount: ticketData.advance_amount,
        paidAmount: ticketData.paid_amount,
        bookingStatus: ticketData.booking_status,
        paymentStatus: ticketData.payment_status,
        paymentMethod: ticketData.payment_method,
        paymentReference: ticketData.payment_reference,
        qrCodeUrl: ticketData.qr_code,
        verifyUrl: ticketData.verify_url,
        location: ticketData.venue?.location,
        phone: ticketData.venue?.phone,
      });
      downloadTicketDataUrl(dataUrl, ticketData.booking_id, ticketData.customer_name);
    } catch (err) {
      console.error('Failed to generate ticket image:', err);
      alert('Could not generate ticket image. Please try again.');
    } finally {
      setDownloadingImage(false);
    }
  };

  const handleShareWhatsApp = () => {
    if (!ticketData) return;
    const msg = `Here is my confirmed digital booking ticket for THENDRAL DAY OUT on ${ticketData.booking_date} (Booking ID: ${ticketData.booking_id}). Verification: ${ticketData.verify_url}`;
    const url = `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, color: '#072b4a' }}>
            Loading your Digital Booking Pass...
          </div>
        </div>
      </div>
    );
  }

  if (error || !ticketData) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f8fafc', padding: '20px' }}>
        <div style={{ backgroundColor: '#ffffff', borderRadius: '20px', padding: '36px', maxWidth: '440px', width: '100%', textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}>
          <AlertCircle size={44} color="#dc2626" style={{ margin: '0 auto 16px auto' }} />
          <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#991b1b', marginBottom: '8px' }}>
            Ticket Unavailable
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.92rem' }}>
            {error || 'Unable to retrieve the requested booking ticket.'}
          </p>
          <Link href="/" className="btn btn-primary btn-sm">
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  const rawPhone = String(ticketData.venue?.phone || '8778038383').trim();
  const secondaryPhone = '7598611585';
  const phoneDisplay = rawPhone.includes(secondaryPhone) ? rawPhone : `${rawPhone} / ${secondaryPhone}`;
  const phoneList = phoneDisplay
    .split(/[/,|]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const formatTicketDate = (dateStr: string) => {
    try {
      const d = new Date(`${dateStr}T00:00:00`);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="ticket-page-root" style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '32px 14px' }}>
      <div style={{ maxWidth: '940px', margin: '0 auto' }}>
        {/* Navigation & Action Bar */}
        <div className="no-print" style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '20px',
        }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--primary-blue)',
            }}
          >
            <ArrowLeft size={16} />
            <span>Home</span>
          </Link>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              onClick={handleDownloadImage}
              disabled={downloadingImage}
              className="btn btn-primary btn-sm"
              style={{ backgroundColor: '#059669', fontSize: '0.82rem', padding: '7px 14px' }}
            >
              <FileImage size={15} />
              <span>{downloadingImage ? 'Generating Image...' : 'Download Image (PNG)'}</span>
            </button>
            <button
              onClick={handlePrint}
              className="btn btn-primary btn-sm"
              style={{ backgroundColor: '#072b4a', fontSize: '0.82rem', padding: '7px 14px' }}
            >
              <Download size={15} />
              <span>Download PDF / Print</span>
            </button>
            <button
              onClick={handleShareWhatsApp}
              className="btn btn-whatsapp btn-sm"
              style={{ fontSize: '0.82rem', padding: '7px 14px' }}
            >
              <Share2 size={15} />
              <span>Share WhatsApp</span>
            </button>
          </div>
        </div>

        {/* OFFICIAL EVENT PASS TICKET */}
        <div className="ticket-frame">
          <div className="ticket-notch-cut notch-top-outer" aria-hidden="true" />
          <div className="ticket-notch-cut notch-bottom-outer" aria-hidden="true" />
          <div className="ticket-body">
            {/* Left Branded Splash Panel */}
            <div className="ticket-photo-col">
              <div className="ticket-splash-wrap">
                <Image
                  src="/images/ticket-splash-bg.jpg"
                  alt="Fresh tropical sky and water splash"
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center' }}
                  priority
                />
                <div className="ticket-logo-glow" aria-hidden="true" />
                <div className="ticket-splash-logo">
                  <Image
                    src="/images/ticket-logo.png"
                    alt="Thendral Day Out by Thendral Groups"
                    width={260}
                    height={240}
                    style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                    priority
                  />
                </div>
                <div className="ticket-photo-badge">
                  <span>SWIM &bull; PLAY &bull; CELEBRATE</span>
                  <span>MAKE MEMORIES</span>
                </div>
              </div>
            </div>

            {/* Center Content Section */}
            <div className="ticket-center-col">
              {/* Brand Row */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <div style={{ width: '42px', height: '39px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Image
                    src="/images/ticket-logo.png"
                    alt="Thendral Day Out Logo"
                    width={42}
                    height={39}
                    style={{ width: '100%', height: 'auto', objectFit: 'contain' }}
                  />
                </div>
                <div>
                  <div style={{ fontFamily: 'Outfit, Plus Jakarta Sans, sans-serif', fontSize: '1.22rem', fontWeight: 800, color: '#072b4a', lineHeight: 1.1 }}>
                    THENDRAL DAY OUT
                  </div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#059669', textTransform: 'uppercase', letterSpacing: '0.03em', marginTop: '2px' }}>
                    BY THENDRAL GROUPS &bull; PANPOLI
                  </div>
                </div>
              </div>

              {/* Kicker */}
              <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>
                EXCLUSIVE FULL-DAY PRIVATE PASS
              </div>

              {/* Headline */}
              <h1 style={{
                fontFamily: 'Outfit, Plus Jakarta Sans, sans-serif',
                fontSize: 'clamp(1.25rem, 2.7vw, 1.52rem)',
                fontWeight: 800,
                color: '#072b4a',
                lineHeight: 1.2,
                marginBottom: '18px',
              }}>
                Swim, Splash &amp; Celebrate.<br />
                <span>Your entire private place.</span>
              </h1>

              {/* Guest & Timing Details Grid (Clean white surface) */}
              <div className="ticket-details-grid">
                <div className="detail-inline">
                  <span className="detail-label">GUEST:</span>
                  <span className="detail-value">{String(ticketData.customer_name || '').toUpperCase()}</span>
                </div>
                <div className="detail-inline">
                  <span className="detail-label">DATE:</span>
                  <span className="detail-value">{formatTicketDate(ticketData.booking_date)}</span>
                </div>
                <div className="detail-inline">
                  <span className="detail-label">TIME:</span>
                  <span className="detail-value">09:00 AM – 06:00 PM</span>
                </div>
                <div className="detail-inline">
                  <span className="detail-label">PASS:</span>
                  {(() => {
                    const paid =
                      ticketData.paid_amount !== undefined
                        ? Number(ticketData.paid_amount)
                        : ticketData.payment_status === 'PAID'
                          ? Number(ticketData.amount)
                          : 0;
                    const bal = Math.max(0, Number(ticketData.amount) - paid);
                    if (paid >= Number(ticketData.amount) && Number(ticketData.amount) > 0) {
                      return (
                        <span className="detail-value" style={{ color: '#059669' }}>
                          ₹{paid.toLocaleString('en-IN')} Paid
                        </span>
                      );
                    }
                    if (paid > 0) {
                      return (
                        <span className="detail-value" style={{ color: '#d97706' }}>
                          ₹{paid.toLocaleString('en-IN')} Paid • Bal ₹{bal.toLocaleString('en-IN')}
                        </span>
                      );
                    }
                    return (
                      <span className="detail-value" style={{ color: '#d97706' }}>
                        ₹{Number(ticketData.amount).toLocaleString('en-IN')} Due
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* Amenities Pills */}
              <div className="ticket-pills-wrap">
                <span className="ticket-pill">Adult Pool</span>
                <span className="ticket-pill">Waterfalls</span>
                <span className="ticket-pill">Kids Pool</span>
                <span className="ticket-pill">Party Hall</span>
                <span className="ticket-pill">Garden</span>
              </div>

              {/* Emerald Action Pill with Phone Icon & Number */}
              <div style={{ marginTop: '14px' }}>
                <span className="ticket-action-pill">
                  <span>thendraldayout.com &bull;</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="#fb4b6a"
                    aria-hidden="true"
                    style={{ display: 'inline-block', flexShrink: 0 }}
                  >
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>{phoneDisplay}</span>
                </span>
              </div>
            </div>

            {/* Perforation Separator */}
            <div className="ticket-perforation-divider">
              <div className="ticket-dashed-line" />
            </div>

            {/* Right Stub Section */}
            <div className="ticket-stub-col">
              <div className="stub-header">
                <span className="stub-label">ENTRY PASS</span>
                <span className="stub-number">No. {ticketData.booking_id}</span>
              </div>

              {ticketData.qr_code && (
                <div className="stub-qr-container">
                  <Image
                    src={ticketData.qr_code}
                    alt="Ticket QR Code"
                    width={120}
                    height={120}
                    style={{ display: 'block' }}
                  />
                </div>
              )}

              <div className="stub-scan-caption">
                SCAN AT THE GATE
              </div>

              {/* Barcode Graphic */}
              <div className="stub-barcode-wrap">
                <svg viewBox="0 0 160 26" className="barcode-svg" preserveAspectRatio="none">
                  <rect x="0" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="5" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="9" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="15" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="18" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="23" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="27" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="33" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="37" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="40" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="45" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="49" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="55" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="59" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="64" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="67" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="73" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="77" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="82" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="85" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="90" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="96" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="100" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="103" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="109" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="113" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="118" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="121" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="126" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="130" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="136" y="0" width="1" height="26" fill="#072b4a" />
                  <rect x="139" y="0" width="3" height="26" fill="#072b4a" />
                  <rect x="144" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="148" y="0" width="4" height="26" fill="#072b4a" />
                  <rect x="154" y="0" width="2" height="26" fill="#072b4a" />
                  <rect x="158" y="0" width="2" height="26" fill="#072b4a" />
                </svg>
                <div className="barcode-number">
                  * {ticketData.booking_id} *
                </div>
              </div>

              {/* Helpline at stub footer */}
              <div style={{ fontSize: '0.62rem', fontWeight: 700, color: '#059669', marginTop: '4px', lineHeight: 1.3 }}>
                HELPDESK: {phoneDisplay}
              </div>
            </div>
          </div>
        </div>

        {/* Compact Venue Location & Contact Strip */}
        <div className="no-print" style={{
          marginTop: '20px',
          backgroundColor: '#ffffff',
          borderRadius: '16px',
          padding: '14px 20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          border: '1px solid #e2e8f0',
          fontSize: '0.85rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#475569' }}>
            <MapPin size={18} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
            <span>Near Panpoli Thaika Bus Stop, Panpoli, Tenkasi</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a
              href="https://maps.app.goo.gl/Ka1aie81ZXqbWSN89"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
              style={{ fontSize: '0.8rem', padding: '6px 12px' }}
            >
              <Navigation size={14} color="var(--primary-blue)" />
              <span>Get Directions</span>
            </a>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' }}>
              {phoneList.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/\D/g, '')}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#059669', fontWeight: 800, textDecoration: 'none' }}
                >
                  <Phone size={15} />
                  <span>{num}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TICKET STYLING */}
      <style jsx>{`
        .ticket-frame {
          position: relative;
          background-color: #072b4a;
          border-radius: 24px;
          padding: 7px;
          box-shadow: 0 16px 36px -10px rgba(7, 43, 74, 0.25), 0 6px 16px rgba(0, 0, 0, 0.06);
          max-width: 940px;
          margin: 0 auto;
        }

        /* Semicircle notches cutting cleanly through the navy outer border */
        .ticket-notch-cut {
          position: absolute;
          right: 229px; /* aligned with stubX + half divider */
          width: 18px;
          height: 10px;
          background-color: #f8fafc;
          z-index: 5;
          pointer-events: none;
        }

        .notch-top-outer {
          top: -1px;
          border-bottom-left-radius: 18px;
          border-bottom-right-radius: 18px;
        }

        .notch-bottom-outer {
          bottom: -1px;
          border-top-left-radius: 18px;
          border-top-right-radius: 18px;
        }

        .ticket-body {
          background-color: #ffffff;
          border-radius: 17px;
          display: flex;
          position: relative;
          overflow: hidden;
        }

        .ticket-photo-col {
          width: 242px;
          flex-shrink: 0;
          position: relative;
        }

        .ticket-splash-wrap {
          position: relative;
          width: 100%;
          height: 100%;
          min-height: 365px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .ticket-logo-glow {
          position: absolute;
          inset: 14% 6% 24% 6%;
          background: radial-gradient(circle, rgba(255, 255, 255, 0.72) 0%, rgba(255, 255, 255, 0.2) 60%, rgba(255, 255, 255, 0) 100%);
          z-index: 1;
          pointer-events: none;
        }

        .ticket-splash-logo {
          position: relative;
          z-index: 2;
          width: 86%;
          margin-top: -14px;
          margin-bottom: 36px;
        }

        .ticket-photo-badge {
          position: absolute;
          bottom: 12px;
          left: 12px;
          right: 12px;
          z-index: 3;
          background: rgba(5, 58, 92, 0.86);
          backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.16);
          color: #ffffff;
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-align: center;
          padding: 8px 10px;
          border-radius: 14px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          line-height: 1.25;
        }

        .ticket-center-col {
          flex: 1 1 auto;
          padding: 24px 22px 24px 26px;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .ticket-details-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 8px 12px;
          margin-bottom: 18px;
        }

        .detail-inline {
          display: flex;
          align-items: baseline;
          gap: 5px;
          min-width: 0;
          flex-wrap: nowrap;
        }

        .detail-label {
          font-size: 0.72rem;
          font-weight: 700;
          color: #64748b;
          text-transform: uppercase;
          flex-shrink: 0;
        }

        .detail-value {
          font-size: 0.74rem;
          font-weight: 800;
          color: #072b4a;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .ticket-pills-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .ticket-pill {
          background-color: #eef7ff;
          border: 1px solid #cde5f8;
          color: #0c6aa8;
          font-size: 0.69rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 999px;
        }

        .ticket-action-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background-color: #06845b;
          color: #ffffff;
          font-size: 0.84rem;
          font-weight: 700;
          padding: 8px 18px;
          border-radius: 999px;
          letter-spacing: 0.01em;
        }

        /* Perforation separator */
        .ticket-perforation-divider {
          width: 14px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .ticket-dashed-line {
          width: 0;
          height: calc(100% - 26px);
          border-left: 2px dashed #cbd5e1;
        }

        .ticket-stub-col {
          width: 224px;
          flex-shrink: 0;
          padding: 22px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          background-color: #ffffff;
        }

        .stub-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 6px;
          gap: 2px;
        }

        .stub-label {
          font-size: 0.68rem;
          font-weight: 700;
          color: #64748b;
          letter-spacing: 0.06em;
          text-transform: uppercase;
        }

        .stub-number {
          font-family: monospace;
          font-size: 0.98rem;
          font-weight: 800;
          color: #072b4a;
        }

        .stub-qr-container {
          background-color: #ffffff;
          padding: 7px;
          border-radius: 12px;
          border: 1.5px solid #cfe5f7;
          box-shadow: 0 2px 8px rgba(7, 43, 74, 0.06);
        }

        .stub-scan-caption {
          font-size: 0.64rem;
          font-weight: 700;
          color: #0284c7;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          margin-top: 6px;
        }

        .stub-barcode-wrap {
          width: 100%;
          margin-top: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .barcode-svg {
          width: 148px;
          height: 24px;
          display: block;
        }

        .barcode-number {
          font-family: monospace;
          font-size: 0.62rem;
          color: #94a3b8;
          margin-top: 3px;
          letter-spacing: 0.05em;
        }

        /* Mobile Responsive View */
        @media (max-width: 820px) {
          .ticket-notch-cut {
            display: none;
          }

          .ticket-body {
            flex-direction: column;
          }

          .ticket-photo-col {
            width: 100%;
          }

          .ticket-splash-wrap {
            min-height: 260px;
          }

          .ticket-splash-logo {
            width: 195px;
            margin-top: -10px;
            margin-bottom: 42px;
          }

          .ticket-center-col {
            padding: 18px 16px;
          }

          .ticket-details-grid {
            grid-template-columns: 1fr;
            gap: 6px;
          }

          .ticket-perforation-divider {
            width: 100%;
            height: 16px;
            flex-direction: row;
            align-items: center;
            justify-content: center;
          }

          .ticket-dashed-line {
            width: calc(100% - 24px);
            height: 0;
            border-left: none;
            border-top: 2px dashed #cbd5e1;
          }

          .ticket-stub-col {
            width: 100%;
            padding: 20px 16px;
            gap: 8px;
          }
        }

        @media print {
          .no-print {
            display: none !important;
          }
          .ticket-page-root {
            background-color: transparent !important;
            padding: 0 !important;
          }
          .ticket-frame {
            box-shadow: none !important;
            max-width: 100% !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .ticket-notch-cut {
            background-color: #ffffff !important;
          }
        }
      `}</style>
    </div>
  );
}
