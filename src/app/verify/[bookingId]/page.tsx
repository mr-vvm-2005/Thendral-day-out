'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, XCircle, RefreshCw } from 'lucide-react';

export default function VerifyPage() {
  const params = useParams();
  const bookingId = params?.bookingId as string;

  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function verify() {
      try {
        setLoading(true);
        const res = await fetch(`/api/ticket?id=${bookingId}`);
        const data = await res.json();
        if (!res.ok || !data.success) {
          setError(data.error || 'Invalid or unverified booking ticket.');
        } else {
          setBooking(data.ticket);
        }
      } catch {
        setError('Verification service unavailable.');
      } finally {
        setLoading(false);
      }
    }
    if (bookingId) {
      verify();
    }
  }, [bookingId]);

  const rawPhone = String(booking?.venue?.phone || '8778038383').trim();
  const phoneDisplay = rawPhone.includes('7598611585') ? rawPhone : `${rawPhone} / 7598611585`;

  return (
    <div
      style={{
        backgroundColor: 'var(--resort-cream)',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px 16px',
      }}
    >
      <div
        style={{
          maxWidth: '540px',
          width: '100%',
          backgroundColor: '#FFFFFF',
          borderRadius: '26px',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-light)',
          overflow: 'hidden',
        }}
      >
        {/* Brand Bar */}
        <div
          style={{
            background: 'linear-gradient(135deg, #073B3A 0%, #087E83 100%)',
            color: '#FFFFFF',
            padding: '20px 24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '12px',
              backgroundColor: '#FFFFFF',
              padding: '3px',
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <Image src="/images/logo.png" alt="Logo" width={36} height={36} style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
          </div>
          <div>
            <div style={{ fontSize: '0.68rem', fontWeight: 700, color: '#55D6C2', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Thendral Groups Verification Portal
            </div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700 }}>
              THENDRAL DAY OUT
            </div>
          </div>
        </div>

        <div style={{ padding: '30px 24px' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <RefreshCw size={28} color="var(--resort-teal)" style={{ animation: 'spin 1s linear infinite', margin: '0 auto 12px' }} />
              <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                Verifying booking reference...
              </div>
            </div>
          ) : error || !booking ? (
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-booked-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                }}
              >
                <XCircle size={34} color="var(--color-booked)" />
              </div>
              <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.45rem', fontWeight: 700, color: '#8A2620', marginBottom: '8px' }}>
                Invalid or Unverified Ticket
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '24px' }}>
                The reference <strong>{bookingId}</strong> could not be verified in the official Thendral Day Out database.
              </p>
              <Link href="/" className="btn btn-primary btn-sm">
                Return to Homepage
              </Link>
            </div>
          ) : (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '24px' }}>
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
                  <ShieldCheck size={36} color="var(--resort-teal)" />
                </div>
                <div
                  style={{
                    display: 'inline-block',
                    backgroundColor: '#073B3A',
                    color: '#55D6C2',
                    padding: '4px 14px',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.07em',
                    marginBottom: '8px',
                  }}
                >
                  ✓ Verified Authentic Booking
                </div>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.55rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                  {booking.booking_id}
                </h1>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--resort-cream)',
                  borderRadius: '18px',
                  padding: '20px',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  marginBottom: '22px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Customer Name</span>
                  <span style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--resort-deep)', textAlign: 'right' }}>{booking.customer_name}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Reserved Date</span>
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--resort-teal)', textAlign: 'right' }}>{booking.booking_date} (Full Day)</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Booking Status</span>
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: booking.booking_status === 'CONFIRMED' ? 'var(--color-available)' : 'var(--color-pending)' }}>
                    {booking.booking_status}
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Total Amount</span>
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--resort-deep)' }}>
                    ₹{Number(booking.amount).toLocaleString()}
                  </span>
                </div>

                {Number(booking.advance_amount || 0) > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                    <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Advance Paid</span>
                    <span style={{ fontSize: '0.94rem', fontWeight: 700, color: 'var(--resort-teal)' }}>
                      ₹{Number(booking.advance_amount).toLocaleString()}
                    </span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Amount Paid</span>
                  <span style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--color-available)' }}>
                    ₹{(booking.paid_amount ?? (booking.payment_status === 'PAID' ? booking.amount : 0)).toLocaleString()} ({booking.payment_status})
                  </span>
                </div>

                {(() => {
                  const paid = booking.paid_amount ?? (booking.payment_status === 'PAID' ? booking.amount : 0);
                  const bal = Math.max(0, Number(booking.amount) - Number(paid));
                  return bal > 0 ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(7,59,58,0.1)', paddingBottom: '8px', gap: '12px' }}>
                      <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Balance Due</span>
                      <span style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--color-pending)' }}>
                        ₹{bal.toLocaleString()}
                      </span>
                    </div>
                  ) : null;
                })()}

                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <span style={{ fontSize: '0.84rem', color: 'var(--text-muted)', fontWeight: 600 }}>Access</span>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)', textAlign: 'right' }}>
                    09:00 AM – 06:00 PM (Exclusive)
                  </span>
                </div>
              </div>

              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '22px', lineHeight: 1.6 }}>
                📍 {booking.venue?.location}<br />
                📞 {phoneDisplay}
              </div>

              <Link href={`/ticket/${booking.booking_id}`} className="btn btn-primary" style={{ width: '100%' }}>
                View Full Digital Ticket
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
