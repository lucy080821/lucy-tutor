// IELTS Writing, phần Task 2: 5 dạng đề. Đề và bài mẫu tự soạn, không dùng số liệu nghiên cứu bịa.
import { compose, lesson, mc, model, rules, todo } from "./build";
import type { Essay } from "./writing-2";
import type { CourseLesson } from "./types";

const C = "ielts-writing";
const short = (min: number, intro: string, prompt: string, sample: string, ...checklist: string[]): Essay => ({ t: "essay", task: "GENERAL", min, intro, prompt, sample, checklist });
const task2 = (prompt: string, sample: string, ...checklist: string[]): Essay => ({
  t: "essay", task: "IELTS_TASK2", min: 250, intro: "Viết cả bài từ dàn ý ở bước trước, 25 phút. Bài thi thật cho 40 phút, gồm cả lập dàn ý và soát lại.",
  prompt: `${prompt}\nGive reasons for your answer and include any relevant examples from your own knowledge or experience.\nWrite at least 250 words.`, sample, checklist,
});
/** Buổi viết đủ bài: lập dàn ý 8 phút, viết 25 phút */
const FULL = [2, 2, 8, 25, 2, 1];

export const WRITING_3: CourseLesson[] = [
  lesson(C, "t2-opinion-tra-loi-thang", "Trả lời thẳng câu hỏi", "Sau buổi này bạn viết mở bài mà giám khảo đọc xong biết ngay bạn nghĩ gì.", [
    [{ t: "quiz", title: "Người này nghĩ gì?", intro: "Đề: Children should learn to cook at school. To what extent do you agree or disagree?", qs: [
      mc("k1", "“This topic has two sides and I will discuss them in this essay.”", ["Đồng ý", "Không đồng ý", "Không biết được"], 2, "Đề hỏi bạn đồng ý tới mức nào, câu này chưa trả lời."),
      mc("k2", "“I agree that cooking lessons are useful, but I do not think they should be compulsory.”", ["Đồng ý hoàn toàn", "Đồng ý một phần", "Không đồng ý"], 1, "Nêu rõ phần đồng ý và phần không."),
    ] }],
    [
      { t: "text", title: "Ba mức trả lời, mức nào cũng được điểm cao", body: ["Bạn có thể đồng ý hoàn toàn, không đồng ý, hoặc đồng ý một phần. Giám khảo không chấm bạn nghĩ gì, mà chấm bạn có **nói rõ và giữ ý đó tới cuối bài** không."] },
      rules("Mẫu câu cho ba mức", "Hoàn toàn | I completely agree that … because …", "Không | I disagree with this idea, mainly because …", "Một phần | I agree that …, but I do not believe that …"),
      rules("Mở bài hai câu", "Câu 1 | Nói lại đề bằng từ của bạn.", "Câu 2 | Ý kiến, kèm hai lý do sẽ viết ở thân bài.", "Bỏ | Nowadays, in this modern world, this essay will discuss. Chúng **tốn chữ mà không nói gì**."),
      model("Hai mở bài cho cùng một đề", "Cả hai đều rõ. Chọn cái bạn có nhiều ý hơn.",
        "Đồng ý | Some people believe that cooking should be taught at school. I completely agree, because it helps children to eat well and prepares them for living alone.",
        "Một phần | It is often said that schools should give cooking lessons. While I agree that this skill is important, I think it should be an optional subject rather than a compulsory one."),
    ],
    [{ t: "quiz", title: "Sửa mở bài", qs: [
      mc("c1", "Đề: Public transport should be free. Câu nói lại đề nào ổn nhất?", ["Public transport should be free.", "Some people think that passengers should not have to pay for buses and trains.", "Transport is very important in our life."], 1, "Câu 1 chép lại đề, câu 3 không nói tới free."),
      mc("c2", "Câu ý kiến nào có thể dẫn tới hai thân bài rõ ràng?", ["I agree.", "I disagree, because free travel would be expensive for the city and would not persuade drivers to leave their cars.", "In my opinion it is good and bad."], 1, "Có sẵn hai lý do cho hai thân bài."),
      mc("c3", "Mở bài nói đồng ý, kết bài nói it depends. Bạn mất điểm ở đâu?", ["Ngữ pháp", "Quan điểm không nhất quán", "Từ vựng"], 1, "Task Response đòi một quan điểm rõ xuyên suốt."),
    ] }, compose("Viết câu ý kiến", "Mỗi câu nêu rõ mức độ và ít nhất một lý do.",
      "Museums should be open at night. (đồng ý hoàn toàn) | I completely agree, because most people work during the day and cannot visit at any other time. | Lý do gắn thẳng với đề.",
      "Children under twelve should not use the internet alone. (một phần) | I agree that young children need help online, but I do not think that a parent must always be in the room. | Nói rõ đồng ý phần nào.",
      "Zoos should be closed. (không đồng ý) | I disagree, since many zoos protect animals that have almost disappeared from the wild. | since thay because.")],
    [short(60, "Viết hai mở bài cho đề dưới: một bài đồng ý hoàn toàn, một bài đồng ý một phần. Tổng 60 đến 100 từ.", "Topic: Everyone should do some unpaid work in their local community. To what extent do you agree or disagree?\nWrite TWO different introductions (2 sentences each).",
      "It is sometimes argued that all people should give some of their time to their local community without being paid. I completely agree with this, because such work helps those who need it most and brings neighbours closer together.\n\nMany people believe that everybody should do volunteer work near their home. Although I agree that this kind of work is valuable, I do not think it should be expected of everyone, since some people already have two jobs or look after a sick relative.",
      "Đọc xong mỗi mở bài có biết ngay người viết nghĩ gì không?", "Đã đổi từ của đề chưa?", "Có câu rỗng như Nowadays không?", "Mỗi mở bài có báo trước lý do không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Lấy 3 đề bất kỳ, mỗi đề viết một câu ý kiến trong 1 phút.", "Gạch bỏ mọi câu rỗng trong một bài cũ của bạn."),
  ]),

  lesson(C, "t2-opinion-ly-do-vi-du", "Opinion: lý do, giải thích, ví dụ", "Sau buổi này bạn viết được một thân bài đi tới cùng một ý thay vì liệt kê ba ý.", [
    [{ t: "quiz", title: "Đoạn nào thuyết phục hơn?", qs: [
      mc("k1", "A: “Cooking is good. It is healthy, cheap and fun. It also helps families.” B: “Children who can cook eat less fast food, because they have another choice when their parents come home late.”", ["A, vì có nhiều ý", "B, vì giải thích một ý"], 1, "A nêu bốn ý, không ý nào được giải thích."),
    ] }],
    [
      { t: "text", title: "Hỏi Vì sao hai lần", body: ["Viết xong lý do, tự hỏi **vì sao**. Trả lời xong, hỏi thêm: **vậy thì sao?** Hai câu trả lời đó chính là phần giải thích mà bài band 5 hay thiếu."] },
      rules("Khung một thân bài", "Câu chủ đề | Một lý do, nói gọn.", "Giải thích | Vì sao điều đó đúng, dẫn tới điều gì.", "Ví dụ | Một trường hợp cụ thể, có người, có nơi.", "Câu nối về đề | Vì thế ý kiến của tôi là …"),
      rules("Ví dụ thật thà", "Được | A friend of mine, in my home town, in many Vietnamese cities.", "Tránh | According to a study by Harvard, 85% of … **Số liệu bịa rất dễ lộ** và không giúp gì.", "Đủ cụ thể | Ai, ở đâu, chuyện gì xảy ra."),
      model("Một thân bài hoàn chỉnh", undefined,
        "Câu chủ đề | The main reason is that children who can cook have a better diet.",
        "Giải thích | When parents work late, a child who cannot cook will buy fast food or eat instant noodles. A child who knows a few simple recipes has another choice.",
        "Ví dụ | My cousin, for example, learned to make soup and rice at the age of eleven, and she now prepares dinner for her younger brother twice a week.",
        "Nối về đề | If every pupil had the same skill, many families would eat better at no extra cost."),
    ],
    [{ t: "quiz", title: "Tìm mắt xích thiếu", qs: [
      mc("c1", "“Free buses reduce traffic. Therefore the air is cleaner.” Thiếu gì?", ["Vì sao xe buýt miễn phí làm giảm xe cộ", "Kết luận", "Câu chủ đề"], 0, "Cần câu: some drivers would leave their cars at home."),
      mc("c2", "Ví dụ nào tốt nhất cho ý chơi thể thao giúp kết bạn?", ["For example, football.", "For example, when I moved to a new school, I joined the football team and knew ten people within a week.", "For example, 92% of players have friends."], 1, "Có người, có chuyện, có kết quả."),
      mc("c3", "Một thân bài nên có mấy ý chính?", ["1", "3", "càng nhiều càng tốt"], 0, "Một ý được giải thích kỹ."),
    ] }, compose("Đi tới cùng một ý", "Ý: Learning a musical instrument is good for children.",
      "Vì sao? | It teaches them to be patient, because nobody can play well after one week. | Lý do đầu tiên.",
      "Vậy thì sao? | A child who has learned this is less likely to give up when schoolwork becomes difficult. | Nối sang ích lợi lớn hơn.",
      "Ví dụ cụ thể. | My brother practised the guitar for a year before he could play a whole song, and he now says that maths feels easy in comparison. | Có người, có thời gian.")],
    [short(80, "Viết một thân bài 80 đến 130 từ, một ý duy nhất, đủ bốn phần.", "Topic: Shops should not give plastic bags to customers. To what extent do you agree?\nWrite ONE body paragraph that gives one reason, explains it and includes an example.",
      "The strongest reason for stopping free plastic bags is that most of them are used only once. A customer carries a bag for ten minutes and then throws it away, but the plastic stays in the ground or in the sea for a very long time. If shops did not offer these bags, people would soon remember to bring their own. This has already happened at the market near my house. When the sellers began to charge a small amount for each bag, my mother started to keep a cloth bag in her motorbike, and she has not asked for a plastic one since. A simple rule can therefore change a habit quickly.",
      "Chỉ có một lý do trong đoạn?", "Có trả lời vì sao và vậy thì sao chưa?", "Ví dụ có người và chuyện cụ thể không?", "Câu cuối có nối về đề không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết thêm một thân bài với lý do thứ hai cho cùng đề.", "Kể 5 chuyện thật của bạn có thể dùng làm ví dụ về học, việc, sức khỏe, môi trường, công nghệ."),
  ]),

  lesson(C, "t2-opinion-250-tu", "Opinion: viết đủ 250 từ", "Sau buổi này bạn có một bài Task 2 dạng ý kiến hoàn chỉnh, được chấm theo 4 tiêu chí.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [mc("k1", "Bài opinion 4 đoạn gồm gì?", ["Mở bài, lý do 1, lý do 2, kết bài", "Mở bài, 4 lý do", "Hai mở bài, hai kết bài"], 0, "Mỗi thân bài một lý do.")] }],
    [rules("Kết bài hai câu", "Câu 1 | **Nhắc lại ý kiến bằng từ khác**: In conclusion, I believe that …", "Câu 2 | Gói hai lý do lại, hoặc một điều nên làm.", "Đừng | Thêm lý do mới.")],
    [compose("Lập dàn ý 8 phút", "Đề: Adults should continue to take classes throughout their lives, even if they do not need them for their job. To what extent do you agree or disagree?",
      "Ý kiến của bạn và hai lý do. | Agree. 1 keeps the mind active and gives purpose, especially after retirement. 2 brings different people together. | Hai lý do phải khác hẳn nhau.",
      "Lý do 1: vì sao, vậy thì sao, ví dụ. | People stop thinking when life is routine. Learning gives a goal. Example: grandfather learned to paint at 68. | Ghi từ khóa thôi.",
      "Lý do 2: vì sao, vậy thì sao, ví dụ. | We usually meet people of our own age and job. In a class we do not. Example: English class with a nurse and a taxi driver. | Chuyện thật càng tốt.",
      "Có ý ngược lại nào cần nhắc không? | Some are too busy or cannot pay: short, free classes at libraries. | Một câu nhượng bộ là đủ.")],
    [task2("Adults should continue to take classes throughout their lives, even if they do not need them for their job. To what extent do you agree or disagree?",
      "Some people believe that learning should not stop when we leave school or find a job. I completely agree that adults should keep taking classes, because this gives them a purpose and allows them to meet people outside their usual circle.\n\nTo begin with, learning something new keeps life interesting. After several years in the same job, many people do the same things every week and hardly need to think. A class changes this, since it gives them a goal and a reason to practise. The effect is even stronger after retirement. My grandfather, for instance, felt bored and rather sad when he stopped working at the age of sixty-five. Three years later he joined a painting class, and he now spends every morning at his desk and has sold two of his pictures.\n\nAnother important reason is that classes bring different people together. Most adults spend their time with colleagues or relatives who are similar to them. In a classroom, however, they may sit next to anyone. In my evening English class there is a nurse, a taxi driver and a woman who runs a small hotel. We help each other with our homework, and I have learned a great deal about their lives that I would never have heard at work.\n\nIt is true that some adults have little time or money. However, a class does not have to be long or expensive, and many libraries already offer free ones at weekends.\n\nIn conclusion, I strongly believe that adults should go on learning for as long as they can. It keeps their minds busy, and it connects them with people they would not meet in any other way.",
      "Ý kiến ở mở bài và kết bài có giống nhau không?", "Mỗi thân bài có đúng một lý do không?", "Có ví dụ cụ thể ở cả hai thân bài không?", "Đủ 250 từ chưa? Đã soát mạo từ và số nhiều chưa?")],
    [{ t: "review" }],
    todo("Trước khi sang Discussion", "Viết lại thân bài yếu hơn theo góp ý."),
  ], FULL),

  lesson(C, "t2-discussion-y-nguoi-khac", "Trình bày ý của người khác", "Sau buổi này bạn viết công bằng về một quan điểm mà chính bạn không theo.", [
    [{ t: "quiz", title: "Ai nghĩ vậy?", qs: [
      mc("k1", "“Exams make students lazy.” Trong bài Discussion, câu này gây hiểu lầm gì?", ["Người đọc tưởng đó là ý của bạn", "Không gây gì", "Sai ngữ pháp"], 0, "Cần nói rõ ai nghĩ vậy: Some teachers argue that …"),
    ] }],
    [
      { t: "text", title: "Đề Discuss both views đòi ba việc", body: ["Nói về quan điểm thứ nhất, nói về quan điểm thứ hai và nêu ý của bạn. **Thiếu một việc là tiêu chí đầu khó qua band 5**."] },
      rules("Gắn ý với người nói", "Trung lập | Some people argue that, Others believe that.", "Cụ thể hơn thì hay hơn | Many parents feel that, Employers often say that.", "Tránh | People think, Everyone knows that."),
      rules("Trình bày cho công bằng", "Tìm lý do tốt nhất của phía đó | Đừng chọn lý do ngớ ngẩn để dễ bác bỏ.", "Giữ giọng kể | According to this view, They point out that.", "Không chen ý mình vào giữa đoạn | Để dành cho đoạn sau hoặc câu cuối."),
      model("Hai cách mở một thân bài", "Đề: xe đạp nên có đường riêng, hay đi chung với ô tô.",
        "Phía 1 | Those who support separate bicycle lanes point out that cyclists are the people most likely to be hurt in an accident.",
        "Phía 2 | On the other hand, many shop owners believe that such lanes take away space which customers need for parking."),
    ],
    [{ t: "quiz", title: "Chọn cách nói công bằng", qs: [
      mc("c1", "Đề: học sinh nên mặc đồng phục hay không. Câu nào trình bày phía phản đối tốt nhất?", ["Some students are just lazy and hate rules.", "Some students feel that uniforms stop them from showing who they are.", "Uniforms are bad."], 1, "Nêu lý do thật và gắn với người nói."),
      mc("c2", "They ___ that small shops know their customers by name.", ["point out", "discuss", "talk"], 0, "point out that + mệnh đề."),
      mc("c3", "Từ nào báo ý ngược lại?", ["Moreover", "On the other hand", "For instance"], 1, "Moreover thêm ý cùng phía."),
    ] }, compose("Nói thay hai phía", "Đề: Some people like to work from home, others prefer an office. Discuss both views and give your opinion.",
      "Phía làm ở nhà. | Many employees say that they save two hours a day because they do not have to travel. | Có người nói, có lý do.",
      "Phía văn phòng. | However, others find it hard to concentrate when their family is in the next room. | However chuyển phía.",
      "Thêm một câu giải thích cho phía văn phòng. | According to them, an office gives a clear line between work and rest. | According to them giữ giọng kể.")],
    [short(80, "Viết hai đoạn ngắn, mỗi đoạn trình bày một phía, tổng 80 đến 130 từ. Chưa nêu ý bạn.", "Topic: Some people think that children should start school at the age of four. Others believe that seven is early enough. Discuss both views.\nWrite TWO short body paragraphs, one for each view. Do not give your own opinion yet.",
      "Parents who support an early start often point out that young children learn very quickly. At the age of four they are curious about everything, and in a classroom they can meet letters, numbers and other children at the same time. For families in which both parents work, school is also a safe place during the day.\n\nOn the other hand, many teachers believe that children under seven need to play more than they need to study. They argue that a child who is made to sit still for hours may begin to dislike school. According to this view, games and stories at home prepare children better, and they soon catch up with those who started earlier.",
      "Mỗi đoạn có nói rõ ai nghĩ vậy không?", "Hai đoạn dài gần bằng nhau không?", "Có câu nào để lộ ý bạn không?", "Lý do có thuyết phục không, kể cả với phía bạn không thích?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Chọn một điều bạn rất ghét, viết 3 câu bênh vực nó cho công bằng.", "Ôn: argue that, point out that, according to."),
  ]),

  lesson(C, "t2-discussion-y-minh", "Discussion: đưa ý mình vào đâu", "Sau buổi này bạn biết đặt ý kiến ở mở bài, thân bài và kết bài sao cho không lạc giọng.", [
    [{ t: "quiz", title: "Ý kiến nằm đâu?", qs: [
      mc("k1", "Bài Discussion chỉ nêu ý mình ở câu cuối cùng. Rủi ro là gì?", ["Không sao", "Giám khảo thấy ý kiến không được phát triển", "Bài quá dài"], 1, "Ý kiến cần có lý do như mọi ý khác."),
    ] }],
    [
      { t: "text", title: "Đứng về một phía ngay từ mở bài", body: ["Cách gọn nhất: mở bài nói bạn nghiêng về phía nào. **Thân bài 1 viết phía kia. Thân bài 2 viết phía của bạn**, câu đầu nói luôn I agree with this view. Như vậy ý kiến đã có cả một đoạn để phát triển."] },
      rules("Hai khung bài", "4 đoạn | Mở bài có ý kiến, phía kia, phía mình, kết bài.", "5 đoạn | Mở bài, phía 1, phía 2, ý mình, kết bài. **Chỉ dùng khi bạn có một lý do thứ ba**."),
      rules("Câu bắc cầu", "Từ phía kia sang phía mình | Although this argument is reasonable, I find the opposite view more convincing.", "Công nhận một phần | There is some truth in this, but …"),
      model("Mở bài và câu bắc cầu", undefined,
        "Mở bài | People disagree about whether it is better to work at home or in an office. While both have clear advantages, I believe that an office is the better place for most young employees.",
        "Bắc cầu | Although saving time is attractive, I am more persuaded by those who prefer the office."),
    ],
    [{ t: "quiz", title: "Chỉnh lại bài", qs: [
      mc("c1", "Bạn nghiêng về phía làm ở văn phòng. Nên viết phía nào trước?", ["Phía văn phòng", "Phía ở nhà", "Thế nào cũng vậy"], 1, "Để phía mình ở sau, đoạn kết nối tiếp tự nhiên."),
      mc("c2", "Câu nào là công nhận một phần?", ["This is completely wrong.", "There is some truth in this, but it ignores the cost.", "I agree with everything."], 1, "Có công nhận, có giới hạn."),
    ] }, compose("Viết câu bắc cầu", "Đề: tuổi vào lớp 1 là bốn hay bảy.",
      "Mở bài, bạn nghiêng về bảy tuổi. | Opinions differ on when children should start school. Although an early start may help working parents, I believe that seven is a better age. | Hai câu, có ý kiến.",
      "Câu đầu của thân bài 2. | I agree more with those who think that children should wait until they are seven. | Nói rõ mình đứng ở đâu.",
      "Thêm lý do của riêng bạn. | From my own experience, the children who had played freely were the ones who asked the most questions in class. | Ý kiến có căn cứ.")],
    [short(90, "Viết mở bài và thân bài thứ hai (phía của bạn), 90 đến 140 từ.", "Topic: Some people think that old buildings should be kept. Others say they should be replaced by modern ones. Discuss both views and give your opinion.\nWrite the introduction and the body paragraph for the view that you support.",
      "People have different ideas about what a city should do with its old buildings. Although new ones are often cheaper to heat and easier to use, I believe that old buildings should be kept whenever this is possible.\n\nI find this view more convincing because an old building tells people something about the place where they live. When it is gone, it cannot be brought back. Keeping it does not mean that nobody can use it. In my home town, an old rice store by the river was going to be pulled down, but a group of young people turned it into a café and a small bookshop. It is now the busiest corner of the town, and the walls still show the names of the farmers who used it.",
      "Mở bài có nêu bạn nghiêng về phía nào không?", "Câu đầu thân bài có nói rõ đây là phía của bạn không?", "Có lý do và ví dụ riêng không?", "Có công nhận phía kia ít nhất một lần không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết nốt thân bài cho phía còn lại.", "Đọc lại bài opinion của bạn và tìm chỗ có thể thêm một câu công nhận."),
  ]),

  lesson(C, "t2-discussion-250-tu", "Discussion: viết đủ 250 từ", "Sau buổi này bạn có một bài bàn hai quan điểm hoàn chỉnh, đủ ba việc đề yêu cầu.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [mc("k1", "Ba việc của đề Discuss both views and give your opinion là gì?", ["Phía 1, phía 2, ý mình", "Nguyên nhân, hậu quả, giải pháp", "Mở, thân, kết"], 0, "Đánh dấu từng việc khi soát bài.")] }],
    [rules("Chia chữ cho 270 từ", "Mở bài | 40 từ.", "Hai thân bài | Mỗi đoạn 90 đến 100 từ.", "Kết bài | 35 từ.")],
    [compose("Lập dàn ý 8 phút", "Đề: Some people think that the best way to learn about another country is to travel there. Others believe that books and films are enough. Discuss both views and give your opinion.",
      "Bạn nghiêng về phía nào? | Travel, but only if people prepare for it. | Quyết trong 1 phút.",
      "Phía sách và phim: lý do tốt nhất và ví dụ. | Cheap, go deeper, history. Example: a film about village life shows what tourists do not see. | Công bằng.",
      "Phía đi: lý do tốt nhất và ví dụ. | You take part, you make mistakes, you change your mind. Example: a trip to Japan, quiet trains. | Có chuyện riêng.",
      "Câu bắc cầu và kết. | Books prepare us, travel tests what we think we know. | Một hình ảnh gói cả bài.")],
    [task2("Some people think that the best way to learn about another country is to travel there. Others believe that books and films are enough. Discuss both views and give your opinion.",
      "There are many ways to learn about a foreign country. While some people think that reading and watching films can teach us everything we need, I believe that nothing can replace a visit, as long as the traveller is well prepared.\n\nThose who prefer books and films have good reasons. First of all, travel is expensive, and most families cannot fly abroad every year, whereas a library is free. In addition, a good book can go deeper than a short holiday. A tourist who spends five days in a capital city sees hotels and museums, but a film about life in a small village may show how people really work, argue and celebrate. For understanding history in particular, reading is probably the better method.\n\nAlthough this argument is reasonable, I am more persuaded by those who say that we have to go and see for ourselves. When we travel, we do not only receive information, we take part. We have to buy food, ask for help and follow rules that nobody explained to us. Before I went to Japan, I had read that people there were polite, but I did not understand what this meant until I sat on a crowded train and noticed that nobody was talking on the phone. I put mine away at once, and I have remembered that lesson longer than any page.\n\nIn conclusion, books and films are a cheap and useful way to begin, but they are not enough. In my view, the best way to know a country is to read about it first and then to visit it with open eyes.",
      "Đủ ba việc: phía 1, phía 2, ý mình?", "Ý kiến có ở mở bài, thân bài và kết bài không?", "Mỗi phía có lý do và ví dụ không?", "Có từ nối nào lặp quá hai lần không?")],
    [{ t: "review" }],
    todo("Trước khi sang Problem and Solution", "Viết lại câu bắc cầu và kết bài theo góp ý."),
  ], FULL),

  lesson(C, "t2-nguyen-nhan-giai-phap", "Nguyên nhân khớp với giải pháp", "Sau buổi này mỗi giải pháp bạn đưa ra đều chữa đúng một nguyên nhân đã nêu.", [
    [{ t: "quiz", title: "Khớp hay không khớp?", qs: [
      mc("k1", "Nguyên nhân: thư viện đóng cửa lúc 5 giờ nên người đi làm không tới được. Giải pháp nào khớp?", ["Mua thêm sách", "Mở cửa tới 9 giờ tối hai ngày mỗi tuần", "Dạy trẻ em đọc"], 1, "Giải pháp phải chữa chính nguyên nhân đó."),
    ] }],
    [
      { t: "text", title: "Đọc kỹ đề hỏi cặp nào", body: ["Có đề hỏi causes và solutions, có đề hỏi problems và solutions, có đề hỏi causes và effects. **Gạch chân hai chữ đó trước**. **Viết nguyên nhân khi đề hỏi hậu quả là lạc đề**."] },
      rules("Bảng hai cột", "Cột trái | Hai nguyên nhân, khác hẳn nhau.", "Cột phải | Mỗi nguyên nhân một giải pháp.", "Kiểm tra | Che cột trái. **Nhìn giải pháp có đoán ra nguyên nhân không?**"),
      rules("Câu nêu nguyên nhân", "The main cause of this is that + mệnh đề | The main cause is that rents are too high.", "This is largely due to + danh từ | due to high rents.", "lead to, result in | High rents lead to empty shops."),
      model("Một cặp khớp nhau", "Đề: người trẻ rời làng quê lên thành phố.",
        "Nguyên nhân | The main cause is that there are few jobs in the countryside apart from farming.",
        "Giải pháp | If small companies paid less tax when they opened in rural areas, young people could find other work near their families."),
    ],
    [{ t: "quiz", title: "Ngữ pháp nguyên nhân", qs: [
      mc("c1", "The problem is largely due to ___.", ["people drive too fast", "fast driving", "because of speed"], 1, "due to + danh từ."),
      mc("c2", "Long working hours ___ poor health.", ["lead to", "due to", "cause to"], 0, "lead to + kết quả."),
      mc("c3", "Đề hỏi: Why is this happening, and what are the effects? Thân bài 2 viết gì?", ["Giải pháp", "Hậu quả", "Ý kiến"], 1, "effects là hậu quả."),
    ] }, compose("Ghép cặp", "Đề: Many people waste a large amount of food at home. What are the causes, and what can be done?",
      "Nguyên nhân 1. | Many families buy food for the whole week without checking what they already have. | Cụ thể, thấy được.",
      "Giải pháp cho nguyên nhân 1. | A simple shopping list on the fridge would stop people from buying things twice. | Khớp.",
      "Nguyên nhân 2 và giải pháp. | Others throw away food because they misunderstand the date on the packet, so shops could print clearer labels. | Hai vế nối bằng so.")],
    [short(90, "Viết hai thân bài ngắn: một đoạn hai nguyên nhân, một đoạn hai giải pháp khớp với chúng, 90 đến 140 từ.", "Topic: In many cities, fewer and fewer children play outside. What are the causes of this, and what can be done?\nWrite TWO body paragraphs: causes, then solutions that match them.",
      "There are two main causes of this change. The first is traffic. Streets that used to be quiet are now full of motorbikes, and parents are afraid to let their children out alone. The second is that games on phones and computers are easy and exciting, so many children do not feel any need to go outside.\n\nTo deal with the first cause, a city could close a few small streets to traffic every Sunday morning, so that children have a safe place to play. The second problem has to be solved at home. If parents went to the park with their children instead of looking at their own phones, playing outside would become a normal part of the week.",
      "Mỗi giải pháp có chữa đúng một nguyên nhân không?", "Hai nguyên nhân có khác hẳn nhau không?", "due to và lead to dùng đúng chưa?", "Có nói rõ ai làm giải pháp đó không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Kẻ bảng hai cột cho đề: nhiều người ngủ quá ít.", "Viết 4 câu với due to, lead to, result in, the main cause."),
  ]),

  lesson(C, "t2-giai-phap-cu-the", "Giải pháp cụ thể, làm được", "Sau buổi này giải pháp của bạn có người làm, có việc làm và có kết quả, thay vì the government should do something.", [
    [{ t: "quiz", title: "Cái nào làm được ngay?", qs: [
      mc("k1", "Chọn giải pháp cụ thể nhất cho nạn kẹt xe trước cổng trường.", ["The government should solve this problem.", "People should be more aware.", "Schools could let each grade finish fifteen minutes apart."], 2, "Có người làm, có việc, có thể hình dung."),
    ] }],
    [
      { t: "text", title: "Ba câu hỏi cho mỗi giải pháp", body: ["**Ai làm? Làm gì? Vì sao nó có tác dụng?** Trả lời đủ ba câu là bạn có luôn ba câu viết."] },
      rules("Ai làm", "Chính quyền thành phố | the city council, local authorities.", "Trường, công ty, cửa hàng | schools, employers, supermarkets.", "Cá nhân | parents, neighbours, each of us."),
      rules("Động từ cho giải pháp", "Khuyến khích | encourage people to walk.", "Cấm, hạn chế | ban cars from the centre, limit the number of.", "Hỗ trợ tiền | pay part of the cost of, lower the tax on.", "Đầu tư | invest in public transport."),
      rules("Nói kết quả", "If + quá khứ, would | If buses came every ten minutes, more people would use them.", "This would | This would make the street safer.", "Thừa nhận giới hạn | This would not end the problem, but it would reduce it."),
    ],
    [{ t: "quiz", title: "Ngữ pháp giải pháp", qs: [
      mc("c1", "If the city ___ more trees, the streets would be cooler.", ["plants", "planted", "will plant"], 1, "Câu điều kiện loại 2."),
      mc("c2", "Employers could encourage staff ___ to work.", ["cycling", "to cycle", "cycle"], 1, "encourage somebody to do."),
      mc("c3", "The council should invest ___ better lighting.", ["in", "on", "to"], 0, "invest in."),
    ] }, compose("Biến câu chung chung thành cụ thể", "Giữ ý, thêm ai làm và làm thế nào.",
      "The government should help old people who live alone. | The city council could pay a small amount to neighbours who visit an older person twice a week. | Ai, việc gì, bao lâu.",
      "Schools should reduce stress. | Schools could give homework only four days a week, so that pupils have one free evening. | so that nêu mục đích.",
      "Thêm câu kết quả. | If this happened in every school, children would probably sleep better. | probably giữ mức vừa phải.")],
    [short(80, "Viết một thân bài với hai giải pháp, mỗi giải pháp trả lời đủ: ai, làm gì, vì sao có tác dụng. 80 đến 130 từ.", "Topic: Many beaches are covered with rubbish. What can be done about this?\nWrite ONE body paragraph with TWO specific solutions.",
      "Two practical steps would make a real difference. First, the local council could place large bins at every entrance to the beach and empty them each evening. At the moment, visitors often leave bottles on the sand simply because there is nowhere else to put them. Second, the cafés along the beach could ask for a small deposit on each cup and give it back when the cup is returned. People rarely throw away something that is worth money, and children would soon be collecting any cups that were left behind. Neither idea would remove all the rubbish, since some of it arrives from the sea, but the beach would be much cleaner within one summer.",
      "Mỗi giải pháp có người làm cụ thể không?", "Có giải thích vì sao nó có tác dụng không?", "Có câu nào chỉ nói should be more aware không?", "would và could dùng đúng chưa?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Chọn một vấn đề ở khu bạn ở, viết 2 giải pháp mà chính bạn làm được.", "Ôn: encourage … to, invest in, ban … from."),
  ]),

  lesson(C, "t2-problem-250-tu", "Problem and Solution: viết đủ 250 từ", "Sau buổi này bạn có một bài nguyên nhân và giải pháp hoàn chỉnh, hai phần khớp nhau.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [mc("k1", "Dạng đề này có cần nêu ý kiến đồng ý hay không đồng ý không?", ["Có", "Không, chỉ cần trả lời hai câu hỏi"], 1, "Mở bài báo trước: this essay sẽ nói nguyên nhân và cách giải quyết, bằng ý cụ thể.")] }],
    [rules("Mở bài cho dạng này", "Câu 1 | Nêu hiện tượng.", "Câu 2 | **Tóm hai nguyên nhân và hướng giải quyết**: This is mainly caused by A and B, and both could be reduced if …")],
    [compose("Lập dàn ý 8 phút", "Đề: In many countries, small local shops are closing. What are the causes of this, and what can be done to help them?",
      "Hai nguyên nhân. | 1 online shopping: cheaper, delivered to the door. 2 high rents in town centres. | Khác hẳn nhau.",
      "Hai giải pháp khớp. | 1 shops offer what a website cannot: advice, repair, events. 2 council lowers rent or tax for shops owned by one person. | Có người làm.",
      "Ví dụ. | A bookshop in my street holds a story hour on Saturdays and is always full. | Dùng cho giải pháp 1.",
      "Kết bài. | Shops must change and cities must help. | Gói cả hai.")],
    [task2("In many countries, small local shops are closing. What are the causes of this, and what can be done to help them?",
      "In many towns, small shops that have served the same streets for years are disappearing. This is mainly caused by online shopping and high rents, but both problems could be reduced if shop owners and city councils worked together.\n\nThe most obvious cause is the internet. A customer can compare prices in a few seconds and have a product delivered to the door the next day. A small shop, which buys goods in small numbers, can hardly ever offer the same price. The second cause is the cost of space. As town centres become more popular, landlords ask for more money each year, and a family that sells shoes or books cannot pay as much as a large chain of coffee shops.\n\nTo survive, small shops need to offer something that a website cannot. This might be advice, a repair service or simply a pleasant place to meet. A bookshop near my home, for example, holds a story hour for children every Saturday morning. Parents who come to listen usually leave with a book, and the shop has become busier than it was five years ago. As for rents, the city council could help by lowering the tax on shops that are run by a single owner. If landlords received part of this saving, they would have a reason to keep the rent at a level that a family can afford.\n\nIn conclusion, local shops are closing because they cannot compete on price or pay the rent. They will not win back every customer, but with new ideas and some support from the city, many of them could stay open.",
      "Hai nguyên nhân và hai giải pháp có khớp từng cặp không?", "Có nói rõ ai làm từng giải pháp không?", "Mở bài đã tóm được ý chính chưa?", "Có if … would ít nhất một lần không?")],
    [{ t: "review" }],
    todo("Trước khi sang lợi và hại", "Kẻ bảng hai cột cho bài vừa viết, kiểm tra từng cặp."),
  ], FULL),

  lesson(C, "t2-hai-kieu-loi-hai", "Hai kiểu đề lợi và hại", "Sau buổi này bạn phân biệt đề chỉ hỏi lợi hại với đề hỏi bên nào nhiều hơn.", [
    [{ t: "quiz", title: "Đề hỏi gì?", qs: [
      mc("k1", "What are the advantages and disadvantages of living in a small town?", ["Nêu lợi và hại, không bắt buộc ý kiến", "Phải nói bên nào nhiều hơn"], 0, "Chỉ hỏi hai mặt."),
      mc("k2", "Do the advantages of this development outweigh the disadvantages?", ["Nêu lợi và hại, không cần ý kiến", "Phải nói bên nào nặng hơn và vì sao"], 1, "outweigh là nặng hơn."),
    ] }],
    [
      { t: "text", title: "Một chữ outweigh đổi cả bài", body: ["Kiểu 1 chỉ cần hai mặt cân bằng. **Kiểu 2 là một đề ý kiến**: bạn phải trả lời **có hoặc không ngay ở mở bài**. Rất nhiều bài kiểu 2 mất điểm vì chỉ liệt kê."] },
      rules("Cách nói lợi và hại", "Lợi | One clear benefit is that, A further advantage of … is.", "Hại | The main drawback is that, One serious disadvantage is.", "Cho ai? | for employees, for the environment. **Nói rõ ai được, ai mất**."),
      model("Hai mở bài", undefined,
        "Kiểu 1 | Living in a small town is attractive to many people. It offers a quieter and cheaper life, but it also has some drawbacks, especially for those who are looking for work.",
        "Kiểu 2 | More and more people are choosing to live in small towns. I believe that the benefits of this, such as lower costs and cleaner air, clearly outweigh the disadvantages."),
    ],
    [{ t: "quiz", title: "Lợi hay hại, cho ai?", qs: [
      mc("c1", "Siêu thị mở cửa 24 giờ. Điều nào là bất lợi cho nhân viên?", ["Khách mua lúc nào cũng được", "Phải làm ca đêm", "Doanh thu tăng"], 1, "Xác định đúng người chịu thiệt."),
      mc("c2", "One drawback ___ it takes a long time.", ["is that", "is", "that"], 0, "One drawback is that + mệnh đề."),
      mc("c3", "“The advantages outweigh the disadvantages” nghĩa là", ["lợi ít hơn hại", "lợi nhiều hơn hại", "bằng nhau"], 1, "outweigh: nặng ký hơn."),
    ] }, compose("Viết lợi và hại", "Đề: Many people now buy second-hand things instead of new ones.",
      "Một lợi, nói rõ cho ai. | One clear benefit for young families is that they can furnish a home at a low price. | Có người được lợi.",
      "Một hại. | The main drawback is that there is usually no guarantee, so a cheap machine may stop working after a week. | Có hậu quả.",
      "Câu trả lời cho kiểu 2. | In my opinion, the advantages outweigh this risk, because most things people buy second-hand, such as books and furniture, rarely break. | Có lý do cân nhắc.")],
    [short(90, "Viết hai thân bài ngắn cho đề kiểu 1: lợi và hại, 90 đến 140 từ.", "Topic: Some students take a year off between school and university. What are the advantages and disadvantages of this?\nWrite TWO body paragraphs.",
      "One clear advantage of a year off is that students have time to find out what they really want. Many choose a course at the age of eighteen because their parents or friends suggested it. After a few months of work in a hotel or an office, they often have a better idea of the job they would enjoy, and they can also save some money for their studies.\n\nThe main drawback is that it can be difficult to return to books. A student who has earned a salary for a year may not want to live on very little again. In addition, those who start later will finish later than their classmates, which may worry their families.",
      "Mỗi đoạn một mặt, dài gần bằng nhau chưa?", "Có nói lợi hại cho ai không?", "Mỗi ý có giải thích không?", "is that dùng đúng chưa?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Đổi đề hôm nay thành kiểu 2 và viết lại mở bài.", "Nêu 2 lợi, 2 hại của việc bạn đang làm hoặc đang học."),
  ]),

  lesson(C, "t2-ben-nao-nang-hon", "Cân nhắc bên nào nặng hơn", "Sau buổi này bạn giải thích được vì sao một bên nặng hơn, thay vì đếm số ý.", [
    [{ t: "quiz", title: "Ba lợi, một hại", qs: [
      mc("k1", "Một đề có ba lợi nhỏ và một hại rất lớn. Kết luận nào hợp lý?", ["Lợi nhiều hơn vì có ba ý", "Hại có thể nặng hơn, tùy mức độ", "Không kết luận được"], 1, "Cân bằng mức độ, không bằng số lượng."),
    ] }],
    [
      { t: "text", title: "Dùng cái cân, đừng dùng máy đếm", body: ["Muốn nói một bên nặng hơn, bạn cần **một lý do để so**. Có bốn cái cân dễ dùng dưới đây. Chọn một cái và nói ra."] },
      rules("Bốn cái cân", "Số người | It affects everyone, whereas the drawback concerns only a few.", "Thời gian | The cost is paid once, but the benefit lasts for decades.", "Mức nghiêm trọng | Losing an hour is annoying, losing your health is not the same.", "Có chữa được không | This problem can be solved with a simple rule."),
      rules("Khung bài kiểu outweigh", "Mở bài | Trả lời luôn.", "Thân bài 1 | Mặt yếu hơn, kèm câu cho thấy **nó nhỏ hoặc chữa được**.", "Thân bài 2 | Mặt nặng hơn, hai lý do hoặc một lý do kỹ.", "Kết bài | Nhắc lại cái cân."),
      model("Câu đặt lên cân", undefined,
        "Thời gian | Building a metro line is noisy for three or four years, but the city will use it for a century.",
        "Chữa được | It is true that older workers may find the new system confusing, but a short course would be enough to help them."),
    ],
    [{ t: "quiz", title: "Đây là cái cân nào?", qs: [
      mc("c1", "“Only a few drivers would lose their parking space, while thousands of people would breathe cleaner air.”", ["Thời gian", "Số người", "Chữa được"], 1, "A few so với thousands."),
      mc("c2", "“This problem could be avoided if the shop trained its staff.”", ["Chữa được", "Số người", "Mức nghiêm trọng"], 0, "Có cách khắc phục nên nhẹ đi."),
    ] }, compose("Đặt lên cân", "Đề: Some companies now let staff bring their pets to work. Do the advantages outweigh the disadvantages?",
      "Trả lời ở mở bài. | In my view, the disadvantages of this idea are greater than its advantages. | Có thể chọn bên kia.",
      "Công nhận mặt lợi, rồi cho thấy nó nhỏ. | It is true that a dog can make an office more cheerful, but this effect lasts only a few minutes. | Cân thời gian.",
      "Nêu mặt nặng hơn. | A colleague with an allergy, on the other hand, would suffer all day and could not simply move to another job. | Cân mức nghiêm trọng.")],
    [short(90, "Viết hai thân bài: mặt nhẹ hơn trước, mặt nặng hơn sau, 90 đến 140 từ. Dùng ít nhất một cái cân.", "Topic: Many cities are closing their centres to private cars. Do the advantages of this outweigh the disadvantages?\nWrite TWO body paragraphs that explain which side is stronger.",
      "It is true that this policy causes difficulties for some people. Shop owners worry that they will lose customers, and those who cannot walk far need another way to reach the centre. However, these problems can be solved. Deliveries can be made early in the morning, and small electric buses can carry older visitors.\n\nThe benefits, by contrast, are felt by everyone and last for years. Without cars, the air becomes cleaner and the streets are quiet enough for people to talk. Children can walk safely, and cafés can put tables where cars used to park. In my city, one street by the lake is closed at weekends, and it is always full of families. A few minutes of extra walking is a small price for this.",
      "Có trả lời rõ bên nào nặng hơn không?", "Có dùng một cái cân cụ thể không?", "Mặt yếu hơn có được công nhận công bằng không?", "Có câu nào chỉ đếm số ý không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Viết một câu cân cho mỗi loại trong bốn loại.", "Đọc lại đoạn hôm nay, gạch chân câu làm người đọc tin nhất."),
  ]),

  lesson(C, "t2-loi-hai-250-tu", "Advantages and Disadvantages: viết đủ 250 từ", "Sau buổi này bạn có một bài lợi và hại hoàn chỉnh, có câu trả lời dứt khoát.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [mc("k1", "Đề có chữ outweigh. Mở bài phải có gì?", ["Danh sách lợi hại", "Câu trả lời bên nào nặng hơn", "Định nghĩa từ khóa"], 1, "Đây là đề ý kiến.")] }],
    [rules("Tránh lặp hai chữ advantage", "Lợi | benefit, positive effect, gain.", "Hại | drawback, risk, downside, cost.")],
    [compose("Lập dàn ý 8 phút", "Đề: In some countries, people can now do almost everything with a phone, including paying in shops, and cash is disappearing. Do the advantages of this development outweigh the disadvantages?",
      "Câu trả lời. | Yes, but only if cash remains possible for those who need it. | Có điều kiện vẫn là rõ.",
      "Mặt hại và cách làm nó nhẹ đi. | Old people, no signal, spending too much. Can be solved: shops keep one cash desk. | Cân: chữa được.",
      "Mặt lợi, đi sâu. | Speed and safety. Small sellers do not carry money home at night. Example: noodle seller in my street. | Một ví dụ thật.",
      "Kết bài. | A good servant for most, but keep a door open. | Nhắc điều kiện.")],
    [task2("In some countries, people can now do almost everything with a phone, including paying in shops, and cash is disappearing. Do the advantages of this development outweigh the disadvantages?",
      "In many places it is now possible to buy a coffee, a train ticket or a kilo of fruit with nothing but a phone. I believe that the benefits of this change are greater than its drawbacks, provided that cash remains available to those who still depend on it.\n\nThe disadvantages should not be ignored. Older people often find the new systems confusing, and nobody can pay by phone when the battery is empty or the network is down. There is also a risk that people spend more than they planned, since they do not see the money leaving their hands. However, most of these problems can be reduced. If every large shop kept one cash desk, those who prefer notes and coins would lose nothing, and banks could send a message when a customer spends too much.\n\nThe benefits, on the other hand, are enjoyed by almost everyone, every day. Paying takes a second, queues are shorter, and there is no need to look for change. More importantly, it is safer. The woman who sells noodles in my street used to carry a bag of cash home at midnight, and she was once robbed. Today nearly all her customers pay by scanning a code, and the money goes directly to her bank. She also knows exactly how much she has earned, which helped her to borrow money for a better kitchen.\n\nIn conclusion, although phone payments create difficulties for some groups, these can be solved with simple measures. The gains in time and safety are far more important, so I see this as a positive development.",
      "Mở bài có câu trả lời rõ không?", "Đã dùng một cái cân để so hai mặt chưa?", "Có từ thay cho advantage và disadvantage không?", "Kết bài có khớp mở bài không?")],
    [{ t: "review" }],
    todo("Trước khi sang dạng cuối", "Sửa lại thân bài có mặt nặng hơn theo góp ý."),
  ], FULL),

  lesson(C, "t2-hai-cau-hoi", "Trả lời đủ hai câu hỏi", "Sau buổi này bạn không bỏ sót câu hỏi nào khi đề hỏi hai chuyện khác nhau.", [
    [{ t: "quiz", title: "Đếm câu hỏi", intro: "Đề: Many people today have fewer close friends than in the past. Why is this the case? Do you think that friends met online can replace them?", qs: [
      mc("k1", "Đề này cần trả lời mấy việc?", ["Một: vì sao", "Hai: vì sao, và bạn nghĩ bạn trên mạng có thay thế được không", "Ba: lợi, hại, giải pháp"], 1, "Mỗi dấu hỏi là một việc."),
    ] }],
    [
      { t: "text", title: "Mỗi câu hỏi một thân bài", body: ["Dạng này dễ xếp nhất: **câu hỏi 1 là thân bài 1, câu hỏi 2 là thân bài 2**. Mở bài trả lời ngắn cả hai. Lỗi hay gặp là viết rất kỹ câu đầu rồi chỉ còn hai dòng cho câu sau."] },
      rules("Các loại câu hỏi", "Vì sao | Why is this the case? Viết nguyên nhân.", "Bạn nghĩ sao | Do you think …? Is this a positive or negative development? **Viết ý kiến**.", "Làm thế nào | How can …? Viết cách làm.", "Ảnh hưởng | What effects …? Viết hậu quả."),
      model("Mở bài trả lời cả hai", undefined,
        "Hiện tượng | It is true that many people now have only one or two close friends.",
        "Hai câu trả lời | This is mainly because they move and work more than their parents did, and in my opinion online friends can only partly fill the gap."),
    ],
    [{ t: "quiz", title: "Tách đề", qs: [
      mc("c1", "More people are living alone. Why? Is this a positive or a negative development? Thân bài 2 viết gì?", ["Thêm lý do", "Ý kiến tốt hay xấu và vì sao", "Giải pháp"], 1, "Câu hỏi thứ hai hỏi ý kiến."),
      mc("c2", "Bài 260 từ, thân bài 1 dài 170 từ, thân bài 2 dài 30 từ. Vấn đề là gì?", ["Không có", "Câu hỏi 2 chưa được phát triển", "Quá ngắn"], 1, "Hai câu hỏi có trọng lượng ngang nhau."),
    ] }, compose("Trả lời ngắn cả hai", "Mỗi câu trả lời là một câu.",
      "Đề về bạn bè, câu hỏi 1. | People change jobs and cities more often, so they lose contact before a friendship becomes deep. | Có nguyên nhân và hệ quả.",
      "Câu hỏi 2. | Online friends are good for sharing an interest, but they cannot sit with you in a hospital. | Có mức độ và hình ảnh.",
      "Đề mới: Why do some people enjoy dangerous sports? Should these sports be banned? Trả lời cả hai trong một câu. | People enjoy them because they feel fully awake, and I do not think that they should be banned, although training should be required. | Hai câu trả lời, một câu văn.")],
    [short(90, "Viết hai thân bài, mỗi đoạn trả lời một câu hỏi, dài gần bằng nhau, 90 đến 140 từ.", "Topic: Many people prefer to repair old things instead of buying new ones. Why is this the case? Is it a positive or a negative development?\nWrite TWO body paragraphs, one for each question.",
      "There are two reasons for this change. The first is money, since the price of furniture and electrical goods has risen, and a repair usually costs much less. The second is that it has become easy to learn how to do it. Thousands of short videos show people how to change a zip or a broken phone screen, so they no longer need an expert.\n\nIn my opinion, this is a very positive development. Fewer things are thrown away, and people feel proud when something works again. Last winter I repaired my father's old radio with his help. It took us a whole Sunday, and we talked more on that day than in the month before. A new radio could not have given us that.",
      "Mỗi đoạn trả lời đúng một câu hỏi không?", "Hai đoạn dài gần bằng nhau không?", "Câu ý kiến có rõ positive hay negative không?", "Có ví dụ không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Tìm 3 đề có hai câu hỏi, ghi loại của từng câu hỏi.", "Viết mở bài cho đề về bạn bè, trả lời cả hai trong 40 từ."),
  ]),

  lesson(C, "t2-lien-ket-y", "Liên kết ý, không lạm dụng từ nối", "Sau buổi này các câu của bạn nối nhau bằng ý, chứ không chỉ bằng Moreover và Furthermore.", [
    [{ t: "quiz", title: "Nghe có tự nhiên không?", qs: [
      mc("k1", "“Firstly, I like tea. Moreover, it is hot. Furthermore, I drink it. In addition, it is cheap.” Vấn đề là gì?", ["Thiếu từ nối", "Quá nhiều từ nối, ý không liên quan", "Sai chính tả"], 1, "Từ nối không tạo ra mạch ý."),
    ] }],
    [
      { t: "text", title: "Bốn sợi dây ngoài từ nối", body: ["Tiêu chí Coherence and Cohesion trừ điểm bài dùng từ nối máy móc. Hãy nối bằng chính nội dung: **câu sau nhặt lại một thứ ở cuối câu trước**."] },
      rules("Bốn sợi dây", "this, these + danh từ | Many shops closed. This change affected older people most.", "Đại từ | My neighbour runs a farm. He starts work at five.", "Từ cùng nhóm | a repair, a repaired radio, someone who can repair things.", "Nối trong câu | which, because, so that, although."),
      rules("Từ nối nên giữ", "However | Khi thật sự đổi hướng.", "For example | Trước ví dụ, một lần mỗi đoạn.", "Therefore, As a result | Khi có quan hệ nhân quả thật.", "Quy tắc | **Không quá một từ nối đầu câu cho mỗi 2 đến 3 câu**."),
      model("Trước và sau", "Bản sau chỉ còn một từ nối đầu câu.",
        "Trước | Firstly, cities are noisy. Moreover, people cannot sleep. Therefore, they are tired. Furthermore, they work badly.",
        "Sau | Cities are noisy, and this noise continues at night. People who are woken several times are tired the next day, which makes them work more slowly."),
    ],
    [{ t: "quiz", title: "Chọn sợi dây", qs: [
      mc("c1", "The library now opens on Sundays. ___ has brought in many students.", ["Moreover", "This change", "It is"], 1, "this + danh từ nhặt lại cả câu trước."),
      mc("c2", "Children sleep less, ___ affects their mood.", ["which", "it", "this"], 0, "which nối trong cùng một câu."),
      mc("c3", "Câu nào dùng However đúng?", ["I like fish. However, I eat it often.", "The plan is cheap. However, it would take ten years.", "It rained. However, we got wet."], 1, "Chỉ câu này thật sự đổi hướng."),
    ] }, compose("Viết lại cho liền mạch", "Bỏ từ nối thừa, giữ nguyên ý.",
      "Firstly, buses are late. Moreover, people drive. Therefore, roads are full. | Because buses are often late, people drive instead, and the roads fill up. | Nhân quả nằm trong câu.",
      "Many schools have gardens. Furthermore, children learn about food there. | Many schools now have gardens, where children learn how food grows. | where thay Furthermore.",
      "The museum became free. In addition, visitors doubled. | The museum became free. As a result of this decision, the number of visitors doubled. | this decision nhặt lại câu trước.")],
    [short(80, "Viết một thân bài 80 đến 130 từ. Dùng nhiều nhất hai từ nối đầu câu, và ít nhất hai lần this + danh từ hoặc which.", "Topic: Many young people learn new skills from online videos rather than from a teacher. Why is this the case?\nWrite ONE body paragraph in which the sentences are linked without overusing linking words.",
      "The main attraction of online videos is that they fit into anybody's day. A student who wants to learn how to edit photos does not have to wait for a course to begin or travel across the city. She can watch a ten-minute lesson on the bus, stop it and repeat the difficult part as often as she likes. This freedom is especially valuable to people who are shy, because nobody sees their mistakes. Cost matters too. A private teacher may charge more for one hour than a teenager spends in a week, whereas most videos are free. For all these reasons, many learners now turn to a teacher only when a video cannot answer their question.",
      "Đếm từ nối đầu câu: có quá hai không?", "Có this + danh từ hoặc which ít nhất hai lần không?", "Câu sau có nhặt lại ý câu trước không?", "Đọc to lên có trôi không?")],
    [{ t: "review" }],
    todo("Làm thêm trước buổi sau", "Lấy một bài cũ, xóa mọi từ nối đầu câu, đọc lại và chỉ thêm vào chỗ thật cần.", "Chép 5 câu có this + danh từ từ một bài đọc trong khóa Reading."),
  ]),

  lesson(C, "t2-two-part-250-tu", "Two-part Question: viết đủ 250 từ", "Sau buổi này bạn đã viết đủ 5 dạng Task 2 và sẵn sàng làm bài kiểm tra cuối phần.", [
    [{ t: "quiz", title: "Nhớ lại nhanh", qs: [mc("k1", "Mở bài dạng này cần gì?", ["Trả lời ngắn cả hai câu hỏi", "Chỉ trả lời câu đầu", "Hỏi ngược người đọc"], 0, "Người đọc biết trước hai câu trả lời.")] }],
    [rules("Soát 4 lượt trong 3 phút", "Lượt 1 | Đủ hai câu hỏi chưa.", "Lượt 2 | Động từ: thì, -s.", "Lượt 3 | Mạo từ và số nhiều.", "Lượt 4 | Từ nối đầu câu có thừa không.")],
    [compose("Lập dàn ý 8 phút", "Đề: In many countries, people are becoming more interested in growing their own food, even in cities. Why is this happening? How can cities support it?",
      "Câu hỏi 1: hai lý do. | Want to know what they eat. Need something calm to do away from screens. | Khác nhau: sức khỏe và tinh thần.",
      "Câu hỏi 2: hai cách, có người làm. | Council opens empty land to residents. Schools and libraries lend tools and seeds. | Cụ thể.",
      "Ví dụ. | My aunt grows herbs and tomatoes on a flat roof with four neighbours. | Dùng cho câu 1 hoặc 2.",
      "Mở bài hai câu. | People want safe food and a rest from screens. Cities can help with land and tools. | Trả lời cả hai.")],
    [task2("In many countries, people are becoming more interested in growing their own food, even in cities. Why is this happening? How can cities support it?",
      "Vegetables are no longer grown only by farmers. On roofs, on balconies and in small gardens, more and more people in cities are producing some of their own food. They do this because they want to know what they eat and to have a rest from their screens, and cities can support them by providing land and tools.\n\nThe first reason is trust. Customers often have no idea where a tomato in a supermarket comes from or what was used to grow it, whereas they know exactly what happened to the one on their own balcony. A second reason has less to do with food. People who spend eight hours a day in front of a computer enjoy working with their hands and watching something grow slowly. My aunt, who is an accountant, shares a flat roof with four neighbours. She says that the herbs she grows there cost more than those in the shop, but the half hour she spends with them is the best part of her day.\n\nCities can do a great deal to help. The most useful step would be to open unused land to residents. Many cities have empty corners which are too small for buildings but large enough for ten or twenty vegetable beds, and the council could rent them out for a small amount each year. Tools are another difficulty, since few people in flats have room for a spade. Public libraries could lend them, together with seeds and simple advice, in the same way that they lend books.\n\nIn conclusion, growing food gives people both safer meals and a quiet hour outside. If cities offered a little land and equipment, far more residents would be able to enjoy it.",
      "Hai câu hỏi được trả lời dài ngang nhau chưa?", "Cách hỗ trợ có người làm cụ thể không?", "Từ nối đầu câu có thừa không?", "Đã soát đủ 4 lượt chưa?")],
    [{ t: "review" }],
    todo("Trước bài kiểm tra Task 2", "Đọc lại góp ý của cả 5 bài 250 từ, chọn 3 lỗi phải tránh. Kiểm tra khi có đủ 40 phút yên tĩnh."),
  ], FULL),
];
