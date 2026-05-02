"use client";
import React, { useState } from 'react';
import { Form, Input, Button } from '@shared/ui';
import Link from 'next/link';
import { authApi } from '@modules/auth/api';

export const ForgotPasswordForm = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await authApi.forgotPassword({ email });
      setSubmitted(true);
    } catch (err: any) {
      setError(err.message || 'Gửi yêu cầu thất bại');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <Form title="Đã gửi email" description="Vui lòng kiểm tra hộp thư của bạn để lấy lại mật khẩu.">
        <div className="text-center mt-4 text-sm text-gray-400">
          <Link href="/login" className="text-primary hover:text-primary-hover font-semibold transition-colors">Quay lại Đăng nhập</Link>
        </div>
      </Form>
    );
  }

  return (
    <Form title="Quên Mật Khẩu" description="Nhập email của bạn để nhận liên kết đặt lại mật khẩu." onSubmit={handleSubmit}>
      {error && <div className="p-3 bg-red-500/20 border border-red-500 text-red-500 text-sm rounded-lg text-center">{error}</div>}
      <Input label="Email đã đăng ký" type="email" placeholder="admin@netauto.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <Button type="submit" variant="primary" className="w-full mt-4" disabled={loading}>{loading ? 'Đang xử lý...' : 'Gửi yêu cầu'}</Button>
    </Form>
  );
};
