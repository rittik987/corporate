// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  const hostname = request.headers.get('host') || '';
  const pathname = url.pathname;
  
  // For localhost development: use /dashboard routes directly instead of subdomain
  // For production: use customer subdomain
  const isLocalhost = hostname.includes('localhost');
  
  // If on localhost and accessing /dashboard routes, allow them (no subdomain routing)
  if (isLocalhost && pathname.startsWith('/dashboard')) {
    // Allow access to dashboard login page without authentication
    if (pathname === '/dashboard/login') {
      return NextResponse.next();
    }
    
    // Check authentication for other dashboard routes
    const token = request.cookies.get('accessToken')?.value;
    const isAuthenticated = !!token;
    
    // If not authenticated, redirect to dashboard login page
    if (!isAuthenticated) {
      const returnUrl = encodeURIComponent(pathname);
      return NextResponse.redirect(new URL(`/dashboard/login?returnUrl=${returnUrl}`, request.url));
    }
    
    return NextResponse.next();
  }
  
  // Production subdomain handling
  if (!isLocalhost) {
    const subdomain = hostname.split('.')[0];
    const token = request.cookies.get('accessToken')?.value;
    const isAuthenticated = !!token;
    
    // Handle customer subdomain
    if (subdomain === 'customer' || hostname.startsWith('customer.')) {
      // If not authenticated and not on login page
      if (!isAuthenticated && pathname !== '/login' && !pathname.startsWith('/api')) {
        const mainDomain = `https://corporatesaathi.com`;
        const returnUrl = encodeURIComponent(pathname);
        return NextResponse.redirect(
          `${mainDomain}/login?returnUrl=${returnUrl}&redirect=customer`
        );
      }
      
      // Rewrite to dashboard routes
      if (!pathname.startsWith('/dashboard')) {
        url.pathname = `/dashboard${pathname}`;
        return NextResponse.rewrite(url);
      }
      return NextResponse.next();
    }
    
    // If on main domain and trying to access dashboard, redirect to customer subdomain
    if (pathname.startsWith('/dashboard')) {
      const customerUrl = new URL(url);
      customerUrl.host = `customer.${hostname}`;
      customerUrl.pathname = pathname.replace('/dashboard', '');
      return NextResponse.redirect(customerUrl);
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$|api).*)',
  ],
};
