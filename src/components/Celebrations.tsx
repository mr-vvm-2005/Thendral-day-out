'use client';

import React from 'react';
import Image from 'next/image';
import { PartyPopper, Cake, Users, Waves, Sparkles, CalendarCheck } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

interface CelebrationsProps {
  onCheckAvailability: () => void;
}

export default function Celebrations({ onCheckAvailability }: CelebrationsProps) {
  const partyFeatures = [
    {
      icon: <Cake size={22} color="#087E83" />,
      title: 'Birthday Parties',
      desc: 'Cake cutting in the covered celebration hall with ceiling fans and plenty of space for family seating.',
    },
    {
      icon: <Waves size={22} color="#073B3A" />,
      title: 'Swimming & Splash',
      desc: 'Adult pool with artificial waterfall plus dedicated safe kids pool for hours of aquatic fun.',
    },
    {
      icon: <Users size={22} color="#087E83" />,
      title: 'Family & Friends',
      desc: 'Bring all generations together under one private roof without rush, time limits, or public crowds.',
    },
    {
      icon: <Sparkles size={22} color="#073B3A" />,
      title: 'Garden & Dining',
      desc: 'Dine outdoors in stone tables shaded by coconut trees with your own delicious home-prepared food.',
    },
  ];

  return (
    <section
      id="celebrations"
      className="section-padding"
      style={{
        backgroundColor: '#FFFFFF',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: 'clamp(36px, 5vw, 56px)',
            alignItems: 'center',
          }}
        >
          {/* Text Content */}
          <Reveal>
            <div className="section-eyebrow">
              <PartyPopper size={14} />
              <span>Parties & Family Gatherings</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 4.4vw, 3.2rem)',
                fontWeight: 700,
                color: 'var(--resort-deep)',
                lineHeight: 1.14,
                marginBottom: '18px',
              }}
            >
              MAKE THEIR DAY EXTRA SPECIAL 🎉
            </h2>

            <p
              style={{
                fontSize: '1.06rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.72,
                marginBottom: '28px',
              }}
            >
              Celebrate birthdays with swimming, games, food brought by your group and plenty of memories. Thendral Day Out provides the complete combination: a covered celebration hall, swimming pools, children playground, garden, and dining space.
            </p>

            <StaggerGroup
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))',
                gap: '14px',
                marginBottom: '26px',
              }}
            >
              {partyFeatures.map((item, idx) => (
                <StaggerItem key={idx}>
                  <div
                    style={{
                      backgroundColor: 'var(--resort-cream)',
                      padding: '18px',
                      borderRadius: '18px',
                      border: '1px solid var(--border-light)',
                      height: '100%',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          borderRadius: '10px',
                          backgroundColor: '#FFFFFF',
                          border: '1px solid rgba(8, 126, 131, 0.16)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {item.icon}
                      </div>
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '1.1rem',
                          fontWeight: 700,
                          color: 'var(--resort-deep)',
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                      {item.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <div
              style={{
                padding: '14px 18px',
                backgroundColor: '#FAF3E3',
                border: '1px solid rgba(201, 138, 46, 0.35)',
                borderRadius: '14px',
                fontSize: '0.89rem',
                color: '#6E4B15',
                marginBottom: '28px',
                lineHeight: 1.58,
              }}
            >
              🎈 <strong>Self-Arranged Celebrations:</strong> Booking includes exclusive use of the party hall, pool, and facilities. Guests arrange their own birthday cake, food, and custom party decorations.
            </div>

            <button onClick={onCheckAvailability} className="btn btn-primary btn-lg">
              <CalendarCheck size={20} />
              <span>PLAN YOUR CELEBRATION</span>
            </button>
          </Reveal>

          {/* Photo Showcase */}
          <Reveal delay={0.12} y={28} style={{ position: 'relative' }}>
            <div
              className="facility-fun-card"
              style={{
                borderRadius: '28px',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid var(--border-light)',
                aspectRatio: '4/3',
                position: 'relative',
                backgroundColor: 'var(--resort-cream)',
              }}
            >
              <Image
                src="/images/party-hall.jpg"
                alt="Thendral Day Out birthday party hall in Panpoli Tenkasi"
                fill
                className="facility-img-zoom"
                style={{ objectFit: 'cover' }}
              />
            </div>

            <div
              className="floating-caption-card"
              style={{
                backgroundColor: '#073B3A',
                color: '#FFFFFF',
                padding: '16px 22px',
                borderRadius: '18px',
                boxShadow: 'var(--shadow-lg)',
                border: '1px solid rgba(85, 214, 194, 0.32)',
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
                    letterSpacing: '0.1em',
                  }}
                >
                  Covered Party Hall
                </div>
                <div
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    fontFamily: 'var(--font-heading)',
                  }}
                >
                  Smooth Flooring & High Roof with Ceiling Fans
                </div>
              </div>
              <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🎂</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
