import type { CourseLesson, Question } from "./types";

const A = "a" as const, B = "b" as const;
const LONG = "/iː/ như sheep", SHORT = "/ɪ/ như ship";
const spell = (word: string, answer: 0 | 1, why: string): Question => ({ id: `s-${word}`, q: word, options: [LONG, SHORT], answer, why, say: { text: word, voice: A } });
const hear = (id: string, text: string, options: [string, string], answer: 0 | 1, why: string, voice: typeof A | typeof B): Question => ({ id, q: "Bạn nghe thấy từ nào?", options, answer, why, say: { text, voice } });

export const PRONUNCIATION_01: CourseLesson = {
  course: "phat-am",
  slug: "sheep-va-ship",
  title: "/iː/ và /ɪ/: sheep, ship",
  goal: "Sau buổi này bạn nghe ra và đọc khác nhau được sheep với ship, seat với sit.",
  steps: [
    {
      id: "khoi-dong", name: "Khởi động", minutes: 3, blocks: [
        { t: "text", body: ["Nghe từng từ rồi chọn. Chưa học nên sai cũng không sao, phần này chỉ để biết tai bạn đang ở đâu."] },
        {
          t: "quiz", title: "Bạn nghe thấy từ nào?", qs: [
            hear("k1", "ship", ["sheep", "ship"], 1, "Âm ngắn, đọc gọn: ship là con tàu.", A),
            hear("k2", "seat", ["seat", "sit"], 0, "Âm dài và căng: seat là chỗ ngồi.", A),
            hear("k3", "cheap", ["chip", "cheap"], 1, "Âm dài: cheap là rẻ.", A),
            hear("k4", "fill", ["feel", "fill"], 1, "Âm ngắn: fill là làm đầy.", A),
          ],
        },
      ],
    },
    {
      id: "bai-giang", name: "Bài giảng ngắn", minutes: 8, blocks: [
        { t: "text", title: "Hai âm, không phải một âm đọc dài hay ngắn", body: ["Tiếng Việt chỉ có một âm i, nên người Việt hay đọc sheep và ship giống hệt nhau. **Kéo dài hơn thôi chưa đủ**, vì **miệng và lưỡi của hai âm này đặt khác nhau**."] },
        {
          t: "sounds", items: [
            { ipa: "/iː/", name: "Âm dài", mouth: "wide", how: "Kéo hai khóe môi sang hai bên như đang cười. Nâng lưỡi lên cao và ra trước. Giữ âm lâu một chút.", examples: ["sheep", "seat", "tea"], spelling: "Hay viết là ee, ea: green, tea. Có khi là ie, eo, i: people, machine." },
            { ipa: "/ɪ/", name: "Âm ngắn", mouth: "relaxed", how: "Thả lỏng môi. Hạ lưỡi thấp hơn một chút, âm nằm khoảng giữa i và ê của tiếng Việt. Đọc gọn rồi dừng.", examples: ["ship", "sit", "gym"], spelling: "Hay viết là i, y: sit, gym. Có khi là u, o: busy, women." },
          ],
        },
        { t: "rules", title: "Tự kiểm tra trong 10 giây", items: [
          { name: "Soi gương", desc: "Đọc sheep: **môi kéo ngang**. Đọc ship: **môi gần như không động**." },
          { name: "Đọc liền ba từ i, ê, ship", desc: "Âm trong ship phải nằm giữa hai âm đầu. **Nếu nghe giống hệt i là lưỡi còn cao**." },
          { name: "Đừng bỏ âm cuối", desc: "sheep và ship đều kết thúc bằng /p/. **Mím môi lại ở cuối từ**." },
        ] },
      ],
    },
    {
      id: "luyen-tung-buoc", name: "Luyện từng bước", minutes: 12, blocks: [
        {
          t: "pairs", title: "Nghe từng cặp rồi đọc", intro: "Nghe cả hai từ, đọc theo vài lần, rồi bấm ghi âm. Máy cho biết nó nghe ra từ nào trong cặp.",
          items: [
            [{ en: "sheep", ipa: "/ʃiːp/", vi: "con cừu" }, { en: "ship", ipa: "/ʃɪp/", vi: "con tàu" }],
            [{ en: "seat", ipa: "/siːt/", vi: "chỗ ngồi" }, { en: "sit", ipa: "/sɪt/", vi: "ngồi" }],
            [{ en: "feel", ipa: "/fiːl/", vi: "cảm thấy" }, { en: "fill", ipa: "/fɪl/", vi: "làm đầy", also: ["phil"] }],
            [{ en: "cheap", ipa: "/tʃiːp/", vi: "rẻ" }, { en: "chip", ipa: "/tʃɪp/", vi: "miếng khoai chiên" }],
            [{ en: "peel", ipa: "/piːl/", vi: "vỏ; bóc vỏ" }, { en: "pill", ipa: "/pɪl/", vi: "viên thuốc" }],
            [{ en: "heel", ipa: "/hiːl/", vi: "gót", also: ["heal"] }, { en: "hill", ipa: "/hɪl/", vi: "ngọn đồi" }],
          ],
        },
        {
          t: "quiz", title: "Nhìn chữ, đoán âm", intro: "Vài từ viết một kiểu, đọc một kiểu. Chọn xong hãy bấm Nghe để kiểm tra.",
          qs: [
            spell("tea", 0, "ea thường đọc là /iː/: /tiː/."),
            spell("gym", 1, "y giữa hai phụ âm thường đọc là /ɪ/: /dʒɪm/."),
            spell("people", 0, "eo ở đây đọc là /iː/: /ˈpiːpl/."),
            spell("busy", 1, "Chữ u nhưng đọc là /ɪ/: /ˈbɪzi/."),
            spell("machine", 0, "Từ gốc Pháp, i đọc là /iː/: /məˈʃiːn/."),
            spell("women", 1, "Số nhiều của woman, chữ o đọc là /ɪ/: /ˈwɪmɪn/."),
          ],
        },
      ],
    },
    {
      id: "lam-bai", name: "Làm bài có chấm", minutes: 12, blocks: [
        {
          t: "test", minutes: 10,
          intro: "6 câu nghe và 4 câu đọc to. Phần nghe dùng giọng nam bạn chưa nghe trong buổi này. Phần đọc được ghi lại tối đa 15 giây mỗi câu, và máy so từng từ.",
          qs: [
            hear("1", "I want to live here.", ["leave", "live"], 1, "live /lɪv/ là sống. I want to leave thì ngược hẳn nghĩa: tôi muốn rời đi.", B),
            hear("2", "Look at that sheep.", ["sheep", "ship"], 0, "Âm dài và căng: sheep, con cừu.", B),
            hear("3", "Can you feel it?", ["fill", "feel"], 1, "feel /fiːl/ là cảm thấy. fill it là đổ đầy nó.", B),
            hear("4", "These heels are too high.", ["heels", "hills"], 0, "heels /hiːlz/ là giày cao gót. hills là những ngọn đồi, và cũng cao, nên phải dựa vào âm.", B),
            hear("5", "There's a pill on the table.", ["peel", "pill"], 1, "pill /pɪl/ là viên thuốc, âm ngắn.", B),
            hear("6", "I can't find the bin.", ["bean", "bin"], 1, "bin /bɪn/ là thùng rác. bean /biːn/ là hạt đậu.", B),
          ],
          read: [
            { en: "Pl{ea}se s<i>t <i>n th<i>s s{ea}t.", vi: "Mời ngồi vào ghế này." },
            { en: "Th<i>s sh<i>p l{ea}ves <i>n the {e}ven<i>ng.", vi: "Con tàu này rời bến vào buổi tối." },
            { en: "W{e} n{ee}d ch{ea}p ch<i>ps and gr{ee}n t{ea}.", vi: "Chúng tôi cần khoai chiên rẻ và trà xanh." },
            { en: "Sh{e} st<i>ll f{ee}ls a b<i>t <i>ll th<i>s w{ee}k.", vi: "Tuần này cô ấy vẫn thấy hơi mệt." },
          ],
        },
      ],
    },
    { id: "chua-bai", name: "Chữa bài", minutes: 3, blocks: [{ t: "review" }] },
    {
      id: "bai-ve-nha", name: "Bài về nhà", minutes: 2, blocks: [
        {
          t: "lines", title: "Đọc theo 3 câu này mỗi ngày", intro: "Nghe, đọc theo, rồi ghi âm. Chỗ gạch liền là /iː/, chỗ gạch chấm là /ɪ/.",
          items: [
            { en: "I {ea}t f<i>sh thr{ee} {e}ven<i>ngs a w{ee}k.", vi: "Tôi ăn cá ba buổi tối một tuần." },
            { en: "My s<i>ster st<i>ll l<i>ves <i>n th<i>s str{ee}t.", vi: "Chị tôi vẫn sống ở phố này." },
            { en: "S<i>t st<i>ll and l<i>sten to m{e}, pl{ea}se.", vi: "Ngồi yên và nghe tôi nói nào." },
          ],
        },
        { t: "todo", title: "Trước buổi sau", items: ["Đọc 3 câu trên trước gương, nhìn môi đổi giữa hai âm.", "Tìm 5 từ có ee hoặc ea và 5 từ có i trong bài bạn đang học, đọc to từng cặp.", "Quay lại phần Khởi động và nghe lại 4 từ. Lần này phải đúng cả 4."] },
      ],
    },
  ],
};
