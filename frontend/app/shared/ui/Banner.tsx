import React from 'react';

interface BannerProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export const Banner: React.FC<BannerProps> = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`relative w-full px-8 py-16 rounded-2xl bg-gradient-to-br from-bg-elevated to-bg-base border border-border-color overflow-hidden flex items-center justify-center text-center ${className}`}>
      <div className="relative z-10">
        <h1 className="text-4xl font-extrabold mb-4 text-white">{title}</h1>
        {subtitle && <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
      </div>
      <div className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,rgba(0,237,100,0.15)_0%,transparent_50%)] z-0 pointer-events-none"></div>
    </div>
  );
};
