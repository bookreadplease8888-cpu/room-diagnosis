import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://your-app.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "あなたの部屋タイプ診断｜おすすめインテリア＆家具も提案",
  description:
    "10問であなたに合う部屋タイプを診断。北欧・ホテルライク・韓国風などのインテリアと、予算内で揃うおすすめ家具を提案します。",
  openGraph: {
    title: "あなたの部屋タイプ診断",
    description: "あなたに合うインテリアと家具がわかる診断アプリ",
    url: siteUrl,
    siteName: "部屋タイプ診断",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "あなたの部屋タイプ診断",
    description: "あなたに合うインテリアと家具がわかる診断アプリ",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
