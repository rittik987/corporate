// src/components/service/apply/ApplicationLayout.tsx
import { ReactNode } from 'react';
import { DesktopStepper } from './DesktopStepper';
import { MobileStepper } from './MobileStepper';

interface Step {
  id: number;
  slug: string;
  title: string;
}

interface Props {
  children: ReactNode;
  activeStep: number;
  steps: Step[];
}

export const ApplicationLayout = ({ children, activeStep, steps }: Props) => {
  // Find the title for the mobile header
  const activeStepTitle = steps.find(s => s.id === activeStep)?.title || 'Application';
  const totalSteps = steps.length;

  return (
    <main className="flex-grow container mx-auto px-4 py-8 sm:py-12 lg:py-16">
      <div className="mx-auto max-w-4xl">
        
        {/* Mobile Stepper (Progress Bar) */}
        <MobileStepper 
          activeStep={activeStep} 
          totalSteps={totalSteps} 
          title={activeStepTitle} 
        />
        
        {/* Desktop Stepper */}
        <DesktopStepper 
          activeStep={activeStep} 
          steps={steps} 
        />

        {/* Main Content Card */}
        <div className="bg-white dark:bg-card-dark rounded-xl shadow-lg border border-gray-200">
          {children}
        </div>
        
      </div>
    </main>
  );
};