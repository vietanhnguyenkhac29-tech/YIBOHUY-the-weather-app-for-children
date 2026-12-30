# Yibohuy v1.0.2 — Dự Báo Thời Tiết & Học Khí Tượng

> Ứng dụng web dự báo thời tiết tươi vui, mềm mại, thân thiện với trẻ em và gia đình — cập nhật đủ **34 tỉnh, thành phố Việt Nam** (theo Nghị quyết 202/2025/QH15), **18 thành phố quốc tế**, thời gian đo thực tế và góc học khí tượng đa dạng.

## Tính năng nổi bật (v1.0.2)
- **Giao diện pastel sinh động, êm mắt**: Phối màu bầu trời, nắng vàng dịu, bạc hà, oải hương và đào; chuyển động lò xo mềm mại, thẻ thời tiết tự đổi sắc thái nhẹ theo nắng/mưa/dông/đêm.
- **Đủ 34 tỉnh, thành phố Việt Nam (2025)**: Chia theo 3 miền (*Miền Bắc 15 · Miền Trung & Tây Nguyên 11 · Miền Nam 8*), ghi chú rõ các tỉnh đã sáp nhập và hỗ trợ tìm ngay cả bằng **tên tỉnh cũ** (ví dụ: *Bình Dương*, *Hải Dương*, *Quảng Nam*, *Sài Gòn*, *Nam Định*, *Kiên Giang*…).
- **18 thành phố quốc tế**: Sắp xếp theo châu lục (Châu Á, Châu Âu, Châu Mỹ, Châu Đại Dương) cùng gợi ý tìm kiếm tức thì.
- **Số liệu thật & đúng múi giờ**: Hiển thị thời gian đo (`current.time`) theo đúng múi giờ địa phương, chu kỳ cập nhật, nguồn **Open-Meteo** (ECMWF, GFS, JMA, DWD/ICON), áp suất mực biển (`hPa`), gió giật, tầm nhìn xa, độ phủ mây, lượng mưa, chỉ số UV kèm mức độ và icon ngày/đêm chuẩn xác.
- **Học Thời Tiết mở rộng**: **16 chủ đề** chia 4 nhóm lọc (*Hằng ngày, Hiện tượng mạnh, Khí hậu & Khoa học, An toàn cho bé*), **4 dụng cụ đo thời tiết**, vòng tuần hoàn nước trực quan và **Quiz 16 câu** (chế độ *8 câu nhanh* / *Thử thách 16 câu*, thanh tiến độ và chuỗi trả lời đúng).
- **PWA & Responsive**: Tương thích mượt trên desktop, tablet, mobile dọc và ngang; Service Worker `yibohuy-v4` cache tài nguyên tĩnh, dữ liệu thời tiết luôn tải mới từ mạng.

## Nguồn dữ liệu & công nghệ
- HTML, CSS, JavaScript thuần (không cần API key).
- [Open-Meteo Forecast API](https://open-meteo.com/) & Geocoding API.

## Chạy cục bộ
Chạy bằng bất kỳ static server nào tại thư mục gốc repository (ví dụ `python -m http.server 8766`), sau đó mở `http://localhost:8766/`.
