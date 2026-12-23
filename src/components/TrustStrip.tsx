'use client';

import React from 'react';
import { Waves, Users, PartyPopper, Trees, IndianRupee, Sparkles } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

export default function TrustStrip() {
  const benefits = [
    {
      icon: <Waves size={26} color="#087E83" />,
      title: 'Private Full-Day Experience',
      desc: 'The entire venue is 100% reserved exclusively for your group for the full date.',
    },
    {
      icon: <Users size={26} color="#073B3A" />,
      title: 'Family & Friends',
      desc: 'Bring your family, kids, cousins, and friends together with complete privacy.',
    },
    {
      icon: <PartyPopper size={26} color="#087E83" />,
      title: 'Birthday Celebrations',
      desc: 'Dedicated covered party hall for cake cutting, fun games, and celebrations.',
    },
    {
      icon: <Trees size={26} color="#073B3A" />,
      title: 'Garden & Relaxation',
      desc: 'Relax amidst coconut palms, open breeze, artificial waterfall & outdoor seating.',
    },
    {
      icon: <IndianRupee size={26} color="#087E83" />,
      title: '₹3,000 / Day (Offer!)',
      desc: 'Special offer discounted from ₹5,000! Flat pricing for your entire group — never per person.',
    },
  ];

  return (
    <section
      id="why-us"
      style={{
        backgroundColor: 'var(--resort-cream)',
        paddingTop: '48px',
        paddingBottom: '88px',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header" style={{ marginBottom: '44px' }}>
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>Exclusive Venue Benefits</span>
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.85rem, 3.8vw, 2.7rem)',
              fontWeight: 700,
              color: 'var(--resort-deep)',
              letterSpacing: '-0.015em',
            }}
          >
            ONE BOOKING. ONE DAY. YOUR PRIVATE PLACE.
          </h2>
        </Reveal>

        <StaggerGroup
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(215px, 1fr))',
            gap: '20px',
          }}
        >
          {benefits.map((item, index) => (
            <StaggerItem key={index}>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-lg)',
                  padding: '30px 22px',
                  border: '1px solid var(--border-light)',
                  boxShadow: 'var(--shadow-sm)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  height: '100%',
                  transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = 'rgba(85, 214, 194, 0.7)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                <div
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '18px',
                    backgroundColor: 'var(--resort-mint-soft)',
                    border: '1px solid rgba(8, 126, 131, 0.16)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '18px',
                  }}
                >
                  {item.icon}
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.18rem',
                    fontWeight: 700,
                    color: 'var(--resort-deep)',
                    marginBottom: '8px',
                    lineHeight: 1.25,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.6,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
