import React from 'react';
import { Logo } from './Logo';
import { ToastContainer } from './ToastContainer';

interface LayoutProps {
  children: React.ReactNode;
  hideHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, hideHeader = false }) => {
  return (
    <div className="flex flex-col min-h-screen bg-bg-base text-white">
      {!hideHeader && (
        <header className="sticky top-0 z-50 bg-[#050505]/80 backdrop-blur-md border-b border-border-color">
          <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">
            <Logo />
            <nav className="flex gap-6">
              {/* Navigation items can go here */}
            </nav>
          </div>
        </header>
      )}
      <main className="flex-1 w-full max-w-7xl mx-auto px-8 py-8 flex flex-col">
        {children}
      </main>
      <footer className="p-8 text-center border-t border-border-color text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Network Automation. All rights reserved.</p>
      </footer>
      <ToastContainer />
    </div>
  );
};
