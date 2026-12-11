'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Ticket, ArrowRight, ChevronDown, ChevronUp, BookOpen, Info, Maximize2, X } from 'lucide-react';

export default function SeatPlanPreviewSection() {
  const [openGuide, setOpenGuide] = useState<'book' | 'rules' | null>('book');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  return (
    <section id="seatplan-preview" className="py-14 md:py-20 bg-[#FAF6ED] border-b-4 border-[#0F1C30]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Section Heading */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#F4B32A] text-[#0F1C30] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            AUDITORIUM FLOOR PLAN • 300 SEATS
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#182B49] tracking-wider leading-tight">
            SEAT PLAN &amp; BOOKING
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto">
            Preview our Main Floor and Balcony seating zones, then proceed to our ticketing page to lock your preferred seats live.
          </p>
        </div>

        {/* Seat Plan Visual Frame */}
        <div className="bg-white p-3 sm:p-4 rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] space-y-3">
          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="w-full block rounded-2xl overflow-hidden border-2 border-[#0F1C30] group cursor-zoom-in bg-[#182B49]"
            aria-label="Zoom seat plan preview"
          >
            <Image
              src="/assets/seat-plan.jpeg"
              alt="Chords of Comfort Auditorium Seat Plan - Main Floor 225 Seats and Balcony 75 Seats"
              width={1462}
              height={1600}
              className="w-full h-auto object-contain"
            />
          </button>

          <button
            type="button"
            onClick={() => setIsLightboxOpen(true)}
            className="w-full py-2 px-3 rounded-xl bg-[#FAF6ED] hover:bg-slate-100 border-2 border-[#0F1C30]/20 text-[#182B49] font-bebas text-sm tracking-wider flex items-center justify-center gap-2 cursor-zoom-in transition-colors"
          >
            <Maximize2 className="w-4 h-4 text-[#C1272D]" />
            <span>TAP SEAT PLAN IMAGE ABOVE TO ZOOM IN FULLSCREEN</span>
          </button>

          {/* Primary Select Seats CTA -> Separate Ticketing Page */}
          <Link
            href="/tickets"
            className="w-full bg-[#C1272D] hover:bg-[#a61f25] text-white py-4 px-6 rounded-2xl font-bebas text-2xl sm:text-3xl tracking-wider border-3 border-[#0F1C30] shadow-[0_5px_0_#0F1C30] hover:translate-y-0.5 active:translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            <Ticket className="w-6 h-6 sm:w-7 sm:h-7 text-[#F4B32A]" />
            <span>SELECT SEATS</span>
            <ArrowRight className="w-6 h-6 text-[#F4B32A]" />
          </Link>
        </div>

        {/* Accordion 1 & 2: How to Book + Seat Selection Guidelines */}
        <div className="space-y-3">
          {/* How to Book */}
          <div className="bg-white rounded-2xl border-3 border-[#0F1C30] shadow-[0_4px_0_#0F1C30] overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenGuide(openGuide === 'book' ? null : 'book')}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#182B49] text-[#F4B32A] border border-[#0F1C30] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="font-bebas text-xl sm:text-2xl text-[#182B49] tracking-wide">
                  HOW TO BOOK YOUR TICKETS
                </span>
              </div>
              <div className="w-7 h-7 rounded-lg bg-[#FAF6ED] border border-[#0F1C30] flex items-center justify-center shrink-0">
                {openGuide === 'book' ? (
                  <ChevronUp className="w-4 h-4 text-[#C1272D]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#182B49]" />
                )}
              </div>
            </button>

            {openGuide === 'book' && (
              <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium space-y-2 leading-relaxed">
                <ol className="list-decimal pl-5 space-y-1.5">
                  <li>
                    Tap <strong>Select Seats</strong> above to open the live ticketing page and choose up to 6 available seats.
                  </li>
                  <li>
                    Review your selected seats and proceed to Checkout to temporarily lock your seats for <strong>10 minutes</strong>.
                  </li>
                  <li>
                    Transfer the exact total to <strong>Bank Mandiri 1330037267812 (a.n. Viona Oktaviana)</strong>.
                  </li>
                  <li>
                    Send your transfer receipt via WhatsApp to <strong>0819-1534-8866</strong> to verify your order and receive your official QR E-Ticket.
                  </li>
                </ol>
              </div>
            )}
          </div>

          {/* Seat Selection Guidelines */}
          <div className="bg-white rounded-2xl border-3 border-[#0F1C30] shadow-[0_4px_0_#0F1C30] overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenGuide(openGuide === 'rules' ? null : 'rules')}
              className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#C1272D] text-white border border-[#0F1C30] flex items-center justify-center shrink-0">
                  <Info className="w-4 h-4 text-[#F4B32A]" />
                </div>
                <span className="font-bebas text-xl sm:text-2xl text-[#182B49] tracking-wide">
                  SEAT SELECTION GUIDELINES
                </span>
              </div>
              <div className="w-7 h-7 rounded-lg bg-[#FAF6ED] border border-[#0F1C30] flex items-center justify-center shrink-0">
                {openGuide === 'rules' ? (
                  <ChevronUp className="w-4 h-4 text-[#C1272D]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#182B49]" />
                )}
              </div>
            </button>

            {openGuide === 'rules' && (
              <div className="px-4 pb-5 sm:px-5 sm:pb-6 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium space-y-2 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>300 Total Auditorium Seats:</strong> 225 Main Floor seats + 75 Balcony seats.
                  </li>
                  <li>
                    <strong>Regular Main Floor (Rp 50.000):</strong> 205 seats across Rows A–H (ground-level auditorium view).
                  </li>
                  <li>
                    <strong>VIP Reserved (Not for Sale):</strong> 20 center seats in Main Floor Rows A &amp; B (seats 11–20) are reserved by invitation only.
                  </li>
                  <li>
                    <strong>Regular Balcony (Rp 35.000):</strong> 75 seats across Rows AA, AB, and AC (seats 1–25).
                  </li>
                  <li>
                    Maximum <strong>6 seats per transaction</strong>; all bookings follow assigned seat numbers and are non-refundable.
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Fullscreen Seat Plan Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full bg-white rounded-2xl border-4 border-[#F4B32A] p-2 shadow-2xl max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="sticky top-2 float-right z-10 w-9 h-9 rounded-xl bg-[#182B49] text-white border-2 border-[#0F1C30] flex items-center justify-center cursor-pointer hover:bg-[#C1272D]"
              aria-label="Close zoom view"
            >
              <X className="w-5 h-5" />
            </button>
            <Image
              src="/assets/seat-plan.jpeg"
              alt="Chords of Comfort Auditorium Seat Plan Full View"
              width={1462}
              height={1600}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}
