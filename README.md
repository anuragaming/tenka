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
5. Kiểm tra nhanh bằng cách mở:
   - `https://tenka.onrender.com/health` → `{"ok":true,"service":"tenka-aram-dedicated","version":3,"serverAuth":true,...}`
   - `https://tenka.onrender.com/rooms` → danh sách phòng công khai đang mở.

## Kiến trúc Dedicated Server v3 (Server chịu 100% trách nhiệm trận đấu)

- **Chủ phòng = Khách (100% bình đẳng):** Toàn bộ mô phỏng vật lý, di chuyển NavGrid, 4 tướng (Yasuo, Soraka, LeBlanc, Lee Sin), 200+ lõi ARAM: Hỗn Loạn, lính, trụ, cửa hàng, sát thương, kết quả thắng/thua đều chạy trực tiếp trên **Server Render (`relay-server/sim/DedicatedMatch.js`)** ở nhịp **25 Hz** trong sandbox cô lập cho từng phòng.
- **Giảm một nửa độ trễ cho Khách:** Cả Chủ phòng lẫn Khách đều gửi thao tác trực tiếp lên Render (**1 hop duy nhất**) và nhận snapshot trực tiếp từ Render — không còn tình trạng Chủ phòng 0 ms còn Khách chịu 2 hop qua máy Chủ phòng hay bị ảnh hưởng khi Chủ phòng đổi tab / rớt mạng!
- **Đóng gói tự chứa (`relay-server/sim/`):** Chứa sẵn mã mô phỏng + dữ liệu nhẹ (~4.3 MB, không kèm texture/mapgeo/audio). Khi cập nhật game trên máy, chạy `php relay-server/sync-sim.php` rồi push `relay-server/` lên GitHub để Render tự deploy.
- **Đầy đủ quản lý phòng & sảnh:** Danh sách phòng trực tiếp (`GET /rooms` + `watch-rooms`), tạo/cấu hình phòng, quyền tham gia (`Công khai` / `Chỉ mã mời` / `Khóa`), mật khẩu xác thực phía server, giới hạn số người (`1v1` đến `5v5`), đuổi (`kick`) / cấm (`ban`), tự chuyển quyền chủ phòng khi rời sảnh, và chat phòng có lưu lịch sử.

## Kết nối trong game

- **Cách 1 (gắn mặc định cho mọi người chơi):** Mở `config.php` và điền:
  ```php
  define('ONLINE_RELAY_URL', 'https://ten-service-cua-ban.onrender.com');
  ```
- **Cách 2 (nhập trực tiếp trong sảnh):** Vào **Chơi mạng** → chọn **Server Render (WSS)** → dán URL Render vào ô **URL Server Render** → bấm **Đo lại** → **Tạo phòng** / **Nhập mã mời**.

> **Lưu ý gói Free của Render:** Nếu không có ai kết nối quá 15 phút, Render sẽ tạm ngủ dịch vụ và mất khoảng 20–50 giây để khởi động lại ở lần đầu bấm **Đo lại** hoặc **Tạo phòng**.
