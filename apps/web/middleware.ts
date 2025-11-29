import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

export function middleware(req: NextRequest) {
  const basePath = process.env.BASE_PATH ?? '';
  const backendBaseUrl = process.env.BACKEND_BASE_URL;

  const host = req.headers.get('x-forwarded-host');
  const nextUrl = req.nextUrl.clone();

  if (
    !nextUrl.pathname.endsWith('/') &&
    !nextUrl.pathname.match(/((?!\.well-known(?:\/.*)?)(?:[^/]+\/)*[^/]+\.\w+)/)
  ) {
    const url = nextUrl.pathname.slice(basePath.length) + '/' + nextUrl.search;
    console.log(
      'redirect :: ',
      NextResponse.redirect(new URL(url, nextUrl)).url
    );
    // return NextResponse.redirect(new URL(url, nextUrl));
  }

  if (basePath && nextUrl.pathname.startsWith(basePath)) {
    const reqPath = nextUrl.pathname.slice(basePath.length);
    const url = reqPath + nextUrl.search;
    return NextResponse.rewrite(new URL(url, req.url));
  } else if (nextUrl.pathname.startsWith('/api')) {
    const url = backendBaseUrl + nextUrl.pathname + nextUrl.search;
    return NextResponse.rewrite(new URL(url, req.url));
  }

  return NextResponse.next();
}
