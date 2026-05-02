# Thư mục Enums

Thư mục chứa các Enum Typescript được dùng chung giữa các modules.

## Cấu trúc

- `role.enum.ts`: Định nghĩa phân quyền (ADMIN, USER).
- `user-status.enum.ts`: Định nghĩa trạng thái tài khoản (ACTIVE, INACTIVE, BANNED).

## Cách sử dụng

```typescript
import { Role } from '@shared/enums/role.enum';

if (user.role === Role.ADMIN) { // Do something }
```
