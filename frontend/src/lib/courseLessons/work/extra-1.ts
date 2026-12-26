// Phần thực hành thêm của module Phát âm và Ngữ pháp (buổi 90 phút): hội thoại, dịch, nói với AI, kiểm tra. Cách ghép: base() ở build.ts.
// Lời dặn cho AI (vai, mục tiêu, chuyện bất ngờ) nằm ở backend/src/data/speakingScenes.json, cùng slug.
import { fill } from "../build";
import { ask, hear, type Extra } from "./build";

const gap = (q: string, accept: string[], why: string) => fill("", q, accept, why);

export const EXTRA_1: Record<string, Extra> = {
  "am-cuoi": {
    title: "Đặt bàn ghế cho văn phòng", cast: { Linh: "a", Tom: "uk-m2" },
    talk: `
Tom | Hi Linh. Did you get the price list? | Chào Linh. Bạn nhận được bảng giá chưa?
Linh | Yes, but the last page is blank. | Rồi, nhưng trang cuối bị trống.
Tom | That's odd. Which file did you open? | Lạ nhỉ. Bạn mở tập tin nào?
Linh | The one you sent last night, at eight. | Cái bạn gửi tối qua, lúc tám giờ.
Tom | Ah, that's the old draft. I'll send it again. | À, đó là bản nháp cũ. Tôi sẽ gửi lại.
Linh | Thanks. Is the green desk still on offer? | Cảm ơn. Cái bàn xanh còn khuyến mãi không?
Tom | It is. Eighty pounds if you order this week. | Còn. Tám mươi bảng nếu bạn đặt trong tuần này.
Linh | Good. We need five desks and a big white board. | Tốt. Chúng tôi cần năm cái bàn và một bảng trắng lớn.
Tom | What size board would you like? | Bạn muốn bảng cỡ nào?
Linh | Two metres wide, please. Can you deliver it? | Rộng hai mét. Bạn giao tận nơi được không?
Tom | Of course. We can bring it on the twenty-first. | Tất nhiên. Chúng tôi giao được vào ngày hai mươi mốt.
Linh | Great. I'll ask my boss and call you back. | Tuyệt. Tôi sẽ hỏi sếp rồi gọi lại bạn.`,
    qs: [
      ask("What's wrong with the price list?", ["The prices are old.", "The last page is empty.", "It's in the wrong language."], 1, "Linh nói the last page is blank: trang cuối trống."),
      ask("Why did it happen?", ["Tom sent an old draft.", "Linh deleted a page.", "The printer broke."], 0, "Tom nói that's the old draft."),
      ask("How much is one desk?", ["18 pounds", "88 pounds", "80 pounds"], 2, "Eighty nhấn âm đầu: tám mươi. Eighteen nhấn âm sau."),
      ask("What does Linh need?", ["Five desks and a board", "Nine desks and a board", "Five chairs and a desk"], 0, "Five desks and a big white board. Nghe âm /v/ ở cuối five."),
      ask("What will Linh do next?", ["Pay by card", "Talk to her boss", "Visit the shop"], 1, "I'll ask my boss and call you back."),
    ],
    dich: `
Bạn nhận được tập tin của tôi chưa? | Did you get my file?
Trang cuối bị trống. | The last page is blank.
Tôi gửi nó tối qua. | I sent it last night.
Chúng tôi cần năm cái bàn. | We need five desks. | desks: đọc đủ /s/, /k/, /s/.
Giá đó đã gồm giao hàng chưa? | Does that price include delivery?
Bạn muốn cỡ nào? | What size would you like?
Tôi sẽ hỏi sếp. | I'll ask my boss.
Tôi sẽ gọi lại cho bạn tuần sau. | I'll call you back next week.
Cái bàn cũ quá to. | The old desk is too big.
Bạn mang nó tới vào thứ Hai được không? | Can you bring it on Monday?`,
    chat: { voice: "uk-m2", role: "Tom, người bán đồ văn phòng", opener: "Hello, Office World, Tom speaking. What can I get for you today?", openerVi: "Xin chào, Office World nghe đây, tôi là Tom. Hôm nay bạn cần mua gì?", goals: ["Nói bạn cần món gì, bao nhiêu cái", "Hỏi giá hoặc kích thước", "Chốt ngày giao hàng"] },
    test: [
      hear("right", ["right", "ride"], 0, "Nguyên âm ngắn, chặn lại bằng /t/."), hear("bag", ["back", "bag"], 1, "Nguyên âm dài hơn, có rung ở cuối."), hear("cart", ["card", "cart"], 1, "Kết thúc bằng /t/: xe đẩy."),
      hear("prize", ["prize", "price"], 0, "Kết thúc bằng /z/ có rung."), hear("light", ["lie", "light"], 1, "Có /t/ chặn ở cuối."), hear("we", ["week", "we"], 1, "Không có /k/ ở cuối."),
      ask("Từ nào kết thúc bằng âm /z/?", ["office", "because", "place"], 1, "because /bɪˈkɒz/. Hai từ kia kết thúc bằng /s/."),
      ask("Nguyên âm trong từ nào kéo dài hơn?", ["seat", "seed"], 1, "Trước /d/ nguyên âm dài hơn trước /t/."),
      ask("Từ nào có chữ cuối bị câm?", ["climb", "help", "desk"], 0, "Chữ b trong climb không đọc."),
      ask("Từ next có mấy phụ âm ở cuối cần đọc?", ["Một", "Hai", "Ba"], 2, "/nekst/: /k/, /s/, /t/."),
    ],
  },
  "duoi-s-va-ed": {
    title: "Kiểm lại việc của tuần trước", cast: { Ha: "us-f2", Ben: "uk-m3" },
    talk: `
Ben | Morning, Ha. How did last week go? | Chào Hà. Tuần trước thế nào?
Ha | Really well. We finished three projects. | Rất tốt. Chúng tôi làm xong ba dự án.
Ben | Wow! And the two new clients? | Ồ! Còn hai khách mới?
Ha | They signed, but they asked for some changes. | Họ ký rồi, nhưng họ yêu cầu vài thay đổi.
Ben | What kind of changes? | Thay đổi kiểu gì?
Ha | They wanted lower prices and longer breaks. | Họ muốn giá thấp hơn và giờ nghỉ dài hơn.
Ben | Hmm. What did you say? | Hừm. Bạn trả lời sao?
Ha | I agreed to the breaks, but not the prices. | Tôi đồng ý giờ nghỉ, nhưng không đồng ý giá.
Ben | Good. Were they happy with that? | Tốt. Họ có hài lòng không?
Ha | I think so. They thanked us and booked four classes. | Tôi nghĩ có. Họ cảm ơn và đặt bốn lớp.
Ben | Excellent. Who teaches them? | Tuyệt. Ai dạy?
Ha | Mai does. She starts on Tuesday. | Mai dạy. Cô ấy bắt đầu hôm thứ Ba.`,
    qs: [
      ask("How many projects did they finish?", ["Two", "Three", "Four"], 1, "We finished three projects."),
      ask("What did the clients want?", ["Lower prices and longer breaks", "More teachers", "A new contract"], 0, "They wanted lower prices and longer breaks."),
      ask("What did Ha agree to?", ["The prices", "Both changes", "The breaks only"], 2, "I agreed to the breaks, but not the prices."),
      ask("What did the clients book?", ["One class", "Four classes", "Four rooms"], 1, "Booked four classes: nghe /ɪz/ ở cuối classes."),
      ask("Đuôi -ed trong wanted khác finished ở chỗ nào?", ["wanted thêm một âm tiết", "finished thêm một âm tiết", "Không khác"], 0, "Sau /t/ thì đọc /ɪd/, sau /ʃ/ chỉ đọc /t/."),
    ],
    dich: `
Chúng tôi làm xong hai báo cáo. | We finished two reports.
Khách hỏi về giá. | The clients asked about the prices.
Cô ấy làm muộn hôm thứ Sáu. | She worked late on Friday.
Họ muốn vài thay đổi. | They wanted some changes. | wanted và changes đều thêm một âm tiết.
Tôi đã gọi cho ba khách hàng. | I called three customers.
Anh ấy trả lời mọi email. | He answers all his emails.
Chúng tôi đồng ý và đặt hai phòng. | We agreed and booked two rooms.
Cô ấy dạy bốn lớp. | She teaches four classes.
Họ cần thêm hộp. | They needed more boxes.
Tôi đã kiểm tra các tập tin. | I checked the files.`,
    chat: { voice: "uk-m3", role: "Ben, trưởng nhóm của bạn", opener: "Hi! I was away last week. So, tell me, what did you do?", openerVi: "Chào! Tuần trước tôi đi vắng. Kể tôi nghe, bạn đã làm gì?", goals: ["Kể ít nhất hai việc đã làm xong", "Nói khách yêu cầu hoặc cần gì", "Nói việc sẽ làm tuần này"] },
    test: [
      ask("Đuôi -ed trong stopped đọc là gì?", ["/t/", "/d/", "/ɪd/"], 0, "Sau /p/: /t/."), ask("Đuôi -ed trong decided đọc là gì?", ["/t/", "/d/", "/ɪd/"], 2, "Sau /d/: thêm một âm tiết."), ask("Đuôi -ed trong planned đọc là gì?", ["/t/", "/d/", "/ɪd/"], 1, "Sau /n/: /d/."),
      ask("Đuôi -s trong desks đọc là gì?", ["/s/", "/z/", "/ɪz/"], 0, "Sau /k/: /s/."), ask("Đuôi -s trong boxes đọc là gì?", ["/s/", "/z/", "/ɪz/"], 2, "Sau /s/: thêm một âm tiết."), ask("Đuôi -s trong phones đọc là gì?", ["/s/", "/z/", "/ɪz/"], 1, "Sau /n/: /z/."),
      hear("We worked late.", ["We work late.", "We worked late."], 1, "Có /t/ sau work.", "a", "Bạn nghe thấy câu nào?"), hear("I need the files.", ["I need the files.", "I need the file."], 0, "Có /z/ ở cuối.", "a", "Bạn nghe thấy câu nào?"),
      ask("Từ nào có hai âm tiết?", ["helped", "called", "needed"], 2, "need-ed. Hai từ kia chỉ có một âm tiết."), ask("Từ nào có đuôi -s đọc khác hai từ còn lại?", ["shops", "days", "clocks"], 1, "days đọc /z/, hai từ kia đọc /s/."),
    ],
  },
  "nguyen-am-de-nham": {
    title: "Tìm chỗ ngồi ở hội nghị", cast: { Minh: "us-m1", Kate: "a" },
    talk: `
Minh | Excuse me, is this seat free? | Xin lỗi, ghế này còn trống không?
Kate | Yes, please sit down. It's a big team today! | Còn, mời ngồi. Hôm nay đông người thật!
Minh | It is. Have you been here since ten? | Đúng vậy. Bạn ở đây từ mười giờ à?
Kate | No, I missed the first bit. My bag was missing. | Không, tôi lỡ phần đầu. Túi của tôi bị thất lạc.
Minh | Oh, that's bad. Did you get it back? | Ôi, tệ quá. Bạn lấy lại được chưa?
Kate | Yes, a man at the desk had it. So, where do you live? | Rồi, một anh ở quầy giữ nó. Bạn sống ở đâu?
Minh | In Hanoi, but I'm leaving on Wednesday. | Ở Hà Nội, nhưng thứ Tư tôi đi rồi.
Kate | Really? Where to? | Thật à? Đi đâu?
Minh | Leeds. My company has a branch in the city. | Leeds. Công ty tôi có chi nhánh trong thành phố đó.
Kate | Lucky you! Is it cheap to eat there? | May thế! Ăn uống ở đó có rẻ không?
Minh | Not really, but the fish and chips are great. | Không hẳn, nhưng cá và khoai tây chiên rất ngon.
Kate | Ha! Send me a picture of the menu. | Ha! Gửi tôi ảnh thực đơn nhé.`,
    qs: [
      ask("Why was Kate late?", ["Her bag was missing.", "Her train was late.", "She lost her ticket."], 0, "My bag was missing."),
      ask("Who had her bag?", ["Two men at the door", "A man at the desk", "Minh"], 1, "A man at the desk: man, một người."),
      ask("What is Minh doing on Wednesday?", ["Living in Hanoi", "Meeting Kate", "Leaving Hanoi"], 2, "I'm leaving: âm dài /iː/, nghĩa là rời đi."),
      ask("What does Minh say about food in Leeds?", ["It isn't very cheap.", "It's bad.", "It's free."], 0, "Not really: không hẳn là rẻ."),
      ask("Trong câu Please sit down, từ nào có âm dài /iː/?", ["sit", "down", "please"], 2, "please /pliːz/ dài, sit /sɪt/ ngắn."),
    ],
    dich: `
Ghế này còn trống không? | Is this seat free?
Mời ngồi. | Please sit down.
Tôi sống gần đây. | I live near here. | live ngắn. Đọc dài thành leave là rời đi.
Thứ Tư tôi rời đi. | I'm leaving on Wednesday.
Hôm nay tôi thấy mệt. | I feel tired today.
Bạn điền tờ đơn này nhé? | Can you fill in this form?
Người đàn ông đó là quản lý của tôi. | That man is my manager.
Hai người đàn ông đang đợi. | Two men are waiting.
Kết nối mạng rất tệ. | The connection is very bad.
Tôi sẽ gửi bạn một tấm ảnh. | I'll send you a picture.`,
    chat: { voice: "a", role: "Kate, người ngồi cạnh bạn ở hội nghị", opener: "Hi there! Is this your first time at this event?", openerVi: "Chào bạn! Đây là lần đầu bạn tới sự kiện này à?", goals: ["Nói bạn sống ở đâu, làm gì", "Hỏi Kate một câu", "Rủ Kate đi uống nước hoặc ăn trưa"] },
    test: [
      hear("seat", ["seat", "sit"], 0, "Âm dài: chỗ ngồi."), hear("ship", ["sheep", "ship"], 1, "Âm ngắn: con tàu."), hear("fill", ["fill", "feel"], 0, "Âm ngắn: làm đầy."),
      hear("men", ["man", "men"], 1, "Miệng mở vừa: nhiều người."), hear("bad", ["bad", "bed"], 0, "Miệng mở rộng: tệ."), hear("sand", ["send", "sand"], 1, "Miệng mở rộng: cát."),
      ask("Từ nào có âm /iː/?", ["list", "meeting", "visit"], 1, "ee đọc /iː/."), ask("Từ nào có âm /æ/?", ["plan", "desk", "many"], 0, "a giữa hai phụ âm. many đọc /e/."),
      ask("Muốn nói tôi sống ở đây, chọn câu nào?", ["I leave here.", "I live here."], 1, "live /lɪv/ ngắn: sống."), ask("Đọc /æ/ khác /e/ ở chỗ nào?", ["Hạ hàm thấp hơn", "Chu môi", "Khép miệng"], 0, "/æ/ mở miệng rộng hơn /e/."),
    ],
  },
  "phu-am-kho": {
    title: "Đổi giờ họp nhóm", cast: { Thao: "uk-f2", Josh: "us-m2" },
    talk: `
Josh | Hey Thao, do you have a minute? | Này Thảo, bạn rảnh một phút không?
Thao | Sure. What's the matter? | Được. Có chuyện gì thế?
Josh | It's Thursday's meeting. I think we should change it. | Là cuộc họp thứ Năm. Tôi nghĩ nên đổi.
Thao | Why? Is there something wrong? | Sao vậy? Có gì không ổn à?
Josh | The manager can't join us. She's in China this month. | Quản lý không dự được. Tháng này cô ấy ở Trung Quốc.
Thao | I see. How about the third, then? | Tôi hiểu rồi. Vậy ngày mùng ba thì sao?
Josh | That's a Tuesday. Yes, that's much better. | Đó là thứ Ba. Ừ, tốt hơn nhiều.
Thao | Shall I check the big room? | Tôi kiểm tra phòng lớn nhé?
Josh | Yes, please. We need thirteen chairs. | Ừ, nhờ bạn. Chúng ta cần mười ba cái ghế.
Thao | Thirteen, not thirty, right? | Mười ba, không phải ba mươi, đúng không?
Josh | Right! And could you share the charts? | Đúng! Và bạn chia sẻ các biểu đồ nhé?
Thao | No problem. I'll finish them after lunch. | Không vấn đề gì. Ăn trưa xong tôi làm nốt.`,
    qs: [
      ask("What does Josh want to change?", ["The room price", "The meeting day", "His job"], 1, "I think we should change it: cuộc họp thứ Năm."),
      ask("Where is the manager this month?", ["In China", "In Japan", "On the third floor"], 0, "She's in China this month."),
      ask("What is the new day?", ["Thursday", "The thirtieth", "Tuesday the third"], 2, "How about the third? That's a Tuesday."),
      ask("How many chairs do they need?", ["30", "13", "3"], 1, "Thirteen nhấn âm sau. Thảo hỏi lại để chắc chắn."),
      ask("What will Thao do after lunch?", ["Finish the charts", "Buy chairs", "Call the manager"], 0, "I'll finish them after lunch: them là các biểu đồ."),
    ],
    dich: `
Tôi nghĩ vậy. | I think so. | think: ló đầu lưỡi. Đọc sink là chìm.
Cảm ơn mọi người. | Thank you, everyone.
Bạn chia sẻ màn hình được không? | Can you share your screen?
Quản lý đã đổi lịch họp. | The manager changed the meeting.
Đó là tháng thứ ba. | That's the third month.
Tôi nên kiểm tra biểu đồ này. | I should check this chart.
Cô ấy có một công việc mới. | She has a new job.
Cái ghế này rẻ hơn. | This chair is cheaper.
Chúng ta ăn trưa cùng nhau nhé? | Shall we have lunch together?
Có gì không ổn à? | Is there something wrong?`,
    chat: { voice: "us-m2", role: "Josh, đồng nghiệp cần đổi giờ họp", opener: "Hey! Quick question. Can we move our meeting? Thursday doesn't work for me.", openerVi: "Này! Hỏi nhanh chút. Mình dời cuộc họp được không? Thứ Năm tôi không họp được.", goals: ["Hỏi lý do", "Đề xuất ngày hoặc giờ khác", "Nhắc lại lịch mới để xác nhận"] },
    test: [
      hear("tree", ["three", "tree"], 1, "Bật /t/, không có hơi thổi qua lưỡi."), hear("think", ["think", "sink"], 0, "Đầu lưỡi giữa hai hàm răng."), hear("day", ["they", "day"], 1, "Bật /d/: ngày."),
      hear("watch", ["watch", "wash"], 0, "Chặn hơi rồi bật ra."), hear("chair", ["share", "chair"], 1, "Có tiếng bật ở đầu."), hear("joke", ["joke", "choke"], 0, "Cổ họng rung."),
      ask("Từ nào có âm /ʃ/?", ["chicken", "special", "job"], 1, "ci ở đây đọc /ʃ/."), ask("Từ nào có âm /dʒ/?", ["large", "lunch", "wash"], 0, "ge ở cuối đọc /dʒ/."),
      ask("th trong từ nào có rung cổ họng?", ["think", "month", "this"], 2, "this /ðɪs/ có rung."), ask("Đọc sh và ch khác nhau thế nào?", ["ch chặn hơi rồi bật ra", "sh chặn hơi rồi bật ra", "Giống nhau"], 0, "sh thổi hơi dài, ch chặn rồi bật."),
    ],
  },
  "trong-am-tu": {
    title: "Giới thiệu công ty với khách", cast: { Quan: "uk-m3", Emma: "us-f3" },
    talk: `
Emma | So, what does your company do? | Vậy công ty bạn làm gì?
Quan | We develop software for hotels. | Chúng tôi phát triển phần mềm cho khách sạn.
Emma | Interesting! Are you an engineer? | Thú vị đấy! Bạn là kỹ sư à?
Quan | No, I'm in customer support. | Không, tôi ở bộ phận hỗ trợ khách hàng.
Emma | How many employees do you have? | Các bạn có bao nhiêu nhân viên?
Quan | About eighty, in four departments. | Khoảng tám mươi, ở bốn phòng ban.
Emma | And who makes the decisions? | Và ai là người quyết định?
Quan | Our director, but she listens to everyone. | Giám đốc, nhưng cô ấy lắng nghe mọi người.
Emma | That's important. Do you export? | Điều đó quan trọng. Các bạn có xuất khẩu không?
Quan | Yes, our exports increased last year. | Có, năm ngoái xuất khẩu của chúng tôi tăng.
Emma | Could you send me some information? | Bạn gửi tôi ít thông tin nhé?
Quan | Of course. I'll email you a presentation. | Tất nhiên. Tôi sẽ gửi bạn một bài giới thiệu.`,
    qs: [
      ask("What does the company make?", ["Hotel software", "Hotel furniture", "Phones"], 0, "We develop software for hotels."),
      ask("What is Quan's job?", ["He's an engineer.", "He's the director.", "He works in customer support."], 2, "No, I'm in customer support."),
      ask("How many people work there?", ["About 18", "About 80", "About 40"], 1, "About eighty."),
      ask("What happened last year?", ["Exports went up.", "They opened a hotel.", "The director left."], 0, "Our exports increased."),
      ask("Trong exports (danh từ) nhấn vào đâu?", ["EXports", "exPORTS"], 0, "Danh từ nhấn âm đầu, động từ to exPORT nhấn âm sau."),
    ],
    dich: `
Tôi làm ở bộ phận hỗ trợ khách hàng. | I work in customer support. | CUStomer, supPORT.
Công ty tôi phát triển phần mềm. | My company develops software.
Cô ấy là kỹ sư. | She's an engineer.
Chúng tôi có bốn phòng ban. | We have four departments.
Quyết định đó rất quan trọng. | That decision is very important.
Bạn xác nhận lịch giúp tôi nhé? | Could you confirm the schedule?
Tôi cần thêm thông tin. | I need more information.
Doanh số tăng năm ngoái. | Sales increased last year.
Ngày mai tôi có bài thuyết trình. | I have a presentation tomorrow.
Chúng tôi có khách sạn ở Đà Nẵng. | We have a hotel in Da Nang. | hoTEL, không phải HOtel.`,
    chat: { voice: "us-f3", role: "Emma, khách gặp ở hội chợ", opener: "Hi, I like your stand! What does your company do?", openerVi: "Chào bạn, gian hàng của bạn đẹp quá! Công ty bạn làm gì?", goals: ["Nói công ty làm gì", "Nói phòng ban và việc của bạn", "Hẹn gửi thêm thông tin"] },
    test: [
      hear("customer", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 0, "CUS-to-mer.", "a", "Trọng âm rơi vào đâu? customer"), hear("develop", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 1, "de-VE-lop.", "a", "Trọng âm rơi vào đâu? develop"), hear("volunteer", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 2, "vo-lun-TEER.", "a", "Trọng âm rơi vào đâu? volunteer"), hear("experience", ["Âm tiết 1", "Âm tiết 2", "Âm tiết 3"], 1, "ex-PE-ri-ence.", "a", "Trọng âm rơi vào đâu? experience"),
      ask("information nhấn vào đâu?", ["in-FOR-ma-tion", "in-for-MA-tion", "IN-for-ma-tion"], 1, "Ngay trước đuôi -tion."), ask("employee nhấn đúng là?", ["em-ploy-EE", "EM-ploy-ee"], 0, "Đuôi -ee thường được nhấn."), ask("Chọn cách nhấn đúng của từ hotel.", ["HOtel", "hoTEL"], 1, "Ngoại lệ: danh từ nhưng nhấn âm sau."),
      ask("We need to record the call. Từ record nhấn vào đâu?", ["REcord", "reCORD"], 1, "Đây là động từ: reCORD."), ask("There was an increase in sales. Từ increase nhấn vào đâu?", ["INcrease", "inCREASE"], 0, "Đây là danh từ: INcrease."), ask("Từ nào nhấn âm tiết thứ hai?", ["office", "agree", "client"], 1, "Động từ hai âm tiết: aGREE."),
    ],
  },
  "nhip-cau-va-noi-am": {
    title: "Đặt bàn qua điện thoại", cast: { Waiter: "au-m1", Nga: "a" },
    talk: `
Waiter | Good evening, Lotus Garden. How can I help? | Chào buổi tối, nhà hàng Lotus Garden. Tôi giúp gì được ạ?
Nga | Hi, I'd like to book a table for Friday. | Chào anh, tôi muốn đặt bàn cho thứ Sáu.
Waiter | Certainly. For how many people? | Vâng. Cho mấy người ạ?
Nga | Six of us. Is it OK if we come at eight? | Sáu người. Chúng tôi tới lúc tám giờ được không?
Waiter | I'm afraid eight is full. We have half past six. | Rất tiếc tám giờ kín rồi. Còn sáu rưỡi ạ.
Nga | Hmm, that's a bit early. What about nine? | Hừm, hơi sớm. Chín giờ thì sao?
Waiter | Nine is fine. Inside or outside? | Chín giờ được ạ. Trong nhà hay ngoài trời?
Nga | Outside, if it isn't too hot. | Ngoài trời, nếu không quá nóng.
Waiter | No problem. So that's a table for five at nine. | Không sao ạ. Vậy là bàn năm người lúc chín giờ.
Nga | Sorry, not five. It's a table for six. | Xin lỗi, không phải năm. Bàn sáu người.
Waiter | My mistake! Can I take a name? | Tôi nhầm! Cho tôi xin tên ạ?
Nga | It's Nga. Thanks a lot. See you on Friday! | Tôi là Nga. Cảm ơn nhiều. Hẹn gặp thứ Sáu!`,
    qs: [
      ask("How many people are coming?", ["Five", "Six", "Nine"], 1, "It's a table for six: Nga nhấn six để sửa."),
      ask("What time is the booking?", ["6:30", "8:00", "9:00"], 2, "Nine is fine."),
      ask("Where do they want to sit?", ["Outside", "Inside", "At the bar"], 0, "Outside, if it isn't too hot."),
      ask("Why not half past six?", ["It's full.", "It's too early for them.", "It's too hot."], 1, "That's a bit early."),
      ask("Trong câu Sorry, not five. It's a table for six, từ nào được nhấn mạnh nhất?", ["five và six", "sorry và table", "it's và for"], 0, "Nhấn vào chỗ sai và chỗ sửa."),
    ],
    dich: `
Tôi muốn đặt bàn cho hai người. | I'd like to book a table for two.
Tám giờ được không? | Is eight OK? | Nối âm: i-zeight.
Không phải thứ Năm, là thứ Ba. | Not Thursday. It's Tuesday. | Nhấn vào hai ngày.
Bạn bật nó lên được không? | Could you turn it on? | tur-ni-ton.
Tôi sẽ quay lại trong một giờ nữa. | I'll be back in an hour. | i-na-nour.
Cho tôi một tách cà phê. | I'd like a cup of coffee.
Hẹn gặp bạn thứ Sáu. | See you on Friday.
Hơi sớm một chút. | That's a bit early.
Tất cả chúng tôi sẽ tới. | All of us are coming.
Bạn đã sẵn sàng chưa? | Are you ready? | Lên giọng ở cuối.`,
    chat: { voice: "au-m1", role: "Nhân viên nhận đặt bàn của nhà hàng", opener: "Good evening, Lotus Garden. How can I help you?", openerVi: "Chào buổi tối, nhà hàng Lotus Garden. Tôi giúp gì được cho bạn?", goals: ["Đặt bàn: mấy người, ngày nào, mấy giờ", "Chọn giờ khác khi giờ bạn muốn đã kín", "Sửa lại khi nhân viên ghi nhầm"] },
    test: [
      hear("Pick it up.", ["Pick it up.", "Pick up."], 0, "pi-ki-tup.", "a", "Câu nào vừa được nói?"), hear("Can I help you?", ["Can't I help you?", "Can I help you?"], 1, "Can đọc lướt /kən/.", "a", "Câu nào vừa được nói?"), hear("I'd like a cup of tea.", ["I like a cup of tea.", "I'd like a cup of tea."], 1, "Có /d/ nhẹ sau I.", "a", "Câu nào vừa được nói?"),
      ask("I'll call you on Monday. Từ nào được nhấn?", ["I'll, you", "call, Monday", "you, on"], 1, "Nhấn động từ chính và ngày."), ask("Is it ready? Cuối câu thường thế nào?", ["Lên giọng", "Xuống giọng"], 0, "Câu hỏi yes, no."), ask("What time is it? Cuối câu thường thế nào?", ["Lên giọng", "Xuống giọng"], 1, "Câu hỏi Wh-."),
      ask("Chỗ nào nối âm trong Take it easy?", ["Take it", "Không có chỗ nào"], 0, "/k/ gặp /ɪ/: tei-kit."), ask("Khách nói: You have two rooms? Thật ra là ba. Bạn đáp thế nào?", ["We have THREE rooms.", "We HAVE three rooms.", "We have three ROOMS."], 0, "Nhấn vào thông tin sửa lại."),
      ask("Từ nào thường đọc lướt?", ["meeting", "to", "Friday"], 1, "Từ nhỏ như to, a, the, of được đọc lướt."), ask("I can't come. Đọc can't thế nào?", ["Lướt nhẹ", "Rõ và dài"], 1, "Đọc lướt sẽ bị nghe thành can."),
    ],
  },
  "hien-tai-don-va-tiep-dien": {
    title: "Ngày đầu ở văn phòng mới", cast: { Lan: "a", Mark: "uk-m2" },
    talk: `
Mark | Hi, are you looking for someone? | Chào bạn, bạn đang tìm ai à?
Lan | Yes, I'm looking for Ms Green. I start today. | Vâng, tôi tìm cô Green. Hôm nay tôi bắt đầu làm.
Mark | Welcome! She's talking to a client right now. | Chào mừng! Cô ấy đang nói chuyện với khách.
Lan | No problem. I don't mind waiting. | Không sao. Tôi chờ được.
Mark | I'm Mark. I work in the design team. | Tôi là Mark. Tôi làm ở nhóm thiết kế.
Lan | I'm Lan. What do you design? | Tôi là Lan. Bạn thiết kế gì?
Mark | Websites, usually. This month we're making an app. | Thường là trang web. Tháng này chúng tôi đang làm ứng dụng.
Lan | That sounds fun. Do people work late here? | Nghe vui đấy. Ở đây mọi người có làm muộn không?
Mark | Not often. Most of us leave at five thirty. | Không thường xuyên. Đa số về lúc năm rưỡi.
Lan | Great. And where does everyone have lunch? | Tuyệt. Mọi người ăn trưa ở đâu?
Mark | Next door. Look, Ms Green is coming now. | Ngay bên cạnh. Kìa, cô Green đang tới.
Lan | Thanks, Mark. See you at lunch! | Cảm ơn Mark. Gặp lại lúc ăn trưa nhé!`,
    qs: [
      ask("What is Ms Green doing when Lan arrives?", ["Having lunch", "Talking to a client", "Designing an app"], 1, "She's talking to a client right now."),
      ask("What does Mark's team usually make?", ["Websites", "Apps", "Clothes"], 0, "Websites, usually. App chỉ là việc của tháng này."),
      ask("Why does Mark say we're making an app?", ["They always make apps.", "They finished it.", "It's this month's project."], 2, "This month: tạm thời nên dùng tiếp diễn."),
      ask("When do most people leave?", ["At 5:15", "At 5:30", "At 9:30"], 1, "Most of us leave at five thirty."),
      ask("Where do they have lunch?", ["Next door", "At their desks", "At home"], 0, "Next door: ngay bên cạnh."),
    ],
    dich: `
Tôi làm ở phòng kế toán. | I work in accounting.
Tuần này tôi đang giúp nhóm khác. | I'm helping another team this week.
Cô ấy đang nói chuyện điện thoại. | She's talking on the phone.
Anh ấy không làm việc thứ Sáu. | He doesn't work on Fridays.
Bạn thường về lúc mấy giờ? | What time do you usually leave?
Bạn đang tìm gì vậy? | What are you looking for?
Tôi cần một cái bàn mới. | I need a new desk. | need không dùng dạng -ing.
Chúng tôi đang tuyển hai người. | We're hiring two people.
Công ty bạn bán gì? | What does your company sell?
Tôi đồng ý với bạn. | I agree with you. | Không nói I am agree.`,
    chat: { voice: "uk-m2", role: "Mark, đồng nghiệp gặp trong ngày đầu", opener: "Hi! You're new here, right? What do you do?", openerVi: "Chào! Bạn mới vào đúng không? Bạn làm công việc gì?", goals: ["Nói việc bạn làm hằng ngày", "Nói tuần này bạn đang làm gì", "Hỏi Mark về công việc của anh ấy"] },
    test: [
      gap("She ___ (not / work) on Sundays.", ["doesn't work", "does not work"], "Thói quen, ngôi she."), gap("Please be quiet. They ___ (record) a video.", ["are recording", "they're recording", "'re recording"], "Đang diễn ra ngay lúc nói."), gap("My team ___ (meet) every Monday.", ["meets"], "Lặp lại hằng tuần, chủ ngữ số ít."), gap("Where ___ you live?", ["do"], "Câu hỏi hiện tại đơn với you."),
      ask("I ___ what you mean.", ["am understanding", "understand", "understands"], 1, "Understand chỉ trạng thái."), ask("Who ___ to on the phone?", ["is he talking", "does he talks", "he is talking"], 0, "Đang diễn ra: is he talking."), ask("Chọn câu đúng.", ["He work in sales.", "He works in sales.", "He is work in sales."], 1, "Ngôi he thêm -s."),
      ask("We ___ in a small office this month. The big one is closed.", ["are working", "work", "works"], 0, "Tạm thời trong tháng này."), ask("What does he do? hỏi về điều gì?", ["Việc anh ấy đang làm lúc này", "Nghề nghiệp của anh ấy"], 1, "What is he doing? mới hỏi việc lúc này."), ask("Chọn câu đúng.", ["Do you wanting coffee?", "Are you want coffee?", "Do you want coffee?"], 2, "Want dùng hiện tại đơn, hỏi với do."),
    ],
  },
  "qua-khu-don": {
    title: "Chuyến công tác không như ý", cast: { Sue: "us-f2", Nam: "uk-m3" },
    talk: `
Sue | Hi Nam! How was your trip to Bangkok? | Chào Nam! Chuyến đi Bangkok thế nào?
Nam | It was good, but the first day was terrible. | Tốt, nhưng ngày đầu thì kinh khủng.
Sue | Oh no. What happened? | Ôi. Có chuyện gì vậy?
Nam | My flight left three hours late. | Chuyến bay của tôi cất cánh trễ ba tiếng.
Sue | Did you miss the meeting? | Bạn có lỡ cuộc họp không?
Nam | Yes, I did. But I called them from the airport. | Có. Nhưng tôi đã gọi cho họ từ sân bay.
Sue | Were they angry? | Họ có giận không?
Nam | Not at all. We met the next morning. | Không hề. Sáng hôm sau chúng tôi gặp nhau.
Sue | And did they like the samples? | Họ có thích hàng mẫu không?
Nam | They loved them. They bought two hundred. | Họ rất thích. Họ mua hai trăm cái.
Sue | Fantastic! Did you see the city? | Tuyệt vời! Bạn có đi tham quan không?
Nam | A little. I took a boat and ate too much. | Một chút. Tôi đi thuyền và ăn quá nhiều.`,
    qs: [
      ask("What went wrong on the first day?", ["He lost his samples.", "His flight was late.", "The client was angry."], 1, "My flight left three hours late."),
      ask("What did Nam do at the airport?", ["He called the clients.", "He went home.", "He bought a boat ticket."], 0, "I called them from the airport."),
      ask("When did they meet?", ["That evening", "Three hours later", "The next morning"], 2, "We met the next morning."),
      ask("What did the clients do after they saw the samples?", ["They sent them back.", "They bought 200.", "They bought 20."], 1, "They bought two hundred: bought là quá khứ của buy."),
      ask("What did he do in the city?", ["He took a boat.", "He drove a car.", "Nothing"], 0, "I took a boat: took là quá khứ của take."),
    ],
    dich: `
Hôm qua tôi gặp hai khách. | I met two clients yesterday.
Chuyến bay cất cánh trễ. | The flight left late.
Bạn có gọi cho họ không? | Did you call them? | Sau did là nguyên mẫu.
Tôi không thấy tin nhắn của bạn. | I didn't see your message.
Họ mua một trăm cái. | They bought a hundred.
Cuộc họp dài hai tiếng. | The meeting was two hours long.
Bạn có bận không? (hôm qua) | Were you busy yesterday?
Cô ấy nói với tôi về vấn đề đó. | She told me about the problem.
Chúng tôi đã đổi khách sạn. | We changed hotels.
Có chuyện gì vậy? (đã xảy ra) | What happened? | What là chủ ngữ nên không cần did.`,
    chat: { voice: "us-f2", role: "Sue, đồng nghiệp hỏi về chuyến công tác", opener: "Hey, you're back! How was your business trip?", openerVi: "Này, bạn về rồi! Chuyến công tác thế nào?", goals: ["Nói bạn đi đâu, gặp ai", "Kể một chuyện không như ý và cách bạn xử lý", "Hỏi lại Sue tuần trước làm gì"] },
    test: [
      gap("We ___ (go) to Hue last month.", ["went"], "Go đổi thành went."), gap("I ___ (not / have) time yesterday.", ["didn't have", "did not have"], "Didn't + nguyên mẫu."), gap("They ___ (pay) us two days ago.", ["paid"], "Pay đổi thành paid."), gap("Where ___ you last night?", ["were"], "Quá khứ của be với you."),
      ask("Did she ___ the email?", ["send", "sent", "sends"], 0, "Sau did là nguyên mẫu."), ask("Who ___ the meeting?", ["did start", "started", "did started"], 1, "Who là chủ ngữ."), ask("The food ___ great.", ["were", "did", "was"], 2, "Food không đếm được, dùng was."),
      ask("Chọn câu đúng.", ["I forgot my laptop.", "I forgetted my laptop.", "I did forgot my laptop."], 0, "Forget đổi thành forgot."), ask("He ___ here in 2021.", ["works", "has worked", "worked"], 2, "Có năm đã qua."), ask("Chọn câu đúng.", ["Did they was late?", "Were they late?", "They were late?"], 1, "Câu hỏi với be: đảo were lên trước."),
    ],
  },
  "hien-tai-hoan-thanh": {
    title: "Kiểm việc trước buổi ra mắt", cast: { Rob: "us-m3", Hoa: "uk-f2" },
    talk: `
Rob | Hoa, the launch is tomorrow. Have we finished everything? | Hoa, ngày mai ra mắt rồi. Mình xong hết chưa?
Hoa | Almost. I've already sent the invitations. | Gần xong. Tôi đã gửi thư mời rồi.
Rob | Great. Has the printer called yet? | Tốt. Nhà in gọi chưa?
Hoa | Yes, he called this morning. The posters are ready. | Rồi, ông ấy gọi sáng nay. Áp phích xong rồi.
Rob | Good. And the food? | Tốt. Còn đồ ăn?
Hoa | I haven't ordered it yet. I'll do it now. | Tôi chưa đặt. Tôi đặt ngay đây.
Rob | Have you ever used that new café? | Bạn đã dùng quán cà phê mới đó bao giờ chưa?
Hoa | Twice. They've never been late. | Hai lần. Họ chưa trễ bao giờ.
Rob | Perfect. How long have you done this job? | Hoàn hảo. Bạn làm việc này bao lâu rồi?
Hoa | For six years. Since I left college. | Sáu năm. Từ khi tôi ra trường.
Rob | It shows. I've just checked the room, too. | Nhìn là biết. Tôi cũng vừa kiểm tra phòng xong.
Hoa | Then we're nearly done! | Vậy là gần xong rồi!`,
    qs: [
      ask("What has Hoa already done?", ["Ordered the food", "Sent the invitations", "Checked the room"], 1, "I've already sent the invitations."),
      ask("What hasn't she done yet?", ["Ordered the food", "Called the printer", "Made the posters"], 0, "I haven't ordered it yet: it là đồ ăn."),
      ask("When did the printer call?", ["Yesterday", "He hasn't called.", "This morning"], 2, "Có mốc giờ nên Hoa đổi sang quá khứ đơn: he called."),
      ask("How long has Hoa done this job?", ["Since last year", "For six years", "For sixteen years"], 1, "For six years."),
      ask("What do we know about the café?", ["It's always on time.", "It's new to Hoa.", "It's expensive."], 0, "They've never been late: chưa trễ bao giờ."),
    ],
    dich: `
Tôi đã gửi hóa đơn rồi. | I've already sent the invoice.
Họ chưa trả tiền. | They haven't paid yet.
Bạn đã từng tới Nhật chưa? | Have you ever been to Japan?
Tôi làm ở đây được ba năm rồi. | I've worked here for three years.
Tôi biết cô ấy từ năm 2020. | I've known her since 2020.
Anh ấy vừa gọi xong. | He's just called.
Tôi chưa từng làm việc ở nước ngoài. | I've never worked abroad.
Bạn đọc xong hợp đồng chưa? | Have you read the contract yet?
Tôi gặp anh ấy hôm qua. | I met him yesterday. | Có yesterday: quá khứ đơn.
Chúng tôi đã đổi văn phòng. | We've changed offices.`,
    chat: { voice: "us-m3", role: "Rob, quản lý sự kiện", opener: "Hi! The event is tomorrow and I'm a bit nervous. What have we done so far?", openerVi: "Chào! Mai là sự kiện rồi, tôi hơi lo. Tới giờ mình đã làm được gì?", goals: ["Nói hai việc đã xong", "Nói một việc chưa xong và khi nào xong", "Nói kinh nghiệm của bạn để trấn an Rob"] },
    test: [
      gap("I've ___ (know) her for ten years.", ["known"], "V3 của know."), gap("She ___ (not / reply) yet.", ["hasn't replied", "has not replied"], "Có yet, ngôi she."), gap("We've lived here ___ 2019.", ["since"], "2019 là mốc bắt đầu."), gap("They've been open ___ two weeks.", ["for"], "Two weeks là khoảng thời gian."),
      ask("I've ___ lost a client.", ["ever", "never", "yet"], 1, "Never: chưa bao giờ."), ask("We ___ the contract last week.", ["have signed", "sign", "signed"], 2, "Có last week."), ask("Have you finished ___?", ["yet", "ever", "since"], 0, "Yet đứng cuối câu hỏi."),
      ask("Chọn câu đúng.", ["He has went home.", "He has gone home.", "He have gone home."], 1, "V3 của go là gone, ngôi he dùng has."), ask("How long ___ this phone?", ["do you have", "are you having", "have you had"], 2, "Hỏi khoảng thời gian tới giờ."), ask("I've just ___ lunch.", ["had", "have", "having"], 0, "V3 của have là had."),
    ],
  },
  "noi-ve-tuong-lai": {
    title: "Lên kế hoạch đón khách", cast: { Vy: "us-f3", Dan: "uk-m2" },
    talk: `
Dan | Vy, what's the plan for the Korean clients? | Vy, kế hoạch đón khách Hàn Quốc thế nào?
Vy | They're arriving on Monday at ten. | Họ tới thứ Hai lúc mười giờ.
Dan | Who's meeting them at the airport? | Ai đón họ ở sân bay?
Vy | I am. I'm going to take the big car. | Tôi. Tôi định đi xe lớn.
Dan | Good idea. My first meeting ends at eleven. | Ý hay. Cuộc họp đầu của tôi kết thúc lúc mười một giờ.
Vy | Fine. We'll have coffee and wait for you. | Được. Chúng tôi sẽ uống cà phê và đợi anh.
Dan | Thanks. Are we eating out that night? | Cảm ơn. Tối đó mình ăn ngoài à?
Vy | Yes, but I haven't booked a table. | Vâng, nhưng tôi chưa đặt bàn.
Dan | Don't worry, I'll do it now. | Đừng lo, tôi đặt ngay.
Vy | Great. One of them doesn't eat meat. | Tuyệt. Một người trong số họ không ăn thịt.
Dan | OK, I'll tell the restaurant. | Được, tôi sẽ báo nhà hàng.
Vy | Perfect. I'll send you their names when I get them. | Tốt quá. Có tên họ tôi sẽ gửi anh.`,
    qs: [
      ask("When are the clients arriving?", ["Monday at ten", "Monday at eleven", "Tuesday at ten"], 0, "They're arriving on Monday at ten."),
      ask("Who is going to the airport?", ["Dan", "Vy", "A driver"], 1, "I am: Vy trả lời Who's meeting them."),
      ask("Why does Dan say I'll do it now?", ["He planned it last week.", "He does it every day.", "He decided just now."], 2, "Quyết ngay lúc nói: will."),
      ask("What will Dan tell the restaurant?", ["One guest doesn't eat meat.", "They'll be late.", "They need a big car."], 0, "One of them doesn't eat meat."),
      ask("When will Vy send the names?", ["Tonight", "When she gets them", "On Monday"], 1, "When I get them: sau when dùng hiện tại đơn."),
    ],
    dich: `
Để tôi giúp bạn. | I'll help you. | Đề nghị ngay lúc nói.
Tôi gặp khách lúc ba giờ. (đã hẹn) | I'm meeting a client at three.
Chúng tôi định mở văn phòng mới. | We're going to open a new office.
Tôi sẽ gọi bạn khi tôi tới. | I'll call you when I arrive.
Chuyến bay hạ cánh lúc sáu giờ. | The flight lands at six.
Bạn định làm gì tối nay? | What are you going to do tonight?
Tôi hứa sẽ không trễ. | I promise I won't be late.
Thứ Hai cô ấy bắt đầu công việc mới. | She's starting her new job on Monday.
Nếu có tin gì, tôi sẽ báo bạn. | If I hear anything, I'll let you know.
Chúng tôi sẽ không đổi giá. | We're not going to change the price.`,
    chat: { voice: "uk-m2", role: "Dan, sếp muốn nghe kế hoạch đón khách", opener: "So, the clients are coming next week. What's the plan?", openerVi: "Vậy là tuần sau khách tới. Kế hoạch thế nào?", goals: ["Nói lịch đã chốt: ngày, giờ", "Nói bạn định làm gì", "Nhận làm ngay một việc khi Dan nhờ"] },
    test: [
      gap("It's cold. I ___ (close) the window for you.", ["'ll close", "will close", "I'll close"], "Đề nghị ngay lúc nói."), gap("I'm ___ (have) dinner with my boss tonight.", ["having"], "Lịch đã hẹn."), gap("We'll start when everyone ___ (be) here.", ["is"], "Sau when dùng hiện tại, everyone số ít."), gap("They're ___ to move next year.", ["going"], "Be going to: ý định."),
      ask("The shop ___ at nine tomorrow.", ["open", "opens", "is open to"], 1, "Lịch cố định."), ask("Chọn câu đúng.", ["I won't forget.", "I don't will forget.", "I will not to forget."], 0, "Phủ định của will là won't."), ask("Look at those clouds. It ___ rain.", ["will to", "is raining", "'s going to"], 2, "Có dấu hiệu trước mắt: be going to."),
      ask("I'll text you as soon as I ___ home.", ["will get", "get", "getting"], 1, "Sau as soon as dùng hiện tại."), ask("What ___ on Friday?", ["are you doing", "you are doing", "do you doing"], 0, "Hỏi lịch hẹn: are you doing."), ask("A: We have no milk. B: Oh, I ___ some.", ["get", "'m getting", "'ll get"], 2, "Mới quyết lúc nói."),
    ],
  },
  "dat-cau-hoi": {
    title: "Khách hỏi ở quầy lễ tân", cast: { Phuc: "us-m1", Guest: "us-f2" },
    talk: `
Phuc | Good morning. Could I have your name, please? | Chào buổi sáng. Cho tôi xin tên được không ạ?
Guest | It's Anna Reed. I'm here to see Mr Long. | Tôi là Anna Reed. Tôi tới gặp anh Long.
Phuc | Thank you. What time is your meeting? | Cảm ơn. Cuộc hẹn của bạn lúc mấy giờ?
Guest | At ten. Do you know if he's in yet? | Mười giờ. Bạn biết anh ấy tới chưa?
Phuc | He's on his way. Did you come by taxi? | Anh ấy đang trên đường. Bạn đi taxi tới à?
Guest | No, I drove. Where can I park? | Không, tôi lái xe. Tôi đỗ xe ở đâu được?
Phuc | Behind the building. It's free for visitors. | Phía sau tòa nhà. Miễn phí cho khách.
Guest | Great. Could you tell me where the lift is? | Tuyệt. Bạn chỉ tôi thang máy ở đâu được không?
Phuc | Just on your left. How long are you staying? | Ngay bên trái. Bạn ở lại bao lâu?
Guest | About two hours. Why do you ask? | Khoảng hai tiếng. Sao bạn hỏi vậy?
Phuc | I can order lunch. Do you eat fish? | Tôi đặt bữa trưa được. Bạn ăn cá không?
Guest | I do. How kind of you! | Có. Bạn chu đáo quá!`,
    qs: [
      ask("Who does the guest want to see?", ["Mr Long", "Phuc", "Anna Reed"], 0, "I'm here to see Mr Long."),
      ask("How did she get there?", ["By taxi", "By car", "On foot"], 1, "No, I drove: tự lái xe."),
      ask("Where is the car park?", ["On the left", "Next to the lift", "Behind the building"], 2, "Behind the building."),
      ask("How long is she staying?", ["About two hours", "Until ten", "Two days"], 0, "About two hours."),
      ask("Why does Phuc ask how long she's staying?", ["To close the car park", "To order lunch for her", "To call Mr Long"], 1, "I can order lunch."),
    ],
    dich: `
Bạn làm ở đâu? | Where do you work?
Cuộc họp bắt đầu lúc mấy giờ? | What time does the meeting start?
Bạn tới đây bằng gì? | How did you get here?
Bạn cho tôi biết nhà vệ sinh ở đâu được không? | Could you tell me where the toilet is? | Hỏi vòng: where the toilet is.
Bạn có biết cô ấy ở trong không? | Do you know if she's in?
Ai đã gửi email này? | Who sent this email?
Bạn ở lại bao lâu? | How long are you staying?
Cái này giá bao nhiêu? | How much does this cost?
Tại sao họ hủy? | Why did they cancel?
Bạn nói lại được không? | Could you say that again, please?`,
    chat: { voice: "us-f2", role: "Anna Reed, khách tới công ty bạn", opener: "Good morning. I have a meeting here at ten.", openerVi: "Chào buổi sáng. Tôi có cuộc hẹn ở đây lúc mười giờ.", goals: ["Hỏi tên khách và khách gặp ai", "Hỏi khách cần gì trong lúc chờ", "Hỏi thêm một câu để trò chuyện"] },
    test: [
      gap("When ___ they arrive yesterday?", ["did"], "Hỏi quá khứ."), gap("How many people ___ your company have?", ["does"], "Your company số ít."), gap("Where ___ my keys? I can't find them.", ["are"], "Keys số nhiều, dùng be."), gap("How long have you ___ (be) here?", ["been"], "Have + V3."),
      ask("Could you tell me what time ___?", ["does it close", "it closes", "is it close"], 1, "Hỏi vòng: trật tự câu kể."), ask("Who ___ this report?", ["did write", "wrote", "did wrote"], 1, "Who là chủ ngữ."), ask("___ you like some water?", ["Would", "Do", "Are"], 0, "Would you like: mời lịch sự."),
      ask("What ___ your boss like?", ["does", "is", "do"], 1, "What is ... like: người đó thế nào."), ask("Do you know where ___?", ["is he", "does he", "he is"], 2, "Hỏi vòng: he is."), ask("Chọn câu đúng.", ["Why you are late?", "Why are you late?", "Why do you late?"], 1, "Đảo are lên trước chủ ngữ."),
    ],
  },
  "nho-de-nghi-khuyen": {
    title: "Một ngày quá nhiều việc", cast: { Chi: "a", Paul: "us-m3" },
    talk: `
Paul | You look tired, Chi. Are you OK? | Trông bạn mệt quá, Chi. Bạn ổn chứ?
Chi | Not really. I have to finish four reports today. | Không ổn lắm. Hôm nay tôi phải xong bốn báo cáo.
Paul | Four? Would you like me to take one? | Bốn cái? Bạn có muốn tôi làm giúp một cái không?
Chi | Would you mind? That would be great. | Có phiền bạn không? Được vậy thì tốt quá.
Paul | Not at all. Which one should I do? | Không phiền gì. Tôi nên làm cái nào?
Chi | Could you do the sales report, please? | Bạn làm báo cáo bán hàng giúp tôi nhé?
Paul | Sure. Do I have to add charts? | Được. Tôi có phải thêm biểu đồ không?
Chi | No, you don't have to. A table is enough. | Không cần. Một bảng là đủ.
Paul | Got it. You should talk to the boss, you know. | Hiểu rồi. Bạn nên nói chuyện với sếp đấy.
Chi | Maybe I should. This happens every month. | Có lẽ nên vậy. Tháng nào cũng thế.
Paul | You could ask for some help. Shall I come with you? | Bạn có thể xin thêm người. Tôi đi cùng nhé?
Chi | Thanks, but I can do it myself. | Cảm ơn, nhưng tôi tự nói được.`,
    qs: [
      ask("What is Chi's problem?", ["She has too much work.", "She is ill.", "She lost a report."], 0, "I have to finish four reports today."),
      ask("What does Paul offer to do?", ["Call the boss", "Write one report", "Make all the charts"], 1, "Would you like me to take one?"),
      ask("Does the report need charts?", ["Yes, it must have them.", "Charts are not allowed.", "No, it's not necessary."], 2, "You don't have to: không cần, không phải cấm."),
      ask("What is Paul's advice?", ["Talk to the boss", "Work at the weekend", "Go home early"], 0, "You should talk to the boss."),
      ask("Paul nói Not at all nghĩa là gì?", ["Không, tôi không giúp.", "Không phiền gì, tôi giúp."], 1, "Đáp cho Would you mind?: không phiền."),
    ],
    dich: `
Bạn gửi lại giúp tôi được không? | Could you send it again, please?
Bạn đợi một chút có phiền không? | Would you mind waiting a moment?
Để tôi mở cửa cho bạn nhé? | Shall I open the door for you?
Bạn nên nghỉ một chút. | You should take a break.
Bạn không cần trả lời hôm nay. | You don't have to answer today.
Tôi phải đi bây giờ. | I have to go now.
Bạn không được hút thuốc ở đây. | You mustn't smoke here. | Cấm hẳn: mustn't.
Bạn có thể thử cách này. | You could try this way.
Tôi mượn bút của bạn được không? | Can I borrow your pen?
Bạn có muốn tôi gọi taxi không? | Would you like me to call a taxi?`,
    chat: { voice: "us-m3", role: "Paul, đồng nghiệp ngồi cạnh", opener: "Hey, you look stressed. Is everything OK?", openerVi: "Này, trông bạn căng thẳng. Mọi thứ ổn chứ?", goals: ["Nói bạn phải làm gì hôm nay", "Nhờ Paul giúp một việc cụ thể", "Đáp lại lời khuyên của Paul"] },
    test: [
      gap("Would you mind ___ (close) the door?", ["closing"], "Mind + V-ing."), gap("You should ___ (ask) your manager.", ["ask"], "Should + nguyên mẫu."), gap("He ___ to work on Saturday. His boss said so.", ["has"], "Has to: phải."), gap("___ I help you with that box?", ["Can", "Shall", "May", "Could"], "Lời đề nghị giúp."),
      ask("It's free. You ___ pay.", ["mustn't", "don't have to", "shouldn't to"], 1, "Không cần trả tiền."), ask("You ___ share your password. It's not allowed.", ["mustn't", "don't have to", "couldn't"], 0, "Cấm: mustn't."), ask("Cách nhờ nào lịch sự nhất?", ["Send me the file.", "Can you send the file?", "Could you send me the file, please?"], 2, "Could you... please."),
      ask("She can ___ three languages.", ["speaks", "speak", "to speak"], 1, "Can + nguyên mẫu."), ask("A: Shall I book a room? B: ___", ["Yes, please.", "Yes, you shall.", "Not at all."], 0, "Nhận lời giúp."), ask("If you're ill, you ___ go home.", ["should", "should to", "are should"], 0, "Khuyên: should + nguyên mẫu."),
    ],
  },
  "so-luong-va-so-sanh": {
    title: "Chọn máy in cho văn phòng", cast: { Seller: "uk-m3", Trang: "us-f3" },
    talk: `
Trang | Hello. We need a printer for a small office. | Xin chào. Chúng tôi cần máy in cho văn phòng nhỏ.
Seller | How many people will use it? | Bao nhiêu người sẽ dùng ạ?
Trang | About ten. We don't print much. | Khoảng mười. Chúng tôi không in nhiều.
Seller | Then the A2 is good. It's our cheapest model. | Vậy máy A2 ổn. Đó là mẫu rẻ nhất.
Trang | Is it as fast as this one? | Nó có nhanh bằng cái này không?
Seller | No, the B5 is twice as fast, but it costs more. | Không, B5 nhanh gấp đôi, nhưng đắt hơn.
Trang | How much more? | Đắt hơn bao nhiêu?
Seller | Sixty dollars. It uses less ink, though. | Sáu mươi đô. Nhưng nó tốn ít mực hơn.
Trang | I see. Which one is more reliable? | Tôi hiểu. Cái nào bền hơn?
Seller | The B5. We get fewer complaints about it. | B5. Chúng tôi nhận ít phàn nàn về nó hơn.
Trang | Then it's the best choice for us. | Vậy nó là lựa chọn tốt nhất cho chúng tôi.
Seller | Great. Do you need any paper? | Tuyệt. Bạn có cần giấy không?`,
    qs: [
      ask("How much do they print?", ["A lot", "Not much", "Nothing"], 1, "We don't print much."),
      ask("What is good about the A2?", ["It's the cheapest.", "It's the fastest.", "It's the most reliable."], 0, "It's our cheapest model."),
      ask("How is the B5 different?", ["It's slower.", "It uses more ink.", "It's faster but more expensive."], 2, "Twice as fast, but it costs more."),
      ask("Why is the B5 more reliable?", ["Fewer people complain about it.", "It's newer.", "It's bigger."], 0, "We get fewer complaints about it."),
      ask("Which one will Trang probably buy?", ["The A2", "The B5", "Neither"], 1, "It's the best choice for us."),
    ],
    dich: `
Chúng ta không có nhiều thời gian. | We don't have much time.
Bao nhiêu người sẽ tới? | How many people are coming?
Cái này rẻ hơn cái kia. | This one is cheaper than that one.
Đó là lựa chọn tốt nhất. | It's the best choice.
Máy này đắt hơn nhưng bền hơn. | This machine is more expensive but more reliable.
Chúng tôi có vài câu hỏi. | We have a few questions.
Tôi cần ít thông tin. | I need some information. | Không có informations.
Nó không nhanh bằng cái cũ. | It's not as fast as the old one.
Tháng này chúng tôi có ít đơn hơn. | We have fewer orders this month.
Kết quả tệ hơn năm ngoái. | The results are worse than last year.`,
    chat: { voice: "uk-m3", role: "Người bán máy tính, máy in", opener: "Hi there! Are you looking for a laptop or a printer today?", openerVi: "Chào bạn! Hôm nay bạn tìm máy tính hay máy in?", goals: ["Nói bạn cần gì, cho bao nhiêu người", "So sánh hai mẫu: giá, tốc độ hoặc độ bền", "Chọn một mẫu và nói lý do"] },
    test: [
      gap("This room is ___ (big) than mine.", ["bigger"], "Từ ngắn, gấp đôi g."), gap("It's the ___ (bad) coffee in town.", ["worst"], "Bad, worse, the worst."), gap("How ___ does it cost?", ["much"], "Hỏi giá: how much."), gap("She works harder ___ me.", ["than"], "So sánh hơn: than."),
      ask("We only have ___ days left.", ["a little", "a few", "much"], 1, "Days đếm được."), ask("I need ___ advice.", ["some", "an", "many"], 0, "Advice không đếm được."), ask("This is the ___ project this year.", ["importantest", "more important", "most important"], 2, "Từ dài: the most."),
      ask("The train is ___ the bus.", ["as cheap as", "cheap as", "as cheap than"], 0, "As + tính từ + as."), ask("There's too ___ noise here.", ["many", "much", "few"], 1, "Noise ở đây không đếm được."), ask("Try to use ___ paper.", ["fewer", "less", "little of"], 1, "Paper không đếm được: less."),
    ],
  },
  "cau-dieu-kien": {
    title: "Thương lượng đơn hàng", cast: { Hung: "uk-m2", Lee: "us-f2" },
    talk: `
Lee | We like your bags, but the price is high. | Chúng tôi thích túi của bạn, nhưng giá cao.
Hung | I understand. How many would you like? | Tôi hiểu. Bạn muốn lấy bao nhiêu?
Lee | Three hundred, if the price is right. | Ba trăm, nếu giá hợp lý.
Hung | If you order five hundred, I'll give you ten percent off. | Nếu bạn đặt năm trăm, tôi giảm mười phần trăm.
Lee | That's a lot. What if we pay early? | Nhiều quá. Nếu chúng tôi trả sớm thì sao?
Hung | If you pay this week, I can offer five percent. | Nếu trả trong tuần này, tôi giảm được năm phần trăm.
Lee | Hmm. If I were you, I'd say eight. | Hừm. Nếu là bạn, tôi sẽ nói tám.
Hung | If I could, I would. How about six? | Nếu được thì tôi đã làm. Sáu thì sao?
Lee | Six is OK, unless delivery is extra. | Sáu được, trừ khi giao hàng tính thêm.
Hung | It's free if you order today. | Miễn phí nếu bạn đặt hôm nay.
Lee | All right. Let's do it. | Được. Chốt nhé.
Hung | Thank you. I'll send the contract tonight. | Cảm ơn. Tối nay tôi gửi hợp đồng.`,
    qs: [
      ask("How many bags does Ms Lee want?", ["300", "500", "600"], 0, "Three hundred, if the price is right."),
      ask("When can she get 10% off?", ["If she pays today", "If she orders 500", "If she signs tonight"], 1, "If you order five hundred."),
      ask("What discount do they agree on?", ["5%", "8%", "6%"], 2, "How about six? Six is OK."),
      ask("When is delivery free?", ["If she orders today", "Always", "Never"], 0, "It's free if you order today."),
      ask("If I could, I would nghĩa là gì?", ["Tôi sẽ làm.", "Tôi không làm được, dù muốn.", "Tôi đã làm rồi."], 1, "Loại 2: điều không có thật ở hiện tại."),
    ],
    dich: `
Nếu bạn trả hôm nay, chúng tôi sẽ giao thứ Hai. | If you pay today, we'll deliver on Monday.
Nếu là bạn, tôi sẽ chờ. | If I were you, I'd wait.
Nếu trời mưa, chúng ta sẽ họp trên mạng. | If it rains, we'll meet online.
Chúng ta sẽ trễ nếu không đi ngay. | We'll be late unless we leave now.
Nếu có nhiều tiền hơn, tôi sẽ mua văn phòng. | If I had more money, I'd buy an office.
Nếu họ đồng ý thì sao? | What if they agree?
Tôi sẽ gọi bạn nếu có vấn đề. | I'll call you if there's a problem.
Bạn sẽ làm gì nếu mất việc? | What would you do if you lost your job?
Nếu cần giúp, cứ hỏi tôi. | If you need help, just ask me.
Nếu đặt hai trăm cái, bạn được giảm giá. | If you order two hundred, you'll get a discount.`,
    chat: { voice: "us-f2", role: "Ms Lee, khách mua số lượng lớn", opener: "I like your product, but honestly, it's too expensive for us.", openerVi: "Tôi thích sản phẩm của bạn, nhưng thật lòng thì nó quá đắt với chúng tôi.", goals: ["Hỏi khách muốn mua bao nhiêu", "Đưa ra một điều kiện bằng câu if", "Chốt mức giá và bước tiếp theo"] },
    test: [
      gap("If you ___ (call) now, you'll get a gift.", ["call"], "Loại 1: sau if là hiện tại đơn."), gap("If I ___ (know) the answer, I'd tell you.", ["knew"], "Loại 2: quá khứ đơn."), gap("If she ___ (not / come), we'll start without her.", ["doesn't come", "does not come"], "Loại 1, ngôi she."), gap("We can't pay ___ you send an invoice.", ["unless"], "Unless: nếu không."),
      ask("If he asks, I ___ him the truth.", ["would tell", "'ll tell", "told"], 1, "Loại 1: will + nguyên mẫu."), ask("If we ___ closer, we'd visit you more.", ["live", "will live", "lived"], 2, "Tưởng tượng: quá khứ đơn."), ask("If I were you, I ___ him.", ["'d call", "'ll call", "called"], 0, "Khuyên: I'd + nguyên mẫu."),
      ask("Unless it rains, we'll walk. Nghĩa là gì?", ["Mưa thì đi bộ", "Không mưa thì đi bộ"], 1, "Unless = if not."), ask("What ___ if the system stopped?", ["you would do", "do you will do", "would you do"], 2, "Câu hỏi loại 2: would you do."), ask("Chọn câu đúng.", ["If you will need help, call me.", "If you need help, call me.", "If you needed help, call me."], 1, "Sau if không dùng will."),
    ],
  },
};
