import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/ui/Button';

const CTASection: React.FC = () => {
  return (
    <section className="relative py-20 lg:py-24 bg-background-light overflow-hidden">
      {/* Background Patterns */}
      <div
        className="absolute inset-0 z-0 bg-background-light"
        style={{
          backgroundImage: 'radial-gradient(rgba(0, 77, 64, 0.08) 1px, transparent 1px)',
          backgroundSize: '1.5rem 1.5rem'
        }}
      />
      <div className="absolute inset-y-0 right-0 w-1/2 md:w-2/3 lg:w-1/2 h-full bg-secondary-accent/10 rounded-l-full blur-3xl opacity-50 z-0 scale-150 transform translate-x-1/4 translate-y-1/4" />
      <div className="absolute inset-y-0 right-0 w-1/2 md:w-2/3 lg:w-1/2 h-full bg-secondary-accent/10 rounded-l-full blur-3xl opacity-50 z-0 scale-125 transform translate-x-1/2" />

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative w-full max-w-sm sm:max-w-md h-[400px] lg:h-[500px]">
              <div className="absolute inset-0 clip-organic-shape overflow-hidden shadow-2xl">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAaVEBzZ4LY7q7o-mzMIh6Fghf_T0rGchZ8Layp8-tXr2o-b4vzj75nTtFt_yvUgPiv47d8hJyI3UugpZjIL-f1k0pCTh9ooPL5sw7Yy-ahYD5LqC_EdGz6vA6GK4TwfAQHRkcaPnT-r8rsplYMVKvVu9dD00fzWVH0jrCQKsHCb1uEX96vG3i0-NKuLgjU4qlwfKzS6tzW4SNtzkX1izSK1jTY2EE6H4hGdmdKhf4cPeWe0FMWSOmk8KXKk_kVDnlct5UOyQwADU"
                  alt="Professional Corporatesathi Expert Consultant"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6 text-center lg:text-left order-1 lg:order-2 bg-white/80 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-dark-charcoal">
              Not Sure Where to Start?
            </h2>
            <p className="text-lg text-dark-charcoal/80">
              Your business is unique. Get a free, 15-minute consultation with one of our compliance
              experts to identify the exact services you need. No pressure, just clear answers.
            </p>
            <div className="flex flex-col items-center lg:items-start gap-4 mt-4">
              <Button
                variant="secondary"
                size="lg"
                icon={<span className="material-symbols-outlined">calendar_month</span>}
                iconPosition="left"
                className="w-full sm:w-auto"
              >
                Book Your Free Consultation
              </Button>
              <Link
                href="#"
                className="text-primary hover:underline text-sm font-medium"
              >
                Or, explore all 100+ services →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;