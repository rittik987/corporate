// src/components/service/Breadcrumbs.tsx
import Link from 'next/link';

interface Props {
  serviceName: string;
}

export const Breadcrumbs = ({ serviceName }: Props) => {
  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <Link
          className="text-dark-charcoal/70 hover:underline"
          href="/"
        >
          Home
        </Link>
        <span className="text-dark-charcoal/50">/</span>
        <Link
          className="text-dark-charcoal/70 hover:underline"
          href="/services"
        >
          Services
        </Link>
        <span className="text-dark-charcoal/50">/</span>
        <span className="font-medium text-dark-charcoal">
          {serviceName}
        </span>
      </div>
    </div>
  );
};