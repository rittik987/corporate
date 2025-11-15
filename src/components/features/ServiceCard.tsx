import React from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 group hover:shadow-xl transition-shadow duration-300">
      {/* Image */}
      <div className="h-32 overflow-hidden relative">
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-heading font-bold text-[--color-dark-charcoal] mb-1">
          {service.title}
        </h3>
        <p className="text-[--color-dark-charcoal]/70 text-xs mb-3 flex-grow">
          {service.description}
        </p>
        <Button
          size="sm"
          variant="primary"
          icon={<span className="material-symbols-outlined text-base">arrow_forward</span>}
          iconPosition="right"
          fullWidth
        >
          Learn More
        </Button>
      </div>
    </div>
  );
};

export default ServiceCard;