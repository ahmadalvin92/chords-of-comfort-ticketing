'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Ticket, ArrowRight, ChevronDown, ChevronUp, BookOpen, Info, Maximize2, X, MessageCircle, AlertTriangle } from 'lucide-react';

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

        {/* Accordion 1 & 2: HOW TO BOOK + Seat Selection Guidelines */}
        <div className="space-y-3">
          {/* HOW TO BOOK */}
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
                  HOW TO BOOK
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
              <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium space-y-4 leading-relaxed">
                <p className="text-slate-600 font-semibold">
                  Follow these steps to purchase your tickets.
                </p>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                      1. Select Your Seats
                    </h4>
                    <p>
                      Choose your preferred seating category and available seat numbers through the interactive seating plan. Your selected seats will be held for 30 minutes.
                    </p>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                      2. Fill in Your Personal Details
                    </h4>
                    <p>
                      Complete the booking form with your full name and active WhatsApp number. Please ensure all information is accurate.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                      3. Complete Your Payment
                    </h4>
                    <p>
                      Transfer the total ticket payment to the following bank account within 30 minutes.
                    </p>
                    <div className="bg-[#FAF6ED] border-2 border-[#0F1C30] rounded-2xl p-3.5 space-y-0.5">
                      <div className="font-bebas text-base text-[#C1272D] tracking-wider">BANK MANDIRI</div>
                      <div className="font-bold text-[#182B49]">VIONA OKTAVIANA</div>
                      <div className="font-mono font-black text-base sm:text-lg text-[#0F1C30] tracking-wider">
                        1330037267812
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                      4. Confirm Your Payment
                    </h4>
                    <p>
                      Send your payment receipt to the official Chords of Comfort admin via WhatsApp.
                    </p>
                    <div>
                      <a
                        href="https://wa.me/6281915348866"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs px-3 py-1.5 rounded-xl border border-[#0F1C30] shadow-xs"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>+62 819-1534-8866</span>
                      </a>
                    </div>
                    <p>
                      Please include your booking details when sending the payment receipt.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                      5. Receive Your E-Ticket
                    </h4>
                    <p>
                      Once your payment has been verified, your e-ticket will be sent to your registered WhatsApp number.
                    </p>
                    <p>
                      On the event day, present your e-ticket at the registration counter to exchange it for an official wristband.
                    </p>
                  </div>
                </div>

                {/* E-TICKET & WRISTBAND Callout */}
                <div className="bg-[#182B49] text-white p-4 rounded-2xl border-2 border-[#0F1C30] space-y-1">
                  <div className="font-bebas text-lg text-[#F4B32A] tracking-wider">
                    E-TICKET &amp; WRISTBAND
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                    Your e-ticket is required for wristband exchange at the venue. No physical e-ticket printing is necessary. The official wristband must be worn to enter the theater.
                  </p>
                </div>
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
                  Seat Selection Guidelines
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
              <div className="px-4 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-700 font-medium space-y-4 leading-relaxed">
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Select your preferred available seat through the interactive seating plan.</li>
                  <li>Each seat can only be booked once.</li>
                  <li>Reserved or unavailable seats cannot be selected.</li>
                  <li>Selected seats will be temporarily held for 30 minutes while awaiting payment.</li>
                  <li>If payment is not completed within 30 minutes, the selected seats will automatically become available again.</li>
                  <li>Please double-check your selected seat before proceeding with payment.</li>
                </ul>

                <div className="bg-amber-50 border-2 border-amber-400 text-amber-950 p-3.5 rounded-2xl flex items-start gap-2.5 text-xs sm:text-sm font-semibold">
                  <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                  <span>
                    Important: VIP Main Floor seats are reserved exclusively for invited guests and are not available for public sale.
                  </span>
                </div>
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
