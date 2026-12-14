import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_KR } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// 앱(IBMPlexSansKR)과 같은 글꼴.
const plex = IBM_Plex_Sans_KR({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://parrokit-support.vercel.app"),
  title: {
    default: "패로킷 — 좋아하는 영상으로 하는 외국어 공부",
    template: "%s · 패로킷",
  },
  description:
    "영상에 AI 자막을 붙이고, 문장은 따라 말하며, 단어는 게임과 복습으로 익히는 외국어 학습 앱 패로킷(Parrokit)의 소개와 도움말입니다.",
  applicationName: "패로킷",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "패로킷",
  },
  twitter: { card: "summary_large_image" },
  other: {
    "apple-itunes-app": "app-id=6751800510",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f12" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${plex.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white">
          본문으로 건너뛰기
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
