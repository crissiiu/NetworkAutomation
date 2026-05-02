import React from 'react';
import { Layout } from '@shared/ui';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <Layout hideHeader>
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md animate-in fade-in zoom-in duration-500">
          <div className="flex justify-center mb-8">
            <div className="flex items-center gap-2 font-extrabold tracking-tight select-none text-4xl">
              <span className="text-primary drop-shadow-[0_0_8px_rgba(0,237,100,0.5)]">⚡</span>
              <span className="text-white">Net<span className="text-primary">Auto</span></span>
            </div>
          </div>
          {children}
        </div>
      </div>
    </Layout>
  );
}
