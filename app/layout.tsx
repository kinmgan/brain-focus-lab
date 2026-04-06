import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brain Focus Lab - Đánh giá Sương mù trí não",
  description: "Làm bài đánh giá 5 câu hỏi để khám phá mức độ tập trung của bạn và nhận chuỗi bài học 7 ngày thiết lập lại sự tập trung.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="antialiased">{children}</body>
    </html>
  );
}
