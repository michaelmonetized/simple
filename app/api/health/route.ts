import { NextResponse } from 'next/server';

const REQUIRED_ENV = [
  'NEXT_PUBLIC_FIREBASE_API_KEY',
  'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  'NEXT_PUBLIC_FIREBASE_APP_ID',
] as const;

const OPTIONAL_ENV = ['NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID'] as const;

export const dynamic = 'force-dynamic';

export function GET() {
  const missing = REQUIRED_ENV.filter((key) => !process.env[key]);
  const optionalMissing = OPTIONAL_ENV.filter((key) => !process.env[key]);

  return NextResponse.json(
    {
      ok: true,
      env: {
        missing,
        optionalMissing,
      },
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
