"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import NavIcon, { type NavIconName } from "@/components/nav/NavIcon";
import { clearSession, homeForRole, SESSION_EVENT } from "@/lib/session";

type Me = { id: string; name: string; email: string; role: string; avatar?: string | null };
type Item = { href: string; label: string; icon: NavIconName };

const HELP: Item = { href: "/khoa-hoc#lien-he", label: "Trợ giúp và liên hệ", icon: "message" };
const NOTES: Item = { href: "/notes", label: "Ghi chú", icon: "notebook" };
// Dấu # do dashboard/page.tsx đọc để mở đúng tab
const STUDENT: Item[] = [
  { href: "/dashboard#khoa-cua-toi", label: "Khóa học của tôi", icon: "bookOpen" },
  { href: "/gym", label: "Phòng Gym Từ Vựng", icon: "layers" },
  NOTES,
  { href: "/dashboard#cai-dat", label: "Cài đặt tài khoản", icon: "settings" },
  HELP,
];

/** Ảnh đại diện + tên ở header khi đã đăng nhập, bấm vào mở menu tài khoản. SiteHeader lo việc đóng menu. */
export default function AccountMenu({ userId }: { userId: string }) {
  const path = usePathname();
  const router = useRouter();
  const [data, setData] = useState<Me | null>(null);
  const me = data?.id === userId ? data : null; // không hiện tên người trước khi vừa đổi tài khoản

  useEffect(() => {
    const load = () => fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/auth/me?userId=${userId}`)
      .then((r) => (r.ok ? r.json() : null)).then((d) => { if (d?.id) setData(d); }).catch(() => {}); // lỗi mạng: vẫn mở được menu, chỉ thiếu tên
    load();
    window.addEventListener(SESSION_EVENT, load);
    return () => window.removeEventListener(SESSION_EVENT, load);
  }, [userId]);

  const items = !me || me.role === "STUDENT" ? STUDENT
    : me.role === "TEACHER" ? [{ href: homeForRole(me.role)!, label: "Trang giáo viên", icon: "school" } as Item, NOTES, HELP] : [NOTES, HELP];
  const name = me?.name || "Tài khoản";
  const avatar = (size: string) => (
    <span aria-hidden="true" className={`${size} shrink-0 rounded-full bg-[var(--solid)] text-white font-bold inline-flex items-center justify-center overflow-hidden`}>
      {me?.avatar ? <img src={me.avatar} alt="" className="w-full h-full object-cover" /> : me ? name.trim().charAt(0).toUpperCase() : null}
    </span>
  );
  const row = "w-full min-h-11 flex items-center gap-3 rounded-lg px-3 text-left hover:bg-primary-soft hover:text-primary cursor-pointer";

  return (
    <details className="group relative">
      <summary aria-label={`Tài khoản: ${name}`} className="min-h-11 inline-flex items-center gap-2 rounded-full md:px-2 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-primary-soft text-foreground">
        {avatar("w-9 h-9")}
        <span className="max-md:hidden max-w-36 truncate font-bold">{name}</span>
        <NavIcon name="chevron" className="max-md:hidden w-4 h-4 transition-transform group-open:rotate-180" />
      </summary>
      <div className="absolute top-full right-0 mt-1 w-72 max-w-[calc(100vw-2rem)] max-h-[calc(100dvh-5rem)] overflow-y-auto rounded-2xl bg-white p-2 shadow-card-hover border border-line text-foreground">
        <div className="flex items-center gap-3 px-3 pt-2 pb-3 mb-2 border-b border-line">
          {avatar("w-11 h-11")}
          <div className="min-w-0">
            <p className="font-bold truncate">{name}</p>
            {me && <p className="text-sm text-muted truncate">{me.email}</p>}
          </div>
        </div>
        <ul>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className={row} onClick={(e) => {
                const [page, hash] = i.href.split("#");
                if (hash && page === path) { e.preventDefault(); window.location.hash = hash; } // cùng trang: để trình duyệt báo hashchange
              }}><NavIcon name={i.icon} />{i.label}</Link>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => { clearSession(); router.push("/"); }} className={`${row} mt-2 border-t border-line rounded-t-none`}><NavIcon name="logout" />Đăng xuất</button>
      </div>
    </details>
  );
}
