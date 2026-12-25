const clamp = (n) => Math.min(10, Math.max(0, Number(n) || 0));
/** Điểm phần tự nói (/100): 40% làm đúng yêu cầu từng câu (câu bỏ trống = 0), 60% rõ ý + vốn từ + ngữ pháp, giảm theo số câu bỏ trống. */
function speakingScore(taskScores, { clarity, vocabulary, grammar }) {
  const answered = taskScores.filter((t) => t !== null).length;
  const task = taskScores.reduce((s, t) => s + clamp(t), 0) / taskScores.length;
  const language = ((clamp(clarity) + clamp(vocabulary) + clamp(grammar)) / 3) * (answered / taskScores.length);
  return Math.round(10 * (0.4 * task + 0.6 * language));
}
module.exports = { speakingScore, clamp };
