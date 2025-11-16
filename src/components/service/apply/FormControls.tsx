// src/components/service/apply/FormControls.tsx
'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface Props {
  backHref?: string;
  nextHref?: string;
  nextLabel?: string;
  isNextDisabled?: boolean;
  isNextLoading?: boolean;
  onNextClick?: () => void | Promise<void>; // Support custom onClick for submission
}

export const FormControls = ({ 
  backHref, 
  nextHref, 
  nextLabel = 'Next',
  isNextDisabled = false,
  isNextLoading = false,
  onNextClick
}: Props) => {
  const searchParams = useSearchParams();
  const applicationId = searchParams.get('applicationId');
  
  // Helper function to preserve applicationId in URLs
  const preserveApplicationId = (href: string) => {
    if (!applicationId) return href;
    const url = new URL(href, window.location.origin);
    url.searchParams.set('applicationId', applicationId);
    return url.pathname + url.search;
  };
  return (
    <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-gray-200 p-6">
      {backHref ? (
        <Link 
          href={preserveApplicationId(backHref)}
          className="flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-semibold text-dark-charcoal/70 hover:bg-gray-100 transition-colors w-full sm:w-auto"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back
        </Link>
      ) : (
        <div /> // Empty div to keep "Next" button on the right
      )}
      
      {/* Next Button - either Link or Button with onClick */}
      {(nextHref || onNextClick) && (
        isNextDisabled ? (
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg bg-gray-300 text-gray-500 font-bold tracking-wide cursor-not-allowed w-full sm:w-auto opacity-60"
          >
            <span>{nextLabel}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        ) : onNextClick ? (
          <button
            type="button"
            onClick={onNextClick}
            disabled={isNextLoading}
            className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg bg-primary text-white font-bold tracking-wide hover:bg-primary/90 transition-opacity w-full sm:w-auto disabled:opacity-60"
          >
            {isNextLoading && (
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
            )}
            <span>{nextLabel}</span>
            {!isNextLoading && (
              <span className="material-symbols-outlined">arrow_forward</span>
            )}
          </button>
        ) : (
          <Link 
            href={preserveApplicationId(nextHref!)}
            className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg bg-primary text-white font-bold tracking-wide hover:bg-primary/90 transition-opacity w-full sm:w-auto"
          >
            <span>{nextLabel}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </Link>
        )
      )}
    </div>
  );
};