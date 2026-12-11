import { NextResponse } from 'next/server';
import { verifyAdminRequest } from '@/lib/adminAuth';

export async function POST(request: Request) {
  const auth = verifyAdminRequest(request);
  if (!auth.authorized) {
    return NextResponse.json(
      { success: false, error: 'Unauthorized. Committee admin session required.' },
      { status: 401 }
    );
  }

  return NextResponse.json(
    {
      success: false,
      error: 'Database reset is permanently disabled in live production to protect customer orders.',
    },
    { status: 403 }
  );
}
