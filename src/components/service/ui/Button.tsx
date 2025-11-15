// src/components/service/ui/Button.tsx

import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const Button = ({ className, children, ...props }: ButtonProps) => {
  return (
    <button
      // UPDATED: Changed to primary color and improved hover state
      className={`w-full bg-primary py-2 text-sm font-bold text-white transition-colors hover:bg-primary/90 ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};