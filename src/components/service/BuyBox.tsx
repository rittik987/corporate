// src/components/service/BuyBox.tsx
'use client';

import { ServicePrice } from '@/types/services';
import { useRouter, useParams, usePathname } from 'next/navigation';
import { useAuth } from '@/lib/contexts/AuthContext';

interface Props {
  price: ServicePrice;
  whatsIncluded?: string[];
}

export const BuyBox = ({ price, whatsIncluded }: Props) => {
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

  const handleBookConsultation = () => {
    router.push('/contact');
  };

  return (
    <div className="sticky top-28">
      <div className="rounded-xl border border-gray-200 bg-background-light p-6">
        <p className="text-4xl font-bold text-dark-charcoal">
          ₹{price.total.toLocaleString('en-IN')}
        </p>
        <p className="mt-1 text-sm text-dark-charcoal/70">
          {price.govtFee ? (
            <>Service Fee: ₹{price.serviceFee.toLocaleString('en-IN')} + Govt Fee: ₹{price.govtFee.toLocaleString('en-IN')}</>
          ) : (
            <>All inclusive pricing</>
          )}
        </p>
        <div className="mt-6 space-y-3">
          <button 
            onClick={handleApplyNow}
            className="flex h-12 w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-4 text-base font-bold text-white transition-opacity hover:bg-primary/90"
          >
            <span className="material-symbols-outlined mr-2">description</span>
            <span className="truncate">Apply Now</span>
          </button>
          <button 
            onClick={handleBookConsultation}
            className="flex h-12 w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-primary bg-primary/10 px-4 text-base font-bold text-primary transition-colors hover:bg-primary/20"
          >
            <span className="material-symbols-outlined mr-2">call</span>
            <span className="truncate">Book Free Consultation</span>
          </button>
        </div>
        <div className="mt-6 border-t border-gray-200 pt-6">
          <h4 className="font-semibold text-dark-charcoal">What's Included?</h4>
          <ul className="mt-3 space-y-2">
            {whatsIncluded && whatsIncluded.length > 0 ? (
              whatsIncluded.map((item, index) => (
                <li key={index} className="flex items-start">
                  <span className="material-symbols-outlined mr-2 mt-0.5 text-base text-primary">
                    check_circle
                  </span>
                  <span className="text-dark-charcoal/90">{item}</span>
                </li>
              ))
            ) : (
              <>
                <li className="flex items-start">
                  <span className="material-symbols-outlined mr-2 mt-0.5 text-base text-primary">
                    check_circle
                  </span>
                  <span className="text-dark-charcoal/90">Expert Consultation</span>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined mr-2 mt-0.5 text-base text-primary">
                    check_circle
                  </span>
                  <span className="text-dark-charcoal/90">Document Filing</span>
                </li>
                <li className="flex items-start">
                  <span className="material-symbols-outlined mr-2 mt-0.5 text-base text-primary">
                    check_circle
                  </span>
                  <span className="text-dark-charcoal/90">Certificate Delivery</span>
                </li>
              </>
            )}
          </ul>
        </div>
        <div className="mt-6 flex justify-around text-dark-charcoal/70">
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-base">
              verified_user
            </span>
            <span>Secure Payment</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="material-symbols-outlined text-base">
              workspace_premium
            </span>
            <span>100% Satisfaction</span>
          </div>
        </div>
      </div>
    </div>
  );
};