"use client";
import React, { useState } from 'react';
import { Form, Input, Button } from '@shared/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authApi } from '@modules/auth/api';

export const RegisterForm = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) return;
    
    setLoading(true);
    setError('');
    
    try {
      await authApi.register({ username, email, password });
      alert('Đăng ký thành công! Vui lòng đăng nhập.');
      router.push('/login');
    } catch (err: any) {
      setError(err.message || 'Đăng ký thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form title="Đăng Ký" description="Tham gia hệ thống tự động hóa mạng ngay hôm nay." onSubmit={handleSubmit}>
      {error && <div className="p-3 bg-red-500/20 border border-red-500 text-red-500 text-sm rounded-lg text-center">{error}</div>}
      
      <Input label="Tên hiển thị" type="text" placeholder="VD: Nguyen Van A" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <Input label="Email" type="email" placeholder="admin@netauto.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Input label="Mật khẩu" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
      <Input label="Xác nhận mật khẩu" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} error={password !== confirmPassword && confirmPassword ? 'Mật khẩu không khớp' : ''} required />

      <Button type="submit" variant="primary" className="w-full mt-4" disabled={loading || password !== confirmPassword}>
        {loading ? 'Đang xử lý...' : 'Đăng ký'}
      </Button>

      <div className="text-center mt-4 text-sm text-gray-400">
        Đã có tài khoản?{' '}
        <Link href="/login" className="text-primary hover:text-primary-hover font-semibold transition-colors">Đăng nhập</Link>
      </div>
    </Form>
  );
};
