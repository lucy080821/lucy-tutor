// Tiến độ các khóa nói: gộp bản trên máy học viên với bản trong tài khoản. Chỉ tăng, không giảm, nên học trên
// nhiều máy hay gửi lặp lại đều an toàn. Khoá/giá trị lạ từ client bị bỏ.
const SLUG = /^[a-z0-9][a-z0-9/-]{0,79}$/;
const MAX = 500;
const entries = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.entries(o).filter(([k]) => SLUG.test(k)).slice(0, MAX) : []);
const num = (x, hi) => (typeof x === 'number' && Number.isFinite(x) ? Math.min(hi, Math.max(0, x)) : 0);

function mergeProgress(...sources) {
  const done = new Map(), steps = new Map(), tests = new Map(), courses = new Map();
  for (const s of sources) {
    for (const [k, v] of entries(s?.done)) if (num(v, 3) > 0) done.set(k, Math.max(done.get(k) || 0, Math.ceil(num(v, 3))));
    for (const [k, v] of entries(s?.courses)) if (v === 1) courses.set(k, 1); // khóa đã chọn
    for (const [k, v] of entries(s?.steps)) if (Array.isArray(v)) steps.set(k, [...new Set([...(steps.get(k) || []), ...v.filter((x) => typeof x === 'string' && SLUG.test(x))])].slice(0, 20));
    for (const [k, v] of entries(s?.tests)) {
      const old = tests.get(k);
      tests.set(k, { score: Math.max(num(v?.score, 100), old?.score || 0), pass: v?.pass === true || !!old?.pass });
    }
  }
  return { done: Object.fromEntries(done), steps: Object.fromEntries(steps), tests: Object.fromEntries(tests), courses: Object.fromEntries(courses) };
}
module.exports = { mergeProgress };
