import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['en', 'es'] as const;
type Locale = typeof locales[number];

const spanishCountries = [
  'ES', 'MX', 'AR', 'CL', 'CO', 'PE', 'VE', 'EC', 'GT', 'CU',
  'BO', 'DO', 'HN', 'PY', 'SV', 'NI', 'CR', 'PA', 'UY', 'PR', 'GQ',
];

const ignoredPaths = [
  '/api',
  '/_next',
  '/favicon.ico',
  '/images',
  '/icons',
];

function getLocaleFromCountry(country?: string): Locale {
  if (!country) return 'en';
  return spanishCountries.includes(country.toUpperCase()) ? 'es' : 'en';
}

function shouldIgnorePath(pathname: string): boolean {
  return ignoredPaths.some(path => pathname.startsWith(path));
}

function getLocaleFromPathname(pathname: string): Locale | null {
  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0];
  
  if (locales.includes(firstSegment as Locale)) {
    return firstSegment as Locale;
  }
  
  return null;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (shouldIgnorePath(pathname)) {
    return NextResponse.next();
  }

  const localeInPath = getLocaleFromPathname(pathname);
  
  const response = localeInPath 
    ? NextResponse.next()
    : (() => {
        const country = (request as any).geo?.country;
        const detectedLocale = getLocaleFromCountry(country);
        const newUrl = new URL(`/${detectedLocale}${pathname}`, request.url);
        return NextResponse.redirect(newUrl);
      })();

  response.headers.set("x-pathname", pathname);
  return response;
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|robots.txt|.*\\..*).*)',
  ],
};
