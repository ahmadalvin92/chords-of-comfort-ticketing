'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Seat } from '@/types/ticket';
import { formatCategoryLabel } from '@/data/initialSeats';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Sparkles,
  ChevronRight,
  Info,
  Lock,
  Trash2,
} from 'lucide-react';

interface SeatPlanProps {
  seats: Seat[];
  selectedSeatIds: string[];
  onToggleSeat: (seatId: string) => void;
  onProceedToCheckout: () => void;
  onClearAllSeats?: () => void;
  highlightCategory?: string | null;
  onClearHighlight?: () => void;
}

export default function SeatPlan({
  seats,
  selectedSeatIds,
  onToggleSeat,
  onProceedToCheckout,
  onClearAllSeats,
  highlightCategory,
  onClearHighlight,
}: SeatPlanProps) {
  const [zoom, setZoom] = useState(1);
  const [activeSection, setActiveSection] = useState<'ALL' | 'MAIN' | 'BALCONY'>('ALL');
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const boardInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cEl = containerRef.current;
    const bEl = boardInnerRef.current;
    if (!cEl || !bEl) return;

    const updateSizes = () => {
      setContainerWidth(cEl.clientWidth);
      setBoardSize({ width: bEl.offsetWidth, height: bEl.offsetHeight });
    };

    updateSizes();
    const ro = new ResizeObserver(updateSizes);
    ro.observe(cEl);
    ro.observe(bEl);
    return () => ro.disconnect();
  }, [activeSection]);

  useEffect(() => {
    if (highlightCategory === 'REGULAR_MAIN_FLOOR') {
      setActiveSection((prev) => (prev === 'BALCONY' ? 'ALL' : prev));
    } else if (highlightCategory === 'REGULAR_BALCONY') {
      setActiveSection((prev) => (prev === 'MAIN' ? 'ALL' : prev));
    }
  }, [highlightCategory]);

  // Group seats by row for O(1) lookup: seatLookup[row][seatNumber]
  const seatLookup = useMemo(() => {
    const map: Record<string, Record<number, Seat>> = {};
    seats.forEach((s) => {
      if (!map[s.row]) map[s.row] = {};
      map[s.row][s.number] = s;
    });
    return map;
  }, [seats]);

  // Exact layout matching aset_new/seat plan.jpg:
  // MAIN FLOOR (TOP, STAGE above Row A): Rows A -> H, Left 1..10, Center 11..20 (A-G), Right 21..30 (A-G) & 21..25 (H)
  // BALCONY (BOTTOM): Rows AA -> AC, Left 1..8, Center 9..17, Right 18..25
  const MAIN_FLOOR_ALL_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const MAIN_FLOOR_CENTER_ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  const MAIN_LEFT_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const MAIN_CENTER_SLOTS = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
  const MAIN_RIGHT_SLOTS = [21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
  const MAIN_RIGHT_ROW_H_SLOTS: (number | null)[] = [21, 22, 23, 24, 25, null, null, null, null, null];

  const BALCONY_ROWS = ['AA', 'AB', 'AC'];
  const BALC_LEFT_SLOTS = [1, 2, 3, 4, 5, 6, 7, 8];
  const BALC_CENTER_SLOTS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
  const BALC_RIGHT_SLOTS = [18, 19, 20, 21, 22, 23, 24, 25];

  const selectedSeats = useMemo(() => {
    return seats.filter((s) => selectedSeatIds.includes(s.id));
  }, [seats, selectedSeatIds]);

  const totalAmount = useMemo(() => {
    return selectedSeats.reduce((sum, s) => sum + s.price, 0);
  }, [selectedSeats]);

  // Fixed crisp 1x seat button size; Zoom Out uses exact layout-wrapped CSS transform so FIT ALL shows 100% of seats with zero clipping
  const seatSizePx = 32;
  const gapPx = 5;
  const seatFontPx = 11;

  const fitScale =
    containerWidth > 0 && boardSize.width > 0
      ? Math.min(1, Number(((containerWidth - 8) / boardSize.width).toFixed(3)))
      : 0.35;
  const minZoom = Math.min(0.3, fitScale);
  const isFitAllActive = zoom <= fitScale + 0.02 && fitScale < 0.99;

  const handleZoom = (delta: number) => {
    setZoom((prev) => Number(Math.min(Math.max(minZoom, prev + delta), 1.4).toFixed(3)));
  };

  const handleFitAll = () => {
    setZoom((prev) => (prev <= fitScale + 0.02 ? 1 : fitScale));
    if (containerRef.current) {
      containerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleResetZoom = () => {
    setZoom(1);
  };

  const scrollToWing = (wing: 'left' | 'center' | 'right') => {
    const el = containerRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target =
      wing === 'left' ? 0 : wing === 'center' ? Math.round(maxScroll / 2) : maxScroll;
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const getSeatColor = (seat: Seat, isSelected: boolean) => {
    if (seat.status === 'sold') {
      return 'bg-slate-400 text-slate-700 border border-slate-500 cursor-not-allowed opacity-50 line-through';
    }
    if (seat.status === 'held' && !isSelected) {
      return 'bg-slate-600 text-amber-200 border border-amber-400 cursor-not-allowed animate-pulse';
    }
    if (isSelected) {
      return 'bg-emerald-500 text-white border-2 border-[#0F1C30] font-black shadow-[0_0_12px_rgba(16,185,129,0.9)] ring-2 ring-white scale-105 z-20 cursor-pointer';
    }
    if (seat.category === 'VIP') {
      // Main Floor VIP (Rows A & B center 11-20) — Strictly Reserved / Cannot be clicked
      return 'bg-[#F4B32A] text-[#0F1C30] border border-[#B47D0B] cursor-not-allowed opacity-90 shadow-xs';
    }
    if (seat.category === 'REGULAR_MAIN_FLOOR') {
      // Regular Main Floor — Crimson Red @ Rp 50.000
      return 'bg-[#C1272D] text-white border border-[#8E181D] hover:brightness-110 hover:scale-105 hover:z-10 shadow-xs cursor-pointer';
    }
    // Regular Balcony — Royal Blue @ Rp 35.000
    return 'bg-[#1D63B8] text-white border border-[#12427E] hover:brightness-110 hover:scale-105 hover:z-10 shadow-xs cursor-pointer';
  };

  const renderSeatButton = (seat: Seat | undefined, slotKey: string | number) => {
    if (!seat) {
      return (
        <div
          key={slotKey}
          className="shrink-0"
          style={{ width: `${seatSizePx}px`, height: `${seatSizePx}px` }}
        />
      );
    }

    const isReserved = seat.category === 'VIP';
    const isSelected = selectedSeatIds.includes(seat.id);
    const isDisabled = seat.status === 'sold' || (seat.status === 'held' && !isSelected) || isReserved;
    const isDimmedByFilter =
      Boolean(highlightCategory) &&
      !isSelected &&
      seat.status === 'available' &&
      seat.category !== highlightCategory;

    return (
      <button
        key={seat.id}
        type="button"
        onClick={() => {
          if (isReserved) return;
          onToggleSeat(seat.id);
        }}
        onMouseEnter={() => setHoveredSeat(seat)}
        onMouseLeave={() => setHoveredSeat(null)}
        disabled={isDisabled}
        aria-label={`Seat ${seat.label} - ${formatCategoryLabel(seat.category)} - Rp ${seat.price.toLocaleString('id-ID')}`}
        title={
          isReserved
            ? `Seat ${seat.label} is VIP RESERVED (Not for sale)`
            : `Seat ${seat.label} • ${formatCategoryLabel(seat.category)} • Rp ${seat.price.toLocaleString('id-ID')}`
        }
        style={{
          width: `${seatSizePx}px`,
          height: `${seatSizePx}px`,
          fontSize: `${seatFontPx}px`,
        }}
        className={`relative rounded-md font-bold flex items-center justify-center shrink-0 transition-transform ${getSeatColor(
          seat,
          isSelected
        )} ${isDimmedByFilter ? 'opacity-35' : ''}`}
      >
        {seat.number}
      </button>
    );
  };

  return (
    <section id="seatplan" className="py-12 md:py-20 bg-[#0F1C30] text-white relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 space-y-6 sm:space-y-8">

        {/* Header Title & Section Switchers */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-700 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C1272D] text-[#FAF6ED] font-bebas text-xs sm:text-sm px-3 py-1 rounded-md border border-[#F4B32A] mb-2 tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#F4B32A]" />
              FIND YOUR COMFORT ZONE • 300 SEATS TOTAL
            </div>
            <h2 className="font-bebas text-4xl sm:text-6xl text-[#FAF6ED] tracking-wider leading-none">
              CHOOSE YOUR <span className="text-[#F4B32A]">SEATS</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mt-1">
              Main Floor (225 Seats: Red Regular Rp 50.000, Yellow VIP Reserved) &amp; Balcony (75 Seats: Blue Regular Rp 35.000). Select as many available seats as you need.
            </p>
          </div>

          {/* Section Filter Pills */}
          <div className="w-full md:w-auto grid grid-cols-3 md:flex items-center gap-1.5 sm:gap-2 bg-[#182B49] p-1.5 rounded-2xl border-2 border-slate-700 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveSection('ALL')}
              className={`cursor-pointer px-2 sm:px-3.5 py-2 sm:py-1.5 rounded-xl font-bebas text-xs sm:text-sm tracking-wider transition-all text-center ${activeSection === 'ALL'
                ? 'bg-[#C1272D] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
                }`}
            >
              ALL TIERS (300)
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('MAIN')}
              className={`cursor-pointer px-2 sm:px-3.5 py-2 sm:py-1.5 rounded-xl font-bebas text-xs sm:text-sm tracking-wider transition-all text-center ${activeSection === 'MAIN'
                ? 'bg-[#C1272D] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
                }`}
            >
              MAIN FLOOR (225)
            </button>
            <button
              type="button"
              onClick={() => setActiveSection('BALCONY')}
              className={`cursor-pointer px-2 sm:px-3.5 py-2 sm:py-1.5 rounded-xl font-bebas text-xs sm:text-sm tracking-wider transition-all text-center ${activeSection === 'BALCONY'
                ? 'bg-[#C1272D] text-white shadow-sm'
                : 'text-slate-300 hover:text-white'
                }`}
            >
              BALCONY (75)
            </button>
          </div>
        </div>

        {/* Highlight Category Notification */}
        {highlightCategory && (
          <div className="bg-[#182B49] border-2 border-[#F4B32A] p-3 rounded-2xl flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-slate-200">
              <Info className="w-4 h-4 text-[#F4B32A] shrink-0" />
              <span>
                Showing seats for <strong>{formatCategoryLabel(highlightCategory)}</strong>. Tap any available seat on the map below to reserve it.
              </span>
            </span>
            <button
              type="button"
              onClick={onClearHighlight}
              className="text-[#F4B32A] hover:underline font-bold cursor-pointer shrink-0 ml-2"
            >
              Show All Tiers
            </button>
          </div>
        )}

        {/* Seating Map Interactive Board (No overflow-hidden clipping scroll) */}
        <div className="relative bg-[#182B49] rounded-3xl border-4 border-slate-700 shadow-[0_12px_0_#060c15] p-3 sm:p-6 lg:p-8">

          {/* Mobile Quick Jump & Zoom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            {!isFitAllActive && (
              <div className="flex sm:hidden items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToWing('left')}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0F1C30] border border-slate-600 text-[11px] font-bold text-slate-200 active:bg-[#C1272D]"
                >
                  Left (1–10)
                </button>
                <button
                  type="button"
                  onClick={() => scrollToWing('center')}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0F1C30] border border-slate-600 text-[11px] font-bold text-[#F4B32A] active:bg-[#C1272D]"
                >
                  Center
                </button>
                <button
                  type="button"
                  onClick={() => scrollToWing('right')}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0F1C30] border border-slate-600 text-[11px] font-bold text-slate-200 active:bg-[#C1272D]"
                >
                  Right (21–30)
                </button>
              </div>
            )}

            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 font-semibold">
              <Lock className="w-3.5 h-3.5 text-[#F4B32A]" />
              <span>Yellow seats (Rows A &amp; B, 11–20) are VIP Reserved (Not for Sale).</span>
            </div>

            <div className="flex items-center gap-1 bg-[#0F1C30]/90 backdrop-blur-md p-1 rounded-xl border border-slate-700 ml-auto">
              <button
                type="button"
                onClick={handleFitAll}
                className={`px-2.5 py-1.5 rounded-lg font-bebas text-xs tracking-wider flex items-center gap-1 cursor-pointer transition-colors ${
                  isFitAllActive
                    ? 'bg-[#F4B32A] text-[#0F1C30]'
                    : 'bg-slate-800 text-[#F4B32A] hover:bg-slate-700'
                }`}
                title={isFitAllActive ? 'Back to 100% Detail View' : 'Zoom Out to See All Seats'}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{isFitAllActive ? '100% ZOOM' : 'FIT ALL'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleZoom(-0.15)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Zoom Out"
                aria-label="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="px-1.5 text-[11px] font-mono font-bold text-slate-200 min-w-[38px] text-center">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => handleZoom(0.15)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Zoom In"
                aria-label="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleResetZoom}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                title="Reset Zoom (100%)"
                aria-label="Reset Zoom"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="sm:hidden text-[11px] font-semibold text-[#F4B32A] mb-2 text-center">
            {isFitAllActive
              ? 'Full overview active — tap any seat to select, or tap 100% ZOOM for larger buttons'
              : '← Swipe sideways, tap Left/Center/Right, or tap FIT ALL to see everything →'}
          </div>

          {/* Native Touch-Scrollable / Zoomable Floor Canvas */}
          <div
            ref={containerRef}
            className="w-full overflow-x-auto overscroll-x-contain pb-4 pt-2"
            style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x pan-y' }}
          >
            <div
              className="mx-auto"
              style={
                boardSize.width > 0 && zoom !== 1
                  ? {
                      width: `${Math.ceil(boardSize.width * zoom)}px`,
                      height: `${Math.ceil(boardSize.height * zoom)}px`,
                    }
                  : undefined
              }
            >
              <div
                ref={boardInnerRef}
                className="w-max mx-auto px-2 sm:px-4 space-y-8 origin-top-left"
                style={zoom !== 1 ? { transform: `scale(${zoom})`, transformOrigin: 'top left' } : undefined}
              >

              {/* ================= 1. MAIN FLOOR WINDOW (TOP, STAGE ABOVE ROW A) ================= */}
              {(activeSection === 'ALL' || activeSection === 'MAIN') && (
                <div className="rounded-2xl border-4 border-[#0F1C30] bg-[#FAF6ED] text-[#0F1C30] shadow-[6px_6px_0_#060c15] overflow-hidden">
                  {/* Main Floor Header Bar */}
                  <div className="bg-[#F4B32A] border-b-4 border-[#0F1C30] px-4 py-2.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-bebas text-2xl text-[#0F1C30] tracking-wider leading-none">
                        MAIN FLOOR — 225 SEATS TOTAL
                      </span>
                      <span className="bg-[#FAF6ED] text-[#0F1C30] font-bebas text-xs px-2.5 py-0.5 rounded border-2 border-[#0F1C30] tracking-wider">
                        20 VIP RESERVED • 205 REGULAR MAIN FLOOR (RP 50.000)
                      </span>
                    </div>
                  </div>

                  {/* STAGE BANNER AT TOP ABOVE ROW A */}
                  <div className="px-6 pt-5 pb-2 max-w-2xl mx-auto">
                    <div className="flex items-center justify-center gap-3">
                      <div className="flex-1 h-1 bg-[#0F1C30]/25 rounded-full" />
                      <div className="px-10 py-1.5 bg-[#F5DFB0] text-[#0F1C30] rounded-xl border-3 border-[#0F1C30] shadow-[3px_3px_0_#0F1C30]">
                        <span className="font-bebas text-2xl sm:text-3xl tracking-[0.25em] pl-[0.25em] font-black">
                          STAGE
                        </span>
                      </div>
                      <div className="flex-1 h-1 bg-[#0F1C30]/25 rounded-full" />
                    </div>
                  </div>

                  {/* Main Floor Matrix (Rows A -> H top-to-bottom) */}
                  <div className="p-4 sm:p-6 flex items-start justify-center gap-3 sm:gap-4">
                    {/* Left Row Labels (A -> H) */}
                    <div className="flex flex-col py-2.5" style={{ gap: `${gapPx}px` }}>
                      {MAIN_FLOOR_ALL_ROWS.map((rowKey) => (
                        <div
                          key={`mf-lbl-l-${rowKey}`}
                          style={{ height: `${seatSizePx}px` }}
                          className="w-6 font-bebas text-base text-[#0F1C30] flex items-center justify-center font-bold"
                        >
                          {rowKey}
                        </div>
                      ))}
                    </div>

                    {/* Left Wing Block (Rows A-H: 1..10) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {MAIN_FLOOR_ALL_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          return (
                            <div key={`mf-l-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {MAIN_LEFT_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `MF-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Center Block (Rows A-G: 11..20; Row H empty under Center) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {MAIN_FLOOR_CENTER_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          return (
                            <div key={`mf-c-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {MAIN_CENTER_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `MF-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Wing Block (Rows A-G: 21..30; Row H: 21..25 aligned left) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {MAIN_FLOOR_ALL_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          if (rowKey === 'H') {
                            return (
                              <div key="mf-r-H" className="flex" style={{ gap: `${gapPx}px` }}>
                                {MAIN_RIGHT_ROW_H_SLOTS.map((num, idx) =>
                                  num === null
                                    ? renderSeatButton(undefined, `MF-H-empty-${idx}`)
                                    : renderSeatButton(rowLookup[num], `MF-H-${num}`)
                                )}
                              </div>
                            );
                          }
                          return (
                            <div key={`mf-r-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {MAIN_RIGHT_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `MF-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Row Labels (A -> H) */}
                    <div className="flex flex-col py-2.5" style={{ gap: `${gapPx}px` }}>
                      {MAIN_FLOOR_ALL_ROWS.map((rowKey) => (
                        <div
                          key={`mf-lbl-r-${rowKey}`}
                          style={{ height: `${seatSizePx}px` }}
                          className="w-6 font-bebas text-base text-[#0F1C30] flex items-center justify-center font-bold"
                        >
                          {rowKey}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ================= 2. BALCONY WINDOW (BOTTOM) ================= */}
              {(activeSection === 'ALL' || activeSection === 'BALCONY') && (
                <div className="rounded-2xl border-4 border-[#0F1C30] bg-[#FAF6ED] text-[#0F1C30] shadow-[6px_6px_0_#060c15] overflow-hidden max-w-5xl mx-auto">
                  {/* Balcony Window Title Bar */}
                  <div className="bg-[#1D63B8] text-white border-b-4 border-[#0F1C30] px-4 py-2.5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-bebas text-2xl text-white tracking-wider leading-none">
                        BALCONY — 75 SEATS TOTAL
                      </span>
                      <span className="bg-[#FAF6ED] text-[#0F1C30] font-bebas text-xs px-2.5 py-0.5 rounded border-2 border-[#0F1C30] tracking-wider">
                        ALL 75 REGULAR BALCONY (RP 35.000)
                      </span>
                    </div>
                  </div>

                  {/* Balcony Grid: Rows AA, AB, AC */}
                  <div className="p-4 sm:p-6 flex items-center justify-center gap-3 sm:gap-5">
                    {/* Left Row Labels */}
                    <div className="flex flex-col py-2.5" style={{ gap: `${gapPx}px` }}>
                      {BALCONY_ROWS.map((rowKey) => (
                        <div
                          key={`bal-lbl-l-${rowKey}`}
                          style={{ height: `${seatSizePx}px` }}
                          className="w-7 font-bebas text-base text-[#0F1C30] flex items-center justify-center font-bold"
                        >
                          {rowKey}
                        </div>
                      ))}
                    </div>

                    {/* Left Block (1..8) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {BALCONY_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          return (
                            <div key={`bal-l-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {BALC_LEFT_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `BAL-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Center Block (9..17) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {BALCONY_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          return (
                            <div key={`bal-c-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {BALC_CENTER_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `BAL-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Block (18..25) */}
                    <div className="border-2 border-[#0F1C30] rounded-xl p-2 sm:p-2.5 bg-white shadow-xs">
                      <div className="flex flex-col" style={{ gap: `${gapPx}px` }}>
                        {BALCONY_ROWS.map((rowKey) => {
                          const rowLookup = seatLookup[rowKey] || {};
                          return (
                            <div key={`bal-r-${rowKey}`} className="flex" style={{ gap: `${gapPx}px` }}>
                              {BALC_RIGHT_SLOTS.map((num) =>
                                renderSeatButton(rowLookup[num], `BAL-${rowKey}-${num}`)
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Row Labels */}
                    <div className="flex flex-col py-2.5" style={{ gap: `${gapPx}px` }}>
                      {BALCONY_ROWS.map((rowKey) => (
                        <div
                          key={`bal-lbl-r-${rowKey}`}
                          style={{ height: `${seatSizePx}px` }}
                          className="w-7 font-bebas text-base text-[#0F1C30] flex items-center justify-center font-bold"
                        >
                          {rowKey}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              </div>
            </div>
          </div>

          {/* ================= 3. LEGEND PILL & STATUS GUIDE ================= */}
          <div className="mt-4 pt-4 border-t border-slate-700/80 space-y-4">
            <div className="max-w-2xl mx-auto bg-[#FAF6ED] text-[#0F1C30] rounded-2xl border-4 border-[#0F1C30] shadow-[5px_5px_0_#060c15] grid grid-cols-1 sm:grid-cols-2 divide-y-2 sm:divide-y-0 sm:divide-x-3 divide-[#0F1C30] overflow-hidden">
              <div className="px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#C1272D] border-2 border-[#0F1C30] shrink-0" />
                  <span className="font-bold text-xs sm:text-sm leading-tight">
                    Regular Main Floor
                  </span>
                </div>
                <span className="font-bebas text-xl sm:text-2xl text-[#0F1C30] tracking-wider shrink-0">
                  RP 50.000
                </span>
              </div>
              <div className="px-4 py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded bg-[#1D63B8] border-2 border-[#0F1C30] shrink-0" />
                  <span className="font-bold text-xs sm:text-sm leading-tight">
                    Regular Balcony
                  </span>
                </div>
                <span className="font-bebas text-xl sm:text-2xl text-[#0F1C30] tracking-wider shrink-0">
                  RP 35.000
                </span>
              </div>
            </div>

            <div className="pt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] sm:text-xs font-semibold text-slate-200">
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-[#F4B32A] border border-[#B47D0B] shrink-0" />
                <span>VIP Reserved (Not for Sale)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-[#C1272D] border border-[#0F1C30] shrink-0" />
                <span>Main Floor (Rp 50.000)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-[#1D63B8] border border-[#0F1C30] shrink-0" />
                <span>Balcony (Rp 35.000)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-emerald-500 border border-white shrink-0" />
                <span>Your Selection</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-4 h-4 rounded bg-slate-500 opacity-60 border border-slate-700 line-through shrink-0" />
                <span>Sold Out</span>
              </div>
            </div>
          </div>

          {/* Hovered Seat Quick Tooltip */}
          {hoveredSeat && (
            <div className="mt-4 sm:mt-0 sm:fixed sm:bottom-24 sm:left-6 z-40 bg-[#0F1C30]/95 backdrop-blur-sm border-2 border-[#F4B32A] p-3 rounded-xl text-xs space-y-0.5 shadow-xl">
              <div className="font-bebas text-base text-[#F4B32A] leading-tight">
                SEAT {hoveredSeat.label} • {formatCategoryLabel(hoveredSeat.category).toUpperCase()}
              </div>
              <div className="text-[11px] text-slate-300">
                {hoveredSeat.category === 'VIP'
                  ? 'VIP Reserved (Invitation Only)'
                  : <>Price: <strong>Rp {hoveredSeat.price.toLocaleString('id-ID')}</strong></>}{' '}
                • {hoveredSeat.section === 'BALCONY' ? 'Balcony Level' : 'Main Floor Level'}
              </div>
              <div
                className={`text-[10px] font-bold uppercase ${
                  hoveredSeat.category === 'VIP' ? 'text-amber-400 font-black' : 'text-emerald-400'
                }`}
              >
                Status:{' '}
                {hoveredSeat.category === 'VIP'
                  ? 'NOT FOR SALE'
                  : hoveredSeat.status === 'sold'
                    ? 'SOLD OUT'
                    : hoveredSeat.status === 'held'
                      ? 'TEMPORARILY HELD'
                      : 'AVAILABLE TO SELECT'}
              </div>
            </div>
          )}

        </div>

        {/* Floating Bottom Bar when Seats are Selected */}
        {selectedSeatIds.length > 0 && (
          <div className="sticky bottom-4 z-40 bg-[#FAF6ED] text-[#182B49] p-4 sm:p-5 rounded-3xl border-4 border-[#0F1C30] shadow-[0_8px_0_#0F1C30] flex flex-col sm:flex-row items-center justify-between gap-4 animate-in slide-in-from-bottom-4 duration-200">

            <div className="space-y-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <span className="font-bebas text-xl sm:text-2xl text-[#C1272D] leading-none">
                  {selectedSeatIds.length} SEAT{selectedSeatIds.length > 1 ? 'S' : ''} SELECTED
                </span>
                {onClearAllSeats && (
                  <button
                    type="button"
                    onClick={onClearAllSeats}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-[#C1272D] bg-white border border-slate-300 px-2 py-0.5 rounded-lg cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
              <div className="text-xs text-slate-600 font-semibold flex flex-wrap gap-1 justify-center sm:justify-start">
                <span>Assigned Seats:</span>
                {selectedSeats.map((s) => (
                  <span
                    key={s.id}
                    className="bg-white border border-[#0F1C30] px-1.5 py-0.5 rounded text-[11px] font-bebas text-[#C1272D]"
                  >
                    {s.label} ({formatCategoryLabel(s.category)})
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <div className="text-right">
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                  TOTAL BILL
                </div>
                <div className="font-bebas text-2xl sm:text-3xl text-[#C1272D] leading-none">
                  RP {totalAmount.toLocaleString('id-ID')}
                </div>
              </div>

              <button
                type="button"
                onClick={onProceedToCheckout}
                className="cursor-pointer bg-[#C1272D] hover:bg-[#a61f25] text-white px-6 py-3.5 rounded-2xl font-bebas text-lg sm:text-xl tracking-wider border-2 border-[#0F1C30] shadow-[0_3px_0_#0F1C30] hover:translate-y-0.5 transition-all flex items-center gap-2"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ChevronRight className="w-5 h-5 text-[#F4B32A]" />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
