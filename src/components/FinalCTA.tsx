'use client';

import React from 'react';
import { CalendarSearch, CalendarCheck, Navigation, Phone, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

interface FinalCTAProps {
  onCheckAvailability: () => void;
  onBookNow: () => void;
}

export default function FinalCTA({ onCheckAvailability, onBookNow }: FinalCTAProps) {
  const googleMapsUrl = 'https://maps.app.goo.gl/Ka1aie81ZXqbWSN89';
  const whatsappUrl =
    'https://wa.me/918778038383?text=' +
    encodeURIComponent('Hello Thendral Day Out, I am ready to book the venue for a private full day. Please check availability for my date.');

  return (
    <section
      className="section-padding"
      style={{
        background: 'linear-gradient(155deg, #073B3A 0%, #087E83 68%, #073B3A 100%)',
        color: '#FFFFFF',
        textAlign: 'center',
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
        <Reveal style={{ maxWidth: '860px', margin: '0 auto' }}>
          <div className="section-eyebrow section-eyebrow--light">
            <Sparkles size={14} />
            <span>Ready For Holiday Fun?</span>
          </div>

          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.25rem, 5.8vw, 4rem)',
              fontWeight: 700,
              color: '#FFFFFF',
              lineHeight: 1.08,
              marginBottom: '14px',
            }}
          >
            READY FOR YOUR DAY OUT?
          </h2>

          <p
            style={{
              fontSize: 'clamp(1.05rem, 2.4vw, 1.32rem)',
              fontWeight: 600,
              color: '#55D6C2',
              marginBottom: '20px',
              letterSpacing: '0.06em',
            }}
          >
            Swim. Play. Celebrate. Make Memories.
          </p>

          {/* Offer Banner */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(4, 37, 36, 0.5)',
              color: '#F4F1E8',
              border: '1px solid rgba(85, 214, 194, 0.45)',
              padding: '7px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.8rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '18px',
            }}
          >
            <span>🔥 SPECIAL OFFER IS GOING ON NOW • BOOK NOW!</span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '22px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontSize: 'clamp(1.35rem, 3vw, 1.9rem)',
                fontWeight: 600,
                color: 'rgba(244, 241, 232, 0.6)',
                textDecoration: 'line-through',
                textDecorationColor: '#55D6C2',
                textDecorationThickness: '2.5px',
              }}
            >
              ₹5,000
            </span>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 5.8vw, 3.6rem)',
                fontWeight: 700,
                color: '#FFFFFF',
                lineHeight: 1,
              }}
            >
              ₹3,000
            </span>
            <span
              style={{
                fontSize: 'clamp(0.95rem, 2vw, 1.2rem)',
                fontWeight: 800,
                color: '#55D6C2',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              / FULL DAY
            </span>
            <span
              style={{
                backgroundColor: 'rgba(85, 214, 194, 0.18)',
                color: '#55D6C2',
                border: '1px solid rgba(85, 214, 194, 0.45)',
                fontSize: '0.76rem',
                fontWeight: 800,
                padding: '4px 11px',
                borderRadius: 'var(--radius-full)',
              }}
            >
              SAVE ₹2,000 (40% OFF)
            </span>
          </div>

          <p
            style={{
              fontSize: '1.04rem',
              color: 'rgba(244, 241, 232, 0.88)',
              marginBottom: '36px',
              maxWidth: '660px',
              marginLeft: 'auto',
              marginRight: 'auto',
              lineHeight: 1.7,
            }}
          >
            Book the entire place for your family and friends. Swimming pools, waterfall, playground, party hall, and garden all exclusively to yourselves!
          </p>

          {/* 3 Primary Action Buttons */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '36px',
            }}
          >
            <button
              onClick={onCheckAvailability}
              className="btn btn-mint btn-lg"
              style={{ flex: '1 1 220px', maxWidth: '270px' }}
            >
              <CalendarSearch size={20} />
              <span>CHECK AVAILABILITY</span>
            </button>

            <button
              onClick={onBookNow}
              className="btn btn-secondary btn-lg"
              style={{
                flex: '1 1 220px',
                maxWidth: '270px',
                borderColor: 'rgba(85, 214, 194, 0.45)',
              }}
            >
              <CalendarCheck size={20} />
              <span>BOOK NOW</span>
            </button>

            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost-light btn-lg"
              style={{ flex: '1 1 220px', maxWidth: '270px' }}
            >
              <Navigation size={19} color="#55D6C2" />
              <span>GET DIRECTIONS</span>
            </a>
          </div>

          {/* Contact Details */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '22px',
              fontSize: '1.05rem',
              fontWeight: 700,
            }}
          >
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Phone size={18} color="#55D6C2" />
              <a href="tel:8778038383" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                8778038383
              </a>
              <span style={{ color: 'rgba(244, 241, 232, 0.4)' }}>/</span>
              <a href="tel:7598611585" style={{ color: '#FFFFFF', textDecoration: 'none' }}>
                7598611585
              </a>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: '#55D6C2',
                textDecoration: 'none',
              }}
            >
              <MessageCircle size={18} color="#55D6C2" />
              <span>💬 WhatsApp Us</span>
            </a>

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#F4F1E8' }}>
              <MapPin size={18} color="#55D6C2" />
              <span>📍 Panpoli, Tenkasi</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
