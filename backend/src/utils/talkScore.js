const { clamp } = require('./speakingScore');
/**
 * Điểm bài tự nói (/100). Có hội thoại: 30% phần tự nói, 40% hội thoại, 30% ngôn ngữ (rõ ý, vốn từ, ngữ pháp).
 * Không hội thoại (bài luyện): mỗi nửa 50%. Nói ngắn hơn mức tối thiểu hoặc bỏ dở hội thoại thì trừ theo tỉ lệ.
 */
function talkScore(out, { words, minWords, turns = 0, needTurns = 0 }) {
  const said = Math.min(1, words / minWords);
  const talked = needTurns ? Math.min(1, turns / needTurns) : 0;
  const language = (clamp(out.clarity) + clamp(out.vocabulary) + clamp(out.grammar)) / 3;
  if (!needTurns) return Math.round(5 * said * (clamp(out.intro) + language));
  return Math.round(3 * said * clamp(out.intro) + 4 * talked * clamp(out.conversation) + 3 * language * ((said + talked) / 2));
}
module.exports = { talkScore };
