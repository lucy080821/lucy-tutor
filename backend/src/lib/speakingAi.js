// AI chữ của khóa giao tiếp: Claude khi có ANTHROPIC_API_KEY, không thì Groq.
const { default: Anthropic } = require('@anthropic-ai/sdk');
const { GROQ_TEXT_MODEL } = require('./aiModel');

const CLAUDE_MODEL = process.env.CLAUDE_MODEL || 'claude-haiku-5-5';
const claude = process.env.ANTHROPIC_API_KEY ? new Anthropic({ maxRetries: 0 }) : null;

async function askClaude([system, ...turns], maxTokens) {
  const r = await claude.messages.create({
    model: CLAUDE_MODEL,
    max_tokens: maxTokens + 2000, // phần suy nghĩ cũng tính vào hạn mức này
    output_config: { effort: 'low' },
    system: system.content,
    // Claude bắt buộc lượt đầu là user, còn hội thoại của bài mở đầu bằng câu của AI
    messages: turns[0].role === 'assistant' ? [{ role: 'user', content: '(The conversation starts.)' }, ...turns] : turns,
  }, { timeout: maxTokens > 2000 ? 40_000 : 25_000 }); // chấm cả bài thi trả lời dài hơn 1 lượt trò chuyện
  if (r.stop_reason !== 'end_turn') throw new Error(`Claude dừng: ${r.stop_reason}`);
  const text = r.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
  return text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1); // bỏ ```json nếu có
}

async function askGroq(groq, messages, temperature, maxTokens) {
  const r = await groq.chat.completions.create({
    model: GROQ_TEXT_MODEL,
    temperature,
    max_completion_tokens: maxTokens,
    response_format: { type: 'json_object' },
    ...(GROQ_TEXT_MODEL.startsWith('openai/gpt-oss') ? { reasoning_effort: 'low' } : {}),
    messages,
  });
  return r.choices?.[0]?.message?.content || 'null';
}

/** Hỏi AI trả JSON, thử 2 lần (đôi khi JSON hỏng hoặc nội dung không qua `accept`): Claude rồi Groq, hoặc Groq cả 2 lần. */
async function askJson(groq, messages, temperature, accept, maxTokens = 1200) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const parsed = JSON.parse(claude && attempt === 0 ? await askClaude(messages, maxTokens) : await askGroq(groq, messages, temperature, maxTokens));
      if (parsed && accept(parsed, attempt)) return parsed;
    } catch (e) {
      if (attempt === 1) throw e;
      console.warn('[speaking-ai]', e?.status || '', String(e?.message || e).slice(0, 200));
    }
  }
  throw new Error('AI trả về không dùng được');
}

module.exports = { askJson };
