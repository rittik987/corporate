// src/components/service/MobileBuyBar.tsx
'use client';

import { ServicePrice } from '@/types/services';
import { useRouter, useParams, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';

interface Props {
  price: ServicePrice;
}

export const MobileBuyBar = ({ price }: Props) => {
  const router = useRouter();
  const params = useParams();
  const pathname = usePathname();
  const slug = params.slug as string;
  const { isAuthenticated } = useAuth();

  const handleApplyNow = () => {
    if (isAuthenticated) {
      // User is logged in, proceed to application
      router.push(`/services/apply/step1-details?service=${slug}`);
    } else {
      // User not logged in, save return URL and redirect to login
      const returnUrl = `/services/apply/step1-details?service=${slug}`;
      localStorage.setItem('returnUrl', returnUrl);
      router.push('/dashboard/login');
    }
  };

  const handleContactNow = () => {
    router.push('/contact');
  };

  return (
    <>
      {/* Spacer to prevent content from being hidden behind the bar */}
      <div className="h-24 lg:hidden"></div>
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-background-light border-t border-gray-200 shadow-lg lg:hidden">
        <div className="flex items-center justify-between p-3">
          <div>
            <p className="text-xl font-bold text-dark-charcoal">
              ₹{price.total.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-gray-500">All inclusive</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleContactNow}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg border-2 border-primary px-4 text-sm font-bold text-primary hover:bg-primary/5 transition-colors"
            >
              Contact Now
            </button>
            <button 
              onClick={handleApplyNow}
              className="flex h-10 cursor-pointer items-center justify-center rounded-lg bg-primary px-6 text-sm font-bold text-white hover:bg-primary/90 transition-colors"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};