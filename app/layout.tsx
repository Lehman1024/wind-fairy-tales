/**
 * Root document shell with metadata and pre-hydration theme initialization.
 *
 * @author Lehman+AI
 * @site https://www.lehman.top
 * @since 2026/08/25 11:50
 */

import type { Metadata } from "next";
import "./globals.css";

const themeScript = `
  try {
    const nightMode = window.localStorage.getItem("wind-fairy-tales-theme") === "night";
    document.documentElement.classList.toggle("page--night", nightMode);
    document.documentElement.style.colorScheme = nightMode ? "dark" : "light";
  } catch {
    document.documentElement.classList.remove("page--night");
    document.documentElement.style.colorScheme = "light";
  }
`;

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
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} id="theme-initializer" />
      </head>
      <body>{children}</body>
    </html>
  );
}
