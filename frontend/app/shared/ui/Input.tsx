import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className={`flex flex-col gap-2 w-full ${className}`}>
        {label && <label className="text-sm text-gray-400 font-medium">{label}</label>}
        <input 
          ref={ref}
          className={`w-full px-4 py-3 bg-bg-surface border rounded-lg text-white text-base transition-all duration-200 outline-none placeholder-gray-500 focus:border-primary focus:ring-2 focus:ring-primary/20 ${error ? 'border-red-500 focus:ring-red-500/20' : 'border-border-color'}`} 
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';
