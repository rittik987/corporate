import React from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <div
      className={`bg-white p-6 rounded-lg space-y-4 hover:shadow-xl transition-shadow duration-300 h-full ${
        testimonial.featured
          ? 'border-2 border-[--color-primary] shadow-lg'
          : 'border border-gray-200 shadow-sm'
      }`}
    >
      <p className="text-[--color-dark-charcoal]/90">{testimonial.text}</p>
      <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
        <div className="relative w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="font-bold text-[--color-dark-charcoal]">{testimonial.name}</p>
          <p className="text-sm text-[--color-dark-charcoal]/70">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;