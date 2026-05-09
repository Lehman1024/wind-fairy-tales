import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wind Fairy Tales",
  description: "A bilingual fairy-tale text review site for Andersen and Grimm stories.",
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
