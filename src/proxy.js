import { NextResponse } from 'next/server';

// Share links: aditsaxena.in/<word>, where <word> is one of the comma-separated
// SHARE_LINKS env var (e.g. SHARE_LINKS=hello,acme). Opening one sets a cookie
// for the rest of the browser session, and while it's there the home page
// doesn't ask for the NDA password (see handleProjectClick in src/app/page.js).
// Take a word out of the env var to retire that link. Don't use a page's name
// (kredx, stage, ...) as a word: the share link would take over that page.
export function proxy(request) {
  const word = request.nextUrl.pathname.slice(1).toLowerCase();
  const words = (process.env.SHARE_LINKS || '')
    .split(',')
    .map((w) => w.trim().toLowerCase())
    .filter(Boolean);
  if (!words.includes(word)) return NextResponse.next();

  // Land on the plain home page, so the address a visitor copies onward
  // still asks for the password.
  const home = request.nextUrl.clone();
  home.pathname = '/';
  const response = NextResponse.redirect(home);
  // No maxAge: a session cookie, gone when the browser closes.
  response.cookies.set('portfolio_share', '1', { path: '/', sameSite: 'lax' });
  return response;
}

// Single-segment paths with no dot in them, so files like /favicon.ico and the
// home page itself never reach the proxy.
export const config = {
  matcher: ['/((?!_next|api)[^/.]+)'],
};
