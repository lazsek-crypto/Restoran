import { NextRequest, NextResponse } from 'next/server';
import { clientKey, rateLimit } from '@/lib/rate-limit';
import { COOKIE, issue, pinMatches } from '@/lib/auth';
import { API_BASE, IS_DEMO } from '@/lib/config';

/** Staff sign-in for live mode. The demo has no server-side PIN: there is nothing real behind it. */
export async function POST(req: NextRequest) {
  if (IS_DEMO) return NextResponse.json({ ok: true });
  if (!rateLimit('atrium-login', clientKey(req), 5, 10 * 60 * 1000).ok) return NextResponse.json({ ok: false }, { status: 429 });

  const body: unknown = await req.json().catch(() => null);
  const pin = typeof body === 'object' && body !== null ? (body as Record<string, unknown>).pin : '';
  if (typeof pin !== 'string' || !pinMatches(pin)) return NextResponse.json({ ok: false }, { status: 401 });

  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE, issue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: API_BASE,
    maxAge: 30 * 24 * 60 * 60,
  });
  return response;
}
