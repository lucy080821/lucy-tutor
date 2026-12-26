// Module Triển khai và sắp xếp ý của khóa người đi làm: 6 buổi + bài thi (trình bày ý kiến và hội thoại dài)
import { WORK_BASE } from "../../speaking/workBase";
import type { CourseLesson } from "../types";
import { ask, talkExam, talkLesson } from "./build";

export const WORK_IDEAS: CourseLesson[] = [
  talkLesson("mot-y-ba-lop", {
    warm: [
      ask("“I like working from home. It's good. I like it.” Thiếu gì?", ["Lý do và ví dụ", "Từ khó", "Lời chào"], 0, "Ba câu mà chỉ có một ý, không giải thích."),
      ask("Bị hỏi Why? thì phần nào của câu trả lời đang thiếu?", ["Ví dụ", "Lý do", "Kết luận"], 1, "Nêu lý do trước khi bị hỏi."),
    ],
    how: ["Nhiều người bí ý vì cố tìm thật nhiều ý. Thực ra chỉ cần một ý, rồi đào ba lớp: nói ý, nói vì sao, kể một ví dụ. Sau đó chốt lại.", "Mỗi lớp một đến hai câu là đủ nói 40 giây."],
    rules: ["Ý | I think we should have shorter meetings.", "Lý do | The main reason is that people stop listening after twenty minutes.", "Ví dụ | For example, last Monday …", "Chốt | That's why I'd keep them under half an hour."],
    sample: "I think we should have shorter meetings. | The main reason is that people stop listening after about twenty minutes. | For example, last Monday we talked for ninety minutes, and nobody could remember who was going to call the supplier. | That's why I'd keep every meeting under half an hour.",
    drill: [
      ask("Ý: Remote work saves time. Câu nào là lý do?", ["I work from home on Fridays.", "Because nobody has to sit in traffic.", "So remote work is good."], 1, "Trả lời câu vì sao."),
      ask("Câu nào là ví dụ tốt?", ["For example, it is very good.", "For example, I save two hours every Friday.", "For example, many people."], 1, "Có người, có con số của chính bạn."),
      ask("Câu chốt nào ổn?", ["That's why I think it's worth trying.", "And another thing is the coffee.", "Finish."], 0, "Quay về ý ban đầu, không thêm ý mới."),
    ],
    write: ["Ý: Everyone should learn to cook. Viết lý do. | The main reason is that you eat better when you know what's in your food.", "Thêm ví dụ của chính bạn. | For example, I used to buy lunch every day, and I always felt sleepy in the afternoon.", "Chốt bằng That's why. | That's why I'd teach it at school."],
    lines: ["I think we should have shorter meetings. | Tôi nghĩ mình nên họp ngắn hơn.", "The main reason is that people stop listening. | Lý do chính là mọi người không còn nghe nữa.", "For example, last Monday we talked for ninety minutes. | Ví dụ, thứ Hai trước chúng ta nói tới chín mươi phút.", "That's why I'd keep them under half an hour. | Vì vậy tôi muốn giữ dưới nửa tiếng."],
    practice: "p-mot-y",
  }),
  talkLesson("sap-xep-y-theo-trinh-tu", {
    warm: [
      ask("Kể một sự cố đã xử lý, thứ tự nào dễ hiểu nhất?", ["Bối cảnh, vấn đề, cách xử lý, kết quả", "Kết quả, bối cảnh, kết quả lần nữa, vấn đề", "Cách xử lý, rồi giải thích sau"], 0, "Người nghe cần bối cảnh trước."),
      ask("Sếp chỉ có 20 giây. Nói gì trước?", ["Toàn bộ câu chuyện từ đầu", "Kết luận hoặc việc cần quyết định"], 1, "Người bận muốn nghe kết luận trước, chi tiết sau."),
    ],
    how: ["Cùng những ý đó, xếp khác đi là dễ hiểu hơn hẳn. Trước khi nói, chọn một trong ba khung và ghi 3 đến 4 từ khóa theo thứ tự.", "Chọn khung nào tùy mục đích: kể chuyện thì theo thời gian, thuyết phục thì ý mạnh trước, xử lý việc thì vấn đề rồi tới giải pháp."],
    rules: ["Theo thời gian | At first … Then … After that … In the end …", "Quan trọng trước | The most important thing is … Another point is …", "Vấn đề và giải pháp | The problem was … So what I did was … As a result, …", "Kết luận trước, cho người bận | In short, we need one more week. Here's why."],
    sample: "This happened last March, a week before a trade fair in Hanoi. | The problem was that our printed brochures had the wrong phone number on every page. | So first I called the printer to ask how fast they could make new ones. Then I ordered small stickers, and three of us corrected two hundred copies by hand. | In the end we had enough for the first day, and the new ones came on the second. Since then, I always check a printed sample first.",
    drill: [
      ask("Báo cáo cho sếp đang vội, câu mở nào đúng?", ["In short, the delivery will be two days late. Here's what we're doing about it.", "It was a rainy morning when the driver woke up.", "I have many things to tell you."], 0, "Kết luận trước, cách xử lý sau."),
      ask("“The website was slow. ___ I called the hosting company.”", ["So what I did was", "Because", "At first"], 0, "Nối vấn đề sang hành động."),
      ask("Xếp thứ tự: (1) We got the order back. (2) A customer was angry. (3) I called him and apologised.", ["2, 3, 1", "1, 2, 3", "3, 1, 2"], 0, "Vấn đề, hành động, kết quả."),
    ],
    write: ["Mở bằng bối cảnh: khi nào, ở đâu. | This happened last month, on the first day of a new project.", "Nêu vấn đề. | The problem was that two people had prepared the same report.", "Việc bạn làm và kết quả. | So I made a shared list, and as a result nobody did the same work twice again."],
    lines: ["The problem was that the phone number was wrong. | Vấn đề là số điện thoại bị sai.", "So first, I called the printer. | Vì vậy trước tiên tôi gọi cho nhà in.", "In the end, we had enough for the first day. | Cuối cùng chúng tôi có đủ cho ngày đầu.", "In short, we need one more week. | Nói ngắn gọn, chúng tôi cần thêm một tuần."],
    practice: "p-sap-xep",
  }),
  talkLesson("tu-noi-khi-noi", {
    warm: [
      ask("Khi nói chuyện, từ nào nghe tự nhiên nhất?", ["Furthermore", "Also", "In addition to the aforementioned"], 1, "Văn nói dùng từ nối ngắn."),
      ask("“It's expensive. ___, it lasts for years.” Hai ý trái nhau.", ["So", "On the other hand", "Because"], 1, "Báo trước một ý ngược lại."),
    ],
    how: ["Từ nối là biển chỉ đường cho người nghe. Nghe thấy however hay the thing is, họ biết sắp có đoạn rẽ.", "Khi nói, chỉ cần khoảng mười từ nối quen. Dùng quá nhiều thì câu nặng, và người nghe chỉ nghe thấy từ nối."],
    rules: ["Thêm ý | also, and another thing is", "Trái ý | but, on the other hand, the thing is", "Lý do và kết quả | because, so, that's why", "Các bước | first, then, once you've done that, finally", "Giải thích lại | what I mean is, in other words"],
    sample: "Let me show you how to book a meeting room. It saves a lot of arguments! | First, open the calendar and choose the day. Then pick a room that's big enough. | Once you've done that, add everyone's name, so they get a message. | The thing is, people often forget to cancel. So if your plans change, please delete the booking, because somebody else may need the room.",
    drill: [
      ask("“___ you've saved the file, send it to me.”", ["Once", "So", "But"], 0, "Once nghĩa là ngay khi đã."),
      ask("Người nghe chưa hiểu. Bạn nói gì?", ["What I mean is, we should start earlier.", "Furthermore, listen.", "Because."], 0, "Báo rằng bạn sẽ nói lại theo cách khác."),
      ask("“The train is slower, ___ it's much cheaper.”", ["so", "but", "because"], 1, "Hai ý trái nhau."),
    ],
    write: ["Ba bước làm một việc quen: first, then, once you've done that. | First, turn off the machine. Then open the cover. Once you've done that, take out the paper.", "Một lỗi hay gặp, dùng the thing is. | The thing is, people often forget to switch it on again.", "Giải thích lại, dùng what I mean is. | What I mean is, check the light before you leave."],
    lines: ["First, open the calendar and choose the day. | Trước hết, mở lịch và chọn ngày.", "Once you've done that, add everyone's name. | Làm xong thì thêm tên mọi người.", "The thing is, people often forget to cancel. | Vấn đề là mọi người hay quên hủy.", "What I mean is, we should start earlier. | Ý tôi là mình nên bắt đầu sớm hơn."],
    practice: "p-tu-noi",
  }),
  talkLesson("mo-dau-va-ket-thuc", {
    warm: [
      ask("Câu mở nào cho người nghe biết sắp nghe gì?", ["OK, so, um, today...", "I'd like to suggest one change to our lunch break, and give you two reasons.", "Hello everyone, my English is bad."], 1, "Nói rõ chủ đề và số ý."),
      ask("Kết thúc bằng câu nào mạnh nhất?", ["That's all.", "So, my suggestion is to try it for one month. Shall we start in May?", "I don't know what to say more."], 1, "Nhắc lại đề nghị và nói việc tiếp theo."),
    ],
    how: ["Người nghe nhớ câu đầu và câu cuối rõ nhất. Vì vậy hai câu này nên chuẩn bị sẵn, phần giữa có thể nói tự nhiên.", "Đừng mở bằng lời xin lỗi về tiếng Anh. Nó làm người nghe để ý lỗi thay vì để ý ý của bạn."],
    rules: ["Mở: chủ đề và số ý | I'd like to talk about … There are two reasons.", "Mở bằng câu hỏi | Have you ever waited forty minutes for lunch?", "Báo sắp kết | So, to sum up, …", "Kết: đề nghị và việc tiếp theo | I suggest we try it for a month. What do you think?"],
    sample: "I'd like to suggest one small change: a longer lunch break on Fridays. There are two reasons. | First, everybody goes out at twelve, so the restaurants near us are full, and we come back late anyway. | Second, it's the only time when people from different teams eat together. | So, to sum up, thirty more minutes would cost us very little and help us work better together. I suggest we try it in May. What do you think?",
    drill: [
      ask("“There are two reasons.” rồi bạn nói ba lý do. Người nghe thấy sao?", ["Bối rối vì không khớp", "Vui vì được thêm"], 0, "Báo mấy ý thì nói đúng mấy ý."),
      ask("Báo sắp kết thúc, nói gì?", ["So, to sum up,", "Finally finish,", "In the beginning,"], 0, "To sum up: tóm lại."),
      ask("“I suggest ___ it for one month.”", ["to try", "trying", "try to"], 1, "Suggest + V-ing, hoặc suggest we try."),
    ],
    write: ["Câu mở: chủ đề và số ý. | I'd like to talk about our parking problem. I have two ideas.", "Câu mở bằng câu hỏi. | How long did it take you to find a parking space this morning?", "Câu kết có việc tiếp theo. | So, I suggest we start with a simple list. Can we decide on Friday?"],
    lines: ["I'd like to suggest one small change. | Tôi muốn đề nghị một thay đổi nhỏ.", "There are two reasons for this. | Có hai lý do cho việc này.", "So, to sum up, it would cost us very little. | Tóm lại, việc này tốn rất ít.", "I suggest we try it in May. What do you think? | Tôi đề nghị thử vào tháng Năm. Bạn nghĩ sao?"],
    practice: "p-mo-ket",
  }),
  talkLesson("so-sanh-roi-chot", {
    warm: [
      ask("Bị hỏi Which one do you prefer? Câu nào yếu nhất?", ["Both are good.", "I'd go for the second one, mainly because it's faster.", "It depends on the size of the team. For ours, I'd choose the first."], 0, "Người nghe vẫn không biết bạn chọn gì."),
      ask("So sánh giá của A với màu của B có được không?", ["Được", "Không, phải so trên cùng một tiêu chí"], 1, "Giá với giá, thời gian với thời gian."),
    ],
    how: ["Khi có hai lựa chọn, đừng kể hết về A rồi hết về B. Chọn một tiêu chí, đặt hai bên cạnh nhau, rồi sang tiêu chí tiếp theo.", "Công nhận điểm hay của bên kia làm lựa chọn của bạn đáng tin hơn. Cuối cùng phải chốt."],
    rules: ["Đặt cạnh nhau | A is cheaper, but B is faster.", "Công nhận | I can see why people like B.", "Chốt | On balance, I'd go for A, because …", "Điều kiện | … unless we have to travel. If we had more time, I'd choose B."],
    sample: "We can meet in person or online. | Online meetings save time, because nobody has to travel. Meeting in person takes longer, but people talk more openly. | I can see why busy teams prefer a video call. | On balance, though, I'd go for a real meeting when a project starts, because that's when trust is built. After that, a short call once a week is enough, unless something goes wrong.",
    drill: [
      ask("“The bus is ___ than the taxi.”", ["cheap", "cheaper", "more cheap"], 1, "Tính từ ngắn thêm -er."),
      ask("Câu nào công nhận bên kia?", ["I can see why people like it, but...", "You're wrong.", "Nobody likes it."], 0, "Nhận điểm hay rồi mới nêu ý mình."),
      ask("“___, I'd go for the first option.” Sau khi đã cân nhắc.", ["On balance", "At first", "By accident"], 0, "On balance: cân nhắc mọi mặt."),
    ],
    write: ["So hai cách đi làm trên một tiêu chí. | The motorbike is faster, but the bus is safer when it rains.", "Công nhận bên bạn không chọn. | I can see why many people prefer a motorbike.", "Chốt kèm điều kiện. | On balance, I'd take the bus, unless I had to visit customers."],
    lines: ["The first one is cheaper, but the second is faster. | Cái đầu rẻ hơn, nhưng cái thứ hai nhanh hơn.", "I can see why people prefer a video call. | Tôi hiểu vì sao người ta thích gọi video.", "On balance, I'd go for the first option. | Cân nhắc mọi mặt, tôi chọn phương án đầu.", "It works well, unless something goes wrong. | Cách này ổn, trừ khi có sự cố."],
    practice: "p-lua-chon",
  }),
  talkLesson("tra-loi-cau-hoi-bat-ngo", {
    warm: [
      ask("Gặp câu hỏi chưa từng nghĩ tới, làm gì trước?", ["Im lặng thật lâu", "Nói một câu mua thời gian rồi chọn một ý", "Trả lời I don't know"], 1, "Một câu ngắn cho bạn vài giây để nghĩ."),
      ask("Câu mua thời gian nào tự nhiên?", ["That's a good question. Let me think for a second.", "Wait wait wait.", "Please ask another person."], 0, "Lịch sự và cho bạn thời gian."),
    ],
    how: ["Không ai chờ câu trả lời hoàn hảo. Họ chờ một câu trả lời rõ. Trong lúc nói câu mua thời gian, bạn chỉ cần chọn một ý và một ví dụ.", "Bí ý thì đi qua ba cửa: tôi, người quen của tôi, chỗ tôi sống. Cửa nào cũng cho bạn một ví dụ thật."],
    rules: ["Mua thời gian | That's an interesting question. Let me think.", "Nhắc lại câu hỏi | What would I change about my city? Well, …", "Chọn một ý | The first thing that comes to mind is …", "Không chắc thì nói thật | I'm not an expert, but I'd say …", "Chốt | So yes, that's what I'd start with."],
    sample: "That's an interesting question. Let me think. | Well, the first thing that comes to mind is trees. | In my street there's almost no shade, so at noon nobody wants to walk even two hundred metres. | If I were the mayor, I'd plant trees along every school road first, because children walk there every day. | So yes, that's what I'd start with.",
    drill: [
      ask("“If I ___ the mayor, I'd plant more trees.”", ["am", "were", "will be"], 1, "Giả định không có thật: were."),
      ask("Bạn không rành chủ đề. Nói gì?", ["I'm not an expert, but I'd say prices will go up.", "I can't answer.", "Everybody knows that."], 0, "Thật thà mà vẫn trả lời."),
      ask("Bí ví dụ thì nghĩ tới đâu trước?", ["Chuyện của mình, người quen, nơi mình sống", "Số liệu trong sách", "Định nghĩa trong từ điển"], 0, "Chuyện quen dễ kể và tự nhiên."),
    ],
    write: ["Câu hỏi: What's one skill everyone needs? Mua thời gian và chọn ý. | Hmm, let me think. The first thing that comes to mind is listening.", "Thêm ví dụ từ một người quen. | My manager is great at this. She never looks at her phone when you talk to her.", "Chốt. | So yes, I'd say listening is more useful than speaking well."],
    lines: ["That's an interesting question. Let me think. | Câu hỏi hay đấy. Để tôi nghĩ xem.", "The first thing that comes to mind is trees. | Điều đầu tiên tôi nghĩ tới là cây xanh.", "I'm not an expert, but I'd say yes. | Tôi không phải chuyên gia, nhưng tôi nghĩ là có.", "If I were the mayor, I'd plant more trees. | Nếu là thị trưởng, tôi sẽ trồng thêm cây."],
    practice: "p-bat-ngo",
  }),
  talkExam(WORK_BASE[4].exam),
];
