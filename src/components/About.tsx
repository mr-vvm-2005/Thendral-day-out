'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

export default function About() {
  const highlights = [
    'Private full-day booking exclusively for your family and friends',
    'Adult swimming pool with refreshing artificial waterfall feature',
    'Dedicated safe kids pool and outdoor play area with slide',
    'Spacious covered birthday party hall for special celebrations',
    'Lush tropical garden surrounded by scenic Panpoli coconut groves',
    'Dedicated dining area — guests welcome to bring prepared food',
  ];

  return (
    <section
      id="about"
      className="section-padding"
      style={{
        backgroundColor: '#FFFFFF',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle aqua atmospheric accent */}
      <div
        style={{
          position: 'absolute',
          top: '-12%',
          right: '-8%',
          width: '440px',
          height: '440px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(85, 214, 194, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(36px, 5vw, 64px)',
            alignItems: 'center',
          }}
        >
          {/* Visual Showcase */}
          <Reveal y={26} style={{ position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                top: '-14px',
                left: '16px',
                zIndex: 3,
                backgroundColor: '#FFFFFF',
                border: '1px solid rgba(8, 126, 131, 0.22)',
                padding: '8px 16px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700,
                fontSize: '0.84rem',
                color: 'var(--resort-deep)',
                boxShadow: 'var(--shadow-md)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span>☀️</span>
              <span>Sunny Tropical Day Out</span>
            </div>

            <div
              className="facility-fun-card"
              style={{
                borderRadius: '28px',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-lg)',
                aspectRatio: '16/11',
                position: 'relative',
                backgroundColor: 'var(--resort-cream)',
              }}
            >
              <Image
                src="/images/venue-collage.jpg"
                alt="Thendral Day Out venue overview in Panpoli Tenkasi showing pool, play area, dining, and hall"
                fill
                className="facility-img-zoom"
                style={{ objectFit: 'cover' }}
              />
            </div>

            {/* Exclusive Booking Highlight Card */}
            <div
              className="floating-caption-card"
              style={{
                left: 'auto',
                right: '16px',
                maxWidth: 'calc(100% - 32px)',
                backgroundColor: '#073B3A',
                color: '#FFFFFF',
                padding: '16px 22px',
                borderRadius: '20px',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(85, 214, 194, 0.3)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '14px',
                zIndex: 3,
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  backgroundColor: 'rgba(85, 214, 194, 0.16)',
                  border: '1px solid rgba(85, 214, 194, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Heart size={23} color="#55D6C2" />
              </div>
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    color: '#55D6C2',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  100% Private Venue
                </div>
                <div
                  style={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  Only 1 Booking Per Day
                </div>
              </div>
            </div>
          </Reveal>

          {/* Editorial Content */}
          <Reveal delay={0.1} y={24}>
            <div className="section-eyebrow">
              <Sparkles size={14} />
              <span>Welcome to Thendral Day Out</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4.4vw, 3.2rem)',
                fontWeight: 700,
                color: 'var(--resort-deep)',
                lineHeight: 1.14,
                marginBottom: '20px',
              }}
            >
              A DAY MADE FOR YOUR PEOPLE
            </h2>

            <p
              style={{
                fontSize: '1.1rem',
                color: 'var(--text-primary)',
                lineHeight: 1.72,
                marginBottom: '16px',
                fontWeight: 500,
              }}
            >
              <strong>THENDRAL DAY OUT</strong> is a private family-friendly destination in Panpoli, Tenkasi, designed for swimming, playing, relaxing and celebrating together.
            </p>

            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.72,
                marginBottom: '28px',
              }}
            >
              Unlike public swimming pools or crowded parks where you share amenities with strangers, Thendral Day Out gives your group the <strong>entire place exclusively for the booked day</strong>. Splash in the pool, let the kids race down the slide, celebrate a birthday in the hall, and enjoy home-cooked meals in the open garden dining area!
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '12px',
                marginBottom: '32px',
              }}
            >
              {highlights.map((text, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div
                    style={{
                      marginTop: '3px',
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--resort-mint-soft)',
                      border: '1px solid rgba(8, 126, 131, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <CheckCircle2 size={14} color="var(--resort-teal)" />
                  </div>
                  <span style={{ fontSize: '0.92rem', color: 'var(--text-primary)', fontWeight: 500, lineHeight: 1.5 }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <a href="#availability" className="btn btn-primary">
                <span>Check Available Dates</span>
              </a>
              <a href="#facilities" className="btn btn-outline">
                <span>See All 8 Facilities</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
