import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Đăng nhập / Đăng ký",
  description:
    "Đăng nhập hoặc tạo tài khoản học viên Lucy Tutor miễn phí bằng mã gửi về email, không cần mật khẩu.",
  alternates: { canonical: "/auth" },
  openGraph: {
    ...baseOpenGraph,
    title: "Đăng nhập / Đăng ký | Lucy Tutor",
    description:
      "Đăng nhập hoặc tạo tài khoản học viên Lucy Tutor miễn phí bằng mã gửi về email, không cần mật khẩu.",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Đăng nhập / Đăng ký", href: "/auth" }]} />
      {children}
    </>
  );
}
