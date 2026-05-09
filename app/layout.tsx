import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "追风童话故事集",
    template: "%s | 追风童话故事集"
  },
  description: "格林、安徒生与一千零一夜的双语文本阅读站。",
  icons: {
    icon: "/brand/favicon.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
