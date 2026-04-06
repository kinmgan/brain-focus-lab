# Brain Focus Lab

Landing Page thông minh thu thập email cho chuỗi bản tin Tâm lý học hành vi.

## Tính năng chính

- **Quiz đánh giá 5 câu hỏi**: Đánh giá mức độ "Sương mù trí não" (Brain Fog) dựa trên thang đo tâm lý học chuẩn
- **One-question-per-screen**: Hiển thị từng câu hỏi một với thanh tiến trình
- **Tích hợp Brevo API**: Tự động thêm email vào danh sách và gửi email chào mừng
- **Chuỗi 7 bài học**: Nội dung dựa trên tâm lý học hành vi đã được kiểm chứng

## Cấu trúc dự án

```
brain-focus-lab/
├── app/
│   ├── api/
│   │   └── subscribe/
│   │       └── route.ts      # API endpoint xử lý đăng ký
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Trang chủ
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # UI components (Button, Input, Progress)
│   └── quiz/
│       ├── QuizData.ts       # Dữ liệu câu hỏi
│       └── QuizContainer.tsx # Quiz component chính
├── lib/
│   └── utils.ts              # Utility functions
├── .env.local                # Biến môi trường (local)
├── .env.example              # Mẫu biến môi trường
├── next.config.js            # Next.js config
├── tailwind.config.js        # Tailwind CSS config
└── package.json
```



### Bước 3: Deploy

1. Click "Deploy"
2. Chờ quá trình build hoàn tất
3. Truy cập URL được cung cấp

## API Endpoint

### POST /api/subscribe

**Request Body:**
```json
{
  "email": "user@example.com",
  "score": 8,
  "answers": [2, 1, 2, 1, 2]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Đăng ký thành công! Bài học đầu tiên đã được gửi đến email của bạn."
}
```

## Luồng hoạt động

1. Ngườii dùng truy cập landing page
2. Làm bài quiz 5 câu hỏi (thang đo Likert 4 mức độ)
3. Sau câu 5, hiển thị màn hình "Đang phân tích" trong 2 giây
4. Hiển thị form nhập email để nhận kết quả
5. Khi submit, API sẽ:
   - Thêm email vào danh sách Brevo
   - Gửi email chào mừng với Bài học số 1
6. Hiển thị màn hình thành công

## Công nghệ sử dụng

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **Animation**: Framer Motion
- **Email Service**: Brevo API

## Phát triển local

```bash
# Cài đặt dependencies
npm install

# Chạy dev server
npm run dev

# Build
npm run build
```

## Thay đổi Sender

Để thay đổi thông tin ngườii gửi, cập nhật các biến môi trường:
- `SENDER_EMAIL`: Email ngườii gửi
- `SENDER_NAME`: Tên hiển thị

**Lưu ý**: Email sender phải được xác minh trong Brevo Dashboard trước khi sử dụng.

## Bảo mật

- API Key được lưu trong Environment Variables, không expose ra client
- Email validation trước khi gửi đến Brevo
- XSS protection qua React's built-in escaping

## License

MIT
