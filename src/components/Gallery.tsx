'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal, RESORT_EASE } from '@/components/MotionPrimitives';

interface GalleryItem {
  id: string;
  category: 'Pool' | 'Kids' | 'Garden' | 'Celebrations' | 'Party Hall' | 'Dining';
  src: string;
  alt: string;
  title: string;
  highlight?: boolean;
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: '1',
      category: 'Pool',
      src: '/images/pool-main.jpg',
      alt: 'Thendral Day Out swimming pool in Panpoli Tenkasi',
      title: 'Main Swimming Pool & Deck',
      highlight: true,
    },
    {
      id: '2',
      category: 'Pool',
      src: '/images/falls-feature.jpg',
      alt: 'Thendral Day Out artificial waterfall cascade feature in pool',
      title: 'Artificial Waterfall Feature',
    },
    {
      id: '3',
      category: 'Kids',
      src: '/images/kids-play.jpg',
      alt: 'Thendral Day Out kids playground with slide and swings in Panpoli Tenkasi',
      title: 'Outdoor Kids Playground & Slide',
    },
    {
      id: '4',
      category: 'Dining',
      src: '/images/dining-area.jpg',
      alt: 'Thendral Day Out outdoor dry dining picnic tables and benches in Panpoli',
      title: 'Outdoor Dining Space (Bring Your Own Food)',
    },
    {
      id: '5',
      category: 'Party Hall',
      src: '/images/party-hall.jpg',
      alt: 'Thendral Day Out celebration and party hall in Panpoli Tenkasi',
      title: 'Celebration & Birthday Party Hall',
    },
    {
      id: '6',
      category: 'Celebrations',
      src: '/images/venue-collage.jpg',
      alt: 'Thendral Day Out celebration and family gathering in Panpoli Tenkasi',
      title: 'Family Gathering & Celebration Moments',
    },
  ];

  const categories = ['All', 'Pool', 'Kids', 'Celebrations', 'Party Hall', 'Dining'];

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const activeImage = activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filteredItems.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, filteredItems.length]);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setActiveIndex(null);
  };

  return (
    <section
      id="gallery"
      className="section-padding"
      style={{
        backgroundColor: 'var(--resort-cream)',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <Camera size={14} />
            <span>Real Venue Photos</span>
          </div>
          <h2 className="section-title">
            SEE THE FUN WAITING FOR YOU
          </h2>
          <p className="section-desc">
            Explore our swimming pool, waterfall, kids playground, garden, and party hall in Panpoli, Tenkasi.
          </p>
        </Reveal>

        {/* Filter Category Pills */}
        <div
          role="tablist"
          aria-label="Filter venue gallery photos"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '40px',
          }}
        >
          {categories.map((cat) => {
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(cat)}
                style={{
                  padding: '10px 22px',
                  borderRadius: 'var(--radius-full)',
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  transition: 'all 0.25s ease',
                  backgroundColor: isActive ? '#073B3A' : '#FFFFFF',
                  color: isActive ? '#55D6C2' : 'var(--text-secondary)',
                  border: isActive ? '1.5px solid #073B3A' : '1.5px solid rgba(7, 59, 58, 0.14)',
                  boxShadow: isActive ? '0 8px 20px -6px rgba(7, 59, 58, 0.35)' : 'var(--shadow-sm)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Animated Gallery Grid */}
        <motion.div layout className="gallery-masonry">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: RESORT_EASE }}
                onClick={() => setActiveIndex(idx)}
                className={`gallery-tile ${item.highlight && activeCategory === 'All' ? 'gallery-tile--featured' : ''}`}
                style={{
                  aspectRatio: item.highlight && activeCategory === 'All' ? undefined : '4/3',
                }}
                aria-label={`View ${item.title}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="gallery-img-zoom"
                  style={{ objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(to top, rgba(4, 37, 36, 0.88) 0%, rgba(7, 59, 58, 0.22) 48%, transparent 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '22px',
                    color: '#FFFFFF',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#55D6C2',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      marginBottom: '4px',
                    }}
                  >
                    {item.category}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      lineHeight: 1.25,
                    }}
                  >
                    {item.title}
                  </span>
                </div>
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.92)',
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#073B3A',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <Maximize2 size={16} />
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Animated Accessible Lightbox Modal */}
        <AnimatePresence>
          {activeImage && activeIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setActiveIndex(null)}
              role="dialog"
              aria-modal="true"
              aria-label={activeImage.title}
              style={{
                position: 'fixed',
                inset: 0,
                zIndex: 100,
                backgroundColor: 'rgba(4, 37, 36, 0.92)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ duration: 0.28, ease: RESORT_EASE }}
                onClick={(e) => e.stopPropagation()}
                style={{
                  position: 'relative',
                  maxWidth: '940px',
                  width: '100%',
                  backgroundColor: '#FFFFFF',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  boxShadow: '0 30px 70px -15px rgba(0, 0, 0, 0.55)',
                }}
              >
                <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', backgroundColor: '#042524' }}>
                  <Image
                    src={activeImage.src}
                    alt={activeImage.alt}
                    fill
                    style={{ objectFit: 'contain' }}
                  />

                  {filteredItems.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveIndex((activeIndex - 1 + filteredItems.length) % filteredItems.length)
                        }
                        aria-label="Previous photo"
                        style={{
                          position: 'absolute',
                          left: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(7, 59, 58, 0.78)',
                          color: '#FFFFFF',
                          border: '1px solid rgba(85, 214, 194, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <ChevronLeft size={22} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveIndex((activeIndex + 1) % filteredItems.length)}
                        aria-label="Next photo"
                        style={{
                          position: 'absolute',
                          right: '14px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          width: '44px',
                          height: '44px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(7, 59, 58, 0.78)',
                          color: '#FFFFFF',
                          border: '1px solid rgba(85, 214, 194, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <ChevronRight size={22} />
                      </button>
                    </>
                  )}
                </div>

                <div
                  style={{
                    padding: '18px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: 'var(--resort-teal)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {activeImage.category} • {activeIndex + 1} / {filteredItems.length}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.35rem',
                        fontWeight: 700,
                        color: 'var(--resort-deep)',
                        marginTop: '2px',
                      }}
                    >
                      {activeImage.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                      {activeImage.alt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--resort-cream)',
                      color: 'var(--resort-deep)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid var(--border-light)',
                      flexShrink: 0,
                    }}
                    aria-label="Close image lightbox"
                  >
                    <X size={20} />
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
