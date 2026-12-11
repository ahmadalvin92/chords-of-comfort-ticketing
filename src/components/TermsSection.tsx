'use client';

import React, { useState } from 'react';
import { ShieldCheck, QrCode, Clock, Shirt, Banknote, ChevronDown, ChevronUp } from 'lucide-react';

interface TermItem {
  title: string;
  description: string;
  icon: 'ticket' | 'gate' | 'clock' | 'shirt' | 'bank';
}

const TERMS_LIST: TermItem[] = [
  {
    title: 'All Ticket Sales Are Final & Non-Refundable',
    description:
      'Confirmed and paid ticket reservations cannot be cancelled or refunded. If you cannot attend, you may transfer your pass to someone else and inform our WhatsApp hotline at 0819-1534-8866 for attendee name updates.',
    icon: 'ticket',
  },
  {
    title: 'Payment Verification via Bank Mandiri & WhatsApp',
    description:
      'Seats are reserved temporarily during checkout (30 minutes) and must be settled via transfer to Bank Mandiri 1330037267812 (a.n. Viona Oktaviana). Send your transfer receipt via WhatsApp so our committee can verify and activate your QR E-Ticket.',
    icon: 'bank',
  },
  {
    title: 'E-Ticket QR Admission & Wristband Redemption',
    description:
      'Present your official QR Code E-Ticket on your phone or printed copy at the registration desk on January 18, 2027. Each valid QR code is strictly for single check-in and is exchanged for an official fabric festival wristband.',
    icon: 'gate',
  },
  {
    title: 'Open Gate (18:30 WIB) & Late Arrival Policy',
    description:
      'Doors open at 18:30 WIB ahead of the 19:00 WIB curtain call at The Amani Palladium Theatre, LSPR Bekasi. Late arrivals may only be seated during designated scene transitions so the performance is not disrupted.',
    icon: 'clock',
  },
  {
    title: 'Auditorium Etiquette & Dress Code',
    description:
      'Smart casual or varsity-inspired attire is recommended. Assigned seat numbers must be followed. Flash photography, professional video recording, and outside food or drinks inside the auditorium are strictly prohibited.',
    icon: 'shirt',
  },
];

export default function TermsSection() {
  const [isExpandedOnMobile, setIsExpandedOnMobile] = useState(true);

  const renderIcon = (icon: TermItem['icon']) => {
    switch (icon) {
      case 'ticket':
        return <ShieldCheck className="w-4 h-4 text-[#F4B32A]" />;
      case 'bank':
        return <Banknote className="w-4 h-4 text-[#F4B32A]" />;
      case 'gate':
        return <QrCode className="w-4 h-4 text-[#F4B32A]" />;
      case 'clock':
        return <Clock className="w-4 h-4 text-[#F4B32A]" />;
      case 'shirt':
        return <Shirt className="w-4 h-4 text-[#F4B32A]" />;
    }
  };

  return (
    <section id="terms" className="py-14 md:py-20 bg-[#FAF6ED] border-b-4 border-[#0F1C30]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Heading */}
        <div className="text-center space-y-2.5">
          <div className="inline-flex items-center gap-2 bg-[#182B49] text-[#F4B32A] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            AUDIENCE GUIDELINES
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#182B49] tracking-wider leading-tight">
            TERMS &amp; <span className="text-[#C1272D]">CONDITIONS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto">
            Please review our ticketing, entry, and theatre etiquette policies before booking your seats.
          </p>
        </div>

        {/* Terms Card */}
        <div className="bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] overflow-hidden">
          <button
            type="button"
            onClick={() => setIsExpandedOnMobile(!isExpandedOnMobile)}
            className="w-full p-5 sm:p-6 bg-[#182B49] text-white flex items-center justify-between gap-3 border-b-4 border-[#F4B32A] cursor-pointer text-left"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#F4B32A] block">
                IMPORTANT ENTRY POLICY
              </span>
              <span className="font-bebas text-2xl sm:text-3xl tracking-wider leading-none">
                NON-REFUNDABLE • ALL SALES FINAL
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              {isExpandedOnMobile ? (
                <ChevronUp className="w-4 h-4 text-[#F4B32A]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#F4B32A]" />
              )}
            </div>
          </button>

          {isExpandedOnMobile && (
            <div className="p-5 sm:p-6 space-y-4">
              {TERMS_LIST.map((term, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#FAF6ED] border-2 border-[#0F1C30]/20 flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#182B49] border-2 border-[#0F1C30] flex items-center justify-center shrink-0 mt-0.5">
                    {renderIcon(term.icon)}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bebas text-lg sm:text-xl text-[#182B49] leading-tight">
                      {idx + 1}. {term.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
                      {term.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
