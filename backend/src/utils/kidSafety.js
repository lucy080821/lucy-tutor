// Kiểm duyệt chữ do học sinh nhỏ tuổi gõ/nói (thư trong Nông Trại Qilin, trang Tiếng Anh giao tiếp lớp 3–9).
const BAD_WORDS = /\b(fuck|fucking|shit|bitch|asshole|dick|pussy|slut|whore|nigg\w*|cunt|porn|sex|kill yourself|kys)\b/i;
const BAD_VI = /(^|[^a-zà-ỹ])(đm|dm|đmm|vcl|vkl|cc|clgt|lồn|loz|cặc|cak|địt|đụ má|đéo|đần độn|óc chó|mẹ mày|con chó)([^a-zà-ỹ]|$)/i;
const CONTACT = /(https?:\/\/|www\.|\S+@\S+\.\S+|\.com\b|\.vn\b|zalo|facebook|\bfb\b|tiktok|instagram|telegram|discord|messenger|snapchat|\+?\d[\d\s.-]{7,}\d)/i;
function moderate(text) {
  if (BAD_WORDS.test(text) || BAD_VI.test(text.toLowerCase())) return 'Tin nhắn có từ không phù hợp. Hãy dùng lời lẽ lịch sự nhé.';
  if (CONTACT.test(text)) return 'Không chia sẻ số điện thoại, email, liên kết hay tài khoản mạng xã hội nhé.';
  return null;
}
/** Người lớn luyện nói công việc: chỉ chặn từ tục tiếng Anh. Không dùng moderate() vì nó chặn cả "cc", tên miền, dãy số. */
const moderateAdult = (text) => (BAD_WORDS.test(text) ? 'Câu này có từ không phù hợp. Hãy nói cách khác nhé.' : null);

module.exports = { moderate, moderateAdult };
