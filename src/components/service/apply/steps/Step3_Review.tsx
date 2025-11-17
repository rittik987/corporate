// src/components/service/apply/steps/Step3_Review.tsx
"use client";

import { useApplication } from "@/contexts/ApplicationContext";
import { FormControls } from "../FormControls";
import { useFormContext } from "react-hook-form";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitApplication } from "@/lib/api/applications";
import toast from 'react-hot-toast';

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
  const { service, uploadedDocuments, applicationId, saveDraft } = useApplication();
  const { getValues, register, watch } = useFormContext();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const serviceSlug = `?service=${service.slug}`;
  const formData = getValues();
  const directors = formData.directors || [];
  const termsAgreed = watch("termsAgreement");

  // Debug logs
  console.log('Step3 Review - Form Data:', formData);
  console.log('Step3 Review - Uploaded Documents:', uploadedDocuments);
  console.log('Step3 Review - Document Count:', Object.keys(uploadedDocuments).length);
  console.log('Step3 Review - Application ID:', applicationId);

  const handleSubmit = async () => {
    if (!termsAgreed) {
      setError("Please agree to the terms and conditions");
      return;
    }

    if (!applicationId) {
      setError("Application not found. Please go back and try again.");
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);

      // First, ensure draft is saved with latest data
      await saveDraft();
      toast.success('Draft saved successfully!');

      // Upload all documents to the backend
      const documentCount = Object.keys(uploadedDocuments).length;
      if (documentCount > 0) {
        toast.loading(`Uploading ${documentCount} document${documentCount > 1 ? 's' : ''}...`, { id: 'upload-docs' });
      }
      
      const { uploadDocument } = await import('@/lib/api/applications');
      const uploadPromises = Object.entries(uploadedDocuments).map(async ([docId, file]) => {
        // Find the document label from service config
        let documentLabel = docId;
        let documentType = docId;
        
        // Check if it's a dynamic document
        const dynamicMatch = docId.match(/^(.+)-(\d+)$/);
        if (dynamicMatch) {
          const [, baseId, index] = dynamicMatch;
          const doc = service.requiredDocuments.find(d => d.id === baseId);
          if (doc && doc.dynamic) {
            const idx = parseInt(index);
            const { source, nameKey } = doc.dynamic;
            const sourceArray = formData[source] || [];
            const item = sourceArray[idx];
            documentLabel = doc.label
              .replace('{name}', item?.[nameKey] || `Item ${idx + 1}`)
              .replace('{index}', (idx + 1).toString());
            documentType = baseId;
          }
        } else {
          const doc = service.requiredDocuments.find(d => d.id === docId);
          if (doc) {
            documentLabel = doc.label;
            documentType = doc.id;
          }
        }
        
        return uploadDocument(applicationId, file, {
          documentType,
          documentLabel,
        });
      });

      await Promise.all(uploadPromises);
      
      if (documentCount > 0) {
        toast.success(`All ${documentCount} document${documentCount > 1 ? 's' : ''} uploaded successfully!`, { id: 'upload-docs' });
      }

      // Then submit the application
      toast.loading('Submitting application...', { id: 'submit-app' });
      const response = await submitApplication(applicationId, {
        // Payment will be handled later, for now no paymentId
      });

      const submittedApp = response.data.data;
      toast.success('Application submitted successfully!', { id: 'submit-app' });
      
      // Redirect to confirmation page with application ID as the application number
      router.push(`/services/apply/step4-confirmation${serviceSlug}&applicationNumber=${submittedApp.id}`);
    } catch (err: any) {
      console.error("Error submitting application:", err);
      setError(err.response?.data?.message || "Failed to submit application. Please try again.");
      setIsSubmitting(false);
    }
  };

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
            {/* Dynamically render all form fields except dynamic groups */}
            {service.applicationForm
              .filter(field => field.type !== 'dynamic-group')
              .map((field) => {
                const value = formData[field.id];
                // Skip if no value
                if (!value || (typeof value === 'string' && value.trim() === '')) return null;
                
                return (
                  <ReviewItem 
                    key={field.id}
                    label={field.label} 
                    value={typeof value === 'string' ? value : JSON.stringify(value)} 
                    editHref={`/services/apply/step1-details${serviceSlug}`}
                  />
                );
              })}
          </div>

          {/* Dynamic groups (like directors) */}
          {service.applicationForm
            .filter(field => field.type === 'dynamic-group')
            .map((field) => {
              const groupData = formData[field.id] || [];
              
              console.log(`Rendering dynamic group: ${field.id}`, {
                fieldLabel: field.label,
                groupData,
                groupDataLength: groupData.length,
                fields: field.fields
              });
              
              if (!Array.isArray(groupData) || groupData.length === 0) {
                console.log(`Skipping ${field.id} - no data or not an array`);
                return null;
              }
              
              return (
                <div key={field.id}>
                  <h3 className="text-xl font-bold text-dark-charcoal mt-8 mb-4">{field.label}</h3>
                  <div className="space-y-4">
                    {groupData.map((item: any, index: number) => {
                      console.log(`Rendering item ${index + 1} of ${field.label}:`, item);
                      
                      return (
                        <div key={index} className="rounded-lg border border-gray-200 p-4">
                          <p className="font-semibold text-dark-charcoal mb-3">
                            {field.groupLabel || field.label.replace(/s$/, '')} {index + 1}
                          </p>
                          <div className="space-y-2">
                            {field.fields?.map((subField) => {
                              const subValue = item[subField.id];
                              console.log(`  - ${subField.label}: ${subValue}`);
                              
                              if (!subValue || (typeof subValue === 'string' && subValue.trim() === '')) return null;
                              
                              return (
                                <div key={subField.id} className="flex gap-2">
                                  <span className="text-sm font-medium text-dark-charcoal/70 min-w-[120px]">{subField.label}:</span>
                                  <span className="text-sm text-dark-charcoal">{subValue}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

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
              <p className="text-sm font-semibold text-dark-charcoal text-right">₹{(service.price?.serviceFee || 0).toLocaleString('en-IN')}</p>
            </div>
            <div className="flex justify-between items-center gap-x-6">
              <p className="text-sm font-medium text-dark-charcoal/70">Govt. Fees</p>
              <p className="text-sm font-semibold text-dark-charcoal text-right">₹{(service.price?.govtFee || 0).toLocaleString('en-IN')}</p>
            </div>
          </div>
          <div className="border-t border-primary/30 my-4" />
          <div className="flex justify-between items-baseline gap-x-6">
            <p className="text-base font-bold text-dark-charcoal">Total Payable</p>
            <p className="text-2xl font-bold text-dark-charcoal text-right">₹{(service.price?.total || 0).toLocaleString('en-IN')}</p>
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

        {/* Error Message */}
        {error && (
          <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-red-600">error</span>
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        )}
      </div>
      
      <FormControls
        backHref={`/services/apply/step2-upload${serviceSlug}`}
        nextLabel={isSubmitting ? "Submitting..." : "Submit Application"}
        onNextClick={handleSubmit}
        isNextDisabled={!termsAgreed || isSubmitting}
      />
    </>
  );
};
