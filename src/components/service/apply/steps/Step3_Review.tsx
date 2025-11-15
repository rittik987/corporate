// src/components/service/apply/steps/Step3_Review.tsx
"use client";

import { useApplication } from "@/contexts/ApplicationContext";
import { FormControls } from "../FormControls";
import { useFormContext } from "react-hook-form";
import Link from "next/link";

const ReviewItem = ({ label, value, editHref }: { label: string, value: string, editHref: string }) => (
  <div className="flex flex-col gap-1">
    <p className="text-sm text-dark-charcoal/70">{label}</p>
    <div className="group text-base text-dark-charcoal flex items-center gap-1.5">
      {value}
      <Link href={editHref} className="text-primary opacity-60 group-hover:opacity-100">
        <span className="material-symbols-outlined text-sm">edit</span>
      </Link>
    </div>
  </div>
);

export const Step3_Review = () => {
  const { service, uploadedDocuments } = useApplication();
  const { getValues, register } = useFormContext();
  
  const serviceSlug = `?service=${service.slug}`;
  const formData = getValues();
  const directors = formData.directors || [];

  return (
    <>
      <div className="p-6 sm:p-8 lg:p-10">
        <div className="mb-8 text-center md:text-left">
          <h2 className="text-3xl font-bold text-dark-charcoal">Review Your Application</h2>
          <p className="text-dark-charcoal/70 mt-2">
            Please confirm all the details below are correct before proceeding.
          </p>
        </div>
        
        {/* Review Details */}
        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-xl font-bold text-dark-charcoal mb-4">Your Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Statically mapping the fields we know */}
            <ReviewItem 
              label="Company Name 1" 
              value={formData.companyName1} 
              editHref={`/services/apply/step1-details${serviceSlug}`}
            />
            <ReviewItem 
              label="Business Activity" 
              value={formData.businessActivity} 
              editHref={`/services/apply/step1-details${serviceSlug}`}
            />
            {/* ... add other static fields ... */}
          </div>

          <h3 className="text-xl font-bold text-dark-charcoal mt-8 mb-4">Director Details</h3>
          <div className="space-y-4">
            {directors.map((dir: any, index: number) => (
              <div key={index} className="rounded-lg border border-gray-200 p-4">
                <p className="font-semibold text-dark-charcoal mb-2">Director {index + 1}</p>
                <p className="text-sm"><span className="text-dark-charcoal/70">Name:</span> {dir.name}</p>
                <p className="text-sm"><span className="text-dark-charcoal/70">Email:</span> {dir.email}</p>
                <p className="text-sm"><span className="text-dark-charcoal/70">Phone:</span> {dir.phone}</p>
              </div>
            ))}
          </div>

          {/* Uploaded Documents Section */}
          <h3 className="text-xl font-bold text-dark-charcoal mt-8 mb-4">
            Uploaded Documents
            <Link 
              href={`/services/apply/step2-upload${serviceSlug}`}
              className="ml-3 text-sm font-normal text-primary hover:underline"
            >
              Edit
            </Link>
          </h3>
          <div className="space-y-3">
            {Object.entries(uploadedDocuments).length === 0 ? (
              <p className="text-sm text-dark-charcoal/60 italic">No documents uploaded yet.</p>
            ) : (
              <>
                {service.requiredDocuments.map((doc) => {
                  // Handle dynamic documents
                  if (doc.dynamic) {
                    const { source, nameKey } = doc.dynamic;
                    const sourceArray = formData[source] || [];
                    
                    return sourceArray.map((item: any, idx: number) => {
                      const docId = `${doc.id}-${idx}`;
                      const uploadedFile = uploadedDocuments[docId];
                      
                      if (!uploadedFile) return null;
                      
                      const label = doc.label
                        .replace('{name}', item[nameKey] || `Item ${idx + 1}`)
                        .replace('{index}', (idx + 1).toString());
                      
                      return (
                        <div key={docId} className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                          <span className="material-symbols-outlined text-green-600">check_circle</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-dark-charcoal">{label}</p>
                            <p className="text-xs text-dark-charcoal/60 truncate">{uploadedFile.name}</p>
                          </div>
                        </div>
                      );
                    });
                  }
                  
                  // Static documents
                  const uploadedFile = uploadedDocuments[doc.id];
                  if (!uploadedFile) return null;
                  
                  return (
                    <div key={doc.id} className="flex items-center gap-3 rounded-lg border border-green-200 bg-green-50 p-3">
                      <span className="material-symbols-outlined text-green-600">check_circle</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-dark-charcoal">{doc.label}</p>
                        <p className="text-xs text-dark-charcoal/60 truncate">{uploadedFile.name}</p>
                      </div>
                    </div>
                  );
                })}
              </>
            )}
          </div>
        </div>
        
        {/* Cost Summary */}
        <div className="mt-8 bg-primary/10 rounded-lg p-6">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center gap-x-6">
              <p className="text-sm font-medium text-dark-charcoal/70">Service</p>
              <p className="text-sm font-semibold text-dark-charcoal text-right">{service.name}</p>
            </div>
            <div className="flex justify-between items-center gap-x-6">
              <p className="text-sm font-medium text-dark-charcoal/70">Service Fee</p>
              <p className="text-sm font-semibold text-dark-charcoal text-right">₹{service.price.serviceFee.toLocaleString('en-IN')}</p>
            </div>
            <div className="flex justify-between items-center gap-x-6">
              <p className="text-sm font-medium text-dark-charcoal/70">Govt. Fees</p>
              <p className="text-sm font-semibold text-dark-charcoal text-right">₹{service.price.govtFee?.toLocaleString('en-IN') || '0'}</p>
            </div>
          </div>
          <div className="border-t border-primary/30 my-4" />
          <div className="flex justify-between items-baseline gap-x-6">
            <p className="text-base font-bold text-dark-charcoal">Total Payable</p>
            <p className="text-2xl font-bold text-dark-charcoal text-right">₹{service.price.total.toLocaleString('en-IN')}</p>
          </div>
        </div>
        
        {/* Agreement */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-gray-300 accent-primary focus:ring-2 focus:ring-primary/50 cursor-pointer"
              {...register("termsAgreement", { required: true })}
            />
            <span className="text-sm text-dark-charcoal/70">
              I confirm all details are correct and agree to the 
              <a className="font-medium text-primary hover:underline" href="#"> Terms of Service</a>.
            </span>
          </label>
        </div>
      </div>
      
      <FormControls
        backHref={`/services/apply/step2-upload${serviceSlug}`}
        nextHref={`/services/apply/step4-payment${serviceSlug}`}
        nextLabel="Next: Make Payment"
      />
    </>
  );
};
