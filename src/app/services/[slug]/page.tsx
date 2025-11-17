// app/services/[slug]/page.tsx

import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/service/Breadcrumbs';
import { ServiceHeader } from '@/components/service/ServiceHeader';
import { ServiceStats } from '@/components/service/ServiceStats';
import { ServiceContent } from '@/components/service/ServiceContent';
import { BuyBox } from '@/components/service/BuyBox';
import { MobileBuyBar } from '@/components/service/MobileBuyBar';
import { getServiceBySlug } from '@/lib/api/services';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Function to get the service data from API
async function getService(slug: string) {
  try {
    const response = await getServiceBySlug(slug);
    if (!response || !response.data) {
      notFound();
    }
    
    // Data is already transformed by the API helper
    return response.data;
  } catch (error) {
    console.error('Error fetching service:', error);
    notFound();
  }
}

// Disable static generation for now - fetch data at request time
export const dynamic = 'force-dynamic';

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = await getService(slug);

  return (
    <>
      <main className="container mx-auto px-4 py-8 lg:px-6">
        <Breadcrumbs serviceName={service.name} />
        <div className="grid grid-cols-1 lg:grid-cols-10 lg:gap-12">
          {/* Left Column: Service Details */}
          <div className="lg:col-span-6">
            <ServiceHeader
              name={service.name}
              description={service.fullDescription}
            />
            
            {/* Price & Note for Mobile */}
            <div className="mb-6 rounded-lg bg-background-light p-4 lg:hidden">
              <p className="text-3xl font-bold text-dark-charcoal">
                ₹{service.price.total.toLocaleString('en-IN')}
              </p>
              <p className="mt-1 text-sm text-dark-charcoal/70">
                All inclusive, plus government fees
              </p>
            </div>

            <ServiceStats 
              deliveryTime={service.deliveryTime}
              clientsServed={service.clientsServed}
              successRate={service.successRate}
            />
            
            {/* Tabs & Content */}
            <ServiceContent service={service} />
          </div>

          {/* Right Column: Sticky Buy Box (Desktop) */}
          <div className="hidden lg:block lg:col-span-4">
            <BuyBox price={service.price} whatsIncluded={service.whatsIncluded} />
          </div>
        </div>
      </main>

      {/* Sticky Bottom Bar for Mobile */}
      <MobileBuyBar price={service.price} />
    </>
  );
}