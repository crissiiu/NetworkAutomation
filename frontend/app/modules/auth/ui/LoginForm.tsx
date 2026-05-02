"use client";
import React, { useState } from 'react';
import { Form, Input, Button } from '@shared/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@modules/auth/api';
import { useAuthStore } from '@modules/auth/store';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const setAuth = useAuthStore(state => state.setAuth);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const data: any = await authApi.login({ email, password });
      setAuth(data.user || { email }, data.token || 'mock-token-for-now');
      router.push('/users');
    } catch (err: any) {
      setError(err.message || 'Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form title="Đăng Nhập" description="Chào mừng quay trở lại hệ thống." onSubmit={handleSubmit}>
      {error && <div className="p-3 bg-red-500/20 border border-red-500 text-red-500 text-sm rounded-lg text-center">{error}</div>}
      <Input label="Email" type="email" placeholder="admin@netauto.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Input label="Mật khẩu" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
      
      <div className="flex justify-end mt-[-10px]">
        <Link href="/forgot-password" className="text-sm text-primary hover:text-primary-hover transition-colors">Quên mật khẩu?</Link>
      </div>

      <Button type="submit" variant="primary" className="w-full mt-2" disabled={loading}>
        {loading ? 'Đang xử lý...' : 'Đăng nhập'}
      </Button>

      <div className="text-center mt-4 text-sm text-gray-400">
        Chưa có tài khoản?{' '}
        <Link href="/register" className="text-primary hover:text-primary-hover font-semibold transition-colors">Đăng ký ngay</Link>
      </div>
    </Form>
  );
};
