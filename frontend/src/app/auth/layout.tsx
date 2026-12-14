import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Đăng nhập / Đăng ký",
  description:
    "Đăng nhập Lucy Tutor dành cho học sinh và giáo viên, hoặc đăng ký tài khoản học viên để học miễn phí.",
  alternates: { canonical: "/auth" },
  openGraph: {
    ...baseOpenGraph,
    title: "Đăng nhập / Đăng ký | Lucy Tutor",
    description:
      "Đăng nhập Lucy Tutor dành cho học sinh và giáo viên, hoặc đăng ký tài khoản học viên để học miễn phí.",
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
