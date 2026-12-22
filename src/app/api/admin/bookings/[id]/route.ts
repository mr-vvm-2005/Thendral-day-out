import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { deleteBookingById } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const deletedBooking = await deleteBookingById(id);

    if (!deletedBooking) {
      return NextResponse.json({ success: false, error: 'Booking not found.' }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      deletedBooking,
      message: `Booking ${deletedBooking.booking_id} (${deletedBooking.customer_name} - ${deletedBooking.booking_date}) has been deleted.`,
    });
  } catch (error) {
    console.error('Delete booking error:', error);
    return NextResponse.json({ success: false, error: 'Failed to delete booking.' }, { status: 500 });
  }
}

export async function POST(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  return DELETE(req, props);
}
