import type { Seat, TicketCategory } from '@/types/ticket';

export function formatCategoryLabel(category: string): string {
  switch (category) {
    case 'VIP':
      return 'VIP Reserved';
    case 'REGULAR_MAIN_FLOOR':
      return 'Regular Main Floor';
    case 'REGULAR_BALCONY':
      return 'Regular Balcony';
    default:
      return category;
  }
}

export const CATEGORY_INFO: Record<
  TicketCategory,
  { name: string; price: number; color: string; badgeBg: string; border: string; description: string; total: number }
> = {
  VIP: {
    name: 'VIP Reserved',
    price: 50000,
    color: '#F4B32A',
    badgeBg: 'bg-amber-100 text-amber-800 border-amber-400',
    border: 'border-amber-500',
    description: 'Main Floor - Rows A & B Center (Seats 11–20 • Not for Sale)',
    total: 20,
  },
  REGULAR_MAIN_FLOOR: {
    name: 'Regular Main Floor',
    price: 50000,
    color: '#C1272D',
    badgeBg: 'bg-rose-100 text-rose-700 border-rose-400',
    border: 'border-rose-500',
    description: 'Main Floor - Rows A–H (Rp 50.000 / seat)',
    total: 205,
  },
  REGULAR_BALCONY: {
    name: 'Regular Balcony',
    price: 35000,
    color: '#1D63B8',
    badgeBg: 'bg-blue-100 text-blue-700 border-blue-400',
    border: 'border-blue-500',
    description: 'Balcony - Rows AA–AC (Rp 35.000 / seat)',
    total: 75,
  },
};

export function generateInitialSeats(): Seat[] {
  const seats: Seat[] = [];

  // =================================================================
  // 1. MAIN FLOOR (225 SEATS TOTAL)
  // Rows top-to-bottom: A, B, C, D, E, F, G, H (STAGE at top above Row A)
  // Left Block: 1-10, Center Block: 11-20 (Rows A-G), Right Block: 21-30 (Rows A-G) & 21-25 (Row H)
  // VIP Reserved (Not for Sale): Row A (11-20) & Row B (11-20) = 20 seats
  // Regular Main Floor (Rp 50.000): remaining 205 seats
  // =================================================================
  const mainFloorFullRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  mainFloorFullRows.forEach((row) => {
    // Left Block: 1 to 10 (Regular Main Floor)
    for (let num = 1; num <= 10; num++) {
      seats.push({
        id: `MF-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'MAIN_FLOOR',
        row,
        number: num,
        block: 'LEFT',
        category: 'REGULAR_MAIN_FLOOR',
        price: 50000,
        status: 'available',
      });
    }

    // Center Block: 11 to 20 (VIP Reserved for Row A & B; Regular Main Floor for C-G)
    for (let num = 11; num <= 20; num++) {
      const isVip = row === 'A' || row === 'B';
      seats.push({
        id: `MF-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'MAIN_FLOOR',
        row,
        number: num,
        block: 'CENTER',
        category: isVip ? 'VIP' : 'REGULAR_MAIN_FLOOR',
        price: 50000,
        status: 'available',
      });
    }

    // Right Block: 21 to 30 (Regular Main Floor)
    for (let num = 21; num <= 30; num++) {
      seats.push({
        id: `MF-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'MAIN_FLOOR',
        row,
        number: num,
        block: 'RIGHT',
        category: 'REGULAR_MAIN_FLOOR',
        price: 50000,
        status: 'available',
      });
    }
  });

  // Row H: Left (1-10) and Right (21-25) = 15 seats
  for (let num = 1; num <= 10; num++) {
    seats.push({
      id: `MF-H-${num}`,
      label: `H-${num}`,
      section: 'MAIN_FLOOR',
      row: 'H',
      number: num,
      block: 'LEFT',
      category: 'REGULAR_MAIN_FLOOR',
      price: 50000,
      status: 'available',
    });
  }

  for (let num = 21; num <= 25; num++) {
    seats.push({
      id: `MF-H-${num}`,
      label: `H-${num}`,
      section: 'MAIN_FLOOR',
      row: 'H',
      number: num,
      block: 'RIGHT',
      category: 'REGULAR_MAIN_FLOOR',
      price: 50000,
      status: 'available',
    });
  }

  // =================================================================
  // 2. BALCONY (75 SEATS TOTAL — 3 ROWS x 25 SEATS)
  // Rows: AA, AB, AC
  // Left: 1-8, Center: 9-17 (9 seats), Right: 18-25 (8 seats)
  // All 75 seats: Regular Balcony (Rp 35.000)
  // =================================================================
  const balconyRows = ['AA', 'AB', 'AC'];

  balconyRows.forEach((row) => {
    for (let num = 1; num <= 8; num++) {
      seats.push({
        id: `BAL-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'BALCONY',
        row,
        number: num,
        block: 'LEFT',
        category: 'REGULAR_BALCONY',
        price: 35000,
        status: 'available',
      });
    }

    for (let num = 9; num <= 17; num++) {
      seats.push({
        id: `BAL-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'BALCONY',
        row,
        number: num,
        block: 'CENTER',
        category: 'REGULAR_BALCONY',
        price: 35000,
        status: 'available',
      });
    }

    for (let num = 18; num <= 25; num++) {
      seats.push({
        id: `BAL-${row}-${num}`,
        label: `${row}-${num}`,
        section: 'BALCONY',
        row,
        number: num,
        block: 'RIGHT',
        category: 'REGULAR_BALCONY',
        price: 35000,
        status: 'available',
      });
    }
  });

  return seats;
}
