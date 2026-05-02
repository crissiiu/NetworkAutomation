import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'small' | 'medium' | 'large';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'medium' }) => {
  const sizes = {
    small: 'text-xl',
    medium: 'text-3xl',
    large: 'text-4xl'
  };

  return (
    <div className={`flex items-center gap-2 font-extrabold tracking-tight select-none ${sizes[size]} ${className}`}>
      <span className="text-primary drop-shadow-[0_0_8px_rgba(0,237,100,0.5)]">⚡</span>
      <span className="text-white">Net<span className="text-primary">Auto</span></span>
    </div>
  );
};
