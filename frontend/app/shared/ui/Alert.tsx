import React from 'react';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  className?: string;
}

export const Alert: React.FC<AlertProps> = ({ type, title, message, className = '' }) => {
  const styles = {
    success: 'bg-primary/10 border-primary text-primary',
    error: 'bg-red-500/10 border-red-500 text-red-500',
    warning: 'bg-yellow-500/10 border-yellow-500 text-yellow-500',
    info: 'bg-blue-500/10 border-blue-500 text-blue-500',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  if (!message) return null;

  return (
    <div className={`p-4 border rounded-xl flex items-start gap-3 transition-all duration-300 animate-in fade-in zoom-in-95 ${styles[type]} ${className}`}>
      <div className="mt-0.5 font-bold">{icons[type]}</div>
      <div className="flex-1">
        {title && <h4 className="font-semibold mb-1">{title}</h4>}
        <p className="text-sm opacity-90">{message}</p>
      </div>
    </div>
  );
};
