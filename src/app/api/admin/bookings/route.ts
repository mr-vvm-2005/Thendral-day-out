import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readDb, createBookingRecord } from '@/lib/db';
import { PaymentMethod, PaymentStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const search = searchParams.get('search');

  const db = await readDb();
  let bookings = [...db.bookings].sort(
    (a, b) => new Date(b.booking_date).getTime() - new Date(a.booking_date).getTime()
  );

  if (status && status !== 'ALL') {
    bookings = bookings.filter((b) => b.booking_status === status);
  }

  if (search) {
    const q = search.toLowerCase();
    bookings = bookings.filter(
      (b) =>
        b.booking_id.toLowerCase().includes(q) ||
        b.customer_name.toLowerCase().includes(q) ||
        b.customer_phone.includes(q) ||
        b.booking_date.includes(q)
    );
  }

  return NextResponse.json({ success: true, bookings });
}

export async function POST(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const body = await req.json();
    const {
      customer_name,
      customer_phone,
      booking_date,
      booking_type = 'Private Full-Day Booking',
      amount = 3000,
      payment_status = 'PAID',
      payment_method = 'UPI',
      payment_reference,
      notes,
    } = body;

    if (!customer_name || !customer_phone || !booking_date) {
      return NextResponse.json(
        { success: false, error: 'Name, mobile number, and booking date are required.' },
        { status: 400 }
      );
    }

    const cleanPhone = String(customer_phone).replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    const result = await createBookingRecord({
      customer_name: String(customer_name),
      customer_phone: cleanPhone,
      booking_date: String(booking_date),
      booking_type: String(booking_type),
      amount: Number(amount),
      payment_status: payment_status as PaymentStatus,
      payment_method: payment_method as PaymentMethod,
      payment_reference: payment_reference || 'Admin Entry - UPI',
      booking_status: 'CONFIRMED',
      notes: notes ? String(notes).trim() : '',
    });

    if (result.status === 'conflict') {
      return NextResponse.json(
        {
          success: false,
          error: 'This date already has a confirmed booking. Please select another date.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      booking: result.booking,
      message: `Booking ${result.booking.booking_id} created and confirmed successfully!`,
    });
  } catch (error) {
    console.error('Error creating admin booking:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create booking.' },
      { status: 500 }
    );
  }
}
