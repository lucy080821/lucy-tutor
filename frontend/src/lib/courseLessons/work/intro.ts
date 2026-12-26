// Module Giới thiệu bản thân của khóa người đi làm: 5 buổi + bài thi (tự giới thiệu và hội thoại dài, đề ở speaking/talks.json)
import { WORK_BASE } from "../../speaking/workBase";
import type { CourseLesson } from "../types";
import { ask, talkExam, talkLesson } from "./build";

export const WORK_INTRO: CourseLesson[] = [
  talkLesson("gioi-thieu-30-giay", {
    warm: [
      ask("Ở một buổi gặp gỡ, câu nào làm người ta muốn hỏi tiếp?", ["My name is Lan. I am 29 years old. I am single.", "I'm Lan. I help small shops sell online.", "I'm Lan. I work in company."], 1, "Nói bạn giúp ai làm gì thì người nghe có chuyện để hỏi."),
      ask("Trong 30 giây nên nói mấy ý?", ["2 đến 3", "6 đến 7", "Càng nhiều càng tốt"], 0, "Nói nhiều quá thì người ta không nhớ gì."),
    ],
    how: ["Lời giới thiệu ngắn không phải bản lý lịch. Mục đích của nó là để người kia nhớ một điều và hỏi bạn một câu.", "Tuổi, tình trạng hôn nhân, quê quán chi tiết thường không cần nói ở nơi làm việc."],
    rules: ["Tôi là ai | I'm Lan, and I work in marketing for a furniture company.", "Tôi giúp gì | I help customers find the right desk for a small flat.", "Một chi tiết để nhớ | I've probably sat on five hundred chairs this year.", "Trả lại lượt | How about you? What brings you here?"],
    sample: "Hi, I'm Lan. I work in marketing for a furniture company here in Da Nang. | Basically, I help people who live in small flats to find desks and chairs that fit. | It's a fun job. I've probably sat on five hundred chairs this year! | How about you? What brings you here today?",
    drill: [
      ask("“I'm an accountant.” Câu nào nối tiếp cho dễ nhớ?", ["I am accountant since 2019.", "I help restaurants understand where their money goes.", "Accounting is accounting."], 1, "Nói rõ giúp ai, làm gì."),
      ask("Chọn câu đúng ngữ pháp.", ["I work for a travel company.", "I work for travel company.", "I working at a travel company."], 0, "Danh từ đếm được số ít cần a."),
      ask("Kết phần giới thiệu bằng câu nào?", ["That's all. Finish.", "What about you? What do you do?", "Thank you for your listening."], 1, "Hỏi lại để câu chuyện đi tiếp."),
    ],
    write: ["Bạn giúp ai làm gì? Viết một câu bắt đầu bằng I help. | I help new staff learn how to use our software.", "Một chi tiết để người ta nhớ. | I started this job because I got lost in our own building.", "Một câu hỏi lại. | How did you hear about this event?"],
    lines: ["Hi, I'm Lan. Nice to meet you. | Chào bạn, tôi là Lan. Rất vui được gặp.", "I work in marketing for a furniture company. | Tôi làm marketing cho một công ty nội thất.", "Basically, I help people who live in small flats. | Nói đơn giản, tôi giúp những người sống ở căn hộ nhỏ.", "How about you? What brings you here today? | Còn bạn? Điều gì đưa bạn tới đây hôm nay?"],
    practice: "p-30-giay",
  }),
  talkLesson("noi-ve-cong-viec", {
    warm: [
      ask("Người ngoài ngành hỏi bạn làm gì. Câu nào dễ hiểu nhất?", ["I do KPI alignment for B2B channels.", "I check how well our sales teams are doing and help them improve.", "It's complicated."], 1, "Nói việc bạn làm bằng động từ quen thuộc."),
      ask("“I'm responsible ___ the website.”", ["for", "of", "about"], 0, "Responsible for."),
    ],
    how: ["Hãy tưởng tượng bạn kể cho một người họ hàng. Nếu họ hỏi lại “là sao”, câu đó còn khó.", "Kể một ngày bình thường dễ hơn định nghĩa chức danh. Bắt đầu bằng việc bạn làm nhiều nhất."],
    rules: ["Nơi và vai trò | I'm in the customer service team at a bank.", "Việc chính | Most of my day, I answer calls and solve small problems.", "Tần suất | usually, twice a week, at the end of the month", "Cảm nhận kèm lý do | The best part is … because …"],
    sample: "I'm in the customer service team at a bank. | Most of my day, I answer calls from people who have lost their card or can't open the app. | Twice a week I also train new staff. | The best part is when someone calls angry and says goodbye laughing, because then I know I've really helped.",
    drill: [
      ask("Thay “I liaise with stakeholders” bằng câu dễ hiểu.", ["I talk to customers and to our engineers, so they understand each other.", "I liaise a lot.", "I make stakeholders."], 0, "Nêu rõ nói với ai, để làm gì."),
      ask("Chọn câu đúng.", ["I often have meet customers.", "I often meet customers.", "I am often meet customers."], 1, "Thói quen: hiện tại đơn, often đứng trước động từ."),
      ask("“The hardest part is ___ to say no.”", ["learn", "learning", "learned"], 1, "Sau is dùng V-ing để gọi tên một việc."),
    ],
    write: ["Phần lớn thời gian bạn làm gì? | Most of my day, I check orders and call the drivers.", "Phần bạn thích nhất, kèm because. | The best part is meeting new people, because every customer has a different story.", "Phần khó nhất. | The hardest part is saying no without losing the customer."],
    lines: ["I'm in the customer service team at a bank. | Tôi ở nhóm chăm sóc khách hàng của một ngân hàng.", "Most of my day, I answer calls and solve small problems. | Phần lớn thời gian tôi nghe điện thoại và xử lý các vấn đề nhỏ.", "Twice a week, I train new staff. | Mỗi tuần hai lần tôi đào tạo nhân viên mới.", "The best part is helping someone who called angry. | Phần tôi thích nhất là giúp được một người gọi tới lúc đang giận."],
    practice: "p-cong-viec",
  }),
  talkLesson("con-duong-nghe-nghiep", {
    warm: [
      ask("Muốn kể chuyện nghề của mình, thứ tự nào dễ theo dõi nhất?", ["Quá khứ, hiện tại, sắp tới", "Sắp tới, quá khứ, hiện tại, rồi lại quá khứ", "Nhớ gì nói nấy"], 0, "Theo thời gian thì người nghe không bị lạc."),
      ask("“I ___ as a waiter for two years, then I changed jobs.”", ["work", "worked", "have worked"], 1, "Việc đã xong trong quá khứ."),
    ],
    how: ["Câu chuyện nghề nghiệp có ba chặng: bắt đầu, một lần rẽ, và bây giờ. Chặng quan trọng nhất là lần rẽ, vì nó cho biết bạn chọn thế nào.", "Đừng kể mọi công việc. Chọn hai mốc, bỏ phần còn lại."],
    rules: ["Bắt đầu | I started out as a waiter in Hoi An.", "Lần rẽ và lý do | After two years, I realised that I enjoyed talking to foreign guests, so I …", "Hiện tại | Now I run tours for small groups.", "Sắp tới | Next year I'd like to …"],
    sample: "I started out as a waiter in a small restaurant in Hoi An. | After two years, I realised that my favourite part was talking to foreign guests, so I took an evening course and became a tour guide. | Now I run food tours for small groups, and I've been doing that since 2022. | Next year I'd like to train two new guides, so that I can open a second tour.",
    drill: [
      ask("“I've been a tour guide ___ 2022.”", ["for", "since", "in"], 1, "Since đi với mốc bắt đầu."),
      ask("Câu nào nêu được lý do rẽ hướng?", ["Then I changed my job.", "I changed jobs because I wanted to work outdoors.", "My job is changed."], 1, "Because cho người nghe hiểu bạn."),
      ask("Nói về dự định, chọn câu tự nhiên.", ["Next year I'd like to open a second shop.", "Next year I open maybe.", "Next year I opened a shop."], 0, "I'd like to + nguyên mẫu."),
    ],
    write: ["Bạn bắt đầu bằng công việc gì? | I started out as a part-time teacher.", "Lần rẽ quan trọng và lý do. | I moved to sales because I wanted to meet more people.", "Dự định năm tới. | Next year I'd like to manage a small team."],
    lines: ["I started out as a waiter in a small restaurant. | Tôi bắt đầu bằng nghề phục vụ ở một nhà hàng nhỏ.", "After two years, I realised that I wanted something new. | Sau hai năm, tôi nhận ra mình muốn làm điều mới.", "I've been doing this job since 2022. | Tôi làm việc này từ năm 2022.", "Next year, I'd like to train two new guides. | Năm tới tôi muốn đào tạo hai hướng dẫn viên mới."],
    practice: "p-con-duong",
  }),
  talkLesson("diem-manh-co-bang-chung", {
    warm: [
      ask("Câu nào đáng tin hơn?", ["I'm hard-working, creative and a team player.", "Last month our server went down at 6 p.m., and I stayed until we fixed it."], 1, "Một chuyện thật mạnh hơn ba tính từ."),
      ask("Nói về điểm mạnh có phải là khoe khoang không?", ["Có, nên tránh", "Không, nếu có chuyện thật và kết quả rõ"], 1, "Bạn kể việc đã xảy ra, người nghe tự kết luận."),
    ],
    how: ["Chọn một điểm mạnh thôi, rồi chứng minh. Chuyện chứng minh có bốn phần: tình huống, việc cần làm, bạn đã làm gì, kết quả.", "Nhớ dùng I cho việc của bạn. Nếu chỉ nói we, người nghe không biết phần nào là của bạn."],
    rules: ["Điểm mạnh | I'm good at staying calm when things go wrong.", "Tình huống | Last year, a customer cancelled a big order two days before Christmas.", "Tôi đã làm gì | I called ten other shops and offered them a small discount.", "Kết quả | In the end, we sold everything in three days.", "Nối về người nghe | So if your project gets stressful, I won't panic."],
    sample: "I think I'm good at staying calm when things go wrong. | For example, last year a customer cancelled a big order two days before Christmas. | I made a list of ten other shops, called all of them and offered a small discount. | In the end, we sold everything in three days. So if a project gets stressful, I'm usually the one who doesn't panic.",
    drill: [
      ask("“I'm good at ___ problems.”", ["solve", "solving", "to solve"], 1, "Good at + V-ing."),
      ask("Câu nào là kết quả?", ["The office was very busy.", "I wrote a checklist.", "After that, we made half as many mistakes."], 2, "Kết quả cho biết điều gì đã khác đi."),
      ask("Câu nào cho thấy phần việc của bạn?", ["We did a lot of things.", "I redesigned the form, and my colleague tested it.", "It was done."], 1, "Có I và động từ rõ."),
    ],
    write: ["Điểm mạnh trong một câu, dùng good at. | I'm good at explaining technical things in a simple way.", "Bạn đã làm gì trong chuyện đó? | I drew a picture for the customer instead of sending a long email.", "Kết quả. | She understood it in five minutes and placed the order."],
    lines: ["I'm good at staying calm when things go wrong. | Tôi giữ được bình tĩnh khi có chuyện.", "Last year, a customer cancelled a big order. | Năm ngoái một khách hủy đơn lớn.", "I called ten other shops and offered a discount. | Tôi gọi mười cửa hàng khác và đề nghị giảm giá.", "In the end, we sold everything in three days. | Cuối cùng chúng tôi bán hết trong ba ngày."],
    practice: "p-diem-manh",
  }),
  talkLesson("giu-cuoc-tro-chuyen", {
    warm: [
      ask("Người kia nói: I've just come back from Japan. Bạn đáp thế nào?", ["Oh. I see.", "Really? What was the best part?", "I am from Vietnam."], 1, "Phản ứng rồi hỏi một câu mở."),
      ask("Câu hỏi nào khó trả lời cụt hơn?", ["Do you like your job?", "What do you like about your job?"], 1, "Câu bắt đầu bằng What, How không trả lời bằng yes hay no được."),
    ],
    how: ["Giới thiệu xong mới là lúc cuộc nói chuyện bắt đầu. Mỗi lượt nói, làm ba việc: phản ứng, trả lời hoặc thêm một chi tiết, rồi hỏi lại.", "Bí ý thì nhìn vào câu vừa nghe. Từ nào mới, hỏi về từ đó."],
    rules: ["Phản ứng | Really? That sounds tough. Good for you!", "Thêm một chi tiết | I had the same problem last month, actually.", "Hỏi mở | What made you choose that? How did it go?", "Chưa hiểu | Sorry, what do you mean by …?", "Rút lui lịch sự | It was great talking to you. Let's keep in touch."],
    sample: "Oh, I got into it by accident, actually. A friend needed help at a trade fair, and I loved it. | Now I organise about six events a year. The next one is in October, and I'm already nervous! | You said you work with food companies. How did that start?",
    drill: [
      ask("Bạn không hiểu từ “venue”. Nói gì?", ["What?", "Sorry, what do you mean by “venue”?", "I don't know English."], 1, "Hỏi đúng từ chưa hiểu."),
      ask("Người kia kể vừa mất việc. Phản ứng nào hợp?", ["Great!", "Oh, I'm sorry to hear that. How are you doing?", "Why?"], 1, "Đồng cảm trước, hỏi sau."),
      ask("Muốn kết thúc lịch sự, nói gì?", ["OK, bye.", "It was great talking to you. Here's my card.", "I'm bored."], 1, "Khen cuộc trò chuyện rồi để lại cách liên lạc."),
    ],
    write: ["Người kia nói: I moved here three months ago. Phản ứng và hỏi mở. | Wow, that's still quite new! What surprised you most?", "Trả lời câu How did you get into your job? | A friend showed me what she did, and I wanted to try it.", "Kết thúc và hẹn liên lạc. | I should say hello to my colleague, but let's keep in touch."],
    lines: ["Really? What was the best part? | Thật à? Phần hay nhất là gì?", "Sorry, what do you mean by that? | Xin lỗi, ý bạn là gì?", "I had the same problem last month, actually. | Thật ra tháng trước tôi cũng gặp chuyện đó.", "It was great talking to you. Let's keep in touch. | Nói chuyện với bạn rất vui. Giữ liên lạc nhé."],
    practice: "p-giu-chuyen",
  }),
  talkExam(WORK_BASE[3].exam),
];
