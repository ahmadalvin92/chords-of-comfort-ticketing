'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import Navbar from '@/components/Navbar';
import CategoriesSection from '@/components/CategoriesSection';
import SeatPlan from '@/components/SeatPlan';
import Footer from '@/components/Footer';
import CheckoutModal from '@/components/CheckoutModal';
import PaymentModal from '@/components/PaymentModal';
import { Seat, CustomerInfo, Order } from '@/types/ticket';

export default function TicketsPage() {
  const [seats, setSeats] = useState<Seat[]>([]);
  const [selectedSeatIds, setSelectedSeatIds] = useState<string[]>([]);
  const [highlightCategory, setHighlightCategory] = useState<string | null>(null);

  // Modals state
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  // Per-seat in-flight lock to prevent double-click race conditions
  const pendingSeatIdsRef = useRef<Set<string>>(new Set());

  const getSessionId = useCallback(() => {
    if (typeof window === 'undefined') return 'sess_default';
    let sId = localStorage.getItem('lspr_session_id');
    if (!sId) {
      sId = `sess_${Math.random().toString(36).substring(2, 10)}`;
      localStorage.setItem('lspr_session_id', sId);
    }
    return sId;
  }, []);

  // Fetch seats data from API with no-store & reconcile stale held selections
  const fetchSeats = useCallback(async () => {
    try {
      const res = await fetch('/api/seats', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && Array.isArray(data.seats)) {
        const latestSeats = data.seats as Seat[];
        setSeats(latestSeats);

        const sessionId = getSessionId();
        const myHeldIds = latestSeats
          .filter(
            (s) =>
              s.status === 'held' &&
              !s.orderId &&
              s.heldBy === sessionId &&
              !pendingSeatIdsRef.current.has(s.id)
          )
          .map((s) => s.id);

        setSelectedSeatIds((prev) => {
          const seatMap = new Map(latestSeats.map((s) => [s.id, s]));
          const validPrev = prev.filter((id) => {
            if (pendingSeatIdsRef.current.has(id)) return true;
            const seat = seatMap.get(id);
            if (!seat || seat.category === 'VIP' || seat.status === 'sold') return false;
            if (seat.status === 'held' && (seat.orderId || seat.heldBy !== sessionId)) {
              return false;
            }
            return true;
          });
          const merged = Array.from(new Set([...validPrev, ...myHeldIds]));
          const isSame =
            merged.length === prev.length && merged.every((id, idx) => id === prev[idx]);
          return isSame ? prev : merged;
        });
      }
    } catch (err) {
      console.error('Failed to load seats:', err);
    }
  }, [getSessionId]);

  useEffect(() => {
    fetchSeats();
    const interval = setInterval(fetchSeats, 10000);
    return () => clearInterval(interval);
  }, [fetchSeats]);

  const handleToggleSeat = async (seatId: string) => {
    if (pendingSeatIdsRef.current.has(seatId)) return;

    const targetSeat = seats.find((s) => s.id === seatId);
    if (targetSeat && targetSeat.category === 'VIP') {
      alert('Main Floor VIP seats (Rows A & B, Seats 11–20) are reserved by invitation only and are not for sale.');
      return;
    }

    const sessionId = getSessionId();
    const isCurrentlySelected = selectedSeatIds.includes(seatId);

    if (isCurrentlySelected) {
      pendingSeatIdsRef.current.add(seatId);
      setSelectedSeatIds((prev) => prev.filter((id) => id !== seatId));
      try {
        await fetch('/api/seats', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seatIds: [seatId], sessionId }),
        });
        await fetchSeats();
      } catch (e) {
        console.error('Failed to release seat:', e);
      } finally {
        pendingSeatIdsRef.current.delete(seatId);
      }
    } else {
      pendingSeatIdsRef.current.add(seatId);
      setSelectedSeatIds((prev) => [...prev, seatId]);

      try {
        const res = await fetch('/api/seats', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seatIds: [seatId], sessionId }),
        });

        const data = await res.json();
        if (!res.ok || !data.success) {
          setSelectedSeatIds((prev) => prev.filter((id) => id !== seatId));
          alert(data.error || 'Sorry, this seat is temporarily held by another attendee.');
        }
        await fetchSeats();
      } catch (err) {
        console.error('Hold error:', err);
        setSelectedSeatIds((prev) => prev.filter((id) => id !== seatId));
      } finally {
        pendingSeatIdsRef.current.delete(seatId);
      }
    }
  };

  const handleHoldExpired = useCallback(async () => {
    const sessionId = getSessionId();
    const seatsToRelease = [...selectedSeatIds];
    setSelectedSeatIds([]);
    setIsCheckoutOpen(false);
    setCheckoutError(null);

    if (seatsToRelease.length > 0) {
      try {
        await fetch('/api/seats', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seatIds: seatsToRelease, sessionId }),
        });
      } catch {
        // Ignore release error on expiry
      }
    }
    fetchSeats();
  }, [getSessionId, selectedSeatIds, fetchSeats]);

  const handleClearAllSeats = useCallback(async () => {
    const sessionId = getSessionId();
    const toRelease = [...selectedSeatIds];
    setSelectedSeatIds([]);
    if (toRelease.length > 0) {
      try {
        await fetch('/api/seats', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ seatIds: toRelease, sessionId }),
        });
      } catch {
        // Ignore release errors
      }
      await fetchSeats();
    }
  }, [getSessionId, selectedSeatIds, fetchSeats]);

  const handleScrollToSeats = () => {
    const el = document.getElementById('seatplan');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectCategory = (cat: string) => {
    setHighlightCategory(cat || null);
    handleScrollToSeats();
  };

  const handleConfirmCheckout = async (customer: CustomerInfo, paymentMethod: string) => {
    setCheckoutLoading(true);
    setCheckoutError(null);

    const sessionId = getSessionId();

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer,
          seatIds: selectedSeatIds,
          sessionId,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success || !data.order) {
        throw new Error(data.error || 'Failed to complete order reservation.');
      }

      setCurrentOrder(data.order);
      setIsCheckoutOpen(false);
      setIsPaymentOpen(true);
      setSelectedSeatIds([]);
      fetchSeats();
    } catch (err) {
      setCheckoutError((err as Error).message);
      fetchSeats();
    } finally {
      setCheckoutLoading(false);
    }
  };

  const selectedSeatsList = seats.filter((s) => selectedSeatIds.includes(s.id));

  return (
    <main className="min-h-screen flex flex-col bg-[#FAF6ED]">
      {/* Navigation Bar */}
      <Navbar variant="tickets" onBookTicketsClick={handleScrollToSeats} />

      {/* Back to Event Info Sub-header Bar */}
      <div className="bg-[#182B49] text-white border-b-4 border-[#0F1C30]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#F4B32A] hover:text-white transition-colors self-start sm:self-auto"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span>Back to Event Home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] sm:text-xs font-semibold text-slate-200">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#F4B32A] shrink-0" />
              <span>Jan 18, 2027 • Gate 18:30 • Show 19:00 WIB</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-blue-300 shrink-0" />
              <span>The Amani Palladium Theatre, LSPR Bekasi</span>
            </span>
          </div>
        </div>
      </div>

      {/* Ticket Tiers & Pricing Section */}
      <CategoriesSection onSelectCategory={handleSelectCategory} />

      {/* Interactive 300-Seat Seating Plan */}
      <SeatPlan
        seats={seats}
        selectedSeatIds={selectedSeatIds}
        onToggleSeat={handleToggleSeat}
        onProceedToCheckout={() => {
          setCheckoutError(null);
          setIsCheckoutOpen(true);
        }}
        onClearAllSeats={handleClearAllSeats}
        highlightCategory={highlightCategory}
        onClearHighlight={() => setHighlightCategory(null)}
      />

      {/* Footer */}
      <Footer />

      {/* Step 1: Attendee Information Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => {
          setIsCheckoutOpen(false);
          setCheckoutError(null);
        }}
        onHoldExpired={handleHoldExpired}
        selectedSeats={selectedSeatsList}
        onConfirmCheckout={handleConfirmCheckout}
        loading={checkoutLoading}
        error={checkoutError}
      />

      {/* Step 2: Payment Instructions & WhatsApp Confirmation Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        order={currentOrder}
      />
    </main>
  );
}
