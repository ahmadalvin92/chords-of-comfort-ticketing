import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import LocationSection from '@/components/LocationSection';
import SeatPlanPreviewSection from '@/components/SeatPlanPreviewSection';
import CastCarouselSection from '@/components/CastCarouselSection';
import AboutSection from '@/components/AboutSection';
import TermsSection from '@/components/TermsSection';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-[#FAF6ED]">
      {/* Navigation Bar (Mobile: Logo + IG/TikTok/WA; Desktop: Links + Socials + Book Tickets) */}
      <Navbar variant="home" />

      {/* 1. Hero Title + Poster + Concise Description + Schedule & Time (18:30 Gate / 19:00 Showtime) */}
      <HeroSection />

      {/* 2. Venue & Interactive Google Maps */}
      <LocationSection />

      {/* 3. Seat Plan Preview + "Select Seats" (/tickets) + How to Book + Seat Selection Guidelines */}
      <SeatPlanPreviewSection />

      {/* 4. Swipeable All-Cast Carousel */}
      <CastCarouselSection />

      {/* 5. About / Concise 2-Paragraph Synopsis */}
      <AboutSection />

      {/* 6. Terms & Conditions */}
      <TermsSection />

      {/* 7. Frequently Asked Questions */}
      <FaqSection />

      {/* 8. Contact Info & Footer */}
      <Footer />
    </main>
  );
}
