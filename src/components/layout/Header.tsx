'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import { useAuth } from '@/lib/contexts/AuthContext';

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuth();

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/about', label: 'About Us' },
    { href: '/blog', label: 'Blog' },
    { href: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-lg border-b border-gray-200/80">
      <nav className="container mx-auto px-4 lg:px-8 py-3 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <img 
            src="/icons/logo.png" 
            alt="Corporatesathi Logo" 
            className="h-12 w-auto"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive(link.href)
                  ? 'text-primary underline underline-offset-4 font-semibold'
                  : 'text-dark-charcoal hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-2">
          {isAuthenticated ? (
            <Button 
              variant="outline" 
              size="md" 
              onClick={() => router.push('/dashboard')}
            >
              Dashboard
            </Button>
          ) : (
            <Button 
              variant="outline" 
              size="md" 
              onClick={() => router.push('/dashboard/login')}
            >
              Login
            </Button>
          )}
          <Button variant="primary" size="md" onClick={() => router.push('/services')}>
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <span className="material-symbols-outlined text-[--color-dark-charcoal]">
            menu
          </span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-200 bg-white">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-4">

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium py-2 ${
                  isActive(link.href)
                    ? 'text-primary underline underline-offset-4 font-semibold'
                    : 'text-dark-charcoal hover:text-primary'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <div className="flex flex-col gap-2 pt-2 border-t border-gray-200">
              {isAuthenticated ? (
                <Button 
                  variant="outline" 
                  size="md" 
                  fullWidth 
                  onClick={() => {
                    router.push('/dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Dashboard
                </Button>
              ) : (
                <Button 
                  variant="outline" 
                  size="md" 
                  fullWidth 
                  onClick={() => {
                    router.push('/dashboard/login');
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Login
                </Button>
              )}
              <Button variant="primary" size="md" fullWidth onClick={() => { router.push('/services'); setIsMobileMenuOpen(false); }}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
