import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { deleteBookingById, updateBookingById } from '@/lib/db';
import { BookingStatus, PaymentMethod, PaymentStatus } from '@/lib/types';

export const dynamic = 'force-dynamic';

const VALID_PAYMENT_STATUSES: PaymentStatus[] = ['PAID', 'PARTIAL', 'PENDING', 'FAILED'];
const VALID_PAYMENT_METHODS: PaymentMethod[] = ['UPI', 'CASH', 'BANK_TRANSFER'];
const VALID_BOOKING_STATUSES: BookingStatus[] = ['CONFIRMED', 'PENDING', 'CANCELLED'];

function parseNonNegativeInt(val: unknown): number | null {
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return null;
  return Math.round(num);
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const body = await req.json();

    const updateInput: Parameters<typeof updateBookingById>[1] = {};

    if (body.customer_name !== undefined) {
      const trimmed = String(body.customer_name).trim();
      if (trimmed.length < 2) {
        return NextResponse.json({ success: false, error: 'Customer name must be at least 2 characters.' }, { status: 400 });
      }
      updateInput.customer_name = trimmed;
    }

    if (body.customer_phone !== undefined) {
      const cleanPhone = String(body.customer_phone).replace(/\D/g, '');
      if (cleanPhone.length < 10) {
        return NextResponse.json({ success: false, error: 'Please enter a valid 10-digit mobile number.' }, { status: 400 });
      }
      updateInput.customer_phone = cleanPhone;
    }

    if (body.booking_date !== undefined) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(body.booking_date))) {
        return NextResponse.json({ success: false, error: 'Please enter a valid date (YYYY-MM-DD).' }, { status: 400 });
      }
      updateInput.booking_date = String(body.booking_date);
    }

    if (body.amount !== undefined) {
      const parsed = parseNonNegativeInt(body.amount);
      if (parsed === null) {
        return NextResponse.json({ success: false, error: 'Total amount must be a valid non-negative number.' }, { status: 400 });
      }
      updateInput.amount = parsed;
    }

    if (body.advance_amount !== undefined) {
      const parsed = parseNonNegativeInt(body.advance_amount);
      if (parsed === null) {
        return NextResponse.json({ success: false, error: 'Advance amount must be a valid non-negative number.' }, { status: 400 });
      }
      updateInput.advance_amount = parsed;
    }

    if (body.paid_amount !== undefined) {
      const parsed = parseNonNegativeInt(body.paid_amount);
      if (parsed === null) {
        return NextResponse.json({ success: false, error: 'Paid amount must be a valid non-negative number.' }, { status: 400 });
      }
      updateInput.paid_amount = parsed;
    }

    if (body.payment_status !== undefined) {
      if (!VALID_PAYMENT_STATUSES.includes(body.payment_status)) {
        return NextResponse.json({ success: false, error: 'Invalid payment status.' }, { status: 400 });
      }
      updateInput.payment_status = body.payment_status;
    }

    if (body.payment_method !== undefined) {
      if (!VALID_PAYMENT_METHODS.includes(body.payment_method)) {
        return NextResponse.json({ success: false, error: 'Invalid payment method.' }, { status: 400 });
      }
      updateInput.payment_method = body.payment_method;
    }

    if (body.booking_status !== undefined) {
      if (!VALID_BOOKING_STATUSES.includes(body.booking_status)) {
        return NextResponse.json({ success: false, error: 'Invalid booking status.' }, { status: 400 });
      }
      updateInput.booking_status = body.booking_status;
    }

    if (body.payment_reference !== undefined) {
      updateInput.payment_reference = String(body.payment_reference);
    }

    if (body.notes !== undefined) {
      updateInput.notes = String(body.notes);
    }

    const result = await updateBookingById(id, updateInput);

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
      message: `Booking ${result.booking.booking_id} updated successfully.`,
    });
  } catch (error) {
    console.error('Update booking error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update booking.' }, { status: 500 });
  }
}

export async function PUT(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  return PATCH(req, props);
}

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
