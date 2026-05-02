# Auth Module

## Công dụng
Thực hiện các nghiệp vụ xác thực (Authentication) và phân quyền (Authorization) cốt lõi của toàn hệ thống.

## Cách xây dựng
- Hoạt động phối hợp với **UsersModule** để lấy thông tin tài khoản và kiểm tra trạng thái kích hoạt (`isActive()`).
- Ứng dụng thuật toán Hash của `bcrypt` để so sánh mật khẩu mã hóa.
- Quản lý quá trình cấp phát **Access Token** thông qua thư viện `@nestjs/jwt`.

## Use Cases chính
- `RegisterUseCase`: Đăng ký tài khoản mới.
- `LoginUseCase`: Kiểm tra thông tin đăng nhập và cấp JWT Token.
- `ForgotPasswordUseCase`: Xử lý sinh token reset mật khẩu.
