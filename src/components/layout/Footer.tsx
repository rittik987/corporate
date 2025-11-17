'use client';

import React from 'react';
import Link from 'next/link';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-teal-primary text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 z-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      
      <div className="container mx-auto px-4 lg:px-8 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="mb-4">
              <Link href="/" className="flex items-center gap-3">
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
                <span className="text-white text-xl font-semibold" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  CorporateSaathi.com
                </span>
              </Link>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Your trusted partner for seamless business registrations, tax filings, and legal
              compliance in India.
            </p>
          </div>

          {/* Contact Information */}
          <div className="space-y-6 lg:col-span-2">
            <h3 className="text-white font-heading font-bold text-xl mb-4">
              Global Contact & Information Hub
            </h3>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="font-bold text-white text-lg">Contact Us</h4>
                
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-white text-2xl">
                    location_on
                  </span>
                  <p className="text-white/80 text-sm">
                    123, Compliance Tower, Business Park Road, Bangalore, Karnataka 560001, India
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-white text-2xl">
                    phone
                  </span>
                  <a
                    href="tel:+911234567890"
                    className="text-white/80 text-sm hover:text-[--color-primary] transition-colors"
                  >
                    +91 1234 567 890
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-white text-2xl">
                    mail
                  </span>
                  <a
                    href="mailto:info@corporatesathi.com"
                    className="text-white/80 text-sm hover:text-[--color-primary] transition-colors"
                  >
                    info@corporatesathi.com
                  </a>
                </div>

                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-white text-2xl">
                    schedule
                  </span>
                  <div>
                    <p className="text-white/80 text-sm">Mon-Fri: 9 AM - 6 PM IST</p>
                    <p className="text-white/80 text-sm">Sat: 10 AM - 2 PM IST</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                <h4 className="font-bold text-white text-lg col-span-2">Sitemap</h4>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="#services" className="hover:text-white transition-colors">
                      Services
                    </Link>
                  </li>
                  <li>
                    <Link href="#pricing" className="hover:text-white transition-colors">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="#about" className="hover:text-white transition-colors">
                      About Us
                    </Link>
                  </li>
                </ul>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>
                    <Link href="#blog" className="hover:text-white transition-colors">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="#faq" className="hover:text-white transition-colors">
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link href="#contact" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="#careers" className="hover:text-white transition-colors">
                      Careers
                    </Link>
                  </li>
                </ul>
                <ul className="space-y-2 text-sm text-white/80">
                  <li>
                    <Link href="#privacy" className="hover:text-white transition-colors">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="#terms" className="hover:text-white transition-colors">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h3 className="text-white font-heading font-bold text-xl mb-4">Stay Connected</h3>
            <p className="text-white/80 text-sm mb-4">
              Get the latest updates on compliance and regulations.
            </p>
            <div className="flex">
              <input
                className="flex-1 bg-white/10 border border-white/20 rounded-l-lg px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[--color-primary]"
                placeholder="Your email"
                type="email"
              />
              <button 
                className="p-3 rounded-r-lg transition-colors text-teal-primary bg-white hover:bg-white/90"
              >
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <div className="flex justify-center items-center gap-6 mb-8">
            <a
              href="#"
              aria-label="Follow us on Facebook"
              className="text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19.63,5.63H4.37A2.37,2.37,0,0,0,2,8V16a2.37,2.37,0,0,0,2.37,2.37H19.63A2.37,2.37,0,0,0,22,16V8A2.37,2.37,0,0,0,19.63,5.63ZM18,9h-2.5a.5.5,0,0,0-.5.5V11h3l-.5,3h-2.5v7H12V14h-2V11h2V9a4,4,0,0,1,4-4h2Z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Follow us on Twitter"
              className="text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46,6a7.5,7.5,0,0,1-2.16.59,4.24,4.24,0,0,0,1.88-2.07A8,8,0,0,1,19.2,5.77,4,4,0,0,0,12.35,10.6,11.3,11.3,0,0,1,3.48,6.23a4,4,0,0,0-.54,2.05,4,4,0,0,0,1.75,3.31,3.93,3.93,0,0,1-1.82-.5,4,4,0,0,0,3.23,3.94,4,4,0,0,1-1.78.07A4,4,0,0,0,9.75,17a8,8,0,0,1-5,.91A11.41,11.41,0,0,0,9.6,19.4a11.36,11.36,0,0,0,11.8-12A7.83,7.83,0,0,0,22.46,6Z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Follow us on LinkedIn"
              className="text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447,20.452h-3.554v-5.564c0-1.303-.024-2.986-1.822-2.986c-1.823,0-2.109,1.423-2.109,2.882v5.668h-3.554V9h3.414v1.561h.049c.477-.905,1.637-1.859,3.37-1.859c3.601,0,4.267,2.37,4.267,5.424V20.452zM5.337,7.433a2.062,2.062,0,0,1-2.063-2.062c0-1.139.923-2.062,2.063-2.062s2.063.923,2.063,2.062C7.4,6.51,6.477,7.433,5.337,7.433zM3.585,9h3.553v11.452H3.585V9zM22.227,0H1.771C.792,0,0,.774,0,1.729v20.542C0,23.227.792,24,1.771,24h20.456C23.208,24,24,23.227,24,22.271V1.729C24,.774,23.208,0,22.227,0z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Follow us on Instagram"
              className="text-white/70 hover:text-white transition-colors"
            >
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-3.235 0-3.665.014-4.94.072-1.285.059-2.188.248-2.97.545C3.253 1.01 2.585 1.488 1.918 2.155.228 3.845 0 5.093 0 7.26c0 1.275.014 1.705.072 2.98.059 1.285.248 2.188.545 2.97.397.782.875 1.45 1.542 2.117.667.667 1.334 1.145 2.117 1.542.782.297 1.685.486 2.97.545 1.275.059 1.705.072 2.98.072 3.235 0 3.665-.014 4.94-.072 1.285-.059 2.188-.248 2.97-.545.782-.397 1.45-.875 2.117-1.542.667-.667 1.145-1.334 1.542-2.117.297-.782.486-1.685.545-2.97.059-1.275.072-1.705.072-2.98 0-3.235-.014-3.665-.072-4.94-.059-1.285-.248-2.188-.545-2.97-.397-.782-.875-1.45-1.542-2.117-.667-.667-1.334-1.145-2.117-1.542-.782-.297-1.685-.486-2.97-.545C15.665.014 15.235 0 12 0zm0 4.394c2.617 0 2.923.01 3.96.057.994.047 1.503.208 1.83.336.326.128.599.302.87.573.271.27.445.543.573.87.128.327.289.836.336 1.83.047 1.037.057 1.343.057 3.96s-.01 2.923-.057 3.96c-.047.994-.208 1.503-.336 1.83-.128.326-.302.599-.573.87-.27.271-.543.445-.87.573-.327.128-.836.289-1.83.336-1.037.047-1.343.057-3.96.057s-2.923-.01-3.96-.057c-.994-.047-1.503-.208-1.83-.336-.326-.128-.599-.302-.87-.573-.27-.271-.445-.543-.573-.87-.128-.327-.289-.836-.336-1.83-.047-1.037-.057-1.343-.057-3.96s.01-2.923.057-3.96c.047-.994.208-1.503.336-1.83.128-.326.302-.599.573-.87.271-.27.543-.445.87-.573.327-.128.836-.289 1.83-.336 1.037-.047 1.343-.057 3.96-.057zM12 7.746c-2.341 0-4.254 1.913-4.254 4.254s1.913 4.254 4.254 4.254 4.254-1.913 4.254-4.254-1.913-4.254-4.254-4.254zM12 14.594c-1.442 0-2.607-1.165-2.607-2.607s1.165-2.607 2.607-2.607 2.607 1.165 2.607 2.607-1.165 2.607-2.607 2.607zm5.725-8.527c-.496 0-.897-.402-.897-.897s.402-.897.897-.897.897.402.897.897-.401.897-.897.897z" />
              </svg>
            </a>
          </div>
          <p className="text-white/50 text-sm">© {currentYear} Corporatesathi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;