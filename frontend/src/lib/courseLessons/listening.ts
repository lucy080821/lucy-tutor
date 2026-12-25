// IELTS Listening, module 1. Lời thoại ghép thành mp3 bằng scripts/courseAudio.mjs, sửa lời thì xóa file mp3 của bài đó rồi chạy lại.
import type { Voice } from "../speaking/voices";
import { fill, lesson, mc } from "./build";
import type { Clip, CourseLesson } from "./types";

const COURSE = "ielts-listening";
const say = (text: string, voice: Voice = "b") => ({ say: { text, voice } });
/** Mỗi dòng: [ai nói, lời] */
const talk = (id: string, voices: Record<string, Voice>, lines: [string, string][]): Clip => ({ id, turns: lines.map(([who, text]) => ({ who, text, voice: voices[who] })) });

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
      { t: "text", title: "Điểm dễ lấy nhất của bài Listening", body: ["Part 1 của bài thi luôn có số: giá tiền, ngày, giờ, số điện thoại. Người nói đọc rõ và khá chậm. Bạn chỉ mất điểm khi chưa quen cách người Anh đọc số."] },
      {
        t: "rules", title: "Cách người Anh đọc số", items: [
          { name: "Số điện thoại", desc: "Đọc từng số, nghỉ theo nhóm. Số 0 đọc là oh. Hai số giống nhau đọc là double: double seven là 77." },
          { name: "Giờ", desc: "quarter past four là 4.15, half past six là 6.30, quarter to nine là 8.45." },
          { name: "Ngày", desc: "the twenty-third of March. Viết 23 March hoặc March 23 đều được. Tên tháng viết hoa." },
          { name: "Năm", desc: "Đọc thành hai cặp: nineteen ninety-eight là 1998, twenty fifteen là 2015." },
          { name: "Giá tiền", desc: "four pounds fifty là £4.50. Đề đã in sẵn £ thì bạn chỉ viết số." },
          { name: "Số trăm", desc: "Người Anh thêm and: a hundred and seventeen là 117." },
        ],
      },
      { t: "text", title: "Phân biệt -teen và -ty", body: ["-teen: nhấn mạnh phần cuối, kéo dài, có âm n. -ty: nhấn phần đầu, phần cuối đọc rất gọn.", "Nếu vẫn chưa chắc, hãy viết cả hai số ra nháp. Người nói thường nhắc lại hoặc thêm một chi tiết giúp bạn chọn, ví dụ: No, the sixteenth. It's a Tuesday."] },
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
        fill("1", "Age of child now: ___", ["8", "eight"], "Bẫy: nine là tuổi tháng sau.", { evidence: "He'll be nine next month, so he's eight now." }),
        fill("2", "Course starts on: ___ April", ["16", "16th", "sixteenth"], "Người gọi nghe nhầm thành sixth, nhân viên sửa lại.", { evidence: "No, the sixteenth. It's a Tuesday." }),
        fill("3", "Lessons start at: ___", ["4.15", "4.15 pm", "quarter past four", "16.15"], "quarter past four là 4 giờ 15.", { evidence: "They start at quarter past four and finish at five o'clock." }),
        fill("4", "Number of lessons: ___", ["12", "twelve"], "used to be là trước đây. Bây giờ là twelve.", { evidence: "It used to be ten, but now there are twelve." }),
        fill("5", "Price of the course: £___", ["84", "eighty-four", "84.00"], "84 là cả khóa, 7 là giá một buổi.", { evidence: "It's eighty-four pounds. That's seven pounds a lesson." }),
        fill("6", "Phone number: ___", ["01633 582947"], "oh một lần, double three là 33.", { evidence: "Yes, it's oh one six double three, five eight two, nine four seven." }),
        fill("7", "Date of birth: 30 May ___", ["2015"], "twenty fifteen là 2015.", { evidence: "The thirtieth of May, twenty fifteen." }),
        fill("8", "On the first day, arrive ___ minutes early", ["10", "ten"], "arrive ten minutes early.", { evidence: "please arrive ten minutes early" }),
        fill("9", "Parking is free for the first ___ minutes", ["90", "ninety"], "ninety nhấn ở đầu, kết thúc gọn, không phải nineteen.", { evidence: "It's free for the first ninety minutes." }),
        fill("10", "After that, parking costs £___ an hour", ["1.20", "1.2"], "one pound twenty là 1 bảng 20 xu.", { evidence: "After that, it's one pound twenty an hour." }),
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
      { t: "text", title: "Người nói sẽ đánh vần giúp bạn", body: ["Trong Part 1, tên người hoặc tên phố lạ gần như luôn được đánh vần, thường chỉ một lần. Tên quen như Mary hay London thì không, bạn phải tự viết đúng.", "Sai một chữ cái là mất điểm cả câu. Vì vậy hãy viết ngay khi nghe, đừng chờ hết rồi mới nhớ lại."] },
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
        { name: "at, dot", desc: "at là @, dot là dấu chấm. all one word là viết liền, không cách." },
        { name: "Tên phố", desc: "Road, Street, Avenue, Lane. Viết hoa chữ đầu của tên riêng." },
        { name: "Postcode", desc: "Ở Anh, mã bưu điện có cả chữ và số, ví dụ BV7 3PE. Người nói đọc từng ký tự." },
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
        fill("1", "Name: Daniel ___", ["Pearse"], "Nhân viên đoán sai trước, người gọi sửa lại. Chờ câu trả lời No.", { evidence: "No, it's P, E, A, R, S, E." }),
        fill("2", "Address: 42 ___ Road", ["Jarvis"], "J-A-R-V-I-S.", { evidence: "That's J, A, R, V, I, S." }),
        fill("3", "Area: ___", ["Kenby"], "K-E-N-B-Y.", { evidence: "It's in Kenby. That's K, E, N, B, Y." }),
        fill("4", "Postcode: ___", ["KN5 8EG"], "K-N-5-8-E-G. E và G cùng vần, nghe kỹ âm đầu.", { evidence: "K, N, five, eight, E, G." }),
        fill("5", "Email: ___@quickmail.com", ["dpearse"], "all one word là viết liền. Họ đã được đánh vần ở câu 1.", { evidence: "It's d pearse, all one word, at quickmail dot com." }),
        fill("6", "Student at ___ College", ["Wexley"], "W đọc là double u: đừng viết UU.", { evidence: "That's W, E, X, L, E, Y." }),
        fill("7", "Proof of name: ___", ["student card"], "Passport chỉ là gợi ý của nhân viên, anh ấy không mang theo.", { evidence: "I haven't got my passport here, but I have my student card." }),
        fill("8", "Other contact: sister, ___", ["Imogen"], "I-M-O-G-E-N. Chữ đầu là I, không phải E.", { evidence: "Her name's Imogen. I, M, O, G, E, N." }),
        fill("9", "Heard about the library from Mrs ___", ["Gibbons"], "double B là BB.", { evidence: "G, I, double B, O, N, S." }),
        fill("10", "Photography group: talk to Mr ___", ["Veitch"], "V-E-I-T-C-H.", { evidence: "That's V, E, I, T, C, H." }),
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
      { t: "text", title: "30 giây trước khi nghe quan trọng nhất", body: ["Bài thi cho bạn thời gian đọc câu hỏi. Đừng chỉ đọc lướt. Với mỗi chỗ trống, hãy tự hỏi: số, tên, ngày, hay đồ vật? Khi biết mình chờ gì, tai bạn sẽ tự bắt được."] },
      {
        t: "rules", title: "Bốn bẫy hay gặp ở Part 1", items: [
          { name: "Người nói đổi ý", desc: "Nghe Actually, Oh hold on, Sorry I mean, Make that… thì đáp án là thứ đứng sau." },
          { name: "Có hai lựa chọn", desc: "Người nói nhắc cả hai, rồi mới chọn một. Chờ câu chốt." },
          { name: "Quá số từ", desc: "NO MORE THAN ONE WORD mà bạn viết a dishwasher là sai. Chỉ viết dishwasher." },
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
        fill("1", "Arrival date: ___ July", ["9", "9th", "ninth"], "Oh, hold on: đổi từ ngày 8 sang ngày 9.", { evidence: "Oh, hold on. My wife starts her holiday a day later, so from the ninth, please." }),
        fill("2", "Name of cottage: ___ Cottage", ["Bridge"], "Có hai nhà được nhắc. Rose chỉ có 2 phòng ngủ nên khách chọn Bridge.", { evidence: "We need three, so Bridge Cottage sounds better." }),
        fill("3", "Number of bedrooms: ___", ["3", "three"], "two là của Rose Cottage.", { evidence: "We need three" }),
        fill("4", "View from the kitchen: the ___", ["river"], "you can see đổi thành view. beach là của Rose Cottage.", { evidence: "you can see the river from the kitchen window" }),
        fill("5", "Machine in the kitchen: ___", ["dishwasher"], "Không có washing machine. Sau but mới là thứ có thật.", { evidence: "I'm afraid not, but there is a dishwasher." }),
        fill("6", "Extra cost for the dog: £___", ["20", "twenty"], "an extra twenty pounds.", { evidence: "It's an extra twenty pounds for the week." }),
        fill("7", "Guests must bring their own ___", ["towels"], "sheets đã có sẵn. Nhớ chữ s.", { evidence: "The sheets are already on the beds, but please bring your own towels." }),
        fill("8", "Total price: £___", ["660"], "640 là tiền nhà, cộng 20 tiền chó.", { evidence: "so with the dog that's six hundred and sixty" }),
        fill("9", "Customer: Tom ___", ["Brannigan"], "double N rồi tới I, cuối từ chỉ có một N.", { evidence: "It's B, R, A, double N, I, G, A, N." }),
        fill("10", "Collect the key from the ___", ["café", "cafe"], "church chỉ là mốc để tìm quán: next to the church. Viết cafe không dấu cũng được.", { evidence: "you can collect the key from the café next to the church" }),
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
      { t: "text", title: "Nghe đúng chữ chưa chắc đã đúng đáp án", body: ["Người ra đề hiếm khi để người nói đọc y nguyên câu hỏi. Nếu bạn nghe được một từ giống hệt trong đáp án, hãy cẩn thận: đó thường là bẫy.", "Việc của bạn là nghe ý, không nghe chữ."] },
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
          { name: "Từ ít bị thay", desc: "Tên riêng, con số, danh từ cụ thể như goats, river. Dùng chúng để biết người nói đã tới câu nào." },
          { name: "Từ dễ bị thay", desc: "Động từ, tính từ. Gạch rồi nghĩ sẵn một cách nói khác trước khi nghe." },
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
        mc("1", "Before 1983, people used this land for…", ["parking cars", "making things", "growing food"], 0, "a car park. factory là điều nhiều người nghĩ nhầm, in fact mới là sự thật.", { evidence: "A lot of people think there was a factory here before, but in fact this was a car park." }),
        mc("2", "The idea for the farm came from…", ["the council", "local mothers and fathers", "a school"], 1, "parents đổi thành mothers and fathers. The council chỉ giúp.", { evidence: "A group of parents wanted somewhere for their kids to see animals" }),
        mc("3", "Visitors…", ["buy a ticket at the gate", "can enter for free", "must give money"], 1, "don't have to pay là miễn phí. Cái hộp ở cổng là tùy lòng: if you'd like.", { evidence: "You don't have to pay to come in." }),
        mc("4", "Which animals must visitors NOT feed?", ["goats", "sheep", "hens"], 1, "Cả sheep và goats đều được nhắc. Please don't feed them đi với sheep.", { evidence: "Please don't feed them, because they've been ill." }),
        mc("5", "People who want to see the cheese-making should…", ["bring their own milk", "wait outside the room", "book a place"], 2, "put your name on the list đổi thành book a place.", { evidence: "please put your name on the list now if you'd like to go" }),
        mc("6", "What does Greg say about the soup?", ["The vegetables come from the farm.", "It is sold in the shop.", "It is free for volunteers."], 0, "grown here on the farm: rau trồng tại chỗ.", { evidence: "Everything in the soup is grown here on the farm." }),
        mc("7", "The path by the river is closed because of…", ["building work", "an accident", "bad weather"], 2, "heavy rain là thời tiết xấu.", { evidence: "because the heavy rain has made it dangerous" }),
        mc("8", "Volunteers must…", ["have worked with animals", "be available at weekends", "be over 18"], 1, "free on Saturday mornings đổi thành available at weekends. Kinh nghiệm thì không cần.", { evidence: "you do need to be free on Saturday mornings" }),
        fill("9", "A bag of animal food costs ___ pence", ["50", "fifty"], "fifty nhấn ở đầu, không phải fifteen.", { evidence: "we sell small bags of food for fifty pence in the shop" }),
        fill("10", "The picnic tables are behind the ___", ["barn"], "barn là nhà kho của trang trại.", { evidence: "You'll find them behind the barn." }),
      ],
    }],
    [{ t: "review" }],
    [{ t: "todo", title: "Trước khi sang module 2", items: ["Mở lời thoại bài vừa làm, gạch 5 chỗ người nói dùng từ khác với câu hỏi.", "Với mỗi từ sau, viết một cách nói khác: expensive, start, children, broken, early.", "Làm lại bài có chấm của cả 4 buổi. Đạt 8/10 trở lên là bạn sẵn sàng."] }],
  ]),
];
