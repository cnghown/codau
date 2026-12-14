# Kết nối lời chúc và chữ ký với database

Hai trang dùng chung một dự án Supabase nhưng lưu theo mã thiệp riêng. API nằm trong `api/` và được Vercel chạy khi khách gửi hoặc tải dữ liệu.

## 1. Tạo bảng dữ liệu

1. Tạo một project Supabase.
2. Mở **SQL Editor**, dán và chạy toàn bộ `backend-schema.sql`.
3. Trong **Project Settings → API Keys**, lấy Project URL và **Secret key** (`sb_secret_...`). Chỉ dùng key này trong biến môi trường Vercel; tuyệt đối không đưa key vào HTML/JavaScript hoặc commit vào Git. Có thể dùng legacy `service_role` key nếu project chưa có Secret key.

## 2. Thêm biến môi trường vào cả hai project Vercel

Trong **Settings → Environment Variables**, thêm:

| Tên | Giá trị |
| --- | --- |
| `SUPABASE_URL` | Project URL trong Supabase |
| `SUPABASE_SECRET_KEY` | Secret key (`sb_secret_...`) trong Supabase; nếu dùng legacy key thì đặt `SUPABASE_SERVICE_ROLE_KEY` |
| `INVITATION_ID` | `chure-ninh` cho project `Thiep_Cuoi`; `codau-phuong` cho project `Thiep_Cuoi_nhaGai` |

Sau đó redeploy từng project. Mỗi project phải trỏ **Root Directory** tới đúng thư mục thiệp của nó.

## 3. Kiểm tra sau khi cấu hình

- `https://<domain>/api/messages` trả JSON với `status: "ok"`.
- `https://<domain>/api/signatures?userCard=nhatrai` (hoặc `nhagai`) trả về một mảng JSON.
- Mở `https://<domain>/admin` để xem và xóa lời chúc, chữ ký; trang này không yêu cầu mật khẩu.
- Gửi thử một lời chúc và chữ ký; cả hai phải xuất hiện lại khi mở link trên thiết bị khác.

Nếu API báo chưa cấu hình, kiểm tra đủ ba biến môi trường backend và redeploy. Dữ liệu đã lưu trong `localStorage` ở trình duyệt khách trước đây không tự chuyển lên database.

Trang `/admin` công khai: bất kỳ ai biết đường dẫn đều xem hoặc xóa được lời chúc riêng và chữ ký. Nút “Chỉ cô dâu, chú rể” chỉ ẩn lời chúc khỏi danh sách công khai; nó không xác minh danh tính người xem trang quản lý.
