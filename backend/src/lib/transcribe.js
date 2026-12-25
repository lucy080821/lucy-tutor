// Ghi âm → chữ (Groq Whisper), dùng chung mọi route. Groq giới hạn lượt/ngày RIÊNG từng model
// (gói miễn phí: whisper-large-v3 chỉ 100 lượt/ngày) nên model này hết lượt/lỗi thì chuyển model kia.
const WHISPER_MODELS = ['whisper-large-v3', 'whisper-large-v3-turbo'];

/** `params` như groq.audio.transcriptions.create, không cần `model`. */
async function transcribe(groq, params) {
  let first;
  for (const model of WHISPER_MODELS) {
    try {
      // maxRetries 0: hết lượt ngày thì thử lại cùng model là vô ích
      return await groq.audio.transcriptions.create({ ...params, model }, { maxRetries: 0 });
    } catch (e) {
      console.warn(`[whisper] ${model}`, e?.status || '', String(e?.message || e).slice(0, 200));
      first = first || e;
    }
  }
  throw first;
}

/** 2 model nghe độc lập (bài kiểm tra nói); model nào hỏng thì dùng bản của model còn lại. */
async function transcribeTwice(groq, params) {
  const r = await Promise.allSettled(WHISPER_MODELS.map((model) => groq.audio.transcriptions.create({ ...params, model }, { maxRetries: 0 })));
  const ok = r.find((x) => x.status === 'fulfilled');
  if (!ok) throw r[0].reason;
  return r.map((x) => (x.status === 'fulfilled' ? x : ok).value);
}

module.exports = { transcribe, transcribeTwice };
