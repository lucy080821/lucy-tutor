// Hai đề Reading đủ 3 bài, 40 câu. Bài đọc tự viết từ tư liệu, nghiên cứu công khai; không lấy từ đề có sẵn.
import { choice, TFNG, YNNG, type CourseExam } from "./types";

const M = { tf: "True, False, Not Given", hd: "Matching Headings", mi: "Matching Information", mc: "Multiple Choice", fill: "Điền từ", short: "Trả lời ngắn và sơ đồ" };
const LETTERS = (n: number) => "ABCDEFGH".slice(0, n).split("");
const T = "Do the following statements agree with the information in the passage?\nTRUE if the statement agrees, FALSE if it contradicts, NOT GIVEN if there is no information.";
const Y = "Do the following statements agree with the views of the writer?\nYES if the statement agrees, NO if it contradicts, NOT GIVEN if it is impossible to say.";
const W = (n: string) => `Write NO MORE THAN ${n} from the passage for each answer.`;

export const READING_EXAMS: CourseExam[] = [
  {
    course: "ielts-reading", mode: "thi-thu", minutes: 60, parts: [
      {
        title: "The pencil", paras: [
          "Around the middle of the sixteenth century, a large deposit of an unusual black mineral was discovered in the hills of Cumbria, in the north-west of England. Shepherds found that it left a dark mark and used it to mark their sheep. It was so soft and pure that it could be cut into sticks and used for writing at once. People took it for a kind of lead, and although chemists showed in 1779 that it was nothing but carbon, the mistake has survived in the language: we still speak of the lead in a pencil.",
          "The mineral, which was later named graphite, broke easily and made the fingers dirty. At first the sticks were wrapped in string or sheepskin. Then craftsmen began to place them between two pieces of wood, and by the seventeenth century pencils were being made in the town of Keswick, close to the mine. For a long time nobody else could match them. No other deposit in Europe was as pure, and the graphite was valuable enough to be stolen. Guards were posted at the mine, and workers were searched when they left. In some years it was opened for only a few weeks, so that the price would stay high.",
          "This was awkward for England's enemies. At the end of the eighteenth century France and Britain were at war, and English pencils could no longer be bought in Paris. The French turned to Nicolas-Jacques Conté, an army officer and inventor. He took the poorer graphite that France possessed, ground it to powder, mixed it with clay and water, shaped the mixture into thin rods and baked them in an oven. In 1795 he was given a patent for the method.",
          "Conté's idea did more than replace a missing product. By changing the amount of clay he could decide how hard the pencil would be: more clay gave a harder pencil and a lighter line. For the first time an artist, an engineer and a schoolchild could each have the pencil that suited their work. Pencils are still made in much the same way today, and the letters H and B printed on them tell the buyer how hard or how black the line will be. The middle of the range, HB, became the ordinary pencil of offices and classrooms, while artists usually prefer the softer end and technical draughtsmen the harder one.",
          "In the United States the writer Henry David Thoreau played a surprising part in the story. His family owned a small pencil factory in Concord, Massachusetts, and its products, like most American pencils of the time, were greasy and broke easily. Before he became known for his books, Thoreau studied the problem, discovered for himself that clay could hold poor graphite together, and turned the family's pencils into some of the best in the country. When the business began to do well, he is said to have lost interest in it, since he saw no reason to do again what he had done once. He went to live beside a pond instead, and wrote the book that made his name.",
          "The last important addition was at the other end. On 30 March 1858 Hymen Lipman of Philadelphia received a patent for a pencil with a piece of rubber fixed into one end. Four years later he sold it to a businessman, Joseph Reckendorfer, for a reported 100,000 dollars. Reckendorfer hoped to collect money from every company that copied the design. In 1875, however, the Supreme Court decided that the patent was worthless. A pencil and an eraser, the judges said, were two known things that had merely been joined together, and each went on doing the same job as before.",
          "The eraser stayed, in America at least. In Europe many pencils are still sold without one, and nobody is quite sure why. The object as a whole has hardly altered in a hundred and fifty years. It needs no power, works upside down and under water, and a mistake can be removed in a second. Few inventions can say as much.",
        ],
        groups: [
          {
            kind: "True, False, Not Given", module: M.tf, instruction: T, options: TFNG, rows: [
              ["Shepherds were among the first people to make use of the black mineral.", 0, "Shepherds … used it to mark their sheep: dùng từ ngay khi mới tìm ra.", "Shepherds found that it left a dark mark and used it to mark their sheep."],
              ["Pencils used to contain a small amount of real lead.", 1, "Người ta tưởng là chì, nhưng thật ra chỉ là carbon.", "People took it for a kind of lead, and although chemists showed in 1779 that it was nothing but carbon"],
              ["Graphite of the same quality was soon found in other parts of Europe.", 1, "No other deposit in Europe was as pure nói ngược lại.", "No other deposit in Europe was as pure"],
              ["Conté had made pencils before he was asked to help.", 2, "Bài chỉ nói ông là sĩ quan và nhà phát minh.", "The French turned to Nicolas-Jacques Conté, an army officer and inventor."],
              ["Adding more clay makes a pencil's line lighter.", 0, "More clay gave a harder pencil and a lighter line.", "more clay gave a harder pencil and a lighter line"],
              ["Thoreau improved pencils after he had become a famous writer.", 1, "Before he became known for his books: trước, không phải sau.", "Before he became known for his books, Thoreau studied the problem"],
            ],
          },
          {
            kind: "Điền từ", module: M.fill, instruction: `Complete the notes below. ${W("TWO WORDS AND/OR A NUMBER")}`, rows: [
              ["Early pencils: sticks wrapped in string or ____", ["sheepskin"], "Wrapped in string or sheepskin.", "At first the sticks were wrapped in string or sheepskin."],
              ["Conté's method: powdered graphite mixed with ____ and water, then baked", ["clay"], "Mixed it with clay and water.", "mixed it with clay and water"],
              ["Letters on a pencil show its hardness: H and ____", ["B"], "The letters H and B.", "the letters H and B printed on them tell the buyer how hard or how black the line will be"],
              ["1858: Lipman's patent for a pencil with a piece of ____ at one end", ["rubber"], "A piece of rubber fixed into one end.", "a pencil with a piece of rubber fixed into one end"],
              ["Patent sold to Reckendorfer in the year ____", ["1862"], "Four years later, tính từ 1858 là 1862.", "Four years later he sold it to a businessman, Joseph Reckendorfer"],
            ],
          },
          ...choice(M.mc, [
            ["Why did the Supreme Court reject the patent?", ["Lipman had copied the idea.", "The price paid for it was too high.", "It only put two existing things together.", "The eraser did not work well."], 2, "Two known things that had merely been joined together.", "were two known things that had merely been joined together"],
            ["In the final paragraph, the writer suggests that the pencil", ["will soon disappear.", "has remained useful with little change.", "should always have an eraser.", "is more popular in Europe than in America."], 1, "Hardly altered và một loạt ưu điểm.", "The object as a whole has hardly altered in a hundred and fifty years."],
          ]),
        ],
      },
      {
        title: "Finding the way", labels: true, paras: [
          "An animal that leaves its home to look for food has to solve a problem that defeats many tourists: how to get back. For a long time scientists hoped to discover a single “sense of direction”. What they have found instead is a box of tools. Different animals use different ones, and most carry several, so that when one fails another can take over. Finding out which tool is in use at a given moment is a delicate business, for an animal cannot be asked. The usual method is to take one source of information away, or to change it, and to watch what goes wrong.",
          "The desert ant of North Africa hunts on ground so hot that its scent trails disappear within minutes. It wanders in all directions, yet when it finds food it runs home in an almost straight line. In 2006 Matthias Wittlinger and his colleagues tested an old idea, that the ant somehow keeps a record of its steps. They caught ants at a feeding place and changed the length of their legs. Some were given stilts made of pig hair; others had their legs shortened. The ants on stilts marched past the nest before they began to search for it, and those with short legs stopped too early. Both groups had taken the right number of steps. Nobody believes that the ant counts as we do. It probably adds up signals from its moving legs, much as the instrument in a car adds up the turns of a wheel.",
          "Dung beetles have a simpler task. They do not need to go home; they only need to roll their ball of dung away from the crowd as quickly as possible, and that means in a straight line. In the daytime they use the sun. To find out what they do on a night without a moon, Marie Dacke's team put tiny cardboard caps on some of them, so that they could not see the sky. These beetles went round in circles. In a planetarium, beetles that were shown only the Milky Way, the pale band of our own galaxy, crossed the arena almost as fast as those that saw a full night sky. When only the brightest single stars were shown, they lost their way. The beetle's small eyes are probably unable to pick out single stars, but the broad pale stripe is enough to steer by. It was the first animal shown to use our galaxy in this way.",
          "Young loggerhead turtles that hatch on the beaches of Florida enter the ocean alone and swim a circle of thousands of kilometres before they return. There are no landmarks in deep water. Kenneth Lohmann placed hatchlings in a pool surrounded by magnetic coils, which could imitate the Earth's magnetic field at any point on their route. The turtles changed direction as if they were really there. A study published in 2025 went further and showed that turtles can learn the magnetic signature of a place where they have been fed, and will become excited, in a kind of dance, when they meet it again. How their bodies detect the field is still unknown.",
          "Homing pigeons are the champions of the subject, and people have used them to carry messages since ancient times. They are known to use the sun, smells and the magnetic field. So it came as a surprise when Tim Guilford and Dora Biro, of Oxford University, fitted pigeons with small satellite trackers and saw what happened on familiar journeys. The birds followed roads. They flew along the main road, turned at a junction and in one case even went round a roundabout. It was not the shortest route, but it seems to be an easy one to remember, and a bird that does not have to calculate can keep its attention for hawks. On a first flight from an unknown place, or on a very long one, the older tools come out again.",
          "The pigeons offer a hint about ourselves. We too have several tools, and we too prefer the one that costs least effort. A driver who obeys a voice from a telephone arrives safely, but often cannot describe the route afterwards. Whether this weakens our own ability in the long run is a question that researchers are now asking, and, for once, the animals to be tested can answer in words.",
        ],
        groups: [
          {
            kind: "Matching Information", module: M.mi, instruction: "Which paragraph contains the following information? Write the correct letter, A–F. You may use any letter more than once.", options: LETTERS(6), rows: [
              ["an explanation of why an animal does not follow smells", 1, "Đất nóng nên mùi biến mất sau vài phút.", "hunts on ground so hot that its scent trails disappear within minutes"],
              ["an example of a route that is not the most direct", 4, "It was not the shortest route.", "It was not the shortest route, but it seems to be an easy one to remember"],
              ["a comparison between animals and people using technology", 5, "Người lái xe nghe theo điện thoại.", "A driver who obeys a voice from a telephone arrives safely, but often cannot describe the route afterwards."],
              ["a reference to a belief that proved to be too simple", 0, "Từng hy vọng chỉ có một “sense of direction”.", "For a long time scientists hoped to discover a single “sense of direction”."],
              ["a mention of something that scientists cannot yet explain about an animal's body", 3, "How their bodies detect the field is still unknown.", "How their bodies detect the field is still unknown."],
            ],
          },
          {
            kind: "Matching Features", module: M.mi, instruction: "Match each statement with the correct animal, A–D. You may use any letter more than once.", options: ["A  desert ant", "B  dung beetle", "C  loggerhead turtle", "D  homing pigeon"], rows: [
              ["It stopped too soon after a change to its body.", 0, "Kiến bị cắt ngắn chân dừng quá sớm.", "those with short legs stopped too early"],
              ["It could not travel straight when its view was blocked.", 1, "Đội mũ thì đi vòng tròn.", "These beetles went round in circles."],
              ["It reacts with visible excitement to a place linked with food.", 2, "Một kiểu nhảy múa khi gặp lại dấu từ trường.", "will become excited, in a kind of dance, when they meet it again"],
              ["It was followed with the help of satellites.", 3, "Small satellite trackers.", "fitted pigeons with small satellite trackers"],
            ],
          },
          {
            kind: "Điền từ", module: M.fill, instruction: `Complete the sentences below. ${W("TWO WORDS")}`, rows: [
              ["Some of the ants walked on stilts made of ____.", ["pig hair"], "Stilts made of pig hair.", "Some were given stilts made of pig hair"],
              ["In the daytime, dung beetles are guided by the ____.", ["sun"], "In the daytime they use the sun.", "In the daytime they use the sun."],
              ["The turtles' pool was surrounded by magnetic ____.", ["coils"], "A pool surrounded by magnetic coils.", "Kenneth Lohmann placed hatchlings in a pool surrounded by magnetic coils"],
              ["Pigeons that follow roads have more attention left for ____.", ["hawks"], "Keep its attention for hawks.", "a bird that does not have to calculate can keep its attention for hawks"],
            ],
          },
        ],
      },
      {
        title: "Should we bring them back?", labels: true, paras: [
          "On 30 July 2003 a small wild goat was born in a laboratory in Spain. Her species, the bucardo, had once lived on the cliffs of the Pyrenees, and the last of them, a female called Celia, had been killed by a falling tree three years before. Scientists had taken cells from Celia's ear while she was alive. They placed the nuclei of these cells in the eggs of domestic goats and produced hundreds of embryos, of which exactly one reached birth. She struggled for breath and died within minutes, because her lungs had not formed properly. The bucardo is the only animal that has become extinct twice. It is a sad story, but to a number of people it was also a promising one, for it showed that the thing could at least be attempted.",
          "Since then the tools have improved enormously, and the word “de-extinction” has passed from science fiction into business plans. Companies promise a mammoth, or, to be exact, an elephant that has been given some of a mammoth's genes. Supporters see this as a debt being paid. We destroyed these animals, they say, and if we are able to repair the damage we ought to do so. They add that large animals shape their surroundings, and that a returning species might restore a whole landscape. A herd of heavy grass-eaters in the far north, for example, would trample the snow and knock down young trees, and might help to keep the frozen ground beneath them cold.",
          "I have some sympathy for this argument, but it hides a difficulty. A species is not only a list of genes. A young elephant learns from its mother where the water is, what to eat and whom to fear. Who would teach a mammoth? The animal in the enclosure might have the right hair and the right teeth, and still not be a mammoth in any sense that matters. We would have made something new and given it an old name. There is also the question of numbers. One animal is a curiosity and ten are a zoo. To speak of a living species we should need hundreds, with enough differences between them to survive disease, and somewhere for them to live.",
          "Then there is the bill. In 2017 a team led by Joseph Bennett calculated what it would cost to look after a number of extinct species if they were brought back in New Zealand and in the Australian state of New South Wales. The figures were discouraging. If the money came from existing budgets, the return of one species would usually mean that others, still living, were abandoned. Their estimate for New Zealand was that saving eleven lost species could cost the country about three times as many living ones. Bennett's conclusion was brief: it is better to spend the money on the living than on the dead.",
          "Defenders reply that the money is not the same money. The investor who is thrilled by a mammoth, they claim, would never have paid to protect a brown snail. This may well be true, and it is the strongest point on their side. They also mention that methods developed for lost species can help rare ones, for instance by returning genetic variety to a population that has become too small. Here I find myself agreeing with them. But notice what has happened: the best reason for de-extinction turns out to be the help it offers to animals that are not extinct.",
          "My deeper worry concerns the message. Conservation has always rested on a single frightening word: forever. A forest is protected because, once its creatures are lost, no apology will return them. If the public comes to believe that extinction can be corrected later, like a spelling mistake, that word will lose its force, and it will lose it long before the technique actually works. By all means let the research continue. But let the first question about any project be a simple one: which living animal will be safer because of it?",
        ],
        groups: [
          {
            kind: "Matching Headings", module: M.hd, instruction: "Choose the correct heading for each paragraph, A–F, from the list below.", options: ["i  An animal is more than its genes", "ii  A danger in how people think", "iii  The habitat of the wild goat", "iv  A brief return", "v  A duty to put things right", "vi  New money and useful methods", "vii  How mammoths died out", "viii  What the living would lose"], rows: [
              ["Paragraph A", 3, "Con dê sinh ra rồi chết sau vài phút.", "She struggled for breath and died within minutes"],
              ["Paragraph B", 4, "Debt being paid, ought to: bổn phận sửa sai.", "if we are able to repair the damage we ought to do so"],
              ["Paragraph C", 0, "A species is not only a list of genes.", "A species is not only a list of genes."],
              ["Paragraph D", 7, "Chi phí khiến loài đang sống bị bỏ rơi.", "the return of one species would usually mean that others, still living, were abandoned"],
              ["Paragraph E", 5, "Tiền từ nhà đầu tư khác, và kỹ thuật giúp loài hiếm.", "methods developed for lost species can help rare ones"],
              ["Paragraph F", 1, "Nếu mọi người nghĩ tuyệt chủng sửa được thì chữ forever mất sức nặng.", "that word will lose its force"],
            ],
          },
          {
            kind: "Yes, No, Not Given", module: M.tf, instruction: Y, options: YNNG, rows: [
              ["The animals that companies promise will be exactly the same as mammoths.", 1, "Tác giả nói cho đúng thì đó là một con voi mang vài gen voi ma mút.", "to be exact, an elephant that has been given some of a mammoth's genes"],
              ["Investors in de-extinction would probably not give money to protect ordinary animals.", 0, "This may well be true: tác giả đồng ý.", "This may well be true, and it is the strongest point on their side."],
              ["Governments should make de-extinction illegal.", 1, "By all means let the research continue: tác giả không muốn cấm.", "By all means let the research continue."],
              ["The first new mammoth will be born within ten years.", 2, "Không có mốc thời gian nào.", "Companies promise a mammoth"],
            ],
          },
          ...choice(M.mc, [
            ["Why does the writer mention a young elephant in paragraph C?", ["To prove that elephants are intelligent", "To show that behaviour is passed on by parents", "To explain how genes are changed", "To suggest that elephants could raise mammoths"], 1, "Learns from its mother where the water is.", "A young elephant learns from its mother where the water is, what to eat and whom to fear."],
            ["The words “like a spelling mistake” are used to describe", ["an error made by scientists.", "the way people might come to see extinction.", "the name given to a new animal.", "a problem with the research."], 1, "Nếu công chúng tin rằng tuyệt chủng sửa được sau này.", "If the public comes to believe that extinction can be corrected later, like a spelling mistake"],
            ["What is the writer's overall view of de-extinction?", ["It should be judged by how it helps living species.", "It is certain to fail.", "It is the best way to repair past damage.", "It matters only to business."], 0, "Câu hỏi cuối bài: con vật đang sống nào sẽ an toàn hơn?", "which living animal will be safer because of it?"],
          ]),
          {
            kind: "Điền từ", module: M.fill, instruction: `Complete the sentence below. ${W("ONE WORD")}`, rows: [
              ["Scientists used cells taken from Celia's ____.", ["ear"], "Cells from Celia's ear.", "Scientists had taken cells from Celia's ear while she was alive."],
            ],
          },
        ],
      },
    ],
  },
  {
    course: "ielts-reading", mode: "thi-that", minutes: 60, parts: [
      {
        title: "The city that plants shade", paras: [
          "Cities are hotter than the countryside around them. Dark roads and roofs take in the sun's energy all day and release it slowly after dark, while cars, machines and air conditioners add heat of their own. The difference is greatest at night, when bodies need to cool down, and during a heat wave it can be deadly. Engineers have proposed white roofs, pale roads and clever materials. Medellín, the second city of Colombia, chose an older technology: the tree.",
          "Medellín lies in a narrow valley and is known for its mild climate, but by the early years of this century concrete had covered much of the valley floor and the temperature was climbing. Between 2016 and 2019 the city created thirty “green corridors”. Instead of making one large park, planners looked for the strips of land that already ran through the city, along main roads, beside streams and on the slopes of hills, and filled them with plants. The aim was to join existing parks and gardens into a single network, so that shade, birds and insects could travel from one to the next. Some of the places chosen had been used for dumping rubbish. Others were simply the bare middle of a wide avenue, which nobody had ever thought of as land at all.",
          "The planting was done in layers. Tall trees and palms were placed above smaller trees, and under these came bushes and grasses. In all, more than 880,000 trees and two and a half million smaller plants were used. A mixture like this cools the air better than a lawn, since each layer catches some of the sunlight that the one above has missed. The plants also give off water through their leaves, and this takes heat out of the air in the same way that sweat cools the skin. The loose soil beneath them soaks up rain that would otherwise run down the street. Where a corridor follows a stream, the roots hold the banks together, and birds and lizards that had left the centre have been seen there again.",
          "People were part of the design. The city's botanical garden trained residents from poorer districts, many of whom had been out of work, as gardeners. They planted the corridors and were then employed to look after them. This mattered for more than social reasons. A young tree in a street has a hard life, with poor soil, little water and careless drivers, and in many cities a large share of new trees die within a few years for lack of care. In Medellín somebody is paid to notice when a plant is thirsty.",
          "How well did it work? The city has reported that the average temperature in the corridors fell by around two degrees, and larger falls have been mentioned for certain spots. A university study of three of the routes was more cautious and found reductions in air temperature of between about half a degree and one and a half degrees, with a greater effect on the ground itself. The difference is partly a matter of where and when the thermometers are read. None of the measurements suggests that the trees did nothing.",
          "Even small reductions can save lives. In 2023 researchers published a study of ninety-three European cities in the medical journal The Lancet. They calculated how many deaths in the summer of 2015 had been caused by the extra heat of the city, and what would have happened if trees had covered thirty per cent of the land. The cities would have been cooler by 0.4 degrees on average, and more than 2,600 people would have lived. That is over a third of the deaths that the extra heat had caused. The benefit would be greatest in the south and east of the continent, where summers are hot and many cities have few trees. The authors admit that a figure for one summer cannot simply be moved to another, but the direction of the result is clear.",
          "Trees are not a complete answer. They need decades to grow, they can damage pipes and pavements, and in a dry city the water they drink has to come from somewhere. In very narrow streets a dense roof of leaves may even hold dirty air near the ground. Other cities have nevertheless begun to copy the idea, choosing kinds of tree that suit their own climate. A machine that cools a room makes the street outside a little warmer. A tree is one of the few devices that cool both.",
        ],
        groups: [
          {
            kind: "True, False, Not Given", module: M.tf, instruction: T, options: TFNG, rows: [
              ["The temperature difference between city and countryside is largest during the day.", 1, "Bài nói lớn nhất vào ban đêm.", "The difference is greatest at night, when bodies need to cool down"],
              ["Medellín's plan was based on creating a single very large park.", 1, "Instead of making one large park.", "Instead of making one large park, planners looked for the strips of land that already ran through the city"],
              ["The corridors cost less than the city had expected.", 2, "Không có thông tin về chi phí.", "Between 2016 and 2019 the city created thirty “green corridors”."],
              ["A lawn is less effective than a mixture of plants at cooling the air.", 0, "Cools the air better than a lawn.", "A mixture like this cools the air better than a lawn"],
              ["The university study found a smaller effect than the city had reported.", 0, "Khoảng 0,5 tới 1,5 độ so với khoảng 2 độ.", "found reductions in air temperature of between about half a degree and one and a half degrees"],
              ["The Lancet study included cities in South America.", 1, "Ninety-three European cities.", "In 2023 researchers published a study of ninety-three European cities in the medical journal The Lancet."],
            ],
          },
          {
            kind: "Điền từ", module: M.fill, instruction: `Complete the summary below. ${W("TWO WORDS")}`, rows: [
              ["The corridors were planted in ____, with tall trees above bushes and grasses.", ["layers"], "The planting was done in layers.", "The planting was done in layers."],
              ["Plants cool the air by releasing water through their ____.", ["leaves"], "Give off water through their leaves.", "The plants also give off water through their leaves"],
              ["Rain is absorbed by the ____ under the plants.", ["loose soil", "soil"], "The loose soil beneath them soaks up rain.", "The loose soil beneath them soaks up rain"],
              ["Residents of poorer districts were trained by the ____.", ["botanical garden"], "The city's botanical garden trained residents.", "The city's botanical garden trained residents from poorer districts"],
            ],
          },
          {
            kind: "Trả lời ngắn", module: M.short, instruction: `Answer the questions below. ${W("THREE WORDS AND/OR A NUMBER")}`, rows: [
              ["What part of a city did the Lancet researchers imagine covered by trees?", ["thirty per cent", "thirty percent", "30 per cent", "30%", "30"], "If trees had covered thirty per cent of the land.", "if trees had covered thirty per cent of the land"],
              ["What besides pavements can trees damage?", ["pipes"], "They can damage pipes and pavements.", "they can damage pipes and pavements"],
              ["In what kind of streets may trees keep dirty air near the ground?", ["very narrow", "narrow", "narrow streets", "very narrow streets"], "In very narrow streets.", "In very narrow streets a dense roof of leaves may even hold dirty air near the ground."],
            ],
          },
        ],
      },
      {
        title: "Clean, cold and dark: a history of keeping food", labels: true, paras: [
          "Fresh food is a race against time. From the moment a fish leaves the sea or an apple leaves the tree, bacteria and moulds begin to feed on it. For most of history the main task of a household in autumn was to slow them down, and the answers that people found, in every part of the world, come down to a few principles. Take away the water; add something that bacteria cannot stand; or keep the food cold. Almost every jar, tin and packet in a modern kitchen still depends on one of the three.",
          "Drying is probably the oldest method. It asks for nothing except sun or wind. In Norway cod is still hung on wooden frames in the winter air, until it is as hard as a board and can be kept for years. In the Andes, farmers learned to leave potatoes out in the freezing nights and to press the water from them in the morning with their feet. The result, called chuño, is light, ugly and almost indestructible, and it fed the workers and soldiers of the Inca empire. Fruit, meat and even milk have been treated in the same spirit elsewhere. Dried food has two further advantages which have always recommended it to travellers: it weighs very little, and nobody needs to hurry to eat it.",
          "Salt works in a similar way, by drawing water out. It turned fish into an international business. From the sixteenth century, fleets crossed the Atlantic each year to catch cod off Newfoundland, and the salted fish was sold all over southern Europe. The trade depended on a cheap supply of salt, and nations without one had to make friends with nations that did. Governments soon noticed that everybody needed the stuff. Salt taxes were hated from France to India, where in 1930 Gandhi walked nearly four hundred kilometres to the sea to gather a handful of it in protest. Few other substances have been at once so ordinary and so important. We are reminded of it only by the language: the word salary is related to the Latin word for salt.",
          "The next step came from a prize. In 1795 the French government offered 12,000 francs for a way of feeding its armies. Nicolas Appert, a confectioner, worked on the question for some fourteen years. He put food into glass bottles, closed them tightly with cork and wax, and heated them in boiling water. It worked perfectly, and he had no idea why. The existence of bacteria as a cause of decay was not demonstrated until Louis Pasteur's experiments half a century later. An Englishman soon replaced the glass with metal, although the first tins had to be opened with a hammer and chisel, since a proper tin opener was not invented for several decades.",
          "Cold had always been a luxury. The rich stored winter ice in deep cellars; everybody else ate what was in season. In the nineteenth century ice became a trade like any other, cut from frozen lakes and shipped around the world, until machines that could make it were developed. In 1882 the sailing ship Dunedin carried frozen meat from New Zealand to London, a voyage of about fourteen weeks, and the meat arrived in good condition. A farmer on one side of the planet could now feed a family on the other. Not everyone was pleased. British farmers complained about the cheap competition, and some customers refused at first to believe that meat so old could be safe.",
          "The refrigerator at home, common only since the middle of the twentieth century, has changed more than our meals. We shop once a week instead of every day. We waste food too, partly because a cold box makes it easy to forget what we have. And old methods have returned in a new role. Nobody in a modern city needs to smoke a fish or pickle a cabbage in order to survive the winter. We do it because, along the way, our ancestors discovered that decay, carefully controlled, tastes wonderful.",
        ],
        groups: [
          {
            kind: "Matching Headings", module: M.hd, instruction: "Choose the correct heading for each paragraph, A–F, from the list below.", options: ["i  From need to pleasure", "ii  A solution nobody could explain", "iii  The dangers of old food", "iv  A few basic ideas", "v  Letting the weather do the work", "vi  Food that could cross the world cold", "vii  A product with political power", "viii  Why soldiers prefer tins"], rows: [
              ["Paragraph A", 3, "Come down to a few principles.", "come down to a few principles"],
              ["Paragraph B", 4, "Phơi khô nhờ nắng, gió, đêm lạnh.", "It asks for nothing except sun or wind."],
              ["Paragraph C", 6, "Muối gắn với quan hệ giữa các nước, thuế và biểu tình.", "Salt taxes were hated from France to India"],
              ["Paragraph D", 1, "It worked perfectly, and he had no idea why.", "It worked perfectly, and he had no idea why."],
              ["Paragraph E", 5, "Thịt đông lạnh từ New Zealand tới London.", "In 1882 the sailing ship Dunedin carried frozen meat from New Zealand to London"],
              ["Paragraph F", 0, "Ngày nay làm vì ngon, không phải vì cần.", "Nobody in a modern city needs to smoke a fish or pickle a cabbage in order to survive the winter."],
            ],
          },
          {
            kind: "Matching Sentence Endings", module: M.mi, instruction: "Complete each sentence with the correct ending, A–F, below.", options: ["A  because the water had been pressed out of them.", "B  in order to win a prize.", "C  as a protest against a tax.", "D  before anyone knew that bacteria caused decay.", "E  so that people could shop less often.", "F  since the right tool did not yet exist."], rows: [
              ["The potatoes of the Andes could be kept for a long time", 0, "Press the water from them.", "to press the water from them in the morning with their feet"],
              ["Gandhi collected salt from the sea", 2, "Gather a handful of it in protest.", "Gandhi walked nearly four hundred kilometres to the sea to gather a handful of it in protest"],
              ["Appert's bottled food was successful", 3, "Pasteur chứng minh nửa thế kỷ sau.", "The existence of bacteria as a cause of decay was not demonstrated until Louis Pasteur's experiments half a century later."],
              ["Early tins were difficult to open", 5, "A proper tin opener was not invented for several decades.", "since a proper tin opener was not invented for several decades"],
            ],
          },
          ...choice(M.mc, [
            ["What did countries without their own salt have to do?", ["Stop fishing", "Stay on good terms with others", "Tax their fishermen", "Use sugar instead"], 1, "Had to make friends with nations that did.", "nations without one had to make friends with nations that did"],
            ["What does the writer say about the voyage of the Dunedin?", ["The meat was damaged on the way.", "It took about four weeks.", "It showed that meat could be sold very far away.", "It carried ice cut from lakes."], 2, "A farmer on one side of the planet could now feed a family on the other.", "A farmer on one side of the planet could now feed a family on the other."],
            ["According to the writer, one effect of refrigerators is that", ["people cook more.", "food is sometimes forgotten and thrown away.", "families eat only fresh food.", "shops open every day."], 1, "Easy to forget what we have.", "a cold box makes it easy to forget what we have"],
          ]),
        ],
      },
      {
        title: "In praise of an empty hour", labels: true, paras: [
          "Watch the people at any bus stop. The bus is three minutes away, and in those three minutes nearly every hand will go to a pocket. We have become the first people in history who need never be bored, and we have accepted the gift without asking what it costs. I want to suggest that it costs a good deal. I should add at once that I am as guilty as anybody. The first draft of this paragraph was interrupted four times, and not by anything important.",
          "Boredom has had a bad name for a long time, and not without reason. People who are often bored are more likely to be unhappy, to drive carelessly and to eat when they are not hungry. In 2014 the psychologist Timothy Wilson and his colleagues left volunteers alone in a bare room for up to fifteen minutes with nothing to do but think. In one of the studies there was also a button, which gave an electric shock. All of the volunteers had said that they would pay money to avoid this shock. Even so, twelve of the eighteen men pressed the button, and so did six of the twenty-four women.",
          "The newspapers enjoyed this enormously, and concluded that we would rather suffer than think. That is not quite what the experiment showed. When other researchers looked at the results again, they pointed out that most of the volunteers had described their time alone as fairly pleasant. Some may have pressed the button simply because they were curious. What the study does tell us is that the mind, left without a task, soon goes looking for one. I find that the most hopeful sentence in the whole story.",
          "For where does it look? In 2014 Sandi Mann and Rebekah Cadman published the results of an experiment that deserves to be better known. Forty people were asked to copy numbers out of a telephone directory for fifteen minutes. Then they were given two plastic cups and told to think of as many uses for them as they could. They produced more ideas than people who had gone straight to the cups. In a second experiment some volunteers merely read the numbers, a task even duller than copying them, and these were the most inventive of all. Mann's explanation is that a boring task leaves the mind free to wander, and that a wandering mind makes connections that a busy one misses.",
          "One small experiment proves little, and I would not advise any company to hand out telephone directories. But it agrees with what many writers, scientists and parents have noticed for themselves. The good idea does not come at the desk. It comes in the shower, on a walk, or on the third day of rain in a holiday house where the television is broken. It comes, in other words, when nothing else does. We tend to describe such moments as luck. It might be more honest to describe them as the reward for having been, for a while, thoroughly unoccupied.",
          "This is why the pocket worries me. A telephone does not cure boredom; it interrupts it. The uncomfortable feeling arrives, and before it can push us towards anything we have silenced it with a picture of somebody's lunch. We are left neither busy nor bored but in a grey place between the two. Children suffer from this most. A child who says “I'm bored” is standing at the door of a game that has not been invented yet, and an adult who hands over a screen has closed that door with the best of intentions. Teachers tell me that pupils now find it hard to sit through the slow beginning of a story. I do not blame the pupils. Patience is a muscle, and we have taken away the stairs.",
          "I am not proposing that we throw our telephones into the river. I depend on mine as much as anybody. My suggestion is more modest: leave a few gaps unfilled. Wait for the bus and watch the street. Let the child complain for ten minutes. An empty hour is not a hole in the day. It is a piece of ground, and something generally grows there.",
        ],
        groups: [
          {
            kind: "Yes, No, Not Given", module: M.tf, instruction: Y, options: YNNG, rows: [
              ["There are good reasons why boredom has been seen as harmful.", 0, "Not without reason.", "Boredom has had a bad name for a long time, and not without reason."],
              ["The newspapers reported Wilson's experiment accurately.", 1, "That is not quite what the experiment showed.", "That is not quite what the experiment showed."],
              ["Mann and Cadman's experiment has received the attention it deserves.", 1, "Deserves to be better known: chưa được biết đến đủ.", "published the results of an experiment that deserves to be better known"],
              ["Companies should give their workers boring tasks.", 1, "I would not advise any company.", "I would not advise any company to hand out telephone directories"],
              ["Children today read fewer books than their parents did.", 2, "Không nhắc tới đọc sách.", "Children suffer from this most."],
              ["The writer finds a telephone useful.", 0, "I depend on mine as much as anybody.", "I depend on mine as much as anybody."],
            ],
          },
          ...choice(M.mc, [
            ["What do we learn about the volunteers in Wilson's study?", ["They were paid to press the button.", "More women than men pressed the button.", "They had said that they disliked the shock.", "They were alone for an hour."], 2, "Would pay money to avoid this shock.", "All of the volunteers had said that they would pay money to avoid this shock."],
            ["The group that had the most ideas about the cups had first", ["copied numbers.", "read numbers.", "gone for a walk.", "rested for fifteen minutes."], 1, "Merely read the numbers … the most inventive of all.", "some volunteers merely read the numbers, a task even duller than copying them, and these were the most inventive of all"],
            ["What does the writer mean by “a grey place between the two”?", ["A state in which we are not busy and not usefully bored", "A room without windows", "A mixture of work and play", "A bus stop on a rainy day"], 0, "Neither busy nor bored.", "We are left neither busy nor bored but in a grey place between the two."],
          ]),
          {
            kind: "Tóm tắt có danh sách", module: M.fill, instruction: "Complete the summary using the list of words, A–G, below.", options: ["A  answer", "B  comfort", "C  freedom", "D  game", "E  money", "F  task", "G  warning"], rows: [
              ["Wilson's study shows that a mind with no ____ quickly searches for one.", 5, "Left without a task, soon goes looking for one.", "the mind, left without a task, soon goes looking for one"],
              ["Mann believes that dull work gives the mind the ____ to make new connections.", 2, "Leaves the mind free đổi thành freedom.", "a boring task leaves the mind free to wander"],
              ["The writer thinks that a bored child may be about to create a ____.", 3, "A game that has not been invented yet.", "is standing at the door of a game that has not been invented yet"],
            ],
          },
          {
            kind: "Trả lời ngắn", module: M.short, instruction: `Answer the question below. ${W("THREE WORDS")}`, rows: [
              ["What did the volunteers copy the numbers from?", ["a telephone directory", "telephone directory"], "Copy numbers out of a telephone directory.", "Forty people were asked to copy numbers out of a telephone directory for fifteen minutes."],
              ["What does the writer compare an empty hour to in the last paragraph? A piece of ____", ["ground"], "It is a piece of ground.", "It is a piece of ground, and something generally grows there."],
            ],
          },
        ],
      },
    ],
  },
];
