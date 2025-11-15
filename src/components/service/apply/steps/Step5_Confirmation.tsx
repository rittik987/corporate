// src/components/service/apply/steps/Step5_Confirmation.tsx
"use client";

import Link from "next/link";
import { useApplication } from "@/contexts/ApplicationContext";

export const Step5_Confirmation = () => {
  const { service } = useApplication();
  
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
          Application Submitted!
        </h1>
        <h3 className="text-lg font-medium text-dark-charcoal/70">
          Thank You! Your Application is in Progress.
        </h3>
      </div>
      
      {/* Body Text */}
      <div className="max-w-md space-y-3">
        <p className="text-sm text-dark-charcoal/70">
          Our expert team will review your details and contact you within 2 business days. 
          Your Application ID is <span className="font-semibold text-dark-charcoal">CST-100234</span>.
        </p>
        <p className="text-sm text-dark-charcoal/70">
          You can track the status of your application in your new dashboard.
        </p>
      </div>
      
      {/* Button */}
      <Link
        href="/dashboard" // Link to the user's dashboard
        className="mt-4 flex max-w-sm cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary px-8 py-3 text-base font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-200 hover:scale-105"
      >
        <span>Go to My Dashboard</span>
        <span className="material-symbols-outlined text-xl">arrow_forward</span>
      </Link>
    </div>
  );
};