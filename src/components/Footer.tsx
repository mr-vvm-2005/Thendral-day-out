'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Lock } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#042524',
        color: 'rgba(244, 241, 232, 0.8)',
        paddingTop: '72px',
        paddingBottom: '36px',
        borderTop: '1px solid rgba(85, 214, 194, 0.16)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
            gap: '42px',
            marginBottom: '52px',
          }}
        >
          {/* Brand Col */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
              <div
                style={{
                  position: 'relative',
                  width: '48px',
                  height: '48px',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  backgroundColor: '#FFFFFF',
                  padding: '4px',
                  flexShrink: 0,
                }}
              >
                <Image
                  src="/images/logo.png"
                  alt="Thendral Day Out"
                  width={40}
                  height={40}
                  style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                />
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.22rem',
                    fontWeight: 700,
                    color: '#FFFFFF',
                    lineHeight: 1.1,
                  }}
                >
                  THENDRAL DAY OUT
                </h3>
                <span
                  style={{
                    fontSize: '0.7rem',
                    color: '#55D6C2',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  by Thendral Groups
                </span>
              </div>
            </div>

            <p
              style={{
                fontSize: '0.92rem',
                fontWeight: 600,
                color: '#55D6C2',
                marginBottom: '14px',
                letterSpacing: '0.03em',
              }}
            >
              Swim • Play • Celebrate • Make Memories
            </p>

            <p style={{ fontSize: '0.9rem', color: 'rgba(244, 241, 232, 0.68)', lineHeight: 1.68 }}>
              A private full-day family recreation and celebration destination in Panpoli, Tenkasi. Entire venue exclusively reserved for your booking.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><Link href="/" className="footer-link">Home</Link></li>
              <li><a href="/#facilities" className="footer-link">Facilities</a></li>
              <li><a href="/#gallery" className="footer-link">Gallery</a></li>
              <li><a href="/#availability" className="footer-link">Availability</a></li>
              <li><a href="/#availability" className="footer-link">Booking</a></li>
              <li><a href="/#faq" className="footer-link">FAQ</a></li>
              <li><a href="/#location" className="footer-link">Contact</a></li>
              <li><Link href="/rules" className="footer-link">Rules & Guidelines</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Contact & Location
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.92rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={17} color="#55D6C2" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span style={{ lineHeight: 1.6 }}>
                  Near Panpoli Thaika Bus Stop,<br />
                  Panpoli, Tenkasi, Tamil Nadu
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <Phone size={17} color="#55D6C2" style={{ flexShrink: 0, marginTop: '4px' }} />
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <a href="tel:8778038383" className="footer-link" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.02rem' }}>
                    8778038383
                  </a>
                  <a href="tel:7598611585" className="footer-link" style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.02rem' }}>
                    7598611585
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.78rem',
                fontWeight: 800,
                color: '#FFFFFF',
                marginBottom: '18px',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
              }}
            >
              Policies & Info
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><Link href="/privacy" className="footer-link">Privacy Policy</Link></li>
              <li><Link href="/terms" className="footer-link">Terms & Conditions</Link></li>
              <li><Link href="/cancellation" className="footer-link">Cancellation Policy</Link></li>
              <li style={{ marginTop: '10px' }}>
                <Link
                  href="/admin/login"
                  style={{
                    color: 'rgba(244, 241, 232, 0.5)',
                    fontSize: '0.8rem',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                  }}
                >
                  <Lock size={12} />
                  <span>Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright and Designer Credit */}
        <div
          style={{
            borderTop: '1px solid rgba(244, 241, 232, 0.1)',
            paddingTop: '24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            textAlign: 'center',
            fontSize: '0.86rem',
            color: 'rgba(244, 241, 232, 0.62)',
          }}
        >
          <div>© 2026 Thendral Day Out. All rights reserved.</div>
          <div>
            <a
              href="https://mr-vvm-2005.github.io/New-portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              Website designed by{' '}
              <span
                style={{
                  color: '#55D6C2',
                  fontWeight: 700,
                  textDecoration: 'underline',
                  textUnderlineOffset: '3px',
                }}
              >
                MR.VVM
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
