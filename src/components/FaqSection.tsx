'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    question: '1. When does the gate open?',
    answer:
      'The gate opens at 18:30 WIB, 30 minutes before the performance starts at 19:00 WIB. Please arrive early to allow sufficient time for ticket verification and wristband exchange before entering the theater.',
  },
  {
    question: '2. What if I arrive late?',
    answer:
      'Late arrivals are still permitted to enter the theater. However, please be aware that you may miss part of the performance and will not be able to watch the show in its entirety. We strongly encourage all guests to arrive on time.',
  },
  {
    question: '3. Is there a dress code?',
    answer:
      'There is no specific dress code. Guests are welcome to wear comfortable and appropriate attire.',
  },
  {
    question: '4. Is there an age restriction?',
    answer:
      'There is no specific age restriction. However, children aged 12 and under must be accompanied by an adult.',
  },
  {
    question: '5. Can I choose my own seat?',
    answer:
      'Yes. You can select your preferred available seat directly through the interactive seating plan when purchasing your ticket.',
  },
  {
    question: '6. How long do I have to complete the payment?',
    answer:
      'You have 30 minutes to complete your payment after selecting your seats. If payment is not completed within the time limit, your selected seats will automatically be released and made available for other customers.',
  },
  {
    question: '7. Can I cancel or refund my ticket?',
    answer:
      'All ticket purchases are final. Tickets cannot be cancelled or refunded.',
  },
  {
    question: '8. Can I transfer my ticket to someone else?',
    answer:
      'Yes. Tickets are transferable to another person. However, the original ticket holder must notify the official Chords of Comfort admin via WhatsApp at +62 819-1534-8866 to confirm the ticket transfer before the event.',
  },
  {
    question: '9. How do I enter the theater?',
    answer:
      'Present your e-ticket at the registration counter to exchange it for an official wristband. The wristband must be worn throughout the event.',
  },
  {
    question: '10. What if I lose my wristband?',
    answer:
      'A replacement fee of Rp5,000 will apply. Guests must present their original e-ticket for verification before receiving a replacement wristband.',
  },
  {
    question: '11. Can I bring food and drinks into the theater?',
    answer:
      'No. Outside food and beverages are not permitted inside the theater.',
  },
  {
    question: '12. Can I take photos or record the performance?',
    answer:
      'Photography without flash is permitted. Video recording of the performance is not allowed. Please avoid using equipment that may disturb other audience members or obstruct their view.',
  },
  {
    question: '13. Can I leave and re-enter the theater?',
    answer:
      'Guests are allowed to leave their seats to use the restroom. However, leaving the theater area and re-entering is not permitted, except in emergency situations with organizer assistance.',
  },
  {
    question: '14. What if I have a disability or special accessibility needs?',
    answer:
      'Guests with disabilities or special accessibility requirements are encouraged to contact the event organizer in advance for assistance.',
  },
  {
    question: '15. Who can I contact for further information?',
    answer:
      'For further information or assistance, please contact the official Chords of Comfort admin via WhatsApp at +62 819-1534-8866.',
  },
];

export default function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const allExpanded = openIndices.length === FAQ_DATA.length;

  const toggleFaq = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIndices([]);
    } else {
      setOpenIndices(FAQ_DATA.map((_, idx) => idx));
    }
  };

  return (
    <section id="faq" className="py-14 md:py-20 bg-[#FAF6ED] border-b-4 border-[#0F1C30]">
      <div id="terms" className="scroll-mt-24" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* Section Heading */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#F4B32A] text-[#0F1C30] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            <HelpCircle className="w-4 h-4" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 className="font-bebas text-4xl sm:text-5xl text-[#182B49] tracking-wider leading-tight">
            FAQ &amp; <span className="text-[#C1272D]">TERMS AND CONDITIONS</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto">
            Frequently Asked Questions — Review our event policies, entry guidelines, and common questions below.
          </p>
        </div>

        {/* Expand / Collapse All Control */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={toggleAll}
            className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 border-2 border-[#0F1C30] text-[#182B49] font-bebas text-xs sm:text-sm tracking-wider shadow-[0_2px_0_#0F1C30] cursor-pointer transition-colors"
          >
            {allExpanded ? 'COLLAPSE ALL' : 'EXPAND ALL (15)'}
          </button>
        </div>

        {/* Collapsible Accordion */}
        <div className="space-y-3">
          {FAQ_DATA.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border-3 border-[#0F1C30] shadow-[0_4px_0_#0F1C30] overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 transition-colors"
                >
                  <span className="font-bebas text-lg sm:text-xl text-[#182B49] tracking-wide">
                    {item.question}
                  </span>
                  <div className="w-7 h-7 rounded-lg bg-[#FAF6ED] border border-[#0F1C30] flex items-center justify-center shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#C1272D]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#182B49]" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 font-medium pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Support Banner */}
        <div className="bg-[#182B49] text-white p-5 rounded-2xl border-3 border-[#0F1C30] shadow-[0_4px_0_#0F1C30] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="font-bebas text-xl text-[#F4B32A]">STILL HAVE QUESTIONS?</div>
            <p className="text-xs text-slate-300">
              Contact the official Chords of Comfort admin via WhatsApp for further assistance.
            </p>
          </div>
          <a
            href="https://wa.me/6281915348866"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-2.5 rounded-xl font-bebas text-base tracking-wider border border-slate-900 shadow-sm shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>CHAT ON WHATSAPP (+62 819-1534-8866)</span>
          </a>
        </div>

      </div>
    </section>
  );
}
