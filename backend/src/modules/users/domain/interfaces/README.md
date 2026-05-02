# Thư mục Interfaces

Chứa các Interfaces định nghĩa hợp đồng (contract) giao tiếp giữa các layer (ví dụ: Dependency Inversion cho Repository).

## Cấu trúc

- Chứa các file `.ts` liên quan đến interfaces.
- `index.ts`: Nơi export (Barrel pattern) các thành phần.

## Cách sử dụng

```typescript
export interface IRepository {
  findById(id: string): Promise<any>;
}
```
