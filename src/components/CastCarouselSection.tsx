'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Users } from 'lucide-react';

interface CastSlide {
  id: string;
  name: string;
  role: string;
  subtitle: string;
  src: string;
  isLandscape?: boolean;
}

const CAST_SLIDES: CastSlide[] = [
  {
    id: 'all-cast',
    name: 'All Cast',
    role: 'All Cast',
    subtitle: 'Chords of Comfort • COMM30-6SP',
    src: '/assets/cast/all-cast-cover.jpg',
    isLandscape: true,
  },
  {
    id: 'victoria',
    name: 'Aimy',
    role: 'Victoria',
    subtitle: 'as Victoria',
    src: '/assets/cast/victoria.jpg',
  },
  {
    id: 'oliver',
    name: 'Zain',
    role: 'Oliver',
    subtitle: 'as Oliver',
    src: '/assets/cast/oliver.jpg',
  },
  {
    id: 'margaret',
    name: 'Callista',
    role: 'Margaret',
    subtitle: 'as Margaret',
    src: '/assets/cast/margaret.jpg',
  },
  {
    id: 'victor',
    name: 'Keanu',
    role: 'Victor',
    subtitle: 'as Victor',
    src: '/assets/cast/victor.jpg',
  },
  {
    id: 'lily',
    name: 'Aprilia',
    role: 'Lily',
    subtitle: 'as Lily',
    src: '/assets/cast/lily.jpg',
  },
  {
    id: 'selena',
    name: 'Ratu Aurel',
    role: 'Selena',
    subtitle: 'as Selena',
    src: '/assets/cast/selena.jpg',
  },
  {
    id: 'isabella',
    name: 'Asa',
    role: 'Isabella',
    subtitle: 'as Isabella',
    src: '/assets/cast/isabella.jpg',
  },
  {
    id: 'friend-zee',
    name: 'Zee',
    role: 'Friend 1',
    subtitle: 'as Friend 1',
    src: '/assets/cast/friend-zee.jpg',
  },
  {
    id: 'henry',
    name: 'Benji',
    role: 'Henry',
    subtitle: 'as Henry',
    src: '/assets/cast/henry.jpg',
  },
  {
    id: 'georgina',
    name: 'Anara',
    role: 'Georgina',
    subtitle: 'as Georgina',
    src: '/assets/cast/georgina.jpg',
  },
  {
    id: 'mrs-norris',
    name: 'Ama',
    role: 'Mrs. Norris',
    subtitle: 'as Mrs. Norris',
    src: '/assets/cast/mrs-norris.jpg',
  },
  {
    id: 'mrs-smith',
    name: 'Jennifer',
    role: 'Mrs. Smith',
    subtitle: 'as Mrs. Smith',
    src: '/assets/cast/mrs-smith.jpg',
  },
];

export default function CastCarouselSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  const total = CAST_SLIDES.length;
  const activeSlide = CAST_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = null;
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    if (Math.abs(distance) >= 40) {
      if (distance > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  return (
    <section id="cast" className="py-14 md:py-20 bg-[#182B49] text-white border-b-4 border-[#0F1C30]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Heading */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F4B32A] text-[#0F1C30] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            <Users className="w-4 h-4" />
            <span>ALL CAST GALLERY</span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#FAF6ED] tracking-wider leading-tight">
            MEET THE <span className="text-[#F4B32A]">CAST</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            Swipe or use the arrows to browse all {total} cast spotlights from Chords of Comfort.
          </p>
        </div>

        {/* Interactive Swipeable Carousel Card */}
        <div className="bg-white text-[#182B49] p-3 sm:p-4 rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] space-y-4">

          {/* Slide Viewport */}
          <div
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            className="relative aspect-square max-h-[520px] w-full mx-auto rounded-2xl overflow-hidden border-3 border-[#0F1C30] bg-[#182B49] select-none touch-pan-y"
          >
            <Image
              key={activeSlide.id}
              src={activeSlide.src}
              alt={`${activeSlide.name} - ${activeSlide.subtitle}`}
              fill
              sizes="(max-width: 768px) 92vw, 520px"
              className={
                activeSlide.isLandscape
                  ? 'object-contain'
                  : 'object-cover object-center'
              }
              priority={activeIndex === 0}
            />

            {/* Top Counter Pill */}
            <div className="absolute top-3 left-3 bg-[#182B49]/90 backdrop-blur-xs text-[#F4B32A] font-bebas text-sm px-3 py-1 rounded-lg border border-[#F4B32A] tracking-wider shadow">
              {activeIndex + 1} / {total}
            </div>

            {/* Swipe Hint Badge on First Slide */}
            <div className="absolute top-3 right-3 bg-[#C1272D] text-white font-bebas text-xs px-2.5 py-1 rounded-lg border border-[#0F1C30] tracking-wider shadow sm:hidden">
              SWIPE →
            </div>

            {/* Left / Right Arrow Buttons */}
            <button
              type="button"
              onClick={handlePrev}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/95 hover:bg-[#F4B32A] text-[#0F1C30] border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Previous cast member"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/95 hover:bg-[#F4B32A] text-[#0F1C30] border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Next cast member"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption Bar */}
          <div className="bg-[#FAF6ED] px-4 py-3 rounded-2xl border-2 border-[#0F1C30] flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#C1272D]">
                {activeSlide.subtitle}
              </div>
              <div className="font-bebas text-2xl sm:text-3xl text-[#182B49] leading-none mt-0.5">
                {activeSlide.name}
              </div>
            </div>

            {/* Compact Pagination Dots */}
            <div className="flex items-center gap-1.5 flex-wrap justify-end max-w-[180px]">
              {CAST_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? 'w-6 bg-[#C1272D]'
                      : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`View ${slide.name} (${slide.role})`}
                />
              ))}
            </div>
          </div>

          {/* Horizontal Scrollable Character Quick Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CAST_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`shrink-0 px-3 py-1.5 rounded-xl font-bebas text-sm tracking-wider border-2 border-[#0F1C30] transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#C1272D] text-white shadow-[0_2px_0_#0F1C30]'
                    : 'bg-white text-[#182B49] hover:bg-[#FAF6ED]'
                }`}
              >
                {idx === 0
                  ? 'ALL CAST'
                  : `${slide.name.toUpperCase()} • ${slide.role.toUpperCase()}`}
              </button>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
