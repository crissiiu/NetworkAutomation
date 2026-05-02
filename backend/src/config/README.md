# Thư mục Config

Thư mục này chịu trách nhiệm thiết lập và quản lý cấu hình toàn cục (như biến môi trường, kết nối database).

## Cấu trúc

- `configuration.ts`: Đọc và parse các biến từ `.env`.
- `database.module.ts`: Thiết lập module kết nối MongoDB với Mongoose.

## Cách sử dụng

```typescript
import { ConfigService } from '@nestjs/config';

constructor(private configService: ConfigService) {}
const port = this.configService.get<number>('port');
```
