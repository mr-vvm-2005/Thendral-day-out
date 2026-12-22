import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { readDb, createBookingRecord } from '@/lib/db';
import { PaymentMethod, PaymentStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_PAYMENT_STATUSES: PaymentStatus[] = ['PAID', 'PARTIAL', 'PENDING', 'FAILED'];
const VALID_PAYMENT_METHODS: PaymentMethod[] = ['UPI', 'CASH', 'BANK_TRANSFER'];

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
      advance_amount = 0,
      paid_amount,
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

    const parsedAmount = Number(amount);
    const parsedAdvance = Number(advance_amount);
    const parsedPaid =
      paid_amount !== undefined && paid_amount !== ''
        ? Number(paid_amount)
        : payment_status === 'PAID'
          ? parsedAmount
          : parsedAdvance > 0
            ? parsedAdvance
            : 0;

    if (
      !Number.isFinite(parsedAmount) ||
      parsedAmount < 0 ||
      !Number.isFinite(parsedAdvance) ||
      parsedAdvance < 0 ||
      !Number.isFinite(parsedPaid) ||
      parsedPaid < 0
    ) {
      return NextResponse.json(
        { success: false, error: 'Amounts must be valid non-negative numbers.' },
        { status: 400 }
      );
    }

    const safePaymentStatus: PaymentStatus = VALID_PAYMENT_STATUSES.includes(payment_status)
      ? payment_status
      : parsedPaid >= parsedAmount && parsedAmount > 0
        ? 'PAID'
        : parsedPaid > 0
          ? 'PARTIAL'
          : 'PENDING';

    const safePaymentMethod: PaymentMethod = VALID_PAYMENT_METHODS.includes(payment_method)
      ? payment_method
      : 'UPI';

    const result = await createBookingRecord({
      customer_name: String(customer_name),
      customer_phone: cleanPhone,
      booking_date: String(booking_date),
      booking_type: String(booking_type),
      amount: parsedAmount,
      advance_amount: parsedAdvance,
      paid_amount: parsedPaid,
      payment_status: safePaymentStatus,
      payment_method: safePaymentMethod,
      payment_reference: payment_reference ? String(payment_reference).trim() : `Admin Entry - ${safePaymentMethod}`,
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
