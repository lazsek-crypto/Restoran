import { NextResponse, type NextRequest } from 'next/server';
import { GATE_COOKIE, gateOpen, gateValid } from '@/lib/gate';

/** Nobody sees the site, its files or its data before the password. */
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (gateOpen() || pathname === '/api/ulaz' || (await gateValid(req.cookies.get(GATE_COOKIE)?.value))) return NextResponse.next();

  const locked = { status: 401, headers: { 'Cache-Control': 'no-store' } };
  if (pathname.startsWith('/api/')) return NextResponse.json({ ok: false }, locked);
  // The address stays, so the visitor lands where they were going.
  return NextResponse.rewrite(new URL('/ulaz', req.url), locked);
}

// The sign-in page itself needs these: its scripts, styles and fonts, and the tab icon.
export const config = { matcher: ['/((?!_next/static/|icon\\.svg$).*)'] };
