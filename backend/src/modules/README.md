# Feature Modules

## Công dụng
Thư mục `modules` là trái tim của hệ thống. Nó chứa toàn bộ các **Module Nghiệp Vụ (Feature Modules)**. 
Dự án áp dụng kiến trúc **Modular Monolith** kết hợp với **Clean Architecture / Domain-Driven Design (DDD)**. Mỗi module được thiết kế độc lập, lỏng lẻo (loose coupling) và dễ dàng tách ra thành Microservice sau này nếu cần.

## Các Module hiện có
- **`users/`**: Quản lý thông tin tài khoản Người dùng.
- **`auth/`**: Xử lý việc xác thực, cấp phát token (JWT).
