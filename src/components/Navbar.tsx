'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Ticket, Phone, ArrowLeft } from 'lucide-react';

const InstagramIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const TikTokIcon = ({ className = 'w-4 h-4' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

interface NavbarProps {
  variant?: 'home' | 'tickets';
  onBookTicketsClick?: () => void;
}

export default function Navbar({ variant = 'home', onBookTicketsClick }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-[#FAF6ED]/95 backdrop-blur-sm border-b-4 border-[#0F1C30] shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">

          {/* Left Brand Identity with Chords of Comfort Marquee Logo */}
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group min-w-0">
            <Image
              src="/assets/chords-logo.png"
              alt="Chords of Comfort Logo"
              width={64}
              height={42}
              className="h-9 sm:h-12 w-auto object-contain shrink-0 drop-shadow-xs group-hover:-rotate-3 transition-transform"
              priority
            />
            <div className="min-w-0">
              <span className="font-bebas text-lg sm:text-2xl tracking-wider text-[#182B49] block leading-none truncate">
                CHORDS OF COMFORT
              </span>
              <span className="text-[8px] sm:text-[10px] font-bold tracking-wider sm:tracking-widest text-[#C1272D] uppercase block mt-0.5 truncate">
                COMM30-6SP • LSPR THEATER FESTIVAL
              </span>
            </div>
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <div className="hidden lg:flex items-center gap-5 text-xs font-bold uppercase tracking-wider text-slate-700">
            <Link href="/#location" className="hover:text-[#C1272D] transition-colors">
              Location
            </Link>
            <Link href="/#seatplan-preview" className="hover:text-[#C1272D] transition-colors">
              Seat Plan
            </Link>
            <Link href="/#cast" className="hover:text-[#C1272D] transition-colors">
              Cast
            </Link>
            <Link href="/#story" className="hover:text-[#C1272D] transition-colors">
              Story
            </Link>
            <Link href="/#terms" className="hover:text-[#C1272D] transition-colors">
              Terms
            </Link>
            <Link href="/#faq" className="hover:text-[#C1272D] transition-colors">
              FAQ
            </Link>
          </div>

          {/* Right Social Icons & Primary CTA (Desktop) */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <a
              href="https://www.instagram.com/chordsofcomfort.theater?jplx=MXM3c3J3bGQ1NXJ5Zg=="
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border-2 border-[#0F1C30] bg-white hover:bg-slate-100 text-[#182B49] transition-colors shadow-[0_2px_0_#0F1C30]"
              title="Official Instagram @chordsofcomfort.theater"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.tiktok.com/@chordsofcomfort.theatre?_r=1&_t=ZS-9C8e0ouEG4D"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border-2 border-[#0F1C30] bg-[#0F1C30] hover:bg-[#182B49] text-white transition-colors shadow-[0_2px_0_#0F1C30]"
              title="Official TikTok @chordsofcomfort.theatre"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>

            <a
              href="https://wa.me/6281915348866"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl border-2 border-[#0F1C30] bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors shadow-[0_2px_0_#0F1C30]"
              title="Official WhatsApp Hotline 0819-1534-8866"
              aria-label="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>

            {variant === 'tickets' ? (
              onBookTicketsClick ? (
                <div className="flex items-center gap-2">
                  <Link
                    href="/"
                    className="bg-white hover:bg-slate-100 text-[#182B49] px-4 py-2.5 rounded-xl font-bebas text-base tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>EVENT INFO</span>
                  </Link>
                  <button
                    type="button"
                    onClick={onBookTicketsClick}
                    className="cursor-pointer bg-[#C1272D] hover:bg-[#a61f25] text-white px-5 py-2.5 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all flex items-center gap-2"
                  >
                    <Ticket className="w-4 h-4 text-[#F4B32A]" />
                    <span>SEAT MAP</span>
                  </button>
                </div>
              ) : (
                <Link
                  href="/"
                  className="bg-white hover:bg-slate-100 text-[#182B49] px-5 py-2.5 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all flex items-center gap-2"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>EVENT INFO</span>
                </Link>
              )
            ) : (
              <Link
                href="/tickets"
                className="bg-[#C1272D] hover:bg-[#a61f25] text-white px-5 py-2.5 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <Ticket className="w-4 h-4 text-[#F4B32A]" />
                <span>BOOK TICKETS</span>
              </Link>
            )}
          </div>

          {/* Mobile Right Social Icons: Instagram, TikTok, WhatsApp */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <a
              href="https://www.instagram.com/chordsofcomfort.theater?jplx=MXM3c3J3bGQ1NXJ5Zg=="
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border-2 border-[#0F1C30] bg-white hover:bg-slate-100 text-[#182B49] flex items-center justify-center shadow-[0_2px_0_#0F1C30] active:translate-y-0.5 transition-all"
              title="Instagram @chordsofcomfort.theater"
              aria-label="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="https://www.tiktok.com/@chordsofcomfort.theatre?_r=1&_t=ZS-9C8e0ouEG4D"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border-2 border-[#0F1C30] bg-[#0F1C30] hover:bg-[#182B49] text-white flex items-center justify-center shadow-[0_2px_0_#0F1C30] active:translate-y-0.5 transition-all"
              title="TikTok @chordsofcomfort.theatre"
              aria-label="TikTok"
            >
              <TikTokIcon className="w-4 h-4" />
            </a>

            <a
              href="https://wa.me/6281915348866"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded-xl border-2 border-[#0F1C30] bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-[0_2px_0_#0F1C30] active:translate-y-0.5 transition-all"
              title="WhatsApp 0819-1534-8866"
              aria-label="WhatsApp"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </nav>
  );
}
