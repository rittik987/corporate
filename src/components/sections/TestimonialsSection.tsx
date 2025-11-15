'use client';

import React, { useRef } from 'react';
import TestimonialCard from '@/components/features/TestimonialCard';
import { Testimonial } from '@/types';

const TestimonialsSection: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);

  const testimonials: Testimonial[] = [
    {
      id: '1',
      name: 'Priya Sharma',
      role: 'CEO',
      company: 'TechSolutions Ltd.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChxhigdXMIlHqHxwsSUMjBvChnf2jxmyupOsvvnQLqkWcRVsGoCCqJlqDxVhiWsA20WaSazg8mZ95AHdkuVrSJFBMqUdZ0TArv07soKyekL9qkk8qppdctdt-TJ_xfELw5-yxsKpcXTdHKYKUailiIXidHIojpx3OvRDl9mgr4drBxK9rB2h0Nz4TMmNlSK9Y9PozP0UST9iYdJ7wT5Zpk_mlR_t_-HKu7ysN2kKVixV51atduJBt4R6yLwS_eWCr30uSHtBwZeJs',
      text: 'The team at Corporatesathi made our company registration process incredibly smooth. Highly professional and efficient!'
    },
    {
      id: '2',
      name: 'Rohan Gupta',
      role: 'Founder',
      company: 'Innovate Labs',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB7BHIL2cHulU87LArr9_c1zPwr5t6j9u7lr11IPT5wTn-wKLL1qcj-tdjpJVxr5pcX84K6v0dGPiJqWo7IavHyj6BVocc2WN5ljXHwLo-pFztFlA4atplVGV6vPB-qq5c3lS_DwyQUZXQxzW4bDiGRx9vRuo70qIG9sgoTmeIUDMC2U0hYfCwc9sjF3bT2nHDSrd1vg2SPpCP_bMSw_WlQzKfTOD-HibWObUe4-OOKATQQeKJzjnEQYvnrIq3d1k-7l-g97UvthxI',
      text: 'Their expertise in GST filing is unmatched. They saved us time and money, allowing us to focus on our core operations. A truly valuable partner for any growing business.',
      featured: true
    },
    {
      id: '3',
      name: 'Anjali Mehta',
      role: 'Director',
      company: 'Creative Weaves',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBm8_6bYGeMbBmwsHp-oEjyNRdmgKEdcSEQUGuzEde9Q2U-1DNKyR63e_M5mjUuGfk5nrvjSXph_qio7bw7dbat1KOmYdOR1Q6kklZC-MEeMUhodZpvbPZVbrrD_pX4Bwr0JMOZwYTkUgKxZe9Rm5LEXe1XSLZANb_xGA_Ok2jLkT1ANCE0VcbwuaziuA7RYR4FhS_UUuoMS88KRbWhqkJS5qFPTpfTISuexul7O-VT1FjtjIbnGt-tJDRuRGBsnFh7zCs1CYLymQE',
      text: "Navigating compliance used to be a headache. With Corporatesathi, it's a breeze. Their platform is user-friendly and their support is top-notch."
    },
    {
      id: '4',
      name: 'David Lee',
      role: 'CFO',
      company: 'Global Ventures',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD87Gx8lPPOEt7pe1Xl0wY5XErTkifd8w0UQ1_bwnsY50j2wO80TM84DzgWGxvptgGQwV4WI_mWcCkXdPos4om718dnGRsjkee8Xm8nePB1eOccNhc0pwhVYbp3HgctFophwGY65SE238dEMXAbfi7T5lQdcbI66-u8wOC2ZnLVTWs5fG-mcfQLsz6l792YMY0xSeESumqW8xCHe_sSRUh-tPW95k4WblrSZip09EICkM9dgxZvdk2uJlp1wUZDNuCXvD3elcI2awU',
      text: 'Corporatesathi helped us understand complex tax laws and ensure we were fully compliant, giving us immense peace of mind.'
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      carouselRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 lg:py-24 bg-[--color-background-light] relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern" />
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/4 left-0 w-64 h-64 bg-[--color-primary]/20 transform -translate-x-1/2 -rotate-45 opacity-10"
          style={{ clipPath: 'polygon(75% 0%, 100% 50%, 75% 100%, 0% 100%, 25% 50%, 0% 0%)' }}
        />
        <div
          className="absolute bottom-1/4 right-0 w-80 h-80 bg-[--color-secondary-accent]/20 transform translate-x-1/2 rotate-12 opacity-10"
          style={{ clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)' }}
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl lg:text-4xl font-heading font-bold text-[--color-dark-charcoal]">
            What Our Clients Say
          </h2>
          <p className="text-lg text-[--color-dark-charcoal]/80 mt-4">
            Real stories from businesses we've helped succeed.
          </p>
        </div>

        <div className="relative">

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="testimonial-carousel flex items-stretch gap-6 overflow-x-auto snap-x snap-mandatory pb-4
            scroll-smooth no-scrollbar"

          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="
                  flex-none
                  w-[85%]       /* mobile: 1 card */
                  sm:w-[45%]    /* tablet: 2 cards */
                  lg:w-[30%]    /* desktop: 3 cards */
                  xl:w-[28%]    /* large desktop */
                  p-2
                  snap-start
                "
              >
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="absolute inset-y-0 left-0 flex items-center -translate-x-4">
            <button
              className="bg-white/70 hover:bg-white p-2 rounded-full shadow-md text-[--color-dark-charcoal]"
              onClick={() => scroll('left')}
              aria-label="Previous testimonial"
            >
              <span className="material-symbols-outlined">arrow_back_ios</span>
            </button>
          </div>
          <div className="absolute inset-y-0 right-0 flex items-center translate-x-4">
            <button
              className="bg-white/70 hover:bg-white p-2 rounded-full shadow-md text-[--color-dark-charcoal]"
              onClick={() => scroll('right')}
              aria-label="Next testimonial"
            >
              <span className="material-symbols-outlined">arrow_forward_ios</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
