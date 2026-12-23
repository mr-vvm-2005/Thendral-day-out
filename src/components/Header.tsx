'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageCircle, Menu, X, CalendarCheck, MapPin } from 'lucide-react';
import { RESORT_EASE } from '@/components/MotionPrimitives';

interface HeaderProps {
  onOpenBooking?: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '#about' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Availability', href: '#availability' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#location' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(244, 241, 232, 0.94)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderBottom: scrolled ? '1px solid rgba(7, 59, 58, 0.12)' : '1px solid rgba(7, 59, 58, 0.06)',
        boxShadow: scrolled ? '0 10px 30px -12px rgba(7, 59, 58, 0.16)' : 'none',
        transition: 'background-color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease',
      }}
    >
      {/* Top announcement bar preserving exact promotional offer */}
      <div
        style={{
          background: 'linear-gradient(90deg, #073B3A 0%, #087E83 55%, #073B3A 100%)',
          color: '#FFFFFF',
          padding: '7px 14px',
          textAlign: 'center',
          fontSize: '0.8rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          letterSpacing: '0.03em',
          borderBottom: '1px solid rgba(85, 214, 194, 0.22)',
        }}
      >
        <span>
          🔥 SPECIAL OFFER IS GOING ON NOW:{' '}
          <s style={{ opacity: 0.72, textDecorationColor: '#55D6C2', margin: '0 4px' }}>₹5,000</s>{' '}
          <strong style={{ color: '#55D6C2', fontSize: '0.88rem', fontWeight: 800 }}>
            ₹3,000 / FULL DAY
          </strong>{' '}
          — BOOK NOW!
        </span>
        <span style={{ opacity: 0.45 }}>•</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#F4F1E8' }}>
          <MapPin size={13} color="#55D6C2" /> Panpoli, Tenkasi
        </span>
      </div>

      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: scrolled ? '74px' : '82px',
          transition: 'height 0.25s ease',
          gap: '16px',
        }}
      >
        {/* Brand Hierarchy: THENDRAL DAY OUT / by Thendral Groups (Logo click opens Admin Portal) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <Link
            href="/admin"
            title="Admin Portal (Click to open)"
            aria-label="Open Admin Portal"
            style={{
              position: 'relative',
              width: '50px',
              height: '50px',
              borderRadius: '14px',
              overflow: 'hidden',
              border: '1.5px solid rgba(8, 126, 131, 0.25)',
              boxShadow: 'var(--shadow-sm)',
              backgroundColor: '#FFFFFF',
              padding: '3px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              transition: 'transform 0.25s ease, box-shadow 0.25s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
            }}
          >
            <Image
              src="/images/logo.png"
              alt="Thendral Day Out Logo"
              width={44}
              height={44}
              style={{ objectFit: 'contain', width: '100%', height: '100%' }}
              priority
            />
          </Link>

          <Link href="/" style={{ textDecoration: 'none', minWidth: 0 }}>
            <div
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: 'clamp(1.05rem, 3vw, 1.38rem)',
                color: 'var(--resort-deep)',
                letterSpacing: '-0.01em',
                lineHeight: 1.08,
                whiteSpace: 'nowrap',
              }}
            >
              THENDRAL DAY OUT
            </div>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                color: 'var(--resort-teal)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                marginTop: '2px',
                whiteSpace: 'nowrap',
              }}
            >
              by THENDRAL GROUPS
            </div>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          style={{
            display: 'none',
            alignItems: 'center',
            gap: '4px',
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Quick Actions */}
        <div
          style={{ display: 'none', alignItems: 'center', gap: '10px', flexShrink: 0 }}
          className="desktop-actions"
        >
          <div
            style={{
              padding: '5px 14px',
              borderRadius: 'var(--radius-full)',
              border: '1.5px solid rgba(7, 59, 58, 0.16)',
              backgroundColor: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              lineHeight: 1.22,
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <Phone size={14} color="var(--resort-teal)" style={{ flexShrink: 0 }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', fontSize: '0.76rem' }}>
              <a
                href="tel:8778038383"
                aria-label="Call 8778038383"
                style={{ color: 'var(--resort-deep)', textDecoration: 'none', fontWeight: 700 }}
              >
                8778038383
              </a>
              <a
                href="tel:7598611585"
                aria-label="Call 7598611585"
                style={{ color: 'var(--resort-deep)', textDecoration: 'none', fontWeight: 700 }}
              >
                7598611585
              </a>
            </div>
          </div>

          {onOpenBooking ? (
            <button
              onClick={onOpenBooking}
              className="btn btn-primary btn-sm"
              aria-label="Book venue now"
              style={{ padding: '11px 22px', fontSize: '0.88rem' }}
            >
              <CalendarCheck size={16} />
              <span>BOOK NOW</span>
            </button>
          ) : (
            <Link
              href="/#availability"
              className="btn btn-primary btn-sm"
              style={{ padding: '11px 22px', fontSize: '0.88rem' }}
            >
              <CalendarCheck size={16} />
              <span>BOOK NOW</span>
            </Link>
          )}
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="mobile-toggle"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: '#FFFFFF',
            color: 'var(--resort-deep)',
            border: '1.5px solid rgba(7, 59, 58, 0.16)',
            boxShadow: 'var(--shadow-sm)',
            flexShrink: 0,
          }}
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Animated Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: RESORT_EASE }}
            style={{
              backgroundColor: '#FFFFFF',
              borderTop: '1px solid var(--border-subtle)',
              borderBottom: '2px solid rgba(85, 214, 194, 0.45)',
              padding: '20px 18px 24px',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '18px' }}>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    color: 'var(--resort-deep)',
                    padding: '11px 14px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--resort-cream)',
                    transition: 'background-color 0.2s ease',
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                <a
                  href="tel:8778038383"
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '10px 8px', fontSize: '0.86rem' }}
                >
                  <Phone size={15} color="var(--resort-teal)" />
                  <span>8778038383</span>
                </a>
                <a
                  href="tel:7598611585"
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '10px 8px', fontSize: '0.86rem' }}
                >
                  <Phone size={15} color="var(--resort-teal)" />
                  <span>7598611585</span>
                </a>
              </div>
              <a
                href="https://wa.me/918778038383?text=Hello%20Thendral%20Day%20Out%2C%20I%20would%20like%20to%20enquire%20about%20a%20private%20full-day%20booking."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <MessageCircle size={18} />
                <span>WhatsApp Us</span>
              </a>
              {onOpenBooking ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <CalendarCheck size={19} />
                  <span>Book Venue (₹3,000 / Day)</span>
                </button>
              ) : (
                <Link
                  href="/#availability"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <CalendarCheck size={19} />
                  <span>Book Venue (₹3,000 / Day)</span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex !important;
          }
          .desktop-actions {
            display: flex !important;
          }
          .mobile-toggle {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
