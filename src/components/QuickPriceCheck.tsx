'use client';

import React, { useState } from 'react';
import { CalendarSearch, Flame } from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

interface QuickPriceCheckProps {
  onCheckDate: (date: string) => void;
  onOpenBooking: () => void;
}

function getLocalToday(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function QuickPriceCheck({ onCheckDate, onOpenBooking }: QuickPriceCheckProps) {
  const [selectedDate, setSelectedDate] = useState('');

  const handleCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDate) {
      onCheckDate(selectedDate);
    } else {
      onOpenBooking();
    }
  };

  return (
    <section
      aria-label="Special offer and quick date check"
      style={{
        backgroundColor: 'var(--resort-cream)',
        paddingTop: '12px',
        paddingBottom: '28px',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div className="container">
        <Reveal>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(7, 59, 58, 0.12)',
              borderRadius: '24px',
              padding: '22px 28px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {/* Offer Summary */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: '1 1 320px' }}>
              <div
                style={{
                  width: '54px',
                  height: '54px',
                  borderRadius: '16px',
                  background: 'linear-gradient(135deg, #073B3A 0%, #087E83 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 8px 18px -6px rgba(7, 59, 58, 0.35)',
                }}
              >
                <Flame size={26} color="#55D6C2" />
              </div>

              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '2px' }}>
                  <span
                    style={{
                      backgroundColor: '#073B3A',
                      color: '#55D6C2',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: 'var(--radius-full)',
                      letterSpacing: '0.07em',
                    }}
                  >
                    OFFER IS GOING ON NOW!
                  </span>
                  <span
                    style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: '#7C9492',
                      textDecoration: 'line-through',
                      textDecorationColor: '#B8423A',
                      textDecorationThickness: '2px',
                    }}
                  >
                    ₹5,000
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '2rem',
                      fontWeight: 700,
                      color: 'var(--resort-deep)',
                      lineHeight: 1.05,
                    }}
                  >
                    ₹3,000
                  </span>
                  <span
                    style={{
                      fontSize: '0.92rem',
                      fontWeight: 800,
                      color: 'var(--resort-teal)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                    }}
                  >
                    / FULL DAY
                  </span>
                  <span
                    style={{
                      fontSize: '0.74rem',
                      color: '#073B3A',
                      fontWeight: 700,
                      backgroundColor: '#EBFBF8',
                      border: '1px solid rgba(85, 214, 194, 0.55)',
                      padding: '2px 8px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    40% OFF • BOOK NOW
                  </span>
                </div>

                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', fontWeight: 500, marginTop: '3px' }}>
                  Private venue booking • Entire place exclusively reserved for your family & friends
                </div>
              </div>
            </div>

            {/* Quick Date Selector Form */}
            <form
              onSubmit={handleCheck}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '10px',
                flex: '1 1 320px',
                maxWidth: '480px',
                justifyContent: 'flex-end',
              }}
            >
              <input
                type="date"
                min={getLocalToday()}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                aria-label="Select date to check availability"
                className="resort-input"
                style={{ flex: '1 1 180px', padding: '12px 16px', borderRadius: 'var(--radius-full)' }}
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                style={{ padding: '12px 24px', fontSize: '0.92rem' }}
              >
                <CalendarSearch size={17} />
                <span>Check Availability</span>
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
