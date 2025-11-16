// src/components/service/apply/steps/Step4_Confirmation.tsx
"use client";

import Link from "next/link";
import { useApplication } from "@/contexts/ApplicationContext";
import { useSearchParams } from "next/navigation";

export const Step4_Confirmation = () => {
  const { service } = useApplication();
  const searchParams = useSearchParams();
  
  // Get application number from URL params (set after submission)
  const applicationNumber = searchParams.get('applicationNumber') || 'N/A';
  
  return (
    <div className="flex flex-col items-center gap-6 p-8 text-center sm:p-12">
      {/* Icon */}
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-green-500/10" />
        <svg
          className="relative h-24 w-24 text-green-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            d="M9 12.75L11.25 15L15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      
      {/* Heading */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl text-dark-charcoal">
          Application Submitted Successfully!
        </h1>
        <h3 className="text-lg font-medium text-dark-charcoal/70">
          Your {service.name} Application is Under Review
        </h3>
      </div>
      
      {/* Application Number */}
      <div className="rounded-xl border-2 border-primary/20 bg-primary/5 px-8 py-4">
        <p className="text-sm font-medium text-dark-charcoal/70">Your Application Number</p>
        <p className="mt-1 text-2xl font-bold tracking-wide text-primary">
          {applicationNumber}
        </p>
      </div>
      
      {/* Body Text */}
      <div className="max-w-md space-y-3">
        <p className="text-sm text-dark-charcoal/70">
          Our expert team will review your application and documents. You'll receive updates via email and SMS.
        </p>
        <p className="text-sm text-dark-charcoal/70">
          Expected processing time: <span className="font-semibold text-dark-charcoal">{service.deliveryTime || '7-10 business days'}</span>
        </p>
        <p className="text-sm text-dark-charcoal/70">
          You can track your application status anytime from your dashboard.
        </p>
      </div>
      
      {/* Buttons */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/dashboard/applications"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-200 hover:scale-105"
        >
          <span>View My Applications</span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </Link>
        <Link
          href="/services"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-primary bg-white px-8 py-3 text-base font-bold text-primary transition-all duration-200 hover:bg-primary/5"
        >
          <span>Browse More Services</span>
        </Link>
      </div>
      
      {/* Help Section */}
      <div className="mt-8 rounded-lg bg-gray-50 p-6 text-left">
        <h4 className="mb-3 font-semibold text-dark-charcoal">Need Help?</h4>
        <div className="space-y-2 text-sm text-dark-charcoal/70">
          <p>• Check your email for confirmation and next steps</p>
          <p>• Contact our support team if you have questions</p>
          <p>• Visit your dashboard to upload additional documents if requested</p>
        </div>
      </div>
    </div>
  );
};
