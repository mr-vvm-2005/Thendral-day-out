import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';
import { getSettingsRecord, updateSettingsRecord } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  const settings = await getSettingsRecord();
  return NextResponse.json({ success: true, settings });
}

export async function PUT(req: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ success: false, error: 'Unauthorized.' }, { status: 401 });
  }

  try {
    const newSettings = await req.json();
    const settings = await updateSettingsRecord(newSettings);

    return NextResponse.json({
      success: true,
      settings,
      message: 'Settings updated successfully.',
    });
  } catch (error) {
    console.error('Settings update error:', error);
    return NextResponse.json({ success: false, error: 'Failed to update settings.' }, { status: 500 });
  }
}
