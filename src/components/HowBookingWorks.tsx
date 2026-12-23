'use client';

import React from 'react';
import {
  CalendarSearch,
  UserCheck,
  PhoneCall,
  QrCode,
  ShieldCheck,
  TicketCheck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem } from '@/components/MotionPrimitives';

export default function HowBookingWorks() {
  const steps = [
    {
      num: '01',
      title: 'CHECK DATE',
      desc: 'Pick your preferred date on our live venue calendar.',
      icon: <CalendarSearch size={24} color="#087E83" />,
    },
    {
      num: '02',
      title: 'SHARE DETAILS',
      desc: 'Enter just your name and mobile number. No long forms.',
      icon: <UserCheck size={24} color="#073B3A" />,
    },
    {
      num: '03',
      title: 'CONTACT US',
      desc: 'Connect with our team via Call or WhatsApp instantly.',
      icon: <PhoneCall size={24} color="#087E83" />,
    },
    {
      num: '04',
      title: 'PAY ₹3,000',
      desc: 'Complete your full-day booking payment conveniently via UPI.',
      icon: <QrCode size={24} color="#073B3A" />,
    },
    {
      num: '05',
      title: 'CONFIRMATION',
      desc: 'Admin confirms your payment and reserves your private date.',
      icon: <ShieldCheck size={24} color="#087E83" />,
    },
    {
      num: '06',
      title: 'DIGITAL TICKET',
      desc: 'Receive your verified digital ticket with QR code for entry!',
      icon: <TicketCheck size={24} color="#073B3A" />,
    },
  ];

  return (
    <section
      id="how-it-works"
      className="section-padding"
      style={{
        backgroundColor: '#FFFFFF',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>Super Simple 6-Step Journey</span>
          </div>
          <h2 className="section-title">
            HOW EASY IS IT TO BOOK?
          </h2>
          <p className="section-desc">
            No complicated packages or per-person headcount math. Just pick a date, confirm with us, and get your ticket!
          </p>
        </Reveal>

        <StaggerGroup
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 185px), 1fr))',
            gap: '18px',
          }}
        >
          {steps.map((step, idx) => (
            <StaggerItem key={idx}>
              <div className="booking-step-card">
                <div
                  style={{
                    height: '3px',
                    width: '40px',
                    background: 'linear-gradient(90deg, #087E83 0%, #55D6C2 100%)',
                    borderRadius: '999px',
                    marginBottom: '18px',
                  }}
                />

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '16px',
                  }}
                >
                  <div
                    style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '14px',
                      backgroundColor: 'var(--resort-mint-soft)',
                      border: '1px solid rgba(8, 126, 131, 0.16)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.75rem',
                      fontWeight: 700,
                      color: 'rgba(7, 59, 58, 0.22)',
                      lineHeight: 1,
                    }}
                  >
                    {step.num}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.12rem',
                    fontWeight: 700,
                    color: 'var(--resort-deep)',
                    marginBottom: '8px',
                    lineHeight: 1.25,
                  }}
                >
                  {step.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.58,
                    flexGrow: 1,
                  }}
                >
                  {step.desc}
                </p>

                {idx < steps.length - 1 && (
                  <div
                    style={{
                      marginTop: '14px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'flex-end',
                      color: 'var(--resort-teal)',
                      opacity: 0.65,
                    }}
                    aria-hidden="true"
                  >
                    <ArrowRight size={17} />
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
