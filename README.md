# Tenka ARAM Relay Server (Render Web Service)

Máy chủ trung gian WebSocket (`wss://`) dành cho chế độ **Server Render (WSS)** trong dự án LoL ARAM. Cả **Chủ phòng** và **Người tham gia** đều kết nối với vai trò client tới máy chủ này (không cần mở port, không bị chặn NAT/4G, không cần TURN).

## Cấu hình khi tạo Web Service trên Render

1. Đẩy thư mục `relay-server/` lên GitHub (có thể tạo repo riêng chỉ chứa các file trong `relay-server/`, hoặc đẩy cả repo lớn rồi điền **Root Directory** = `relay-server`).
2. Vào [Render Dashboard → New Web Service](https://dashboard.render.com/web/new), chọn repo GitHub vừa tạo.
3. Chọn thông số:
   - **Language**: `Node`
   - **Root Directory**: để trống (nếu repo chỉ chứa `relay-server`), hoặc điền `relay-server` (nếu đẩy cả dự án)
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path** (tùy chọn trong Advanced): `/health`
   - **Instance Type**: `Free` (hoặc gói trả phí nếu muốn không bị ngủ đông sau 15 phút)
4. Sau khi Deploy xong, Render sẽ cấp đường dẫn dạng:
   `https://ten-service-cua-ban.onrender.com`
5. Kiểm tra nhanh bằng cách mở `https://ten-service-cua-ban.onrender.com/health` — trả về `{"ok":true,"service":"tenka-aram-relay",...}` là thành công.

## Kết nối trong game

- **Cách 1 (gắn mặc định cho mọi người chơi):** Mở `config.php` và điền:
  ```php
  define('ONLINE_RELAY_URL', 'https://ten-service-cua-ban.onrender.com');
  ```
- **Cách 2 (nhập trực tiếp trong sảnh):** Vào **Chơi mạng** → chọn **Server Render (WSS)** → dán URL Render vào ô **URL Server Render** → bấm **Đo lại** → **Tạo phòng** / **Nhập mã mời**.

> **Lưu ý gói Free của Render:** Nếu không có ai kết nối quá 15 phút, Render sẽ tạm ngủ dịch vụ và mất khoảng 20–50 giây để khởi động lại ở lần đầu bấm **Đo lại** hoặc **Tạo phòng**.
