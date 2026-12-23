'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';
import { Reveal } from '@/components/MotionPrimitives';

interface AvailabilitySectionProps {
  onSelectDate: (dateStr: string) => void;
}

export default function AvailabilitySection({ onSelectDate }: AvailabilitySectionProps) {
  const [currentDate, setCurrentDate] = useState<Date>(() => new Date());
  const [bookedDates, setBookedDates] = useState<string[]>([]);
  const [pendingDates, setPendingDates] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string>('');
  const [selectedDateStr, setSelectedDateStr] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: 'available' | 'booked' | 'pending'; text: string } | null>(null);

  const fetchAvailability = useCallback(async () => {
    try {
      setLoading(true);
      setFetchError('');
      const res = await fetch('/api/availability', { cache: 'no-store' });
      const data = await res.json();
      if (!res.ok || !data.success || !Array.isArray(data.bookedDates)) {
        setFetchError('Unable to verify live availability right now. Please refresh or call us.');
        return;
      }
      setBookedDates(data.bookedDates);
      setPendingDates(Array.isArray(data.pendingDates) ? data.pendingDates : []);
    } catch (err) {
      console.error('Failed to load availability:', err);
      setFetchError('Unable to verify live availability right now. Please refresh or call us.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleDateClick = (day: number) => {
    if (loading || fetchError) return;

    const monthFormatted = String(month + 1).padStart(2, '0');
    const dayFormatted = String(day).padStart(2, '0');
    const dateStr = `${year}-${monthFormatted}-${dayFormatted}`;

    const cellDate = new Date(`${dateStr}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (cellDate < today) {
      return;
    }

    const isBooked = bookedDates.includes(dateStr);
    const isPending = pendingDates.includes(dateStr);
    setSelectedDateStr(dateStr);

    if (isBooked) {
      setFeedbackMsg({
        type: 'booked',
        text: 'This date is unavailable. Please select another date.',
      });
    } else if (isPending) {
      setFeedbackMsg({
        type: 'pending',
        text: `${dateStr} currently has a pending enquiry. You can still contact us or request to confirm.`,
      });
    } else {
      setFeedbackMsg({
        type: 'available',
        text: `Woohoo! ${dateStr} is available for your private full-day booking!`,
      });
    }
  };

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyCells = Array.from({ length: firstDayIndex }, (_, i) => i);

  return (
    <section
      id="availability"
      className="section-padding"
      style={{
        backgroundColor: 'var(--resort-cream)',
        position: 'relative',
      }}
    >
      <div className="container">
        <Reveal className="section-header">
          <div className="section-eyebrow">
            <CalendarIcon size={14} />
            <span>Interactive Venue Calendar</span>
          </div>
          <h2 className="section-title">
            PICK YOUR DAY
          </h2>
          <p className="section-desc">
            One booking reserves the whole venue for your group. Select any open date below!
          </p>
        </Reveal>

        <Reveal y={20}>
          <div
            style={{
              maxWidth: '760px',
              margin: '0 auto',
              backgroundColor: '#FFFFFF',
              borderRadius: '28px',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
              padding: 'clamp(18px, 4vw, 34px) clamp(14px, 3vw, 28px)',
            }}
          >
            {/* Calendar Header with Navigation */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '22px',
                gap: '12px',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.35rem, 3vw, 1.75rem)',
                  fontWeight: 700,
                  color: 'var(--resort-deep)',
                }}
              >
                {monthNames[month]} {year}
              </h3>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={prevMonth}
                  aria-label="Previous month"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--resort-cream)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--resort-deep)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  onClick={nextMonth}
                  aria-label="Next month"
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    backgroundColor: 'var(--resort-cream)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--resort-deep)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>

            {/* Color & Accessibility Legend */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px',
                padding: '12px 16px',
                backgroundColor: 'var(--resort-cream)',
                borderRadius: '14px',
                marginBottom: '22px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: 'var(--resort-deep)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-available)' }} />
                <span>🟢 Available</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-pending)' }} />
                <span>Enquiry Pending</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: 'var(--color-booked)' }} />
                <span>🔴 Booked</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#C9CECC' }} />
                <span>⚪ Past Date</span>
              </div>
            </div>

            {/* Error State (never falsely shows dates as Open) */}
            {fetchError && (
              <div
                style={{
                  padding: '18px 20px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--color-booked-bg)',
                  border: '1px solid rgba(184, 58, 50, 0.3)',
                  marginBottom: '20px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#8A2620', fontSize: '0.9rem', fontWeight: 600 }}>
                  <AlertTriangle size={20} style={{ flexShrink: 0 }} />
                  <span>{fetchError}</span>
                </div>
                <button
                  type="button"
                  onClick={fetchAvailability}
                  className="btn btn-outline btn-sm"
                  style={{ padding: '8px 14px' }}
                >
                  <RefreshCw size={14} />
                  <span>Retry</span>
                </button>
              </div>
            )}

            {/* Weekday Names */}
            <div className="calendar-grid" style={{ marginBottom: '8px' }}>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="calendar-day-header">
                  {d}
                </div>
              ))}
            </div>

            {/* Loading Skeleton or Verified Live Calendar Grid */}
            {loading ? (
              <div className="calendar-grid" aria-busy="true" aria-label="Loading live date availability">
                {Array.from({ length: 35 }).map((_, i) => (
                  <div key={i} className="skeleton" style={{ aspectRatio: '1', borderRadius: '12px' }} />
                ))}
              </div>
            ) : (
              <div className="calendar-grid">
                {emptyCells.map((_, i) => (
                  <div key={`empty-${i}`} style={{ aspectRatio: '1' }} />
                ))}

                {daysArray.map((day) => {
                  const monthFormatted = String(month + 1).padStart(2, '0');
                  const dayFormatted = String(day).padStart(2, '0');
                  const cellDateStr = `${year}-${monthFormatted}-${dayFormatted}`;

                  const cellDate = new Date(`${cellDateStr}T00:00:00`);
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);

                  const isPast = cellDate < today;
                  const isBooked = bookedDates.includes(cellDateStr);
                  const isPending = pendingDates.includes(cellDateStr);
                  const isSelected = selectedDateStr === cellDateStr;

                  let cellClass = 'calendar-day-cell';
                  let statusLabel = '';
                  if (fetchError) {
                    cellClass += ' unknown';
                    statusLabel = '';
                  } else if (isPast) {
                    cellClass += ' past';
                    statusLabel = '';
                  } else if (isBooked) {
                    cellClass += ' booked';
                    statusLabel = 'Booked';
                  } else if (isPending) {
                    cellClass += ' pending';
                    statusLabel = 'Hold';
                  } else {
                    cellClass += ' available';
                    statusLabel = 'Open';
                  }

                  if (isSelected) {
                    cellClass += ' selected';
                  }

                  return (
                    <button
                      key={day}
                      type="button"
                      disabled={isPast || Boolean(fetchError)}
                      onClick={() => handleDateClick(day)}
                      className={cellClass}
                      aria-label={`Date ${cellDateStr}, status: ${
                        fetchError ? 'unavailable to verify' : isPast ? 'past' : isBooked ? 'booked' : isPending ? 'pending enquiry' : 'available'
                      }`}
                    >
                      <span style={{ fontSize: 'clamp(0.86rem, 2.2vw, 1.02rem)', fontWeight: 700, lineHeight: 1 }}>
                        {day}
                      </span>
                      {!isPast && statusLabel && (
                        <span
                          style={{
                            fontSize: 'clamp(0.5rem, 1.4vw, 0.62rem)',
                            lineHeight: 1,
                            marginTop: '3px',
                            textTransform: 'uppercase',
                            fontWeight: 800,
                            letterSpacing: '0.02em',
                          }}
                        >
                          {statusLabel}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Selected Date Notification Box */}
            {feedbackMsg && (
              <div
                style={{
                  marginTop: '24px',
                  padding: '18px 22px',
                  borderRadius: '18px',
                  backgroundColor:
                    feedbackMsg.type === 'available'
                      ? 'var(--color-available-bg)'
                      : feedbackMsg.type === 'pending'
                        ? 'var(--color-pending-bg)'
                        : 'var(--color-booked-bg)',
                  border: `1.5px solid ${
                    feedbackMsg.type === 'available'
                      ? 'var(--color-available)'
                      : feedbackMsg.type === 'pending'
                        ? 'var(--color-pending)'
                        : 'var(--color-booked)'
                  }`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  {feedbackMsg.type === 'available' ? (
                    <CheckCircle size={24} color="var(--color-available)" style={{ flexShrink: 0 }} />
                  ) : (
                    <AlertTriangle
                      size={24}
                      color={feedbackMsg.type === 'pending' ? 'var(--color-pending)' : 'var(--color-booked)'}
                      style={{ flexShrink: 0 }}
                    />
                  )}
                  <span
                    style={{
                      fontSize: '0.96rem',
                      fontWeight: 700,
                      color:
                        feedbackMsg.type === 'available'
                          ? '#073B3A'
                          : feedbackMsg.type === 'pending'
                            ? '#805012'
                            : '#8A2620',
                    }}
                  >
                    {feedbackMsg.text}
                  </span>
                </div>

                {(feedbackMsg.type === 'available' || feedbackMsg.type === 'pending') && selectedDateStr && (
                  <button
                    onClick={() => onSelectDate(selectedDateStr)}
                    className="btn btn-primary btn-sm"
                    style={{ padding: '11px 22px' }}
                  >
                    <span>BOOK THIS DATE (₹3,000 • OFFER)</span>
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            )}

            {/* Pricing Reminder */}
            <div
              style={{
                marginTop: '22px',
                textAlign: 'center',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
              }}
            >
              Exclusive full-day rate:{' '}
              <s style={{ color: '#7C9492', textDecorationColor: '#B8423A', margin: '0 6px', fontWeight: 600 }}>
                ₹5,000
              </s>{' '}
              <strong style={{ color: 'var(--resort-deep)', fontSize: '1.18rem', fontFamily: 'var(--font-heading)' }}>
                ₹3,000
              </strong>{' '}
              <span
                style={{
                  backgroundColor: '#073B3A',
                  color: '#55D6C2',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  padding: '3px 9px',
                  borderRadius: 'var(--radius-full)',
                  marginLeft: '6px',
                  display: 'inline-block',
                }}
              >
                🔥 OFFER IS GOING ON NOW • BOOK NOW!
              </span>{' '}
              for your entire family & friends!
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
