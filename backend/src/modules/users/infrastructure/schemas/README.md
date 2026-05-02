# Thư mục Schemas (Infrastructure)

Chứa định nghĩa cấu trúc bảng (Collections) cho Database MongoDB.

## Cấu trúc

- `user.schema.ts`: Định nghĩa các field, type, và constraint bằng `@nestjs/mongoose`.

## Cách sử dụng

```typescript
// Khai báo trong UsersModule
MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])
```
