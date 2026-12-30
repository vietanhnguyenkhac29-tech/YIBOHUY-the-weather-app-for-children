# Yibohuy — Dự Báo Thời Tiết & Học Khí Tượng

> Website dự báo thời tiết thân thiện, chuẩn xác theo múi giờ và thời gian đo thực tế của nguồn khí tượng quốc tế, hỗ trợ PWA trên máy tính và điện thoại.

## Tính năng chính
- **Thời tiết hiện tại chính xác**: Hiển thị nhiệt độ, cảm giác thực, độ ẩm, tốc độ & hướng gió, gió giật, áp suất mực biển (`hPa`), tầm nhìn xa, độ phủ mây, lượng mưa và chỉ số UV kèm mức cảnh báo.
- **Thời gian đo minh bạch**: Hiển thị rõ giờ cập nhật theo **múi giờ địa phương của thành phố**, chu kỳ cập nhật và nguồn dữ liệu (**Open-Meteo** — tổng hợp từ ECMWF, GFS, JMA, DWD/ICON), kèm nút **Làm mới**.
- **Tìm kiếm thông minh**: Hỗ trợ tiếng Việt có dấu và tên gọi phổ biến (ví dụ: *Hà Nội*, *Sài Gòn* → *TP. Hồ Chí Minh*, *Đà Nẵng*, *Huế*, *Đà Lạt*, *Tokyo*, *London*, *Paris*…).
- **Dự báo từng giờ (24 giờ tới)**: Canh đúng theo giờ địa phương (`current.time`) và tự động đổi biểu tượng ngày/đêm (`is_day`).
- **Dự báo 5 ngày**: Hiển thị khoảng nhiệt độ cao/thấp và xác suất mưa cao nhất trong ngày.
- **Học Thời Tiết & Quiz**: 8 thẻ kiến thức khí tượng dạng modal, sơ đồ vòng tuần hoàn nước trực quan và bộ câu hỏi trắc nghiệm 8 câu.
- **PWA & Responsive**: Tương thích mượt mà trên desktop, tablet, điện thoại (dọc/ngang) và có thể cài làm ứng dụng web.

## Nguồn dữ liệu & công nghệ
- HTML, CSS, JavaScript thuần (không cần API key).
- [Open-Meteo Forecast API](https://open-meteo.com/) & Geocoding API.
- Service Worker (`sw.js`) cache tài nguyên tĩnh và luôn tải dữ liệu thời tiết trực tiếp từ mạng.

## Bảo mật & quyền riêng tư
- Không thu thập thông tin cá nhân, không yêu cầu đăng nhập.
- Escape toàn bộ dữ liệu động trước khi render HTML.

## Chạy cục bộ
Chạy bằng bất kỳ static server nào tại thư mục gốc repository (ví dụ `python -m http.server 8765`), sau đó mở `http://localhost:8765/`.
