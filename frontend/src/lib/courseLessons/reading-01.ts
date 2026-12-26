import type { CourseLesson, Question } from "./types";

const BEES = ["Bees do much more than make honey.", "When they visit flowers, they carry pollen from plant to plant.", "Apples, almonds and pumpkins all need this help.", "Without bees, many farms would produce less food."];
const DESERT = ["Many people think that deserts are empty places.", "They picture sand, heat and nothing else.", "In fact, deserts are full of life.", "Some animals sleep under the ground during the day and come out at night.", "Certain plants can store water for months."];
const SLEEP = ["Minh turns his phone off at nine.", "His sister reads a paper book in bed.", "Their father drinks tea without caffeine after dinner.", "Small habits like these can help a whole family sleep better."];

const HEADINGS = [
  "The money that visitors save",
  "How the idea began and grew",
  "Bringing local people together",
  "A different choice from buying new",
  "How to open your own café",
  "Why some things are hard to fix",
  "What happens during a visit",
];
const heading = (label: string, answer: number, evidence: string, why: string): Question => ({ id: label, q: `Đoạn ${label}`, options: HEADINGS, answer, evidence, why });

export const READING_01: CourseLesson = {
  course: "ielts-reading",
  slug: "doc-luot-lay-y-chinh",
  title: "Đọc lướt lấy ý chính",
  goal: "Sau buổi này bạn nói được ý chính của một đoạn văn mà không cần đọc hết từng chữ.",
  steps: [
    {
      id: "khoi-dong", name: "Khởi động", minutes: 3, blocks: [
        { t: "text", body: ["Bạn có 40 giây để đọc đoạn dưới đây. Hết giờ, bài đọc sẽ bị che lại. **Đừng dịch từng từ**, chỉ cần biết đoạn này nói về chuyện gì."] },
        {
          t: "skim", seconds: 40,
          passage: { title: "Meetings without chairs", paras: [{ text: "In some offices, the most popular meeting place has no table, no screen and no chairs. It is the path around the building. Workers walk side by side and talk about their plans for the week. Many of them say that they feel more relaxed and find new ideas more easily. Walking meetings do not suit every job, of course. It is hard to look at a long report while you walk, and rain can ruin the plan. For a short talk between two or three people, though, a walk can work better than a room." }] },
          qs: [{
            id: "w1", q: "Đoạn văn chủ yếu nói về điều gì?", answer: 1,
            options: ["Vì sao văn phòng nên có ít bàn ghế hơn", "Vừa đi bộ vừa họp có thể rất hiệu quả với cuộc họp ngắn", "Thời tiết ảnh hưởng tới công việc ra sao"],
            why: "Câu đầu và câu cuối đều nói về việc vừa đi vừa họp. Bàn ghế và mưa chỉ là chi tiết được nhắc qua.",
          }],
        },
      ],
    },
    {
      id: "bai-giang", name: "Bài giảng ngắn", minutes: 8, blocks: [
        { t: "text", title: "Bạn không cần hiểu hết để làm đúng", body: ["Bài Reading có **3 bài đọc và 40 câu trong 60 phút**. Nếu đọc kỹ từng chữ ngay từ đầu, bạn sẽ không kịp giờ.", "Đọc lướt là **đọc nhanh những chỗ thường chứa ý chính**, rồi mới quay lại đọc kỹ khi câu hỏi cần."] },
        {
          t: "rules", title: "Nhìn vào 3 chỗ này trước", items: [
            { name: "Hai câu đầu đoạn", desc: "Phần lớn đoạn văn học thuật **nêu ý chính ngay ở đây**." },
            { name: "Câu đứng sau but, however, in fact", desc: "Người viết vừa đổi hướng. **Ý thật thường nằm sau những từ này**, không phải trước." },
            { name: "Câu cuối đoạn", desc: "Có đoạn đưa ví dụ trước rồi mới **chốt ý ở câu cuối**." },
          ],
        },
        { t: "text", title: "Những thứ lướt qua được", body: ["**Ví dụ, con số, tên riêng và danh sách**. Chúng giải thích cho ý chính chứ không phải ý chính. Khi có câu hỏi về chi tiết, bạn quay lại tìm sau."] },
        {
          t: "demo", title: "Thử nhìn một đoạn bằng mắt của người đọc lướt",
          sentences: [
            { text: "For years, city planners believed that wider roads would end traffic jams.", keep: true },
            { text: "They added lanes, built bridges and removed trees.", keep: false },
            { text: "However, wider roads often bring more cars, not fewer.", keep: true },
            { text: "When driving becomes easier, people who used to take the bus or stay at home start to drive.", keep: false },
            { text: "Within a few years, the new lanes are full again.", keep: true },
          ],
          note: "Chỉ với 3 câu, bạn đã có ý chính: mở rộng đường không làm hết tắc, vì đường rộng kéo thêm xe. Chữ however báo cho bạn biết câu đầu chưa phải là ý người viết muốn nói.",
        },
      ],
    },
    {
      id: "luyen-tung-buoc", name: "Luyện từng bước", minutes: 12, blocks: [
        {
          t: "pick", title: "Bấm vào câu chứa ý chính", items: [
            { id: "p1", sentences: BEES, answer: 0, why: "Câu đầu nói ong làm được nhiều việc hơn là làm mật. Các câu sau giải thích việc đó là gì." },
            { id: "p2", sentences: DESERT, answer: 2, why: "Hai câu đầu là điều nhiều người nghĩ. In fact báo hiệu ý thật: sa mạc đầy sự sống. Hai câu cuối là ví dụ." },
            { id: "p3", sentences: SLEEP, answer: 3, why: "Ba câu đầu là ba ví dụ về ba người. Câu cuối gom lại thành ý chung: thói quen nhỏ giúp ngủ ngon hơn." },
          ],
        },
        {
          t: "quiz", title: "Chọn tiêu đề cho từng đoạn vừa đọc", intro: "Tiêu đề sai trong đề thi thường thuộc 2 loại: chỉ đúng một chi tiết, hoặc nói điều bài không hề nói.",
          qs: [
            { id: "h1", q: BEES.join(" "), options: ["How bees make honey", "Three foods that bees like", "Why farming needs bees"], answer: 2, why: "Mật ong chỉ được nhắc trong 1 câu. Táo, hạnh nhân, bí đỏ là cây cần ong thụ phấn, không phải món ong thích." },
            { id: "h2", q: DESERT.join(" "), options: ["More life than you think", "How hot a desert can get", "Animals that work at night"], answer: 0, why: "Bài không nói sa mạc nóng bao nhiêu. Động vật hoạt động ban đêm chỉ là 1 ví dụ." },
            { id: "h3", q: SLEEP.join(" "), options: ["Why phones are bad for children", "Simple ways to sleep better", "What Minh does every evening"], answer: 1, why: "Minh chỉ là 1 trong 3 ví dụ. Bài cũng không nói gì về trẻ em và tác hại của điện thoại." },
          ],
        },
      ],
    },
    {
      id: "lam-bai", name: "Làm bài có chấm", minutes: 12, blocks: [
        {
          t: "test", minutes: 10,
          intro: "1 bài đọc, 7 câu, 10 phút. Câu 1–5 là dạng Matching Headings: chọn tiêu đề cho từng đoạn, thừa 2 tiêu đề. Hãy đọc danh sách tiêu đề trước, rồi đọc lướt từng đoạn.",
          passage: {
            title: "Cafés that fix things",
            paras: [
              { label: "A", text: "When a toaster or a lamp stops working, many people throw it away and buy another one. This is often the easy choice, because a new product can cost less than a repair. Repair cafés offer another way. They are free local meetings where volunteers help visitors to mend broken things." },
              { label: "B", text: "The first repair café opened in Amsterdam in 2009. Its founder, Martine Postma, wanted to reduce the amount of rubbish that people produce. The idea was simple, and it quickly spread. Today there are thousands of these groups in many countries around the world." },
              { label: "C", text: "A visit usually starts at a welcome desk. Visitors explain the problem and then sit down with a volunteer who knows about that kind of object. They look for the fault together. Visitors do not simply leave the object and come back later, because learning is part of the experience." },
              { label: "D", text: "Saving money is one reason to come. However, for many visitors the best part is the company. Older people can share skills that they learned many years ago. Neighbours who have never spoken before may spend an hour talking over a broken radio." },
              { label: "E", text: "Not every object can be saved. Some modern products are glued shut, and spare parts can be hard to find. For this reason, many volunteers support laws that ask companies to design things that are easier to repair. The European Union has already agreed on rules of this kind." },
            ],
          },
          qs: [
            heading("A", 3, "Repair cafés offer another way.", "Hai câu đầu kể thói quen vứt đồ hỏng rồi mua đồ mới. Câu sau đổi hướng: “offer another way” (đưa ra một cách khác). Vậy cả đoạn giới thiệu một lựa chọn khác với việc mua mới.\nBẫy: “The money that visitors save”. Đoạn có chữ cost, nhưng chỉ nói đồ mới có thể rẻ hơn sửa, không nói khách tiết kiệm được bao nhiêu."),
            heading("B", 1, "The idea was simple, and it quickly spread.", "Đoạn đi theo thời gian: quán đầu tiên năm 2009, rồi “quickly spread” (lan nhanh), rồi hàng nghìn nhóm ngày nay. Đó là began (bắt đầu) và grew (lớn lên).\nBẫy: “How to open your own café”. Đoạn kể người khác đã mở quán, không hướng dẫn bạn tự mở."),
            heading("C", 6, "A visit usually starts at a welcome desk.", "Đoạn kể lần lượt một buổi ghé quán: tới bàn đón, ngồi với tình nguyện viên, cùng tìm chỗ hỏng. Tất cả là việc xảy ra trong một lần ghé (during a visit).\nBẫy: “Bringing local people together”. Ở đây hai người ngồi với nhau để sửa đồ, đoạn không bàn chuyện hàng xóm làm quen."),
            heading("D", 2, "However, for many visitors the best part is the company.", "Câu đầu nhắc tới tiền, nhưng “However” báo ý chính nằm phía sau: “the best part is the company”. Company ở đây là có người bầu bạn. Hai câu cuối nói về người già và hàng xóm trò chuyện, tức là mọi người gắn kết.\nBẫy: “The money that visitors save”. Tiền chỉ có trong câu đầu, trước However."),
            heading("E", 5, "Not every object can be saved.", "Câu đầu nêu ý chính: không phải món nào cũng cứu được. Câu hai cho lý do: “glued shut” (dán kín) và khó tìm phụ tùng. Vậy đoạn giải thích vì sao có đồ khó sửa.\nPhần luật châu Âu ở cuối là hệ quả của lý do đó, và không có tiêu đề nào nói về luật."),
            {
              id: "6", q: "What is the main idea of the whole text?", answer: 0,
              options: ["Repair cafés cut waste and also connect people.", "Modern products break sooner than old ones.", "Volunteers should be paid for their work."],
              evidence: "They are free local meetings where volunteers help visitors to mend broken things.",
              why: "Ý chính cả bài phải gom được mọi đoạn: sửa thay vì vứt (A, B, E) và hàng xóm gặp nhau (D). Chỉ câu này có đủ hai phần.\n“Modern products break sooner than old ones”: bài chỉ nói đồ mới khó sửa hơn, không nói mau hỏng hơn.\n“Volunteers should be paid”: bài không nhắc tới tiền công.",
            },
            {
              id: "7", q: "What is the writer mainly doing in this text?", answer: 2,
              options: ["Comparing the prices of repairs", "Telling a personal story", "Explaining an idea and its results"],
              evidence: "The idea was simple, and it quickly spread.",
              why: "Bài lần lượt nói quán sửa đồ là gì, bắt đầu ra sao, buổi ghé diễn ra thế nào, mang lại gì. Đó là giải thích một ý tưởng và kết quả của nó.\n“Comparing the prices of repairs”: chỉ có một câu nhắc giá, không có bảng so sánh nào.\n“Telling a personal story”: người viết không dùng I hay my, không kể chuyện của mình.",
            },
          ],
        },
      ],
    },
    {
      id: "chua-bai", name: "Chữa bài", minutes: 3, blocks: [
        { t: "review" },
        {
          t: "words", title: "Từ nên nhớ trong bài", items: [
            { en: "throw away", ipa: "/ˌθrəʊ əˈweɪ/", vi: "vứt đi", ex: "Many people throw it away and buy another one." },
            { en: "mend", ipa: "/mend/", vi: "sửa, vá", ex: "Volunteers help visitors to mend broken things." },
            { en: "volunteer", ipa: "/ˌvɒlənˈtɪə/", vi: "tình nguyện viên", ex: "They sit down with a volunteer." },
            { en: "founder", ipa: "/ˈfaʊndə/", vi: "người sáng lập", ex: "Its founder wanted to reduce rubbish." },
            { en: "rubbish", ipa: "/ˈrʌbɪʃ/", vi: "rác", ex: "People produce a lot of rubbish." },
            { en: "fault", ipa: "/fɔːlt/", vi: "lỗi, chỗ hỏng", ex: "They look for the fault together." },
            { en: "company", ipa: "/ˈkʌmpəni/", vi: "sự bầu bạn; công ty", ex: "The best part is the company." },
            { en: "spare part", ipa: "/ˌspeə ˈpɑːt/", vi: "linh kiện thay thế", ex: "Spare parts can be hard to find." },
          ],
        },
      ],
    },
    {
      id: "bai-ve-nha", name: "Bài về nhà", minutes: 2, blocks: [
        {
          t: "write", title: "Viết ý chính bằng 1 câu", intro: "Đọc lướt đoạn này trong 30 giây rồi viết ý chính bằng 1 câu, tiếng Anh hoặc tiếng Việt. Viết xong mới xem gợi ý.",
          passage: { title: "Learning late", paras: [{ text: "Children often learn to swim faster than adults, and they are usually less afraid of the water. But adults have some advantages too. They can understand clear instructions, they know why they want to learn, and they can practise on their own. With a patient teacher, many people learn to swim well after the age of fifty." }] },
          sample: "Adults can learn to swim well too, because they have advantages that children do not. (Người lớn vẫn học bơi tốt vì có những lợi thế mà trẻ em không có.) Ý chính nằm sau chữ But.",
        },
        { t: "todo", title: "Làm thêm trước buổi 2", items: ["Chọn 1 bài báo tiếng Anh ngắn. Chỉ đọc câu đầu và câu cuối mỗi đoạn.", "Ghi ý chính mỗi đoạn bằng 3–5 từ.", "Đọc lại cả bài và xem mình đoán đúng mấy đoạn."] },
      ],
    },
  ],
};
