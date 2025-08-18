# AI-Chabox-FE

## Phát triển với Docker Compose

### 1. Khởi động môi trường phát triển

Chạy lệnh sau để build và khởi động container ở chế độ nền:

```powershell
docker compose up -d
```

- Ứng dụng Next.js sẽ chạy ở port 3000 (http://localhost:3000).
- Mã nguồn được đồng bộ giữa máy host và container qua volume.

### 2. Theo dõi và tự động đồng bộ/thực thi khi thay đổi mã nguồn

Sử dụng lệnh sau để theo dõi thay đổi file và thực hiện các hành động (sync, rebuild) đã cấu hình trong `docker-compose.yml`:

```powershell
docker compose watch --no-up
```

- Khi bạn thay đổi file trong thư mục dự án, Docker Compose sẽ tự động đồng bộ hoặc rebuild container theo cấu hình `develop.watch`.
- Lệnh này không tự khởi động container, chỉ theo dõi và thực thi các hành động khi có thay đổi.

### 3. Dừng môi trường phát triển

```powershell
docker compose down
```

## Lưu ý

- Đảm bảo Docker Desktop và Docker Compose phiên bản >= 2.20 để sử dụng tính năng `develop.watch`.
- Nếu gặp lỗi quyền hoặc không đồng bộ, kiểm tra lại cấu hình volume trong `docker-compose.yml` và quyền thư mục dự án.

---

**Tài liệu tham khảo:**

- [Docker Compose Develop](https://docs.docker.com/compose/compose-file/develop/)
- [Next.js Development with Docker](https://nextjs.org/docs/deployment#docker)
