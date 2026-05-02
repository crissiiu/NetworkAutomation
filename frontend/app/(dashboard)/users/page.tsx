import { UserForm } from '@modules/user/ui';

export default function UserManagementPage() {
  return (
    <div className="max-w-4xl mx-auto py-8 w-full animate-in fade-in duration-500">
      <h1 className="text-3xl font-bold mb-8 text-white">Quản Lý Người Dùng</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div>
          <h2 className="text-xl font-semibold mb-4 text-primary">Tạo người dùng mới</h2>
          <UserForm />
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-4 text-primary">Cập nhật (Mẫu ví dụ)</h2>
          <UserForm isEdit initialData={{ username: 'Hệ thống Admin', email: 'admin@netauto.com', role: 'ADMIN' }} />
        </div>
      </div>
    </div>
  );
}
