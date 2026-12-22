import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { resetAllBookingsAndCustomers } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const { deletedBookings, deletedCustomers } = await resetAllBookingsAndCustomers();

    return NextResponse.json({
      success: true,
      deletedBookings,
      deletedCustomers,
      revenue: 0,
      message: `All ${deletedBookings} booking(s) and history have been cleared. Confirmed revenue has been reset to ₹0.`,
    });
  } catch (error) {
    console.error('Error resetting bookings and revenue:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to reset bookings.' },
      { status: 500 }
    );
  }
}
