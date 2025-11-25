# Lưu Dịch TOEIC

Ứng dụng web đọc bài lưu dịch TOEIC với hỗ trợ PWA (Progressive Web App) để sử dụng trên mobile.

## Tính năng

- ✅ Đọc các bài lưu dịch TOEIC từ Part 5, 6, 7
- ✅ Giao diện responsive, thân thiện với mobile
- ✅ Tự động ngắt dòng cho bài đọc
- ✅ Hỗ trợ PWA - có thể cài đặt như ứng dụng trên điện thoại
- ✅ Giao diện màu xám dễ nhìn
- ✅ Điều hướng giữa các bài học
- ✅ Trang tổng hợp tất cả bài học

## Cài đặt

```bash
npm install
```

## Chạy ứng dụng

### Development mode
```bash
npm run dev
```

Mở trình duyệt và truy cập: http://localhost:5173/

### Build cho production
```bash
npm run build
```

### Preview bản build
```bash
npm run preview
```

## Cài đặt PWA trên điện thoại

1. Mở ứng dụng trên trình duyệt mobile (Chrome/Safari)
2. Truy cập vào menu trình duyệt
3. Chọn "Add to Home Screen" hoặc "Thêm vào màn hình chính"
4. Ứng dụng sẽ được cài đặt và có thể sử dụng như một app thông thường

## Cấu trúc thư mục

```
src/
  ├── components/       # Các component React
  │   ├── LessonList.tsx    # Trang danh sách bài học
  │   ├── LessonDetail.tsx  # Trang chi tiết bài học
  │   └── *.css             # Styles cho components
  ├── data/            # Dữ liệu và logic load bài học
  ├── types.ts         # TypeScript type definitions
  ├── App.tsx          # Component chính
  └── main.tsx         # Entry point

public/
  └── luudichtoeic/    # Các file bài học (.txt)
```

## Công nghệ sử dụng

- ⚛️ React 19
- 🎨 TypeScript
- 🚀 Vite
- 🧭 React Router
- 📱 PWA (vite-plugin-pwa)
- 🎨 CSS3 với responsive design

## License

MIT
