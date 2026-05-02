# Thư mục Repositories (Infrastructure)

Nơi triển khai các logic thao tác với Database thực tế (MongoDB/Mongoose).

## Cấu trúc

- `user.repository.ts`: Implement interface `IUserRepository`, chuyển đổi giữa `UserDocument` (DB) và `UserEntity` (Domain).

## Cách sử dụng

```typescript
// Trong Use Case, Inject thông qua interface token
@Inject(USER_REPOSITORY_TOKEN)
private readonly userRepository: IUserRepository
```
