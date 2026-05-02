# Thư mục Interceptors

Thư mục này chứa các Interceptor được sử dụng trong ứng dụng để can thiệp, xử lý các luồng request (yêu cầu) đi vào và response (phản hồi) đi ra.

## Cấu trúc

- `transform.interceptor.ts`: Tự động chuyển đổi định dạng dữ liệu phản hồi (response) thành một cấu trúc chuẩn và đồng nhất cho toàn bộ hệ thống.
- `response.decorator.ts`: Decorator tùy chỉnh dùng để gán thêm siêu dữ liệu (metadata) cho response (nếu có).

## Cách sử dụng

### TransformInterceptor

```typescript
// Áp dụng Global cho toàn bộ các route trong ứng dụng (thường đặt ở main.ts)
app.useGlobalInterceptors(new TransformInterceptor());

// Áp dụng riêng cho một Controller cụ thể
@UseInterceptors(TransformInterceptor)
export class MyController {}
```