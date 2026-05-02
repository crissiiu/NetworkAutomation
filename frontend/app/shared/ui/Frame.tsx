import React from 'react';

interface FrameProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
}

export const Frame: React.FC<FrameProps> = ({ children, className = '', glass = false }) => {
  return (
    <div className={`border border-border-color rounded-2xl p-6 bg-bg-surface transition-all duration-200 hover:border-primary/50 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)] ${glass ? 'bg-neutral-900/60 backdrop-blur-md border-white/5' : ''} ${className}`}>
      {children}
    </div>
  );
};
