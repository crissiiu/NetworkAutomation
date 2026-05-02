"use client";
import React, { useState } from 'react';
import { Form, Input, Button, Alert } from '@shared/ui';
import { userApi } from '@modules/user/api';
import { useToast } from '@shared/hooks/useToast';

interface UserFormProps {
  initialData?: { id?: string; username?: string; email?: string; role?: string };
  isEdit?: boolean;
}

export const UserForm: React.FC<UserFormProps> = ({ initialData, isEdit = false }) => {
  const [username, setUsername] = useState(initialData?.username || '');
  const [email, setEmail] = useState(initialData?.email || '');
  const [role, setRole] = useState(initialData?.role || 'USER');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const addToast = useToast(state => state.addToast);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit && initialData?.id) {
        await userApi.update(initialData.id, { username, role });
        addToast('Cập nhật người dùng thành công!', 'success');
      } else {
        await userApi.create({ username, email, role });
        addToast('Tạo người dùng mới thành công!', 'success');
        setUsername('');
        setEmail('');
      }
    } catch (err: any) {
      setError(err.message || 'Có lỗi xảy ra khi lưu dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form title={isEdit ? 'Cập Nhật Người Dùng' : 'Tạo Người Dùng Mới'} onSubmit={handleSubmit}>
      {error && <Alert type="error" message={error} className="mb-2" />}
      
      <Input label="Tên hiển thị" value={username} onChange={(e) => setUsername(e.target.value)} required />
      <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required disabled={isEdit} />
      
      <div className="flex flex-col gap-2 w-full">
        <label className="text-sm text-gray-400 font-medium">Vai trò (Role)</label>
        <select 
          className="w-full px-4 py-3 bg-bg-surface border border-border-color rounded-lg text-white text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="USER">Người dùng (User)</option>
          <option value="ADMIN">Quản trị viên (Admin)</option>
        </select>
      </div>

      <Button type="submit" variant="primary" className="w-full mt-4" disabled={loading}>
        {loading ? 'Đang xử lý...' : (isEdit ? 'Lưu thay đổi' : 'Tạo mới')}
      </Button>
    </Form>
  );
};
