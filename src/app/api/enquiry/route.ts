import { NextResponse } from 'next/server';
import { createBookingRecord, getSettingsRecord } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, phone, date, message, honeypot } = body;

    // Honeypot anti-spam check
    if (honeypot) {
      return NextResponse.json({ success: false, error: 'Spam detected.' }, { status: 400 });
    }

    // Input validation
    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json({ success: false, error: 'Please enter your full name.' }, { status: 400 });
    }

    const cleanPhone = String(phone || '').replace(/\D/g, '');
    if (cleanPhone.length < 10 || cleanPhone.length > 13) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid 10-digit mobile number.' },
        { status: 400 }
      );
    }

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ success: false, error: 'Please select a valid date.' }, { status: 400 });
    }

    // Date must be today or future
    const selectedDate = new Date(`${date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return NextResponse.json({ success: false, error: 'Selected date cannot be in the past.' }, { status: 400 });
    }

    const settings = await getSettingsRecord();
    const result = await createBookingRecord({
      customer_name: name.trim(),
      customer_phone: cleanPhone,
      booking_date: date,
      booking_type: 'Private Full-Day Booking',
      amount: settings.price || 3000,
      payment_status: 'PENDING',
      payment_method: 'UPI',
      booking_status: 'PENDING',
      notes: message ? String(message).trim().slice(0, 500) : '',
    });

    if (result.status === 'conflict') {
      return NextResponse.json(
        {
          success: false,
          error: 'This date is unavailable. Please select another date.',
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      bookingId: result.booking.booking_id,
      date: result.booking.booking_date,
      amount: result.booking.amount,
      message: 'Your booking enquiry has been received. Please contact us via Call or WhatsApp to complete your UPI payment and receive your digital ticket.',
    });
  } catch (error) {
    console.error('Booking enquiry error:', error);
    return NextResponse.json(
      { success: false, error: 'An unexpected error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
