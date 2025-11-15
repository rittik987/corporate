// app/(dashboard)/dashboard/layout.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  
  // Don't show header/nav on login page
  const isLoginPage = pathname === '/dashboard/login';

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { href: '/dashboard/applications', label: 'My Applications', icon: 'description' },
    { href: '/dashboard/profile', label: 'Profile', icon: 'person' },
  ];

  const handleLogout = () => {
    logout();
    // Redirect to main site
    const mainDomain = window.location.hostname.includes('localhost')
      ? 'http://localhost:3000'
      : 'https://corporatesaathi.com';
    window.location.href = mainDomain;
  };
  
  // If login page, just render children without header
  if (isLoginPage) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="text-teal-primary size-7">
                <svg fill="none" viewBox="0 0 48 48">
                  <path
                    d="M4 42.4379C4 42.4379 14.0962 36.0744 24 41.1692C35.0664 46.8624 44 42.2078 44 42.2078L44 7.01134C44 7.01134 35.068 11.6577 24.0031 5.96913C14.0971 0.876274 4 7.27094 4 42.4379Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <div>
                <h2 className="text-dark-charcoal text-xl font-heading font-bold">
                  Corporate Sathi
                </h2>
                <p className="text-xs text-dark-charcoal/70">
                  Welcome, {user?.name || 'Customer'}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-teal-primary'
                      : 'text-dark-charcoal/70 hover:text-teal-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              ))}
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700 transition-colors"
              >
                <span className="material-symbols-outlined text-base">
                  logout
                </span>
                Logout
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
