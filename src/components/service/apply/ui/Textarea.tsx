// src/components/service/apply/ui/Textarea.tsx
import { TextareaHTMLAttributes } from 'react';

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  registration?: any;
}

export const Textarea = ({ label, error, registration, ...rest }: Props) => {
  return (
    <label className="flex flex-col">
      <p className="text-sm font-medium pb-2 text-dark-charcoal">
        {label}
        {registration?.required && <span className="text-red-500">*</span>}
      </p>
      <textarea
        className={`form-textarea flex w-full rounded-lg border bg-background-light focus:ring-primary p-3 text-sm placeholder:text-gray-400
          ${error 
            ? "border-red-500 focus:border-red-500 focus:ring-red-500" 
            : "border-gray-300 focus:border-primary"
          }
        `}
        rows={4}
        {...registration}
        {...rest}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </label>
  );
};