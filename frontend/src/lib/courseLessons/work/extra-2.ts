// Phần thực hành thêm của module Từ vựng (buổi 90 phút), cùng kiểu extra-1.ts. Bài kiểm tra cuối buổi tạo tự động từ 12 từ (vocabulary.ts).
import { ask, type Extra } from "./build";

export const EXTRA_2: Record<string, Omit<Extra, "test">> = {
  "tu-vung-cong-ty": {
    title: "Gặp lại bạn cũ", cast: { Peter: "us-m2", Yen: "a" },
    talk: `
Peter | Yen! Long time no see. Where do you work now? | Yến! Lâu quá không gặp. Giờ bạn làm ở đâu?
Yen | At Sunfood. Our headquarters is near the river. | Ở Sunfood. Trụ sở chính của chúng tôi gần sông.
Peter | Nice! Is it a big company? | Hay đấy! Công ty lớn không?
Yen | We have a staff of ninety. I'm full-time there. | Chúng tôi có chín mươi nhân viên. Tôi làm toàn thời gian.
Peter | What do you do exactly? | Cụ thể bạn làm gì?
Yen | I deal with suppliers. I report to the buying manager. | Tôi làm việc với nhà cung cấp. Tôi báo cáo cho trưởng phòng mua hàng.
Peter | Do you do much overtime? | Bạn có làm thêm giờ nhiều không?
Yen | Only in December. How about you? | Chỉ tháng Mười Hai thôi. Còn bạn?
Peter | I'm a nurse. I'm on the night shift this week. | Tôi là y tá. Tuần này tôi làm ca đêm.
Yen | That's hard! When is your day off? | Vất vả thật! Ngày nào bạn nghỉ?
Peter | Sunday. Let's have coffee with my co-workers. | Chủ nhật. Đi cà phê cùng đồng nghiệp của tôi nhé.
Yen | I'd love to. See you then! | Rất thích. Hẹn gặp nhé!`,
    qs: [
      ask("Where is Yen's head office?", ["Near the river", "Near the hospital", "In the food market"], 0, "Our headquarters is near the river."),
      ask("What does Yen do?", ["She sells food.", "She works with suppliers.", "She trains nurses."], 1, "I deal with suppliers."),
      ask("When does Yen do overtime?", ["Every week", "At night", "In December"], 2, "Only in December."),
      ask("What is Peter's job?", ["He's a nurse.", "He's a buyer.", "He's a manager."], 0, "I'm a nurse."),
      ask("When will they meet?", ["Tonight", "On Sunday", "In December"], 1, "Ngày nghỉ của Peter là Chủ nhật."),
    ],
    dich: `
Trụ sở chính ở Hà Nội. | Our headquarters is in Hanoi.
Chúng tôi có hai mươi nhân viên. | We have a staff of twenty.
Tôi làm toàn thời gian. | I work full-time.
Bạn báo cáo cho ai? | Who do you report to?
Tôi phụ trách khách hàng. | I deal with customers.
Đó không phải trách nhiệm của tôi. | That's not my responsibility.
Đồng nghiệp của tôi rất tốt bụng. | My co-workers are very kind.
Tuần này tôi làm ca sáng. | I'm on the morning shift this week.
Tối qua chúng tôi làm thêm giờ. | We worked overtime last night.
Ngày mai tôi nghỉ. | I have a day off tomorrow.`,
    chat: { voice: "us-m2", role: "Peter, bạn cũ lâu ngày gặp lại", opener: "Wow, is that you? It's been years! Where are you working these days?", openerVi: "Ồ, bạn đấy à? Bao năm rồi! Dạo này bạn làm ở đâu?", goals: ["Nói nơi làm và việc bạn phụ trách", "Nói bạn làm cho ai hoặc với ai", "Hỏi Peter về ca làm hoặc ngày nghỉ"] },
  },
  "tu-vung-email": {
    title: "Tập tin bị thiếu", cast: { Tina: "us-f3", Khoa: "us-m1" },
    talk: `
Tina | Hi Khoa, did you get my email this morning? | Chào Khoa, sáng nay bạn nhận được email của tôi chưa?
Khoa | I did, but you forgot to attach the file. | Rồi, nhưng bạn quên đính kèm tập tin.
Tina | Oh, sorry! I'll send it again. | Ôi, xin lỗi! Tôi gửi lại ngay.
Khoa | Thanks. Is it the final version or a draft? | Cảm ơn. Đó là bản cuối hay bản nháp?
Tina | Just a draft. Please reply with your changes. | Mới là bản nháp. Bạn trả lời kèm chỗ cần sửa nhé.
Khoa | OK. When do you need them? | Được. Khi nào bạn cần?
Tina | As soon as possible. The client sent a reminder. | Càng sớm càng tốt. Khách đã gửi lời nhắc.
Khoa | Can you forward it to me? | Bạn chuyển tiếp nó cho tôi được không?
Tina | Sure. The subject line is "Spring menu". | Được. Dòng tiêu đề là "Spring menu".
Khoa | Found it. I'll follow up with them at two. | Thấy rồi. Hai giờ tôi sẽ hỏi lại họ.
Tina | Great. Could you confirm the date, too? | Tuyệt. Bạn xác nhận luôn ngày nhé?
Khoa | Will do. Talk to you later. | Tôi sẽ làm. Nói chuyện sau nhé.`,
    qs: [
      ask("What was wrong with Tina's email?", ["The address was wrong.", "The file was missing.", "It was too long."], 1, "You forgot to attach the file."),
      ask("What is she sending?", ["A draft", "The final version", "An invoice"], 0, "Just a draft."),
      ask("When does she need the changes?", ["At two", "Next week", "As soon as possible"], 2, "As soon as possible."),
      ask("What will Khoa do at two?", ["Contact the client", "Print the menu", "Meet Tina"], 0, "I'll follow up with them: them là khách."),
      ask("What else will he check?", ["The price", "The date", "The menu"], 1, "Could you confirm the date, too?"),
    ],
    dich: `
Tôi quên đính kèm hóa đơn. | I forgot to attach the invoice.
Bạn trả lời trước năm giờ nhé. | Please reply before five.
Bạn chuyển tiếp email này cho sếp nhé? | Could you forward this email to the boss?
Đây chỉ là bản nháp. | This is just a draft.
Bạn xác nhận giờ họp được không? | Can you confirm the meeting time?
Tôi viết về việc đơn hàng của bạn. | I'm writing regarding your order.
Gửi cho tôi càng sớm càng tốt. | Send it to me as soon as possible.
Cảm ơn lời nhắc của bạn. | Thanks for the reminder.
Tôi mong được gặp bạn. | I look forward to meeting you. | Sau to là meeting, không phải meet.
Bạn báo tôi trước nhé. | Please tell me in advance.`,
    chat: { voice: "us-f3", role: "Tina, đồng nghiệp gọi hỏi về một email", opener: "Hi, I got your email, but there's no file. Can you check?", openerVi: "Chào, tôi nhận được email của bạn, nhưng không có tập tin. Bạn xem lại nhé?", goals: ["Xin lỗi và hứa gửi lại", "Nói đó là bản nháp hay bản cuối, cần trả lời khi nào", "Nhờ Tina xác nhận hoặc chuyển tiếp"] },
  },
  "tu-vung-hop": {
    title: "Mở đầu một cuộc họp nhanh", cast: { Grace: "uk-f2", Duc: "uk-m2" },
    talk: `
Grace | Right, let's start. Who can take notes? | Nào, bắt đầu thôi. Ai ghi chép được?
Duc | I can. What's first on the agenda? | Tôi làm được. Việc đầu trong chương trình họp là gì?
Grace | The website. Duc, can you give us an update? | Trang web. Đức, bạn cập nhật tình hình nhé?
Duc | It's going well, but we're running late. | Đang ổn, nhưng chúng tôi bị trễ.
Grace | How late? The deadline is Friday. | Trễ bao lâu? Hạn chót là thứ Sáu.
Duc | About three days. The photos aren't ready. | Khoảng ba ngày. Ảnh chưa xong.
Grace | OK. What's your suggestion? | Được. Bạn đề xuất gì?
Duc | We could postpone the photo page. | Mình có thể hoãn trang ảnh.
Grace | Good idea. The shop page is our priority. | Ý hay. Trang bán hàng mới là ưu tiên.
Duc | Can I point out one thing? The schedule has no test day. | Tôi chỉ ra một điều nhé? Lịch chưa có ngày chạy thử.
Grace | True. Let's test on Thursday. Is that a decision? | Đúng. Chạy thử thứ Năm nhé. Chốt vậy chứ?
Duc | Yes. I'll write it down. Shall we wrap up? | Vâng. Tôi sẽ ghi lại. Mình kết thúc nhé?`,
    qs: [
      ask("Who is taking notes?", ["Grace", "Duc", "Nobody"], 1, "Duc trả lời I can."),
      ask("Why are they late?", ["The photos aren't ready.", "The shop page is broken.", "Duc was ill."], 0, "The photos aren't ready."),
      ask("What does Duc suggest?", ["Buying photos", "Changing the deadline", "Doing the photo page later"], 2, "Postpone the photo page: hoãn trang ảnh."),
      ask("What is the most important part?", ["The shop page", "The photo page", "The agenda"], 0, "The shop page is our priority."),
      ask("What will happen on Thursday?", ["A new meeting", "A test", "The deadline"], 1, "Let's test on Thursday."),
    ],
    dich: `
Hôm nay chương trình họp có gì? | What's on the agenda today?
Hạn chót là thứ Hai. | The deadline is Monday.
Tôi có một cập nhật nhanh. | I have a quick update.
Chúng ta phải hoãn cuộc họp. | We have to postpone the meeting.
Xin lỗi, tôi đang bị trễ. | Sorry, I'm running late.
Lịch của tôi kín rồi. | My schedule is full.
Đây là ưu tiên của chúng ta. | This is our priority.
Bạn có đề xuất nào không? | Do you have any suggestions?
Chúng ta cần quyết định hôm nay. | We need a decision today.
Mình kết thúc ở đây nhé. | Let's wrap up here.`,
    chat: { voice: "uk-f2", role: "Grace, người chủ trì cuộc họp", opener: "OK everyone, let's start. Can you give us a quick update on your work?", openerVi: "Nào mọi người, bắt đầu thôi. Bạn cập nhật nhanh công việc của mình nhé?", goals: ["Cập nhật việc đang tới đâu", "Nói một khó khăn và đưa đề xuất", "Chốt việc tiếp theo kèm hạn chót"] },
  },
  "tu-vung-cong-tac": {
    title: "Hành lý chưa tới", cast: { Clerk: "us-f2", Bao: "uk-m3" },
    talk: `
Bao | Excuse me, my luggage hasn't arrived. | Xin lỗi, hành lý của tôi chưa tới.
Clerk | I'm sorry. May I see your boarding pass? | Xin lỗi anh. Cho tôi xem thẻ lên máy bay?
Bao | Here. There was a delay in Bangkok. | Đây. Chuyến bay bị trễ ở Bangkok.
Clerk | I see. Your bag is on the next flight, at six. | Tôi thấy rồi. Túi của anh ở chuyến sau, lúc sáu giờ.
Bao | Six? I have a hotel reservation in the city. | Sáu giờ? Tôi đã đặt khách sạn trong thành phố.
Clerk | We can bring it to your hotel tonight. | Tối nay chúng tôi có thể mang tới khách sạn.
Bao | Great. Can I buy a shirt and keep the receipt? | Tốt quá. Tôi mua áo rồi giữ biên lai được không?
Clerk | Yes, we pay expenses up to fifty dollars. | Được, chúng tôi trả chi phí tối đa năm mươi đô.
Bao | Good. Is there a bus to the centre? | Tốt. Có xe buýt vào trung tâm không?
Clerk | Yes, but there's a bad traffic jam now. | Có, nhưng giờ đang kẹt xe nặng.
Bao | Then I'll take the train. Is a round trip cheaper? | Vậy tôi đi tàu. Vé khứ hồi có rẻ hơn không?
Clerk | It is. You can check in at your hotel by five. | Có. Anh nhận phòng được trước năm giờ.`,
    qs: [
      ask("What is Bao's problem?", ["His bag is late.", "He lost his ticket.", "His hotel is full."], 0, "My luggage hasn't arrived."),
      ask("When will the bag arrive at the airport?", ["At five", "At six", "Tomorrow"], 1, "On the next flight, at six."),
      ask("How much will the airline pay?", ["All of his expenses", "Nothing", "Up to 50 dollars"], 2, "Expenses up to fifty dollars."),
      ask("How will Bao go to the city?", ["By train", "By bus", "By taxi"], 0, "Then I'll take the train."),
      ask("Why not the bus?", ["It's expensive.", "The traffic is bad.", "It leaves at six."], 1, "There's a bad traffic jam."),
    ],
    dich: `
Hành lý của tôi ở đâu? | Where is my luggage? | luggage không đếm được, không có -s.
Đây là thẻ lên máy bay của tôi. | Here's my boarding pass.
Chuyến bay bị trễ một tiếng. | There's a one-hour delay.
Tôi muốn nhận phòng. | I'd like to check in.
Tôi đã đặt chỗ trước. | I have a reservation.
Cho tôi xin biên lai. | Could I have a receipt, please?
Bạn đón tôi ở sân bay được không? | Can you pick me up at the airport?
Cho tôi ghế sát lối đi. | I'd like an aisle seat, please.
Chúng tôi đang bị kẹt xe. | We're stuck in a traffic jam.
Công ty có trả chi phí không? | Does the company pay expenses?`,
    chat: { voice: "us-f2", role: "Nhân viên quầy hành lý ở sân bay", opener: "Hello. How can I help you today?", openerVi: "Xin chào. Tôi giúp gì được cho bạn?", goals: ["Nói hành lý chưa tới và tả nó", "Cho biết khách sạn hoặc cách nhận lại", "Hỏi về tiền mua đồ cần dùng ngay"] },
  },
  "tu-vung-tiep-khach": {
    title: "Mời khách ăn tối", cast: { Host: "a", Kenji: "us-m3" },
    talk: `
Host | Welcome, Kenji! Have you tried Vietnamese food? | Chào mừng Kenji! Anh ăn món Việt bao giờ chưa?
Kenji | Only once. What do you recommend? | Mới một lần. Chị gợi ý món gì?
Host | This local dish is great. It's a bit spicy. | Món địa phương này rất ngon. Hơi cay một chút.
Kenji | I love spicy food, but I'm allergic to nuts. | Tôi thích đồ cay, nhưng tôi dị ứng các loại hạt.
Host | No problem, there are no nuts in it. | Không sao, món này không có hạt.
Kenji | Perfect. My colleague is vegetarian, though. | Tuyệt. Nhưng đồng nghiệp tôi ăn chay.
Host | They have good tofu. Shall we order a starter? | Ở đây có đậu phụ ngon. Mình gọi món khai vị nhé?
Kenji | Yes, please. The spring rolls look nice. | Vâng. Nem trông ngon đấy.
Host | Good choice. Cheers! Here's to our guests. | Chọn khéo đấy. Nâng ly! Chúc các vị khách.
Kenji | Cheers! You're a wonderful host. | Nâng ly! Chị tiếp khách thật chu đáo.
Host | Thank you. Oh, the bill. It's my treat. | Cảm ơn anh. À, hóa đơn. Để tôi mời.
Kenji | That's very kind. Next time in Tokyo, it's mine. | Chị tốt quá. Lần sau ở Tokyo tới lượt tôi.`,
    qs: [
      ask("What can't Kenji eat?", ["Spicy food", "Nuts", "Tofu"], 1, "I'm allergic to nuts."),
      ask("What is special about his colleague?", ["He doesn't eat meat.", "He doesn't drink.", "He is allergic to fish."], 0, "My colleague is vegetarian."),
      ask("What starter do they choose?", ["Soup", "Tofu", "Spring rolls"], 2, "The spring rolls look nice. Good choice."),
      ask("Who pays?", ["The host", "Kenji", "They share."], 0, "It's my treat."),
      ask("What does Kenji promise?", ["To cook dinner", "To pay next time in Tokyo", "To come back tomorrow"], 1, "Next time in Tokyo, it's mine."),
    ],
    dich: `
Bạn gợi ý món gì? | What do you recommend?
Món này có cay không? | Is this dish spicy?
Tôi dị ứng hải sản. | I'm allergic to seafood.
Cô ấy ăn chay. | She's vegetarian.
Đây là một món địa phương. | This is a local dish.
Mình gọi món khai vị nhé? | Shall we order a starter?
Cho chúng tôi xin hóa đơn. | Could we have the bill, please?
Hôm nay để tôi mời. | It's my treat today.
Chúng tôi có ba khách tối nay. | We have three guests tonight.
Cảm ơn bạn đã tiếp đón chu đáo. | Thank you for being a great host.`,
    chat: { voice: "us-m3", role: "Kenji, khách từ Nhật, đang ngồi ở nhà hàng với bạn", opener: "This place looks lovely! I can't read the menu, though. What's good here?", openerVi: "Chỗ này đẹp quá! Nhưng tôi không đọc được thực đơn. Ở đây món gì ngon?", goals: ["Gợi ý một món và tả nó", "Hỏi khách có dị ứng hoặc kiêng gì không", "Mời khách và đáp lại lời cảm ơn"] },
  },
  "tu-vung-tien": {
    title: "Hỏi báo giá và cách trả tiền", cast: { Son: "us-m1", Amy: "uk-f2" },
    talk: `
Amy | Hello, could you send me a quote for 200 mugs? | Xin chào, bạn gửi tôi báo giá cho 200 cái cốc nhé?
Son | Of course. A bulk order is cheaper. | Tất nhiên. Đặt số lượng lớn rẻ hơn.
Amy | Good, because our budget is small. | Tốt, vì ngân sách của chúng tôi nhỏ.
Son | I can do four dollars each. | Tôi để bốn đô một cái được.
Amy | We can't afford that. How about three fifty? | Chúng tôi không đủ tiền. Ba đô rưỡi thì sao?
Son | OK, but I need a deposit of thirty percent. | Được, nhưng tôi cần đặt cọc ba mươi phần trăm.
Amy | That's fine. Can I pay by bank transfer? | Được. Tôi chuyển khoản được không?
Son | Yes. The details are on the invoice. | Được. Thông tin có trên hóa đơn.
Amy | And if some mugs are broken? | Còn nếu vài cái bị vỡ?
Son | You'll get a refund. It's in the contract. | Bạn sẽ được hoàn tiền. Có trong hợp đồng.
Amy | Great. When is the due date? | Tuyệt. Ngày đến hạn là khi nào?
Son | The fifth of June. Please sign here. | Mùng năm tháng Sáu. Mời bạn ký ở đây.`,
    qs: [
      ask("What price do they agree on?", ["$3.50 each", "$4 each", "$3.15 each"], 0, "How about three fifty? OK."),
      ask("How much does Amy pay first?", ["Everything", "30 percent", "13 percent"], 1, "A deposit of thirty percent."),
      ask("How will she pay?", ["In cash", "By card", "By bank transfer"], 2, "Can I pay by bank transfer? Yes."),
      ask("What happens if mugs are broken?", ["She gets her money back.", "She pays more.", "Nothing"], 0, "You'll get a refund."),
      ask("When is the due date?", ["May 5th", "June 5th", "June 15th"], 1, "The fifth of June."),
    ],
    dich: `
Bạn gửi báo giá cho tôi nhé? | Could you send me a quote?
Hóa đơn đã tới hạn chưa? | Is the invoice due?
Chúng tôi cần đặt cọc. | We need a deposit.
Mức này vượt ngân sách. | This is over our budget.
Chúng tôi không đủ tiền mua cái đó. | We can't afford it.
Tôi muốn được hoàn tiền. | I'd like a refund.
Bạn đã ký hợp đồng chưa? | Have you signed the contract?
Tôi sẽ trả bằng chuyển khoản. | I'll pay by bank transfer.
Ngày đến hạn là thứ Sáu. | The due date is Friday.
Đặt số lượng lớn có được giảm giá không? | Is there a discount for a bulk order?`,
    chat: { voice: "uk-f2", role: "Amy, khách muốn đặt 200 cái cốc in logo", opener: "Hi, I need 200 mugs with our logo. How much would that be?", openerVi: "Chào bạn, tôi cần 200 cái cốc có logo công ty. Hết bao nhiêu tiền?", goals: ["Báo giá và đáp lại khi khách xin giảm", "Nói về đặt cọc hoặc cách trả tiền", "Chốt ngày đến hạn"] },
  },
  "tu-vung-khach-hang": {
    title: "Khách gọi vì máy hỏng", cast: { Agent: "a", Hill: "uk-m2" },
    talk: `
Agent | Customer service, how can I help? | Chăm sóc khách hàng nghe, tôi giúp gì được ạ?
Hill | I'd like to complain. My new kettle is faulty. | Tôi muốn phàn nàn. Ấm điện mới của tôi bị lỗi.
Agent | I'm sorry about that. What's wrong with it? | Tôi rất tiếc. Nó bị sao ạ?
Hill | It doesn't turn on. I bought it last week. | Nó không bật được. Tôi mua tuần trước.
Agent | Then it's still under warranty. | Vậy là còn bảo hành ạ.
Hill | Good. Can I have a new one? | Tốt. Đổi cái mới cho tôi được không?
Agent | Let me look into it. Sorry, it's out of stock. | Để tôi kiểm tra. Xin lỗi, mẫu đó hết hàng rồi ạ.
Hill | Oh no. So what's your policy? | Ôi. Vậy chính sách của các bạn thế nào?
Agent | We can give you a refund, or a better model. | Chúng tôi hoàn tiền, hoặc đổi mẫu tốt hơn ạ.
Hill | The better model, please. | Cho tôi mẫu tốt hơn.
Agent | I'll sort it out today. You can track it online. | Hôm nay tôi sẽ xử lý. Anh theo dõi đơn trên mạng được ạ.
Hill | Thanks. I'm very satisfied with your help. | Cảm ơn. Tôi rất hài lòng với sự giúp đỡ của bạn.`,
    qs: [
      ask("What is the problem?", ["The kettle doesn't work.", "The kettle is late.", "The colour is wrong."], 0, "It doesn't turn on."),
      ask("When did he buy it?", ["Yesterday", "Last week", "Last year"], 1, "I bought it last week."),
      ask("Why can't he have the same kettle?", ["The warranty is over.", "It's too expensive.", "There are none left."], 2, "It's out of stock."),
      ask("What does he choose?", ["A better model", "A refund", "A repair"], 0, "The better model, please."),
      ask("How does he feel at the end?", ["Angry", "Happy with the service", "Confused"], 1, "I'm very satisfied with your help."),
    ],
    dich: `
Khách phàn nàn về giá. | Customers complain about the price.
Sản phẩm này bị lỗi. | This product is faulty.
Nó còn bảo hành. | It's still under warranty.
Xin lỗi, mẫu này hết hàng rồi. | Sorry, this model is out of stock.
Bạn theo dõi đơn hàng được. | You can track your order.
Đó là một sự hiểu lầm. | It was a misunderstanding.
Xin lỗi vì sự bất tiện này. | Sorry for the inconvenience.
Tôi sẽ giải quyết ngay. | I'll sort it out right away.
Cảm ơn ý kiến của bạn. | Thank you for your feedback.
Để tôi kiểm tra vấn đề này. | Let me look into this problem.`,
    chat: { voice: "uk-m2", role: "Mr Hill, khách mua phải hàng lỗi", opener: "Hello, I bought a kettle from you last week, and it doesn't work!", openerVi: "Xin chào, tuần trước tôi mua ấm điện ở chỗ bạn, và nó không chạy!", goals: ["Xin lỗi và hỏi rõ vấn đề", "Đưa ra cách xử lý: đổi, sửa hoặc hoàn tiền", "Nói bước tiếp theo để khách yên tâm"] },
  },
  "tu-vung-nghe-nghiep": {
    title: "Phỏng vấn xin việc", cast: { Laura: "us-f3", An: "us-m2" },
    talk: `
Laura | Hi An. Tell me about your background. | Chào An. Kể tôi nghe về quá trình làm việc của bạn.
An | I started my career in a hotel five years ago. | Tôi bắt đầu sự nghiệp ở một khách sạn năm năm trước.
Laura | Why did you apply for this job? | Sao bạn ứng tuyển công việc này?
An | I want to grow, and I like your company. | Tôi muốn phát triển, và tôi thích công ty bạn.
Laura | What's your biggest strength? | Điểm mạnh nhất của bạn là gì?
An | I stay calm when guests are angry. | Tôi giữ bình tĩnh khi khách giận.
Laura | Good. Which achievement are you proud of? | Tốt. Bạn tự hào về thành tích nào?
An | I got a promotion after one year. | Tôi được thăng chức sau một năm.
Laura | Impressive! Do you have any questions? | Ấn tượng đấy! Bạn có câu hỏi nào không?
An | Yes. What are the salary and benefits? | Có ạ. Lương và phúc lợi thế nào?
Laura | I'll email you the details. We hire two people a year. | Tôi sẽ gửi chi tiết qua email. Mỗi năm chúng tôi tuyển hai người.
An | Thank you. I hope I'm a strong candidate! | Cảm ơn chị. Mong rằng tôi là một ứng viên tốt!`,
    qs: [
      ask("Where did An start working?", ["In a hotel", "In a bank", "At a school"], 0, "I started my career in a hotel."),
      ask("What is An good at?", ["Making plans", "Staying calm", "Selling things"], 1, "I stay calm when guests are angry."),
      ask("What happened after one year?", ["He resigned.", "He moved abroad.", "He got a promotion."], 2, "I got a promotion after one year."),
      ask("What does An ask about?", ["Pay and benefits", "Holidays", "The office"], 0, "What are the salary and benefits?"),
      ask("How many people do they hire each year?", ["One", "Two", "Five"], 1, "We hire two people a year."),
    ],
    dich: `
Tôi muốn ứng tuyển công việc này. | I'd like to apply for this job.
Cô ấy là một ứng viên tốt. | She's a good candidate.
Lương khoảng bao nhiêu? | What's the salary range?
Phúc lợi có những gì? | What benefits do you offer?
Điểm mạnh của tôi là làm việc nhóm. | My strength is teamwork.
Tháng trước tôi được thăng chức. | I got a promotion last month.
Tôi muốn xin tăng lương. | I'd like to ask for a pay rise.
Anh ấy đã xin nghỉ việc. | He resigned.
Chúng tôi muốn tuyển một kế toán. | We want to hire an accountant.
Tôi tự hào về thành tích này. | I'm proud of this achievement.`,
    chat: { voice: "us-f3", role: "Laura, người phỏng vấn bạn", opener: "Thanks for coming in today. So, tell me a little about yourself.", openerVi: "Cảm ơn bạn đã tới hôm nay. Bạn giới thiệu đôi chút về mình nhé.", goals: ["Giới thiệu quá trình học tập, làm việc", "Nói một điểm mạnh kèm ví dụ thật", "Hỏi lại người phỏng vấn một câu"] },
  },
};
