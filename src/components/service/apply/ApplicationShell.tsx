// src/components/service/apply/ApplicationShell.tsx
"use client";

import { Service } from "@/types/services";
import { ApplicationProvider } from "@/contexts/ApplicationContext";
import { ApplicationLayout } from "./ApplicationLayout";

// Import all the step components
import { Step1_DetailsForm } from "./steps/Step1_DetailsForm";
import { Step2_DocumentUpload } from "./steps/Step2_DocumentUpload";
import { Step3_Review } from "./steps/Step3_Review";
// import { Step4_Payment } from "./steps/Step4_Payment"; // Payment step - commented for future use
import { Step4_Confirmation } from "./steps/Step4_Confirmation";

interface Props {
  service: Service;
  currentStepSlug: string;
}

// Define our steps (Payment step removed for now, but code kept for future)
const steps = [
  { id: 1, slug: 'step1-details', title: 'Your Details', component: Step1_DetailsForm },
  { id: 2, slug: 'step2-upload', title: 'Document Upload', component: Step2_DocumentUpload },
  { id: 3, slug: 'step3-review', title: 'Review & Submit', component: Step3_Review },
  // { id: 4, slug: 'step4-payment', title: 'Secure Payment', component: Step4_Payment }, // Future: Payment step
  { id: 4, slug: 'step4-confirmation', title: 'Confirmation', component: Step4_Confirmation },
];

export const ApplicationShell = ({ service, currentStepSlug }: Props) => {
  const currentStep = steps.find(s => s.slug === currentStepSlug) || steps[0];
  const CurrentStepComponent = currentStep.component;

  return (
    // The Provider wraps everything, making data available to all steps
    <ApplicationProvider service={service}>
      <ApplicationLayout activeStep={currentStep.id} steps={steps}>
        <CurrentStepComponent />
      </ApplicationLayout>
    </ApplicationProvider>
  );
};