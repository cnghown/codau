# Thiệp cưới VĂN NINH & THU PHƯƠNG — bản sao (source tĩnh)

Bản copy y hệt trang gốc, đã tách khỏi máy chủ của họ. Toàn bộ ảnh / font / âm thanh / hiệu ứng
nằm trong gói này, không phụ thuộc mạng ngoài.

## Chạy thử trên máy

```bash
cd thiep-copy-src
python3 -m http.server 8080
# mở http://localhost:8080
```

Hoặc upload nguyên thư mục lên hosting tĩnh bất kỳ (Nginx, Apache, Netlify, Vercel, GitHub Pages…)
— không cần build, không cần Node.

Lưu ý: KHÔNG mở trực tiếp file `index.html` bằng `file://` (trình duyệt chặn tải asset).
Phải chạy qua http server.

## Cấu trúc

```
index.html            trang vào (mở ra page.html bên trong)
page.html             toàn bộ nội dung thiệp (~1 MB, dựng bằng builder)
image/                ảnh cưới, thumbnail, ảnh nền
assets/
  css, js             style + script của builder
  image               ảnh dùng trong section
  effect              hiệu ứng (cánh bướm, hạt sáng…)
  font, webfonts      font chữ
fonts-g/              font Google lưu sẵn (không gọi mạng ngoài)
function/
  calendar/           nút thêm vào lịch
  code/               phần quét mã / mã mời
  signature/          ký tên + get_signatures.php (cần PHP)
```

## Sửa nội dung

- **Chữ, tên, ngày giờ, địa điểm**: sửa trong `page.html` (grep chuỗi cần đổi).
- **Ảnh**: thay file tương ứng trong `image/` (giữ nguyên tên) là xong.
- **Nhạc nền**: file audio trong `assets/`.
- **Font**: đã lưu local trong `fonts-g/` và `assets/font/`.

## Một điểm đã xử lý

Trang gốc có đoạn script kiểm tra tên miền — chạy ở domain khác là tự đá về trang chủ của họ.
Đoạn đó đã được gỡ, bản này chạy độc lập ở bất kỳ đâu.

## Chữ ký và lời chúc

Hai chức năng này dùng Vercel Functions trong `api/` và database Supabase. Làm theo
`BACKEND_SETUP.md` để tạo bảng và thêm biến môi trường vào project Vercel. Nếu chưa cấu hình
database, API sẽ báo lỗi cấu hình thay vì lưu giả vào trình duyệt khách.
