import { NextResponse, type NextRequest } from 'next/server';
import { GATE_COOKIE, GATE_DAYS, gatePasswordMatches, issueGate } from '@/lib/gate';
import { clientKey, rateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  if (!process.env.SITE_PASSWORD?.trim()) return NextResponse.json({ ok: false }, { status: 503 });
  if (!rateLimit('atrium-ulaz', clientKey(req), 10, 10 * 60 * 1000).ok) return NextResponse.json({ ok: false }, { status: 429 });

  const body: unknown = await req.json().catch(() => null);
  const given = typeof body === 'object' && body !== null ? (body as Record<string, unknown>).password : '';
  if (typeof given !== 'string' || !(await gatePasswordMatches(given))) return NextResponse.json({ ok: false }, { status: 401 });

  const response = NextResponse.json({ ok: true });
  response.cookies.set(GATE_COOKIE, await issueGate(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: GATE_DAYS * 24 * 60 * 60,
  });
  return response;
}
