'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  CalendarSearch,
  CalendarCheck,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Flame,
} from 'lucide-react';
import { RESORT_EASE } from '@/components/MotionPrimitives';

interface HeroProps {
  onCheckAvailability: () => void;
  onBookNow: () => void;
}

export default function Hero({ onCheckAvailability, onBookNow }: HeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  const whatsappUrl =
    'https://wa.me/918778038383?text=' +
    encodeURIComponent(
      'Hello Thendral Day Out, I would like to enquire about a private full-day booking. My preferred date is ______'
    );

  const badges = [
    { icon: '💦', label: 'Swimming Pool & Falls' },
    { icon: '👨‍👩‍👧‍👦', label: 'Family & Friends Fun' },
    { icon: '🎉', label: 'Birthday Celebrations' },
    { icon: '🌿', label: 'Tropical Garden Space' },
  ];

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(165deg, #073B3A 0%, #087E83 62%, #073B3A 100%)',
        color: '#FFFFFF',
        paddingTop: 'clamp(48px, 6vw, 76px)',
        paddingBottom: 'clamp(96px, 10vw, 134px)',
      }}
    >
      {/* Real Venue Swimming Pool Backdrop with subtle scroll parallax */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-6% 0',
          zIndex: 1,
          y: bgY,
          scale: bgScale,
          opacity: 0.42,
        }}
      >
        <Image
          src="/images/pool-main.jpg"
          alt="Thendral Day Out Swimming Pool in Panpoli Tenkasi"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center 42%' }}
        />
      </motion.div>

      {/* Deep Luxury Tropical Gradient & Soft Water Glow Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'radial-gradient(ellipse 70% 55% at 50% 25%, rgba(85, 214, 194, 0.22) 0%, rgba(8, 126, 131, 0.52) 48%, rgba(7, 59, 58, 0.90) 100%)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'linear-gradient(180deg, rgba(4, 37, 36, 0.45) 0%, rgba(7, 59, 58, 0.2) 40%, rgba(4, 37, 36, 0.72) 100%)',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 3 }}>
        {/* Highlight Badges Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: RESORT_EASE }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '28px',
          }}
        >
          {badges.map((b) => (
            <div key={b.label} className="floating-badge">
              <span>{b.icon}</span>
              <span>{b.label}</span>
            </div>
          ))}
        </motion.div>

        <div
          style={{
            maxWidth: '940px',
            margin: '0 auto',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* Location Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: RESORT_EASE }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              backgroundColor: 'rgba(4, 37, 36, 0.42)',
              backdropFilter: 'blur(10px)',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(85, 214, 194, 0.35)',
              fontSize: '0.86rem',
              color: '#F4F1E8',
              marginBottom: '18px',
              fontWeight: 600,
              letterSpacing: '0.02em',
            }}
          >
            <MapPin size={15} color="#55D6C2" />
            <span>📍 Panpoli, Tenkasi • Near Panpoli Thaika Bus Stop</span>
          </motion.div>

          {/* Brand Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: RESORT_EASE }}
            style={{ marginBottom: '8px' }}
          >
            <span
              style={{
                fontSize: '0.84rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#55D6C2',
              }}
            >
              by THENDRAL GROUPS
            </span>
          </motion.div>

          {/* Hero Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: RESORT_EASE }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.55rem, 6.8vw, 4.9rem)',
              fontWeight: 700,
              lineHeight: 1.04,
              color: '#FFFFFF',
              letterSpacing: '-0.02em',
              marginBottom: '14px',
              textShadow: '0 8px 28px rgba(4, 37, 36, 0.45)',
            }}
          >
            THENDRAL DAY OUT
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: RESORT_EASE }}
            style={{
              fontSize: 'clamp(1rem, 2.4vw, 1.24rem)',
              fontWeight: 600,
              color: '#55D6C2',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '18px',
            }}
          >
            Swim • Play • Celebrate • Make Memories
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: RESORT_EASE }}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.45rem, 3.6vw, 2.25rem)',
              fontWeight: 600,
              color: '#F4F1E8',
              marginBottom: '8px',
              lineHeight: 1.2,
            }}
          >
            Your Private Day Out Starts Here.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: RESORT_EASE }}
            style={{
              fontSize: 'clamp(1rem, 2vw, 1.18rem)',
              fontWeight: 400,
              color: 'rgba(244, 241, 232, 0.88)',
              marginBottom: '34px',
              maxWidth: '640px',
            }}
          >
            One booking. One day. Your entire place.
          </motion.p>

          {/* Promotional Luxury Price Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.42, ease: RESORT_EASE }}
            className="hero-price-bubble"
            style={{ marginBottom: '32px' }}
          >
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: '#073B3A',
                color: '#55D6C2',
                padding: '6px 16px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.78rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '14px',
              }}
            >
              <Flame size={14} color="#55D6C2" />
              <span>🔥 OFFER IS GOING ON NOW! BOOK NOW!</span>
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
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(1.5rem, 3.8vw, 2.1rem)',
                    fontWeight: 600,
                    color: '#7C9492',
                    textDecoration: 'line-through',
                    textDecorationColor: '#B8423A',
                    textDecorationThickness: '2.5px',
                    lineHeight: 1,
                  }}
                >
                  ₹5,000
                </span>
                <span
                  style={{
                    backgroundColor: '#EBFBF8',
                    color: '#073B3A',
                    border: '1px solid rgba(85, 214, 194, 0.7)',
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: 'var(--radius-full)',
                    letterSpacing: '0.03em',
                  }}
                >
                  SAVE ₹2,000 (40% OFF)
                </span>
              </div>

              <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(2.85rem, 6.8vw, 4.2rem)',
                    fontWeight: 700,
                    color: '#073B3A',
                    lineHeight: 1,
                    letterSpacing: '-0.02em',
                  }}
                >
                  ₹3,000
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 'clamp(1rem, 2.2vw, 1.25rem)',
                    fontWeight: 800,
                    color: '#087E83',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  / FULL DAY
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--text-secondary)',
                fontSize: '0.88rem',
                fontWeight: 600,
                marginTop: '10px',
              }}
            >
              <CheckCircle2 size={15} color="#087E83" />
              <span>Private booking • Entire place exclusively for your group</span>
            </div>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48, ease: RESORT_EASE }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              marginBottom: '22px',
              width: '100%',
            }}
          >
            <button
              onClick={onCheckAvailability}
              className="btn btn-mint btn-lg"
              style={{ flex: '1 1 230px', maxWidth: '285px' }}
            >
              <CalendarSearch size={20} />
              <span>CHECK AVAILABILITY</span>
            </button>

            <button
              onClick={onBookNow}
              className="btn btn-secondary btn-lg"
              style={{
                flex: '1 1 230px',
                maxWidth: '285px',
                borderColor: 'rgba(85, 214, 194, 0.45)',
              }}
            >
              <CalendarCheck size={20} />
              <span>BOOK NOW</span>
            </button>
          </motion.div>

          {/* Secondary Contact Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.54, ease: RESORT_EASE }}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
            }}
          >
            <a
              href="tel:8778038383"
              className="btn btn-ghost-light btn-sm"
              style={{ padding: '11px 20px' }}
            >
              <Phone size={15} color="#55D6C2" />
              <span>CALL: 8778038383</span>
            </a>

            <a
              href="tel:7598611585"
              className="btn btn-ghost-light btn-sm"
              style={{ padding: '11px 20px' }}
            >
              <Phone size={15} color="#55D6C2" />
              <span>CALL: 7598611585</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ padding: '11px 22px' }}
            >
              <MessageCircle size={16} />
              <span>WHATSAPP US</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Organic Wave Transition into Cream Surface */}
      <div className="wave-divider" style={{ position: 'absolute', bottom: -1, left: 0, right: 0, zIndex: 4 }}>
        <svg viewBox="0 0 1200 100" preserveAspectRatio="none" fill="#F4F1E8">
          <path d="M0,45 C220,95 440,5 680,50 C900,90 1060,20 1200,48 L1200,100 L0,100 Z" />
        </svg>
      </div>
    </section>
  );
}
