'use client';

import React from 'react';
import { CalendarSearch, CalendarCheck, Phone, MessageCircle } from 'lucide-react';

interface StickyMobileBarProps {
  onCheckAvailability: () => void;
  onBookNow: () => void;
}

export default function StickyMobileBar({ onCheckAvailability, onBookNow }: StickyMobileBarProps) {
  const whatsappUrl =
    'https://wa.me/918778038383?text=' +
    encodeURIComponent('Hello Thendral Day Out, I would like to enquire about a private full-day booking.');

  return (
    <div
      className="mobile-sticky-bar"
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        borderTop: '1px solid rgba(7, 59, 58, 0.12)',
        padding: '8px clamp(6px, 2vw, 12px) calc(8px + env(safe-area-inset-bottom, 0px))',
        boxShadow: '0 -8px 24px rgba(7, 59, 58, 0.10)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 'clamp(4px, 1.5vw, 8px)',
      }}
    >
      <a
        href="tel:8778038383"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px 10px',
          color: 'var(--resort-deep)',
          fontSize: '0.68rem',
          fontWeight: 700,
          borderRadius: '10px',
          flex: '0 0 auto',
          letterSpacing: '0.04em',
        }}
        aria-label="Call 8778038383"
      >
        <Phone size={18} color="var(--resort-teal)" />
        <span>CALL</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6px 8px',
          color: '#167A44',
          fontSize: '0.68rem',
          fontWeight: 700,
          borderRadius: '10px',
          flex: '0 0 auto',
          letterSpacing: '0.02em',
        }}
        aria-label="WhatsApp"
      >
        <MessageCircle size={18} />
        <span>WHATSAPP</span>
      </a>

      <button
        type="button"
        onClick={onCheckAvailability}
        style={{
          flex: '1 1 auto',
          backgroundColor: 'var(--resort-cream)',
          color: 'var(--resort-deep)',
          border: '1.5px solid rgba(7, 59, 58, 0.2)',
          borderRadius: 'var(--radius-full)',
          padding: '10px 10px',
          fontSize: '0.78rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px',
          whiteSpace: 'nowrap',
        }}
      >
        <CalendarSearch size={14} color="var(--resort-teal)" />
        <span>CHECK DATES</span>
      </button>

      <button
        type="button"
        onClick={onBookNow}
        style={{
          flex: '1 1 auto',
          background: 'linear-gradient(135deg, #087E83 0%, #073B3A 100%)',
          color: '#FFFFFF',
          borderRadius: 'var(--radius-full)',
          padding: '10px 12px',
          fontSize: '0.8rem',
          fontWeight: 800,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px',
          boxShadow: '0 6px 16px -4px rgba(7, 59, 58, 0.4)',
          whiteSpace: 'nowrap',
        }}
      >
        <CalendarCheck size={14} color="#55D6C2" />
        <span>BOOK ₹3K</span>
      </button>

      <style jsx>{`
        @media (min-width: 1024px) {
          .mobile-sticky-bar {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
