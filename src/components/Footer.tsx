'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Ticket, MapPin, Calendar, Phone } from 'lucide-react';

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

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#182B49] text-white border-t-4 border-[#F4B32A] pt-14 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">

        {/* Main 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">

          {/* Col 1: Brand & Synopsis (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/assets/chords-logo.png"
                alt="Chords of Comfort Logo"
                width={64}
                height={42}
                className="h-12 w-auto object-contain shrink-0 drop-shadow-md"
              />
              <div>
                <span className="font-bebas text-3xl tracking-wider text-[#FAF6ED] leading-none block">
                  CHORDS OF COMFORT
                </span>
                <span className="text-[10px] font-bold tracking-widest text-[#F4B32A] uppercase block mt-0.5">
                  COMM30-6SP • THE 35TH LSPR THEATER FESTIVAL
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-medium max-w-sm">
              A heartwarming musical theater production by LSPR COMM30-6SP students about two people from different worlds discovering love, friendship, humility, and the true meaning of comfort.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <a
                href="https://www.instagram.com/chordsofcomfort.theater?jplx=MXM3c3J3bGQ1NXJ5Zg=="
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-[#C1272D] text-slate-200 hover:text-white transition-colors text-xs font-bold"
                title="Instagram @chordsofcomfort.theater"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.tiktok.com/@chordsofcomfort.theatre?_r=1&_t=ZS-9C8e0ouEG4D"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-[#0F1C30] text-slate-200 hover:text-white transition-colors text-xs font-bold"
                title="TikTok @chordsofcomfort.theatre"
              >
                <TikTokIcon className="w-4 h-4" />
                <span>TikTok</span>
              </a>
              <a
                href="https://wa.me/6281915348866"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white transition-colors text-xs font-bold"
                title="WhatsApp 0819-1534-8866"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F4B32A] block">
              QUICK LINKS
            </span>
            <ul className="space-y-2 text-xs font-semibold text-slate-300">
              <li>
                <Link href="/#location" className="hover:text-[#F4B32A] transition-colors">
                  Venue &amp; Location
                </Link>
              </li>
              <li>
                <Link href="/#seatplan-preview" className="hover:text-[#F4B32A] transition-colors">
                  Seat Plan Preview
                </Link>
              </li>
              <li>
                <Link href="/tickets" className="hover:text-[#F4B32A] transition-colors">
                  Book Tickets
                </Link>
              </li>
              <li>
                <Link href="/#cast" className="hover:text-[#F4B32A] transition-colors">
                  Meet the Cast
                </Link>
              </li>
              <li>
                <Link href="/#story" className="hover:text-[#F4B32A] transition-colors">
                  Production Story
                </Link>
              </li>
              <li>
                <Link href="/#terms" className="hover:text-[#F4B32A] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-[#F4B32A] transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Event Information (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F4B32A] block">
              SCHEDULE &amp; VENUE
            </span>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <Calendar className="w-4 h-4 text-[#C1272D] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Monday, January 18, 2027</strong>
                  <span>Open Gate 18:30 WIB • Showtime 19:00 WIB</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">LSPR Bekasi</strong>
                  <span>Amani Palladium Theatre (Transpark Juanda)</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Ticket className="w-4 h-4 text-[#F4B32A] shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Auditorium Capacity</strong>
                  <span>300 Seats (225 Main Floor + 75 Balcony)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Contact Info & Hotline (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#F4B32A] block">
              CONTACT INFO
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Need help with seat bookings or transfer verification?
            </p>
            <div className="space-y-2">
              <a
                href="https://wa.me/6281915348866"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-[#25D366] hover:bg-[#20ba59] text-white px-3.5 py-2 rounded-xl transition-all shadow-sm"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>0819-1534-8866</span>
              </a>
              <div className="text-[11px] text-slate-300 font-semibold">
                IG: @chordsofcomfort.theater • TikTok: @chordsofcomfort.theatre
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-medium text-center sm:text-left">
          <div>
            © 2027 <strong>Chords of Comfort</strong> • LSPR COMM30-6SP. All rights reserved.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            <span>The 35th LSPR Theater Festival • LSPR Institute of Communication &amp; Business</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
