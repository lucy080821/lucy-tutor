// IELTS Reading, module 4 (Matching Information) và module 5 (Multiple Choice).
import { lesson, mc, passage, rules, todo, words } from "./build";
import type { CourseLesson } from "./types";
import { READING_X as X } from "./reading-extra";

const C = "ielts-reading";
const AE = ["A", "B", "C", "D", "E"];
const PEOPLE = ["A  Hans Slabbekoorn", "B  Elizabeth Derryberry", "C  Jeffrey Podos", "D  Ana Ruiz", "E  Tom Okello"];
const ENDS = ["A  before the insects reach them.", "B  because it produces less fruit.", "C  when a neighbour is attacked.", "D  by travelling through the air.", "E  that trees help one another.", "F  only after heavy rain.", "G  unless the soil is changed."];

export const READING_3: CourseLesson[] = [
  lesson(C, "matching-information", "Đoạn nào có thông tin này", "Sau buổi này bạn tìm được đoạn chứa một thông tin nhỏ, dù câu hỏi không theo thứ tự bài.", [
    [{
      t: "quiz", title: "Loại thông tin", intro: "Câu hỏi dạng này thường bắt đầu bằng một danh từ cho biết bạn phải tìm gì.", qs: [
        mc("k1", "“a comparison between two materials” yêu cầu tìm gì?", ["Hai vật liệu được so với nhau", "Tên một vật liệu", "Giá của vật liệu"], 0, "Comparison là so sánh, nên đoạn phải có cả hai và có từ như than, while."),
        mc("k2", "“an example of a mistake” yêu cầu tìm gì?", ["Định nghĩa lỗi", "Một lần cụ thể có người làm sai", "Cách sửa lỗi"], 1, "Example thì phải có một chuyện cụ thể."),
      ],
    }],
    [
      { t: "text", title: "Khác Matching Headings", body: ["Matching Headings hỏi ý chính của cả đoạn. Matching Information hỏi một chi tiết, có thể chỉ nằm trong nửa câu. Câu hỏi không theo thứ tự bài, một đoạn có thể là đáp án của hai câu, và có đoạn không được dùng tới.", "Vì tốn thời gian, hãy làm dạng này sau cùng trong mỗi bài đọc, khi bạn đã quen bài."] },
      rules("Danh từ mở đầu báo trước điều gì",
        "a reason for | Tìm because, so, due to.",
        "a description of how | Tìm các bước hoặc cách hoạt động.",
        "a reference to | Chỉ cần được nhắc tới, rất ngắn.",
        "a prediction, a warning | Tìm will, may, might, could.",
        "a comparison | Tìm than, while, unlike, twice as."),
      rules("Cách làm",
        "1. Gạch danh từ mở đầu và chủ đề | a reason for / the vault's location.",
        "2. Đoán đoạn nào có thể chứa | Dựa vào ý chính bạn đã ghi ở lề.",
        "3. Đọc kỹ đoạn đó | Thấy đúng loại thông tin mới chọn, không chọn vì cùng chủ đề."),
    ],
    [{
      t: "quiz", title: "Tìm đoạn",
      passage: passage("The night market",
        "The market opens at six and is busiest around nine. Twice as many people come on Saturday as on a weekday.",
        "It started by accident. A power cut in 1998 closed the shops, so sellers moved into the street, where there was moonlight.",
        "The city now plans to build a roof. Sellers fear that rents will rise and that some of them may have to leave."),
      qs: [
        mc("t1", "an explanation of how something began", ["A", "B", "C"], 1, "It started by accident, rồi có so nối nguyên nhân."),
        mc("t2", "a comparison between two days", ["A", "B", "C"], 0, "Twice as many … as on a weekday."),
        mc("t3", "a worry about the future", ["A", "B", "C"], 2, "Fear that rents will rise."),
      ],
    }],
    [{
      t: "test", minutes: 10, match: "Đoạn nào có thông tin này? Một đoạn có thể dùng 2 lần", intro: "Bài có 5 đoạn A–E, 7 câu, 10 phút. Câu hỏi không theo thứ tự bài.",
      passage: passage("A library of seeds",
        "On an island halfway between Norway and the North Pole, a concrete door stands out of the side of a mountain. Behind it a long tunnel leads to three rooms full of boxes. This is the Svalbard Global Seed Vault, opened by the Norwegian government in 2008, and the boxes contain more than a million samples of the world's crops.",
        "Many countries already have their own seed collections, but these are easily lost. Fires, floods, wars and simple lack of money have all destroyed gene banks. The vault works like a second copy of an important file. The country that sends seeds still owns them, and nobody else may open its boxes.",
        "Svalbard was chosen for its cold and its quiet. The mountain is frozen all year, so even if the electricity failed, the rooms would warm up very slowly. The entrance is far above the sea, and there is little danger of earthquakes. Aeroplanes land nearby, which few places so far north can offer.",
        "The first withdrawal came sooner than anyone had expected. In 2015 scientists who had been forced to leave their gene bank near Aleppo, in Syria, asked for some of their seeds back. They planted them in other countries, collected new seed, and later returned fresh samples to the vault.",
        "A frozen seed is not a complete answer. While it sleeps, the world outside changes, and a type of wheat saved in one decade may meet new diseases in the next. Some researchers therefore argue that farmers should be paid to keep growing old varieties, so that the plants can go on adapting in the field."),
      qs: [
        mc("1", "a reason why the seeds would stay cold in an emergency", AE, 2, "Even if the electricity failed, the rooms would warm up very slowly.", { evidence: "The mountain is frozen all year, so even if the electricity failed, the rooms would warm up very slowly." }),
        mc("2", "a comparison between the vault and something in an office", AE, 1, "Works like a second copy of an important file.", { evidence: "The vault works like a second copy of an important file." }),
        mc("3", "an example of the vault being used to replace lost seeds", AE, 3, "Chuyện của các nhà khoa học ở Syria.", { evidence: "asked for some of their seeds back" }),
        mc("4", "a suggestion for protecting plants outside the vault", AE, 4, "Farmers should be paid to keep growing old varieties.", { evidence: "farmers should be paid to keep growing old varieties" }),
        mc("5", "the number of seed samples stored", AE, 0, "More than a million samples.", { evidence: "the boxes contain more than a million samples of the world's crops" }),
        mc("6", "a rule about who can use the seeds", AE, 1, "Nobody else may open its boxes. Đoạn B dùng lần thứ hai.", { evidence: "nobody else may open its boxes" }),
        mc("7", "a reference to the transport available", AE, 2, "Aeroplanes land nearby. Chỉ nhắc rất ngắn.", { evidence: "Aeroplanes land nearby, which few places so far north can offer." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "crop | /krɒp/ | cây trồng | Rice is an important crop.",
      "sample | /ˈsɑːmpl/ | mẫu | The boxes contain seed samples.",
      "destroy | /dɪˈstrɔɪ/ | phá hủy | The fire destroyed the building.",
      "entrance | /ˈentrəns/ | lối vào | The entrance is above the sea.",
      "variety | /vəˈraɪəti/ | giống, loại | They grow old varieties of wheat.",
      "adapt | /əˈdæpt/ | thích nghi | Plants adapt to new weather."])],
    todo("Làm thêm trước buổi sau", "Lấy một bài báo 5 đoạn, với mỗi đoạn viết một cụm bắt đầu bằng a reason for, an example of, a comparison between hoặc a description of.", "Để qua một ngày rồi tự làm lại đề của chính mình, bấm giờ 6 phút."),
  ]),

  lesson(C, "matching-features", "Ai nói điều gì", "Sau buổi này bạn nối đúng ý kiến, phát hiện với người đã nói, kể cả khi tên họ xuất hiện nhiều lần.", [
    [{
      t: "quiz", title: "Tên và ý đi cùng nhau", intro: "Đọc: “Lee found that music helped pupils relax. Park, however, saw no change in their test scores.”", qs: [
        mc("k1", "Ai nói điểm không thay đổi?", ["Lee", "Park"], 1, "Saw no change đi với Park."),
        mc("k2", "Lee nói về điều gì?", ["Sự thư giãn", "Điểm số"], 0, "Music helped pupils relax."),
      ],
    }],
    [
      { t: "text", title: "Dạng dễ dò nhất", body: ["Tên người viết hoa nên mắt bắt được ngay. Khó ở chỗ khác: một người có thể được nhắc ở hai đoạn, và ý của họ có thể nằm trước hoặc sau tên."] },
      rules("Cách làm",
        "1. Khoanh mọi chỗ có tên | Cả bài, trước khi đọc câu hỏi. Họ thường được gọi bằng họ ở lần sau.",
        "2. Đọc quanh từng tên | Một câu trước, một câu sau. Ghi 3 chữ tóm ý.",
        "3. Nối với câu hỏi | Câu hỏi luôn viết lại bằng từ khác.",
        "4. Kiểm tra đại từ | She, they, his team đang chỉ ai?"),
      rules("Động từ báo ý kiến",
        "found, showed, discovered | Kết quả nghiên cứu.",
        "argues, believes, suggests | Ý kiến, chưa chắc chắn.",
        "doubts, questions, rejects | Phản đối ý vừa nêu. Đừng nối ý đó cho người này."),
    ],
    [{
      t: "quiz", title: "Nối ý với người",
      passage: passage("Why do we yawn?", "Robert Provine showed that simply reading about yawning makes people yawn. Andrew Gallup suggests that a yawn cools the brain, since it brings in a lot of air. He found that people yawned less with a cold pack on their forehead. Other researchers question this idea and point out that we also yawn in cold rooms."),
      qs: [
        mc("t1", "Yawning can be caused by reading.", ["Provine", "Gallup", "Other researchers"], 0, "Simply reading about yawning makes people yawn."),
        mc("t2", "Yawning may lower the temperature of the brain.", ["Provine", "Gallup", "Other researchers"], 1, "Cools the brain thành lower the temperature."),
        mc("t3", "The weather does not fully explain yawning.", ["Provine", "Gallup", "Other researchers"], 2, "We also yawn in cold rooms. Question this idea là phản đối Gallup."),
      ],
    }],
    [{
      t: "test", minutes: 10, match: "Ai nói hoặc phát hiện điều này? Một người có thể dùng nhiều lần", intro: "Nối 7 ý với người đã nói, 10 phút. Ana Ruiz và Tom Okello là hai nhân vật được thêm vào để luyện tập.",
      passage: passage("Songs in a noisy city",
        "Traffic makes a low, steady noise. For a small bird that sings to find a partner, this is a serious problem, because part of the song may never be heard. In 2003 Hans Slabbekoorn and a colleague recorded great tits in the Dutch city of Leiden. In noisy streets the birds sang at a higher pitch than in quiet ones, which kept their songs above the rumble of the cars.",
        "In the spring of 2020 the noise suddenly stopped. Elizabeth Derryberry had already recorded white-crowned sparrows around San Francisco for years, and when the city closed down because of the coronavirus, she could compare. The sparrows now sang about thirty per cent more softly, yet their songs could be heard from further away. They also used lower notes that traffic had covered before.",
        "Not everyone explains this in the same way. Jeffrey Podos points out that a sparrow learns its song when it is young and hardly alters it afterwards. He thinks it more likely that birds which already sang low notes did better in the quiet spring than that individual birds changed their tune.",
        "The question matters to people who plan cities. Ana Ruiz, who advises a city council, says that a row of thick bushes between a road and a park costs little and gives birds a quiet corner. Tom Okello, a teacher, is less interested in the birds than in the listeners. His pupils had never noticed birdsong until they were asked to count the species outside the classroom window.",
        "Slabbekoorn, for his part, warns against drawing simple conclusions. Some species can raise their voices and stay, he argues, while others cannot, and those are the ones that quietly disappear from our streets."),
      qs: [
        mc("1", "Birds in loud streets sing higher notes.", PEOPLE, 0, "Sang at a higher pitch than in quiet ones.", { evidence: "In noisy streets the birds sang at a higher pitch than in quiet ones" }),
        mc("2", "Birds became quieter when there was less traffic.", PEOPLE, 1, "Thirty per cent more softly.", { evidence: "The sparrows now sang about thirty per cent more softly" }),
        mc("3", "Adult birds rarely change the way they sing.", PEOPLE, 2, "Hardly alters it afterwards.", { evidence: "a sparrow learns its song when it is young and hardly alters it afterwards" }),
        mc("4", "Planting can create a peaceful place at a low price.", PEOPLE, 3, "Thick bushes … costs little and gives birds a quiet corner.", { evidence: "a row of thick bushes between a road and a park costs little and gives birds a quiet corner" }),
        mc("5", "Some kinds of birds are lost because they cannot adapt to noise.", PEOPLE, 0, "Slabbekoorn xuất hiện lần hai ở đoạn cuối.", { evidence: "Some species can raise their voices and stay, he argues, while others cannot" }),
        mc("6", "Young people only heard birds after being given a task.", PEOPLE, 4, "Never noticed birdsong until they were asked to count.", { evidence: "His pupils had never noticed birdsong until they were asked to count the species outside the classroom window." }),
        mc("7", "Songs reached a greater distance during the quiet period.", PEOPLE, 1, "Heard from further away.", { evidence: "their songs could be heard from further away" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "pitch | /pɪtʃ/ | cao độ | The birds sang at a higher pitch.",
      "steady | /ˈstedi/ | đều đều | Traffic makes a steady noise.",
      "alter | /ˈɔːltə/ | thay đổi | They hardly alter their song.",
      "point out | /ˌpɔɪnt ˈaʊt/ | chỉ ra | He points out a problem.",
      "conclusion | /kənˈkluːʒn/ | kết luận | It is too early for conclusions.",
      "disappear | /ˌdɪsəˈpɪə/ | biến mất | Some birds disappear from cities."])],
    todo("Làm thêm trước buổi sau", "Đọc một bài báo khoa học ngắn, khoanh mọi tên người và ghi 3 chữ tóm ý cạnh mỗi tên.", "Tìm một chỗ dùng he, she hoặc they và chắc chắn bạn biết từ đó chỉ ai."),
  ]),

  X["matching-nghien-cuu"],
  X["phan-loai-nhom"],

  lesson(C, "sentence-endings", "Nối hai nửa câu", "Sau buổi này bạn nối nửa câu đầu với nửa câu cuối dựa vào cả nghĩa lẫn ngữ pháp, 7 câu trong 10 phút.", [
    [{
      t: "quiz", title: "Nửa nào ghép được?", qs: [
        mc("k1", "The museum was closed", ["to buy new tickets.", "because the roof was leaking.", "which people visit."], 1, "Cần một lý do. To buy new tickets không hợp với bảo tàng làm chủ ngữ."),
        mc("k2", "Farmers use nets", ["to protect the fruit.", "protects the fruit.", "protecting by birds."], 0, "Sau tân ngữ, to + động từ nói mục đích."),
      ],
    }],
    [
      { t: "text", title: "Ngữ pháp giúp loại, bài đọc giúp chọn", body: ["Nửa câu sau luôn nhiều hơn số câu hỏi. Ngữ pháp loại được vài cái ngay, nhưng những cái còn lại đều ghép được về ngữ pháp. Lúc đó phải quay lại bài.", "Tin tốt: nửa câu đầu đi theo thứ tự bài, nên bạn chỉ cần dò xuôi."] },
      rules("Cách làm",
        "1. Đọc nửa đầu, đoán nốt | Tự hoàn thành bằng ý của bạn.",
        "2. Tìm chỗ trong bài | Dùng từ dễ dò của nửa đầu.",
        "3. Đọc câu đó, rồi mới nhìn danh sách | Chọn nửa sau cùng nghĩa với bài.",
        "4. Đọc cả câu đã ghép | Đúng ngữ pháp và đúng với bài thì chốt."),
      rules("Bẫy hay gặp",
        "Nửa sau chép từ trong bài | Nhưng ở câu khác, nói về việc khác.",
        "Đúng ngoài đời, sai với bài | Chỉ tin bài đọc.",
        "Đổi nguyên nhân thành kết quả | A làm B khác với B làm A."),
    ],
    [{
      t: "quiz", title: "Nối theo bài",
      passage: passage("Glass beads", "Venetian glass makers were not allowed to leave the island of Murano, because the city feared that they would sell its secrets. Their beads travelled much further than they did. Traders carried them to Africa, where they were exchanged for gold and later sewn onto clothes."),
      qs: [
        mc("t1", "The glass makers had to stay on Murano", ["so that their methods remained secret.", "because they were paid in gold.", "in order to sew clothes."], 0, "Feared that they would sell its secrets."),
        mc("t2", "The beads were taken to Africa", ["by the glass makers.", "by traders, who received gold for them.", "after the city had sold its secrets."], 1, "Traders carried them, exchanged for gold."),
      ],
    }],
    [{
      t: "test", minutes: 10, match: "Chọn nửa sau cho từng câu", intro: "5 câu nối (7 nửa sau, 2 cái thừa) và 2 câu chọn đáp án, 10 phút.",
      passage: passage("Do plants talk to each other?",
        "When a caterpillar bites a leaf, the plant is not as helpless as it looks. It begins to produce bitter chemicals that make the leaf hard to digest. Some of these substances are light enough to escape from the wound, and they drift away on the wind.",
        "In the 1980s researchers noticed something odd. Trees standing close to an attacked tree also filled their leaves with bitter chemicals, although no insect had touched them. Many careful experiments since then have shown that the signals in the air are real. A plant that receives them can prepare its defence early.",
        "Whether this should be called talking is another matter. The damaged plant may simply be sending a message to its own distant branches, and the neighbours happen to overhear it. Nothing suggests that it intends to help them.",
        "A more romantic story has grown up underground. Fungi connect the roots of many forest trees, and popular books and films have described how old trees feed their young through this network. In 2023 Justine Karst and two colleagues examined the evidence. The networks exist, they wrote, but the claim that trees use them to look after each other has not been properly tested in real forests.",
        "Other scientists disagree, and new experiments are under way. For gardeners the first story is already useful. Some farmers in East Africa grow a strong-smelling grass between their rows of maize. Its scent keeps harmful moths away, and the crop suffers less damage."),
      qs: [
        mc("1", "Chemical signals leave a damaged leaf", ENDS, 3, "Drift away on the wind thành travelling through the air.", { evidence: "Some of these substances are light enough to escape from the wound, and they drift away on the wind." }),
        mc("2", "Some trees make their leaves bitter", ENDS, 2, "Trees standing close to an attacked tree also filled their leaves with bitter chemicals.", { evidence: "Trees standing close to an attacked tree also filled their leaves with bitter chemicals" }),
        mc("3", "A plant that detects a signal can defend itself", ENDS, 0, "Prepare its defence early: trước khi sâu tới.", { evidence: "A plant that receives them can prepare its defence early." }),
        mc("4", "Popular books and films have spread the idea", ENDS, 4, "Old trees feed their young thành trees help one another.", { evidence: "popular books and films have described how old trees feed their young through this network" }),
        mc("5", "What does the writer say about the damaged plant?", ["It wants to protect its neighbours.", "It may be sending signals to other parts of itself.", "It cannot produce chemicals.", "It sends signals only underground."], 1, "A message to its own distant branches.", { evidence: "The damaged plant may simply be sending a message to its own distant branches" }),
        mc("6", "What did Karst and her colleagues conclude?", ["Underground networks do not exist.", "Old trees feed young trees.", "More evidence from real forests is needed.", "Fungi harm the trees."], 2, "Has not been properly tested in real forests.", { evidence: "the claim that trees use them to look after each other has not been properly tested in real forests" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "digest | /daɪˈdʒest/ | tiêu hóa | The leaf is hard to digest.",
      "substance | /ˈsʌbstəns/ | chất | Plants produce many substances.",
      "defence | /dɪˈfens/ | sự phòng vệ | The plant prepares its defence.",
      "overhear | /ˌəʊvəˈhɪə/ | nghe lỏm | I overheard them talking.",
      "evidence | /ˈevɪdəns/ | bằng chứng | They examined the evidence.",
      "claim | /kleɪm/ | lời khẳng định | The claim has not been tested."])],
    todo("Trước khi sang module Multiple Choice", "Chép 5 câu dài trong bài, cắt đôi mỗi câu, xáo trộn rồi ghép lại vào hôm sau.", "Xem lại 3 buổi của module: bạn tốn nhiều thời gian nhất ở dạng nào? Khi thi hãy để dạng đó làm sau cùng."),
  ]),

  lesson(C, "mc-loai-dap-an", "Loại đáp án sai", "Sau buổi này bạn chọn đáp án bằng cách loại từng cái sai có lý do, thay vì chọn cái nghe hay nhất.", [
    [{
      t: "quiz", title: "Vì sao sai?", intro: "Bài nói: The new bridge cut the journey from forty minutes to ten, but drivers now pay to cross it.", qs: [
        mc("k1", "“The bridge is free for drivers.”", ["Trái với bài", "Bài không nói"], 0, "Drivers now pay to cross it."),
        mc("k2", "“The bridge is the longest in the country.”", ["Trái với bài", "Bài không nói"], 1, "Không có thông tin về độ dài."),
        mc("k3", "Đáp án đúng cho “What is the main effect of the bridge?”", ["People travel faster.", "People drive more carefully."], 0, "Từ 40 phút còn 10 phút."),
      ],
    }],
    [
      { t: "text", title: "Ba đáp án sai đều có nguồn gốc", body: ["Người ra đề viết đáp án sai từ chính bài đọc, nên cái nào cũng quen. Bạn không cần tìm cái đúng ngay. Tìm lý do loại từng cái sẽ chắc hơn."] },
      rules("Bốn kiểu đáp án sai",
        "Trái với bài | Dễ loại nhất, thường do đổi một từ.",
        "Bài không nói | Nghe hợp lý, nhưng bạn không chỉ ra được câu nào.",
        "Đúng nhưng không trả lời câu hỏi | Câu hỏi hỏi vì sao, đáp án lại nói khi nào.",
        "Nói quá | Bài viết may, some; đáp án viết will, all."),
      rules("Cách làm",
        "1. Đọc câu hỏi, chưa đọc đáp án | Tìm chỗ trong bài và tự trả lời.",
        "2. So với 4 đáp án | Chọn cái cùng nghĩa với câu trả lời của bạn.",
        "3. Loại 3 cái còn lại | Mỗi cái một lý do. Không loại được thì đọc lại đoạn đó."),
    ],
    [{
      t: "quiz", title: "Loại từng cái",
      passage: passage("Lost and found", "Tokyo's lost property office receives millions of items a year. Umbrellas are among the most common, but few owners come back for them, as a new one costs less than the train ticket. Phones are different: most are returned within days, partly because children learn at school to hand in what they find."),
      qs: [
        mc("t1", "Why do many people not collect their umbrellas?", ["The office is often closed.", "Buying another one is cheaper.", "They cannot prove it is theirs.", "Umbrellas are rarely handed in."], 1, "A new one costs less than the train ticket. Đáp án cuối trái với bài: umbrellas are among the most common."),
        mc("t2", "What does the writer say about phones?", ["All of them are returned.", "They are lost more often than umbrellas.", "They are usually given back quickly.", "Children lose them at school."], 2, "Most are returned within days. All là nói quá."),
      ],
    }],
    [{
      t: "test", minutes: 11, intro: "1 bài, 6 câu chọn A, B, C, D, 11 phút. Câu hỏi đi theo thứ tự bài.",
      passage: passage("The science of standing in line",
        "Nobody enjoys waiting, but people do not hate every minute of it equally. Researchers who study queues have found that the length of a wait matters less than how it feels. An hour with a good friend passes quickly. Four minutes in front of a silent lift can seem endless.",
        "A story often told by designers concerns an airport where passengers complained about the wait for their luggage. Managers hired more staff, and the average wait dropped to eight minutes, but the complaints went on. Then somebody noticed that travellers reached the luggage hall after a one-minute walk and stood there for seven. The planes were moved to more distant gates. Passengers walked for six minutes, waited for two, and stopped complaining. It is a neat story, although nobody seems to have found the original records, so it should perhaps be treated as an illustration and not as proof.",
        "The principle behind it is better supported. Time that is filled feels shorter than time that is empty. This is why there are magazines at the dentist's and why restaurants hand you a menu before a table is free. Not knowing also makes a wait feel longer, so a sign that says “fifteen minutes from here” calms people even when fifteen minutes is a long time.",
        "Fairness may be the strongest force of all. Customers in a single line that feeds several counters are usually happier than customers in separate lines, even if the single line looks longer. In separate lines there is always a neighbour who arrived later and is served first. We notice that person, and we remember them.",
        "Companies have learned these lessons, and not only for our benefit. A queue that winds past shelves of sweets keeps us busy, and it also sells sweets. The next time a wait seems surprisingly pleasant, it may be worth asking who designed it."),
      qs: [
        mc("1", "What point is made in the first paragraph?", ["Waiting is always unpleasant.", "The feeling of a wait is more important than its length.", "People prefer to wait alone.", "Lifts should be faster."], 1, "Matters less than how it feels. Always và alone đều trái hoặc nói quá.", { evidence: "the length of a wait matters less than how it feels" }),
        mc("2", "In the airport story, what ended the complaints?", ["Hiring more staff", "Bringing the bags out faster", "Making passengers walk further", "Giving passengers more information"], 2, "Thuê thêm người không hết phàn nàn. Đưa máy bay ra cổng xa hơn mới hết.", { evidence: "Passengers walked for six minutes, waited for two, and stopped complaining." }),
        mc("3", "What does the writer think of the airport story?", ["It is false.", "It is useful but not proven.", "It is the best evidence we have.", "It is not interesting."], 1, "An illustration and not as proof.", { evidence: "it should perhaps be treated as an illustration and not as proof" }),
        mc("4", "Why does a sign showing the waiting time help?", ["It shortens the wait.", "It sends some people away.", "It removes uncertainty.", "It gives people something to read."], 2, "Not knowing makes a wait feel longer.", { evidence: "Not knowing also makes a wait feel longer" }),
        mc("5", "Why are customers happier in a single line?", ["It is always shorter.", "There are more counters.", "Nobody who came later is served before them.", "They can talk to their neighbours."], 2, "Câu nói về hàng riêng: always a neighbour who arrived later and is served first.", { evidence: "In separate lines there is always a neighbour who arrived later and is served first." }),
        mc("6", "What does the writer suggest in the last paragraph?", ["Pleasant queues may serve the company.", "Shops should stop selling sweets.", "Customers should complain more.", "Queues will soon disappear."], 0, "Not only for our benefit, và it also sells sweets.", { evidence: "A queue that winds past shelves of sweets keeps us busy, and it also sells sweets." }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "queue | /kjuː/ | hàng người chờ | We stood in a long queue.",
      "endless | /ˈendləs/ | không dứt | The wait seemed endless.",
      "complain | /kəmˈpleɪn/ | phàn nàn | Passengers complained about the wait.",
      "principle | /ˈprɪnsəpl/ | nguyên tắc | The principle is simple.",
      "fairness | /ˈfeənəs/ | sự công bằng | Fairness matters to customers.",
      "benefit | /ˈbenɪfɪt/ | lợi ích | It is for our benefit."])],
    todo("Làm thêm trước buổi sau", "Với mỗi câu hôm nay, viết lý do loại 3 đáp án sai: trái với bài, bài không nói, không trả lời câu hỏi, nói quá.", "Kiểu nào bạn thấy khó loại nhất? Buổi sau mình tập kỹ kiểu chép lại chữ."),
  ]),

  lesson(C, "mc-chep-lai-chu", "Bẫy chép lại chữ trong bài", "Sau buổi này bạn không còn chọn một đáp án chỉ vì nó có nhiều chữ giống bài.", [
    [{
      t: "quiz", title: "Giống chữ hay giống ý?", intro: "Bài nói: She turned down the job because the office was too far from her children's school.", qs: [
        mc("k1", "Câu nào cùng ý với bài?", ["She turned down the road to the school.", "She refused the job as it was a long way from where her children study."], 1, "Câu đầu chép nhiều chữ hơn nhưng nói việc khác. Refused = turned down."),
        mc("k2", "Vậy đáp án có nhiều chữ giống bài thì sao?", ["Chắc chắn đúng", "Cần kiểm tra kỹ hơn"], 1, "Đáp án đúng thường được viết lại, nên giống quá là dấu hiệu phải nghi ngờ."),
      ],
    }],
    [
      { t: "text", title: "Tập nhìn ra câu viết lại", body: ["Đáp án đúng gần như luôn nói lại ý trong bài bằng từ khác. Bạn càng quen các kiểu viết lại thì càng nhanh thấy đáp án."] },
      rules("Năm kiểu viết lại",
        "Từ cùng nghĩa | refuse và turn down, buy và purchase.",
        "Phủ định của từ trái nghĩa | difficult và not easy.",
        "Đổi chủ động, bị động | Rain damaged the road và the road was damaged by rain.",
        "Đổi loại từ | They decided thành their decision.",
        "Gộp chi tiết thành ý chung | apples, pears and plums thành fruit."),
      rules("Kiểm tra trước khi chọn",
        "Che đáp án | Nói lại câu trong bài bằng tiếng Việt.",
        "Đọc từng đáp án | Dịch ý sang tiếng Việt, so hai câu tiếng Việt với nhau.",
        "Chú ý ai làm gì | Bẫy hay giữ nguyên các chữ và đổi người làm."),
    ],
    [{
      t: "quiz", title: "Chọn câu cùng ý", qs: [
        mc("t1", "Few visitors reach the northern beach.", ["Only a small number of people get to the beach in the north.", "The northern beach has few places to visit.", "A few visitors were lost on the beach."], 0, "Few visitors là rất ít người. Hai câu kia chép chữ few, visit, beach mà đổi ý."),
        mc("t2", "The law was passed in spite of strong opposition from doctors.", ["Doctors strongly supported the law.", "Many doctors were against the law, but it was approved.", "Doctors passed a strong law."], 1, "In spite of … opposition: bác sĩ phản đối nhưng luật vẫn được thông qua."),
        mc("t3", "It was not until 1950 that women could join the club.", ["Women left the club in 1950.", "Women had joined before 1950.", "Women were first allowed to join in 1950."], 2, "Not until 1950: mãi tới 1950 mới được."),
      ],
    }],
    [{
      t: "test", minutes: 11, intro: "1 bài, 6 câu, 11 phút. Mỗi câu có ít nhất một đáp án chép chữ trong bài.",
      passage: passage("Hello, Mr … I'm sorry",
        "You are introduced to a stranger at a party. You shake hands, you smile, and ten seconds later the name has gone. The face stays, and you may even recall that this person plays the violin. Only the name is missing. Almost everybody knows the feeling, and psychologists have an explanation that has nothing to do with being rude.",
        "In a well-known experiment, people were shown photographs of strangers and given one fact about each. Some were told that the man in the picture was a baker. Others were told that his name was Baker. The word was the same, but those who heard the job remembered it far better than those who heard the name.",
        "The reason seems to be that a job arrives with company. The word baker brings bread, early mornings and a warm smell, and each of these is a path back to the memory. The name Baker brings nothing. It is a label, and it could be changed for another without changing the man. Names are hard for the same reason that telephone numbers are hard.",
        "There is a second difficulty. When we meet someone new, we are busy. We are thinking about what to say, how we look and whether we should mention the violin. The name is spoken once, in the middle of all this, and in many cases it has never properly entered the memory at all. We say that we have forgotten it, but we never had it.",
        "Both problems suggest a cure. Say the name aloud, since this forces you to listen. Then give it some company: imagine Mr Hill on top of one, or connect Rose with a friend who has the same name. And if it is already too late, ask again without shame. The other person has very probably forgotten yours."),
      qs: [
        mc("1", "What does the first paragraph say about forgetting names?", ["It is a sign of rudeness.", "It happens mostly at parties.", "It is a very common experience.", "It affects people who play the violin."], 2, "Almost everybody knows the feeling. Ba đáp án kia chép rude, party, violin.", { evidence: "Almost everybody knows the feeling" }),
        mc("2", "What was different for the two groups in the experiment?", ["The photographs they saw", "The meaning they gave to a word", "The number of facts they learned", "The time they had to remember"], 1, "Cùng một từ, một bên là nghề, một bên là tên.", { evidence: "The word was the same, but those who heard the job remembered it far better than those who heard the name." }),
        mc("3", "Why is a job easier to remember than a name?", ["It is connected with other things we know.", "It is a shorter word.", "It is used early in the morning.", "It can be changed for another."], 0, "Arrives with company, mỗi thứ là một lối quay lại ký ức. Early mornings là chữ chép.", { evidence: "each of these is a path back to the memory" }),
        mc("4", "The writer mentions telephone numbers because they", ["are often forgotten at parties.", "are also labels without meaning.", "bring back memories.", "are spoken only once."], 1, "Khó vì cùng lý do: chỉ là nhãn.", { evidence: "Names are hard for the same reason that telephone numbers are hard." }),
        mc("5", "What is said in the fourth paragraph?", ["We forget names because we are tired.", "We should mention the violin.", "Often the name was not learned in the first place.", "New people speak too quietly."], 2, "We never had it.", { evidence: "in many cases it has never properly entered the memory at all" }),
        mc("6", "What advice does the writer give?", ["Avoid asking for a name twice.", "Link the name to something familiar.", "Climb a hill with new friends.", "Write the name down at once."], 1, "Give it some company. Hill là chữ chép.", { evidence: "Then give it some company" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "stranger | /ˈstreɪndʒə/ | người lạ | I met a stranger at the party.",
      "recall | /rɪˈkɔːl/ | nhớ lại | I cannot recall his name.",
      "experiment | /ɪkˈsperɪmənt/ | thí nghiệm | The experiment was simple.",
      "label | /ˈleɪbl/ | nhãn | A name is a label.",
      "cure | /kjʊə/ | cách chữa | Both problems suggest a cure.",
      "familiar | /fəˈmɪliə/ | quen thuộc | Link it to something familiar."])],
    todo("Làm thêm trước buổi sau", "Chọn 5 câu trong bài, viết lại mỗi câu bằng một trong năm kiểu vừa học.", "Nhờ một bạn đọc câu của bạn, đoán xem câu gốc là câu nào."),
  ]),

  lesson(C, "mc-muc-dich", "Câu hỏi mục đích và ý chính", "Sau buổi này bạn trả lời được câu hỏi về cả bài: tác giả viết để làm gì, tên bài nào hợp nhất.", [
    [{
      t: "quiz", title: "Tác giả làm gì?", qs: [
        mc("k1", "“First cut the paper into squares. Then fold each one.”", ["Kể chuyện", "Hướng dẫn", "Tranh luận"], 1, "Các bước và động từ mệnh lệnh."),
        mc("k2", "“Schools must stop this waste of money.”", ["Hướng dẫn", "Mô tả", "Thuyết phục"], 2, "Must và waste cho thấy muốn người đọc đồng ý."),
      ],
    }],
    [
      { t: "text", title: "Câu cuối cùng của bộ câu hỏi", body: ["Câu hỏi về cả bài thường đứng cuối. Nên làm sau cùng, khi bạn đã đọc gần hết bài để làm các câu khác. Lúc đó bạn đã có sẵn câu trả lời."] },
      rules("Động từ chỉ mục đích",
        "describe, explain | Kể ra hoặc giải thích, không khen chê.",
        "compare | Ít nhất hai thứ, xuyên suốt bài.",
        "argue, persuade | Có ý kiến rõ ràng, có should hoặc must.",
        "question, challenge | Nghi ngờ điều nhiều người tin.",
        "warn | Nói về nguy cơ sắp tới."),
      rules("Chọn tên bài",
        "Phủ được mọi đoạn | Lấy ý chính từng đoạn ra thử.",
        "Không chỉ đúng đoạn đầu | Đây là bẫy phổ biến nhất.",
        "Đúng thái độ | Bài khen mà tên bài chê thì loại."),
    ],
    [{
      t: "quiz", title: "Mục đích của đoạn",
      passage: passage("Breakfast", "“Breakfast is the most important meal of the day.” The sentence is so familiar that we rarely ask where it came from. It was repeated for years in advertisements for breakfast cereal. Some studies do find that people who eat breakfast are healthier, but such people also tend to smoke less and exercise more. The meal may not deserve the credit."),
      qs: [
        mc("t1", "The writer's main purpose is to", ["advertise a kind of cereal.", "question a common belief.", "explain how to cook breakfast.", "describe a healthy morning."], 1, "May not deserve the credit: nghi ngờ điều mọi người hay nói."),
        mc("t2", "Tên nào hợp nhất?", ["A history of cereal", "Is breakfast really so important?", "How to stop smoking", "Why breakfast keeps us healthy"], 1, "Dạng câu hỏi khớp thái độ nghi ngờ. Đáp án cuối ngược ý."),
      ],
    }],
    [{
      t: "test", minutes: 10, intro: "1 bài, 6 câu, 10 phút. Hai câu cuối hỏi về cả bài.",
      passage: passage("Something broken, something mended",
        "On a Saturday afternoon in October 2009, a journalist named Martine Postma invited her neighbours in Amsterdam to bring their broken belongings to a small theatre. Volunteers with tools were waiting. By the end of the day toasters toasted again, lamps were lit, and Postma had discovered that she was not the only person who disliked throwing things away.",
        "The idea, which she called the Repair Café, soon spread to other Dutch towns and then abroad. A meeting is easy to organise. It needs a room, a few tables, some people who can sew or solder, and coffee. Visitors do not simply hand over a radio and leave. They sit beside the volunteer, hold the screws and watch, and many go home able to do the job themselves next time.",
        "The results are harder to measure than the smiles. A mended toaster saves a kilogram or two of waste, which is little compared with what a city throws away in an hour. Some critics call the cafés a pleasant hobby for people who already care about the environment.",
        "This criticism misses something. The volunteers write down what they are unable to fix and why, and the same reasons appear again and again: a case that has been glued shut, a battery that cannot be removed, a part that is no longer sold. Lists like these have been used by groups that ask governments to make manufacturers change their ways. In several countries new rules now oblige producers of certain machines to supply spare parts for years after the sale.",
        "A Repair Café will not empty the rubbish tip. What it can do is remind us that objects have an inside, that somebody designed it, and that it could have been designed to be opened. For a free cup of coffee, that is a useful lesson."),
      qs: [
        mc("1", "What did Postma learn on the first day?", ["Most old toasters are dangerous.", "Other people shared her feelings about waste.", "Volunteers wanted to be paid.", "A theatre is a poor place for repairs."], 1, "She was not the only person who disliked throwing things away.", { evidence: "she was not the only person who disliked throwing things away" }),
        mc("2", "What is unusual about the way repairs are done?", ["Owners take part in the work.", "Only radios are accepted.", "Visitors must bring their own tools.", "The volunteers work at home."], 0, "They sit beside the volunteer, hold the screws and watch.", { evidence: "They sit beside the volunteer, hold the screws and watch" }),
        mc("3", "Why does the writer mention “a kilogram or two”?", ["To show how heavy toasters are", "To admit that the direct effect is small", "To praise the volunteers", "To compare two cities"], 1, "Little compared with what a city throws away: thừa nhận tác động nhỏ.", { evidence: "which is little compared with what a city throws away in an hour" }),
        mc("4", "According to the fourth paragraph, the volunteers' lists", ["are kept secret.", "show that visitors are careless.", "help people who want new laws.", "are written by manufacturers."], 2, "Used by groups that ask governments to make manufacturers change.", { evidence: "Lists like these have been used by groups that ask governments to make manufacturers change their ways." }),
        mc("5", "What is the writer's main purpose in the passage?", ["To teach readers how to mend a toaster", "To show that a small project has wider value", "To argue that recycling is useless", "To describe the life of a journalist"], 1, "Đoạn 3 thừa nhận nhỏ, đoạn 4 và 5 cho thấy giá trị rộng hơn.", { evidence: "This criticism misses something." }),
        mc("6", "What would be the best title for the passage?", ["More than a mended toaster", "The history of Amsterdam's theatres", "Why volunteers give up", "How to run a successful café"], 0, "Phủ cả bài: sửa đồ, nhưng ý nghĩa lớn hơn việc sửa.", { evidence: "What it can do is remind us that objects have an inside" }),
      ],
    }],
    [{ t: "review" }, words("Từ nên nhớ trong bài", [
      "mend | /mend/ | sửa | She mended the lamp.",
      "volunteer | /ˌvɒlənˈtɪə/ | tình nguyện viên | Volunteers bring their tools.",
      "measure | /ˈmeʒə/ | đo lường | The results are hard to measure.",
      "critic | /ˈkrɪtɪk/ | người chỉ trích | Some critics call it a hobby.",
      "oblige | /əˈblaɪdʒ/ | buộc phải | The rules oblige them to help.",
      "spare part | /ˌspeə ˈpɑːt/ | phụ tùng | Spare parts are no longer sold."])],
    todo("Làm thêm trước buổi sau", "Đọc một bài báo, viết một câu bắt đầu bằng “The writer wants to …” rồi tìm hai câu trong bài làm bằng chứng.", "Đặt lại tên cho bài đó, sao cho phủ được mọi đoạn."),
  ]),

  X["mc-suy-luan"],
  X["mc-tinh-gio"],
];
