import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft, Phone, CalendarX } from 'lucide-react';

export const metadata = {
  title: 'Cancellation Policy | Thendral Day Out',
  description: 'Cancellation and rescheduling policy for Thendral Day Out full-day venue reservations.',
};

export default function CancellationPage() {
  return (
    <>
      <Header />
      <main style={{ backgroundColor: 'var(--resort-cream)', minHeight: '80vh', padding: '56px 0' }}>
        <div className="container" style={{ maxWidth: '860px' }}>
          <div style={{ marginBottom: '20px' }}>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--resort-teal)',
              }}
            >
              <ArrowLeft size={16} />
              <span>Back to Home</span>
            </Link>
          </div>

          <article
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '26px',
              padding: 'clamp(24px, 5vw, 44px)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  backgroundColor: 'var(--color-booked-bg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CalendarX size={24} color="var(--color-booked)" />
              </div>
              <div>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 700, color: 'var(--resort-deep)' }}>
                  Cancellation & Rescheduling Policy
                </h1>
                <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                  Clear and direct guidance for date changes
                </p>
              </div>
            </div>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-light)', margin: '24px 0' }} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', color: 'var(--text-secondary)', lineHeight: 1.72, fontSize: '0.95rem' }}>
              <p>
                Because <strong>THENDRAL DAY OUT</strong> operates as an exclusive single-booking private destination (where only one family/friends group reserves the entire venue for an entire day), blocked dates directly prevent other guests from booking.
              </p>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                How to Request a Cancellation or Date Change
              </h2>
              <p>
                If an unforeseen emergency requires you to reschedule or cancel your confirmed date, please contact our management team directly at the earliest opportunity:
              </p>
              <div
                style={{
                  padding: '18px 22px',
                  backgroundColor: 'var(--resort-cream)',
                  borderRadius: '16px',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                }}
              >
                <Phone size={20} color="var(--resort-teal)" />
                <div>
                  <div style={{ fontWeight: 700, color: 'var(--resort-deep)', fontSize: '0.88rem' }}>
                    Direct Management Line
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginTop: '2px' }}>
                    <a href="tel:8778038383" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--resort-teal)', textDecoration: 'none' }}>
                      8778038383
                    </a>
                    <span style={{ color: '#94A3B8', fontWeight: 700 }}>/</span>
                    <a href="tel:7598611585" style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--resort-teal)', textDecoration: 'none' }}>
                      7598611585
                    </a>
                  </div>
                </div>
              </div>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                Administrative Review
              </h2>
              <p>
                All cancellation and rescheduling requests are handled on a case-by-case basis by the business administration. Once a cancellation is processed by the admin, the date is freed on the public availability calendar for other guests.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
