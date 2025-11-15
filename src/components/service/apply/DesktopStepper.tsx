import React from "react";

// src/components/service/apply/DesktopStepper.tsx
interface Step {
  id: number;
  slug: string;
  title: string;
}

interface Props {
  activeStep: number;
  steps: Step[];
}

export const DesktopStepper = ({ activeStep, steps }: Props) => {
  return (
    <div className="hidden md:flex items-center justify-center mb-12">
      <div className="flex w-full max-w-3xl items-center">
        {steps.map((step, index) => {
          const isActive = step.id === activeStep;
          const isCompleted = step.id < activeStep;

          return (
            <React.Fragment key={step.id}>
              <div className="flex flex-col items-center relative">
                <div
                  className={`flex size-10 items-center justify-center rounded-full font-bold text-lg
                    ${isCompleted
                      ? "bg-green-500 text-white"
                      : isActive
                      ? "bg-primary text-white"
                      : "bg-gray-200 text-gray-500"
                    }
                  `}
                >
                  {isCompleted ? (
                    <span className="material-symbols-outlined">check</span>
                  ) : (
                    step.id
                  )}
                </div>
                <p
                  className={`mt-2 text-sm font-semibold
                    ${isActive ? "text-primary" : isCompleted ? "text-green-500" : "text-gray-500"}
                  `}
                >
                  {step.title}
                </p>
              </div>
              
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div
                  className={`flex-auto border-t-2 -translate-y-4
                    ${isCompleted ? "border-green-500" : "border-gray-200"}
                  `}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};