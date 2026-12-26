// IELTS Listening, module 1. Lời thoại ghép thành mp3 bằng scripts/courseAudio.mjs, sửa lời thì xóa file mp3 của bài đó rồi chạy lại.
import type { Voice } from "../speaking/voices";
import { fill, lesson, mc, talk } from "./build";
import type { CourseLesson } from "./types";

const COURSE = "ielts-listening";
const say = (text: string, voice: Voice = "b") => ({ say: { text, voice } });

const SWIMMING = talk("listening-01", { Staff: "uk-f3", Mark: "b" }, [
  ["Staff", "Good morning, Riverside Sports Centre. How can I help?"],
  ["Mark", "Hi. I'd like to ask about swimming lessons for my son."],
  ["Staff", "Of course. How old is he?"],
  ["Mark", "He'll be nine next month, so he's eight now."],
  ["Staff", "That's fine. The children's group is for ages seven to eleven. The next course starts on the sixteenth of April."],
  ["Mark", "Sorry, did you say the sixth?"],
  ["Staff", "No, the sixteenth. It's a Tuesday."],
  ["Mark", "Great. And what time are the lessons?"],
  ["Staff", "They start at quarter past four and finish at five o'clock."],
  ["Mark", "How many lessons are there?"],
  ["Staff", "It used to be ten, but now there are twelve."],
  ["Mark", "OK. And how much is the course?"],
  ["Staff", "It's eighty-four pounds. That's seven pounds a lesson."],
  ["Mark", "That sounds good. I'd like to book a place."],
  ["Staff", "Lovely. Could I take a phone number?"],
  ["Mark", "Yes, it's oh one six double three, five eight two, nine four seven."],
  ["Staff", "Thank you. And your son's date of birth?"],
  ["Mark", "The thirtieth of May, twenty fifteen."],
  ["Staff", "Perfect. On the first day, please arrive ten minutes early, so we can show you the changing rooms."],
  ["Mark", "No problem. Is there a car park?"],
  ["Staff", "Yes. It's free for the first ninety minutes. After that, it's one pound twenty an hour."],
  ["Mark", "Thanks very much for your help."],
]);
const LIBRARY = talk("listening-02", { Librarian: "au-f1", Daniel: "uk-m2" }, [
  ["Librarian", "Hello, Northgate Library."],
  ["Daniel", "Hi. I'd like to join the library, please."],
  ["Librarian", "Great. I just need a few details. What's your name?"],
  ["Daniel", "It's Daniel Pearse."],
  ["Librarian", "Is that P, I, E, R, C, E?"],
  ["Daniel", "No, it's P, E, A, R, S, E."],
  ["Librarian", "Thank you. And your address?"],
  ["Daniel", "Forty-two Jarvis Road. That's J, A, R, V, I, S."],
  ["Librarian", "And which part of town is that?"],
  ["Daniel", "It's in Kenby. That's K, E, N, B, Y."],
  ["Librarian", "Lovely. What's the postcode?"],
  ["Daniel", "K, N, five, eight, E, G."],
  ["Librarian", "And do you have an email address?"],
  ["Daniel", "Yes. It's d pearse, all one word, at quickmail dot com."],
  ["Librarian", "Are you working at the moment?"],
  ["Daniel", "No, I'm a student at Wexley College. That's W, E, X, L, E, Y."],
  ["Librarian", "Right. I'll need to see something with your name on it. A passport, maybe?"],
  ["Daniel", "I haven't got my passport here, but I have my student card."],
  ["Librarian", "That's fine. Is there someone else we can contact if we can't reach you?"],
  ["Daniel", "My sister. Her name's Imogen. I, M, O, G, E, N."],
  ["Librarian", "Thank you. And how did you hear about us?"],
  ["Daniel", "From my teacher, Mrs Gibbons. G, I, double B, O, N, S."],
  ["Librarian", "Oh, she comes here a lot! One last thing. We have a reading group and a photography group. Are you interested?"],
  ["Daniel", "Photography sounds fun. Who do I talk to?"],
  ["Librarian", "Mr Veitch. That's V, E, I, T, C, H. He's here every Thursday."],
]);
const COTTAGE = talk("listening-03", { Sarah: "uk-f2", Tom: "us-m2" }, [
  ["Sarah", "Good afternoon, Harbour Cottages. Sarah speaking."],
  ["Tom", "Hi there. I'd like to book a cottage for a week in July."],
  ["Sarah", "Certainly. Which dates are you thinking of?"],
  ["Tom", "From the eighth. Oh, hold on. My wife starts her holiday a day later, so from the ninth, please."],
  ["Sarah", "The ninth of July. And how many people are coming?"],
  ["Tom", "Four adults and a baby."],
  ["Sarah", "Well, I can offer you Rose Cottage or Bridge Cottage. Rose Cottage is nearer the beach, but it only has two bedrooms."],
  ["Tom", "We need three, so Bridge Cottage sounds better."],
  ["Sarah", "Good choice. It has a big garden, and you can see the river from the kitchen window."],
  ["Tom", "Oh, nice. Is there a washing machine?"],
  ["Sarah", "I'm afraid not, but there is a dishwasher."],
  ["Tom", "OK. And can we bring our dog?"],
  ["Sarah", "Yes, dogs are welcome. It's an extra twenty pounds for the week."],
  ["Tom", "That's fine. Do we need to bring sheets and towels?"],
  ["Sarah", "The sheets are already on the beds, but please bring your own towels."],
  ["Tom", "Right. So what's the total price?"],
  ["Sarah", "The cottage is six hundred and forty pounds, so with the dog that's six hundred and sixty."],
  ["Tom", "Great. Let's book it. My name's Tom Brannigan."],
  ["Sarah", "Could you spell that for me?"],
  ["Tom", "Sure. It's B, R, A, double N, I, G, A, N."],
  ["Sarah", "Lovely. When you arrive, you can collect the key from the café next to the church, any time after three o'clock."],
  ["Tom", "Perfect. Thanks for your help."],
]);
const FARM = talk("listening-04", { Greg: "au-m2" }, [
  ["Greg", "Good morning, everyone, and welcome to Fairfield City Farm. My name's Greg, and I'll tell you a little about the place before you look around."],
  ["Greg", "The farm began in 1983. A lot of people think there was a factory here before, but in fact this was a car park. A group of parents wanted somewhere for their kids to see animals, and the council agreed to help them."],
  ["Greg", "You don't have to pay to come in. The farm depends on gifts from visitors, though, so there's a box by the gate if you'd like to give something."],
  ["Greg", "Now, what can you do today? The sheep are in the top field. Please don't feed them, because they've been ill. You can feed the goats, and we sell small bags of food for fifty pence in the shop."],
  ["Greg", "At half past eleven, you can watch one of our team make cheese. It's very popular and the room is small, so please put your name on the list now if you'd like to go."],
  ["Greg", "If you get hungry, the café does soup and sandwiches. Everything in the soup is grown here on the farm. There are picnic tables too. You'll find them behind the barn."],
  ["Greg", "One more thing. The path by the river is closed this week, because the heavy rain has made it dangerous. Please use the road instead."],
  ["Greg", "Finally, we're always looking for volunteers. You don't need any experience, but you do need to be free on Saturday mornings. Come and talk to me later if you'd like to know more. Enjoy your visit!"],
]);

