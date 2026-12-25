// Đồng bộ tiến độ các khóa nói giữa localStorage và tài khoản. Máy chủ gộp 2 bản (chỉ tăng), máy nhận bản đã gộp.
import { getSessionUserId } from "@/lib/session";

export const STORE_CHANGE = "lucy:speaking-store";
const KEYS = { done: "lucy_speaking_done", steps: "lucy_speaking_steps", tests: "lucy_speaking_tests", courses: "lucy_courses" } as const;
const OWNER = "lucy_speaking_owner"; // tài khoản sở hữu tiến độ đang nằm trên máy
type Name = keyof typeof KEYS;
const names = Object.keys(KEYS) as Name[];

let last = ""; // bản đã đồng bộ gần nhất, kèm userId
let timer: ReturnType<typeof setTimeout> | undefined;
let sending = false;
let syncedFor = ""; // tài khoản đã hỏi máy chủ xong ít nhất 1 lần
export const isSynced = () => !!syncedFor && syncedFor === getSessionUserId();
let listening = false;

const snapshot = () => JSON.stringify(names.map((n) => localStorage.getItem(KEYS[n]) ?? ""));
const parse = (raw: string | null) => { try { return JSON.parse(raw || "{}"); } catch { return {}; } };

async function run() {
  if (sending) return;
  const userId = getSessionUserId();
  try {
    if (!userId) return;
    // Máy dùng chung: tiến độ của người trước không được gộp vào tài khoản này
    const owner = localStorage.getItem(OWNER);
    if (owner && owner !== userId) names.forEach((n) => localStorage.removeItem(KEYS[n]));
    localStorage.setItem(OWNER, userId);
    if (owner && owner !== userId) window.dispatchEvent(new Event(STORE_CHANGE));

    const before = snapshot();
    if (last === userId + before) return;
    sending = true;
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"}/api/learn-progress`, {
      method: "POST", headers: { "Content-Type": "application/json" }, keepalive: true,
      body: JSON.stringify({ userId, ...Object.fromEntries(names.map((n) => [n, parse(localStorage.getItem(KEYS[n]))])) }),
    });
    if (!res.ok) return;
    const merged = await res.json();
    if (getSessionUserId() !== userId) return;
    // Có thay đổi trong lúc chờ → đừng đè, gửi lại
    if (snapshot() !== before) { schedule(); return; }
    names.forEach((n) => localStorage.setItem(KEYS[n], JSON.stringify(merged[n] ?? parse(localStorage.getItem(KEYS[n])))));
    last = userId + snapshot();
    window.dispatchEvent(new Event(STORE_CHANGE));
  } catch { /* mất mạng hoặc storage bị chặn: bản trên máy vẫn còn, lần sau gửi lại */ } finally {
    sending = false;
    if (userId && syncedFor !== userId) { syncedFor = userId; window.dispatchEvent(new Event(STORE_CHANGE)); }
  }
}
function schedule() { clearTimeout(timer); timer = setTimeout(run, 1000); }

/** Gọi khi trang có hiển thị tiến độ: lấy bản mới nhất, rồi tự gửi lên sau mỗi thay đổi. */
export function syncProgress() {
  if (!listening) {
    listening = true;
    window.addEventListener(STORE_CHANGE, schedule);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) run(); // rời trang trước khi hết 1 giây chờ
      else { last = ""; run(); } // quay lại tab: có thể vừa học trên máy khác
    });
  }
  run();
}
