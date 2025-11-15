import React from 'react';
import Image from 'next/image';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  return (
    <div className="flex flex-col bg-white rounded-xl overflow-hidden shadow-lg border border-gray-200 group hover:shadow-xl transition-shadow duration-300">
      <div className="h-48 overflow-hidden relative">
        <Image
          alt={service.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
          src={service.image}
          fill
        />
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-heading font-bold text-dark-charcoal mb-2">
          {service.title}
        </h3>
        <p className="text-dark-charcoal/70 text-sm mb-4 flex-grow">
          {service.description}
        </p>
        <a
          className="inline-flex items-center justify-center rounded-lg h-10 px-5 bg-primary text-white text-sm font-bold hover:bg-primary/90 transition-colors"
          href="#"
        >
          <span>Explore Service</span>
          <span className="material-symbols-outlined ml-2 text-base">
            arrow_forward
          </span>
        </a>
      </div>
    </div>
  );
};

export default ServiceCard;
