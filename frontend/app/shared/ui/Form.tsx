import React from 'react';

interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  title?: string;
  description?: string;
}

export const Form: React.FC<FormProps> = ({ title, description, children, className = '', ...props }) => {
  return (
    <form className={`w-full max-w-md bg-bg-surface border border-border-color rounded-2xl p-10 shadow-2xl ${className}`} {...props}>
      {(title || description) && (
        <div className="mb-8 text-center">
          {title && <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>}
          {description && <p className="text-gray-400 text-sm m-0">{description}</p>}
        </div>
      )}
      <div className="flex flex-col gap-5">
        {children}
      </div>
    </form>
  );
};
