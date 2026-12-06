<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Đang chuyển hướng...</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f6f8;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
      text-align: center;
      color: #333;
    }
    .box {
      background: #fff;
      padding: 32px 40px;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
      max-width: 420px;
      width: 90%;
    }
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid #e0e0e0;
      border-top: 4px solid #007bff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 16px;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .error-box {
      display: none;
    }
    .error-box h2 {
      color: #d93025;
      margin-bottom: 10px;
    }
    .btn {
      margin-top: 16px;
      padding: 10px 20px;
      background: #007bff;
      color: #fff;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
    }
    .btn:hover {
      background: #0056b3;
    }
  </style>
</head>
<body>

  <div class="box" id="loading">
    <div class="spinner"></div>
    <p>Đang kết nối đến máy chủ...</p>
  </div>

  <div class="box error-box" id="error">
    <h2>Server tạm thời đóng cửa</h2>
    <p>Hệ thống hiện không thể truy cập. Vui lòng quay lại sau.</p>
    <button class="btn" onclick="checkAndRedirect()">Thử lại</button>
  </div>

  <script>
    // Thay đường dẫn web bạn muốn chuyển hướng tại đây
    const TARGET_URL = "https://classified-acknowledge-korean-printing.trycloudflare.com";
    // Thời gian chờ tối đa (mili giây) trước khi báo lỗi
    const TIMEOUT_MS = 5000;

    async function checkAndRedirect() {
      const loadingEl = document.getElementById("loading");
      const errorEl = document.getElementById("error");

      loadingEl.style.display = "block";
      errorEl.style.display = "none";

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

      try {
        // Dùng no-cors để kiểm tra server có phản hồi không
        await fetch(TARGET_URL, {
          mode: "no-cors",
          cache: "no-store",
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        // Server sống -> Chuyển hướng
        window.location.replace(TARGET_URL);
      } catch (err) {
        clearTimeout(timeoutId);
        // Server sập, sai tên miền hoặc quá thời gian chờ -> Báo lỗi
        loadingEl.style.display = "none";
        errorEl.style.display = "block";
      }
    }

    // Tự động chạy khi mở trang
    checkAndRedirect();
  </script>

</body>
</html>