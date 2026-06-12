import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  const token = request.cookies.get('slns_admin_token')?.value;
  const { pathname } = request.nextUrl;

  // Protect admin dashboard routes — redirect to login if no token
  if (pathname.startsWith('/admin/dashboard')) {
    if (!token) {
      const loginUrl = new URL('/admin/login', request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Prevent a logged-in admin from visiting the login or root admin page
  if (pathname === '/admin/login' || pathname === '/admin') {
    if (token) {
      const dashboardUrl = new URL('/admin/dashboard', request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/login', '/admin/dashboard/:path*'],
};
