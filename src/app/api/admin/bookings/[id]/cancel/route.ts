import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { cancelBookingById } from '@/lib/db';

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
    const booking = await cancelBookingById(id);

    if (!booking) {
      return NextResponse.json({ success: false, error: 'Booking not found.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      booking,
      message: `Booking ${booking.booking_id} has been cancelled. The date ${booking.booking_date} is now available again.`,
    });
  } catch (error) {
    console.error('Cancellation error:', error);
    return NextResponse.json({ success: false, error: 'Failed to cancel booking.' }, { status: 500 });
  }
}
