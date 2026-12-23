'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, MessageCircle, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { RESORT_EASE } from '@/components/MotionPrimitives';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDate?: string | null;
}

function getLocalToday(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function BookingModal({ isOpen, onClose, initialDate }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(initialDate || '');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedBooking, setSubmittedBooking] = useState<{
    bookingId: string;
    date: string;
    amount: number;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (initialDate) {
      setDate(initialDate);
    }
  }, [initialDate]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!date) {
      setErrorMsg('Please choose your preferred booking date.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          date,
          message: message.trim(),
          honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Failed to submit enquiry. Please check your details.');
        return;
      }

      setSubmittedBooking({
        bookingId: data.bookingId,
        date: data.date,
        amount: data.amount,
        message: data.message,
      });

      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore if not supported
      }
    } catch {
      setErrorMsg('Unable to connect to server. Please call us directly at 8778038383 or 7598611585.');
    } finally {
      setLoading(false);
    }
  };

  const formattedWhatsAppUrl = submittedBooking
    ? `https://wa.me/918778038383?text=${encodeURIComponent(
        `Hello Thendral Day Out, I have requested a private booking for ${submittedBooking.date} (Enquiry ID: ${submittedBooking.bookingId}). Please guide me to complete the ₹3,000 UPI payment.`
      )}`
    : `https://wa.me/918778038383?text=${encodeURIComponent(
        `Hello Thendral Day Out, I would like to enquire about a private full-day booking. My preferred date is ${date || '______'}.`
      )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(4, 37, 36, 0.78)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            overflowY: 'auto',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: RESORT_EASE }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '26px',
              maxWidth: '550px',
              width: '100%',
              maxHeight: 'min(92vh, 840px)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              boxShadow: '0 30px 70px -15px rgba(4, 37, 36, 0.5)',
              position: 'relative',
              border: '1px solid rgba(85, 214, 194, 0.35)',
            }}
          >
            {/* Header Bar */}
            <div
              style={{
                background: 'linear-gradient(135deg, #073B3A 0%, #087E83 100%)',
                color: '#FFFFFF',
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: '#55D6C2',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    marginBottom: '2px',
                  }}
                >
                  Thendral Day Out • Private Booking
                </div>
                <h3
                  id="booking-modal-title"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.15,
                  }}
                >
                  {submittedBooking ? 'Enquiry Registered! 🎉' : 'Book Your Family Day Out'}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                style={{
                  color: '#FFFFFF',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
                aria-label="Close booking modal"
              >
                <X size={20} />
              </button>
            </div>

            {submittedBooking ? (
              /* Confirmation Screen */
              <div style={{ padding: 'clamp(20px, 4vw, 30px) clamp(18px, 4vw, 26px)', overflowY: 'auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                  <div
                    style={{
                      width: '68px',
                      height: '68px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--resort-mint-soft)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 14px auto',
                      border: '2px solid var(--resort-mint)',
                    }}
                  >
                    <CheckCircle2 size={36} color="var(--resort-teal)" />
                  </div>
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: 'var(--resort-deep)',
                      marginBottom: '6px',
                    }}
                  >
                    Great! Enquiry Received!
                  </h4>
                  <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)' }}>
                    Your Booking Reference:{' '}
                    <strong style={{ fontFamily: 'monospace', fontSize: '1.05rem', color: 'var(--resort-teal)' }}>
                      {submittedBooking.bookingId}
                    </strong>
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--resort-cream)',
                    borderRadius: '18px',
                    padding: '18px',
                    border: '1px solid rgba(7, 59, 58, 0.14)',
                    marginBottom: '20px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--resort-deep)' }}>
                    Private Full-Day Booking for <strong>{submittedBooking.date}</strong>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2.3rem',
                      fontWeight: 700,
                      color: 'var(--resort-deep)',
                      marginTop: '4px',
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'center',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: '1.25rem',
                        color: '#7C9492',
                        textDecoration: 'line-through',
                        textDecorationColor: '#B8423A',
                        fontWeight: 600,
                      }}
                    >
                      ₹5,000
                    </span>
                    <span>₹3,000</span>
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#073B3A',
                      color: '#55D6C2',
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      marginBottom: '6px',
                      letterSpacing: '0.05em',
                    }}
                  >
                    🔥 SPECIAL OFFER APPLIED (SAVE ₹2,000)
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                    Entire venue reserved exclusively for your family & friends
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: 'var(--resort-teal-soft)',
                    border: '1px solid rgba(8, 126, 131, 0.24)',
                    borderRadius: '14px',
                    padding: '16px 18px',
                    marginBottom: '22px',
                  }}
                >
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--resort-deep)', marginBottom: '4px' }}>
                    How to Confirm Your Reservation:
                  </div>
                  <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                    Contact us via WhatsApp or Call and complete the <strong>₹3,000 payment via UPI</strong>. Once confirmed, your verified digital ticket with QR code will be generated!
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <a
                    href={formattedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-lg"
                    style={{ width: '100%' }}
                  >
                    <MessageCircle size={20} />
                    <span>Confirm on WhatsApp</span>
                  </a>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    <a
                      href="tel:8778038383"
                      className="btn btn-outline btn-sm"
                      style={{ flex: '1 1 170px', padding: '12px 14px' }}
                    >
                      <Phone size={16} color="var(--resort-teal)" />
                      <span>Call: 8778038383</span>
                    </a>

                    <a
                      href="tel:7598611585"
                      className="btn btn-outline btn-sm"
                      style={{ flex: '1 1 170px', padding: '12px 14px' }}
                    >
                      <Phone size={16} color="var(--resort-teal)" />
                      <span>Call: 7598611585</span>
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              /* Form Screen */
              <form onSubmit={handleSubmit} style={{ padding: 'clamp(18px, 4vw, 26px)', overflowY: 'auto' }}>
                <div
                  style={{
                    backgroundColor: 'var(--resort-cream)',
                    border: '1px solid rgba(7, 59, 58, 0.14)',
                    borderRadius: '16px',
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '20px',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        backgroundColor: '#073B3A',
                        color: '#55D6C2',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        padding: '3px 9px',
                        borderRadius: 'var(--radius-full)',
                        marginBottom: '4px',
                        letterSpacing: '0.05em',
                      }}
                    >
                      🔥 SPECIAL OFFER IS GOING ON NOW!
                    </div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                      Entire private venue reserved exclusively for your group
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div
                      style={{
                        fontSize: '0.95rem',
                        color: '#7C9492',
                        textDecoration: 'line-through',
                        textDecorationColor: '#B8423A',
                        fontWeight: 600,
                      }}
                    >
                      ₹5,000
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.85rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        lineHeight: 1,
                      }}
                    >
                      ₹3,000
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div
                    role="alert"
                    style={{
                      padding: '12px 14px',
                      backgroundColor: 'var(--color-booked-bg)',
                      color: '#8A2620',
                      border: '1px solid rgba(184, 58, 50, 0.25)',
                      borderRadius: '12px',
                      fontSize: '0.88rem',
                      fontWeight: 600,
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <AlertCircle size={18} style={{ flexShrink: 0 }} />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Anti-spam hidden honeypot */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input
                    type="text"
                    name="website_check"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label
                    htmlFor="booking-name"
                    style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
                  >
                    Your Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="resort-input"
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label
                    htmlFor="booking-phone"
                    style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
                  >
                    Mobile Number (for booking confirmation) *
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    inputMode="tel"
                    placeholder="e.g. 9840123456"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="resort-input"
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label
                    htmlFor="booking-date"
                    style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
                  >
                    Preferred Booking Date *
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={getLocalToday()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="resort-input"
                  />
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <label
                    htmlFor="booking-notes"
                    style={{ display: 'block', fontSize: '0.86rem', fontWeight: 700, marginBottom: '6px', color: 'var(--resort-deep)' }}
                  >
                    Occasion / Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={2}
                    placeholder="e.g. Birthday celebration, family reunion, weekend get-together..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="resort-input"
                    style={{ resize: 'none' }}
                  />
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.82rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '20px',
                    fontWeight: 600,
                  }}
                >
                  <ShieldCheck size={17} color="var(--resort-teal)" style={{ flexShrink: 0 }} />
                  <span>Zero online card details required. Confirm safely via UPI.</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {loading ? 'Checking Availability...' : 'Submit Booking Request (₹3,000)'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
