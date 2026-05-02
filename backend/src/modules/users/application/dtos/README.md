# Thư mục Dtos

Chứa Data Transfer Objects (DTO) để validate và chuyển đổi dữ liệu đầu vào (Payload) từ phía Client.

## Cấu trúc

- Chứa các file `.ts` liên quan đến dtos.
- `index.ts`: Nơi export (Barrel pattern) các thành phần.

## Cách sử dụng

```typescript
import { IsString } from 'class-validator';
export class ExampleDto {
  @IsString()
  field: string;
}
```
