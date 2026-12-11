'use client';

import React from 'react';
import { Check, ArrowRight } from 'lucide-react';

interface CategoriesSectionProps {
  onSelectCategory: (category: string) => void;
}

export default function CategoriesSection({ onSelectCategory }: CategoriesSectionProps) {
  return (
    <section id="categories" className="py-12 md:py-16 bg-[#FAF6ED] border-b-4 border-[#0F1C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#F4B32A] text-[#0F1C30] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            TICKET TIERS &amp; PRICING
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#182B49] tracking-wider leading-tight">
            CHOOSE YOUR SEAT
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            There are three seating categories for Chords of Comfort.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">

          {/* 1. VIP Main Floor (Not for Sale) */}
          <div className="relative bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] p-6 space-y-6 flex flex-col justify-between opacity-95">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bebas text-xs px-2.5 py-1 rounded bg-[#F4B32A] text-[#0F1C30] border border-[#0F1C30]">
                  MAIN FLOOR • ROWS A &amp; B
                </span>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  RESERVED
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-3xl text-[#182B49] leading-tight">
                  VIP MAIN FLOOR
                </h3>
                <div className="flex items-center gap-2 mt-2">
                  <span className="inline-block bg-amber-100 text-amber-900 font-bebas text-xs sm:text-sm px-3 py-1 rounded-md border border-amber-400 tracking-wider">
                    NOT FOR SALE – RESERVED · INVITATION ONLY
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 border-t-2 border-dashed border-slate-200 pt-4">
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Located on the Main Floor, closest to the stage.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Exclusively reserved for invited guests.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Seats are pre-assigned by the event organizer.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Not available for public purchase.</span>
                </li>
              </ul>
            </div>

            <div className="w-full bg-slate-100 text-slate-400 py-3 rounded-xl font-bebas text-lg tracking-wider border-2 border-slate-300 flex items-center justify-center gap-2 cursor-not-allowed select-none">
              <span>RESERVED (NOT FOR SALE)</span>
            </div>
          </div>

          {/* 2. Regular Main Floor – Rp50.000 */}
          <div className="relative bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] p-6 space-y-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bebas text-xs px-2.5 py-1 rounded bg-[#C1272D] text-white border border-[#0F1C30]">
                  MAIN FLOOR
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  AVAILABLE
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-3xl text-[#182B49] leading-tight">
                  REGULAR MAIN FLOOR
                </h3>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xs font-bold text-slate-400">Rp</span>
                  <span className="font-bebas text-4xl text-[#C1272D]">50.000</span>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 border-t-2 border-dashed border-slate-200 pt-4">
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Located on the Main Floor area outside VIP sections.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Closer ground-level view of the stage.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Provides comfortable seating to enjoy the entire performance.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Available for public purchase.</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory('REGULAR_MAIN_FLOOR')}
              className="w-full cursor-pointer bg-[#C1272D] hover:bg-[#a61f25] text-white py-3 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] flex items-center justify-center gap-2 transition-all active:translate-y-0.5"
            >
              <span>CHOOSE REGULAR MAIN FLOOR</span>
              <ArrowRight className="w-4 h-4 text-[#F4B32A]" />
            </button>
          </div>

          {/* 3. Regular Balcony – Rp35.000 */}
          <div className="relative bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] p-6 space-y-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bebas text-xs px-2.5 py-1 rounded bg-[#1D63B8] text-white border border-[#0F1C30]">
                  BALCONY
                </span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                  AVAILABLE
                </span>
              </div>

              <div>
                <h3 className="font-bebas text-3xl text-[#182B49] leading-tight">
                  REGULAR BALCONY
                </h3>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xs font-bold text-slate-400">Rp</span>
                  <span className="font-bebas text-4xl text-[#1D63B8]">35.000</span>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-slate-600 border-t-2 border-dashed border-slate-200 pt-4">
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Located in the Balcony area.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Offers an elevated and wider view of the stage.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Offers comfortable seating to enjoy the performance.</span>
                </li>
                <li className="flex items-start gap-2 font-medium">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Available for public purchase.</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onSelectCategory('REGULAR_BALCONY')}
              className="w-full cursor-pointer bg-[#1D63B8] hover:bg-[#165096] text-white py-3 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] flex items-center justify-center gap-2 transition-all active:translate-y-0.5"
            >
              <span>CHOOSE REGULAR BALCONY</span>
              <ArrowRight className="w-4 h-4 text-[#F4B32A]" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
