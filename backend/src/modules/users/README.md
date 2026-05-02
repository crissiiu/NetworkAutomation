# Users Module

## Công dụng
Đảm nhiệm các nghiệp vụ liên quan đến quản trị thông tin Người dùng, trạng thái kích hoạt, phân quyền, v.v.

## Kiến trúc (Clean Architecture)
Module này được chia theo 3 layer chính để tách biệt logic nghiệp vụ khỏi kỹ thuật hệ thống:

1. **`domain/` (Tầng Lõi - Core)**:
   - `entities/`: Chứa `UserEntity` thuần Typescript. Các Business Rules (như check user active, ban user) nằm trong class này. Không chứa các thư viện DB.
   - `interfaces/`: Định nghĩa các khuôn mẫu giao tiếp, ví dụ `IUserRepository`. Application Layer chỉ cần biết Interface này mà không cần quan tâm đang dùng DB gì.

2. **`application/` (Tầng Ứng Dụng)**:
   - `use-cases/`: Chứa các luồng logic (Create, Update, Get User). Tầng này sẽ điều phối Entity và Repository.
   - `dtos/`: Các Data Transfer Object định nghĩa kiểu dữ liệu truyền vào từ bên ngoài, dùng kèm `class-validator`.

3. **`infrastructure/` (Tầng Hạ Tầng)**:
   - Chứa code giao tiếp thực tế với Database (MongoDB).
   - `schemas/`: Định nghĩa Mongoose Schema.
   - `repositories/`: Hiện thực hóa (implement) cái `IUserRepository` nằm ở tầng Domain bằng các câu lệnh của Mongoose.
