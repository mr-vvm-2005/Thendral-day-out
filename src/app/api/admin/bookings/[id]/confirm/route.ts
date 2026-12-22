import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { confirmBookingById } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json().catch(() => ({}));
    const {
      payment_reference = 'UPI Confirmed by Admin',
      amount,
      advance_amount,
      paid_amount,
      payment_status,
      payment_method,
    } = body;

    const result = await confirmBookingById(id, String(payment_reference), {
      ...(amount !== undefined ? { amount: Number(amount) } : {}),
      ...(advance_amount !== undefined ? { advance_amount: Number(advance_amount) } : {}),
      ...(paid_amount !== undefined ? { paid_amount: Number(paid_amount) } : {}),
      ...(payment_status !== undefined ? { payment_status } : {}),
      ...(payment_method !== undefined ? { payment_method } : {}),
    });

    if (result.status === 'not_found') {
      return NextResponse.json({ success: false, error: 'Booking not found.' }, { status: 404 });
    }

    if (result.status === 'conflict') {
      return NextResponse.json(
        { success: false, error: 'This date already has another confirmed booking.' },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      booking: result.booking,
      message: `Booking ${result.booking.booking_id} confirmed and ticket activated.`,
    });
  } catch (error) {
    console.error('Confirm error:', error);
    return NextResponse.json({ success: false, error: 'Failed to confirm booking.' }, { status: 500 });
  }
}
