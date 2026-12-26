"use client";
import { useState, Suspense, useEffect } from "react";
import { getSessionUserId, setSessionUserId, clearSession, homeForRole } from "@/lib/session";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

const FEATURE_BULLETS = [
  { text: "7 khóa riêng: giao tiếp, phát âm, IELTS từng kỹ năng" },
  { text: "Nói với AI, xem từ nào máy nghe chưa rõ" },
  { text: "Bài nói và bài viết được AI sửa từng câu" },
  { text: "Tiến độ lưu theo tài khoản, đổi máy vẫn còn" },
];

function AuthForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  // ?next=/blog/... — quay lại bài blog đang đọc sau khi đăng nhập (vd để bình luận); ?next=/notes — vào thẳng Ghi chú;
  // ?next=<bài của 3 khóa nói> — vào lại đúng bài (LoginGate)
  // (từ trang giới thiệu /ghi-chu-ai). Chỉ nhận đường dẫn nội bộ này (chặn open redirect kiểu //domain-khac.com)
  const nextParam = searchParams.get('next') || '';
  const nextPath = (/^\/blog\/[^/\\]/.test(nextParam) || /^\/(ielts-speaking|tieng-anh-giao-tiep-cho-(hoc-sinh|nguoi-di-lam)|khoa-hoc\/giao-tiep-nguoi-di-lam)(\/[\w-]+)*(#[\w-]+)?$/.test(nextParam) || /^\/notes(\?[\w=&%-]*)?$/.test(nextParam)) && !nextParam.startsWith('//') ? nextParam : null;

  const [step, setStep] = useState<"email" | "code" | "name">("email");
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [wait, setWait] = useState(0); // giây còn phải chờ mới được lấy mã mới

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait(wait - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  useEffect(() => {
    const userId = getSessionUserId();
    if (userId) {
      fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/me?userId=${userId}`)
        .then(res => {
          if (res.ok) return res.json();
          throw new Error('Invalid session');
        })
        .then(data => {
          // Phiên của tài khoản không thuộc luồng này (vd ADMIN) -> bỏ phiên, ở lại trang đăng nhập
          const home = homeForRole(data.role);
          if (home) router.replace(nextPath || home);
          else clearSession();
        })
        .catch(() => {
          clearSession();
        });
    }
  }, []);

  const post = async (path: string, body: object) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/auth/otp/${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Máy chủ đang bận, vui lòng thử lại sau giây lát.');
    return data;
  };
  const run = async (task: () => Promise<void>) => {
    setError('');
    setSubmitting(true);
    try { await task(); } catch (err) { setError((err as Error).message); } finally { setSubmitting(false); }
  };

  const sendCode = () => run(async () => {
    await post('request', { email, website });
    setCode('');
    setStep('code');
    setWait(60);
  });
  const verify = () => run(async () => {
    const data = await post('verify', { email, code, name: step === 'name' ? name : undefined });
    if (data.needName) { setStep('name'); return; }
    // Luôn xoá phiên cũ ở cả 2 storage trước khi ghi phiên mới (xem lib/session.ts)
    setSessionUserId(data.id, rememberMe, data.role);
    router.replace(nextPath || '/dashboard');
  });
  const backToEmail = () => { setError(''); setCode(''); setStep('email'); };

  return (
    <div className="flex-1 flex items-center justify-center min-h-[calc(100vh-64px)] bg-background px-4 py-10 lg:py-14">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-2xl shadow-card border border-line overflow-hidden">

      {/* Side panel with illustration — desktop only */}
      <div className="hidden lg:flex flex-col justify-between bg-primary-soft p-10 xl:p-12">
        <div>
          <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary/70 mb-3">
            Khóa học tiếng Anh online
          </p>
          <p className="text-[1.9rem] xl:text-[2.2rem] font-extrabold text-primary leading-[1.2] mb-3 tracking-tight">
            Học từng buổi, nói được từng tình huống
          </p>
          <p className="text-muted text-[15px] leading-relaxed">
            Chọn khóa bạn cần, mỗi buổi 30–45 phút, học tiếp đúng bước đang dở.
          </p>
        </div>

        <img
          src="/images/photos/app/illus/auth-learning.webp"
          alt="Học viên bắt đầu hành trình học Tiếng Anh cùng Lucy Tutor"
          width={800}
          height={600}
          loading="eager"
          className="w-full h-auto my-6"
        />

        <div>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-2.5 mb-5">
            {FEATURE_BULLETS.map((f, i) => (
              <li key={i} className="flex items-start gap-2 text-[13px] leading-snug font-semibold text-foreground">
                <span aria-hidden="true" className="mt-[7px] w-1.5 h-1.5 shrink-0 rounded-full bg-primary" />
                {f.text}
              </li>
            ))}
          </ul>

          {/* Trial callout — an honest, concrete offer instead of vanity metrics */}
          <p className="bg-white border border-line rounded-xl px-4 py-3 text-sm text-muted leading-snug">
            Lucy Tutor <span className="font-bold text-primary">miễn phí</span> — không cần thẻ tín dụng.
          </p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-[400px]">

          {/* Mobile brand */}
          <div className="flex lg:hidden items-center justify-center gap-2 mb-6">
            <img src="/logo.png" alt="Lucy Tutor" width={36} height={36} className="w-9 h-9 object-contain" />
            <span className="text-xl font-black text-primary tracking-tight">LUCY<span className="text-muted">TUTOR</span></span>
          </div>

          <h1 className="text-[24px] font-extrabold text-primary text-center leading-tight mb-1.5 tracking-tight">
            {step === 'email' ? 'Đăng nhập hoặc đăng ký' : step === 'code' ? 'Nhập mã trong email' : 'Bạn tên là gì?'}
          </h1>
          <p className="text-center text-muted text-[13.5px] mb-6 break-words">
            {step === 'email' ? 'Nhập email, Lucy Tutor gửi cho bạn mã 6 số. Không cần mật khẩu.'
              : step === 'code' ? <>Mã đã gửi tới <b className="text-foreground">{email}</b>, dùng được trong 10 phút. Chưa thấy thì xem mục Thư rác.</>
              : 'Đây là lần đầu bạn vào Lucy Tutor. Cho biết tên để tạo tài khoản miễn phí.'}
          </p>

          {error && (
            <div role="alert" className="bg-red-50 text-red-700 p-3 text-sm mb-5 font-medium text-center rounded-lg border border-red-100">{error}</div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); (step === 'email' ? sendCode : verify)(); }} className="space-y-4">
            {step === 'email' && (
              <>
                <div>
                  <label htmlFor="auth-email" className="ui-label">Email</label>
                  <input
                    id="auth-email" type="email" value={email} onChange={e => setEmail(e.target.value)} required autoFocus
                    autoComplete="email" className="ui-input" placeholder="email@example.com"
                  />
                </div>
                {/* Ô bẫy bot — người dùng không thấy */}
                <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" aria-hidden="true" />
                <label className="flex items-center gap-2.5 text-sm text-muted cursor-pointer select-none">
                  <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-line-strong text-primary focus:ring-primary cursor-pointer accent-primary" />
                  Ghi nhớ đăng nhập trên thiết bị này
                </label>
              </>
            )}
            {step === 'code' && (
              <div>
                <label htmlFor="auth-code" className="ui-label">Mã 6 số</label>
                {/* 1 ô nhập thật (dán mã, tự điền từ hộp thư vẫn chạy) nằm trong suốt trên 2 nhóm 3 số */}
                <div className="group relative grid grid-cols-2 gap-3">
                {[0, 3].map((from) => (
                  <span key={from} aria-hidden="true" className={`h-[72px] rounded-2xl border-2 bg-background flex items-center justify-center gap-3 text-4xl font-bold tabular-nums ${(from ? code.length > 2 : code.length < 3) ? 'border-line-strong group-focus-within:border-primary' : 'border-transparent'}`}>
                    {[0, 1, 2].map((i) => <span key={i} className={code[from + i] ? 'text-foreground' : 'text-line-strong'}>{code[from + i] ?? '0'}</span>)}
                  </span>
                ))}
                <input
                  key="code" id="auth-code" type="text" inputMode="numeric" autoComplete="one-time-code" autoFocus required
                  pattern="[0-9]{6}" title="Mã gồm 6 chữ số"
                  value={code} onChange={e => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                />
                </div>
              </div>
            )}
            {step === 'name' && (
              <div>
                <label htmlFor="auth-name" className="ui-label">Họ và tên</label>
                <input
                  key="name" id="auth-name" type="text" autoComplete="name" autoFocus required minLength={2} maxLength={80}
                  value={name} onChange={e => setName(e.target.value)} className="ui-input" placeholder="Nguyễn Văn A"
                />
              </div>
            )}
            <button type="submit" disabled={submitting} className="btn-primary w-full py-3 text-base mt-2 cursor-pointer">
              {submitting ? 'Đang xử lý...' : step === 'email' ? 'Gửi mã cho tôi' : step === 'code' ? 'Đăng nhập' : 'Tạo tài khoản'}
            </button>
          </form>

          {step !== 'email' && (
            <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-sm">
              <button type="button" onClick={backToEmail} className="py-2 text-primary font-semibold hover:underline cursor-pointer">← Đổi email</button>
              <button type="button" onClick={sendCode} disabled={wait > 0 || submitting} className="py-2 text-primary font-semibold hover:underline cursor-pointer disabled:text-muted disabled:no-underline disabled:cursor-default">
                {wait > 0 ? `Gửi lại mã sau ${wait}s` : 'Gửi lại mã'}
              </button>
            </div>
          )}

          <div className="mt-4 pt-4 border-t border-line text-center">
            <Link href="/" className="text-xs text-muted hover:text-primary transition-colors">
              ← Về trang chủ
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-5">
            {[
              { label: "Bảo mật SSL" },
              { label: "Miễn phí 100%" },
              { label: "Dành cho VN" },
            ].map((b, i) => (
              <span key={i} className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-muted bg-background border border-line rounded-full px-3 py-1.5">
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={
      <div className="flex-1 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <AuthForm />
    </Suspense>
  );
}
