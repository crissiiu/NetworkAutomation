# Thư mục Use Cases (Application)

Chứa các luồng nghiệp vụ cụ thể do ứng dụng thực thi (Tương đương Service layer).

## Cấu trúc

- `create-user.usecase.ts`: Logic tạo tài khoản (Check trùng, hash pass).
- `get-user.usecase.ts`: Logic lấy thông tin.
- `update-user.usecase.ts`: Logic cập nhật thông tin.

## Cách sử dụng

```typescript
// Trong Controller
constructor(private readonly createUser: CreateUserUseCase) {}
this.createUser.execute(dto);
```
