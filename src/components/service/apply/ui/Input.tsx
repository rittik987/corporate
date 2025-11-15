// src/components/service/apply/ui/Input.tsx
import { InputHTMLAttributes } from 'react';

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  // This allows passing react-hook-form's register props
  registration?: any; 
}

export const Input = ({ label, error, registration, ...rest }: Props) => {
  return (
    <label className="flex flex-col">
      <p className="text-sm font-medium pb-2 text-dark-charcoal">
        {label}
        {registration?.required && <span className="text-red-500">*</span>}
      </p>
      <input
        className={`form-input flex w-full rounded-lg border bg-background-light focus:ring-primary h-12 p-3 text-sm placeholder:text-gray-400
          ${error 
            ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
            : "border-gray-300 focus:border-primary"
          }
        `}
        {...registration}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </label>
  );
};