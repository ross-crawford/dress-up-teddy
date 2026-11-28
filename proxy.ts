import { NextRequest, NextResponse } from 'next/server';
import { COOKIE, token } from './lib/auth';

// Everything (pages and the static teddy files in public/) needs the unlock cookie.
export async function proxy(req: NextRequest) {
  if (req.cookies.get(COOKIE)?.value === (await token())) return NextResponse.next();
  return NextResponse.redirect(new URL('/unlock', req.url));
}

// shortcut: _next/static chunks stay public so /unlock can load; they hold game code but no passcode.
export const config = { matcher: ['/((?!unlock|_next/static|_next/image|favicon.ico).*)'] };
