import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "Ôn luyện AI or Behind — Gmetrix Generative AI Foundations",
  description: "Web app ôn luyện cho học sinh THPT thi AI or Behind vòng cấp cơ sở. Bài học Domain 1–4, trắc nghiệm 30 câu luyện tập, workshop cải tiến prompt 2 vòng.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
