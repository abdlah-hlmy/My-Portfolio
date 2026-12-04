import { NextRequest, NextResponse } from 'next/server';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const redirects: Record<string, string> = {
    '/': '/ar',
    '/work': '/ar/work',
    '/services': '/ar/services',
    '/contact': '/ar/contact',
  };

  if (redirects[pathname]) {
    const url = request.nextUrl.clone();
    url.pathname = redirects[pathname];
    return NextResponse.redirect(url, 307);
  }

  if (pathname.startsWith('/work/')) {
    const slug = pathname.slice('/work/'.length);
    if (slug) {
      const url = request.nextUrl.clone();
      url.pathname = `/ar/work/${slug}`;
      return NextResponse.redirect(url, 307);
    }
  }

  return handleLocale(request);
}

export const config = {
  matcher: '/((?!api|_next|_vercel|admin|.*\\..*).*)',
};
