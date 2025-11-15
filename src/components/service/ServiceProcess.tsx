// src/components/service/ServiceProcess.tsx
import { ProcessStep } from '@/types/services';

interface Props {
  steps: ProcessStep[];
}

export const ServiceProcess = ({ steps }: Props) => {
  return (
    <div>
      <h3 className="font-heading mb-6 text-xl font-bold text-dark-charcoal">
        Our {steps.length}-Step Process
      </h3>
      <div className="relative space-y-12 border-l-2 border-dashed border-primary/50 pl-8">
        {steps.map((step) => (
          <div key={step.step} className="relative">
            <div className="absolute -left-[42px] top-1.5 flex size-10 items-center justify-center rounded-full bg-primary font-bold text-white">
              {step.step}
            </div>
            <h4 className="font-semibold text-dark-charcoal">{step.title}</h4>
            <p className="mt-2 text-dark-charcoal/90">{step.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};