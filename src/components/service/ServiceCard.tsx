// src/components/service/ServiceCard.tsx

import Link from "next/link";
import { Service } from "@/types/services";
import { Button } from "./ui/Button";

interface ServiceCardProps {
  service: Service;
}

export const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <div className="group dot-pattern flex transform flex-col justify-between overflow-hidden rounded-xl border border-gray-200 bg-background-light shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg h-full">
      <Link href={`/services/${service.slug}`} className="flex flex-col grow">
        <div className="p-4 flex flex-col grow">
          {service.icon && (
            <div className="mb-3 text-2xl">
              {service.icon}
            </div>
          )}
          <h4 className="mb-1 text-sm font-semibold text-dark-charcoal">
            {service.name}
          </h4>
          <p className="mb-2 text-xs text-gray-600 grow">{service.shortDescription}</p>
          <div className="text-right mt-2">
            <h5 className="text-base font-bold text-dark-charcoal">
              ₹{service.price.total.toLocaleString("en-IN")}
            </h5>
            {service.price.govtFee && (
              <p className="text-[10px] text-gray-500">(plus govt. fees ₹{service.price.govtFee})</p>
            )}
          </div>
        </div>
      </Link>
      <Link href={`/services/${service.slug}`}>
        <Button>View Details</Button>
      </Link>
    </div>
  );
};