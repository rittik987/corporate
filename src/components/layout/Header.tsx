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
    // { href: '/about', label: 'About Us' },
    // { href: '/blog', label: 'Blog' },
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
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="size-12">
            <svg
              width="48"
              height="48"
              viewBox="0 0 500 500"
              xmlns="http://www.w3.org/2000/svg"
              aria-labelledby="logoTitle"
              role="img"
            >
              <title id="logoTitle">CorporateSaathi Logo</title>
              <g id="logo-group">
                <circle cx="190" cy="140" r="55" fill="#959698" />
                <circle cx="310" cy="140" r="55" fill="#1B2A41" />
                <path
                  d="M 165 210 C 140 230, 170 350, 250 400 C 280 360, 320 300, 320 250 C 300 270, 250 330, 220 330 C 190 330, 200 270, 230 240 L 165 210 Z"
                  fill="#959698"
                />
                <path
                  d="M 145 210 C 110 260, 110 380, 185 450 C 165 400, 155 320, 175 260 L 145 210 Z"
                  fill="#1B2A41"
                />
                <path
                  d="M 355 210 C 390 260, 390 380, 315 450 C 335 400, 345 320, 325 260 L 355 210 Z"
                  fill="#444244"
                />
                <path
                  d="M 335 210 C 300 170, 210 210, 180 300 C 200 330, 230 380, 250 400 C 220 350, 250 280, 300 260 C 320 250, 330 230, 335 210 Z"
                  fill="#1B2A41"
                />
              </g>
            </svg>
          </div>
          <span className="text-dark-charcoal text-xl font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>
            CorporateSaathi.com
          </span>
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
              onClick={() => window.open('/dashboard/login', '_blank')}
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
                    window.open('/dashboard/login', '_blank');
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
