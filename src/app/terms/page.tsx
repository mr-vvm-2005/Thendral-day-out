import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions | Thendral Day Out',
  description: 'Booking terms, property guidelines, and visitor policies for Thendral Day Out.',
};

export default function TermsPage() {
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
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)', fontWeight: 700, color: 'var(--resort-deep)', marginBottom: '6px' }}>
              Terms & Conditions
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
              Applicable to all private venue reservations
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', color: 'var(--text-secondary)', lineHeight: 1.72, fontSize: '0.95rem' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                1. Nature of Booking
              </h2>
              <p>
                Thendral Day Out is booked as an entire private venue for a full day. One confirmed booking gives your family and friends exclusive access to the property for the date booked.
              </p>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                2. Pricing and Confirmation
              </h2>
              <p>
                The standard rate is <strong>₹3,000 / Full Day</strong>. Bookings are confirmed upon successful payment verification via UPI with our management team. A digital booking ticket is then issued.
              </p>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                3. Food & Beverages Policy
              </h2>
              <p>
                Guests are welcome to bring their own prepared meals, snacks, and beverages. The venue does not provide in-house food, restaurant, or live cooking services.
              </p>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                4. Safety and Care of Property
              </h2>
              <p>
                Guests agree to use the facilities safely and responsibly. Adults must supervise children at all times in the swimming pools and playground. Any damages to venue infrastructure or fixtures will be assessed to the booking organizer.
              </p>

              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.22rem', fontWeight: 700, color: 'var(--resort-deep)' }}>
                5. Questions
              </h2>
              <p>
                For any clarifications regarding your booking terms, call <strong>8778038383 / 7598611585</strong>.
              </p>
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
