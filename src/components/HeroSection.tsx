'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, Clock, DoorOpen, Flame, Star, Sparkles } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-16 bg-[#FAF6ED] border-b-4 border-[#0F1C30]">
      {/* Decorative American High School Background Dots */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#182B49_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Floating Varsity Stickers (Desktop) */}
      <div className="absolute top-10 left-6 hidden xl:block -rotate-12 pointer-events-none opacity-85 select-none">
        <div className="bg-[#C1272D] text-[#FAF6ED] font-bebas text-lg px-3 py-1 rounded-md border-2 border-[#0F1C30] shadow-[0_4px_0_#0F1C30] flex items-center gap-1.5">
          <Star className="w-4 h-4 text-[#F4B32A] fill-[#F4B32A]" />
          <span>THE 35TH LSPR THEATER FESTIVAL</span>
        </div>
      </div>

      <div className="absolute bottom-12 right-8 hidden xl:block rotate-6 pointer-events-none opacity-90 select-none">
        <div className="bg-[#182B49] text-[#FAF6ED] font-bebas text-base px-3.5 py-1.5 rounded-md border-2 border-[#F4B32A] shadow-[0_4px_0_#0F1C30] flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#F4B32A]" />
          <span>OFFICIAL STAGE PRODUCTION</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Mobile: Badge/Title -> Poster -> Description -> Schedule/Time Card. Desktop (lg+): Left = Header+Desc+Schedule, Right = Poster */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-x-12 lg:gap-y-6 items-start lg:items-center">

          {/* Block 1: Top Badge & Main Title */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:self-end space-y-3 text-center lg:text-left">
            <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-[#F4B32A] text-[#0F1C30] px-3 sm:px-3.5 py-1.5 rounded-full border-2 border-[#0F1C30] font-bebas text-[11px] sm:text-base tracking-wider shadow-[0_2px_0_#0F1C30] text-center leading-snug">
              <Flame className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#0F1C30] text-[#0F1C30] shrink-0" />
              <span>COMM30-6SP PRESENTS • THE 35TH LSPR THEATER FESTIVAL</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-bebas text-5xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-wider text-[#182B49] leading-[0.92] drop-shadow-[0_2px_0_#FAF6ED]">
                CHORDS OF <span className="text-[#C1272D] italic underline decoration-[#F4B32A] decoration-4">COMFORT</span>
              </h1>
              <div className="font-bebas text-lg sm:text-2xl text-[#C1272D] tracking-widest uppercase">
                A MUSICAL THEATER PRODUCTION
              </div>
            </div>
          </div>

          {/* Block 2: Official Production Poster */}
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:row-span-2 flex justify-center w-full">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px]">
              {/* Varsity Backing Drop */}
              <div className="absolute inset-0 bg-[#F4B32A] rounded-3xl rotate-2 border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30]" />

              {/* Main Poster Frame */}
              <div className="relative bg-white p-2.5 sm:p-3.5 rounded-3xl -rotate-1 border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30]">
                <div className="relative aspect-[2480/3508] rounded-2xl overflow-hidden border-2 border-[#0F1C30] bg-[#182B49]">
                  <Image
                    src="/assets/poster-official.jpg"
                    alt="Chords of Comfort Official Poster - January 18, 2027 at The Amani Palladium Theatre, LSPR Bekasi"
                    fill
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 420px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Block 3: Concise Hero Description + Schedule & Time Card */}
          <div className="lg:col-span-7 lg:col-start-1 lg:row-start-2 lg:self-start space-y-5 text-center lg:text-left">
            <p className="text-slate-800 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0 font-semibold">
              A heartwarming musical theater production about two people from different worlds, whose unexpected connection teaches them about love, friendship, humility, forgiveness, and the true meaning of comfort.
            </p>

            {/* Schedule & Time Card */}
            <div className="bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_6px_0_#0F1C30] p-4 sm:p-5 max-w-lg mx-auto lg:mx-0 space-y-3">
              <div className="flex items-center justify-between gap-3 border-b-2 border-dashed border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#C1272D] border-2 border-[#0F1C30] flex items-center justify-center shrink-0 shadow-[0_2px_0_#0F1C30]">
                    <Calendar className="w-5 h-5 text-[#F4B32A]" />
                  </div>
                  <div className="text-left">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                      SHOW DATE
                    </div>
                    <div className="font-bebas text-2xl sm:text-3xl text-[#182B49] leading-none">
                      MONDAY, JANUARY 18, 2027
                    </div>
                  </div>
                </div>
                <span className="hidden sm:inline-block bg-[#F4B32A] text-[#0F1C30] border-2 border-[#0F1C30] font-bebas text-xs px-2.5 py-1 rounded-lg tracking-wider shrink-0">
                  ONE NIGHT ONLY
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF6ED] p-3 rounded-2xl border-2 border-[#0F1C30] flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white border-2 border-[#0F1C30] flex items-center justify-center shrink-0">
                    <DoorOpen className="w-4 h-4 text-[#182B49]" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider leading-tight">
                      OPEN GATE
                    </div>
                    <div className="font-bebas text-2xl text-[#182B49] leading-none mt-0.5">
                      18:30 WIB
                    </div>
                  </div>
                </div>

                <div className="bg-[#182B49] p-3 rounded-2xl border-2 border-[#0F1C30] flex items-center gap-2.5 text-white">
                  <div className="w-9 h-9 rounded-xl bg-[#C1272D] border-2 border-[#F4B32A] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-[#F4B32A]" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="text-[10px] font-bold text-[#F4B32A] uppercase tracking-wider leading-tight">
                      SHOWTIME
                    </div>
                    <div className="font-bebas text-2xl text-white leading-none mt-0.5">
                      19:00 WIB
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed max-w-lg mx-auto lg:mx-0">
              Please arrive early to allow sufficient time for ticket verification and wristband exchange before entering the theater.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
