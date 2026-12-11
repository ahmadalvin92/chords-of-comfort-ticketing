'use client';

import React from 'react';
import { MapPin, Clock, ExternalLink } from 'lucide-react';

export default function LocationSection() {
  return (
    <section id="location" className="py-14 md:py-20 bg-[#F8F5EE] border-b-4 border-[#0F1C30]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-[#182B49] text-[#F4B32A] font-bebas text-sm px-3.5 py-1 rounded-md border-2 border-[#0F1C30] tracking-wider shadow-[0_2px_0_#0F1C30]">
            VENUE &amp; LOCATION
          </div>
          <h2 className="font-bebas text-3xl sm:text-4xl md:text-5xl text-[#182B49] tracking-wider leading-tight">
            <span className="block sm:inline">LSPR BEKASI</span>
            <span className="hidden sm:inline mx-2 text-[#C1272D]">•</span>
            <span className="block sm:inline text-[#C1272D] sm:text-[#182B49]">AMANI PALLADIUM THEATRE</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl mx-auto leading-relaxed">
            Transpark Juanda, Jl. Ir. H. Juanda No. 220, Duren Jaya, East Bekasi, Bekasi City, West Java 17111
          </p>
        </div>

        <div className="bg-white rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] overflow-hidden grid grid-cols-1 lg:grid-cols-12">

          {/* Venue Details Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 space-y-6 flex flex-col justify-between border-b-4 lg:border-b-0 lg:border-r-4 border-[#0F1C30] bg-[#FAF6ED]">
            <div className="space-y-4">
              <div>
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#C1272D] bg-[#C1272D]/10 px-2.5 py-1 rounded-md border border-[#C1272D]/30 mb-2">
                  THEATRE AUDITORIUM
                </span>
                <h3 className="font-bebas text-2xl sm:text-3xl text-[#182B49] leading-tight">
                  LSPR BEKASI CAMPUS
                </h3>
                <div className="font-bebas text-lg sm:text-xl text-[#C1272D] tracking-wide mt-0.5">
                  Amani Palladium Theatre • Transpark Juanda
                </div>
                <p className="text-xs text-slate-600 mt-2 font-medium leading-relaxed">
                  State-of-the-art auditorium equipped with theatrical acoustics, dual-level seating (Main Floor &amp; Balcony), full air conditioning, and convenient on-site parking at Transpark Juanda.
                </p>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Address:</strong>
                    <span className="text-slate-600">
                      Transpark Juanda, Jl. Ir. H. Juanda No. 220, Duren Jaya, East Bekasi, Bekasi City, West Java 17111
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Production Schedule:</strong>
                    <span className="text-slate-600">
                      January 18, 2027 • Open Gate 18:30 WIB • Showtime 19:00 WIB
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-dashed border-slate-300">
              <a
                href="https://www.google.com/maps/place/LSPR+BEKASI/@-6.2492029,107.0170136,17z/data=!3m1!4b1!4m6!3m5!1s0x2e698f15b75cee39:0x2e5917016b27bfad!8m2!3d-6.2492029!4d107.0170136!16s%2Fg%2F11hyn7g4fg"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#182B49] hover:bg-[#C1272D] text-white px-5 py-3 rounded-xl font-bebas text-lg tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all"
              >
                <MapPin className="w-5 h-5 text-[#F4B32A]" />
                <span>OPEN IN GOOGLE MAPS</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>
            </div>
          </div>

          {/* Embedded Interactive Google Maps */}
          <div className="lg:col-span-7 h-72 sm:h-96 lg:h-auto min-h-[300px] bg-slate-100 relative">
            <iframe
              title="LSPR Bekasi Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.191294579647!2d107.0170136!3d-6.2492029!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698f15b75cee39%3A0x2e5917016b27bfad!2sLSPR%20BEKASI!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px]"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
