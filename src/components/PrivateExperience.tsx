'use client';

import React from 'react';
import { CalendarSearch, Check, Lock, Flame } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

interface PrivateExperienceProps {
  onCheckDate: () => void;
}

export default function PrivateExperience({ onCheckDate }: PrivateExperienceProps) {
  const perks = [
    'Private booking — No strangers sharing your venue',
    'Full-day access from morning till evening',
    'Adult swimming pool with waterfall cascade',
    'Dedicated safe kids pool and playground slide',
    'Peaceful tropical garden & relaxation spaces',
    'Covered celebration party hall with ceiling fans',
    'Open-air dry dining benches under coconut palms',
  ];

  return (
    <section
      id="experience"
      className="section-padding"
      style={{
        background: 'linear-gradient(155deg, #073B3A 0%, #087E83 78%, #073B3A 100%)',
        color: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="water-ambient" />

      {/* Organic Wave Divider at Top */}
      <div className="wave-divider" style={{ position: 'absolute', top: -1, left: 0, right: 0, transform: 'rotate(180deg)' }}>
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" fill="#F4F1E8">
          <path d="M0,45 C220,95 440,5 680,50 C900,90 1060,20 1200,48 L1200,100 L0,100 Z" />
        </svg>
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '28px' }}>
        <div style={{ maxWidth: '920px', margin: '0 auto', textAlign: 'center' }}>
          <Reveal>
            <div className="section-eyebrow section-eyebrow--light">
              <Lock size={14} />
              <span>100% Exclusive Reservation</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 5.4vw, 4rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1.08,
                marginBottom: '18px',
                letterSpacing: '-0.02em',
              }}
            >
              THE WHOLE PLACE. JUST FOR YOUR GROUP.
            </h2>

            <p
              style={{
                fontSize: 'clamp(1.05rem, 2.2vw, 1.28rem)',
                fontWeight: 400,
                color: 'rgba(244, 241, 232, 0.9)',
                marginBottom: '40px',
                lineHeight: 1.65,
                maxWidth: '720px',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Book one date and enjoy the entire venue exclusively with your family and friends. No crowds. No sharing. Just pure holiday joy!
            </p>
          </Reveal>

          {/* Perks Grid */}
          <StaggerGroup
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '14px',
              maxWidth: '840px',
              margin: '0 auto 44px auto',
              textAlign: 'left',
            }}
          >
            {perks.map((p, idx) => (
              <StaggerItem key={idx}>
                <div
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.09)',
                    backdropFilter: 'blur(10px)',
                    padding: '14px 18px',
                    borderRadius: '14px',
                    border: '1px solid rgba(85, 214, 194, 0.28)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontSize: '0.94rem',
                    fontWeight: 500,
                    color: '#FFFFFF',
                    height: '100%',
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: '#55D6C2',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: '#073B3A',
                    }}
                  >
                    <Check size={14} strokeWidth={3} />
                  </div>
                  <span>{p}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Luxury Exclusive Price Card */}
          <Reveal delay={0.08}>
            <div
              style={{
                display: 'inline-block',
                backgroundColor: '#FFFFFF',
                padding: 'clamp(22px, 4vw, 30px) clamp(20px, 4vw, 46px)',
                borderRadius: '28px',
                boxShadow: '0 24px 60px -12px rgba(4, 37, 36, 0.48)',
                border: '1.5px solid rgba(85, 214, 194, 0.6)',
                marginBottom: '36px',
                maxWidth: '100%',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#073B3A',
                  color: '#55D6C2',
                  padding: '5px 15px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                  marginBottom: '14px',
                }}
              >
                <Flame size={13} color="#55D6C2" />
                <span>OFFER IS GOING ON NOW • BOOK NOW!</span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span
                    style={{
                      fontSize: 'clamp(1.45rem, 3.6vw, 2rem)',
                      fontWeight: 600,
                      color: '#7C9492',
                      textDecoration: 'line-through',
                      textDecorationColor: '#B8423A',
                      textDecorationThickness: '2.5px',
                    }}
                  >
                    ₹5,000
                  </span>
                  <span
                    style={{
                      backgroundColor: '#EBFBF8',
                      color: '#073B3A',
                      border: '1px solid rgba(85, 214, 194, 0.65)',
                      fontSize: '0.74rem',
                      fontWeight: 800,
                      padding: '3px 9px',
                      borderRadius: 'var(--radius-full)',
                    }}
                  >
                    40% OFF
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2.65rem, 6vw, 4rem)',
                    fontWeight: 700,
                    color: '#073B3A',
                    lineHeight: 1,
                  }}
                >
                  ₹3,000{' '}
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
                      color: '#087E83',
                      fontWeight: 800,
                      letterSpacing: '0.05em',
                    }}
                  >
                    / FULL DAY
                  </span>
                </div>
              </div>

              <div
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  marginTop: '12px',
                  fontWeight: 500,
                }}
              >
                One flat fee for your entire family & friends group • Entire private venue exclusively for you
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <button
              onClick={onCheckDate}
              className="btn btn-mint btn-lg"
              style={{ fontSize: '1.05rem', padding: '18px 40px' }}
            >
              <CalendarSearch size={22} />
              <span>CHECK YOUR DATE AVAILABILITY</span>
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
