# Thư mục Logger

Thư mục này chứa custom logger thay thế cho logger mặc định của NestJS.

## Cấu trúc

- `logger.service.ts`: Kế thừa `ConsoleLogger` và cung cấp định dạng log tùy chỉnh.

## Cách sử dụng

```typescript
// Cấu hình ở main.ts
const logger = app.get(AppLogger);
app.useLogger(logger);

// Trong service
constructor(private readonly logger: AppLogger) {}
this.logger.log('Hello World');
```
