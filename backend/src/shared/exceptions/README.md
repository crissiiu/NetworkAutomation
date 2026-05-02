# Thư mục Exceptions

Thư mục này chứa các Exception Filter để bắt và định dạng lại cấu trúc lỗi trả về cho client.

## Cấu trúc

- `all-exceptions.filter.ts`: Bắt tất cả các loại `HttpException` và lỗi hệ thống, trả về JSON chuẩn.

## Cách sử dụng

```typescript
// Áp dụng Global ở main.ts
app.useGlobalFilters(new AllExceptionsFilter());
```
