# Shared Module

## Công dụng
Thư mục `shared` là nơi chứa các thành phần có thể được **tái sử dụng (reusable)** ở bất kỳ đâu trong toàn bộ dự án. Những logic tại đây tuyệt đối không được phép phụ thuộc ngược lại vào các module nghiệp vụ (Feature modules).

## Cấu trúc và Cách xây dựng
- **`enums/`**: Chứa các Enum dùng chung cho nhiều module (ví dụ: `Role` dùng cho cả Users và phân quyền ở Auth, `UserStatus`).
- **`exceptions/`**: Chứa các Exception Filters (như `all-exceptions.filter.ts`) để bắt toàn bộ các lỗi ném ra trong quá trình chạy ứng dụng và chuẩn hóa JSON trả về cho Client.
- **`interceptors/`**: Chứa NestJS Interceptors (như `transform.interceptor.ts`) dùng để chặn (intercept) kết quả trả về thành công và bọc nó vào cấu trúc chuẩn `{ statusCode, message, data }`.
- **`logger/`**: Chứa class `AppLogger` ghi đè lại Logger mặc định của NestJS, cho phép custom format khi in log ra console hoặc file.
