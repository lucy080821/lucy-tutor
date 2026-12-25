import type { Metadata, Viewport } from "next";
import "./globals.css";
import PWARegister from "@/components/PWARegister";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import SiteHeader from "@/components/SiteHeader";
import AccountAreaGuard from "@/components/AccountAreaGuard";
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, baseOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    // Trang chủ: từ khoá chính "học tiếng Anh online miễn phí" (< 60 ký tự)
    default: "Học Tiếng Anh Online Miễn Phí cùng AI | Lucy Tutor",
    template: "%s | Lucy Tutor",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "học tiếng anh online miễn phí",
    "học tiếng anh online cùng AI",
    "luyện thi tiếng Anh THPT Quốc Gia",
    "đề thi thử tiếng Anh THPT",
    "luyện thi IELTS",
    "IELTS Cambridge",
    "luyện nghe tiếng Anh",
    "luyện nói tiếng Anh với AI",
    "luyện đọc hiểu tiếng Anh",
    "luyện viết tiếng Anh",
    "luyện phát âm tiếng Anh",
    "học từ vựng SRS",
    "flashcard từ vựng",
    "ngữ pháp tiếng Anh",
    "bảng phiên âm IPA",
    "quản lý lớp học tiếng Anh",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    url: "/",
    title: "Học Tiếng Anh Online Miễn Phí cùng AI | Lucy Tutor",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Học Tiếng Anh Online Miễn Phí cùng AI | Lucy Tutor",
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  // Thẻ xác minh chủ sở hữu Google Search Console / Bing Webmaster Tools — chỉ dán phần `content`
  // của thẻ <meta> vào biến môi trường. Không đặt biến = không in thẻ. Trang được render tĩnh nên
  // biến phải có lúc `next build` (đổi giá trị thì phải build/deploy lại).
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
      : undefined,
  },
  // Khai báo icon tường minh: chỉ để `apple` ở đây thì Next bỏ mất <link rel="icon"> tự sinh từ
  // app/icon.png (trình duyệt không thấy favicon, cả dev lẫn production). /favicon.ico vẫn được
  // Next tự khai báo từ file app/favicon.ico.
  icons: {
    icon: "/icon.png",
    apple: "/apple-touch-icon.png", // iOS tô nền đen cho PNG trong suốt → dùng bản nền sáng riêng
  },
  formatDetection: { telephone: false },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Lucy Tutor",
  },
};

export const viewport: Viewport = {
  themeColor: "#1E3A8A",
  // Mặc định sáng, giao diện tối do ThemeToggle bật (globals.css đặt lại color-scheme). Chặn "Auto Dark Mode" của Chrome tự đảo màu
  colorScheme: "only light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased min-h-screen flex flex-col bg-background">
        {/* Chạy trước khi vẽ trang để giao diện tối không nháy trắng */}
        <script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("lucy_theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}' }} />
        <PWARegister />
        <AnalyticsTracker />
        <AccountAreaGuard />

        <SiteHeader />

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {children}
        </main>

      </body>
    </html>
  );
}