export const LISTENING: CourseLesson[] = [
  lesson(COURSE, "nghe-so-ngay-thang", "Nghe số, ngày tháng, số điện thoại", "Sau buổi này bạn ghi đúng số điện thoại, giá tiền, giờ và ngày tháng ngay lần nghe đầu.", [
    [{
      t: "quiz", title: "13 hay 30?", intro: "Bốn câu nghe nhanh để biết tai bạn đang ở đâu.", qs: [
        mc("k1", "Chuyến đi mất bao nhiêu phút?", ["13", "30"], 1, "thirty nhấn ở đầu: THIR-ty. thirteen nhấn ở cuối và kết thúc bằng n.", say("It takes thirty minutes.", "a")),
        mc("k2", "Bạn cần đi xe buýt số mấy?", ["18", "80"], 0, "eighteen: cuối từ kéo dài và có âm n.", say("You need bus number eighteen.", "a")),
        mc("k3", "Phòng ở tầng mấy?", ["15", "50"], 0, "fifteenth: nghe được teen và âm th ở cuối.", say("Your room is on the fifteenth floor.", "a")),
        mc("k4", "Giá bao nhiêu bảng?", ["16", "60"], 1, "sixty nhấn ở đầu và kết thúc gọn: SIX-ty.", say("That's sixty pounds, please.", "a")),
      ],
    }],
    [
      { t: "text", title: "Điểm dễ lấy nhất của bài Listening", body: ["Part 1 của bài thi luôn có **số: giá tiền, ngày, giờ, số điện thoại**. Người nói đọc rõ và khá chậm. Bạn chỉ mất điểm khi chưa quen cách người Anh đọc số."] },
      {
        t: "rules", title: "Cách người Anh đọc số", items: [
          { name: "Số điện thoại", desc: "Đọc từng số, nghỉ theo nhóm. **Số 0 đọc là oh**. Hai số giống nhau đọc là double: **double seven là 77**." },
          { name: "Giờ", desc: "quarter past four là 4.15, half past six là 6.30, quarter to nine là 8.45." },
          { name: "Ngày", desc: "the twenty-third of March. Viết 23 March hoặc March 23 đều được. **Tên tháng viết hoa**." },
          { name: "Năm", desc: "**Đọc thành hai cặp**: nineteen ninety-eight là 1998, twenty fifteen là 2015." },
          { name: "Giá tiền", desc: "four pounds fifty là £4.50. Đề đã in sẵn £ thì bạn **chỉ viết số**." },
          { name: "Số trăm", desc: "Người Anh thêm and: a hundred and seventeen là 117." },
        ],
      },
      { t: "text", title: "Phân biệt -teen và -ty", body: ["-teen: **nhấn mạnh phần cuối, kéo dài, có âm n**. -ty: **nhấn phần đầu**, phần cuối đọc rất gọn.", "Nếu vẫn chưa chắc, hãy **viết cả hai số ra nháp**. Người nói thường nhắc lại hoặc thêm một chi tiết giúp bạn chọn, ví dụ: No, the sixteenth. It's a Tuesday."] },
    ],
    [{
      t: "quiz", title: "Nghe và ghi lại", intro: "Nghe tối đa 2 lần, gõ câu trả lời bằng số. Bấm Chậm chỉ khi thật sự cần.", qs: [
        fill("p1", "Số điện thoại là gì?", ["07744 912635"], "oh là số 0, double seven là 77, double four là 44.", say("My number is oh, double seven, double four, nine one two, six three five.")),
        fill("p2", "Buổi hẹn vào ngày nào?", ["23 March", "March 23", "23rd March", "23rd of March", "March 23rd", "the 23rd of March", "23/3", "23/03"], "the twenty-third of March.", say("Your appointment is on the twenty-third of March.", "a")),
        fill("p3", "Vé giá bao nhiêu bảng?", ["4.50", "£4.50", "4.5"], "four pounds fifty là 4 bảng 50 xu.", say("A ticket costs four pounds fifty.")),
        fill("p4", "Cửa hàng mở lúc mấy giờ?", ["8.45", "8.45 am"], "quarter to nine là 9 giờ kém 15.", say("We open at quarter to nine.", "a")),
        fill("p5", "Cô ấy sinh năm nào?", ["1998"], "nineteen ninety-eight: hai cặp số.", say("She was born in nineteen ninety-eight.", "au-m2")),
        fill("p6", "Có bao nhiêu bậc thang?", ["117"], "a hundred and seventeen. Nghe rõ n ở cuối nên không phải 170.", say("There are a hundred and seventeen steps.", "us-f1")),
        fill("p7", "Chuyến bay số mấy?", ["206", "BA206"], "two oh six: số 0 ở giữa đọc là oh.", say("The flight number is two oh six.")),
      ],
    }],
    [{
      t: "test", minutes: 10, clip: SWIMMING,
      intro: "Một cuộc gọi hỏi lớp học bơi, 10 câu, giống Part 1 của bài thi. Bấm bắt đầu, đọc hết câu hỏi trong khoảng 1 phút, rồi mới bấm nghe. Viết số bằng chữ số cho nhanh.",
      qs: [
        fill("1", "Age of child now: ___", ["8", "eight"], "Mark nói “He'll be nine next month, so he's eight now” (tháng sau cháu lên chín, nên bây giờ là tám). Đề hỏi age now, tức tuổi lúc này: 8.\nBẫy: nine được nói trước, nhưng là tuổi của tháng sau.", { evidence: "He'll be nine next month, so he's eight now." }),
        fill("2", "Course starts on: ___ April", ["16", "16th", "sixteenth"], "Nhân viên nói khóa học bắt đầu “on the sixteenth of April”. Mark nghe nhầm thành sixth, nhân viên sửa: “No, the sixteenth”.\nBẫy: số 6. Nghe thấy chữ No thì lấy thông tin nói ngay sau đó.", { evidence: "No, the sixteenth. It's a Tuesday." }),
        fill("3", "Lessons start at: ___", ["4.15", "4.15 pm", "quarter past four", "16.15"], "“They start at quarter past four and finish at five o'clock”. Quarter past four là 4 giờ 15.\nBẫy: five o'clock là giờ kết thúc, đề hỏi giờ bắt đầu.", { evidence: "They start at quarter past four and finish at five o'clock." }),
        fill("4", "Number of lessons: ___", ["12", "twelve"], "“It used to be ten, but now there are twelve”. Used to be là trước đây, now là bây giờ, nên lấy twelve.\nBẫy: ten là số buổi cũ.", { evidence: "It used to be ten, but now there are twelve." }),
        fill("5", "Price of the course: £___", ["84", "eighty-four", "84.00"], "“It's eighty-four pounds. That's seven pounds a lesson”. Đề hỏi giá cả khóa nên lấy 84.\nBẫy: 7 bảng là giá một buổi.", { evidence: "It's eighty-four pounds. That's seven pounds a lesson." }),
        fill("6", "Phone number: ___", ["01633 582947"], "Mark đọc “oh one six double three, five eight two, nine four seven”. Oh là số 0, double three là 33. Ghép lại: 01633 582947.\nLỗi hay gặp: chỉ viết một số 3.", { evidence: "Yes, it's oh one six double three, five eight two, nine four seven." }),
        fill("7", "Date of birth: 30 May ___", ["2015"], "“The thirtieth of May, twenty fifteen”. Năm đọc tách đôi: twenty là 20, fifteen là 15, ghép lại 2015.\nĐừng nhầm fifteen với fifty.", { evidence: "The thirtieth of May, twenty fifteen." }),
        fill("8", "On the first day, arrive ___ minutes early", ["10", "ten"], "Nhân viên dặn “please arrive ten minutes early” (tới sớm mười phút) để xem phòng thay đồ. Đáp án là 10.", { evidence: "please arrive ten minutes early" }),
        fill("9", "Parking is free for the first ___ minutes", ["90", "ninety"], "“It's free for the first ninety minutes” (miễn phí 90 phút đầu). Ninety nhấn ở đầu và kết thúc gọn, còn nineteen nhấn ở cuối.\nNếu bạn viết 19, hãy nghe lại chỗ nhấn.", { evidence: "It's free for the first ninety minutes." }),
        fill("10", "After that, parking costs £___ an hour", ["1.20", "1.2"], "“After that, it's one pound twenty an hour”. One pound twenty là 1 bảng 20 xu, viết 1.20.\nĐừng viết 120: ký hiệu £ đã có sẵn, phần xu nằm sau dấu chấm.", { evidence: "After that, it's one pound twenty an hour." }),
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 2", items: ["Nghe lại cả cuộc gọi, vừa nghe vừa nhìn lời thoại, chú ý sixteenth và ninety.", "Đọc to số điện thoại của 5 người bạn theo kiểu Anh: oh, double.", "Đếm to các cặp 13–30, 14–40 tới 19–90, nhấn đúng chỗ."] }],
  ]),

  lesson(COURSE, "nghe-ten-rieng-danh-van", "Nghe tên riêng và đánh vần", "Sau buổi này bạn viết đúng họ, tên phố, email khi người nói đánh vần một lần.", [
    [{
      t: "quiz", title: "Bạn nghe thấy chữ nào?", qs: [
        mc("k1", "Chữ nào?", ["G", "J"], 1, "J đọc là /dʒeɪ/, vần với day. G đọc là /dʒiː/, vần với see.", say("The letter is J.", "a")),
        mc("k2", "Chữ nào?", ["A", "E", "I"], 1, "E đọc là /iː/. Người Việt hay viết nhầm thành I.", say("The letter is E.", "a")),
        mc("k3", "Chữ nào?", ["B", "V", "P"], 1, "V đọc là /viː/, răng trên chạm môi dưới.", say("The letter is V.", "a")),
        mc("k4", "Chữ nào?", ["A", "E", "I"], 2, "I đọc là /aɪ/, giống từ eye.", say("The letter is I.", "a")),
      ],
    }],
    [
      { t: "text", title: "Người nói sẽ đánh vần giúp bạn", body: ["Trong Part 1, tên người hoặc tên phố lạ **gần như luôn được đánh vần, thường chỉ một lần**. Tên quen như Mary hay London thì không, bạn phải tự viết đúng.", "Sai một chữ cái là mất điểm cả câu. Vì vậy hãy **viết ngay khi nghe**, đừng chờ hết rồi mới nhớ lại."] },
      {
        t: "rules", title: "Những chữ người Việt hay nhầm", items: [
          { name: "A, E, I", desc: "A /eɪ/ vần với day. E /iː/ vần với see. I /aɪ/ vần với my." },
          { name: "G và J", desc: "G /dʒiː/ vần với see. J /dʒeɪ/ vần với day." },
          { name: "H, R, W, Y", desc: "H /eɪtʃ/, R /ɑː/, W đọc là double u, Y /waɪ/." },
          { name: "M và N, B và P và V", desc: "Rất gần nhau. Người nói có khi thêm ví dụ: B for Bob, V for Victor." },
          { name: "Z", desc: "Người Anh và Úc đọc zed, người Mỹ đọc zee." },
          { name: "Hai chữ giống nhau", desc: "double T là TT. Đừng viết chữ double." },
        ],
      },
      { t: "rules", title: "Email và địa chỉ", items: [
        { name: "at, dot", desc: "at là @, dot là dấu chấm. all one word là **viết liền, không cách**." },
        { name: "Tên phố", desc: "Road, Street, Avenue, Lane. **Viết hoa chữ đầu** của tên riêng." },
        { name: "Postcode", desc: "Ở Anh, mã bưu điện **có cả chữ và số**, ví dụ BV7 3PE. Người nói đọc từng ký tự." },
      ] },
    ],
    [{
      t: "quiz", title: "Nghe và viết lại", intro: "Vừa nghe vừa gõ. Nghe tối đa 2 lần.", qs: [
        fill("p1", "Họ của người này là gì?", ["Hargreaves"], "H-A-R-G-R-E-A-V-E-S. Dễ nhầm A với E ở giữa.", say("My surname is Hargreaves. That's H, A, R, G, R, E, A, V, E, S.")),
        fill("p2", "Jane ___", ["Whitty"], "double T là TT, chữ cuối là Y.", say("It's Jane Whitty. W, H, I, double T, Y.", "uk-f2")),
        fill("p3", "Tên phố: ___ Lane", ["Eaves"], "E-A-V-E-S, có hai chữ E.", say("I live on Eaves Lane. That's E, A, V, E, S.", "au-m2")),
        fill("p4", "Tên khách sạn: The ___", ["Juniper"], "Bắt đầu bằng J, không phải G.", say("The hotel is called the Juniper. J, U, N, I, P, E, R.", "us-f1")),
        fill("p5", "Mã bưu điện là gì?", ["BV7 3PE"], "B rồi V, hai chữ đọc rất gần nhau.", say("The postcode is B, V, seven, three, P, E.")),
        fill("p6", "Địa chỉ email là gì?", ["g.miller@fastpost.com"], "g dot miller at fastpost dot com.", say("My email is g dot miller, at fastpost dot com.", "uk-f3")),
      ],
    }],
    [{
      t: "test", minutes: 10, clip: LIBRARY,
      intro: "Một người đăng ký thẻ thư viện, 10 câu. Đọc hết câu hỏi trước khi bấm nghe. Viết đúng từng chữ cái.",
      qs: [
        fill("1", "Name: Daniel ___", ["Pearse"], "Nhân viên đoán P-I-E-R-C-E, Daniel đáp “No, it's P, E, A, R, S, E”. Lấy cách viết sau chữ No: Pearse.\nBẫy: Pierce đọc gần giống nhưng là lời đoán sai.", { evidence: "No, it's P, E, A, R, S, E." }),
        fill("2", "Address: 42 ___ Road", ["Jarvis"], "Daniel nói “Forty-two Jarvis Road” rồi đánh vần J, A, R, V, I, S.\nHay nhầm J với G: J đọc là “jay”, G đọc là “jee”.", { evidence: "That's J, A, R, V, I, S." }),
        fill("3", "Area: ___", ["Kenby"], "Daniel nói khu Kenby và đánh vần K, E, N, B, Y.\nTên riêng phải đúng từng chữ. Chữ cuối là Y, không phải I hay E.", { evidence: "It's in Kenby. That's K, E, N, B, Y." }),
        fill("4", "Postcode: ___", ["KN5 8EG"], "Daniel đọc “K, N, five, eight, E, G”. Ghép lại: KN5 8EG.\nE và G cùng vần “ee”, nên nghe kỹ âm đầu: G có thêm âm “j”.", { evidence: "K, N, five, eight, E, G." }),
        fill("5", "Email: ___@quickmail.com", ["dpearse"], "Daniel nói “d pearse, all one word, at quickmail dot com”. All one word là viết liền, nên thành dpearse.\nHọ Pearse đã được đánh vần ở câu 1, đừng viết Pierce.", { evidence: "It's d pearse, all one word, at quickmail dot com." }),
        fill("6", "Student at ___ College", ["Wexley"], "Daniel nói Wexley College và đánh vần W, E, X, L, E, Y.\nW đọc là “double u”. Nếu bạn viết UU, đó là do chưa quen tên chữ cái này.", { evidence: "That's W, E, X, L, E, Y." }),
        fill("7", "Proof of name: ___", ["student card"], "Nhân viên gợi ý passport (hộ chiếu), nhưng Daniel nói “I haven't got my passport here, but I have my student card”. Thứ có thật nằm sau but: student card.\nBẫy: passport được nói tới hai lần nhưng anh ấy không mang theo.", { evidence: "I haven't got my passport here, but I have my student card." }),
        fill("8", "Other contact: sister, ___", ["Imogen"], "Daniel nói về chị/em gái: “Her name's Imogen” và đánh vần I, M, O, G, E, N.\nChữ đầu là I (đọc “ai”), người Việt hay nhầm với E (đọc “i”).", { evidence: "Her name's Imogen. I, M, O, G, E, N." }),
        fill("9", "Heard about the library from Mrs ___", ["Gibbons"], "Daniel biết thư viện “From my teacher, Mrs Gibbons”: G, I, double B, O, N, S. Double B là hai chữ B.\nLỗi hay gặp: viết một chữ B hoặc quên S ở cuối.", { evidence: "G, I, double B, O, N, S." }),
        fill("10", "Photography group: talk to Mr ___", ["Veitch"], "Nhân viên nói gặp “Mr Veitch”: V, E, I, T, C, H.\nĐể ý thứ tự E rồi mới tới I: E đọc “i”, I đọc “ai”.", { evidence: "That's V, E, I, T, C, H." }),
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 3", items: ["Đánh vần to họ tên và email của bạn, ghi âm lại rồi nghe xem có viết lại được không.", "Nhờ một người bạn đọc 5 họ tiếng Anh cho bạn chép, hoặc tự đọc rồi chép sau 10 phút.", "Học thuộc 3 nhóm: A–E–I, G–J, B–P–V."] }],
  ]),

  lesson(COURSE, "part-1-dien-form", "Part 1: điền form đặt chỗ", "Sau buổi này bạn đoán được loại đáp án trước khi nghe, và không mắc bẫy khi người nói đổi ý.", [
    [{
      t: "quiz", title: "Chỗ trống này cần gì?", intro: "Chưa cần nghe. Chỉ nhìn form và đoán.", qs: [
        mc("k1", "Arrival date: ______", ["một ngày trong tháng", "tên người", "giá tiền"], 0, "date là ngày. Bạn chờ nghe số thứ tự và tên tháng."),
        mc("k2", "Special diet: ______", ["số điện thoại", "kiểu ăn uống", "giờ ăn tối"], 1, "diet là chế độ ăn. Có thể nghe vegetarian, no nuts."),
        mc("k3", "Collect key from the ______", ["một nơi hoặc một người", "một động từ", "một con số"], 0, "Sau the là danh từ: office, café, manager."),
      ],
    }],
    [
      { t: "text", title: "30 giây trước khi nghe quan trọng nhất", body: ["Bài thi cho bạn thời gian đọc câu hỏi. Đừng chỉ đọc lướt. Với mỗi chỗ trống, hãy tự hỏi: **số, tên, ngày, hay đồ vật?** Khi biết mình chờ gì, tai bạn sẽ tự bắt được."] },
      {
        t: "rules", title: "Bốn bẫy hay gặp ở Part 1", items: [
          { name: "Người nói đổi ý", desc: "Nghe Actually, Oh hold on, Sorry I mean, Make that… thì **đáp án là thứ đứng sau**." },
          { name: "Có hai lựa chọn", desc: "Người nói nhắc cả hai, rồi mới chọn một. **Chờ câu chốt**." },
          { name: "Quá số từ", desc: "NO MORE THAN ONE WORD mà bạn viết a dishwasher là sai. **Chỉ viết dishwasher**." },
          { name: "Thiếu s số nhiều", desc: "Nghe towels mà viết towel là mất điểm." },
        ],
      },
      {
        t: "demo", title: "Bàn cho mấy người?",
        sentences: [
          { text: "Can I book a table for six, please?", keep: false },
          { text: "Oh, wait, my brother isn't coming.", keep: false },
          { text: "Make that five.", keep: true },
        ],
        note: "Nếu bạn viết 6 rồi thôi nghe thì mất điểm. Viết nhẹ số 6, tiếp tục nghe, rồi sửa thành 5.",
      },
    ],
    [
      {
        t: "quiz", title: "Nghe câu có đổi ý", intro: "Mỗi câu điền 1 từ hoặc 1 số.", qs: [
          fill("p1", "Room type: ___", ["twin", "twin room"], "Actually, no báo đổi ý. double bị bỏ.", say("I'd like a double room. Actually, no, a twin room, please.")),
          fill("p2", "Arrival day: ___", ["Saturday"], "Sorry, I mean: ngày đúng đứng sau. Viết hoa chữ S.", say("We're arriving on Friday. Sorry, I mean Saturday.", "a")),
          fill("p3", "Number of nights: ___", ["3", "three"], "not four là số cũ trong email.", say("The booking is for three nights, not four as I said in my email.", "us-m2")),
          fill("p4", "Meal included: ___", ["breakfast"], "dinner đi cùng don't need.", say("We'd like breakfast, but we don't need dinner.", "uk-f2")),
          fill("p5", "Child's diet: ___", ["vegetarian"], "vegetarian là ăn chay.", say("My daughter is vegetarian, so no meat for her, please.")),
        ],
      },
      {
        t: "quiz", title: "Viết thế nào cho đúng số từ?", intro: "Đề ghi: Write ONE WORD AND/OR A NUMBER.", qs: [
          mc("w1", "Bạn nghe: There's a small swimming pool. Form ghi: There is a swimming ______.", ["swimming pool", "a pool", "pool"], 2, "swimming và a đã in sẵn. Chỉ cần thêm pool."),
          mc("w2", "Bạn nghe: You can hire two bikes. Form ghi: Free for guests: two ______.", ["bike", "bikes", "the bikes"], 1, "Sau two phải có s."),
        ],
      },
    ],
    [{
      t: "test", minutes: 10, clip: COTTAGE,
      intro: "Một khách gọi đặt nhà nghỉ, 10 câu. Mỗi chỗ trống điền 1 từ hoặc 1 con số. Đọc form 1 phút, đoán loại đáp án, rồi bấm nghe.",
      qs: [
        fill("1", "Arrival date: ___ July", ["9", "9th", "ninth"], "Tom nói “From the eighth. Oh, hold on … so from the ninth, please”. Hold on báo anh đổi ý, nên lấy ngày nói sau: 9.\nBẫy: ngày 8 là lời nói đầu tiên, đã bị bỏ.", { evidence: "Oh, hold on. My wife starts her holiday a day later, so from the ninth, please." }),
        fill("2", "Name of cottage: ___ Cottage", ["Bridge"], "Rose Cottage chỉ có hai phòng ngủ, Tom cần ba nên nói “Bridge Cottage sounds better”. Đáp án là Bridge.\nBẫy: Rose được khen gần biển hơn, nhưng Tom không chọn.", { evidence: "We need three, so Bridge Cottage sounds better." }),
        fill("3", "Number of bedrooms: ___", ["3", "three"], "Tom nói “We need three” (chúng tôi cần ba phòng) nên chọn Bridge Cottage.\nBẫy: two là số phòng của Rose Cottage.", { evidence: "We need three" }),
        fill("4", "View from the kitchen: the ___", ["river"], "Sarah tả Bridge Cottage: “you can see the river from the kitchen window”. You can see đổi thành view. Đáp án là river.\nBẫy: beach (bãi biển) là của Rose Cottage.", { evidence: "you can see the river from the kitchen window" }),
        fill("5", "Machine in the kitchen: ___", ["dishwasher"], "Tom hỏi washing machine (máy giặt), Sarah đáp “I'm afraid not, but there is a dishwasher”. I'm afraid not là không có, còn sau but mới là thứ có thật.\nBẫy: washing machine nghe trước nhưng bị phủ định.", { evidence: "I'm afraid not, but there is a dishwasher." }),
        fill("6", "Extra cost for the dog: £___", ["20", "twenty"], "Sarah nói chó được vào, “It's an extra twenty pounds for the week”. Extra (thêm) khớp với extra cost trong đề: 20.", { evidence: "It's an extra twenty pounds for the week." }),
        fill("7", "Guests must bring their own ___", ["towels"], "Sarah nói ga giường đã có sẵn, “but please bring your own towels” (nhưng hãy tự mang khăn).\nBẫy: sheets (ga giường) không cần mang. Nhớ chữ s ở towels.", { evidence: "The sheets are already on the beds, but please bring your own towels." }),
        fill("8", "Total price: £___", ["660"], "Sarah nói nhà giá 640 bảng, “so with the dog that's six hundred and sixty”. Đề hỏi tổng nên lấy 660.\nBẫy: 640 chưa cộng 20 bảng tiền chó.", { evidence: "so with the dog that's six hundred and sixty" }),
        fill("9", "Customer: Tom ___", ["Brannigan"], "Tom đánh vần “B, R, A, double N, I, G, A, N”: Brannigan.\nHai chữ N ở giữa, một chữ N ở cuối.", { evidence: "It's B, R, A, double N, I, G, A, N." }),
        fill("10", "Collect the key from the ___", ["café", "cafe"], "Sarah nói lấy chìa khóa “from the café next to the church”. Nơi lấy là quán cà phê, nhà thờ chỉ là mốc để tìm quán.\nBẫy: church đứng sau next to nên không phải nơi lấy chìa khóa.", { evidence: "you can collect the key from the café next to the church" }),
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Làm thêm trước buổi 4", items: ["Nghe lại cuộc gọi, mỗi lần nghe thấy but hoặc hold on thì giơ tay.", "Tự viết một form đặt bàn ăn có 6 chỗ trống, ghi bên cạnh loại đáp án của từng chỗ.", "Xem lại câu sai: do không nghe ra, do bẫy, hay do viết thiếu s?"] }],
  ]),

  lesson(COURSE, "tu-khoa-va-tu-dong-nghia", "Từ khóa và từ đồng nghĩa", "Sau buổi này bạn nhận ra đáp án dù người nói dùng từ khác hẳn với câu hỏi.", [
    [{
      t: "quiz", title: "Câu nào cùng nghĩa?", intro: "Đề viết một kiểu, người nói diễn đạt kiểu khác.", qs: [
        mc("k1", "Đề ghi: The museum is free.", ["You can buy tickets online.", "You don't have to pay to go in.", "The museum is closed today."], 1, "free là không phải trả tiền."),
        mc("k2", "Đề ghi: The hotel is near the station.", ["The hotel is two minutes from the station.", "You can see the station on the map.", "The hotel used to be a station."], 0, "two minutes from là gần. Hai câu kia có chữ station nhưng nói chuyện khác."),
        mc("k3", "Đề ghi: The weather was bad.", ["It rained all day.", "We checked the weather.", "The food was bad."], 0, "Mưa cả ngày là thời tiết xấu, dù không có chữ weather."),
      ],
    }],
    [
      { t: "text", title: "Nghe đúng chữ chưa chắc đã đúng đáp án", body: ["Người ra đề hiếm khi để người nói đọc y nguyên câu hỏi. Nếu bạn **nghe được một từ giống hệt trong đáp án**, hãy cẩn thận: đó **thường là bẫy**.", "Việc của bạn là **nghe ý, không nghe chữ**."] },
      {
        t: "rules", title: "Bốn cách đề đổi chữ", items: [
          { name: "Từ cùng nghĩa", desc: "children thành kids, begin thành start, ill thành not well." },
          { name: "Nói ngược rồi phủ định", desc: "closed thành not open, cheap thành doesn't cost much." },
          { name: "Nói chung thay cho cụ thể", desc: "bus and train thành public transport, soup and sandwiches thành food." },
          { name: "Đổi cách nói cả câu", desc: "You must book thành Please put your name on the list." },
        ],
      },
      {
        t: "rules", title: "Gạch từ khóa thế nào", items: [
          { name: "Từ ít bị thay", desc: "**Tên riêng, con số, danh từ cụ thể** như goats, river. Dùng chúng để biết người nói đã tới câu nào." },
          { name: "Từ dễ bị thay", desc: "Động từ, tính từ. Gạch rồi **nghĩ sẵn một cách nói khác** trước khi nghe." },
        ],
      },
    ],
    [{
      t: "quiz", title: "Nghe rồi chọn câu cùng nghĩa", qs: [
        mc("p1", "Young children…", ["can enter free", "must have a ticket", "can't come in"], 0, "don't need a ticket là vào miễn phí. Chữ ticket ở đáp án 2 là bẫy.", say("Kids under five don't need a ticket.")),
        mc("p2", "The gym is…", ["ten minutes from the airport", "close to the station", "inside the station"], 1, "a short walk from là gần.", say("The gym is just a short walk from the station.", "a")),
        mc("p3", "The concert…", ["was cancelled", "was in May", "was moved to a later date"], 2, "put off là hoãn lại, không phải hủy.", say("We had to put the concert off until June.", "us-m2")),
        mc("p4", "Visitors should…", ["take extra clothes", "arrive in the evening", "stay warm by walking"], 0, "something warm to wear là quần áo ấm.", say("Bring something warm to wear, because it gets cold in the evening.", "uk-f2")),
        mc("p5", "On Mondays, the café is…", ["busy", "closed", "open late"], 1, "isn't open là đóng cửa.", say("The café isn't open on Mondays.", "au-f1")),
      ],
    }],
    [{
      t: "test", minutes: 10, clip: FARM,
      intro: "Một người hướng dẫn nói về trang trại trong thành phố, giống Part 2 của bài thi. 8 câu chọn đáp án và 2 câu điền. Đọc câu hỏi 1 phút, gạch từ khóa, rồi bấm nghe.",
      qs: [
        mc("1", "Before 1983, people used this land for…", ["parking cars", "making things", "growing food"], 0, "Greg nói nhiều người tưởng nơi này từng là nhà máy, “but in fact this was a car park” (thật ra là bãi đỗ xe). Sau in fact là sự thật. Car park đổi thành parking cars.\nmaking things: ứng với factory, điều người ta nghĩ nhầm.\ngrowing food: chuyện trồng trọt là của trang trại ngày nay.", { evidence: "A lot of people think there was a factory here before, but in fact this was a car park." }),
        mc("2", "The idea for the farm came from…", ["the council", "local mothers and fathers", "a school"], 1, "Greg nói “A group of parents wanted somewhere for their kids to see animals”. Parents đổi thành mothers and fathers. Họ là người có ý tưởng.\nthe council: hội đồng chỉ đồng ý giúp (agreed to help).\na school: bài không nhắc trường học.", { evidence: "A group of parents wanted somewhere for their kids to see animals" }),
        mc("3", "Visitors…", ["buy a ticket at the gate", "can enter for free", "must give money"], 1, "Greg nói “You don't have to pay to come in”, tức là vào miễn phí.\nbuy a ticket at the gate: ở cổng có hộp quyên góp, không bán vé.\nmust give money: Greg nói “if you'd like to”, tức là tùy lòng.", { evidence: "You don't have to pay to come in." }),
        mc("4", "Which animals must visitors NOT feed?", ["goats", "sheep", "hens"], 1, "Greg nói về cừu: “Please don't feed them, because they've been ill” (đừng cho ăn vì chúng đang bệnh).\ngoats: ngược lại, “You can feed the goats”.\nhens: bài không nhắc tới gà.", { evidence: "Please don't feed them, because they've been ill." }),
        mc("5", "People who want to see the cheese-making should…", ["bring their own milk", "wait outside the room", "book a place"], 2, "Greg bảo phòng nhỏ nên “please put your name on the list now” (ghi tên vào danh sách ngay). Ghi tên trước là book a place.\nbring their own milk: không ai nói tới việc mang sữa.\nwait outside the room: phòng nhỏ nên phải ghi tên, không phải đứng đợi.", { evidence: "please put your name on the list now if you'd like to go" }),
        mc("6", "What does Greg say about the soup?", ["The vegetables come from the farm.", "It is sold in the shop.", "It is free for volunteers."], 0, "Greg nói “Everything in the soup is grown here on the farm”. Trồng tại trang trại tức là rau của trang trại.\nsold in the shop: súp bán ở quán café, cửa hàng bán thức ăn cho dê.\nfree for volunteers: không nhắc tới.", { evidence: "Everything in the soup is grown here on the farm." }),
        mc("7", "The path by the river is closed because of…", ["building work", "an accident", "bad weather"], 2, "Greg nói đường ven sông đóng “because the heavy rain has made it dangerous”. Heavy rain (mưa lớn) là bad weather.\nbuilding work: không có việc xây dựng nào.\nan accident: đường nguy hiểm, nhưng không ai nói đã có tai nạn.", { evidence: "because the heavy rain has made it dangerous" }),
        mc("8", "Volunteers must…", ["have worked with animals", "be available at weekends", "be over 18"], 1, "Greg nói “you do need to be free on Saturday mornings”. Saturday thuộc cuối tuần, free là available.\nhave worked with animals: “You don't need any experience”.\nbe over 18: bài không nói về tuổi.", { evidence: "you do need to be free on Saturday mornings" }),
        fill("9", "A bag of animal food costs ___ pence", ["50", "fifty"], "Greg nói bán túi thức ăn nhỏ “for fifty pence”. Fifty là 50, nhấn ở đầu.\nBẫy: fifteen (15) nhấn ở cuối và có âm n.", { evidence: "we sell small bags of food for fifty pence in the shop" }),
        fill("10", "The picnic tables are behind the ___", ["barn"], "Greg nói về bàn picnic: “You'll find them behind the barn”. Từ sau behind the là barn (nhà kho của trang trại).", { evidence: "You'll find them behind the barn." }),
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Trước khi sang module 2", items: ["Mở lời thoại bài vừa làm, gạch 5 chỗ người nói dùng từ khác với câu hỏi.", "Với mỗi từ sau, viết một cách nói khác: expensive, start, children, broken, early.", "Làm lại bài có chấm của cả 4 buổi. Đạt 8/10 trở lên là bạn sẵn sàng."] }],
  ]),
];
