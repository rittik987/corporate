import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  fullWidth?: boolean;
  containerClassName?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      leftIcon,
      rightElement,
      fullWidth = false,
      containerClassName = '',
      className = '',
      ...props
    },
    ref
  ) => {
    const widthStyle = fullWidth ? 'w-full' : '';
    
    return (
      <label className={`flex flex-col ${widthStyle} ${containerClassName}`}>
        <div className={`flex items-stretch rounded-lg shadow-lg bg-white border border-gray-200 focus-within:ring-2 focus-within:ring-primary/20 ${fullWidth ? 'w-full' : ''}`}>
          {leftIcon && (
            <div className="text-primary/70 flex items-center justify-center pl-4">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={`flex-1 min-w-0 px-4 py-3 text-dark-charcoal bg-transparent focus:outline-none placeholder:text-dark-charcoal/50 ${className}`}
            {...props}
          />
          {rightElement && (
            <div className="flex items-center justify-center pr-2">
              {rightElement}
            </div>
          )}
        </div>
      </label>
    );
  }
);

Input.displayName = 'Input';

export default Input;