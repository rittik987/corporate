// src/components/service/apply/steps/Step1_DetailsForm.tsx
"use client";

import { useApplication } from "@/contexts/ApplicationContext";
import { Input } from "../ui/Input";
import { Textarea } from "../ui/Textarea";
import { FormControls } from "../FormControls";
import { DynamicFormGroup } from "../DynamicFormGroup";

export const Step1_DetailsForm = () => {
  const { service, formMethods, isStepValid, isSaving } = useApplication();
  const { register, formState: { errors } } = formMethods;

  // We need the service slug to build the next/back URLs
  const serviceSlug = `?service=${service.slug}`;
  const isValid = isStepValid(1);

  return (
    <>
      <div className="p-6 sm:p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-3xl font-bold tracking-tight text-dark-charcoal">
                Step 1: Your Details
              </p>
              <p className="mt-1 text-dark-charcoal/70">
                Let's start with the basics. Please fill out your information.
              </p>
            </div>
            {isSaving && (
              <div className="flex items-center gap-2 text-sm text-teal-primary">
                <span className="material-symbols-outlined animate-spin text-lg">
                  progress_activity
                </span>
                <span>Saving draft...</span>
              </div>
            )}
          </div>
        </div>
        
        <div className="space-y-6">
          {service.applicationForm.map(field => {
            const fieldError = errors[field.id]?.message as string;

            switch (field.type) {
              case 'text':
              case 'email':
              case 'tel':
                return (
                  <Input
                    key={field.id}
                    label={field.label}
                    type={field.type}
                    placeholder={field.placeholder}
                    registration={register(field.id, { 
                      required: field.required ? 'This field is required' : false 
                    })}
                    error={fieldError}
                  />
                );
              case 'textarea':
                return (
                  <Textarea
                    key={field.id}
                    label={field.label}
                    placeholder={field.placeholder}
                    registration={register(field.id, { 
                      required: field.required ? 'This field is required' : false 
                    })}
                    error={fieldError}
                  />
                );
              case 'dynamic-group':
                return (
                  <DynamicFormGroup key={field.id} fieldConfig={field} />
                );
              // Add cases for 'select' or other types here
              default:
                return null;
            }
          })}
        </div>
      </div>
      
      <FormControls 
        // No back button on step 1
        nextHref={`/services/apply/step2-upload${serviceSlug}`}
        nextLabel="Next: Upload Documents"
        isNextDisabled={!isValid}
      />
    </>
  );
};