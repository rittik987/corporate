// src/components/service/apply/FormControls.tsx
import Link from 'next/link';

interface Props {
  backHref?: string;
  nextHref?: string;
  nextLabel?: string;
  isNextDisabled?: boolean;
  isNextLoading?: boolean;
}

export const FormControls = ({ 
  backHref, 
  nextHref, 
  nextLabel = 'Next',
  isNextDisabled = false,
  isNextLoading = false 
}: Props) => {
  return (
    <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-4 border-t border-gray-200 p-6">
      {backHref ? (
        <Link 
          href={backHref}
          className="flex items-center justify-center gap-2 h-11 px-6 rounded-lg text-sm font-semibold text-dark-charcoal/70 hover:bg-gray-100 transition-colors w-full sm:w-auto"
        >
          <span className="material-symbols-outlined">arrow_back</span>
          Back
        </Link>
      ) : (
        <div /> // Empty div to keep "Next" button on the right
      )}
      
      {nextHref && (
        isNextDisabled ? (
          <button
            type="button"
            disabled
            className="flex items-center justify-center gap-2 h-12 px-8 rounded-lg bg-gray-300 text-gray-500 font-bold tracking-wide cursor-not-allowed w-full sm:w-auto opacity-60"
          >
            <span>{nextLabel}</span>
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        ) : (
          <Link 
            href={nextHref}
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