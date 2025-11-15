// src/components/service/apply/MobileStepper.tsx
interface Props {
  activeStep: number;
  totalSteps: number;
  title: string;
}

export const MobileStepper = ({ activeStep, totalSteps, title }: Props) => {
  const progressPercent = (activeStep / totalSteps) * 100;

  return (
    <div className="mb-6 md:hidden">
      <p className="text-lg font-bold mb-2">
        Step {activeStep} of {totalSteps}: {title}
      </p>
      <div className="h-1.5 w-full rounded-full bg-gray-200">
        {/* We use bg-primary for the progress bar */}
        <div
          className="h-1.5 rounded-full bg-primary transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};