import type { Metadata } from "next";
import { Noto_Serif_KR, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const notoSerifKR = Noto_Serif_KR({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-noto-serif-kr",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "한권의 소명 | 정치인 전용 자서전 + 콘텐츠 파트너",
  description:
    "정치는 소명에서 시작되고, 소명은 기록에서 완성됩니다. 자서전 제작부터 유권자 소통 콘텐츠까지, 한권의 소명이 함께합니다.",
  keywords: ["정치인 자서전", "정치인 콘텐츠", "자서전 제작", "정치인 SNS 관리", "한권의 소명"],
  authors: [{ name: "한권의 소명" }],
  openGraph: {
    title: "한권의 소명 | 정치인 전용 자서전 + 콘텐츠 파트너",
    description:
      "정치는 소명에서 시작되고, 소명은 기록에서 완성됩니다. 자서전 제작부터 유권자 소통 콘텐츠까지, 한권의 소명이 함께합니다.",
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSerifKR.variable} ${cormorant.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard/dist/web/static/pretendard.css"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
