// node scripts/checkLearnProgress.js — kiểm tra cách gộp tiến độ (không cần DB)
const assert = require('node:assert/strict');
const { mergeProgress } = require('../src/utils/learnProgress');
const a = { done: { 'part-1/names': 2 }, steps: { 'part-1/home': ['tu-vung'] }, tests: { 'ielts-part-1/names': { score: 5.5, pass: true }, 'work-1': { score: 80, pass: false } }, courses: { 'phat-am': 1 } };
const b = { done: { 'part-1/names': 1, hop: 3 }, steps: { 'part-1/home': ['cau-mau', 'tu-vung'] }, tests: { 'ielts-part-1/names': { score: 5, pass: false }, 'work-1': { score: 60, pass: true } }, courses: { 'ielts-writing': 1, 'phat-am': 1, 'X Y': 1, la: 'x' } };
const m = mergeProgress(a, b);
assert.deepEqual(m, { done: { 'part-1/names': 2, hop: 3 }, steps: { 'part-1/home': ['tu-vung', 'cau-mau'] }, tests: { 'ielts-part-1/names': { score: 5.5, pass: true }, 'work-1': { score: 80, pass: true } }, courses: { 'phat-am': 1, 'ielts-writing': 1 } });
assert.deepEqual(mergeProgress(m, m), m);
assert.deepEqual(mergeProgress(undefined, { done: { __proto__x: 1, 'A b': 2, ok: 99, bad: 'x' }, steps: { ok: 'x', s: [1, '<b>', 'tu-vung'] }, tests: { t: null, u: { score: NaN } } }),
  { done: { ok: 3 }, steps: { s: ['tu-vung'] }, tests: { t: { score: 0, pass: false }, u: { score: 0, pass: false } }, courses: {} });
assert.deepEqual(mergeProgress(null, [], 'x', JSON.parse('{"done":{"__proto__":3,"constructor":2}}')).done, { constructor: 2 });
console.log('OK');
