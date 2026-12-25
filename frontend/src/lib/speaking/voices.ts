// 24 giọng ElevenLabs: Anh, Mỹ, Úc, mỗi vùng 4 nữ + 4 nam. Khóa = thư mục mp3 trong public/audio/speaking.
// gain (dB): giọng thu to hơn các giọng khác, speakingAudio.mjs hạ xuống cho đều (cần ffmpeg).
export const VOICES = {
  a: { id: "Xb7hH8MSUJpSbSDYk0k2", accent: "uk" }, // Alice
  "uk-f2": { id: "pFZP5JQG7iQjIQuC4Bku", accent: "uk" }, // Lily
  "uk-f3": { id: "B5QSQFV9Yu7xHDMZJbWb", accent: "uk" }, // Abigail
  "uk-f4": { id: "WI5pMmcGGS32yI7yttoP", accent: "uk" }, // Amanda
  b: { id: "V8As32pFPYIJy7WVR5Li", accent: "uk" }, // Oliver V
  "uk-m2": { id: "onwK4e9ZLuTAKqWW03F9", accent: "uk" }, // Daniel
  "uk-m3": { id: "JBFqnCBsd6RMkjVDRZzb", accent: "uk" }, // George
  "uk-m4": { id: "jRAAK67SEFE9m7ci5DhD", accent: "uk", gain: -3 }, // Ollie
  "us-f1": { id: "OYTbf65OHHFELVut7v2H", accent: "us" }, // Hope
  "us-f2": { id: "XrExE9yKIg1WjnnlVkGX", accent: "us" }, // Matilda
  "us-f3": { id: "EXAVITQu4vr4xnSDxMaL", accent: "us", gain: -6 }, // Sarah
  "us-f4": { id: "DODLEQrClDo8wCz460ld", accent: "us" }, // Lauren
  "us-m1": { id: "cjVigY5qzO86Huf0OWal", accent: "us" }, // Eric
  "us-m2": { id: "iP95p4xoKVk53GoZ742B", accent: "us" }, // Chris
  "us-m3": { id: "nPczCjzI2devNBz1zQrb", accent: "us" }, // Brian
  "us-m4": { id: "scOwDtmlUjD3prqpp97I", accent: "us" }, // Sam
  "au-f1": { id: "M7ya1YbaeFaPXljg9BpK", accent: "au", gain: -3.5 }, // Hannah
  "au-f2": { id: "56bWURjYFHyYyVf490Dp", accent: "au", gain: -2.5 }, // Emma
  "au-f3": { id: "cvpTJfe9LINpHIOmB2Hp", accent: "au", gain: -5 }, // Charlotte
  "au-f4": { id: "e1nbKcfTL4XYy71tZn9J", accent: "au", gain: -7 }, // Kylie
  "au-m1": { id: "IKne3meq5aSn9XLyUdCD", accent: "au" }, // Charlie
  "au-m2": { id: "DYkrAHD8iwork3YSUBbs", accent: "au" }, // Tom
  "au-m3": { id: "UVXT2nskVOynYCONC3Iy", accent: "au", gain: -3 }, // Ryan
  "au-m4": { id: "N5p6hq223Sr7OhihUahk", accent: "au" }, // Henry
} as const satisfies Record<string, { id: string; accent: "uk" | "us" | "au"; gain?: number }>;
export type Voice = keyof typeof VOICES;
export const ACCENTS = { uk: { name: "Giọng Anh", lang: "en-GB" }, us: { name: "Giọng Mỹ", lang: "en-US" }, au: { name: "Giọng Úc", lang: "en-AU" } } as const;
