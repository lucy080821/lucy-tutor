// IELTS Speaking, module 1. Câu hỏi AI chấm nằm ở courseTalks.json (máy chủ giữ bản chép), câu trả lời mẫu ở `samples` bên dưới.
import { lesson, mc } from "./build";
import type { CourseLesson } from "./types";

const COURSE = "ielts-speaking";

export const SPEAKING: CourseLesson[] = [
  lesson(COURSE, "tra-loi-du-y-ve-ban-than", "Part 1: trả lời đủ ý về bản thân", "Sau buổi này bạn trả lời câu hỏi về quê quán, công việc, sở thích bằng 2–3 câu, không chỉ một từ.", [
    [{
      t: "quiz", title: "Câu trả lời nào tốt hơn?", intro: "Giám khảo hỏi: Do you like your hometown?", qs: [
        mc("k1", "Chọn câu trả lời tốt nhất cho Part 1.", ["Yes.", "Yes, I do. It's a small town by the sea, and the people are really friendly.", "My hometown was founded in 1802 and its economy is based on fishing, tourism and…"], 1, "Trả lời thẳng rồi thêm chi tiết. Một từ thì quá ngắn. Câu cuối giống bài học thuộc và không trả lời câu hỏi có thích hay không."),
      ],
    }],
    [
      { t: "text", title: "Part 1 diễn ra thế nào", body: ["Part 1 kéo dài 4–5 phút. Giám khảo hỏi những chuyện quen thuộc: nơi ở, việc làm hoặc học, sở thích. Không có câu trả lời đúng hay sai.", "Mỗi câu nên nói 2–3 câu, khoảng 10–20 giây. Ngắn quá thì giám khảo không có gì để chấm. Dài quá thì bạn dễ lạc đề và bị ngắt lời."] },
      {
        t: "model", title: "Công thức 3 bước", voice: "a", intro: "Câu hỏi: What do you do in your free time?", parts: [
          { label: "Trả lời thẳng", text: "I usually play badminton in my free time." },
          { label: "Thêm chi tiết", text: "I play with my sister at a small club near our house, twice a week." },
          { label: "Thêm cảm xúc", text: "It helps me to relax after a long day." },
        ],
        note: "Nếu bí, chỉ cần hai bước đầu. Chi tiết dễ thêm nhất là ở đâu, với ai, bao lâu một lần.",
      },
      {
        t: "rules", title: "Mất điểm vì những thứ này", items: [
          { name: "Học thuộc cả bài", desc: "Giám khảo nhận ra ngay vì giọng đều và không khớp câu hỏi. Chỉ nên thuộc cụm từ." },
          { name: "Lặp lại nguyên câu hỏi", desc: "Hỏi Where is your hometown? thì nói It's in Nam Dinh, không cần My hometown is located in…" },
          { name: "Nói sai thì của động từ", desc: "Thói quen dùng hiện tại đơn: I play, she plays. Nhớ s với he, she, it." },
        ],
      },
    ],
    [
      { t: "lines", title: "Đọc theo những câu mở đầu hay dùng", intro: "Nghe, đọc theo, rồi ghi âm. Sau này bạn chỉ cần thay phần thông tin của mình.", items: [
        { en: "I'm from a small town near the sea.", vi: "Tôi đến từ một thị trấn nhỏ gần biển." },
        { en: "What I like most is the food.", vi: "Điều tôi thích nhất là đồ ăn." },
        { en: "I work as an accountant in the city centre.", vi: "Tôi làm kế toán ở trung tâm thành phố." },
        { en: "I usually spend my weekends with my family.", vi: "Tôi thường dành cuối tuần với gia đình." },
      ] },
      {
        t: "quiz", title: "Thêm câu nào cho hợp?", qs: [
          mc("c1", "Do you work or study? “I'm a student.” Thêm câu nào?", ["I'm in my second year, and I study marketing.", "Students are important for society.", "Yes, I do."], 0, "Chi tiết về chính bạn. Câu 2 nói chung chung, câu 3 không hợp dạng câu hỏi."),
          mc("c2", "Do you like music? “Yes, I love it.” Thêm câu nào?", ["Music has existed for thousands of years.", "I listen to it on the bus every morning.", "Do you like music too?"], 1, "Ở đâu, khi nào là chi tiết dễ thêm nhất."),
        ],
      },
      {
        t: "compose", title: "Chuẩn bị ý của chính bạn", intro: "Ghi vài từ khóa thôi, đừng viết cả câu. Bước sau bạn sẽ nói.", items: [
          { cue: "Quê bạn: ở đâu, có gì đáng nhớ?", sample: "Nam Dinh, small, famous for noodle soup, quiet" },
          { cue: "Lúc rảnh: làm gì, ở đâu, với ai, bao lâu một lần?", sample: "badminton, club near house, sister, twice a week" },
        ],
      },
    ],
    [{
      t: "talk", intro: "5 câu hỏi, giống phần đầu Part 1. Bấm Nghe, nghĩ 2–3 giây rồi bấm Trả lời. Mỗi câu nói 2–3 câu. Nói lại được, lần sau thay lần trước.",
      samples: [
        "It's in Nam Dinh, in the north of Vietnam. It's a small city, about two hours from Hanoi.",
        "I like the food most. There's a noodle shop near my house that my family has visited for twenty years.",
        "I'm a student. I'm in my second year at university, and I study marketing.",
        "I usually play badminton. I go to a small club with my sister twice a week, and it helps me relax.",
        "With my grandparents. They live nearby, so we cook lunch together every Sunday.",
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 2", items: ["Đọc to câu của bạn đã được sửa ở phần Chữa bài, mỗi câu 3 lần.", "Tự ghi âm câu trả lời cho: What do you usually have for lunch? Do you like the area where you live?", "Nghe lại và đếm: câu nào dưới 2 câu thì nói lại."] }],
  ]),

  lesson(COURSE, "them-ly-do-va-vi-du", "Thêm lý do và ví dụ", "Sau buổi này câu trả lời nào của bạn cũng có thêm một lý do và một ví dụ, nên không còn cụt.", [
    [{
      t: "quiz", title: "Thiếu gì?", intro: "Do you like cooking? “Yes, I like cooking. It's good. I like it very much.”", qs: [
        mc("k1", "Câu trả lời này thiếu gì?", ["Từ vựng khó", "Lý do và ví dụ", "Lời chào"], 1, "Ba câu nhưng chỉ có một ý lặp lại. Người nghe vẫn chưa biết vì sao bạn thích."),
      ],
    }],
    [
      { t: "text", title: "Hai câu hỏi thầm trong đầu", body: ["Sau câu trả lời thẳng, hãy tự hỏi: Vì sao? Ví dụ như thế nào? Trả lời hai câu đó là bạn có ngay 2 câu nữa.", "Lý do không cần sâu sắc. Giám khảo chấm tiếng Anh, không chấm ý tưởng."] },
      {
        t: "model", title: "Trả lời, lý do, ví dụ", voice: "a", intro: "Câu hỏi: Do you like cooking?", parts: [
          { label: "Trả lời", text: "Yes, I really enjoy it." },
          { label: "Lý do", text: "The main reason is that it helps me to forget about work." },
          { label: "Ví dụ", text: "Last Sunday, for example, I spent two hours making soup, and I felt great." },
        ],
      },
      {
        t: "rules", title: "Cụm từ nối, dùng ngay được", items: [
          { name: "Lý do", desc: "because…, The main reason is that…, mainly because…" },
          { name: "Ví dụ", desc: "For example…, for instance…, Last week, for example…" },
          { name: "Chọn giữa hai thứ", desc: "I'd say the morning. I prefer mornings to evenings." },
          { name: "Không thích cũng được", desc: "Not really, to be honest. … Nói thật dễ hơn bịa." },
        ],
      },
      { t: "text", title: "Đừng dùng cùng một cụm cho mọi câu", body: ["Nếu câu nào cũng bắt đầu bằng because, bài nói nghe rất máy móc. Đổi giữa 2–3 cụm là đủ."] },
    ],
    [
      { t: "lines", title: "Đọc theo cụm từ nối", intro: "Nối liền các chữ, đừng dừng giữa cụm.", items: [
        { en: "The main reason is that it saves time.", vi: "Lý do chính là nó tiết kiệm thời gian." },
        { en: "I prefer mornings to evenings.", vi: "Tôi thích buổi sáng hơn buổi tối." },
        { en: "Not really, to be honest.", vi: "Thật ra thì không hẳn." },
        { en: "Last week, for example, I took the bus to work.", vi: "Tuần trước chẳng hạn, tôi đi xe buýt đi làm." },
      ] },
      {
        t: "quiz", title: "Lý do hay ví dụ?", qs: [
          mc("c1", "“Last month I read three books on the bus.”", ["lý do", "ví dụ"], 1, "Có thời gian và con số cụ thể: đây là ví dụ."),
          mc("c2", "“It's much cheaper than driving.”", ["lý do", "ví dụ"], 0, "Trả lời câu hỏi Vì sao."),
          mc("c3", "I prefer studying at night ___ it's quiet then.", ["because", "for example", "so"], 0, "Yên tĩnh là lý do."),
        ],
      },
      {
        t: "compose", title: "Tập nghĩ nhanh", intro: "Mỗi câu ghi 1 lý do và 1 ví dụ, chỉ cần từ khóa.", items: [
          { cue: "Do you like rainy days?", sample: "Reason: stay in, read. Example: last Saturday, finished a novel" },
          { cue: "Do you prefer eating at home or in restaurants?", sample: "Home. Reason: cheaper, healthier. Example: mum's fish on Fridays" },
        ],
      },
    ],
    [{
      t: "talk", intro: "4 câu hỏi. Mỗi câu cố gắng đủ 3 phần: trả lời, lý do, ví dụ. Không thích cũng được, cứ nói thật.",
      samples: [
        "Yes, I really enjoy it. The main reason is that it helps me to forget about work. Last Sunday, for example, I spent two hours making soup.",
        "I prefer mornings, mainly because my head is clear then. For instance, I always learn new words before breakfast.",
        "Yes, very. If I don't eat in the morning, I can't concentrate. Last week I skipped breakfast before a meeting, and I felt awful.",
        "Not very often, to be honest. The bus stop is far from my house, so I usually ride my motorbike. But I took the train to Hue last summer, and I loved it.",
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 3", items: ["Mỗi ngày chọn 1 thứ quanh bạn và nói 3 câu: thích hay không, vì sao, ví dụ.", "Đọc to câu của bạn đã được sửa ở phần Chữa bài.", "Nói lại 4 câu hỏi hôm nay với lý do khác."] }],
  ]),

  lesson(COURSE, "ke-chuyen-bang-thi-qua-khu", "Kể chuyện bằng thì quá khứ", "Sau buổi này bạn kể được cuối tuần trước hay một chuyến đi mà động từ không nhảy lung tung giữa hiện tại và quá khứ.", [
    [{
      t: "quiz", title: "Tìm chỗ sai", qs: [
        mc("k1", "“Last weekend I go to Da Lat with my friends and we eat a lot.”", ["go và eat phải là went và ate", "Last weekend phải đứng cuối câu", "Không có lỗi"], 0, "Last weekend là quá khứ nên mọi động từ đều phải đổi."),
      ],
    }],
    [
      { t: "text", title: "Lỗi số một của người Việt khi nói", body: ["Tiếng Việt không đổi động từ theo thời gian, nên khi nói nhanh bạn dễ quên. Giám khảo nghe thấy ngay, vì lỗi này lặp lại ở mọi câu.", "Mẹo: câu hỏi có did, last, when you were a child thì bật chế độ quá khứ trước khi mở miệng."] },
      {
        t: "model", title: "Kể một chuyện ngắn trong 4 câu", voice: "b", intro: "Câu hỏi: Tell me about the last trip you took.", parts: [
          { label: "Khi nào, ở đâu", text: "Last month I went to Da Lat with two friends." },
          { label: "Đã làm gì", text: "We rented motorbikes and rode around the lakes." },
          { label: "Một chuyện đáng nhớ", text: "On the second day it rained, so we sat in a café and talked for hours." },
          { label: "Cảm thấy ra sao", text: "I was cold, but I had a great time." },
        ],
      },
      {
        t: "rules", title: "Động từ hay dùng nhất, nên thuộc", items: [
          { name: "go, have, see, eat", desc: "went, had, saw, ate" },
          { name: "take, buy, give, think", desc: "took, bought, gave, thought" },
          { name: "meet, feel, come, make", desc: "met, felt, came, made" },
          { name: "is, are", desc: "was, were. I was tired. We were late." },
          { name: "Động từ có đuôi -ed", desc: "Nhớ đọc âm cuối: watched đọc /t/, played đọc /d/, visited đọc /ɪd/." },
        ],
      },
      { t: "text", title: "Sau did, động từ trở về nguyên gốc", body: ["Sai: I didn't went. Đúng: I didn't go. Chữ did đã mang quá khứ rồi."] },
    ],
    [
      { t: "lines", title: "Đọc theo, giữ rõ đuôi động từ", intro: "Chú ý những chữ went, stayed, watched, visited.", items: [
        { en: "I stayed at home and watched a film.", vi: "Tôi ở nhà và xem một bộ phim." },
        { en: "We visited my grandparents last Sunday.", vi: "Chủ Nhật trước chúng tôi thăm ông bà." },
        { en: "I didn't go out because it rained.", vi: "Tôi không ra ngoài vì trời mưa." },
        { en: "She was really happy when she opened it.", vi: "Cô ấy rất vui khi mở nó ra." },
      ] },
      {
        t: "quiz", title: "Đổi sang quá khứ", qs: [
          mc("c1", "Yesterday I ___ my old teacher in the market.", ["meet", "met", "meeted"], 1, "meet là động từ bất quy tắc: met."),
          mc("c2", "We didn't ___ any photos.", ["took", "taken", "take"], 2, "Sau didn't dùng nguyên gốc."),
          mc("c3", "The food ___ delicious, and we ___ a lot.", ["was / ate", "is / ate", "was / eat"], 0, "Cả hai đều ở quá khứ."),
          mc("c4", "When I was a child, I ___ to school.", ["walk", "walked", "walking"], 1, "When I was a child là quá khứ."),
        ],
      },
    ],
    [{
      t: "talk", intro: "4 câu hỏi về quá khứ. Trước khi nói, chọn sẵn 3 động từ bạn sẽ dùng và đổi chúng sang quá khứ trong đầu.",
      samples: [
        "I stayed at home on Saturday and cleaned my room. On Sunday I went to a café with two friends, and we talked for hours. It was really relaxing.",
        "Last month I went to Da Lat by bus. We rented motorbikes and rode around the lakes. It rained on the second day, but I had a great time.",
        "Yes, I did. I loved drawing, and my teacher put my pictures on the wall. I didn't like maths, though.",
        "I gave my mother a scarf for her birthday. I bought it at a small shop near my office. She was really happy, and she wore it the next day.",
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 4", items: ["Mỗi tối nói 4 câu về ngày hôm đó, ghi âm lại.", "Nghe lại và đếm số động từ quên đổi. Mục tiêu là 0.", "Học thuộc 12 động từ trong bảng ở bước Bài giảng."] }],
  ]),

  lesson(COURSE, "noi-gi-khi-bi-y", "Nói gì khi bí ý", "Sau buổi này bạn không còn im lặng khi gặp câu hỏi lạ, và biết cách hỏi lại khi không nghe rõ.", [
    [{
      t: "quiz", title: "Giám khảo hỏi: What's your favourite number?", intro: "Bạn chưa từng nghĩ về chuyện này. Nên làm gì?", qs: [
        mc("k1", "Chọn cách tốt nhất.", ["Im lặng cho tới khi nghĩ ra", "Nói: That's an interesting question. Let me think. Maybe seven.", "Đổi sang chủ đề đã chuẩn bị"], 1, "Vài giây nói câu quen thuộc giúp bạn có thời gian nghĩ mà bài nói không bị ngắt."),
      ],
    }],
    [
      { t: "text", title: "Im lặng lâu mới mất điểm", body: ["Người bản xứ cũng cần nghĩ. Khác ở chỗ họ lấp khoảng trống bằng một câu ngắn. Bạn cũng làm được, chỉ cần thuộc vài câu.", "Mỗi câu hỏi chỉ dùng một lần. Câu nào cũng That's an interesting question thì giám khảo biết bạn học thuộc."] },
      {
        t: "model", title: "Ba nhóm câu cần thuộc", voice: "a", parts: [
          { label: "Kéo thời gian", text: "Let me think about that for a second." },
          { label: "Chưa từng nghĩ tới", text: "I've never really thought about that, but I'd say yes." },
          { label: "Không chắc", text: "I'm not sure, but I think it's quite useful." },
          { label: "Chưa nghe rõ", text: "Sorry, could you say that again, please?" },
          { label: "Không hiểu một từ", text: "Sorry, what does that word mean?" },
        ],
        note: "Hỏi lại một lần không bị trừ điểm. Đoán bừa rồi trả lời lạc đề mới mất điểm. Riêng Part 3, bạn được nhờ giải thích từ khó thoải mái hơn Part 1.",
      },
      {
        t: "rules", title: "Hết từ thì đi đường vòng", items: [
          { name: "Quên một từ", desc: "Tả nó: the thing you use to open a bottle, a person who fixes cars." },
          { name: "Không có ý kiến", desc: "Nói về người khác: I don't, but my brother loves maps." },
          { name: "Không thích gì cả", desc: "Nói vì sao không: Not really. I just use my phone." },
        ],
      },
    ],
    [
      { t: "lines", title: "Đọc theo cho tới khi trôi", intro: "Những câu này phải bật ra tự động, nên đọc mỗi câu ít nhất 3 lần.", items: [
        { en: "That's an interesting question. Let me think.", vi: "Câu hỏi thú vị đấy. Để tôi nghĩ xem." },
        { en: "I've never really thought about it before.", vi: "Trước giờ tôi chưa từng nghĩ về chuyện đó." },
        { en: "Sorry, could you repeat the question, please?", vi: "Xin lỗi, bạn nhắc lại câu hỏi được không?" },
        { en: "I can't remember the word, but it's a kind of bag.", vi: "Tôi không nhớ từ đó, nhưng nó là một loại túi." },
      ] },
      {
        t: "quiz", title: "Chọn câu cứu nguy", qs: [
          mc("c1", "Bạn nghe không rõ câu hỏi.", ["Yes, I like it.", "What?", "Sorry, could you say that again, please?"], 2, "Lịch sự và rõ ràng. What? nghe cộc lốc."),
          mc("c2", "Bạn quên từ “umbrella”.", ["the thing you use when it rains", "I don't know English", "umbrela, umbrelo…"], 0, "Tả công dụng là cách nhanh nhất."),
          mc("c3", "Do you like maps? Bạn không quan tâm tới bản đồ.", ["No.", "Not really. I just use my phone when I'm lost.", "Maps are very important in history."], 1, "Nói thật và thêm một câu giải thích."),
        ],
      },
      {
        t: "compose", title: "Đi đường vòng", intro: "Tả các đồ vật này bằng tiếng Anh, không dùng tên của nó.", items: [
          { cue: "Cái tủ lạnh", sample: "It's the thing in the kitchen that keeps food cold." },
          { cue: "Người lính cứu hỏa", sample: "It's a person who stops fires and saves people." },
        ],
      },
    ],
    [{
      t: "talk", intro: "5 câu hỏi hơi lạ, cố ý để bạn bí. Đừng dừng ghi âm khi đang nghĩ. Hãy nói một câu kéo thời gian, rồi trả lời đơn giản và thật lòng.",
      samples: [
        "Hmm, not really. I just use my phone when I'm lost. But my father loves old maps, and he has one on his wall.",
        "That's an interesting question. Let me think. Maybe nine, because I was born on the ninth of September.",
        "I'd say at night. I live in the countryside, so I can see a lot of stars. It makes me feel calm.",
        "I've never really thought about it, but yes, I think so. It could clean the floor while I'm at work.",
        "Not very often, to be honest. Maybe twice a day, when I brush my teeth.",
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Trước khi sang module 2", items: ["Chép 5 câu cứu nguy ra giấy và dán ở chỗ bạn hay nhìn thấy.", "Nhờ bạn bè hỏi 5 câu bất kỳ, thật kỳ lạ càng tốt. Không được im lặng quá 3 giây.", "Làm lại phần AI chấm của cả 4 buổi. Đạt 60/100 trở lên là bạn sẵn sàng."] }],
  ]),
];
