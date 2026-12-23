'use client';

import React from 'react';
import { MapPin, Phone, MessageCircle, Navigation, Clock } from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

export default function LocationSection() {
  const googleMapsUrl = 'https://maps.app.goo.gl/Ka1aie81ZXqbWSN89';
  const whatsappUrl =
    'https://wa.me/918778038383?text=' +
    encodeURIComponent('Hello Thendral Day Out, I would like to get directions and check availability for a day out.');

  return (
    <section
      id="location"
      className="section-padding"
      style={{
        backgroundColor: 'var(--resort-cream)',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <MapPin size={14} />
            <span>Panpoli, Tenkasi Destination</span>
          </div>
          <h2 className="section-title">
            FIND US IN PANPOLI 📍
          </h2>
          <p className="section-desc">
            Conveniently located near Panpoli Thaika Bus Stop in Tenkasi, surrounded by green countryside and fresh breeze.
          </p>
        </Reveal>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '28px',
            alignItems: 'stretch',
          }}
        >
          {/* Contact & Location Info Card */}
          <Reveal>
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '28px',
                padding: 'clamp(24px, 4.5vw, 38px) clamp(20px, 4vw, 32px)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
              }}
            >
              <div>
                {/* Address */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '26px' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      backgroundColor: 'var(--resort-teal-soft)',
                      border: '1px solid rgba(8, 126, 131, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <MapPin size={23} color="#087E83" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        marginBottom: '4px',
                      }}
                    >
                      Venue Address
                    </h3>
                    <p style={{ fontSize: '0.98rem', color: 'var(--text-secondary)', lineHeight: 1.6, fontWeight: 500 }}>
                      Near Panpoli Thaika Bus Stop,<br />
                      Panpoli, Tenkasi,<br />
                      Tamil Nadu, India
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '26px' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      backgroundColor: 'var(--resort-mint-soft)',
                      border: '1px solid rgba(85, 214, 194, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Phone size={23} color="#073B3A" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        marginBottom: '4px',
                      }}
                    >
                      Direct Phone Contact
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <a
                        href="tel:8778038383"
                        style={{
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: 'var(--resort-teal)',
                          letterSpacing: '0.02em',
                          textDecoration: 'none',
                        }}
                      >
                        8778038383
                      </a>
                      <a
                        href="tel:7598611585"
                        style={{
                          fontSize: '1.3rem',
                          fontWeight: 800,
                          color: 'var(--resort-teal)',
                          letterSpacing: '0.02em',
                          textDecoration: 'none',
                        }}
                      >
                        7598611585
                      </a>
                    </div>
                    <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                      Call or WhatsApp our team anytime
                    </div>
                  </div>
                </div>

                {/* Timings */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', marginBottom: '32px' }}>
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      backgroundColor: '#FAF3E3',
                      border: '1px solid rgba(201, 138, 46, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Clock size={23} color="#9E6A1C" />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.22rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        marginBottom: '4px',
                      }}
                    >
                      Full-Day Access Hours
                    </h3>
                    <p style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                      09:00 AM – 06:00 PM (Exclusive full-day booking for ₹3,000)
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <Navigation size={19} />
                  <span>📍 GET DIRECTIONS</span>
                </a>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                  <a href="tel:8778038383" className="btn btn-outline btn-sm" style={{ padding: '11px 12px' }}>
                    <Phone size={15} color="var(--resort-teal)" />
                    <span>CALL 8778038383</span>
                  </a>

                  <a href="tel:7598611585" className="btn btn-outline btn-sm" style={{ padding: '11px 12px' }}>
                    <Phone size={15} color="var(--resort-teal)" />
                    <span>CALL 7598611585</span>
                  </a>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                  style={{ width: '100%', padding: '12px 18px' }}
                >
                  <MessageCircle size={17} />
                  <span>WHATSAPP US</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Interactive Google Maps Frame */}
          <Reveal delay={0.1}>
            <div
              style={{
                borderRadius: '28px',
                overflow: 'hidden',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-md)',
                position: 'relative',
                minHeight: '420px',
                height: '100%',
                backgroundColor: '#E8E3D5',
              }}
            >
              <iframe
                title="Thendral Day Out Location Panpoli Tenkasi"
                src="https://maps.google.com/maps?q=9.0184843,77.261947&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '420px', width: '100%', display: 'block' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
