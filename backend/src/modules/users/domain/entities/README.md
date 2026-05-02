# Thư mục Entities (Domain)

Nơi chứa các Entity cốt lõi mang theo Business Logic (Luồng nghiệp vụ) của Domain.

## Cấu trúc

- `user.entity.ts`: Đại diện cho người dùng, chứa các hàm thao tác trạng thái như `activate()`, `ban()`, `changePassword()`, hoàn toàn độc lập với Database.

## Cách sử dụng

```typescript
const user = new UserEntity(id, email, ...);
user.ban(); // Thay đổi trạng thái thành BANNED
```
