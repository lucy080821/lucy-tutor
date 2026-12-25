// Nội dung IELTS Speaking Part 1: 42 chủ đề. Câu trả lời mẫu tự viết theo bối cảnh Việt Nam.
// Tên/thứ tự chủ đề ở ielts.ts. Sửa xong chạy: node scripts/checkSpeaking.mjs
// vocab: cụm từ phải có nguyên văn trong 1 câu mẫu Band 7+ (trang tự tô đậm). more: câu hỏi thêm, không có câu mẫu.
import type { Voice } from "./voices";

export type IeltsQuestion = { q: string; vi: string; b6: string; b7: string };
export type IeltsTopicContent = { tip: string; vocab: { en: string; vi: string }[]; questions: IeltsQuestion[]; more: { q: string; vi: string }[] };

const t = (tip: string, vocab: [string, string][], questions: [string, string, string, string][], more: [string, string][]): IeltsTopicContent => ({
  tip,
  vocab: vocab.map(([en, vi]) => ({ en, vi })),
  questions: questions.map(([q, vi, b6, b7]) => ({ q, vi, b6, b7 })),
  more: more.map(([q, vi]) => ({ q, vi })),
});

export const IELTS_PART1: Record<string, IeltsTopicContent> = {
  // ───────────── Module 1 ─────────────
  "part-1/names": t(
    "Nói nghĩa của tên thì dùng \"It means...\", đừng nói \"My name is mean...\".",
    [["was named after", "được đặt theo tên của"], ["have a nice ring to it", "nghe hay, êm tai"], ["part of who I am", "một phần con người tôi"], ["a lot of paperwork", "nhiều giấy tờ thủ tục"], ["have the final say", "là người quyết định cuối cùng"], ["live up to", "sống xứng đáng với"]],
    [
      ["Who gave you your name?", "Ai đặt tên cho bạn?", "My father gave me my name. He chose it before I was born because he liked the meaning.", "It was my grandfather, actually. In my family the oldest person usually gets to choose, and I was named after a river near his village."],
      ["Does your name have a special meaning?", "Tên bạn có ý nghĩa gì đặc biệt không?", "Yes, it does. My name is Minh, and it means bright. My parents wanted me to be a smart person.", "Yes, it does. Minh means bright or clear, so I think my parents were hoping for a clever child. It's quite a lot to live up to, especially during exams!"],
      ["Do you like your name?", "Bạn có thích tên mình không?", "Yes, I like it because it is short and easy to remember. Foreign people can say it easily too.", "I do now, although I found it a bit plain when I was younger. My first and middle names together have a nice ring to it, and foreigners rarely get it wrong."],
      ["Would you ever change your name?", "Bạn có bao giờ muốn đổi tên không?", "No, I would not. My parents chose it for me, so it is important to me. Also, changing a name takes a lot of time.", "I don't think so. It's part of who I am by now, and my parents would probably be hurt. Besides, there'd be a lot of paperwork, from my ID card to my bank account."],
      ["Who usually names babies in your country?", "Ở nước bạn ai thường đặt tên cho em bé?", "Usually the parents choose the name. Sometimes they ask the grandparents for ideas.", "It's normally the parents, but grandparents often have the final say. Many families also avoid using the name of an older relative, because that's seen as disrespectful."],
    ],
    [["Are names important to people in your country?", "Tên có quan trọng với người ở nước bạn không?"], ["Is it easy to change your name in your country?", "Ở nước bạn đổi tên có dễ không?"], ["Are there any traditions about naming children in your country?", "Nước bạn có phong tục đặt tên con nào không?"], ["Which names are common in your hometown?", "Tên nào phổ biến ở quê bạn?"]],
  ),
  "part-1/work-and-study": t(
    "Nói \"I work as an accountant\" hoặc \"I'm studying marketing\". Đừng quên \"an/a\" trước nghề nghiệp.",
    [["in my final year", "đang học năm cuối"], ["looks good on a CV", "làm đẹp hồ sơ xin việc"], ["hands-on", "thực hành, trực tiếp làm"], ["had a good reputation for", "có tiếng tốt về"], ["keeps me on my toes", "khiến tôi luôn phải nhanh nhạy"], ["in demand", "đang được săn đón"]],
    [
      ["Do you work or are you a student?", "Bạn đi làm hay đi học?", "I am a student. I study business at a university in Ho Chi Minh City, and I am in my third year.", "I'm a student, in my final year of a business degree. I also do an internship two days a week, so I suppose I'm halfway between the two."],
      ["Why did you choose that subject or job?", "Vì sao bạn chọn ngành hoặc nghề đó?", "I chose it because I like working with people. I also think it is easy to find a job after I graduate.", "To be honest, I picked it because marketing graduates are in demand. But once I started, I found I really enjoyed working out why people buy things."],
      ["What do you like most about your studies or job?", "Bạn thích nhất điều gì ở việc học hoặc công việc?", "I like the group projects most. We can share ideas, and it is more interesting than listening to the teacher.", "The hands-on projects, definitely. Last term we ran a campaign for a real coffee shop, and the owner changes his mind constantly, which keeps me on my toes."],
      ["What are the most popular subjects in your country?", "Ngành học nào phổ biến nhất ở nước bạn?", "I think business and information technology are very popular. Many students want a good salary, so they choose these subjects.", "I'd say business and IT, mainly because parents see them as a safe choice. Languages are popular too, since a degree with good English looks good on a CV."],
      ["Why did you choose your university or company?", "Vì sao bạn chọn trường hoặc công ty đó?", "I chose it because it is near my home and the fee is not too high. My cousin also studied there.", "Partly because it was close to home, but mostly because it had a good reputation for teaching in English. A friend who'd studied there recommended it as well."],
    ],
    [["What would you like to do in the future?", "Sau này bạn muốn làm gì?"], ["Which class did you enjoy most at school?", "Hồi đi học bạn thích môn nào nhất?"], ["Do you prefer to study or work in the morning or in the evening?", "Bạn thích học hoặc làm việc buổi sáng hay buổi tối?"]],
  ),
  "part-1/hometown": t(
    "Quê ở đâu thì nói \"I'm from...\" hoặc \"I grew up in...\". \"My hometown is in Nghe An\", nhớ có \"in\".",
    [["born and raised", "sinh ra và lớn lên"], ["laid-back", "thong thả, thoải mái"], ["a stone's throw from", "rất gần, sát bên"], ["gets packed", "đông nghẹt"], ["settle down", "ổn định cuộc sống"], ["job opportunities", "cơ hội việc làm"]],
    [
      ["Where is your hometown?", "Quê bạn ở đâu?", "My hometown is Quy Nhon. It is a city by the sea in the central part of Vietnam.", "I'm from Quy Nhon, a coastal city in central Vietnam. I was born and raised there, and I only left when I started university."],
      ["Is it a big city or a small town?", "Đó là thành phố lớn hay thị trấn nhỏ?", "It is a medium city. It is not as busy as Ho Chi Minh City, but it has everything we need.", "It's somewhere in between. It has shopping centres and a university, but it's still pretty laid-back, and you can cross it by motorbike in about twenty minutes."],
      ["What do you like most about your hometown?", "Bạn thích nhất điều gì ở quê mình?", "I like the beach most. I can go swimming after work, and the seafood is fresh and cheap.", "The beach, without a doubt. My parents' house is a stone's throw from the sea, so I grew up swimming before school. The seafood is hard to beat as well."],
      ["Is there anything you don't like about it?", "Có điều gì bạn không thích ở đó không?", "Yes. In summer there are too many tourists, so the streets are crowded and food is more expensive.", "Well, in summer the seafront gets packed with tourists, and prices go up. There also aren't many job opportunities, which is why a lot of young people move away."],
      ["Do you think you will live there in the future?", "Bạn có nghĩ sau này sẽ sống ở đó không?", "Maybe yes. I want to work in a big city first, and then I will go back to live near my parents.", "Possibly, but not straight away. I'd like to build a career in a bigger city first. Once I'm ready to settle down, though, I can easily picture myself moving back."],
    ],
    [["How long have you lived there?", "Bạn sống ở đó bao lâu rồi?"], ["Can you describe your hometown a little?", "Bạn mô tả quê mình một chút được không?"], ["Has your hometown changed much in recent years?", "Quê bạn mấy năm nay có thay đổi nhiều không?"], ["Is it a good place for tourists to visit?", "Đó có phải nơi đáng để khách du lịch ghé không?"]],
  ),
  "part-1/home": t(
    "Nhà ống là \"a tube house\" hoặc \"a narrow terraced house\". Tầng trệt kiểu Anh là \"ground floor\", tầng 2 mới là \"first floor\".",
    [["gets plenty of natural light", "có nhiều ánh sáng tự nhiên"], ["on the outskirts of", "ở vùng ven của"], ["the heart of the house", "nơi quan trọng, ấm cúng nhất nhà"], ["have a place of my own", "có nhà riêng"], ["within walking distance", "đi bộ là tới"], ["get on well with", "hợp, hoà thuận với"]],
    [
      ["Do you live in a house or a flat?", "Bạn ở nhà riêng hay căn hộ?", "I live in a small flat on the seventh floor. It has two bedrooms, a kitchen and a balcony.", "I live in a two-bedroom flat on the outskirts of Hanoi. It isn't huge, but it's on the seventh floor, so it's quiet and it gets plenty of natural light."],
      ["Who do you live with?", "Bạn sống với ai?", "I live with my parents and my younger sister. We have lived together since I was born.", "I share it with my older sister. Luckily we get on well with each other, although we do argue about whose turn it is to wash up."],
      ["Which room do you like most in your home?", "Bạn thích phòng nào nhất trong nhà?", "I like my bedroom because it is quiet. I can read books or listen to music there after work.", "Probably the kitchen. It's really the heart of the house, because that's where everyone ends up chatting in the evening while someone's cooking."],
      ["Is the transport near your home good?", "Đi lại gần nhà bạn có thuận tiện không?", "Yes, it is quite good. There is a bus stop near my house, and I can go to the centre in thirty minutes.", "It's not bad. There's a bus stop and a metro station within walking distance, so I don't need my motorbike every day, which saves me a lot of stress."],
      ["Do you plan to live there for a long time?", "Bạn định ở đó lâu dài không?", "No, I don't think so. When I have more money, I want to move to a bigger place near my office.", "Only for another year or two. I'd love to have a place of my own eventually, but with house prices as they are, renting makes more sense for now."],
    ],
    [["How long have you lived there?", "Bạn ở đó bao lâu rồi?"], ["What do you usually do at home?", "Ở nhà bạn thường làm gì?"], ["Can you describe your bedroom?", "Bạn mô tả phòng ngủ của mình được không?"], ["Would you prefer to live in a house or a flat?", "Bạn thích ở nhà riêng hay căn hộ hơn?"], ["What would you like to change about your home?", "Bạn muốn thay đổi điều gì ở nhà mình?"]],
  ),
  "part-1/weather": t(
    "Dùng tính từ: \"It's humid\", \"It's rainy\". Mưa to là \"heavy rain\", không nói \"big rain\".",
    [["boiling hot", "nóng như thiêu"], ["pours down", "mưa như trút"], ["lifts my mood", "làm tôi vui lên"], ["get soaked", "bị ướt sũng"], ["drains my energy", "làm tôi mệt lả"], ["four distinct seasons", "bốn mùa rõ rệt"]],
    [
      ["What's the weather like in your hometown?", "Thời tiết quê bạn thế nào?", "It is hot most of the year. There are two seasons, the dry season and the rainy season.", "It's boiling hot from March to May, and then the rainy season begins. In the afternoon it often pours down for an hour, and then the sun comes straight back out."],
      ["What kind of weather do you like best?", "Bạn thích kiểu thời tiết nào nhất?", "I like cool and sunny weather. I can go outside with my friends and I don't feel tired.", "Cool, dry days with a bit of sunshine. We only get a few weeks like that around December, but it really lifts my mood and I feel like being outdoors."],
      ["Does the weather affect what you do?", "Thời tiết có ảnh hưởng tới việc bạn làm không?", "Yes, it does. When it rains, I don't go out because I travel by motorbike. I stay at home and watch films.", "Definitely, because I get around by motorbike. If I forget my raincoat, I get soaked. And when it's really hot, it drains my energy, so I do very little after lunch."],
      ["Do you often check the weather forecast?", "Bạn có hay xem dự báo thời tiết không?", "Yes, I check it on my phone every morning. Then I know if I should bring a raincoat.", "In the rainy season, yes. I have a quick look at an app before I leave the house, though it's wrong often enough that I keep a raincoat with me anyway."],
      ["Would you prefer a place with one season or with different seasons?", "Bạn thích nơi chỉ có một mùa hay nhiều mùa?", "I prefer different seasons. It is more interesting because I can wear different clothes and see different views.", "I'd go for four distinct seasons. I've lived in the south all my life, where it's warm all year round, and I'd love to see leaves change colour or wake up to snow."],
    ],
    [["What's the weather like today?", "Hôm nay thời tiết thế nào?"], ["Do you like rainy days?", "Bạn có thích ngày mưa không?"], ["Has the weather in your country changed in recent years?", "Thời tiết nước bạn mấy năm nay có thay đổi không?"], ["How do you feel when the sky is cloudy?", "Bạn thấy thế nào khi trời nhiều mây?"], ["Have you ever seen snow?", "Bạn đã bao giờ thấy tuyết chưa?"], ["What did you do the last time the weather was good?", "Lần gần nhất trời đẹp bạn đã làm gì?"]],
  ),
  "part-1/countryside": t(
    "Nói \"in the countryside\", luôn có \"the\". Đừng nói \"in countryside\".",
    [["a slower pace of life", "nhịp sống chậm hơn"], ["get away from it all", "tránh xa mọi thứ, nghỉ ngơi"], ["keep an eye on", "để mắt, trông giúp"], ["a tight-knit community", "cộng đồng gắn bó"], ["on my doorstep", "ngay sát nhà tôi"], ["grow their own vegetables", "tự trồng rau"]],
    [
      ["Do you often go to the countryside?", "Bạn có hay về miền quê không?", "Not very often. I go there two or three times a year to visit my grandparents, usually at Tet.", "Not as often as I'd like. I go back to my grandparents' village a few times a year, mainly when I need to get away from it all for a weekend."],
      ["Would you like to live in the countryside in the future?", "Sau này bạn có muốn sống ở miền quê không?", "Yes, but only when I am old. Now I need to work in the city because there are more jobs.", "When I retire, perhaps. I like the idea of a slower pace of life, but right now I'd miss having shops, cafés and my friends on my doorstep."],
      ["What do people in the countryside like to do?", "Người ở miền quê thích làm gì?", "They work on the farm in the day. In the evening they visit their neighbours, drink tea and talk.", "In my grandparents' village, people get up very early, and most of them grow their own vegetables. In the evening they sit outside, drink tea and catch up with the neighbours."],
      ["What are the good things about living there?", "Sống ở đó có gì hay?", "The air is clean and it is quiet. Food is also cheaper and fresher than in the city.", "The air's cleaner, of course, but for me it's the people. It's a tight-knit community, so neighbours keep an eye on each other's children and share whatever they've picked that day."],
      ["How is life in the city different from life in the countryside?", "Cuộc sống ở thành phố khác miền quê thế nào?", "Life in the city is faster and more expensive. In the countryside people have more free time, but there are fewer hospitals and schools.", "City life is more convenient, but it's also rushed and noisy. In the countryside you have more space and time, although getting to a good hospital can take hours."],
    ],
    [["Did you spend time in the countryside as a child?", "Hồi nhỏ bạn có hay ở miền quê không?"], ["Why do some people move from the countryside to the city?", "Vì sao một số người chuyển từ quê lên thành phố?"]],
  ),
  "part-1/holidays": t(
    "Tết là \"Lunar New Year\" hoặc \"Tet\". Nói thêm một câu giải thích vì giám khảo có thể chưa biết.",
    [["get together", "tụ họp"], ["from all over the country", "từ khắp cả nước"], ["recharge my batteries", "nạp lại năng lượng"], ["took advantage of", "tận dụng"], ["the run-up to", "thời gian ngay trước"], ["quality time", "thời gian ý nghĩa bên nhau"]],
    [
      ["What public holidays do you have in your country?", "Nước bạn có những ngày lễ nào?", "The biggest one is Tet, the Lunar New Year. We also have National Day on the second of September.", "The main one is Tet, our Lunar New Year, when everything closes for about a week. Then there's Reunification Day on the thirtieth of April and National Day in September."],
      ["Which holiday do you like most?", "Bạn thích ngày lễ nào nhất?", "I like Tet most because all my family come home. We cook traditional food and children get lucky money.", "Tet, easily. My relatives come back from all over the country, and it's the only time we all get together. I even enjoy the run-up to it, when the flower markets open."],
      ["What did you do during the last public holiday?", "Ngày lễ gần nhất bạn làm gì?", "I went to Da Lat with my friends for three days. We visited a waterfall and drank a lot of coffee.", "I stayed at home, actually. Everyone else goes away, so I took advantage of the empty streets and cycled around the city, which is impossible on a normal day."],
      ["Do people in your country celebrate Christmas?", "Người nước bạn có đón Giáng sinh không?", "Yes, some people do. It is not a public holiday, but young people like to go out and take photos.", "Yes, though it isn't a public holiday. Catholic families go to church, while for most young people it's more an excuse to go out, see the lights and take photos."],
      ["Do you think public holidays are important?", "Bạn có nghĩ ngày lễ là quan trọng không?", "Yes, because people work hard and they need to rest. Holidays also help families spend time together.", "I do. I need them to recharge my batteries, but it's more than that. A lot of people work far from home, so holidays may be the only quality time they have with their parents."],
    ],
    [["What do people usually do on public holidays?", "Mọi người thường làm gì vào ngày lễ?"], ["What would you like to do on the next public holiday?", "Ngày lễ tới bạn muốn làm gì?"], ["Should there be more public holidays in your country?", "Nước bạn có nên thêm ngày lễ không?"]],
  ),

  // ───────────── Module 2 ─────────────
  "part-1/friends": t(
    "Kết bạn là \"make friends\", luôn có \"s\". Bạn thân là \"a close friend\".",
    [["go back a long way", "quen nhau lâu năm"], ["keeps in touch", "giữ liên lạc"], ["there for me", "ở bên khi tôi cần"], ["a sense of humour", "khiếu hài hước"], ["drift apart", "dần xa nhau"], ["on the same wavelength", "cùng suy nghĩ, rất hợp nhau"]],
    [
      ["Do you have a lot of friends?", "Bạn có nhiều bạn không?", "Not many. I have about three close friends, and we have known each other since high school.", "I know plenty of people, but only three or four are close friends. We go back a long way, since secondary school, so we can talk about anything."],
      ["What makes a good friend?", "Thế nào là một người bạn tốt?", "I think a good friend is honest and kind. They listen to you when you have problems.", "Someone who's honest with you, even when it's awkward. My best friend is always there for me when things go wrong, and it helps that she has a sense of humour too."],
      ["How do you stay in contact with old friends?", "Bạn giữ liên lạc với bạn cũ bằng cách nào?", "We have a group chat on Zalo. We send messages every day, and we meet when we go home at Tet.", "Mostly through a group chat, where we send each other silly photos. It's easy to drift apart when you live in different cities, so we also try to meet at least twice a year."],
      ["Do you prefer to spend time with one friend or a group?", "Bạn thích đi với một người bạn hay một nhóm?", "I prefer one or two friends. In a big group I don't talk much because I am quite shy.", "One or two friends, I'd say. In a big group the conversation stays on the surface, whereas with someone who's on the same wavelength you can really talk."],
      ["Are your friends similar to you?", "Bạn bè có giống bạn không?", "Some of them are similar. We like the same music, but my best friend is more active than me.", "In some ways. We laugh at the same things, but my closest friend is far more outgoing. She keeps in touch with everybody, while I need reminding to reply to messages."],
    ],
    [["How did you meet your best friend?", "Bạn gặp bạn thân nhất thế nào?"], ["Is it easy for you to make new friends?", "Bạn có dễ kết bạn mới không?"], ["Do you think online friends can be real friends?", "Bạn có nghĩ bạn trên mạng có thể là bạn thật không?"]],
  ),
  "part-1/going-out-with-friends": t(
    "\"Hang out with friends\" là đi chơi với bạn. Đừng nói \"go play with friends\" vì nghe như trẻ con.",
    [["hang out", "đi chơi, tụ tập"], ["catch up", "hỏi chuyện, cập nhật tin tức"], ["split the bill", "chia tiền"], ["last-minute", "phút chót"], ["a change of scenery", "đổi không khí"], ["the more the merrier", "càng đông càng vui"]],
    [
      ["How often do you go out with friends?", "Bạn đi chơi với bạn bè thường xuyên thế nào?", "I go out with my friends about once a week, usually on Saturday evening. On weekdays we are too busy.", "About once a week, usually on a Friday night. We used to hang out almost every day at university, but now that we're all working it takes some planning."],
      ["Who do you usually go out with?", "Bạn thường đi với ai?", "I usually go out with my old classmates. We work in the same city, so it is easy to meet.", "Mostly two friends from my old class. Our offices are quite close, so we can catch up over dinner without anyone having to travel too far."],
      ["Where do you like to go together?", "Các bạn thích đi đâu?", "We like to go to a coffee shop because we can sit there for a long time. Sometimes we go to the cinema.", "Usually a pavement café or somewhere that does good noodles, and then we split the bill. Every couple of months we go to the beach for a change of scenery."],
      ["Do you prefer going out with a big group or just a few friends?", "Bạn thích đi nhóm đông hay chỉ vài người?", "I prefer a small group. It is easier to choose a place and everyone can talk.", "It depends on the occasion. For karaoke, the more the merrier. But if I just want a proper conversation, three people is ideal."],
      ["Do you plan things with your friends in advance?", "Bạn có lên kế hoạch trước với bạn bè không?", "Sometimes. If we want to travel, we plan early. For coffee, we just send a message on the same day.", "Hardly ever. Most of our plans are last-minute. Someone sends a message at six, and by seven we're all sitting in a café. Trips are the only thing we organise properly."],
    ],
    [["What did you do the last time you went out with friends?", "Lần gần nhất đi chơi với bạn bạn đã làm gì?"], ["Do you prefer to go out or stay in with friends?", "Bạn thích ra ngoài hay ở nhà với bạn bè?"]],
  ),
  "part-1/helping-others": t(
    "\"Help somebody do something\" hoặc \"help somebody with something\". Không nói \"help for me\".",
    [["give someone a hand", "giúp ai một tay"], ["lead by example", "làm gương"], ["go out of my way", "cố công, chịu phiền"], ["turned him down", "từ chối anh ấy"], ["it's rewarding", "thấy đáng, thấy vui"], ["in return", "đổi lại"]],
    [
      ["Do you like helping other people?", "Bạn có thích giúp đỡ người khác không?", "Yes, I do. When I help someone, I feel happy, and maybe they will help me later.", "Yes, as long as I can actually be useful. I wouldn't say I always go out of my way, but it's rewarding to see that you've made somebody's day a bit easier."],
      ["When did you last help someone?", "Lần gần nhất bạn giúp ai là khi nào?", "Yesterday I helped my neighbour. She had many bags, so I carried them to her flat.", "Just yesterday, actually. My neighbour couldn't start her motorbike and she'd simply run out of petrol, so I went to get some for her. It costs nothing to give someone a hand with things like that."],
      ["Did your parents teach you to help others?", "Bố mẹ có dạy bạn giúp đỡ người khác không?", "Yes. My mother always told me to help old people and to share things with my sister.", "They did, but they tended to lead by example rather than give lectures. My mum still cooks extra food for an elderly man who lives alone on our street."],
      ["Have you ever refused to help someone?", "Bạn đã bao giờ từ chối giúp ai chưa?", "Yes. A classmate asked me to do his homework. I said no because it was not good for him.", "Yes, once. A classmate wanted me to write his essay for him, and I turned him down. I offered to explain the topic instead, but he wasn't very keen on that."],
      ["Do you find it easy to ask for help?", "Bạn có dễ mở lời nhờ giúp đỡ không?", "Not really. I don't want to bother people, so I try to do it by myself first.", "Not really. I worry about being a nuisance, so I tend to struggle on by myself. When I do ask, I like to do something in return, even if it's just buying them a coffee."],
    ],
    [["Would you like to do volunteer work in the future?", "Sau này bạn có muốn làm tình nguyện không?"], ["Do people in your area help each other?", "Người ở khu bạn có giúp nhau không?"]],
  ),
  "part-1/teachers": t(
    "Kể thầy cô cũ thì dùng quá khứ: \"She was strict\". Chỉ dùng hiện tại nếu bây giờ vẫn học.",
    [["strict but fair", "nghiêm nhưng công bằng"], ["brought the subject to life", "làm môn học sinh động"], ["believed in me", "tin tưởng tôi"], ["have the patience", "có đủ kiên nhẫn"], ["looked up to", "ngưỡng mộ, kính trọng"], ["fell behind", "bị tụt lại"]],
    [
      ["Do you have a favourite teacher?", "Bạn có giáo viên yêu thích không?", "Yes. My favourite teacher was Ms Hoa. She taught me English in high school.", "Yes, my secondary school literature teacher, Ms Hoa. She was strict but fair, and the whole class looked up to her."],
      ["Why did you like this teacher?", "Vì sao bạn thích thầy cô đó?", "I liked her because her lessons were fun. She told us stories, and she never shouted at students.", "She really brought the subject to life. Instead of making us copy from the board, she had us act out scenes, and I still remember some of the lines today."],
      ["How did this teacher help you?", "Thầy cô đó đã giúp bạn thế nào?", "I was bad at speaking, so she practised with me after class. Then I got better marks.", "When I fell behind after being ill, she stayed after class to go over what I'd missed. More than anything, she believed in me at a time when I didn't."],
      ["Would you like to be a teacher?", "Bạn có muốn làm giáo viên không?", "No, I don't think so. Teaching is hard work, and I am nervous in front of many people.", "I don't think I have the patience for it, to be honest. I enjoy explaining things to one person, but managing forty teenagers is a completely different skill."],
      ["What makes a good teacher?", "Thế nào là một giáo viên giỏi?", "A good teacher explains things clearly and is friendly. They should know every student in the class.", "Knowing the subject isn't enough. I think a good teacher notices who's lost and finds another way to explain it, without making that student feel stupid."],
    ],
    [["Are you still in contact with any of your old teachers?", "Bạn còn liên lạc với thầy cô cũ nào không?"], ["Do you prefer strict teachers or relaxed ones?", "Bạn thích thầy cô nghiêm hay thoải mái?"]],
  ),
  "part-1/teamwork": t(
    "\"Work with a team\" hoặc \"work in a team\". Làm một mình là \"work on my own\".",
    [["pull their weight", "làm tròn phần việc của mình"], ["bounce ideas off", "trao đổi ý tưởng với"], ["met the deadline", "kịp hạn chót"], ["take the lead", "đứng ra dẫn dắt"], ["get distracted", "bị xao nhãng"], ["clear communication", "trao đổi rõ ràng"]],
    [
      ["When did you last work in a team?", "Lần gần nhất bạn làm việc nhóm là khi nào?", "Last month I did a project with four classmates. We made a presentation about tourism.", "Last month, for a university project on local tourism. There were five of us, and we met the deadline with about ten minutes to spare."],
      ["Do you prefer working alone or with others?", "Bạn thích làm một mình hay với người khác?", "I prefer working with others because we can share ideas. But for writing, I like to be alone.", "It depends on the task. If I'm writing, I need to be alone, or I get distracted. But when I'm stuck, it really helps to have someone to bounce ideas off."],
      ["What is the most important thing in teamwork?", "Điều quan trọng nhất khi làm việc nhóm là gì?", "I think communication is the most important. If people don't talk, they may do the same work twice.", "For me it's clear communication, so nobody does the same job twice. After that, it's trusting everyone to pull their weight without being chased."],
      ["Do you like being the leader?", "Bạn có thích làm trưởng nhóm không?", "Sometimes. If I know the topic well, I can be the leader. If not, I like to support other people.", "I don't mind, but I don't look for it. I'll take the lead if nobody else wants to, although I'm more comfortable organising things in the background."],
      ["Have you ever had a problem in a team?", "Bạn từng gặp rắc rối khi làm nhóm chưa?", "Yes. One person in my group didn't do his part, so we had to do it for him. We were quite angry.", "Yes, one member simply stopped answering messages. We ended up sharing his part between us, and since then I always agree on small deadlines from the beginning."],
    ],
    [["Did you do much group work at school?", "Hồi đi học bạn có hay làm nhóm không?"], ["What do you do if someone in the team disagrees with you?", "Bạn làm gì khi có người trong nhóm không đồng ý?"]],
  ),
  "part-1/being-alone": t(
    "\"Alone\" là ở một mình, \"lonely\" là thấy cô đơn. Hai từ khác nghĩa, đừng lẫn.",
    [["my own company", "ở một mình với chính mình"], ["clear my head", "cho đầu óc thư thái"], ["wind down", "thư giãn dần"], ["peace and quiet", "sự yên tĩnh"], ["had the place to myself", "có cả căn nhà cho riêng mình"], ["strike a balance", "giữ cân bằng"]],
    [
      ["Do you like being alone?", "Bạn có thích ở một mình không?", "Yes, sometimes. After a busy day, I like to be alone in my room and relax.", "Yes, I'm quite happy in my own company. I talk to customers all day, so by the evening I'm ready for some peace and quiet."],
      ["What do you do when you are alone?", "Khi một mình bạn làm gì?", "I listen to music, read comics or cook something simple. I don't feel bored.", "Nothing very exciting. I cook, listen to podcasts and water my plants. If I need to clear my head, I go for a walk without my phone."],
      ["When was the last time you spent time alone?", "Lần gần nhất bạn ở một mình là khi nào?", "Last Sunday. My family went to my uncle's house, but I stayed at home to study.", "Last weekend, when my flatmates went back to their hometowns. I had the place to myself for two days, and I barely spoke to anyone. It was lovely."],
      ["Do you prefer spending time alone or with friends?", "Bạn thích ở một mình hay với bạn bè hơn?", "I like both. I meet my friends on Saturday, and on Sunday I stay at home by myself.", "I try to strike a balance. I'd get lonely if I never saw anyone, but after two evenings out in a row I need one at home to wind down."],
      ["Did you like being alone when you were a child?", "Hồi nhỏ bạn có thích ở một mình không?", "No, I was afraid of being alone, especially at night. I always wanted to be with my mother.", "Not at all. I hated it, particularly in the dark. I shared a room with my brother until I was twelve, so I never really got used to it."],
    ],
    [["Would you like to live alone?", "Bạn có muốn sống một mình không?"], ["Is it good for people to spend time alone?", "Ở một mình có tốt không?"], ["Would you travel alone?", "Bạn có đi du lịch một mình không?"]],
  ),
  "part-1/social-media": t(
    "\"On Facebook\", \"on social media\" đi với \"on\", không phải \"in\".",
    [["scrolling through", "lướt xem"], ["lose track of time", "quên cả thời gian"], ["take everything at face value", "tin ngay những gì thấy"], ["a double-edged sword", "con dao hai lưỡi"], ["have a lot in common", "có nhiều điểm chung"], ["cut down on", "giảm bớt"]],
    [
      ["Which social media sites do you use?", "Bạn dùng mạng xã hội nào?", "I use Facebook and Zalo to talk with my friends. I also watch short videos on TikTok.", "Mainly Facebook and Zalo, because that's where everyone I know is. I've got TikTok too, but I try not to open it before bed, or I lose track of time."],
      ["How much time do you spend on social media?", "Bạn dành bao nhiêu thời gian cho mạng xã hội?", "I spend about two hours a day. I know it is too much, but I use it when I am bored.", "More than I'd like to admit, probably two hours a day. Most of that is just scrolling through videos on the bus, so I'm trying to cut down on it."],
      ["Are you a sociable person?", "Bạn có phải người hoà đồng không?", "I think so. I like meeting new people, but I need some time before I talk a lot.", "Once I get to know people, yes. I'm fairly quiet at first, but if we have a lot in common, you'll have trouble getting me to stop talking."],
      ["Have you made friends online?", "Bạn có kết bạn qua mạng không?", "Yes. I met a friend in an English group on Facebook. Now we practise speaking together every week.", "Yes, one. We were both in an online group for learning English and started practising together. We've since met in person, and she's one of my closest friends."],
      ["Do you think social media is good for people?", "Bạn có nghĩ mạng xã hội tốt cho mọi người không?", "It has good and bad points. It helps us keep contact, but some news is not true.", "It's a double-edged sword. It keeps me close to friends abroad, but there's a lot of false information, so you can't take everything at face value."],
    ],
    [["What kinds of people do you follow online?", "Bạn theo dõi kiểu người nào trên mạng?"], ["Do you post a lot of photos?", "Bạn có đăng nhiều ảnh không?"], ["Could you live without social media for a week?", "Bạn có thể sống một tuần không mạng xã hội không?"]],
  ),

  // ───────────── Module 3 ─────────────
  "part-1/being-on-time": t(
    "\"On time\" là đúng giờ, \"in time\" là kịp lúc. Đến trễ 10 phút: \"ten minutes late\".",
    [["stuck in traffic", "kẹt xe"], ["keep people waiting", "để người khác chờ"], ["let them know", "báo cho họ biết"], ["time flies", "thời gian trôi nhanh"], ["cut it fine", "tính giờ sát nút"], ["common courtesy", "phép lịch sự tối thiểu"]],
    [
      ["Is it important to you to be on time?", "Đúng giờ có quan trọng với bạn không?", "Yes, it is. If I am late, other people have to wait for me, and it is not polite.", "Yes, very. I see it as common courtesy, because if you keep people waiting, you're basically saying your time matters more than theirs."],
      ["How do you feel when other people are late?", "Bạn thấy thế nào khi người khác đến trễ?", "I feel a little angry, but if they have a good reason, it is OK. In my city there are many traffic jams.", "It depends on the reason. If they're stuck in traffic and they let me know, that's fine. What annoys me is sitting there for half an hour without a message."],
      ["Are you often late?", "Bạn có hay trễ không?", "No, I am not. I usually leave home early. But sometimes I am late when it rains.", "Not often, but I do cut it fine. I always think I can get ready in ten minutes, and then I spend five of them looking for my keys."],
      ["What do you do when you know you will be late?", "Khi biết mình sẽ trễ bạn làm gì?", "I call or send a message to the person. I say sorry and tell them when I will come.", "I send a message straight away to let them know, and I give them an honest time. Saying five minutes when you mean twenty only makes it worse."],
      ["When does time seem to go fast for you?", "Khi nào bạn thấy thời gian trôi nhanh?", "Time goes fast when I play games or talk with friends. It goes slowly when I am in a boring class.", "Whenever I'm absorbed in something. Time flies when I'm cooking for friends, for example, but the last half hour of a Friday at work feels endless."],
    ],
    [["Do you wear a watch?", "Bạn có đeo đồng hồ không?"], ["How could you be more punctual?", "Làm sao để bạn đúng giờ hơn?"], ["If you could go back in time, what would you do differently?", "Nếu quay lại quá khứ, bạn sẽ làm gì khác đi?"]],
  ),
  "part-1/sleep": t(
    "\"Go to bed\" là lên giường, \"fall asleep\" là ngủ thiếp đi. Ngủ ngon: \"sleep well\", không phải \"sleep good\".",
    [["a light sleeper", "người ngủ không sâu"], ["toss and turn", "trằn trọc"], ["a night owl", "cú đêm"], ["a power nap", "giấc ngủ ngắn lấy sức"], ["have a lie-in", "ngủ nướng"], ["drop off", "thiếp đi"]],
    [
      ["How many hours do you sleep a night?", "Mỗi đêm bạn ngủ mấy tiếng?", "I usually sleep about seven hours. I go to bed at eleven and get up at six.", "Around six and a half on weekdays. It isn't really enough, so I usually have a lie-in on Sunday to make up for it."],
      ["Do you like getting up early?", "Bạn có thích dậy sớm không?", "No, I don't. I feel tired in the morning, but I have to get up early for work.", "Not in the slightest. I'm a night owl, so I do my best work after nine in the evening. Getting up at six takes three alarms and a strong coffee."],
      ["Do you take a nap during the day?", "Ban ngày bạn có ngủ trưa không?", "Yes. In Vietnam many people sleep after lunch. I sleep for twenty minutes at my office.", "Yes, it's completely normal here. Most of my office turns the lights off after lunch, and even a power nap of fifteen minutes makes a big difference."],
      ["Can you sleep in a noisy place?", "Bạn có ngủ được ở nơi ồn ào không?", "No, I can't. I need a quiet and dark room. If my neighbours sing karaoke, I can't sleep.", "No, I'm a light sleeper. If the neighbours are singing karaoke, I just toss and turn until they stop, and then I'm useless the next day."],
      ["What helps you to sleep well?", "Điều gì giúp bạn ngủ ngon?", "I read a book and I don't use my phone before bed. I also drink warm milk sometimes.", "Keeping my phone out of the bedroom, mainly. If I read a few pages of an actual book instead, I usually drop off within ten minutes."],
    ],
    [["Do older people need more sleep?", "Người lớn tuổi có cần ngủ nhiều hơn không?"], ["Do you sleep more at the weekend?", "Cuối tuần bạn có ngủ nhiều hơn không?"]],
  ),
  "part-1/weekends": t(
    "Anh dùng \"at the weekend\", Mỹ dùng \"on the weekend\". Cả hai đều đúng, chọn một và giữ nguyên.",
    [["run errands", "làm việc vặt"], ["let off steam", "xả hơi"], ["looking forward to", "mong chờ"], ["catch up on", "làm bù, xem bù"], ["switch off", "ngừng nghĩ tới công việc"], ["took it easy", "nghỉ ngơi thong thả"]],
    [
      ["What do you usually do at the weekend?", "Cuối tuần bạn thường làm gì?", "On Saturday I clean my house and go shopping. On Sunday I meet my friends or visit my parents.", "Saturday is when I run errands, so it isn't very relaxing. Sunday's much better, because I play badminton in the morning to let off steam and then do very little."],
      ["What did you do last weekend?", "Cuối tuần trước bạn làm gì?", "Last weekend I went to my cousin's wedding. The food was good and I met many relatives.", "I just took it easy, really. I'd had a hard week, so I stayed in, cooked a big pot of chicken soup and tried to catch up on a series everyone's been talking about."],
      ["What are you going to do next weekend?", "Cuối tuần tới bạn sẽ làm gì?", "I am going to visit my grandparents in the countryside. I will bring them some fruit.", "I'm going camping near a lake with some friends from work. It'll be my first time in a tent, so I'm looking forward to it and slightly worried at the same time."],
      ["Do you like working at the weekend?", "Bạn có thích làm việc cuối tuần không?", "No, I don't. I need time to rest. But if my company is busy, I can work on Saturday morning.", "No, I need two days to switch off properly. I'll do it if there's a real emergency, but if it happens every week, something's wrong with the planning."],
      ["Are weekends more important to you now than when you were a child?", "Bây giờ cuối tuần có quan trọng với bạn hơn hồi nhỏ không?", "Yes. When I was a child, I had free time every day. Now I work all week, so the weekend is very important.", "Much more. As a child I could play after school every day, so Saturday was nothing special. Now it's the only time I get to decide what to do with my day."],
    ],
    [["What do people in your hometown do at the weekend?", "Người ở quê bạn làm gì cuối tuần?"], ["Is there anything new you'd like to try at the weekend?", "Có gì mới bạn muốn thử vào cuối tuần không?"], ["Do you spend weekends with your family?", "Bạn có dành cuối tuần cho gia đình không?"]],
  ),
  "part-1/free-time": t(
    "Sau \"enjoy\" là V-ing: \"I enjoy cooking\". Không nói \"I enjoy to cook\".",
    [["took up", "bắt đầu tập, chơi (một sở thích)"], ["takes my mind off", "giúp tôi quên đi"], ["squeeze in", "tranh thủ chen vào"], ["work-life balance", "cân bằng công việc và cuộc sống"], ["burn out", "kiệt sức"], ["glued to", "dán mắt vào"]],
    [
      ["What do you do in your free time?", "Lúc rảnh bạn làm gì?", "I like watching films and playing badminton. I play twice a week with my colleagues.", "I play badminton a couple of times a week, and I recently took up baking. I'm not very good yet, but it takes my mind off work."],
      ["How do you usually spend your evenings?", "Buổi tối bạn thường làm gì?", "I have dinner with my family, then I study English for one hour. After that I watch videos and go to bed.", "After dinner I try to squeeze in an hour of English, and then I call my parents. I'd like to say I read, but more often I'm glued to my phone."],
      ["Do you prefer to stay in or go out in the evening?", "Buổi tối bạn thích ở nhà hay ra ngoài?", "I prefer to stay at home because I am tired after work. I only go out on Friday or Saturday.", "On weeknights, definitely stay in. By the time I've fought my way through the traffic, all I want is a shower and some food. Friday's a different story."],
      ["Do people today have enough free time?", "Người ngày nay có đủ thời gian rảnh không?", "I don't think so. Many people work until late, and they also check email at home.", "Probably not. We have machines that do the housework, yet people answer work messages at ten at night. A decent work-life balance is still quite rare."],
      ["Why is it important to have free time?", "Vì sao cần có thời gian rảnh?", "Because people need to relax. If you only work, you will be stressed and maybe get sick.", "Because without it you burn out, simple as that. I also think you need time with nothing planned, since that's usually when I get my best ideas."],
    ],
    [["Do old and young people spend their free time in the same way?", "Người già và người trẻ dùng thời gian rảnh giống nhau không?"], ["Do people have more free time now than in the past?", "Bây giờ người ta có nhiều thời gian rảnh hơn xưa không?"], ["Is there a hobby you would like to start?", "Có sở thích nào bạn muốn bắt đầu không?"]],
  ),
  "part-1/in-a-hurry": t(
    "\"I was in a hurry\", nhớ có \"a\". Làm vội là \"do something in a hurry\" hoặc \"rush something\".",
    [["overslept", "ngủ quên"], ["double-check", "kiểm tra lại lần nữa"], ["take my time", "cứ từ từ"], ["skip a step", "bỏ sót một bước"], ["against the clock", "chạy đua với thời gian"], ["get it over with", "làm cho xong"]],
    [
      ["When was the last time you did something in a hurry?", "Lần gần nhất bạn làm gì vội là khi nào?", "This morning. I got up late, so I ate breakfast in five minutes and ran to the bus.", "This morning, in fact. I overslept, so I had breakfast standing up and left the house with my shirt inside out."],
      ["Do you like to finish things quickly?", "Bạn có thích làm xong việc nhanh không?", "Yes, if it is a boring job like cleaning. But for important work, I like to go slowly.", "With boring jobs, yes, I just want to get it over with. But if I care about the result, I'd rather take my time than do it twice."],
      ["What things should you never do in a hurry?", "Việc gì không bao giờ nên làm vội?", "We should not drive in a hurry because it is dangerous. We should also be careful with money.", "Driving is the obvious one. I'd add sending money online. I always double-check the account number, because it's very hard to get the money back."],
      ["Why do people make mistakes when they are in a hurry?", "Vì sao người ta hay sai khi vội?", "Because they don't have time to think and check. They want to finish, so they forget small things.", "Because they're thinking about the next thing instead of the one in front of them. It's easy to skip a step without even noticing."],
      ["Do you work well when you don't have much time?", "Bạn có làm việc tốt khi ít thời gian không?", "Not very well. I feel stressed and I can't think clearly. I prefer to start early.", "Surprisingly, yes, up to a point. Working against the clock helps me focus. But if it goes on for more than a day or two, the quality drops."],
    ],
    [["Are people in your city always in a hurry?", "Người ở thành phố bạn có luôn vội không?"], ["How do you feel when someone tells you to hurry up?", "Bạn thấy sao khi có người giục?"]],
  ),
  "part-1/memory": t(
    "\"Remember to do\" là nhớ để làm, \"remember doing\" là nhớ đã làm. \"Remind me\" là nhắc tôi.",
    [["slipped my mind", "quên béng mất"], ["write things down", "ghi ra giấy"], ["a good memory for", "nhớ tốt về"], ["by heart", "thuộc lòng"], ["rack my brains", "vắt óc nhớ"], ["set a reminder", "đặt lời nhắc"]],
    [
      ["Do you have a good memory?", "Trí nhớ của bạn có tốt không?", "Not really. I remember faces well, but I often forget names and numbers.", "It's selective. I've got a good memory for faces and song lyrics, but when it comes to names I have to rack my brains, which can be embarrassing."],
      ["What do you need to remember every day?", "Mỗi ngày bạn cần nhớ những gì?", "I need to remember my keys, my phone and my wallet. I also remember to feed my cat.", "The usual things, like keys and my office card. I also have to take vitamins at lunch, and I set a reminder for that because otherwise I never would."],
      ["What helps you to remember things?", "Điều gì giúp bạn nhớ?", "I write a list in my phone. When I learn new words, I repeat them many times.", "I write things down by hand, even though I could use my phone. For new vocabulary, I put each word in a sentence about my own life, and that makes it stick."],
      ["Have you ever forgotten something important?", "Bạn đã bao giờ quên điều gì quan trọng chưa?", "Yes. I forgot my mother's birthday last year. I bought her a cake the next day and said sorry.", "Yes, my mum's birthday, last year. It completely slipped my mind until my sister rang me that evening. I've had it in my calendar ever since."],
      ["Did you have to memorise a lot at school?", "Hồi đi học bạn có phải học thuộc nhiều không?", "Yes, a lot. We memorised poems and history dates. It was boring, but I got good marks.", "Far too much. We had to learn whole pages of history by heart. I got decent marks, but I'd forgotten nearly all of it by the summer."],
    ],
    [["Why do some older people forget things easily?", "Vì sao người lớn tuổi hay quên?"], ["Do you use your phone to remember things?", "Bạn có dùng điện thoại để nhớ không?"]],
  ),
  "part-1/clothes": t(
    "\"Clothes\" luôn số nhiều và đọc một âm tiết, gần giống \"close\". \"Wear\" là đang mặc, \"put on\" là mặc vào.",
    [["dress up", "ăn mặc chỉnh tề"], ["comfort comes first", "thoải mái là trên hết"], ["on sale", "đang giảm giá"], ["stands out", "nổi bật"], ["hand-me-downs", "quần áo mặc lại của anh chị"], ["go with everything", "phối với gì cũng hợp"]],
    [
      ["What clothes do you usually wear?", "Bạn thường mặc gì?", "I usually wear jeans and a T-shirt because they are comfortable. At work I wear a shirt.", "Jeans and a plain T-shirt most of the time. The weather's so hot here that comfort comes first, and plain colours go with everything."],
      ["Did you wear a uniform at school?", "Hồi đi học bạn có mặc đồng phục không?", "Yes. We wore a white shirt and dark blue trousers. On Monday the girls wore ao dai.", "Yes, a white shirt and dark blue trousers, and the older girls wore a white ao dai on Mondays. It looked beautiful, but it wasn't practical on a bicycle."],
      ["Do you like shopping for clothes?", "Bạn có thích đi mua quần áo không?", "Not much. I go to the shop only when I need something. I usually buy clothes online.", "Not really. I find changing rooms exhausting. I tend to wait until things are on sale online and then buy two of whatever fits."],
      ["Do you wear different clothes at work and at home?", "Đồ đi làm và ở nhà của bạn có khác nhau không?", "Yes. At work I wear a shirt and trousers. At home I wear shorts and an old T-shirt.", "Completely different. I have to dress up a little for work because I meet clients, but the minute I get home, I'm in shorts and an ancient football shirt."],
      ["Did you have special clothes as a child?", "Hồi nhỏ bạn có bộ đồ đặc biệt nào không?", "Yes. My mother bought me a red dress for Tet. I was very happy and wore it every day.", "Mostly I wore hand-me-downs from my cousins, so new clothes at Tet were a big event. One bright red jacket stands out. I refused to take it off for a week."],
    ],
    [["Is fashion important to you?", "Thời trang có quan trọng với bạn không?"], ["Do you wear traditional clothes?", "Bạn có mặc trang phục truyền thống không?"], ["Will you change your clothes when you get home today?", "Hôm nay về nhà bạn có thay đồ không?"]],
  ),

  // ───────────── Module 4 ─────────────
  "part-1/television": t(
    "Xem tivi là \"watch TV\", không có \"the\". \"Watch\" cho tivi, \"see\" hoặc \"watch\" cho phim.",
    [["in the background", "bật cho có tiếng, làm nền"], ["binge-watch", "xem liền nhiều tập"], ["couch potato", "người suốt ngày nằm xem tivi"], ["on demand", "xem lúc nào cũng được"], ["a guilty pleasure", "sở thích hơi ngại thừa nhận"], ["reality shows", "chương trình thực tế"]],
    [
      ["How often do you watch TV?", "Bạn có hay xem tivi không?", "Not very often. I only watch TV when I have dinner with my family. I use my phone more.", "Hardly ever on an actual television. My parents have it on in the background during dinner, but I watch nearly everything on my laptop."],
      ["What kind of programmes do you like?", "Bạn thích chương trình kiểu gì?", "I like cooking programmes and comedy shows. They are easy to watch and help me relax.", "Cooking competitions, mostly. I also have a guilty pleasure, which is reality shows about people selling houses I could never afford."],
      ["Did you watch a lot of TV as a child?", "Hồi nhỏ bạn có xem tivi nhiều không?", "Yes, I did. I watched cartoons every evening. My favourite was Doraemon.", "Yes, I was a real couch potato. I used to rush through my homework so I wouldn't miss the cartoons at six, and Doraemon was my favourite."],
      ["Has television changed since you were a child?", "Tivi có thay đổi so với hồi bạn còn nhỏ không?", "Yes, a lot. The screens are bigger and there are more channels. Now we can choose what we want to watch.", "Enormously. We used to wait a whole week for one episode, whereas now everything's on demand and people binge-watch a series in a single weekend."],
      ["Do you like watching TV with other people?", "Bạn có thích xem tivi cùng người khác không?", "Yes. I like watching football with my father. We talk about the players and it is more fun.", "For football, absolutely. The whole neighbourhood gets together for big matches. For drama I'd rather be alone, because my family ask questions all the way through."],
    ],
    [["What is your favourite TV programme?", "Chương trình tivi yêu thích của bạn là gì?"], ["Do you think children watch too much TV?", "Bạn có nghĩ trẻ em xem tivi quá nhiều không?"], ["Has television changed your life in any way?", "Tivi có thay đổi cuộc sống của bạn không?"]],
  ),
  "part-1/films": t(
    "Đi xem phim: \"go to the cinema\" (Anh) hoặc \"go to the movies\" (Mỹ). Phim làm bạn xúc động là \"moving\".",
    [["a happy ending", "kết thúc có hậu"], ["on the big screen", "trên màn ảnh rộng"], ["gave me goosebumps", "làm tôi nổi da gà"], ["predictable", "dễ đoán"], ["special effects", "kỹ xảo"], ["the plot", "cốt truyện"]],
    [
      ["Do you like watching films?", "Bạn có thích xem phim không?", "Yes, I love films. I watch one or two films every week, usually at home at night.", "Yes, I'm a big fan. It's the easiest way for me to forget about work, and I usually watch at least one at the weekend."],
      ["What kind of films do you like?", "Bạn thích thể loại phim nào?", "I like comedy and action films because they are exciting. I don't like horror films.", "Anything with a good story, really. I don't mind if there are no special effects, as long as the plot keeps me guessing. Romantic comedies are too predictable for me."],
      ["How often do you go to the cinema?", "Bạn có hay ra rạp không?", "About once a month. The tickets are cheaper on some days, so I go with my friends then.", "Once a month or so. I save it for films that really need to be seen on the big screen, and I go on a weekday, when it's cheaper and half empty."],
      ["Do you prefer foreign films or films from your country?", "Bạn thích phim nước ngoài hay phim nước mình?", "I prefer foreign films because I can learn English. But Vietnamese films are getting better now.", "It used to be foreign films, but I've changed my mind. Vietnamese films have improved a lot, and I get all the jokes without reading subtitles."],
      ["What was the first film you remember watching?", "Bộ phim đầu tiên bạn nhớ là phim nào?", "I remember The Lion King. I watched it with my sister at home, and we cried together.", "The Lion King, on an old TV at my aunt's house. The opening song gave me goosebumps. I was only five, so I was convinced every sad film had a happy ending."],
    ],
    [["Do people in your country like going to the cinema?", "Người nước bạn có thích ra rạp không?"], ["Would you like to be in a film?", "Bạn có muốn đóng phim không?"], ["Do you like to watch a film more than once?", "Bạn có thích xem lại một phim nhiều lần không?"]],
  ),
  "part-1/music": t(
    "Nói \"listen to music\", nhớ có \"to\". Đừng nói \"listen music\" hay \"hear music\".",
    [["stuck in my head", "vang mãi trong đầu"], ["puts me in a good mood", "làm tôi vui"], ["the lyrics", "lời bài hát"], ["gave up", "bỏ cuộc"], ["live music", "nhạc sống"], ["grew on me", "nghe dần thấy thích"]],
    [
      ["Do you often listen to music?", "Bạn có hay nghe nhạc không?", "Yes, every day. I listen to music when I go to work and when I cook.", "All the time. I put something on as soon as I wake up, because it puts me in a good mood before I have to face the traffic."],
      ["What kind of music do you like?", "Bạn thích loại nhạc nào?", "I like pop music and some old Vietnamese songs. The words are beautiful and easy to remember.", "Mostly Vietnamese pop and ballads, because the lyrics mean a lot to me. My brother plays a lot of jazz at home, and I must admit it grew on me."],
      ["Have you ever been to a concert?", "Bạn đã đi xem hoà nhạc bao giờ chưa?", "Yes, once. I went to a free concert at my university. It was very loud, but I had fun.", "Yes, a couple. The last one was outdoors, and it started raining halfway through, but nobody left. There's something about live music that you just don't get from headphones."],
      ["Can you play a musical instrument?", "Bạn có chơi nhạc cụ nào không?", "I can play the guitar a little. My friend taught me some easy songs two years ago.", "Not any more. I had piano lessons when I was eight, but I gave up after a year, and I really regret it now."],
      ["Did you listen to much music as a child?", "Hồi nhỏ bạn có nghe nhạc nhiều không?", "Yes. My mother always sang to me before I slept, and we listened to music on the radio.", "Yes, mainly my dad's old cassettes. He played the same three tapes on every car journey, and I still get those songs stuck in my head."],
    ],
    [["When do you usually listen to music?", "Bạn thường nghe nhạc khi nào?"], ["Is music an important subject at schools in your country?", "Âm nhạc có phải môn quan trọng ở trường nước bạn không?"], ["What kind of music is popular in your country?", "Loại nhạc nào phổ biến ở nước bạn?"], ["How does music make you feel?", "Âm nhạc làm bạn cảm thấy thế nào?"]],
  ),
  "part-1/reading": t(
    "\"Novel\" chỉ là tiểu thuyết. Sách nói chung là \"book\". Truyện tranh là \"comic book\" hoặc \"manga\".",
    [["page-turner", "sách cuốn hút, đọc không dứt ra được"], ["get into", "bắt đầu thấy hứng thú với"], ["put it down", "đặt xuống, ngừng đọc"], ["a bookworm", "mọt sách"], ["broaden your horizons", "mở mang tầm mắt"], ["self-help books", "sách phát triển bản thân"]],
    [
      ["Do you like reading?", "Bạn có thích đọc sách không?", "Yes, I do. I read about twenty minutes before I sleep. It helps me relax.", "I do, although I wouldn't call myself a bookworm. If it's a real page-turner, I'll finish it in two days. If not, it sits by my bed for months."],
      ["What kind of books do you like?", "Bạn thích loại sách nào?", "I like detective stories because I want to know who did it. I also read books about business.", "Detective novels, mainly. Once I start one, I can't put it down until I know who did it. Friends keep giving me self-help books, but I rarely finish those."],
      ["Did you read much when you were a child?", "Hồi nhỏ bạn có đọc nhiều không?", "Yes. I read many comic books. I borrowed them from a small shop near my school.", "Comics, yes, by the hundred. There was a tiny shop near my school that rented them out, and I spent all my pocket money there."],
      ["Do you prefer paper books or e-books?", "Bạn thích sách giấy hay sách điện tử?", "I prefer paper books because my eyes get tired when I look at a screen for a long time.", "Paper, if I have the choice. I look at a screen all day, and I like seeing how many pages are left. E-books win when I'm travelling, though."],
      ["Why is reading good for children?", "Vì sao đọc sách tốt cho trẻ?", "It helps them learn new words and use their imagination. It is also better than playing games all day.", "It builds their vocabulary without them noticing, and a good story can broaden your horizons in a way a game usually doesn't. The trick is to let them get into something they actually like."],
    ],
    [["Do children in your country like reading?", "Trẻ em nước bạn có thích đọc sách không?"], ["Is there a library near your home?", "Gần nhà bạn có thư viện không?"], ["What was the last book you read?", "Cuốn sách gần nhất bạn đọc là gì?"]],
  ),
  "part-1/museums": t(
    "\"Museum\" nhấn âm giữa: mu-SE-um. Nơi trưng bày tranh thường gọi là \"art gallery\".",
    [["bring history to life", "làm lịch sử sống động"], ["on display", "được trưng bày"], ["school trip", "chuyến đi của trường"], ["entrance fee", "vé vào cửa"], ["wander around", "đi dạo quanh"], ["not my cup of tea", "không phải gu của tôi"]],
    [
      ["Do you often go to museums?", "Bạn có hay đi bảo tàng không?", "Not often. I go only when I travel to a new city or when a friend visits me.", "Only when I'm travelling, to be honest. I've been to more museums in other cities than in my own, which is a bit embarrassing."],
      ["Are there many museums in your hometown?", "Quê bạn có nhiều bảo tàng không?", "There are only one or two small museums. They show old tools and pictures of the city.", "Just one, and it's quite small. It has some old fishing tools on display and photos of the town a century ago. The entrance fee is next to nothing."],
      ["Did you visit museums as a child?", "Hồi nhỏ bạn có đi bảo tàng không?", "Yes, I went with my school one time. I was tired, but I liked the old boats.", "Once or twice on a school trip. We had to walk in a line and copy things into a notebook, so I can't say I learned to love them that way."],
      ["Do you think museums are important?", "Bạn có nghĩ bảo tàng quan trọng không?", "Yes, because they keep old things and teach us about history. Children should visit them.", "I do. You can read about a war in a textbook, but standing in front of a soldier's letter is different. Objects like that really bring history to life."],
      ["Do you prefer art galleries or history museums?", "Bạn thích phòng tranh hay bảo tàng lịch sử?", "I prefer history museums. I don't understand modern art, but I like old stories.", "History museums. Modern art is not my cup of tea, although I'm happy to wander around a gallery for half an hour if it's air-conditioned!"],
    ],
    [["When did you last visit a museum?", "Lần gần nhất bạn đi bảo tàng là khi nào?"], ["Should museums be free?", "Bảo tàng có nên miễn phí không?"], ["Is it a good idea for museums to sell things to visitors?", "Bảo tàng bán đồ cho khách có hay không?"]],
  ),
  "part-1/photography": t(
    "\"Take a photo of someone\", không nói \"take a photo someone\". \"Photographer\" là người, \"photography\" là môn.",
    [["capture the moment", "ghi lại khoảnh khắc"], ["camera-shy", "ngại chụp ảnh"], ["back them up", "sao lưu"], ["look back on", "nhìn lại, nhớ lại"], ["candid", "tự nhiên, không tạo dáng"], ["pose for", "tạo dáng cho"]],
    [
      ["Do you like taking photos?", "Bạn có thích chụp ảnh không?", "Yes, I do. I take photos of food and places when I travel. I use my phone.", "Yes, though only with my phone. I'm not interested in the technical side. I just like to capture the moment so I can send it to my mum."],
      ["What do you usually take photos of?", "Bạn thường chụp gì?", "I usually take photos of my cat and my friends. When I go to the beach, I take photos of the sea.", "My cat, mainly, and street scenes. I like candid shots of people doing ordinary things, such as a man asleep on his motorbike."],
      ["Do you like being in photos?", "Bạn có thích được chụp ảnh không?", "Not really. I think I don't look good in photos, so I like to stand behind the camera.", "No, I'm rather camera-shy. I'll pose for a family picture at Tet because my mum insists, but otherwise I'm always the one holding the phone."],
      ["How do you keep your photos?", "Bạn lưu ảnh thế nào?", "I keep them on my phone and online. I don't print them, but my parents have some albums.", "Everything's on my phone, and I back them up online after losing a whole year of pictures. I still print a few, because I never look at the ones in a folder."],
      ["Do you prefer taking photos of people or of scenery?", "Bạn thích chụp người hay phong cảnh?", "I prefer scenery because it is easier. The mountains don't move, and they are always beautiful.", "People, definitely. A sunset is pretty, but you can find a better picture of it online. When I look back on a trip, it's the faces I want to see."],
    ],
    [["How did you become interested in photography?", "Bạn bắt đầu thích chụp ảnh thế nào?"], ["Are there any photos on the walls of your home?", "Trên tường nhà bạn có treo ảnh không?"], ["Do you prefer to send postcards or your own photos?", "Bạn thích gửi bưu thiếp hay ảnh tự chụp?"]],
  ),
  "part-1/sports": t(
    "\"Play\" cho môn có bóng: play football. \"Go\" cho V-ing: go swimming. \"Do\" cho môn khác: do yoga.",
    [["keep fit", "giữ dáng, giữ sức khoẻ"], ["out of breath", "thở không ra hơi"], ["cheer for", "cổ vũ cho"], ["out of the question", "không đời nào"], ["give it a go", "thử xem sao"], ["scared of heights", "sợ độ cao"]],
    [
      ["Do you play any sports?", "Bạn có chơi môn thể thao nào không?", "Yes, I play badminton twice a week. It is a good way to keep healthy, and I play with my friends.", "I play badminton twice a week, mostly to keep fit. I'm not very good, and I'm usually out of breath after ten minutes, but it's fun."],
      ["Do you like watching sports on TV?", "Bạn có thích xem thể thao trên tivi không?", "Yes, I like watching football. When Vietnam plays, my family watches together and we shout a lot.", "Only when the national team is playing. Then even my grandmother joins in to cheer for them, and the streets are full of people if we win."],
      ["What is the most popular sport in your country?", "Môn thể thao nào phổ biến nhất nước bạn?", "Football is the most popular. Boys play it everywhere, and many people watch it at coffee shops.", "Football, by a long way. All you need is a ball and a bit of space, so you'll see children playing in alleys using two sandals as a goal."],
      ["Have you ever tried a dangerous sport?", "Bạn đã thử môn thể thao mạo hiểm nào chưa?", "No, I haven't. I am afraid of high places, so I don't want to try climbing or jumping.", "No, I'm scared of heights, so skydiving's out of the question. The most dangerous thing I do is cross the road at rush hour."],
      ["What sport would you like to try in the future?", "Sau này bạn muốn thử môn nào?", "I want to try tennis. It looks interesting, but the lessons are expensive, so I am saving money.", "Surfing. There's a beach near me with cheap lessons, and a friend has promised to give it a go with me this summer, so I've run out of excuses."],
    ],
    [["Do you have a favourite sports star?", "Bạn có thần tượng thể thao nào không?"], ["Did you like sports at school?", "Hồi đi học bạn có thích thể thao không?"], ["Do you prefer team sports or playing alone?", "Bạn thích môn đồng đội hay chơi một mình?"], ["Do you think team spirit is important in sport?", "Bạn có nghĩ tinh thần đồng đội quan trọng trong thể thao không?"]],
  ),

  // ───────────── Module 5 ─────────────
  "part-1/fruit-and-vegetables": t(
    "\"Fruit\" thường không đếm được: \"I eat a lot of fruit\". \"Vegetables\" đọc 3 âm tiết: VEJ-tuh-bulz.",
    [["in season", "đúng mùa"], ["acquired taste", "món phải ăn quen mới thấy ngon"], ["packed with", "chứa nhiều"], ["cut back on", "ăn ít lại"], ["from the market", "mua ở chợ"], ["spoilt for choice", "có quá nhiều lựa chọn"]],
    [
      ["What is your favourite fruit?", "Bạn thích loại trái cây nào nhất?", "My favourite fruit is mango. It is sweet and cheap in summer, and I eat it with my family.", "Mango, when it's in season. We're spoilt for choice in Vietnam, but nothing beats a ripe mango straight from the fridge on a hot day."],
      ["How often do you eat fruit?", "Bạn ăn trái cây thường xuyên thế nào?", "I eat fruit every day after dinner. My mother always buys oranges and bananas.", "Every day, usually after dinner. It's a habit in my family. My mum cuts up whatever she's brought home from the market and puts it in front of us."],
      ["Is there a special fruit in your hometown?", "Quê bạn có loại trái cây đặc biệt nào không?", "Yes, durian is famous in my hometown. The smell is very strong, but the taste is creamy and sweet.", "Yes, durian. It's an acquired taste, and you're not allowed to bring it into most hotels because of the smell, but locals are crazy about it."],
      ["Do you like vegetables?", "Bạn có thích ăn rau không?", "Yes, I like green vegetables, especially in soup. They are good for my health.", "I do now. As a child I hid them under my rice, but these days a meal feels incomplete without a bowl of something green."],
      ["Do you think people should eat vegetables every day?", "Bạn có nghĩ nên ăn rau mỗi ngày không?", "Yes, because vegetables have many vitamins. If we eat only meat, we can become unhealthy.", "Yes, they're packed with vitamins and they fill you up. I've tried to cut back on meat this year, and I honestly feel less sleepy in the afternoon."],
    ],
    [["Did you like the same fruit when you were a child?", "Hồi nhỏ bạn có thích loại trái cây đó không?"], ["Have you ever grown fruit or vegetables?", "Bạn đã bao giờ trồng rau hay cây ăn trái chưa?"]],
  ),
  "part-1/snacks": t(
    "\"Snack\" là đồ ăn vặt. Món ăn đường phố là \"street food\". Nói tên món Việt rồi giải thích ngắn.",
    [["have a sweet tooth", "hảo ngọt"], ["street food", "món ăn đường phố"], ["in moderation", "vừa phải"], ["spoil my dinner", "làm tôi không ăn nổi bữa tối"], ["keep me going", "giúp tôi có sức"], ["help ourselves to", "tự lấy ăn"]],
    [
      ["Do you like eating snacks?", "Bạn có thích ăn vặt không?", "Yes, I do. I often eat snacks in the afternoon when I am hungry at work.", "A bit too much, I'm afraid. I have a sweet tooth, and there's a drawer of biscuits in our office that we all help ourselves to."],
      ["What snacks are popular in your country?", "Món ăn vặt nào phổ biến ở nước bạn?", "Rice paper salad is very popular with students. It is spicy and sour, and it is very cheap.", "We're famous for street food, so there's plenty. Students love rice paper salad, which is strips of rice paper mixed with dried beef, green mango and chilli."],
      ["When do you usually eat snacks?", "Bạn thường ăn vặt khi nào?", "I usually eat snacks at three or four in the afternoon. I don't eat after dinner.", "Around four in the afternoon. Lunch is early at my company, so I need something to keep me going until I get home. Any later, and I'd spoil my dinner."],
      ["Are snacks good for your health?", "Ăn vặt có tốt cho sức khoẻ không?", "Some snacks are good, like fruit and nuts. But chips and sweets are not healthy.", "It depends what they are. Nuts or fruit are fine, and I think even crisps are all right in moderation. The problem is that nobody stops at a handful."],
      ["Did you eat a lot of snacks as a child?", "Hồi nhỏ bạn có ăn vặt nhiều không?", "Yes. After school I bought sweets with my friends, but my mother was not happy about it.", "Every single day. There was a woman selling fried bananas outside the school gate, and I don't think I ever walked past her without buying one."],
    ],
    [["Do you prefer sweet or salty snacks?", "Bạn thích đồ ngọt hay mặn?"], ["Can you make any snacks yourself?", "Bạn có tự làm được món ăn vặt nào không?"]],
  ),
  "part-1/swimming": t(
    "\"Go swimming\" là đi bơi. Hồ bơi là \"swimming pool\". Quá khứ của swim là \"swam\".",
    [["out of my depth", "ở chỗ nước quá sâu so với mình"], ["a life-saving skill", "kỹ năng cứu mạng"], ["cool off", "làm mát người"], ["do a few lengths", "bơi vài vòng"], ["was terrified of", "rất sợ"], ["public pool", "hồ bơi công cộng"]],
    [
      ["Can you swim?", "Bạn có biết bơi không?", "Yes, I can, but not very well. I learned to swim when I was ten years old.", "Just about. I can do a few lengths of a pool, but I start to panic if I'm out of my depth, so I wouldn't swim in the sea on my own."],
      ["How did you learn to swim?", "Bạn học bơi thế nào?", "My father taught me in a river near our house. At first I was afraid, but later I enjoyed it.", "I had lessons at a public pool when I was nine. I was terrified of putting my head under water, so it took me an entire summer."],
      ["Are there places to swim near your home?", "Gần nhà bạn có chỗ bơi không?", "Yes, there is a swimming pool near my house. The ticket is cheap, but it is crowded in summer.", "There's a pool about ten minutes away. It's packed with children in the summer holidays, so I go at six in the morning, when it's practically empty."],
      ["Do you think everyone should learn to swim?", "Bạn có nghĩ ai cũng nên học bơi không?", "Yes. Vietnam has many rivers and a long coast, so swimming can save your life.", "Absolutely. It's a life-saving skill, especially in a country with so many rivers and such a long coast. I'd make it part of every primary school timetable."],
      ["Do you prefer swimming in a pool or in the sea?", "Bạn thích bơi ở hồ hay ở biển?", "I prefer the sea because the air is fresh. But a pool is safer for children.", "The sea, if it's calm. A pool is better for exercise, but if I simply want to cool off, nothing compares to jumping into the waves."],
    ],
    [["How often do you go swimming?", "Bạn đi bơi thường xuyên thế nào?"], ["Is swimming popular in your country?", "Bơi lội có phổ biến ở nước bạn không?"]],
  ),
  "part-1/trees": t(
    "\"Tree\" là cây thân gỗ, \"plant\" là cây nhỏ hoặc cây nói chung. \"Plant\" cũng là động từ: trồng.",
    [["provide shade", "cho bóng mát"], ["cut down", "chặt hạ"], ["a breath of fresh air", "chút không khí trong lành"], ["fell out of", "ngã từ trên (cây) xuống"], ["take care of", "chăm sóc"], ["concrete jungle", "rừng bê tông (thành phố toàn nhà cửa)"]],
    [
      ["Do you like trees?", "Bạn có thích cây cối không?", "Yes, I like trees very much. They make the street cooler and more beautiful.", "Yes, especially since I moved to the city. It's a bit of a concrete jungle, so I notice every street that has big old trees to provide shade."],
      ["Are there many trees where you live?", "Nơi bạn sống có nhiều cây không?", "Not many. There are some trees in the park, but my street has only buildings and shops.", "Fewer than before. A whole row was cut down when they widened the road. There's still a small park nearby, where I go for a breath of fresh air."],
      ["Did you climb trees as a child?", "Hồi nhỏ bạn có trèo cây không?", "Yes, I often climbed the mango tree in my grandmother's garden. I wanted to pick the fruit.", "All the time. My grandmother had a guava tree, and I fell out of it at least twice. It didn't stop me, but it did stop my cousin."],
      ["Have you ever planted a tree?", "Bạn đã bao giờ trồng cây chưa?", "Yes. My class planted some small trees at school. I hope they are big now.", "Yes, a lemon tree in a pot on my balcony. I take care of it as if it were a pet. So far it has given me exactly three lemons."],
      ["Why are trees important?", "Vì sao cây cối quan trọng?", "Trees give us clean air and wood. They also protect us from floods.", "They clean the air and cool the streets, and in the mountains they hold the soil together when there's heavy rain. We tend to notice only once they've gone."],
    ],
    [["Is there a forest near your hometown?", "Gần quê bạn có rừng không?"], ["Would you like to live in a place with a lot of trees?", "Bạn có muốn sống ở nơi nhiều cây không?"], ["Are there any important trees in your country?", "Nước bạn có loại cây nào quan trọng không?"], ["Should people plant more trees?", "Mọi người có nên trồng thêm cây không?"]],
  ),
  "part-1/sky-and-stars": t(
    "\"In the sky\", không phải \"on the sky\". Sao trên trời là \"stars\", hành tinh là \"planets\".",
    [["light pollution", "ô nhiễm ánh sáng"], ["the naked eye", "mắt thường"], ["puts things into perspective", "giúp nhìn mọi chuyện nhẹ đi"], ["a clear night", "đêm trời quang"], ["make out", "nhìn ra, nhận ra"], ["shooting star", "sao băng"]],
    [
      ["Do you like looking at the sky?", "Bạn có thích ngắm trời không?", "Yes, I like looking at the sky in the evening. The colours are beautiful when the sun goes down.", "Yes, mostly at sunset. My office is on the tenth floor, and around half past five everyone quietly stops working to look out of the window."],
      ["Can you see stars at night where you live?", "Chỗ bạn ở ban đêm có thấy sao không?", "Not many, because the city has too many lights. In my hometown I can see a lot of stars.", "Hardly any. There's so much light pollution that you can only make out the moon and perhaps one bright planet. Back in the village, it's a different sky altogether."],
      ["Did you learn about stars at school?", "Hồi đi học bạn có học về các vì sao không?", "A little. We had some lessons about the sun and planets, but I don't remember much.", "Only a chapter or two in physics. I learned far more from my uncle, who'd point things out to us on a clear night when the power was off."],
      ["Do you think it is important to study the stars?", "Bạn có nghĩ nghiên cứu các vì sao là quan trọng không?", "Yes. Scientists can learn about the universe, and maybe they will find another place to live.", "I do, even if it doesn't pay off straight away. And personally, thinking about how big space is really puts things into perspective when I've had a bad day."],
      ["Have you ever seen something special in the sky?", "Bạn đã thấy điều gì đặc biệt trên trời chưa?", "Yes. I saw a red moon two years ago. Many people went outside to take photos.", "I saw a shooting star once, while camping in the mountains. It lasted about a second. You could see hundreds of stars with the naked eye that night."],
    ],
    [["Do you prefer the sky in the morning or at night?", "Bạn thích bầu trời buổi sáng hay ban đêm?"], ["Would you like to travel into space?", "Bạn có muốn bay vào vũ trụ không?"], ["Do you have a favourite star or planet?", "Bạn có thích ngôi sao hay hành tinh nào không?"]],
  ),
  "part-1/travelling": t(
    "\"Travel\" thường là động từ. Một chuyến đi là \"a trip\", không nói \"a travel\".",
    [["off the beaten track", "nơi ít người biết tới"], ["travel light", "mang ít hành lý"], ["on a budget", "với ít tiền"], ["get a feel for", "cảm nhận được"], ["peak season", "mùa cao điểm"], ["on my bucket list", "trong danh sách phải làm trước khi già"]],
    [
      ["Do you like travelling?", "Bạn có thích đi du lịch không?", "Yes, I love travelling. I can see new places and try new food. I travel two times a year.", "I love it, although I usually have to do it on a budget. Two or three short trips a year is about all I can manage."],
      ["What season do you like to travel in?", "Bạn thích đi du lịch vào mùa nào?", "I like to travel in autumn because the weather is cool and there are not many tourists.", "Spring or autumn, just outside peak season. The weather's kinder, the prices drop, and you don't have to queue for an hour to take one photo."],
      ["Do you prefer to travel by train, by car or by plane?", "Bạn thích đi tàu, ô tô hay máy bay?", "I prefer the train. It is slow, but I can walk around and look at the countryside.", "By train, if there's time. The line along the coast is gorgeous, and you get a feel for the country in a way that you never do from a plane."],
      ["Is your country a good place for tourists?", "Nước bạn có phải nơi tốt cho khách du lịch không?", "Yes. Vietnam has beautiful beaches and mountains, and the food is delicious and cheap.", "Definitely. You get mountains, beaches and wonderful food in one trip. I'd tell people to go off the beaten track, though, because the famous spots can be crowded."],
      ["Where would you like to go next?", "Bạn muốn đi đâu tiếp theo?", "I want to visit Japan because I love Japanese food. I also want to see the cherry flowers.", "Japan has been on my bucket list for years, mostly because of the food. I've started saving, and I've learned to travel light, so I'm half ready."],
    ],
    [["Did you travel much when you were a child?", "Hồi nhỏ bạn có đi du lịch nhiều không?"], ["Do you prefer to travel alone or with other people?", "Bạn thích đi du lịch một mình hay với người khác?"], ["Do people in your country welcome visitors?", "Người nước bạn có hiếu khách không?"]],
  ),
  "part-1/transport": t(
    "\"By bus\", \"by motorbike\" nhưng \"on foot\". Đi xe máy là \"ride a motorbike\", lái ô tô là \"drive a car\".",
    [["get around", "đi lại"], ["rush hour", "giờ cao điểm"], ["door to door", "từ tận nhà tới tận nơi"], ["better for the environment", "tốt hơn cho môi trường"], ["beat the traffic", "tránh kẹt xe"], ["run on time", "chạy đúng giờ"]],
    [
      ["What is the most popular kind of transport in your hometown?", "Phương tiện nào phổ biến nhất ở quê bạn?", "The motorbike is the most popular. It is cheap, and it can go through small streets.", "Motorbikes, without question. Practically everyone uses one to get around, because they're cheap and they fit down narrow alleys where a car simply can't go."],
      ["How do you usually get to work or school?", "Bạn thường đi làm hoặc đi học bằng gì?", "I go to work by motorbike. It takes about twenty-five minutes, but longer when it rains.", "By motorbike, and I leave at half past six to beat the traffic. The same journey takes fifteen minutes then and forty minutes an hour later."],
      ["How often do you take the bus?", "Bạn có hay đi xe buýt không?", "Not often. I take the bus only when it rains or when my motorbike is broken.", "Rarely these days. I used it constantly as a student because it cost almost nothing. The buses are comfortable enough, but they don't always run on time."],
      ["Do you prefer public transport or your own vehicle?", "Bạn thích phương tiện công cộng hay xe riêng?", "I prefer my motorbike because it is faster. I don't have to wait, and I can stop anywhere.", "I know public transport is better for the environment, and I feel guilty about it. But my motorbike takes me door to door, and that's hard to give up."],
      ["Will people drive more in the future?", "Sau này người ta có lái xe nhiều hơn không?", "I think more people will buy cars because they earn more money. Then the roads will be more crowded.", "In small towns, probably, as people earn more. In the big cities I hope not. Rush hour is already bad enough, and there's nowhere left to park."],
    ],
    [["Would you like to cycle to work?", "Bạn có muốn đạp xe đi làm không?"], ["What are the good points of planes and trains?", "Máy bay và tàu hoả có ưu điểm gì?"], ["Is driving to work common in your country?", "Lái ô tô đi làm có phổ biến ở nước bạn không?"], ["How could transport in your city be better?", "Làm sao để giao thông ở thành phố bạn tốt hơn?"]],
  ),

  // ───────────── Module 6 ─────────────
  "part-1/maths": t(
    "Anh dùng \"maths\", Mỹ dùng \"math\". Giỏi môn nào: \"good at maths\", không phải \"good in maths\".",
    [["good with numbers", "giỏi tính toán"], ["mental arithmetic", "tính nhẩm"], ["came in handy", "hoá ra có ích"], ["struggled with", "chật vật với"], ["work it out", "tính ra, giải ra"], ["double my marks", "tăng gấp đôi điểm"]],
    [
      ["Do you like maths?", "Bạn có thích toán không?", "Not really. I think it is difficult because there are many formulas to remember.", "I quite like it, actually. There's a right answer, which is comforting. I wouldn't say I'm brilliant, but I've always been good with numbers."],
      ["When did you start learning maths?", "Bạn bắt đầu học toán khi nào?", "I started when I was six, in the first year of primary school. We learned to count and add.", "Properly, when I was six. But my mum ran a small shop, so I was adding up prices long before that, and my mental arithmetic came in handy."],
      ["Was maths difficult for you at school?", "Hồi đi học môn toán có khó với bạn không?", "Yes, it was hard in high school. My friend helped me after class, so I passed the exam.", "Primary school was fine, but I struggled with geometry later on. In the end a friend explained it to me with folded paper, and that helped me nearly double my marks."],
      ["Do you often use a calculator?", "Bạn có hay dùng máy tính cầm tay không?", "Yes, I use the calculator on my phone when I go shopping or pay bills.", "For work, constantly. For everyday things I try to work it out in my head first, just to keep my brain awake, and then I check it on my phone."],
      ["Do you use maths in your daily life?", "Bạn có dùng toán trong đời sống hằng ngày không?", "Yes, but only easy maths. I use it when I cook, buy things or plan my money.", "More than I expected to. Splitting a bill, comparing phone plans, working out how much paint I need. I've never once needed trigonometry, though."],
    ],
    [["Who taught you maths?", "Ai dạy bạn môn toán?"], ["Is maths important for getting a job?", "Toán có quan trọng để xin việc không?"]],
  ),
  "part-1/history": t(
    "\"History\" là môn sử, \"historic\" là có ý nghĩa lịch sử (a historic day), \"historical\" là thuộc về lịch sử.",
    [["learn from the past", "học từ quá khứ"], ["dates and names", "ngày tháng và tên tuổi"], ["taken with a pinch of salt", "chỉ nên tin một phần"], ["first-hand", "trực tiếp từ người trong cuộc"], ["against all the odds", "bất chấp mọi khó khăn"], ["fascinated by", "bị cuốn hút bởi"]],
    [
      ["Do you like learning about history?", "Bạn có thích tìm hiểu lịch sử không?", "Yes, I like it. I enjoy stories about kings and old wars, but I don't like remembering dates.", "I do now. At school it was all dates and names, which I hated. But I've become fascinated by how ordinary people lived, what they ate and what they worried about."],
      ["Do you think history is important?", "Bạn có nghĩ lịch sử quan trọng không?", "Yes, because we can understand our country better. We should not make the same mistakes again.", "Yes, very. If we don't learn from the past, we just repeat it. It also explains why people in different regions of my country think so differently."],
      ["What part of history interests you most?", "Bạn quan tâm nhất giai đoạn lịch sử nào?", "I am interested in the Tran dynasty. They fought against a very strong army and won.", "The Tran dynasty, in the thirteenth century. They pushed back the Mongol army three times against all the odds, and the tactics they used on the rivers were incredibly clever."],
      ["Can people learn history from films?", "Có thể học lịch sử qua phim không?", "Yes, a little. Films are interesting, but some parts are not true, so we should also read books.", "Up to a point. A film can make you curious, but directors change things for drama, so it should be taken with a pinch of salt."],
      ["Which person from history would you like to know more about?", "Bạn muốn biết thêm về nhân vật lịch sử nào?", "I want to know more about the Trung sisters. They were brave women who led an army.", "The Trung sisters. We learn that they led an uprising almost two thousand years ago, but so little was written first-hand that I'd love to know what they were really like."],
    ],
    [["Do you like watching history programmes on TV?", "Bạn có thích xem chương trình lịch sử trên tivi không?"], ["Is the internet a good place to learn about history?", "Internet có phải nơi tốt để học lịch sử không?"], ["Did you enjoy history lessons at school?", "Bạn có thích giờ học sử ở trường không?"]],
  ),
  "part-1/handwriting": t(
    "Viết tay là \"write by hand\". Chữ viết đẹp: \"neat handwriting\", xấu: \"messy handwriting\".",
    [["neat and tidy", "gọn gàng, ngay ngắn"], ["jot down", "ghi nhanh"], ["a personal touch", "nét riêng, sự chân thành"], ["can barely read", "gần như không đọc được"], ["muscle memory", "trí nhớ cơ bắp, quen tay"], ["type things up", "gõ lại vào máy"]],
    [
      ["Do you often write by hand?", "Bạn có hay viết tay không?", "Not often. I write by hand when I take notes in class. For work I use a computer.", "Only to jot down notes in meetings. I remember things better that way. Then I type things up later, if I can still understand what I wrote."],
      ["Is your handwriting easy to read?", "Chữ bạn có dễ đọc không?", "I think it is OK. When I write slowly it is nice, but when I am in a hurry it is bad.", "Not really. It used to be neat and tidy, but years of typing have ruined it. These days even I can barely read my own shopping list."],
      ["How did you learn to write?", "Bạn học viết thế nào?", "My first teacher showed us how to write each letter. We wrote the same letter many times on a page.", "The traditional way, copying the same letter for a whole page with a fountain pen. It was dull, but I suppose it's all muscle memory in the end."],
      ["Do you think handwriting is still important?", "Bạn có nghĩ chữ viết tay còn quan trọng không?", "Yes, because students still write in exams. Good handwriting also gives a good impression.", "For everyday life, less and less. But a handwritten card has a personal touch that a message never will. I've kept every one my grandfather sent me."],
      ["Will computers replace handwriting one day?", "Một ngày nào đó máy tính có thay chữ viết tay không?", "Maybe in offices, but not in schools. Small children need to learn to write with a pen.", "In offices they already have. I doubt it'll disappear completely, though, because a pen never runs out of battery and scribbling helps people think."],
    ],
    [["When do children start writing in your country?", "Trẻ em nước bạn bắt đầu tập viết khi nào?"], ["How can children improve their handwriting?", "Trẻ em làm sao để viết chữ đẹp hơn?"], ["What does handwriting tell you about a person?", "Chữ viết nói gì về một người?"]],
  ),
  "part-1/letters-and-emails": t(
    "\"Email\" vừa là danh từ vừa là động từ: \"I emailed her\". Trả lời thư là \"reply to an email\".",
    [["get straight to the point", "vào thẳng vấn đề"], ["strike the right tone", "chọn đúng giọng điệu"], ["in person", "gặp trực tiếp"], ["piling up", "chất đống"], ["heartfelt", "chân thành"], ["break bad news", "báo tin xấu"]],
    [
      ["Do you write many emails?", "Bạn có viết nhiều email không?", "Yes, I write about ten emails every day for my job. I send them to customers and my manager.", "At work, yes, perhaps ten or fifteen a day. If I take a day off, they start piling up, so I try to clear them first thing in the morning."],
      ["Who do you usually write to?", "Bạn thường viết cho ai?", "I usually write to my customers. With my friends and family I use messages, not email.", "Mainly customers and colleagues in other offices. I can't remember the last time I emailed a friend. We send voice messages instead."],
      ["What kind of email is hard to write?", "Loại email nào khó viết?", "It is hard to say no to someone or to say sorry. I need to choose polite words.", "Anything where I have to break bad news. It takes me ages to strike the right tone, because I want to be clear without sounding cold."],
      ["Do you prefer to email, to phone or to meet people?", "Bạn thích email, gọi điện hay gặp trực tiếp?", "I prefer email for work because I can check my words. But for important things, I like to meet.", "Email for facts and figures, because there's a record and you can get straight to the point. But if there's any chance of a misunderstanding, I'd rather talk in person."],
      ["Will people still write letters in the future?", "Sau này người ta còn viết thư tay không?", "I think only a few people will write letters. Email is faster, but letters are more special.", "A few will, precisely because it's rare. My friend wrote me a heartfelt letter when I left my last job, and it meant much more than an email would have."],
    ],
    [["How do you feel when you receive a letter?", "Bạn thấy thế nào khi nhận được thư?"], ["Do you find it hard to think of what to write?", "Bạn có thấy khó nghĩ ra điều để viết không?"], ["What emails make you feel excited?", "Email nào làm bạn hào hứng?"], ["What is the difference between an email and a letter?", "Email và thư tay khác nhau thế nào?"]],
  ),
  "part-1/messages-and-calls": t(
    "\"Text\" dùng như động từ: \"I'll text you\". Gọi cho ai là \"call someone\", không có \"to\".",
    [["get back to", "trả lời lại sau"], ["take the hint", "hiểu ý"], ["read between the lines", "đọc hiểu ẩn ý"], ["voice messages", "tin nhắn thoại"], ["hang up", "cúp máy"], ["leave me on read", "xem tin mà không trả lời"]],
    [
      ["How often do you send text messages?", "Bạn nhắn tin thường xuyên thế nào?", "I send messages every day, maybe fifty times. I talk with my friends and my family on Zalo.", "Constantly. I've got a family group, a work group and about six others. I use voice messages a lot too, because I'm lazy about typing."],
      ["Do you prefer to text or to call?", "Bạn thích nhắn tin hay gọi điện?", "I prefer to text because I can answer later. But I call my parents because they like to hear my voice.", "Text, for most things, since people can get back to you when it suits them. My mum's the exception. She rings me, talks for an hour and never wants to hang up."],
      ["What do you do if someone doesn't answer your call?", "Bạn làm gì nếu ai đó không nghe máy?", "I send them a message and wait. If it is important, I call again after ten minutes.", "I send a quick message saying what it's about. I don't ring again unless it's urgent. If I've called twice, I take the hint and leave them alone."],
      ["When is it better to text than to call?", "Khi nào nhắn tin tốt hơn gọi?", "It is better to text when the person is in a meeting or sleeping. It doesn't disturb them.", "When the other person might be busy, or when they need the details later, like an address. Calling somebody just to give them a phone number makes no sense."],
      ["Have you ever found it hard to reply to a message?", "Bạn đã bao giờ thấy khó trả lời một tin nhắn chưa?", "Yes. A friend asked to borrow money, and I didn't know what to say. I waited one day to answer.", "Yes, when a friend's reply was just one word and I couldn't tell if she was upset. It's hard to read between the lines. She used to leave me on read when she was angry, so I rang her."],
    ],
    [["Do you reply to messages quickly?", "Bạn có trả lời tin nhắn nhanh không?"], ["Do you ever send messages to the wrong person?", "Bạn có bao giờ nhắn nhầm người không?"]],
  ),
  "part-1/news-and-newspapers": t(
    "\"News\" không đếm được: \"The news is good\". Một tin là \"a piece of news\", không nói \"a news\".",
    [["keep up with", "theo kịp"], ["breaking news", "tin nóng"], ["in depth", "chuyên sâu"], ["skim through", "đọc lướt"], ["a reliable source", "nguồn đáng tin"], ["catch your eye", "đập vào mắt"]],
    [
      ["Do you read newspapers?", "Bạn có đọc báo không?", "I don't read paper newspapers. I read news on my phone every morning when I drink coffee.", "Not printed ones, no. I skim through the headlines on my phone over breakfast. My grandfather's the only person I know who still buys a paper every day."],
      ["What kind of news are you interested in?", "Bạn quan tâm loại tin nào?", "I am interested in sports and technology. I don't read much about politics.", "Technology and local news, mostly. I like knowing what's being built near me. I keep up with football as well, or I'd have nothing to say at lunch."],
      ["Do you prefer local news or international news?", "Bạn thích tin trong nước hay quốc tế?", "I prefer local news because it is about my life. But I also read some international news to learn English.", "Local, because it affects me directly. If a road's being closed, I need to know. I do follow big international stories in English, though, partly for practice."],
      ["Is the internet a good way to get news?", "Internet có phải cách tốt để đọc tin không?", "Yes, it is fast and free. But there is a lot of fake news, so we must be careful.", "It's quick, especially for breaking news, but you have to check it comes from a reliable source. I've been fooled by old photos shared as if they were new."],
      ["Do you prefer magazines or newspapers?", "Bạn thích tạp chí hay báo?", "I prefer magazines because they have nice pictures. I read them when I wait at the hair salon.", "Magazines, because they cover things in depth instead of repeating what I've already seen online. A good cover will always catch your eye, too."],
    ],
    [["Is it important to follow the news?", "Theo dõi tin tức có quan trọng không?"], ["When did you start reading the news?", "Bạn bắt đầu đọc tin tức từ khi nào?"], ["How do newspapers attract readers?", "Báo chí thu hút người đọc bằng cách nào?"], ["Do young people in your country read newspapers?", "Người trẻ nước bạn có đọc báo không?"]],
  ),
  "part-1/colours": t(
    "\"Colour\" (Anh), \"color\" (Mỹ). Màu nhạt là \"light blue\", màu đậm là \"dark blue\".",
    [["suits me", "hợp với tôi"], ["brighten up", "làm sáng sủa hơn"], ["associated with", "gắn liền với"], ["show the dirt", "dễ lộ vết bẩn"], ["go for", "chọn"], ["goes well with", "hợp với"]],
    [
      ["What is your favourite colour?", "Bạn thích màu nào nhất?", "My favourite colour is blue. It makes me think of the sea, and I feel calm when I see it.", "Blue, and it has been since I was little. It reminds me of the sea, and as people keep telling me, dark blue suits me."],
      ["Is there a colour you don't like?", "Có màu nào bạn không thích không?", "I don't like brown because I think it looks old and sad. I never wear brown clothes.", "I'm not keen on brown, at least not in clothes. And I avoid white shoes, not because they're ugly but because they show the dirt after one rainy day."],
      ["Do colours have special meanings in your country?", "Màu sắc có ý nghĩa đặc biệt ở nước bạn không?", "Yes. Red means good luck, so we use it at Tet and at weddings. White is for funerals.", "Yes. Red's associated with luck, so you see it everywhere at Tet and at weddings. White's more complicated, because it's traditionally worn at funerals."],
      ["Is colour important when you buy something?", "Khi mua đồ, màu sắc có quan trọng với bạn không?", "Yes, especially for clothes and bags. But for a phone or a fan, I care more about the price.", "For clothes, very. I check that it goes well with what I already own. For things like a kettle, I couldn't care less as long as it works."],
      ["What colour would you paint your room?", "Bạn sẽ sơn phòng mình màu gì?", "I would paint it light yellow because it looks warm. Dark colours make the room look small.", "I'd go for a pale yellow. My room doesn't get much sun, so something warm would brighten up the place without making it feel smaller."],
    ],
    [["Did you like the same colours when you were a child?", "Hồi nhỏ bạn có thích những màu đó không?"], ["Do you prefer light or dark colours?", "Bạn thích màu sáng hay màu tối?"], ["Do you often wear your favourite colour?", "Bạn có hay mặc màu yêu thích không?"], ["Do different kinds of people like different colours?", "Người khác nhau có thích màu khác nhau không?"]],
  ),
};

/** Câu hỏi giám khảo cần mp3 (câu mẫu dùng giọng trình duyệt) */
export const ieltsAudioTexts = (examinerOf: (slug: string) => Voice): { text: string; voice: Voice }[] =>
  Object.entries(IELTS_PART1).flatMap(([slug, c]) => [...c.questions, ...c.more].map((q) => ({ text: q.q, voice: examinerOf(slug) })));
