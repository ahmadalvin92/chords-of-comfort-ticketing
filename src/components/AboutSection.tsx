'use client';

import React from 'react';
import { BookOpen } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="story" className="py-14 md:py-20 bg-[#F8F5EE] border-b-4 border-[#0F1C30]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Heading */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#C1272D] text-[#FAF6ED] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            <BookOpen className="w-4 h-4 text-[#F4B32A]" />
            <span>ABOUT THE PRODUCTION</span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#182B49] tracking-wider leading-tight">
            THE STORY BEHIND <span className="text-[#C1272D]">CHORDS OF COMFORT</span>
          </h2>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F4B32A] bg-[#182B49] inline-block px-3 py-1 rounded-md">
              COMM30-6SP • THE 35TH LSPR THEATER FESTIVAL
            </span>
          </div>
        </div>

        {/* Concise 2-Paragraph Synopsis Card */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-medium">
          <p>
            Victoria, a wealthy student who loves shopping with her friends Selena and Isabella, is assigned an essay on the Irish Revolution and meets Oliver, a restaurant worker saving for college, at the library. They start off annoyed with each other but gradually grow close. When Victoria’s family goes bankrupt and their house must be sold, Oliver becomes her support, and they start dating.
          </p>

          <p>
            Their relationship cracks when Victoria says she’s happy to be an “ordinary person” like Oliver, which offends him since she still has a home. After reflecting and receiving advice from those close to them, they apologize and reconcile. Victoria’s father also turns out to have kept her education fund, so she can still go to college.
          </p>
        </div>

      </div>
    </section>
  );
}
