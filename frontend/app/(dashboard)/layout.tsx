"use client";
import React, { useEffect, useState } from 'react';
import { Layout } from '@shared/ui';
import { useAuthStore } from '@modules/auth/store';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  // Ngăn chặn render chớp nhoáng (flash content) trước khi check xong auth ở client
  if (!mounted || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-bg-base flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="text-primary text-4xl animate-pulse">⚡</span>
          <div className="text-gray-400 font-medium">Đang kiểm tra bảo mật...</div>
        </div>
      </div>
    );
  }

  return <Layout>{children}</Layout>;
}
