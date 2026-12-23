'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, ChevronDown } from 'lucide-react';
import { Reveal, RESORT_EASE } from '@/components/MotionPrimitives';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is the price?',
      a: 'Special Offer: ₹3,000 for the full-day private booking (Discounted from ₹5,000 — limited-time 40% offer is going on now!).',
    },
    {
      q: 'Is the price per person?',
      a: 'No. The booking is for the venue for the selected date.',
    },
    {
      q: 'Can we bring our own food?',
      a: 'Yes. Guests can bring their own prepared food and use the dining area.',
    },
    {
      q: 'Is there a swimming pool for children?',
      a: 'Yes. Separate adult and kids swimming spaces are available.',
    },
    {
      q: 'Is the entire place private?',
      a: 'A confirmed booking reserves the venue exclusively for the booking group for that date.',
    },
    {
      q: 'How do I book?',
      a: 'Check availability, select your date and contact the business through WhatsApp or phone.',
    },
    {
      q: 'Do you provide food or catering?',
      a: 'No. Thendral Day Out does not operate a restaurant or catering service. Guests are welcome to bring their own prepared meals and use our dry dining area.',
    },
    {
      q: 'Can I celebrate a birthday party here?',
      a: 'Yes! The venue includes a dedicated covered birthday party hall along with the swimming pool, artificial waterfall, kids playground, garden, and dining area.',
    },
  ];

  return (
    <section id="faq" className="section-padding" style={{ backgroundColor: '#FFFFFF' }}>
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <HelpCircle size={14} />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="section-title">
            Everything You Need To Know
          </h2>
          <p className="section-desc">
            Clear answers to common questions about your private day out booking.
          </p>
        </Reveal>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const btnId = `faq-trigger-${index}`;

            return (
              <div
                key={index}
                style={{
                  backgroundColor: isOpen ? 'var(--resort-cream)' : '#FFFFFF',
                  border: isOpen ? '1px solid rgba(8, 126, 131, 0.3)' : '1px solid var(--border-light)',
                  borderRadius: '18px',
                  marginBottom: '12px',
                  overflow: 'hidden',
                  transition: 'background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease',
                  boxShadow: isOpen ? 'var(--shadow-sm)' : 'none',
                }}
              >
                <button
                  id={btnId}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    textAlign: 'left',
                    gap: '16px',
                  }}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.14rem',
                      fontWeight: 700,
                      color: isOpen ? 'var(--resort-teal)' : 'var(--resort-deep)',
                      lineHeight: 1.35,
                    }}
                  >
                    {item.q}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: RESORT_EASE }}
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: isOpen ? '#FFFFFF' : 'var(--resort-cream)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isOpen ? 'var(--resort-teal)' : 'var(--resort-deep)',
                      flexShrink: 0,
                    }}
                  >
                    <ChevronDown size={18} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: RESORT_EASE }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '0 24px 22px 24px',
                          fontSize: '0.96rem',
                          color: 'var(--text-secondary)',
                          lineHeight: 1.7,
                        }}
                      >
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
