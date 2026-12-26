// IELTS Reading, module 2 (True, False, Not Given) và module 3 (Matching Headings).
// Bài đọc tự viết từ các nghiên cứu, tư liệu công khai; không lấy từ đề có sẵn.
import { lesson, mc, passage, rules, TF, todo, words, YN } from "./build";
import type { CourseLesson } from "./types";
import { READING_X as X } from "./reading-extra";

const C = "ielts-reading";

export const READING_2: CourseLesson[] = [
  lesson(C, "tfng-phan-biet", "Phân biệt False và Not Given", "Sau buổi này bạn biết khi nào chọn False, khi nào chọn Not Given, thay vì đoán.", [
    [{
      t: "quiz", title: "Đúng, sai hay không biết?", intro: "Đọc một câu rồi trả lời. Chỉ dựa vào câu đó, không dùng hiểu biết riêng.",
      passage: { title: "Mai's café", paras: [{ text: "Mai opened her café in Hue in 2015. It is closed on Mondays. She makes all the cakes herself." }] },
      qs: [
        mc("k1", "The café opened in 2015.", TF, 0, "Bài nói đúng như vậy."),
        mc("k2", "The café is open every day.", TF, 1, "Bài nói đóng cửa thứ Hai, trái với every day. Có câu nói ngược lại thì chọn False."),
        mc("k3", "The cakes are cheap.", TF, 2, "Bài nói về bánh nhưng không nói giá. Không có câu nào xác nhận hay phủ nhận thì chọn Not Given."),
      ],
    }],
    [
      { t: "text", title: "Một câu hỏi để phân biệt", body: ["Khi thấy câu hỏi không khớp với bài, hãy tự hỏi: “Tôi có chỉ được câu nào trong bài chứng minh điều này là sai không?”", "Chỉ được thì chọn False. Không chỉ được thì chọn Not Given, kể cả khi bạn biết ngoài đời điều đó sai."] },
      rules("Ba kết luận",
        "True | Bài nói cùng ý, thường bằng từ khác: opened và started business.",
        "False | Bài nói một điều không thể cùng đúng với câu hỏi: closed on Mondays và open every day.",
        "Not Given | Bài có nhắc tới người hoặc vật đó, nhưng không nói điều câu hỏi đang nói."),
      rules("Cách làm từng câu",
        "1. Tách câu hỏi thành các phần | Ai, làm gì, khi nào, bao nhiêu. Mỗi phần đều phải khớp thì mới True.",
        "2. Tìm chỗ trong bài | Câu hỏi đi theo thứ tự bài, nên câu sau nằm phía dưới câu trước.",
        "3. So từng phần | Phần nào bị bài nói ngược lại thì False. Phần nào bài không nhắc tới thì Not Given.",
        "4. Không tìm quá lâu | Tìm tới chỗ của câu kế tiếp mà vẫn không thấy thì rất có thể là Not Given."),
    ],
    [{
      t: "quiz", title: "Tập so từng phần", intro: "Mỗi câu hãy chỉ ra phần làm bạn quyết định.",
      passage: passage("A small library", "The village library was built in 1962 with money from local farmers. It has about 4,000 books, and most of them are about history. Two volunteers look after it at weekends. In 2020 a storm damaged the roof, but nobody was hurt."),
      qs: [
        mc("t1", "Farmers paid for the library building.", TF, 0, "Built with money from local farmers cùng ý với farmers paid for."),
        mc("t2", "Most of the books are novels.", TF, 1, "Bài nói most of them are about history. Hai ý không thể cùng đúng."),
        mc("t3", "The volunteers are retired teachers.", TF, 2, "Có nhắc volunteers nhưng không nói trước đây họ làm nghề gì."),
        mc("t4", "Some people were injured in the storm.", TF, 1, "Nobody was hurt nói ngược lại."),
        mc("t5", "The roof was repaired in 2021.", TF, 2, "Bài chỉ nói mái bị hỏng, không nói đã sửa hay chưa."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "1 bài đọc, 7 câu True, False, Not Given, 10 phút. Câu hỏi đi theo thứ tự bài.",
      passage: passage("The clever arms of the octopus",
        "Most animals that we call intelligent have a backbone. The octopus does not. It belongs to the same large group of animals as snails and oysters, yet it can open jars, find its way through a maze and recognise the people who feed it.",
        "Its nervous system is arranged in an unusual way. Around two thirds of an octopus's nerve cells are not in its head but in its eight arms. An arm can taste what it touches, and it can carry out simple movements without waiting for orders from the brain. Researchers are still discussing how the brain and the arms share the work.",
        "Octopuses are also known for causing trouble in laboratories. Staff at more than one research centre have reported animals that squirted water at the lights until they went out. Some scientists believe the animals disliked the brightness, while others suggest that they were simply bored.",
        "The most famous of them is Inky, who lived in an aquarium in New Zealand. One night in 2016 workers left a small gap at the top of his tank after some repairs. Inky climbed out, crossed the floor and slid down a drainpipe that led to the sea. He was never seen again.",
        "All this ability is packed into a short life. An octopus grows quickly and usually dies soon after it has produced young. It is not taught anything by its parents, so whatever it knows, it has to discover alone."),
      qs: [
        mc("1", "The octopus and the snail belong to the same large group of animals.", TF, 0, "Belongs to the same large group of animals as snails.", { evidence: "It belongs to the same large group of animals as snails and oysters" }),
        mc("2", "Most of an octopus's nerve cells are in its head.", TF, 1, "Bài nói khoảng hai phần ba nằm ở tay, không phải ở đầu.", { evidence: "Around two thirds of an octopus's nerve cells are not in its head but in its eight arms." }),
        mc("3", "An octopus arm can sometimes move without instructions from the brain.", TF, 0, "Without waiting for orders from the brain cùng ý.", { evidence: "it can carry out simple movements without waiting for orders from the brain" }),
        mc("4", "Scientists agree about why octopuses squirt water at lights.", TF, 1, "Some … while others cho thấy họ không thống nhất.", { evidence: "Some scientists believe the animals disliked the brightness, while others suggest that they were simply bored." }),
        mc("5", "Inky had tried to escape before 2016.", TF, 2, "Bài chỉ kể một đêm năm 2016, không nói trước đó có thử hay chưa.", { evidence: "One night in 2016 workers left a small gap at the top of his tank after some repairs." }),
        mc("6", "Inky was found in the sea a few days later.", TF, 1, "Never seen again nói ngược lại.", { evidence: "He was never seen again." }),
        mc("7", "Young octopuses learn from their parents.", TF, 1, "Not taught anything by its parents nói ngược lại.", { evidence: "It is not taught anything by its parents" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "backbone | /ˈbækbəʊn/ | xương sống | Snails do not have a backbone.",
      "recognise | /ˈrekəɡnaɪz/ | nhận ra | It can recognise people.",
      "nervous system | /ˈnɜːvəs ˌsɪstəm/ | hệ thần kinh | The nervous system controls the body.",
      "carry out | /ˌkæri ˈaʊt/ | thực hiện | They carried out a test.",
      "suggest | /səˈdʒest/ | cho rằng, gợi ý | Some scientists suggest they were bored.",
      "gap | /ɡæp/ | khe hở | There was a small gap at the top."])],
    todo("Làm thêm trước buổi sau", "Lấy một đoạn tin tiếng Anh ngắn. Tự viết 2 câu True, 2 câu False, 2 câu Not Given.", "Với mỗi câu False, gạch chân đúng câu trong bài nói ngược lại. Không gạch được thì câu đó phải là Not Given."),
  ]),

  lesson(C, "tfng-tu-tuyet-doi", "Bẫy từ tuyệt đối và so sánh", "Sau buổi này bạn không mất điểm vì những từ nhỏ như all, only, more than, first.", [
    [{
      t: "quiz", title: "Một từ làm đổi đáp án", intro: "Bài nói: Many students at the school cycle to class, and a few come by bus.", qs: [
        mc("k1", "All students cycle to class.", TF, 1, "A few come by bus nên không thể là all."),
        mc("k2", "Some students take the bus.", TF, 0, "A few come by bus cùng ý với some take the bus."),
        mc("k3", "More students cycle now than in the past.", TF, 2, "Bài chỉ nói hiện tại, không so với trước đây."),
      ],
    }],
    [
      { t: "text", title: "Từ nhỏ quyết định đáp án", body: ["Người ra đề thường giữ nguyên gần hết nội dung và chỉ đổi một từ nhỏ. Bạn thấy mọi thứ quen quen rồi chọn True. Hãy khoanh các từ dưới đây ngay khi đọc câu hỏi."] },
      rules("Bốn nhóm từ phải khoanh",
        "Số lượng | all, every, most, some, few, none. Many không phải all.",
        "Tần suất | always, usually, sometimes, never. Usually không phải always.",
        "Giới hạn | only, the first, the main, the best. Bài nói one of the main reasons thì the main reason chưa chắc đúng.",
        "So sánh | more than, as … as, the same. Bài phải nhắc cả hai bên thì mới có so sánh."),
      rules("Bài so sánh hai thứ thì sao?",
        "Bài nêu số của cả hai | Tự so được: A 20, B 35, vậy B nhiều hơn là True.",
        "Bài chỉ nêu một bên | Not Given, dù bạn đoán được bên kia.",
        "Bài nói hai bên khác nhau nhưng không nói bên nào hơn | Vẫn là Not Given."),
    ],
    [{
      t: "quiz", title: "Khoanh rồi mới chọn",
      passage: passage("Two buses", "The red bus and the blue bus both go to the airport. The red bus usually takes 40 minutes, although it can be slower in the morning. The blue bus costs 20,000 dong. Tourists often choose the red bus because it has space for large bags."),
      qs: [
        mc("t1", "The red bus always takes 40 minutes.", TF, 1, "Usually và can be slower nói ngược với always."),
        mc("t2", "The blue bus is cheaper than the red bus.", TF, 2, "Chỉ có giá xe xanh, không có giá xe đỏ nên không so được."),
        mc("t3", "Only tourists use the red bus.", TF, 2, "Bài nói khách du lịch hay chọn, không nói người khác có đi hay không."),
        mc("t4", "There is room for big bags on the red bus.", TF, 0, "Has space for large bags cùng ý."),
        mc("t5", "Neither bus goes to the airport.", TF, 1, "Both go to the airport nói ngược lại."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "1 bài đọc, 7 câu, 10 phút. Khoanh từ chỉ số lượng, tần suất, so sánh trước khi tìm trong bài.",
      passage: passage("Sleeping in dangerous places",
        "Every animal that scientists have studied carefully seems to need some form of sleep. This is a puzzle, because a sleeping animal cannot watch for enemies. Nature has produced several surprising answers.",
        "Dolphins must come to the surface to breathe, so they cannot switch off completely. Instead, one half of the brain sleeps while the other half stays awake. Some birds can do the same thing, and ducks at the edge of a group often keep one eye open, the one that faces away from the others.",
        "In 2016 a team led by Niels Rattenborg fitted small recorders to great frigatebirds, large seabirds that may stay in the air for weeks. The recordings showed that the birds do sleep while flying, but for less than an hour a day in total. On land the same birds slept for many hours.",
        "Chinstrap penguins in Antarctica have another method. While they guard their eggs, they fall asleep more than 10,000 times a day, each time for only a few seconds. Added together, these tiny naps come to over eleven hours.",
        "Large plant-eaters have less time to spare. Elephants in the wild sleep for about two hours a day on average, and on some nights they do not sleep at all. Elephants in zoos, where food is brought to them and there are no lions, sleep longer."),
      qs: [
        mc("1", "Scientists have found several large animals that never need sleep.", TF, 1, "Every animal … seems to need some form of sleep nói ngược lại.", { evidence: "Every animal that scientists have studied carefully seems to need some form of sleep." }),
        mc("2", "A dolphin's whole brain sleeps at the same time.", TF, 1, "Một nửa ngủ, nửa kia thức.", { evidence: "one half of the brain sleeps while the other half stays awake" }),
        mc("3", "Ducks sleep more than dolphins do.", TF, 2, "Bài nhắc cả hai con nhưng không so thời gian ngủ.", { evidence: "Some birds can do the same thing" }),
        mc("4", "Great frigatebirds sleep more on land than in the air.", TF, 0, "Dưới một giờ khi bay, nhiều giờ khi ở trên đất. Hai số đều có nên so được.", { evidence: "On land the same birds slept for many hours." }),
        mc("5", "Each penguin nap lasts about a minute.", TF, 1, "Only a few seconds nói ngược lại.", { evidence: "each time for only a few seconds" }),
        mc("6", "Wild elephants sleep every night.", TF, 1, "On some nights they do not sleep at all nói ngược với every.", { evidence: "on some nights they do not sleep at all" }),
        mc("7", "Elephants in zoos sleep longer than wild elephants.", TF, 0, "Bài so hai nhóm rõ ràng.", { evidence: "Elephants in zoos, where food is brought to them and there are no lions, sleep longer." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "surface | /ˈsɜːfɪs/ | bề mặt | Dolphins come to the surface to breathe.",
      "edge | /edʒ/ | rìa, mép | It stood at the edge of the group.",
      "guard | /ɡɑːd/ | canh giữ | They guard their eggs.",
      "nap | /næp/ | giấc ngủ ngắn | I took a short nap.",
      "on average | /ɒn ˈævərɪdʒ/ | trung bình | They sleep two hours a day on average.",
      "in the wild | /ɪn ðə ˈwaɪld/ | trong tự nhiên | Elephants in the wild sleep less."])],
    todo("Làm thêm trước buổi sau", "Đọc lại 7 câu hỏi của bài hôm nay, đổi một từ nhỏ trong mỗi câu để đáp án thay đổi. Ví dụ đổi every night thành most nights.", "Ghi 5 cặp từ hay bị đánh tráo vào sổ: many và all, usually và always, may và will, one of và the only, more và the most."),
  ]),

  X["tfng-cau-hai-y"],
  X["tfng-viet-lai"],

  lesson(C, "yes-no-not-given", "Yes, No, Not Given: ý của tác giả", "Sau buổi này bạn tách được ý của tác giả với ý của người khác, và làm 8 câu trong 11 phút.", [
    [{
      t: "quiz", title: "Ai đang nói?", intro: "Đọc: “Some people say city life is lonely. I have never found this to be true.”", qs: [
        mc("k1", "The writer thinks city life is lonely.", YN, 1, "Đó là ý của some people. Tác giả nói never found this to be true."),
        mc("k2", "Some people believe that city life is lonely.", YN, 0, "Đúng câu đầu."),
        mc("k3", "The writer has always lived in a city.", YN, 2, "Không có thông tin tác giả sống ở đâu, bao lâu."),
      ],
    }],
    [
      { t: "text", title: "Khác True, False ở chỗ nào", body: ["True, False hỏi về sự thật trong bài. Yes, No hỏi tác giả nghĩ gì. Cách làm giống nhau, nhưng bài thường có nhiều người lên tiếng, và đề hay đưa ý của người khác ra bẫy bạn."] },
      rules("Từ cho biết ý của tác giả",
        "Nói thẳng | I believe, in my view, clearly, there is no doubt that.",
        "Đánh giá | unfortunately, surprisingly, it is a mistake to, wisely.",
        "Khuyên | should, need to, ought to.",
        "Phản đối | this ignores, however, but this is not the whole story."),
      rules("Từ cho biết ý của người khác",
        "Some people argue, critics say | Đọc tiếp câu sau để biết tác giả có đồng ý không.",
        "It is often said that | Rất hay được theo sau bởi but hoặc however.",
        "According to Dr X | Là ý của Dr X. Chỉ là ý tác giả khi tác giả nói thêm rằng đồng ý."),
    ],
    [{
      t: "quiz", title: "Tìm ý tác giả",
      passage: passage("Homework for young children", "It is often said that homework teaches children to be responsible. I doubt it. Most seven-year-olds do their homework only because a parent is sitting beside them. Reading together for ten minutes would be a far better use of the evening. Older pupils, of course, are a different matter."),
      qs: [
        mc("t1", "Homework makes young children responsible.", YN, 1, "Đó là điều often said. Tác giả viết I doubt it."),
        mc("t2", "Many young children need a parent beside them to finish homework.", YN, 0, "Only because a parent is sitting beside them."),
        mc("t3", "Reading together is more useful than homework for young children.", YN, 0, "A far better use of the evening."),
        mc("t4", "Older pupils should do two hours of homework a day.", YN, 2, "Tác giả chỉ nói older pupils thì khác, không nói bao lâu."),
      ],
    }],
    [{
      t: "test", minutes: 11, intro: "1 bài, 8 câu Yes, No, Not Given về ý của tác giả, 11 phút.",
      passage: passage("Put the camera down",
        "At any famous painting today you will meet the same scene: a row of raised arms, each holding a phone. It is easy to laugh at these visitors, and many newspaper writers do. I think this is unfair. People take photographs because they care about the moment, not because they are bored by it.",
        "Still, there is a price to pay. The psychologist Linda Henkel took students around a museum and asked them to photograph some objects and only look at others. The next day they remembered less about the objects they had photographed. She suggested that when we press the button, we are asking the camera to remember for us.",
        "What interests me more is the second part of her work. Students who were told to zoom in on one detail did not lose the memory. They even remembered parts of the object that were outside the picture. The problem, then, is not the camera. It is the speed with which we use it.",
        "Some museums have answered the problem by banning photography altogether. This is a poor solution. It treats adults like children, and it takes away something that brings younger visitors through the door. A better idea would be to invite people to take one picture, slowly, of the thing they like most.",
        "As for the thousands of photographs already sleeping in our phones, I suspect that most of them will never be looked at again. A memory that is stored but not visited is not much of a memory. If you want to keep a day, choose five pictures from it, and tell someone the story behind each one."),
      qs: [
        mc("1", "It is reasonable to laugh at visitors who photograph paintings.", YN, 1, "Tác giả viết I think this is unfair.", { evidence: "I think this is unfair." }),
        mc("2", "People take photographs because the moment matters to them.", YN, 0, "Care about the moment cùng ý.", { evidence: "People take photographs because they care about the moment, not because they are bored by it." }),
        mc("3", "Henkel's students enjoyed the museum visit.", YN, 2, "Bài nói họ nhớ gì, không nói có thích hay không.", { evidence: "The psychologist Linda Henkel took students around a museum" }),
        mc("4", "The camera itself is the cause of the memory problem.", YN, 1, "The problem, then, is not the camera.", { evidence: "The problem, then, is not the camera." }),
        mc("5", "Museums are right to ban photography.", YN, 1, "Tác giả gọi đó là a poor solution.", { evidence: "This is a poor solution." }),
        mc("6", "Taking pictures attracts young people to museums.", YN, 0, "Brings younger visitors through the door.", { evidence: "it takes away something that brings younger visitors through the door" }),
        mc("7", "Phone companies should limit the number of photographs people can store.", YN, 2, "Tác giả nói về ảnh trong điện thoại, không nhắc các công ty.", { evidence: "the thousands of photographs already sleeping in our phones" }),
        mc("8", "Most photographs on people's phones will not be viewed again.", YN, 0, "I suspect that most of them will never be looked at again.", { evidence: "I suspect that most of them will never be looked at again" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "unfair | /ʌnˈfeə/ | không công bằng | I think this is unfair.",
      "detail | /ˈdiːteɪl/ | chi tiết | They zoomed in on one detail.",
      "ban | /bæn/ | cấm | Some museums ban photography.",
      "solution | /səˈluːʃn/ | giải pháp | This is a poor solution.",
      "suspect | /səˈspekt/ | ngờ rằng | I suspect that few people know this.",
      "store | /stɔː/ | lưu trữ | We store thousands of pictures."])],
    todo("Làm thêm trước buổi sau", "Đọc một bài ý kiến tiếng Anh. Gạch chân bằng 2 màu: ý của tác giả và ý của người khác.", "Đọc lại những câu bạn sai trong 3 buổi. Đếm xem bạn hay nhầm False thành Not Given hay ngược lại, rồi ghi ra giấy để nhớ khi thi."),
  ]),

  lesson(C, "headings-y-chinh", "Tìm câu mang ý chính của đoạn", "Sau buổi này bạn chọn tiêu đề dựa vào ý chính của đoạn, không dựa vào một từ giống nhau.", [
    [{
      t: "pick", title: "Câu nào nói thay cho cả đoạn?", items: [
        { id: "k1", sentences: ["Bees visit flowers for food.", "Without bees, a third of what we eat would disappear.", "Apples, almonds and coffee all depend on them.", "Farmers in some countries even rent hives by lorry."], answer: 1, why: "Các câu khác là ví dụ và giải thích cho việc con người cần ong để có thức ăn." },
        { id: "k2", sentences: ["The first lifts were used only for goods.", "People were afraid that the rope would break.", "Then Elisha Otis showed a brake that stopped a falling lift.", "Trust in the lift was won in one afternoon, and tall buildings became possible."], answer: 3, why: "Ý chính nằm ở câu cuối: con người bắt đầu tin thang máy, nhờ vậy có nhà cao tầng." },
      ],
    }],
    [
      { t: "text", title: "Đọc đoạn trước, nhìn tiêu đề sau", body: ["Danh sách tiêu đề luôn dài hơn số đoạn. Nếu đọc tiêu đề trước, bạn sẽ đi tìm từ giống nhau và dễ sập bẫy. Hãy đọc đoạn, tự nói ý chính trong 5 đến 8 từ tiếng Việt, rồi mới tìm tiêu đề gần nhất với câu bạn vừa nói."] },
      rules("Ý chính hay nằm ở đâu",
        "Câu đầu | Phổ biến nhất. Nhưng đừng dừng ở đó.",
        "Câu sau but, however, yet | Câu đầu chỉ là lời dẫn, ý thật nằm sau từ này.",
        "Câu cuối | Khi đoạn kể chuyện rồi mới rút ra kết luận.",
        "Không có câu nào | Bạn phải tự gộp: ba ví dụ về chi phí thì ý chính là chi phí."),
      rules("Bốn bước",
        "1. Đọc câu đầu và câu cuối | Đoán ý chính.",
        "2. Lướt phần giữa | Kiểm tra xem có từ chuyển hướng không.",
        "3. Nói ý chính bằng tiếng Việt | Ngắn thôi, như đặt tên cho một bức ảnh.",
        "4. Chọn tiêu đề và gạch đi | Đoạn dễ làm trước, đoạn khó để sau khi danh sách đã ngắn lại."),
    ],
    [{
      t: "quiz", title: "Đặt tên cho đoạn",
      passage: passage("Coffee and tea",
        "Coffee arrived in Vietnam in the nineteenth century. For decades it was a small crop. After 1986, however, farmers planted it on a huge scale, and within fifteen years the country had become the second largest producer in the world.",
        "Tea needs patience. The leaves are picked by hand, usually early in the morning. They are then left to dry a little, rolled, and heated. A mistake at any of these points can ruin the taste."),
      qs: [
        mc("t1", "Đoạn A", ["How coffee reached Vietnam", "The rapid growth of a crop", "Why people drink coffee"], 1, "However chuyển sang ý chính: tăng rất nhanh từ sau 1986. Chuyện cà phê tới Việt Nam chỉ là câu dẫn."),
        mc("t2", "Đoạn B", ["A process that needs care", "The best time to pick tea", "Different kinds of tea"], 0, "Cả đoạn kể các bước và nói sai một bước là hỏng. Giờ hái chỉ là một chi tiết."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "Bài có 5 đoạn A–E. Chọn tiêu đề cho từng đoạn từ danh sách 7 tiêu đề (2 cái thừa), 10 phút.",
      passage: passage("Farming above the street",
        "On a summer afternoon the flat roofs of a big city are among its least pleasant places. They are hot, grey and empty. To a growing number of people, however, they look like fields that nobody is using. In New York a few of them already produce tomatoes, lettuce and honey.",
        "The best known example is Brooklyn Grange. Its largest farm covers a roof of 140,000 square feet and is reported to grow around 30,000 pounds of vegetables a year. The company also sells flowers, teaches classes and rents out its space for weddings, because vegetables alone would not pay the bills.",
        "The city has its own reasons to help. When heavy rain falls on hard surfaces, it rushes into the drains and can carry dirty water into the rivers. Soil on a roof acts like a sponge. According to the city, one large farm can hold more than 175,000 gallons of water in a single storm.",
        "Not every building is suitable. Wet soil is extremely heavy, and an engineer must check that the roof can carry it. Old warehouses with strong concrete floors are ideal, while many modern offices are not. Water and a lift for equipment are needed as well, and plants must be protected from the wind.",
        "Scientists have also noticed a weakness. Vegetables need more fertiliser than grass, and some of it is washed away by the rain. One study found that a rooftop farm released far more nitrogen into the drains than it received from the air. New soil mixtures that hold on to these chemicals are now being tested."),
      qs: [
        mc("1", "Đoạn A", HA(), 3, "Câu chuyển hướng là however, they look like fields that nobody is using: chỗ bỏ trống có thể dùng.", { evidence: "To a growing number of people, however, they look like fields that nobody is using." }),
        mc("2", "Đoạn B", HA(), 0, "Đoạn kể nhiều nguồn thu và kết: vegetables alone would not pay the bills.", { evidence: "because vegetables alone would not pay the bills" }),
        mc("3", "Đoạn C", HA(), 5, "Cả đoạn nói về nước mưa và lợi ích cho thành phố.", { evidence: "Soil on a roof acts like a sponge." }),
        mc("4", "Đoạn D", HA(), 2, "Câu đầu là ý chính: Not every building is suitable.", { evidence: "Not every building is suitable." }),
        mc("5", "Đoạn E", HA(), 6, "Weakness là nhược điểm: phân bón trôi theo nước.", { evidence: "Vegetables need more fertiliser than grass, and some of it is washed away by the rain." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "produce | /prəˈdjuːs/ | sản xuất, làm ra | Roofs can produce vegetables.",
      "rent out | /ˌrent ˈaʊt/ | cho thuê | They rent out the space.",
      "drain | /dreɪn/ | cống thoát nước | Rain rushes into the drains.",
      "suitable | /ˈsuːtəbl/ | phù hợp | Not every building is suitable.",
      "weakness | /ˈwiːknəs/ | điểm yếu | The plan has one weakness.",
      "fertiliser | /ˈfɜːtəlaɪzə/ | phân bón | Vegetables need fertiliser."])],
    todo("Làm thêm trước buổi sau", "Chọn một bài báo tiếng Anh có 5 đoạn. Che tên bài, tự đặt tiêu đề cho từng đoạn, mỗi tiêu đề dưới 7 từ.", "Tìm trong bài đó một đoạn có however hoặc but, và xem ý chính nằm trước hay sau từ này."),
  ]),

  lesson(C, "headings-bay-chi-tiet", "Bẫy tiêu đề chỉ đúng một chi tiết", "Sau buổi này bạn loại được tiêu đề nghe rất quen nhưng chỉ nói về một câu trong đoạn.", [
    [{
      t: "quiz", title: "Tiêu đề nào quá hẹp?", intro: "Đoạn nói: xe đạp công cộng rẻ, giúp bớt kẹt xe, và tốt cho sức khỏe.", qs: [
        mc("k1", "Tiêu đề nào phủ hết cả đoạn?", ["The price of shared bikes", "The benefits of shared bikes", "Bikes and health"], 1, "Rẻ, bớt kẹt xe, khỏe người đều là lợi ích. Hai tiêu đề kia chỉ nói một phần."),
        mc("k2", "“The history of transport” sai vì sao?", ["Quá hẹp", "Quá rộng", "Ngược ý"], 1, "Đoạn chỉ nói xe đạp công cộng, không nói lịch sử giao thông."),
      ],
    }],
    [
      { t: "text", title: "Vì sao tiêu đề sai lại hấp dẫn", body: ["Tiêu đề sai thường chép đúng một từ nổi bật trong đoạn. Mắt bạn thấy từ đó và thấy yên tâm. Tiêu đề đúng thì hay viết bằng từ khác, nên trông có vẻ lạ."] },
      rules("Bốn kiểu tiêu đề sai",
        "Quá hẹp | Chỉ đúng với một câu, thường là một con số hoặc một tên riêng.",
        "Quá rộng | Nói về cả bài, không riêng đoạn này.",
        "Ngược ý | Đoạn nói thất bại, tiêu đề nói thành công.",
        "Đúng nhưng ở đoạn khác | Hai đoạn cùng nhắc tới tiền, một đoạn nói giá, một đoạn nói ai trả."),
      rules("Phép thử trước khi chốt",
        "Hỏi từng câu | Câu này có giải thích hay minh họa cho tiêu đề không? Quá nửa số câu không liên quan thì bỏ.",
        "Đổi tiêu đề thành câu hỏi | How the city paid thành How did the city pay? Đoạn có trả lời câu đó không?"),
    ],
    [{
      t: "quiz", title: "Loại cái quá hẹp, quá rộng",
      passage: passage("Three small notes",
        "Early umbrellas were heavy, made of wood and oiled cloth, and took an hour to dry. In 1852 Samuel Fox used thin steel ribs instead. The umbrella became light enough to carry every day, and sales grew quickly.",
        "Visitors complain that the old town is noisy, but residents have a different worry. Rents have doubled, small shops have closed, and young families are moving to the edge of the city."),
      qs: [
        mc("t1", "Đoạn A", ["Samuel Fox's early life", "A change of material that made a product popular", "The umbrella through the ages"], 1, "Đổi sang thép nên nhẹ và bán chạy. Không có chuyện đời Fox, cũng không kể cả lịch sử cái ô."),
        mc("t2", "Đoạn B", ["Noise in the old town", "Why visitors are unhappy", "How local people are affected"], 2, "But chuyển sang cư dân: tiền thuê, cửa hàng, gia đình trẻ. Tiếng ồn chỉ là câu dẫn."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "Bài có 5 đoạn A–E, danh sách 8 tiêu đề (3 cái thừa), 10 phút. Mỗi tiêu đề thừa đều có một từ giống trong bài.",
      passage: passage("How Copenhagen got back on its bicycle",
        "Visitors to Copenhagen often imagine that Danes have always cycled. In a way they are right: before the Second World War the streets were full of bicycles. But in the 1950s and 1960s families bought cars, cycle lanes were removed to make room for them, and the number of cyclists fell sharply.",
        "What stopped the car was not a clever plan but an empty tank. Denmark bought almost all its oil from abroad, and the crisis of 1973 hit it harder than most of its neighbours. To save fuel the government banned driving on Sundays. For a few weeks people walked, skated and cycled down the middle of the main roads, and many of them discovered that they enjoyed it.",
        "When the oil returned, so did the traffic, but the mood had changed. Tens of thousands of people joined demonstrations outside the City Hall. They were worried about pollution and about the children who were hurt on the roads, and they demanded safe space for bicycles.",
        "The city began to build. Its engineers did not simply paint a line on the road. They raised the cycle track a few centimetres above the cars and a few centimetres below the pavement, so that everyone could see and feel where they belonged. The idea was copied street by street over the next decades.",
        "Ask people in Copenhagen today why they cycle and few of them mention the climate. Most say that it is quick and easy. This may be the real lesson for other cities. People do not need to be told that cycling is good. They need to find that it is the simplest way to get to work."),
      qs: [
        mc("1", "Đoạn A", HB(), 4, "But đưa tới ý chính: xe đạp giảm mạnh khi có ô tô. “Always” trong tiêu đề khác là bẫy.", { evidence: "the number of cyclists fell sharply" }),
        mc("2", "Đoạn B", HB(), 1, "Khủng hoảng dầu làm người ta thử lại xe đạp.", { evidence: "What stopped the car was not a clever plan but an empty tank." }),
        mc("3", "Đoạn C", HB(), 6, "Demonstrations và demanded: người dân lên tiếng đòi thay đổi. Trẻ bị tai nạn chỉ là một lý do.", { evidence: "Tens of thousands of people joined demonstrations outside the City Hall." }),
        mc("4", "Đoạn D", HB(), 0, "Cả đoạn mô tả làn xe đạp nâng cao hơn mặt đường.", { evidence: "They raised the cycle track a few centimetres above the cars and a few centimetres below the pavement" }),
        mc("5", "Đoạn E", HB(), 3, "Người ta đạp xe vì nhanh và dễ, không phải vì khí hậu.", { evidence: "Most say that it is quick and easy." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "fall sharply | /fɔːl ˈʃɑːpli/ | giảm mạnh | The number of cyclists fell sharply.",
      "abroad | /əˈbrɔːd/ | nước ngoài | They bought oil from abroad.",
      "demonstration | /ˌdemənˈstreɪʃn/ | cuộc biểu tình | Thousands joined the demonstration.",
      "demand | /dɪˈmɑːnd/ | đòi hỏi | They demanded safe roads.",
      "pavement | /ˈpeɪvmənt/ | vỉa hè | Walk on the pavement.",
      "pollution | /pəˈluːʃn/ | ô nhiễm | Cars cause pollution."])],
    todo("Làm thêm trước buổi sau", "Với 3 tiêu đề thừa của bài hôm nay, viết ra câu trong bài đã làm bạn suýt chọn nó.", "Tự viết một tiêu đề quá hẹp và một tiêu đề quá rộng cho đoạn D."),
  ]),

  X["headings-gan-giong"],
  X["headings-doi-y"],

  lesson(C, "headings-tinh-gio", "Chọn tiêu đề cho 6 đoạn, tính giờ", "Sau buổi này bạn làm xong 6 đoạn trong 9 phút, theo thứ tự dễ trước, khó sau.", [
    [{
      t: "quiz", title: "Nhắc lại cách làm", qs: [
        mc("k1", "Bạn nên làm gì trước?", ["Đọc kỹ danh sách tiêu đề", "Đọc đoạn A rồi tự nói ý chính", "Tìm từ giống nhau"], 1, "Có ý chính trong đầu rồi mới nhìn danh sách."),
        mc("k2", "Đoạn B còn phân vân giữa 2 tiêu đề. Bạn làm gì?", ["Dừng lại đọc thêm 3 phút", "Ghi cả hai rồi sang đoạn C", "Chọn đại"], 1, "Làm xong đoạn khác, thường một trong hai tiêu đề sẽ có chủ."),
      ],
    }],
    [
      { t: "text", title: "Chia 9 phút thế nào", body: ["Trong bài thi, dạng này thường đứng đầu một phần 13 hoặc 14 câu. Bạn có khoảng 20 phút cho cả phần, nên 6 tiêu đề không được lấy quá 9 phút. Bù lại, đọc để chọn tiêu đề cũng là đọc cho các câu sau."] },
      rules("Ba lượt",
        "Lượt 1, 5 phút | Đọc từng đoạn, ghi ý chính 3 đến 5 chữ bên lề, điền ngay những đoạn chắc chắn.",
        "Lượt 2, 3 phút | Quay lại đoạn còn trống với danh sách đã ngắn hơn.",
        "Lượt 3, 1 phút | Không để trống câu nào. Sai không bị trừ điểm."),
      rules("Hai đoạn giành nhau một tiêu đề", "Tìm chỗ khác nhau | Hỏi: đoạn nào nói về nó trong hầu hết các câu, đoạn nào chỉ nhắc qua?", "Kiểm tra cái còn lại | Tiêu đề kia có hợp với đoạn thua không? Hợp cả hai thì yên tâm."),
    ],
    [{
      t: "quiz", title: "Ghi ý chính trong 5 chữ", intro: "Chọn cách ghi lề giúp bạn nhất. Giới hạn 20 giây mỗi đoạn.",
      passage: passage("Notes in the margin",
        "Paper money first appeared in China because coins were heavy. Merchants left their coins with a trusted shop and carried a written receipt instead.",
        "Critics said the tower would fall. Artists signed a letter calling it ugly. Twenty years later, the same city was printing it on postcards."),
      qs: [
        mc("t1", "Đoạn A", ["coins, China, shop", "giấy thay xu nặng", "history of money"], 1, "Ghi đủ quan hệ: cái gì thay cái gì, vì sao. Ba danh từ rời không giúp bạn chọn tiêu đề."),
        mc("t2", "Đoạn B", ["bị chê rồi được yêu", "tháp, họa sĩ", "20 năm"], 0, "Ý chính là sự đổi thái độ."),
      ],
    }],
    [{
      t: "test", minutes: 9, intro: "6 đoạn A–F, 9 tiêu đề (3 cái thừa), 9 phút. Bấm giờ như thi thật.",
      passage: passage("Bamboo: grass that builds houses",
        "Bamboo looks like a tree, but it is a grass. Like the grass in a garden, it sends up new stems from its roots after it is cut. Some species can be harvested for building after only three to five years, while a pine tree may need several decades.",
        "Engineers admire it for another reason. The strongest fibres lie on the outside of the hollow tube, exactly where they are needed most. For its weight, bamboo performs about as well as good timber, and it is remarkably hard to pull apart along its length.",
        "It does have enemies. The inside of the stem is full of starch, which attracts beetles and termites, and an untreated pole that touches wet ground may rot within a couple of years. For centuries this gave bamboo the name of “poor man's timber”.",
        "Builders today often solve the problem with borax, a cheap mineral salt. The poles are cut, holes are made through the inside, and they are left to lie in a bath of the solution for around two weeks. Because rain can wash the salt out again, a good roof and a dry stone base are just as important.",
        "In parts of Latin America, houses with walls of bamboo and mud have been built for generations. When strong earthquakes struck, many of the well-kept ones moved with the ground and stayed up while stiffer brick buildings cracked. Similar houses with a modern cement surface are now built on purpose in such areas.",
        "Even so, bamboo is rarely seen in large projects. No two poles are the same, which makes calculation difficult, and in many countries there are no official rules for using it. Without rules, insurance companies hesitate and architects choose steel. Several universities are now working on factory-made bamboo boards that behave in the same way every time."),
      qs: [
        mc("1", "Đoạn A", HC(), 5, "Mọc lại và thu hoạch sau 3 đến 5 năm: nguồn vật liệu nhanh có lại.", { evidence: "Some species can be harvested for building after only three to five years" }),
        mc("2", "Đoạn B", HC(), 2, "Đoạn nói vì sao ống tre khỏe: sợi nằm ở ngoài, khó kéo đứt.", { evidence: "The strongest fibres lie on the outside of the hollow tube, exactly where they are needed most." }),
        mc("3", "Đoạn C", HC(), 7, "Câu đầu: It does have enemies, rồi mối mọt và mục.", { evidence: "It does have enemies." }),
        mc("4", "Đoạn D", HC(), 0, "Đoạn kể cách ngâm borax để giữ tre bền.", { evidence: "Builders today often solve the problem with borax, a cheap mineral salt." }),
        mc("5", "Đoạn E", HC(), 3, "Nhà tre đứng vững khi động đất.", { evidence: "many of the well-kept ones moved with the ground and stayed up while stiffer brick buildings cracked" }),
        mc("6", "Đoạn F", HC(), 8, "Even so mở ra lý do tre ít được dùng trong công trình lớn.", { evidence: "Even so, bamboo is rarely seen in large projects." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "species | /ˈspiːʃiːz/ | loài | Some species grow very fast.",
      "harvest | /ˈhɑːvɪst/ | thu hoạch | It can be harvested after three years.",
      "hollow | /ˈhɒləʊ/ | rỗng | Bamboo is a hollow tube.",
      "rot | /rɒt/ | mục | Wood rots on wet ground.",
      "crack | /kræk/ | nứt | The brick wall cracked.",
      "hesitate | /ˈhezɪteɪt/ | do dự | Companies hesitate to pay."])],
    todo("Trước khi sang module Matching Information", "Làm lại bài này sau 3 ngày, mục tiêu 7 phút.", "Ghi lại kiểu tiêu đề sai bạn hay chọn nhất: quá hẹp, quá rộng, ngược ý hay ở đoạn khác."),
  ]),
];

// Danh sách tiêu đề dùng chung cho mọi câu của một bài
function HA() { return ["i  Several ways to earn money", "ii  The dangers of working high above the ground", "iii  Which roofs can be used", "iv  An empty space with possibilities", "v  Why city people prefer fresh food", "vi  Helping the city to manage rain", "vii  A problem that is still being solved"]; }
function HB() { return ["i  A design that kept everyone apart", "ii  A shortage that changed habits", "iii  A country that has always cycled", "iv  Convenience matters more than good intentions", "v  The years when cars took over", "vi  Teaching children to ride safely", "vii  Citizens ask for change", "viii  The cost of building new roads"]; }
function HC() { return ["i  Making the material last", "ii  Training builders in Latin America", "iii  The secret of its strength", "iv  Standing up to moving ground", "v  Bamboo in the garden", "vi  A material that quickly replaces itself", "vii  The rising price of timber", "viii  Natural weaknesses", "ix  What keeps it out of big buildings"]; }
