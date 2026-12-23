'use client';

import React from 'react';
import Image from 'next/image';
import { Waves, Sparkles, Smile, PartyPopper, Trees, Utensils, Shirt, Bath } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

interface FacilityItem {
  id: string;
  title: string;
  label?: string;
  desc: string;
  icon: React.ReactElement;
  image?: string;
  alt?: string;
  foodNotice?: string;
  accentBg: string;
}

export default function Facilities() {
  const facilities: FacilityItem[] = [
    {
      id: 'pool',
      title: 'Swimming Pool',
      label: 'Separate Adult & Kids Spaces',
      desc: 'Crystal clear swimming pool with dedicated shallow areas for kids and deep swimming space for adults.',
      icon: <Waves size={22} color="#087E83" />,
      image: '/images/pool-main.jpg',
      alt: 'Thendral Day Out swimming pool in Panpoli Tenkasi',
      accentBg: '#E8F5F5',
    },
    {
      id: 'waterfall',
      title: 'Artificial Falls',
      label: 'Refreshing Waterfall Feature',
      desc: 'Enjoy a refreshing cascade built into the stone wall within the adult swimming pool for maximum splash fun.',
      icon: <Sparkles size={22} color="#087E83" />,
      image: '/images/falls-feature.jpg',
      alt: 'Thendral Day Out artificial waterfall feature cascading into pool',
      accentBg: '#EBFBF8',
    },
    {
      id: 'kids',
      title: 'Kids Play Area',
      label: 'Safe & Active Playground',
      desc: 'Dedicated outdoor playground with slide, swings, and climbing sets shaded under tropical coconut trees.',
      icon: <Smile size={22} color="#073B3A" />,
      image: '/images/kids-play.jpg',
      alt: 'Thendral Day Out kids playground with slide and swings in Panpoli',
      accentBg: '#EBFBF8',
    },
    {
      id: 'garden',
      title: 'Garden & Relaxation',
      label: 'Tropical Greenery & Palms',
      desc: 'Relax and unwind amidst green lawns, blooming bougainvillea, and tall coconut groves in fresh countryside breeze.',
      icon: <Trees size={22} color="#073B3A" />,
      accentBg: '#E8F5F5',
    },
    {
      id: 'party-hall',
      title: 'Birthday Party Hall',
      label: 'Covered Celebration Hall',
      desc: 'Dedicated covered event hall with high ceilings, ceiling fans, wood wainscoting, and room for cake cutting & music.',
      icon: <PartyPopper size={22} color="#087E83" />,
      image: '/images/party-hall.jpg',
      alt: 'Thendral Day Out birthday celebration hall in Panpoli',
      accentBg: '#FAF3E3',
    },
    {
      id: 'dining',
      title: 'Dining Area',
      label: 'Bring Your Own Prepared Food',
      desc: 'Clean, dry outdoor stone picnic tables and benches shaded under coconut palms where your family can enjoy meals together.',
      icon: <Utensils size={22} color="#073B3A" />,
      image: '/images/dining-area.jpg',
      alt: 'Thendral Day Out real dry dining tables and benches surrounded by garden trees',
      accentBg: '#FAF3E3',
      foodNotice: 'Your Food, Your Celebration • Bring your own prepared food',
    },
    {
      id: 'dressing',
      title: 'Dressing Rooms',
      desc: 'Clean, private changing facilities with wooden seating bench, mirrors, and clothes hooks for guests after swimming.',
      icon: <Shirt size={22} color="#087E83" />,
      accentBg: '#E8F5F5',
    },
    {
      id: 'restrooms',
      title: 'Restrooms',
      desc: 'Well-maintained, hygienic restroom facilities with ceramic washbasins easily accessible across the venue.',
      icon: <Bath size={22} color="#073B3A" />,
      accentBg: '#EBFBF8',
    },
  ];

  return (
    <section
      id="facilities"
      className="section-padding"
      style={{
        backgroundColor: 'var(--resort-cream)',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>All Included In Your Booking</span>
          </div>
          <h2 className="section-title">
            EVERYTHING YOU NEED FOR A GREAT DAY OUT
          </h2>
          <p className="section-desc">
            8 distinct amenities included with every private booking. Every corner is exclusively reserved for your family & friends!
          </p>
        </Reveal>

        {/* Bring Your Own Prepared Food Notice Banner */}
        <Reveal y={18} style={{ marginBottom: '44px' }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid rgba(7, 59, 58, 0.14)',
              borderLeft: '4px solid #087E83',
              borderRadius: '18px',
              padding: '20px 26px',
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              boxShadow: 'var(--shadow-sm)',
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '14px',
                backgroundColor: 'var(--resort-cream)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Utensils size={22} color="#073B3A" />
            </div>
            <div style={{ fontSize: '0.96rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              <strong style={{ color: 'var(--resort-deep)', fontFamily: 'var(--font-heading)', fontSize: '1.08rem' }}>
                Bring Your Own Prepared Food:
              </strong>{' '}
              Guests are warmly welcome to bring their own home-cooked or prepared food and refreshments to enjoy in our dedicated dining space. Please note that Thendral Day Out does not provide restaurant, catering, or cooking services.
            </div>
          </div>
        </Reveal>

        {/* 8 Visually Consistent Luxury Facility Cards */}
        <StaggerGroup
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 272px), 1fr))',
            gap: '24px',
          }}
        >
          {facilities.map((fac) => (
            <StaggerItem key={fac.id}>
              <article className="facility-fun-card">
                {fac.image ? (
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16/11',
                      overflow: 'hidden',
                      backgroundColor: '#E8E3D5',
                    }}
                  >
                    <Image
                      src={fac.image}
                      alt={fac.alt || fac.title}
                      fill
                      className="facility-img-zoom"
                      style={{ objectFit: 'cover' }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(7, 59, 58, 0.25) 0%, transparent 45%)',
                        pointerEvents: 'none',
                      }}
                    />
                    {fac.label && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.94)',
                          backdropFilter: 'blur(8px)',
                          color: 'var(--resort-deep)',
                          border: '1px solid rgba(7, 59, 58, 0.12)',
                          padding: '5px 12px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                          boxShadow: 'var(--shadow-sm)',
                        }}
                      >
                        {fac.label}
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      aspectRatio: '16/11',
                      background: 'linear-gradient(145deg, #073B3A 0%, #087E83 100%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        position: 'absolute',
                        top: '-30px',
                        right: '-30px',
                        width: '130px',
                        height: '130px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(85, 214, 194, 0.14)',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        bottom: '-24px',
                        left: '-24px',
                        width: '96px',
                        height: '96px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(244, 241, 232, 0.08)',
                      }}
                    />

                    {fac.label && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '12px',
                          left: '12px',
                          backgroundColor: 'rgba(255, 255, 255, 0.15)',
                          backdropFilter: 'blur(8px)',
                          color: '#F4F1E8',
                          border: '1px solid rgba(85, 214, 194, 0.35)',
                          padding: '5px 12px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.73rem',
                          fontWeight: 700,
                        }}
                      >
                        {fac.label}
                      </div>
                    )}

                    <div
                      className="facility-img-zoom"
                      style={{
                        width: '74px',
                        height: '74px',
                        borderRadius: '22px',
                        backgroundColor: 'rgba(255, 255, 255, 0.12)',
                        border: '1.5px solid rgba(85, 214, 194, 0.45)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        zIndex: 2,
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      {React.cloneElement(fac.icon as React.ReactElement<{ size?: number; color?: string }>, {
                        size: 36,
                        color: '#55D6C2',
                      })}
                    </div>
                  </div>
                )}

                <div
                  style={{
                    padding: '22px 22px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '12px',
                        backgroundColor: fac.accentBg,
                        border: '1px solid rgba(8, 126, 131, 0.14)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {fac.icon}
                    </div>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.26rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        lineHeight: 1.2,
                      }}
                    >
                      {fac.title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontSize: '0.91rem',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.62,
                      flexGrow: 1,
                    }}
                  >
                    {fac.desc}
                  </p>

                  {fac.foodNotice && (
                    <div
                      style={{
                        marginTop: '14px',
                        padding: '8px 12px',
                        backgroundColor: 'var(--resort-cream)',
                        border: '1px solid rgba(7, 59, 58, 0.12)',
                        borderRadius: '10px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                      }}
                    >
                      🍱 {fac.foodNotice}
                    </div>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
