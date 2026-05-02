import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className = '', children, ...props }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold text-[0.95rem] cursor-pointer transition-all duration-200 inline-flex items-center justify-center outline-none disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-primary text-black shadow-[0_4px_14px_rgba(0,237,100,0.3)] hover:bg-primary-hover hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(0,237,100,0.4)] active:translate-y-0',
    secondary: 'bg-bg-elevated text-white border border-border-color hover:bg-neutral-800 hover:border-gray-400',
    outline: 'bg-transparent text-primary border border-primary hover:bg-primary/10 hover:shadow-[0_0_10px_rgba(0,237,100,0.2)]'
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
