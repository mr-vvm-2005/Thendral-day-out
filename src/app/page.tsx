'use client';

import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import QuickPriceCheck from '@/components/QuickPriceCheck';
import TrustStrip from '@/components/TrustStrip';
import About from '@/components/About';
import Facilities from '@/components/Facilities';
import InstagramShowcase from '@/components/InstagramShowcase';
import PrivateExperience from '@/components/PrivateExperience';
import Celebrations from '@/components/Celebrations';
import Gallery from '@/components/Gallery';
import HowBookingWorks from '@/components/HowBookingWorks';
import AvailabilitySection from '@/components/AvailabilitySection';
import FAQSection from '@/components/FAQSection';
import LocationSection from '@/components/LocationSection';
import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import StickyMobileBar from '@/components/StickyMobileBar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import BookingModal from '@/components/BookingModal';

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBookingDate, setSelectedBookingDate] = useState<string | null>(null);

  const scrollToAvailability = () => {
    const el = document.getElementById('availability');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (date?: string | null) => {
    if (date) {
      setSelectedBookingDate(date);
    }
    setIsBookingOpen(true);
  };

  const handleSelectDateFromCalendar = (dateStr: string) => {
    setSelectedBookingDate(dateStr);
    setIsBookingOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      {/* 1. Header */}
      <Header onOpenBooking={() => handleOpenBooking(null)} />

      <main id="main-content">
        {/* 2. Hero with Promotional Price Card & Badges */}
        <Hero
          onCheckAvailability={scrollToAvailability}
          onBookNow={() => handleOpenBooking(null)}
        />

        {/* 3. Quick Price & Date Availability Strip */}
        <QuickPriceCheck
          onCheckDate={(date) => handleOpenBooking(date)}
          onOpenBooking={() => handleOpenBooking(null)}
        />

        {/* 4. Quick Value Strip */}
        <TrustStrip />

        {/* 5. About */}
        <About />

        {/* 6. Facilities (8 Amenities) */}
        <Facilities />

        {/* 6b. Instagram Reel Showcase & Official Profile CTA */}
        <InstagramShowcase />

        {/* 7. Private Full-Day Experience */}
        <PrivateExperience onCheckDate={scrollToAvailability} />

        {/* 8. Birthday / Celebration */}
        <Celebrations onCheckAvailability={scrollToAvailability} />

        {/* 9. Photo Gallery */}
        <Gallery />

        {/* 10. How Booking Works (6-Step Visual Timeline) */}
        <HowBookingWorks />

        {/* 11. Availability Calendar */}
        <AvailabilitySection onSelectDate={handleSelectDateFromCalendar} />

        {/* 12. FAQ Section */}
        <FAQSection />

        {/* 13. Location */}
        <LocationSection />

        {/* 14. Final Booking CTA */}
        <FinalCTA
          onCheckAvailability={scrollToAvailability}
          onBookNow={() => handleOpenBooking(null)}
        />
      </main>

      {/* 15. Footer */}
      <Footer />

      {/* Floating Instant WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Sticky Mobile Bottom Booking Bar */}
      <StickyMobileBar
        onCheckAvailability={scrollToAvailability}
        onBookNow={() => handleOpenBooking(null)}
      />

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialDate={selectedBookingDate}
      />
    </MotionConfig>
  );
}
