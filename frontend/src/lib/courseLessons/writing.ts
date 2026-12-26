// IELTS Writing, module 1. Bài viết chấm bằng /api/free-tools/writing-check (đề ≤600 ký tự, bài ≥50 từ).
import { lesson, mc } from "./build";
import type { CourseLesson } from "./types";

const COURSE = "ielts-writing";
const QUICK = "Phần 1 trong 2 phần: 5 câu chọn nhanh. Nộp xong, kéo xuống làm phần viết bên dưới.";

export const WRITING: CourseLesson[] = [
  lesson(COURSE, "cau-don-ghep-phuc", "Câu đơn, câu ghép, câu phức", "Sau buổi này bạn nối được các câu ngắn thành câu ghép và câu phức mà không sai dấu câu.", [
    [{
      t: "quiz", title: "Câu nào viết đúng?", qs: [
        mc("k1", "Chọn câu đúng.", ["Because I was tired. I went home.", "Because I was tired, I went home.", "Because I was tired, so I went home."], 1, "Because đã nối hai ý rồi, không cần so. Và phần Because không đứng riêng thành một câu được."),
        mc("k2", "Chọn câu đúng.", ["My city very beautiful.", "My city beautiful very much.", "My city is very beautiful."], 2, "Câu tiếng Anh luôn cần động từ. Tính từ beautiful phải đi với is."),
      ],
    }],
    [
      { t: "text", title: "Vì sao cần cả ba loại câu", body: ["Một trong bốn tiêu chí chấm Writing là **ngữ pháp đa dạng và chính xác**. Bài toàn câu ngắn sẽ khó lên Band 5. Bài toàn câu dài mà sai cũng vậy.", "Mục tiêu của bạn: **viết câu ngắn cho chắc, rồi thêm vài câu ghép và câu phức đúng**."] },
      {
        t: "model", title: "Ba loại câu", parts: [
          { label: "Câu đơn", text: "My street is quiet." },
          { label: "Câu ghép", text: "My street is quiet, but the next street is very noisy." },
          { label: "Câu phức", text: "Although my street is quiet, I can hear the market in the morning." },
        ],
        note: "Câu ghép nối hai câu ngang hàng bằng and, but, so, or. Câu phức có một ý chính và một ý phụ, mở bằng because, although, when, if, hoặc which, who.",
      },
      {
        t: "rules", title: "Bốn lỗi người Việt hay mắc", items: [
          { name: "Although … but", desc: "Tiếng Việt nói tuy… nhưng, **tiếng Anh chỉ dùng một từ**. Bỏ but." },
          { name: "Because … so", desc: "Tương tự: **chọn because hoặc so, không dùng cả hai**." },
          { name: "Nối hai câu bằng dấu phẩy", desc: "Sai: I like my town, it is small. **Đúng: I like my town because it is small.**" },
          { name: "Bỏ quên động từ", desc: "Sai: The people friendly. **Đúng: The people are friendly.**" },
        ],
      },
      { t: "text", title: "Dấu phẩy trong câu phức", body: ["**Ý phụ đứng trước thì có dấu phẩy**: When it rains, the road floods. Ý phụ đứng sau thì thường không: The road floods when it rains."] },
    ],
    [
      {
        t: "quiz", title: "Chọn từ nối", qs: [
          mc("c1", "I wanted to go out, ___ it was raining.", ["so", "but", "because"], 1, "Hai ý trái nhau: muốn đi nhưng trời mưa."),
          mc("c2", "___ the flat is small, it is very comfortable.", ["Although", "Because", "So"], 0, "Nhỏ mà vẫn thoải mái: hai ý trái nhau, và từ nối đứng đầu câu."),
          mc("c3", "The bus was late, ___ I missed my class.", ["so", "or", "although"], 0, "Lỡ lớp là kết quả của xe trễ."),
          mc("c4", "She has a neighbour ___ plays the piano every night.", ["which", "who", "when"], 1, "neighbour là người nên dùng who."),
        ],
      },
      {
        t: "compose", title: "Nối hai câu thành một", intro: "Viết một câu với từ trong ngoặc. Xong rồi mới so với câu mẫu. Có thể có nhiều cách đúng.",
        items: [
          { cue: "The market is noisy. I love shopping there. (although)", sample: "Although the market is noisy, I love shopping there.", note: "Có dấu phẩy vì ý phụ đứng trước. Không thêm but." },
          { cue: "I moved to this area. The rent is cheap. (because)", sample: "I moved to this area because the rent is cheap.", note: "Không cần dấu phẩy trước because." },
          { cue: "There is a small park. Many families go there at weekends. (which hoặc where)", sample: "There is a small park where many families go at weekends.", note: "Đã có where thì bỏ there ở cuối." },
          { cue: "The school closed. Young people have to travel by bus. (so)", sample: "The school closed, so young people have to travel by bus.", note: "Dấu phẩy đứng trước so." },
        ],
      },
    ],
    [
      {
        t: "test", minutes: 4, intro: QUICK, qs: [
          mc("1", "Which sentence is correct?", ["Although it was late, but we kept working.", "Although it was late, we kept working.", "Although it was late. We kept working."], 1, "Although đi một mình, không đi với but, và không tách thành câu riêng."),
          mc("2", "Which sentence is correct?", ["I like my job, it is interesting.", "I like my job because it interesting.", "I like my job because it is interesting."], 2, "Câu đầu nối hai câu chỉ bằng dấu phẩy. Câu hai thiếu is."),
          mc("3", "Which is a complex sentence?", ["When the shop opens, a long line forms.", "The shop opens and a long line forms.", "The shop opens early."], 0, "When mở ra ý phụ nên đây là câu phức. Câu có and là câu ghép."),
          mc("4", "The café, ___ opened last year, is always full.", ["who", "which", "it"], 1, "café là vật nên dùng which."),
          mc("5", "Choose the best way to join: “The road is narrow. Two cars cannot pass.”", ["The road is narrow, so two cars cannot pass.", "The road is narrow, although two cars cannot pass.", "The road is narrow, or two cars cannot pass."], 0, "Không qua được là kết quả của đường hẹp."),
        ],
      },
      {
        t: "essay", task: "GENERAL", min: 60, intro: "Phần 2: viết một đoạn 60–90 từ trong khoảng 8 phút. Dùng ít nhất 2 câu ghép và 2 câu phức.",
        prompt: "Write a paragraph about the area where you live. What do you like about it, and what would you like to change?",
        sample: "I live in a small area near the river. My street is quiet, but there are many shops around the corner. I like living here because my neighbours are friendly. When my mother is ill, they often bring us food. However, there is one thing that I would like to change. The main road floods when it rains, so people cannot get to work on time. If the city repaired the drains, life here would be much easier.",
        checklist: ["Câu nào cũng có chủ ngữ và động từ chưa?", "Có chỗ nào viết Although … but hoặc Because … so không?", "Có chỗ nào nối hai câu chỉ bằng dấu phẩy không?", "Đếm lại: đủ 2 câu ghép và 2 câu phức chưa?"],
      },
    ],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 2", items: ["Sửa đoạn văn của bạn theo góp ý, viết lại sạch một lần.", "Viết 5 câu về ngày hôm nay: 1 câu đơn, 2 câu ghép, 2 câu phức.", "Đọc to từng câu. Chỗ nào phải dừng lại quá lâu thì tách thành hai câu."] }],
  ]),

  lesson(COURSE, "doan-van-cau-chu-de", "Đoạn văn có câu chủ đề", "Sau buổi này bạn viết được một đoạn có câu chủ đề, lời giải thích và ví dụ, không lạc ý.", [
    [{
      t: "quiz", title: "Câu nào lạc đề?", intro: "Đọc đoạn văn rồi tìm câu không thuộc về đoạn này.",
      passage: { title: "Walking to school", paras: [{ text: "(1) Walking to school is good for children. (2) They get some exercise before they sit down in class. (3) My school has a new library. (4) They also learn how to cross the road safely." }] },
      qs: [mc("k1", "Câu nào nên bỏ?", ["Câu 2", "Câu 3", "Câu 4"], 1, "Cả đoạn nói về lợi ích của đi bộ tới trường. Thư viện mới không liên quan.")],
    }],
    [
      { t: "text", title: "Một đoạn chỉ có một ý", body: ["Giám khảo đọc câu đầu tiên của mỗi đoạn để biết đoạn đó nói gì. Câu đó gọi là câu chủ đề. Mọi câu còn lại chỉ làm một việc: **chứng minh câu chủ đề là đúng**."] },
      {
        t: "model", title: "Đoạn văn mẫu, tách từng phần", parts: [
          { label: "Câu chủ đề", text: "Learning to cook helps young people to save money." },
          { label: "Giải thích", text: "A meal made at home usually costs less than the same meal in a restaurant, because you only pay for the ingredients." },
          { label: "Ví dụ", text: "For example, my brother used to buy lunch every day. Now he cooks rice and eggs at home, and he spends about half as much." },
          { label: "Chốt lại", text: "This small change can make a big difference over a year." },
        ],
        note: "Câu chốt không bắt buộc. Nếu hết giờ, bỏ câu này trước, đừng bỏ ví dụ.",
      },
      {
        t: "rules", title: "Câu chủ đề tốt", items: [
          { name: "Nêu một ý, không nêu sự thật hiển nhiên", desc: "Yếu: Many people cook. **Tốt hơn: Cooking at home saves money.**" },
          { name: "Không quá rộng", desc: "Yếu: Cooking has many advantages. Bạn sẽ phải viết nhiều đoạn mới chứng minh hết." },
          { name: "Không quá hẹp", desc: "Yếu: I cooked rice yesterday. Đây là ví dụ, **không phải ý chính**." },
        ],
      },
      { t: "text", title: "Khi bí phần giải thích", body: ["Hãy tự hỏi: **Vì sao? Rồi sao nữa?** Trả lời hai câu hỏi đó bằng tiếng Anh đơn giản là bạn có phần giải thích."] },
    ],
    [
      {
        t: "quiz", title: "Chọn câu chủ đề cho đoạn", qs: [
          mc("c1", "___ They can talk to a doctor by video, and they do not need to travel for hours. My grandmother, who lives in the mountains, does this every month.", ["My grandmother is ill.", "The internet helps people in distant places to get medical care.", "The internet is very popular."], 1, "Các câu sau đều nói về việc khám bệnh từ xa. Câu 1 quá hẹp, câu 3 quá rộng."),
          mc("c2", "___ When a team wins, everybody shares the result. When it loses, players have to support each other. These habits are useful later at work.", ["Team sports teach children to work with others.", "Children should win every match.", "Football is a team sport."], 0, "Cả đoạn nói về cùng chia sẻ, hỗ trợ nhau."),
          mc("c3", "Câu nào là phần giải thích cho: “Living in a big city can be stressful.”", ["I live in Hanoi.", "Big cities have tall buildings.", "People spend a lot of time in traffic and have little time to rest."], 2, "Nó trả lời câu hỏi Vì sao căng thẳng?"),
        ],
      },
      {
        t: "compose", title: "Viết từng phần của một đoạn", intro: "Chủ đề: đọc sách giấy. Mỗi ô viết 1–2 câu.",
        items: [
          { cue: "Câu chủ đề: đọc sách giấy có một lợi ích gì? Chỉ nêu 1.", sample: "Reading paper books helps people to concentrate.", note: "Một ý, đủ rõ để chứng minh trong 3 câu." },
          { cue: "Giải thích: vì sao?", sample: "A book has no messages or videos, so readers are not interrupted every few minutes.", note: "So nối nguyên nhân với kết quả." },
          { cue: "Ví dụ: của bạn hoặc một người bạn biết.", sample: "For example, I can read a novel for an hour, but I check my phone every ten minutes when I read on a screen.", note: "Ví dụ có con số hoặc người cụ thể thì thuyết phục hơn." },
        ],
      },
    ],
    [
      {
        t: "test", minutes: 4, intro: QUICK, qs: [
          mc("1", "Which is the best topic sentence for a paragraph about exercise and sleep?", ["Exercise is good.", "Regular exercise can help people to sleep better.", "I went running last night."], 1, "Nêu đúng một ý và đủ hẹp. Câu 1 quá rộng, câu 3 là ví dụ."),
          mc("2", "Topic sentence: “Working from home saves time.” Which sentence supports it?", ["Some people feel lonely at home.", "Many companies have offices.", "Workers do not need to travel to the office."], 2, "Không phải đi lại là lý do tiết kiệm thời gian."),
          mc("3", "What should follow “For example,”?", ["a specific case", "a new main idea", "the same sentence again"], 0, "Sau For example là một trường hợp cụ thể."),
          mc("4", "Which sentence does NOT belong in a paragraph about saving water at home?", ["Short showers use less water.", "Rivers are beautiful in summer.", "People can wash fruit in a bowl."], 1, "Sông đẹp không liên quan tới tiết kiệm nước trong nhà."),
          mc("5", "Where does the topic sentence usually go?", ["at the beginning", "in the middle", "after the example"], 0, "Đặt ở đầu để người đọc biết ngay đoạn nói gì."),
        ],
      },
      {
        t: "essay", task: "GENERAL", min: 70, intro: "Phần 2: viết một đoạn 70–110 từ trong khoảng 8 phút. Đủ 3 phần: câu chủ đề, giải thích, ví dụ.",
        prompt: "Why is it useful for young people to learn to cook? Write one paragraph. Give ONE reason, explain it and add an example.",
        sample: "Learning to cook helps young people to eat more healthily. When people cannot cook, they often buy fast food, which usually contains a lot of salt and fat. People who prepare their own meals can choose fresh ingredients and decide how much sugar or oil to use. For example, when my cousin moved to the city for university, she ate instant noodles almost every day and often felt tired. After she learned a few simple dishes, she started to eat vegetables with every meal and had more energy for her studies.",
        checklist: ["Câu đầu tiên có nêu đúng một lý do không?", "Có câu nào không chứng minh cho lý do đó không? Nếu có, bỏ đi.", "Phần giải thích đã trả lời câu hỏi Vì sao chưa?", "Ví dụ có người hoặc tình huống cụ thể chưa?"],
      },
    ],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 3", items: ["Viết lại đoạn văn theo góp ý của AI.", "Viết thêm một đoạn với lý do khác cho cùng đề bài.", "Đọc một bài báo tiếng Anh, gạch câu chủ đề của 3 đoạn."] }],
  ]),

  lesson(COURSE, "task-1-xu-huong", "Task 1: mô tả xu hướng", "Sau buổi này bạn viết được câu tổng quan và mô tả số liệu tăng, giảm trên biểu đồ đường.", [
    [
      { t: "text", body: ["Nhìn biểu đồ trong 30 giây, đừng đọc từng con số. Chỉ trả lời: **điều gì nổi bật nhất?**"] },
      { t: "chart", title: "How people in one city read the news, 2010–2025", unit: "%", x: ["2010", "2015", "2020", "2025"], series: [{ name: "Paper", values: [62, 48, 30, 18] }, { name: "Phone", values: [10, 35, 58, 71] }] },
      { t: "quiz", title: "Điều gì nổi bật nhất?", qs: [mc("k1", "Chọn câu tóm tắt đúng nhất.", ["Năm 2015, 48% người đọc báo giấy.", "Đọc trên điện thoại tăng mạnh, còn báo giấy giảm mạnh.", "Mọi người đọc nhiều tin tức hơn trước."], 1, "Câu 1 chỉ là một chi tiết. Câu 3 biểu đồ không nói tới.")] },
    ],
    [
      { t: "text", title: "Task 1 chấm điều gì", body: ["Bạn có khoảng **20 phút để viết ít nhất 150 từ** mô tả một biểu đồ. **Không nêu ý kiến, không đoán lý do**. Chỉ báo cáo những gì nhìn thấy.", "**Bài không có câu tổng quan rất khó đạt điểm cao** ở tiêu chí đầu tiên. Vì vậy, đây là câu bạn phải tập trước."] },
      {
        t: "model", title: "Bốn phần của một bài Task 1", parts: [
          { label: "Mở bài", text: "The line graph shows how people in one city read the news between 2010 and 2025." },
          { label: "Tổng quan", text: "Overall, reading on phones became much more common, while the use of paper newspapers fell." },
          { label: "Thân bài 1", text: "In 2010, 62% of people read paper newspapers. This figure fell steadily to 18% in 2025." },
          { label: "Thân bài 2", text: "By contrast, only 10% of people used their phones for news in 2010, but this rose sharply to 58% in 2020 and reached 71% in 2025." },
        ],
        note: "Tổng quan không có con số nào. Con số để dành cho thân bài.",
      },
      {
        t: "rules", title: "Từ để tả tăng và giảm", items: [
          { name: "Tăng", desc: "rise, increase, grow, reach (chạm mốc). Quá khứ: **rose, increased, grew, reached**." },
          { name: "Giảm", desc: "fall, decrease, drop. Quá khứ: **fell, decreased, dropped**." },
          { name: "Không đổi", desc: "stay the same, remain stable." },
          { name: "Nhanh hay chậm", desc: "**sharply là mạnh, steadily là đều, slightly là nhẹ**." },
          { name: "Giới từ", desc: "from 62% to 18% là từ mức này tới mức kia. **by 44 points là chênh bao nhiêu**. at 71% là đứng ở mức." },
        ],
      },
    ],
    [
      {
        t: "quiz", title: "Chọn từ đúng", intro: "Số liệu lấy từ biểu đồ ở bước Khởi động.", qs: [
          mc("c1", "The use of phones ___ from 10% to 35% between 2010 and 2015.", ["rise", "rose", "risen"], 1, "Mốc thời gian đã qua nên dùng quá khứ: rose."),
          mc("c2", "Paper newspapers fell ___ 62% in 2010 ___ 18% in 2025.", ["from … to", "by … at", "to … from"], 0, "Từ mức này tới mức kia: from … to."),
          mc("c3", "Between 2010 and 2025, paper use fell ___ 44 percentage points.", ["at", "by", "to"], 1, "62 trừ 18 là 44: phần chênh lệch dùng by."),
          mc("c4", "Câu nào là câu tổng quan tốt?", ["Overall, phones replaced paper as the most common way to read the news.", "Overall, 62% of people read newspapers in 2010.", "Overall, I think phones are better."], 0, "Câu 2 là chi tiết có số. Câu 3 nêu ý kiến."),
        ],
      },
      {
        t: "compose", title: "Viết từng câu về biểu đồ khác", intro: "Số người ghé một công viên: năm 2018 là 20.000, năm 2020 là 8.000, năm 2024 là 35.000.",
        items: [
          { cue: "Tả từ 2018 tới 2020. (fall, sharply)", sample: "The number of visitors fell sharply from 20,000 in 2018 to 8,000 in 2020.", note: "Trạng từ đứng ngay sau động từ." },
          { cue: "Tả từ 2020 tới 2024. (rise, reach)", sample: "After that, it rose again and reached 35,000 in 2024.", note: "it thay cho the number of visitors." },
          { cue: "Viết câu tổng quan, không dùng con số.", sample: "Overall, the number of visitors was higher at the end of the period than at the beginning, although it dropped in the middle.", note: "So đầu với cuối, rồi thêm một điểm lạ." },
        ],
      },
    ],
    [
      {
        t: "test", minutes: 4, intro: QUICK, qs: [
          mc("1", "The figure ___ stable between 2015 and 2018.", ["remained", "rose", "reached"], 0, "stable là ổn định, đi với remain."),
          mc("2", "“The price rose slightly” means it went up…", ["a lot", "a little", "every year"], 1, "slightly là một chút."),
          mc("3", "Sales increased from 100 to 150. Which is correct?", ["Sales increased by 50.", "Sales increased by 150.", "Sales increased at 50."], 0, "by đi với phần chênh lệch: 150 trừ 100."),
          mc("4", "Which sentence should NOT be in a Task 1 answer?", ["The number of students doubled.", "The figure fell in 2020.", "In my opinion, the government should help."], 2, "Task 1 không nêu ý kiến."),
          mc("5", "What must an overview include?", ["exact numbers for every year", "the main trends", "your reasons"], 1, "Tổng quan chỉ nêu xu hướng chính."),
        ],
      },
      { t: "chart", title: "How people in one town travelled to work, 2005–2025", unit: "%", x: ["2005", "2010", "2015", "2020", "2025"], series: [{ name: "Car", values: [40, 52, 60, 55, 45] }, { name: "Bicycle", values: [25, 18, 12, 20, 34] }] },
      {
        t: "essay", task: "GENERAL", min: 70, intro: "Phần 2: viết về biểu đồ ở trên, khoảng 8 phút. Bài thi thật cần 150 từ. Hôm nay bạn viết 70–110 từ: 1 câu mở bài, 1 câu tổng quan và 1 đoạn tả số liệu.",
        prompt: "Describe the line graph: one introduction sentence, one overview sentence and one paragraph with figures. Do not give opinions.\nThe graph shows how people in one town travelled to work.\nCar: 40% in 2005, 52% in 2010, 60% in 2015, 55% in 2020, 45% in 2025.\nBicycle: 25% in 2005, 18% in 2010, 12% in 2015, 20% in 2020, 34% in 2025.",
        sample: "The line graph shows the percentage of people in one town who travelled to work by car and by bicycle between 2005 and 2025.\n\nOverall, the car was the more popular choice throughout the period, but the gap between the two became much smaller by the end.\n\nIn 2005, 40% of people drove to work. This figure rose steadily and reached 60% in 2015, before it fell to 45% in 2025. The use of bicycles followed the opposite pattern. It dropped from 25% in 2005 to 12% in 2015, and then rose sharply to 34% in 2025.",
        checklist: ["Có câu bắt đầu bằng Overall và không chứa con số chưa?", "Động từ đã ở thì quá khứ chưa: rose, fell, reached?", "from … to, by, at dùng đúng chưa?", "Có lỡ nêu lý do hoặc ý kiến không?"],
      },
    ],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 4", items: ["Viết lại bài theo góp ý, chú ý câu tổng quan.", "Quay lại biểu đồ ở bước Khởi động và tự viết một bài 70–110 từ, không nhìn bài mẫu.", "Học thuộc 3 cặp: rise–rose, fall–fell, grow–grew."] }],
  ]),

  lesson(COURSE, "task-2-doc-de-lap-dan-y", "Task 2: đọc đề và lập dàn ý", "Sau buổi này bạn hiểu đề hỏi gì và có dàn ý trong 5 phút, trước khi viết chữ đầu tiên.", [
    [{
      t: "quiz", title: "Đề này hỏi gì?", qs: [
        mc("k1", "Some people think that children should not have mobile phones. To what extent do you agree or disagree?", ["Viết về lịch sử điện thoại", "Nói bạn đồng ý tới mức nào và vì sao", "Kể tên các loại điện thoại"], 1, "To what extent do you agree là hỏi quan điểm của bạn và lý do."),
        mc("k2", "Một bạn viết bài về việc người lớn nghiện điện thoại cho đề trên. Lỗi là gì?", ["Lạc đề, vì đề nói về trẻ em", "Quá ngắn", "Không có lỗi"], 0, "Bỏ sót chữ children là lạc đề, viết hay tới đâu cũng mất điểm."),
      ],
    }],
    [
      { t: "text", title: "5 phút đầu quyết định cả bài", body: ["Task 2 cần **ít nhất 250 từ trong khoảng 40 phút và tính điểm gấp đôi Task 1**. Nhiều bạn viết ngay để kịp giờ, tới giữa bài thì hết ý hoặc lạc đề.", "Hãy dùng **5 phút đầu để đọc đề và lập dàn ý**. Bạn sẽ viết nhanh hơn ở 35 phút sau."] },
      {
        t: "rules", title: "Đọc đề bằng ba câu hỏi", items: [
          { name: "Chủ đề là gì?", desc: "Ví dụ: mobile phones." },
          { name: "Giới hạn ở đâu?", desc: "Ai, ở đâu, khi nào: children. Đây là **chỗ hay bị bỏ sót nhất**." },
          { name: "Phải làm gì?", desc: "Agree or disagree: nêu quan điểm. Discuss both views: **nói cả hai phía rồi nêu ý mình**. Causes and solutions: nguyên nhân và cách giải quyết." },
        ],
      },
      {
        t: "model", title: "Dàn ý 4 đoạn cho đề về trẻ em và điện thoại", intro: "Dàn ý chỉ cần từ khóa, không cần câu hoàn chỉnh.", parts: [
          { label: "Mở bài", text: "Topic in my own words + my opinion: mostly disagree" },
          { label: "Thân bài 1", text: "Safety: can call parents. Example: late school bus" },
          { label: "Thân bài 2", text: "Learning: dictionary, maps. But need rules at night" },
          { label: "Kết bài", text: "Phones are useful if parents set rules" },
        ],
        note: "Mỗi thân bài chỉ một ý chính, kèm một ví dụ. Hai ý viết kỹ tốt hơn bốn ý viết lướt.",
      },
      { t: "text", title: "Mở bài chỉ cần 2 câu", body: ["Câu 1: **nói lại đề bằng từ của bạn**. Chép nguyên đề không được tính là từ của bạn. Câu 2: **trả lời thẳng câu hỏi**."] },
    ],
    [
      {
        t: "quiz", title: "Phân tích đề", qs: [
          mc("c1", "Many young people in cities do not exercise enough. What are the causes, and what can be done? Giới hạn của đề là gì?", ["người trẻ ở thành phố", "mọi người trên thế giới", "vận động viên"], 0, "young people in cities: cả hai phần đều phải giữ."),
          mc("c2", "Với đề trên, hai thân bài nên là gì?", ["Lợi ích và tác hại của thể thao", "Nguyên nhân và giải pháp", "Quan điểm A và quan điểm B"], 1, "Đề hỏi causes và what can be done."),
          mc("c3", "Some say museums should be free. Others think visitors should pay. Discuss both views and give your opinion. Thiếu phần nào thì mất điểm nặng?", ["Lịch sử bảo tàng", "Một ví dụ về bảo tàng ở nước ngoài", "Một trong hai quan điểm, hoặc ý kiến của bạn"], 2, "Đề yêu cầu 3 việc: quan điểm 1, quan điểm 2 và ý kiến."),
          mc("c4", "Câu nào là câu nêu quan điểm rõ ràng?", ["This is a topic that many people discuss.", "I agree that museums should be free because everyone can then learn from them.", "Some people agree and some disagree."], 1, "Câu 1 và 3 chưa cho biết bạn nghĩ gì."),
        ],
      },
      {
        t: "compose", title: "Lập dàn ý cho đề này", intro: "Schools should teach students how to manage money. To what extent do you agree or disagree?",
        items: [
          { cue: "Chủ đề, giới hạn, việc phải làm là gì? Ghi bằng tiếng Việt cũng được.", sample: "Topic: managing money. Limit: at school. Task: say how far I agree and why." },
          { cue: "Viết lại đề bằng từ của bạn, 1 câu.", sample: "It is sometimes said that lessons about money should be part of school life.", note: "schools should teach đổi thành be part of school life." },
          { cue: "Nêu quan điểm, 1 câu.", sample: "I completely agree, because many teenagers start to earn and spend money before they leave school." },
          { cue: "Ghi 2 ý chính cho 2 thân bài, mỗi ý kèm 1 ví dụ.", sample: "1. Avoid debt: cousin with a credit card. 2. Parents may not know how to teach it: many never learned." },
        ],
      },
    ],
    [
      {
        t: "test", minutes: 4, intro: QUICK, qs: [
          mc("1", "“Discuss both views and give your own opinion.” How many things must you do?", ["one", "two", "three"], 2, "Quan điểm 1, quan điểm 2, và ý kiến của bạn."),
          mc("2", "Question: “Older people should live with their children.” Which idea is off topic?", ["Children can help when parents are ill.", "Young children need more playgrounds.", "Older parents may want their own space."], 1, "children ở đây là con cái đã trưởng thành, không phải trẻ nhỏ."),
          mc("3", "Which is the best way to rewrite “Cities should have more parks”?", ["Cities should have more parks.", "Parks are beautiful places.", "Urban areas need more green spaces."], 2, "Giữ nghĩa, đổi từ. Câu 1 chép lại đề, câu 2 đổi nghĩa."),
          mc("4", "How many main ideas should one body paragraph have?", ["one", "three", "as many as possible"], 0, "Một ý, giải thích kỹ và có ví dụ."),
          mc("5", "How long should you spend on the plan in Task 2?", ["about 5 minutes", "about 20 minutes", "no time"], 0, "Khoảng 5 phút trong 40 phút."),
        ],
      },
      {
        t: "essay", task: "GENERAL", min: 80, intro: "Phần 2: viết mở bài và thân bài đầu tiên, 80–120 từ, khoảng 8 phút. Dùng dàn ý bạn vừa lập ở bước trước. Hôm nay chưa cần viết cả bài 250 từ.",
        prompt: "Schools should teach students how to manage money. To what extent do you agree or disagree?\nWrite ONLY the introduction (2 sentences) and the first body paragraph.",
        sample: "It is sometimes said that lessons about money should be part of school life. I completely agree, because many teenagers start to earn and spend money before they leave school.\n\nThe main reason is that these lessons could help young people to avoid debt. Banks and shops often make it easy to borrow, but they do not always explain the real cost clearly. For example, my cousin got a credit card at eighteen and bought a new phone with it. He only paid a small amount each month, so in the end the phone cost him almost twice as much. A few simple lessons at school could have prevented this mistake.",
        checklist: ["Mở bài đã trả lời thẳng câu hỏi chưa?", "Có chép nguyên cụm từ dài của đề không?", "Thân bài có đúng một ý, một giải thích, một ví dụ chưa?", "Có câu nào lạc khỏi chữ schools và money không?"],
      },
    ],
    [{ t: "review" }],
    [{ t: "todo", title: "Trước khi sang module 2", items: ["Viết nốt thân bài 2 và kết bài theo dàn ý của bạn, đủ 250 từ.", "Dán cả bài vào công cụ Chấm Writing miễn phí, chọn IELTS Task 2, để biết band ước tính.", "Lập dàn ý 5 phút cho 2 đề khác, không cần viết bài."] }],
  ]),
];
