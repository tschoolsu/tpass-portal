import type { Metadata } from "next";
// 字型一律從 npm 套件本地載入：Google Fonts 版本在 build 時要連網，會讓乾淨 build 失敗。
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import "./globals.css";

const plusJakarta = localFont({
  src: "../../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-plus-jakarta-sans",
  weight: "200 800",
});

export const metadata: Metadata = {
  title: "T-Pass — 校園核心服務門戶",
  description: "TSchool 校園通行證，連結所有數位校園服務",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="zh-TW"
      className={`${GeistSans.variable} ${GeistMono.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
