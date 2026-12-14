# Bơ Blazer 2hand — Telegram Mini App

Một cửa hàng mẫu dạng website tĩnh, tối ưu điện thoại và có tích hợp Telegram Mini Apps SDK. Không cần cài Node.js để chạy bản demo.

## Có gì trong dự án?
- Trang chủ phong cách boutique màu kem / be / đen.
- Danh mục, tìm kiếm, sản phẩm mẫu.
- Trang chi tiết sản phẩm, chọn size.
- Giỏ hàng tăng / giảm / xóa, lưu trong trình duyệt.
- Form nhận tên, số điện thoại, địa chỉ, ghi chú.
- Mở Telegram với nội dung đơn hàng đã điền.
- Đọc Telegram WebApp SDK (`window.Telegram.WebApp`) và gọi `ready()`, `expand()`.
- Có thể gửi `sendData()` khi bot mở Mini App theo kiểu phù hợp.

## Bắt đầu nhanh
1. Giải nén ZIP.
2. Mở `products.js` để sửa sản phẩm mẫu: tên, giá, size, tình trạng, số lượng, ảnh.
3. Mở `app.js`, tìm `SHOP_CONFIG.telegramUsername` và thay `YOUR_SHOP_USERNAME` bằng username bot/shop của bạn (không có @).
4. Đưa toàn bộ nội dung thư mục này lên một dịch vụ hosting HTTPS như Vercel.

## Deploy bằng GitHub + Vercel (cách ổn định)
1. Tạo tài khoản GitHub tại https://github.com
2. Tạo repository mới, ví dụ `bo-blazer-mini-app`.
3. Upload các file `index.html`, `styles.css`, `products.js`, `app.js` lên repository (đặt ở thư mục gốc).
4. Tạo tài khoản Vercel tại https://vercel.com và chọn Add New → Project.
5. Import repository GitHub vừa tạo.
6. Framework Preset chọn `Other`; Build Command và Output Directory để trống hoặc theo mặc định static. Nhấn Deploy.
7. Sau khi deploy, sao chép URL HTTPS do Vercel cấp.

## Kết nối BotFather
1. Mở https://t.me/BotFather
2. Gửi `/mybots` → chọn bot.
3. Vào Bot Settings / Configure Mini App (hoặc Main App, tùy giao diện).
4. Thiết lập URL là URL HTTPS từ Vercel.
5. Cấu hình nút Menu Button / Main Mini App nếu muốn khách mở app từ hồ sơ bot.

Lưu ý: BotFather chỉ cấu hình điểm mở Mini App. Muốn gửi đơn tự động về bot qua `sendData()` trong mọi kiểu mở, cần một bot backend nhận `web_app_data` và phản hồi đơn. Bản mẫu hiện tại có phương án dự phòng mở Telegram chat với nội dung đơn đã điền. Hãy kiểm tra username bot và trải nghiệm mở trên điện thoại.

## Chỉnh sửa sản phẩm
Mở `products.js`. Mỗi sản phẩm có dạng:
```js
{
  id: "BB009",
  name: "Blazer xanh rêu",
  category: "Blazer nữ",
  price: 299000,
  size: ["S", "M"],
  condition: "Rất tốt",
  stock: 1,
  isNew: true,
  description: "Mô tả sản phẩm...",
  image: "https://.../anh-san-pham.jpg"
}
```
- `price`: số tiền VND, ví dụ `299000`.
- `stock`: số lượng có thể bán. Hàng độc bản nên để `1`; hết hàng đặt `0`.
- `category`: `Blazer nữ`, `Vest`, `Áo khoác` hoặc `Hàng mới về` (danh mục Hàng mới về được lọc theo `isNew: true`).
- `image`: URL ảnh công khai. Có thể dùng URL ảnh sản phẩm của shop.

## Lưu ý trước khi bán thật
- Sản phẩm mẫu và ảnh mẫu chỉ để minh họa. Thay bằng ảnh, giá và tình trạng thực tế của shop.
- Giỏ hàng lưu ở thiết bị người mua; bản mẫu chưa có cơ sở dữ liệu dùng chung, quản trị đơn, đồng bộ tồn kho hoặc bảo vệ chống đặt trùng.
- Không đưa bot token vào frontend hoặc repository.
- Chưa có thanh toán trực tuyến. Shop xác nhận đơn và phí ship thủ công.
- Nếu cần nhận đơn tự động, quản lý kho và thông báo cho shop, cần thêm backend + database + Telegram Bot API. Không gửi bot token cho người lạ hoặc dán vào mã nguồn công khai.

## Kiểm tra
- Mở URL HTTPS trên điện thoại.
- Kiểm tra danh mục, tìm kiếm, xem sản phẩm, chọn size.
- Thêm nhiều sản phẩm vào giỏ, tăng giảm và xóa.
- Điền form đặt hàng và kiểm tra nội dung được mở trong Telegram.
- Mở thử trong Telegram Mini App để kiểm tra vùng an toàn, nút quay lại và trải nghiệm trên thiết bị thực.
