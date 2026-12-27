// Full lessons, keyed by syllabus id. All text written for this app (not copied from any book).
// quiz: q = sentence with ___ ; o = options, FIRST is correct (shuffled at runtime); a = extra accepted typed answers.
window.LESSONS = {
"be": {
  fa: "فعل to be یعنی «بودن». در زمان حال سه شکل دارد: am فقط با I، is با he / she / it و اسم مفرد، و are با you / we / they و اسم جمع. برای منفی بعد از فعل not می‌آوریم و برای سؤال، فعل را به اول جمله می‌بریم. در گفتار معمولاً شکل کوتاه به کار می‌رود: I'm، she's، they're.",
  en: "The verb to be has three present forms: am (only with I), is (he, she, it, one person or thing) and are (you, we, they, more than one). Put not after the verb for negatives. For questions, move the verb before the subject. In speech we usually use short forms: I'm, she's, they're.",
  table: {head: ["", "+", "−", "?"], rows: [
    ["I", "I am (I'm)", "I am not (I'm not)", "Am I?"],
    ["he / she / it", "she is (she's)", "she is not (she isn't)", "Is she?"],
    ["you / we / they", "they are (they're)", "they are not (they aren't)", "Are they?"]]},
  ex: [
    {en: "I am a student.", fa: "من دانشجو هستم.", it: "Sono uno studente."},
    {en: "She's from Italy.", fa: "او اهل ایتالیاست.", it: "È italiana."},
    {en: "We aren't at home.", fa: "ما خانه نیستیم.", it: "Non siamo a casa."},
    {en: "Are you tired?", fa: "خسته‌ای؟", it: "Sei stanco?"},
    {en: "It isn't cold today.", fa: "امروز هوا سرد نیست.", it: "Oggi non fa freddo."}],
  quiz: [
    {q: "I ___ hungry.", o: ["am", "is", "are", "be"]},
    {q: "My brother ___ a doctor.", o: ["is", "am", "are", "be"]},
    {q: "They ___ in the kitchen.", o: ["are", "is", "am", "be"]},
    {q: "___ you from Iran?", o: ["Are", "Is", "Am", "Do"]},
    {q: "The shop ___ open on Sunday. (negative)", o: ["isn't", "aren't", "not", "don't"], a: ["is not"]},
    {q: "We ___ late. Sorry!", o: ["are", "is", "am", "be"]},
    {q: "___ it your phone?", o: ["Is", "Are", "Am", "Does"]},
    {q: "These apples ___ very sweet.", o: ["are", "is", "am", "be"]},
    {q: "I ___ not ready yet.", o: ["am", "is", "are", "be"]},
    {q: "Anna and Leo ___ friends.", o: ["are", "is", "am", "be"]}]
},
"pron-subj": {
  fa: "ضمیر فاعلی به جای اسمِ کسی یا چیزی می‌نشیند که کار را انجام می‌دهد: I (من)، you (تو / شما)، he (او، مرد)، she (او، زن)، it (آن، برای اشیا و حیوانات)، we (ما)، they (آن‌ها). در انگلیسی برخلاف فارسی و ایتالیایی، فاعل را تقریباً هیچ‌وقت حذف نمی‌کنیم: می‌گوییم It is late، نه فقط Is late. ضمیر I همیشه با حرف بزرگ نوشته می‌شود.",
  en: "A subject pronoun replaces the person or thing that does the action: I, you, he, she, it, we, they. Unlike Persian or Italian, English almost never drops the subject: say It is late, not just Is late. I is always a capital letter. You is the same for one person and for many people.",
  table: {head: ["", "singular", "plural"], rows: [
    ["1st", "I", "we"],
    ["2nd", "you", "you"],
    ["3rd", "he / she / it", "they"]]},
  ex: [
    {en: "Maria is my friend. She is a nurse.", fa: "ماریا دوست من است. او پرستار است.", it: "Maria è mia amica. Fa l'infermiera."},
    {en: "This is my car. It is new.", fa: "این ماشین من است. نو است.", it: "Questa è la mia macchina. È nuova."},
    {en: "Tom and I are colleagues. We work together.", fa: "من و تام همکاریم. با هم کار می‌کنیم.", it: "Tom e io siamo colleghi. Lavoriamo insieme."},
    {en: "Where are the keys? They are on the table.", fa: "کلیدها کجان؟ روی میزند.", it: "Dove sono le chiavi? Sono sul tavolo."},
    {en: "It is raining.", fa: "باران می‌بارد.", it: "Piove."}],
  quiz: [
    {q: "My father is a teacher. ___ works in a school.", o: ["He", "She", "It", "They"]},
    {q: "Lisa is Spanish. ___ lives in Madrid.", o: ["She", "He", "It", "We"]},
    {q: "I have a dog. ___ is very friendly.", o: ["It", "He", "They", "She"], a: ["he", "she"]},
    {q: "My parents are at home. ___ are watching TV.", o: ["They", "We", "He", "It"]},
    {q: "Sara and I are sisters. ___ live in Milan.", o: ["We", "They", "You", "She"]},
    {q: "___ am very happy today.", o: ["I", "Me", "My", "It"]},
    {q: "Look at the sky! ___ is beautiful.", o: ["It", "He", "They", "She"]},
    {q: "Paolo, are ___ ready?", o: ["you", "he", "they", "it"]},
    {q: "The books are old. ___ are from my grandmother.", o: ["They", "It", "We", "He"]},
    {q: "___ is 8 o'clock. Let's go!", o: ["It", "This", "He", "There"]}]
},
"articles-a": {
  fa: "a و an یعنی «یک» و فقط قبل از اسمِ مفردِ قابل‌شمارش می‌آیند. انتخاب بین آن‌ها به «صدای» اول کلمه‌ی بعدی بستگی دارد، نه حرف آن: قبل از صدای صامت a می‌آید (a book، a university چون با صدای «یو» شروع می‌شود) و قبل از صدای مصوت an (an apple، an hour چون h خوانده نمی‌شود). برای گفتن شغل هم a / an لازم است: She is a doctor.",
  en: "Use a / an with one countable thing. The choice depends on the first SOUND of the next word, not the letter: a before a consonant sound (a book, a university — 'you' sound), an before a vowel sound (an apple, an hour — the h is silent). Use a / an with jobs: She is a doctor.",
  table: {head: ["a + consonant sound", "an + vowel sound"], rows: [
    ["a car", "an egg"],
    ["a house", "an hour"],
    ["a uniform", "an umbrella"],
    ["a European city", "an Italian city"]]},
  ex: [
    {en: "I have an idea.", fa: "یک فکری دارم.", it: "Ho un'idea."},
    {en: "He is an engineer.", fa: "او مهندس است.", it: "È ingegnere."},
    {en: "We need a taxi.", fa: "یک تاکسی لازم داریم.", it: "Ci serve un taxi."},
    {en: "It's an hour from here.", fa: "یک ساعت از اینجا فاصله دارد.", it: "È a un'ora da qui."},
    {en: "She works at a university.", fa: "او در یک دانشگاه کار می‌کند.", it: "Lavora in un'università."}],
  quiz: [
    {q: "I eat ___ apple every day.", o: ["an", "a", "the", "—"]},
    {q: "She is ___ teacher.", o: ["a", "an", "—", "one"]},
    {q: "Wait ___ hour, please.", o: ["an", "a", "the", "—"]},
    {q: "He wants to go to ___ university in London.", o: ["a", "an", "—", "the a"]},
    {q: "Do you have ___ umbrella?", o: ["an", "a", "—", "some"]},
    {q: "My sister is ___ actress.", o: ["an", "a", "—", "the"]},
    {q: "I need ___ new phone.", o: ["a", "an", "—", "some"]},
    {q: "It's ___ easy question.", o: ["an", "a", "—", "one"]},
    {q: "There is ___ European flag on the building.", o: ["a", "an", "—", "some"]},
    {q: "Can I have ___ orange, please?", o: ["an", "a", "—", "some"]}]
},
"plurals": {
  fa: "بیشتر اسم‌ها با افزودن ‎-s جمع می‌شوند (book ← books). بعد از s، sh، ch، x و بیشتر وقت‌ها o، باید ‎-es بیاید (bus ← buses، box ← boxes، potato ← potatoes). اگر کلمه به «صامت + y» ختم شود، y به ‎-ies تبدیل می‌شود (city ← cities)، ولی بعد از مصوت فقط s می‌گیرد (day ← days). بیشتر کلمه‌های ختم‌شده به ‎-f / -fe به ‎-ves تبدیل می‌شوند (knife ← knives). چند اسم هم جمع بی‌قاعده دارند که باید حفظ شوند.",
  en: "Most nouns add -s (book → books). Add -es after s, sh, ch, x and usually o (bus → buses, box → boxes, potato → potatoes). Consonant + y becomes -ies (city → cities), but vowel + y just adds -s (day → days). Many words in -f / -fe become -ves (knife → knives). Some plurals are irregular and must be learned.",
  table: {head: ["rule", "singular", "plural"], rows: [
    ["+ s", "car", "cars"],
    ["+ es", "watch / glass", "watches / glasses"],
    ["y → ies", "baby", "babies"],
    ["f(e) → ves", "wife / leaf", "wives / leaves"],
    ["irregular", "man / woman / child", "men / women / children"],
    ["irregular", "person / foot / tooth / mouse", "people / feet / teeth / mice"]]},
  ex: [
    {en: "I have two brothers.", fa: "دو برادر دارم.", it: "Ho due fratelli."},
    {en: "The children are in the garden.", fa: "بچه‌ها در باغ هستند.", it: "I bambini sono in giardino."},
    {en: "Three people are waiting.", fa: "سه نفر منتظرند.", it: "Tre persone stanno aspettando."},
    {en: "Brush your teeth!", fa: "دندان‌هایت را مسواک بزن!", it: "Lavati i denti!"},
    {en: "These boxes are heavy.", fa: "این جعبه‌ها سنگین‌اند.", it: "Queste scatole sono pesanti."}],
  quiz: [
    {q: "one city, two ___", o: ["cities", "citys", "cityes", "city"]},
    {q: "one child, three ___", o: ["children", "childs", "childrens", "childes"]},
    {q: "one box, two ___", o: ["boxes", "boxs", "boxies", "box"]},
    {q: "one knife, four ___", o: ["knives", "knifes", "knifs", "knive"]},
    {q: "one day, seven ___", o: ["days", "daies", "dayes", "day"]},
    {q: "one woman, two ___", o: ["women", "womans", "womens", "woman"]},
    {q: "one foot, two ___", o: ["feet", "foots", "feets", "footes"]},
    {q: "one bus, three ___", o: ["buses", "buss", "busies", "bus"]},
    {q: "one person, ten ___", o: ["people", "persones", "personies", "peoplees"], a: ["persons"]},
    {q: "one tomato, five ___", o: ["tomatoes", "tomatos", "tomatoies", "tomato"]}]
},
"this-that": {
  fa: "this (این) و these (این‌ها) برای چیزهای نزدیک‌اند؛ that (آن) و those (آن‌ها) برای چیزهای دور. this و that با اسم مفرد می‌آیند و these و those با اسم جمع. این کلمه‌ها می‌توانند قبل از اسم بیایند (this book) یا تنها (What's that?). برای معرفی کسی هم از this استفاده می‌کنیم: This is my friend, Ali.",
  en: "Use this (singular) and these (plural) for things near you, that (singular) and those (plural) for things far from you. They can come before a noun (this book) or alone (What's that?). Use this to introduce people: This is my friend, Ali.",
  table: {head: ["", "near", "far"], rows: [
    ["singular", "this", "that"],
    ["plural", "these", "those"]]},
  ex: [
    {en: "This coffee is hot.", fa: "این قهوه داغ است.", it: "Questo caffè è caldo."},
    {en: "Look at those mountains!", fa: "آن کوه‌ها را نگاه کن!", it: "Guarda quelle montagne!"},
    {en: "Are these your shoes?", fa: "این‌ها کفش‌های تو هستند؟", it: "Sono tue queste scarpe?"},
    {en: "What's that noise?", fa: "آن صدا چیست؟", it: "Cos'è quel rumore?"},
    {en: "This is my teacher, Ms Rossi.", fa: "ایشان معلم من، خانم روسی، هستند.", it: "Questa è la mia insegnante, la signora Rossi."}],
  quiz: [
    {q: "(near) ___ bag is very heavy.", o: ["This", "These", "Those", "That"]},
    {q: "(far) Can you see ___ birds in the sky?", o: ["those", "that", "this", "these"]},
    {q: "(near) ___ are my children, Sam and Mia.", o: ["These", "This", "That", "Those"]},
    {q: "(far) Who is ___ man over there?", o: ["that", "those", "these", "this"]},
    {q: "(near) I love ___ shoes. Are they new?", o: ["these", "this", "that", "those"]},
    {q: "(on the phone) Hello, ___ is Marco.", o: ["this", "these", "those", "it's"]},
    {q: "(far) ___ house on the hill is beautiful.", o: ["That", "Those", "These", "This"]},
    {q: "(near) Is ___ your pen?", o: ["this", "these", "those", "them"]},
    {q: "(far) ___ days were wonderful.", o: ["Those", "That", "This", "These"]},
    {q: "(near) What are ___ things on my desk?", o: ["these", "this", "that", "them"]}]
},
"inversion": {
  fa: "در نوشتار رسمی و برای تأکید، بعضی کلمه‌های منفی یا محدودکننده را اول جمله می‌آوریم و بعد ترتیب فاعل و فعل کمکی را مثل جمله‌ی سؤالی عوض می‌کنیم: Never have I seen… (نه I have never seen). مهم‌ترین‌ها: Never، Rarely، Seldom، Hardly … when، No sooner … than، Not only … but also، Not until، Only then / Only when / Only after، Under no circumstances، At no time، Little. اگر فعل کمکی نباشد، do / does / did اضافه می‌شود: Rarely does he complain. نکته‌ی مهم: در ساختار Not until و Only when، وارونگی در جمله‌ی دوم (اصلی) اتفاق می‌افتد: Only when I got home did I realise.",
  en: "In formal or emphatic English, a negative or restrictive word can start the sentence, and then the auxiliary comes before the subject, as in a question: Never have I seen… (not I have never seen). Common openers: never, rarely, seldom, hardly … when, no sooner … than, not only … but also, not until, only then / only when / only after, under no circumstances, at no time, little. With no auxiliary, add do / does / did: Rarely does he complain. With not until and only when, the inversion is in the main clause: Only when I got home did I realise.",
  table: {head: ["opener", "normal order", "inverted"], rows: [
    ["Never", "I have never seen such chaos.", "Never have I seen such chaos."],
    ["Rarely / Seldom", "He rarely complains.", "Rarely does he complain."],
    ["Hardly … when", "I had hardly sat down when it rang.", "Hardly had I sat down when it rang."],
    ["No sooner … than", "She had no sooner left than he arrived.", "No sooner had she left than he arrived."],
    ["Not only … but also", "It is not only cheap but also fast.", "Not only is it cheap, but it is also fast."],
    ["Only when", "I realised only when I got home.", "Only when I got home did I realise."],
    ["Under no circumstances", "You must not open it.", "Under no circumstances must you open it."]]},
  ex: [
    {en: "Seldom have I read such a moving novel.", fa: "به‌ندرت چنین رمان تأثیرگذاری خوانده‌ام.", it: "Raramente ho letto un romanzo così commovente."},
    {en: "No sooner had we arrived than it started to rain.", fa: "تازه رسیده بودیم که باران گرفت.", it: "Eravamo appena arrivati quando ha cominciato a piovere."},
    {en: "Not only did she win, but she also broke the record.", fa: "نه‌تنها برنده شد، بلکه رکورد را هم شکست.", it: "Non solo ha vinto, ma ha anche battuto il record."},
    {en: "Only after the meeting did I understand the problem.", fa: "فقط بعد از جلسه بود که مشکل را فهمیدم.", it: "Solo dopo la riunione ho capito il problema."},
    {en: "Little did they know what was about to happen.", fa: "اصلاً نمی‌دانستند قرار است چه اتفاقی بیفتد.", it: "Non avevano idea di cosa stesse per succedere."}],
  quiz: [
    {q: "Never ___ such a beautiful sunset.", o: ["have I seen", "I have seen", "I saw", "did I saw"]},
    {q: "Rarely ___ late for work.", o: ["is she", "she is", "she was", "does she"]},
    {q: "Hardly ___ the house when the phone rang.", o: ["had I left", "I had left", "did I leave", "I left"]},
    {q: "No sooner had the film started ___ the lights went out.", o: ["than", "when", "then", "that"]},
    {q: "Not only ___ the exam, but she also got the highest mark.", o: ["did she pass", "she passed", "passed she", "she did pass"]},
    {q: "Only when the results arrived ___ how serious it was.", o: ["did we realise", "we realised", "we did realise", "realised we"]},
    {q: "Under no circumstances ___ the door to strangers.", o: ["should you open", "you should open", "you open", "open you"]},
    {q: "Little ___ that his life was about to change.", o: ["did he know", "he knew", "knew he", "he did know"]},
    {q: "Not until I moved abroad ___ how much I missed my family.", o: ["did I realise", "I realised", "I did realise", "realised I"]},
    {q: "At no time ___ in any danger.", o: ["were the passengers", "the passengers were", "did the passengers", "the passengers have been"]}]
},
"cleft": {
  fa: "جمله‌ی اسنادی (cleft) جمله را دو قسمت می‌کند تا روی یک بخش تأکید شود. دو الگوی اصلی: ۱) It is / was + بخش مورد تأکید + that / who: It was Sara who called (سارا بود که زنگ زد، نه کس دیگری). ۲) What + جمله‌واره + is / was: What I need is a holiday (چیزی که لازم دارم یک تعطیلات است). برای تأکید روی کار، What … do is / was + مصدر می‌آید: What she did was (to) resign. الگوهای دیگر: All I want is…، The reason why … is that…، The thing that … is…",
  en: "A cleft sentence splits one idea into two clauses to put focus on one part. Two main patterns: 1) It is / was + focus + that / who: It was Sara who called (not someone else). 2) What + clause + is / was: What I need is a holiday. To focus on an action: What … do is / was + (to) infinitive: What she did was (to) resign. Other patterns: All I want is…, The reason why … is that…, The thing that … is…",
  table: {head: ["pattern", "neutral", "cleft (focus)"], rows: [
    ["It was … who", "Sara called you.", "It was Sara who called you."],
    ["It was … that", "We met in Rome.", "It was in Rome that we met."],
    ["What … is", "I need a holiday.", "What I need is a holiday."],
    ["What … did was", "She resigned.", "What she did was (to) resign."],
    ["All … is", "I only want some peace.", "All I want is some peace."],
    ["The reason … is that", "I left because I was tired.", "The reason (why) I left is that I was tired."]]},
  ex: [
    {en: "It was the noise that kept me awake, not the heat.", fa: "صدا بود که بیدارم نگه داشت، نه گرما.", it: "È stato il rumore a tenermi sveglio, non il caldo."},
    {en: "What surprised me most was his honesty.", fa: "چیزی که بیشتر از همه غافلگیرم کرد صداقتش بود.", it: "Ciò che mi ha sorpreso di più è stata la sua onestà."},
    {en: "What we should do is talk to the manager.", fa: "کاری که باید بکنیم این است که با مدیر صحبت کنیم.", it: "Quello che dovremmo fare è parlare con il direttore."},
    {en: "All I asked for was a little respect.", fa: "تنها چیزی که خواستم کمی احترام بود.", it: "Tutto quello che chiedevo era un po' di rispetto."},
    {en: "It wasn't until midnight that they finished.", fa: "تا نیمه‌شب کارشان تمام نشد.", it: "Hanno finito solo a mezzanotte."}],
  quiz: [
    {q: "It was my brother ___ broke the window, not me.", o: ["who", "what", "which he", "whom he"], a: ["that"]},
    {q: "___ I really need is a good night's sleep.", o: ["What", "That", "Which", "It"]},
    {q: "It was in 2019 ___ we first met.", o: ["that", "what", "when it", "which"], a: ["when"]},
    {q: "What she did ___ call the police.", o: ["was", "did", "has", "is to"], a: ["was to"]},
    {q: "___ I want is some peace and quiet.", o: ["All", "Every", "What all", "That"]},
    {q: "The reason I'm late ___ my train was cancelled.", o: ["is that", "is because of", "because", "is why"], a: ["is because"]},
    {q: "It ___ until I read the letter that I understood.", o: ["wasn't", "didn't", "isn't been", "hadn't"], a: ["was not"]},
    {q: "What annoys me ___ the way he interrupts people.", o: ["is", "are", "it is", "does"]},
    {q: "It's the price ___ worries me, not the quality.", o: ["that", "what", "who", "it"], a: ["which"]},
    {q: "What happened ___ that the system crashed.", o: ["was", "did", "is being", "were"]}]
},
"emphasis": {
  fa: "در جمله‌ی مثبت، برای تأکید یا برای رد کردن حرف کسی، قبل از فعل اصلی do / does / did می‌آوریم و فعل اصلی به شکل ساده (مصدر بدون to) می‌ماند: I do like your idea! (واقعاً از ایده‌ات خوشم می‌آید). She does work hard. I did lock the door – I'm sure. در گفتار، روی do / does / did فشار صدا می‌گذاریم. این ساختار برای امر مؤدبانه هم به کار می‌رود: Do sit down. Do come again! با فعل‌های کمکی دیگر (be، have، can…) do نمی‌آید؛ خود فعل کمکی را با تأکید می‌گوییم: I AM listening.",
  en: "In positive sentences, add do / does / did before the main verb (base form) to add emphasis or to contradict someone: I do like your idea! She does work hard. I did lock the door – I'm sure. In speech, do / does / did is stressed. It also makes polite, warm imperatives: Do sit down. Do come again! With other auxiliaries (be, have, can…) don't add do; just stress the auxiliary: I AM listening.",
  table: {head: ["", "neutral", "emphatic"], rows: [
    ["present", "I like it.", "I do like it."],
    ["3rd person", "He works hard.", "He does work hard."],
    ["past", "I locked the door.", "I did lock the door."],
    ["imperative", "Sit down.", "Do sit down."],
    ["with be / can", "I am listening.", "I AM listening. (stress)"]]},
  ex: [
    {en: "I do understand how you feel.", fa: "واقعاً می‌فهمم چه حسی داری.", it: "Capisco davvero come ti senti."},
    {en: "She does seem a bit tired today.", fa: "امروز واقعاً کمی خسته به نظر می‌رسد.", it: "Sembra proprio un po' stanca oggi."},
    {en: "We did warn you about the traffic!", fa: "ما که درباره‌ی ترافیک بهت هشدار دادیم!", it: "Ti avevamo avvisato del traffico!"},
    {en: "Do help yourself to some cake.", fa: "لطفاً از کیک میل کنید.", it: "Serviti pure della torta."},
    {en: "He didn't call, but he did send a message.", fa: "زنگ نزد، ولی پیام فرستاد.", it: "Non ha chiamato, ma ha mandato un messaggio."}],
  quiz: [
    {q: "\"You don't like my cooking.\" \"I ___ like it! It's delicious.\"", o: ["do", "am", "does", "did"]},
    {q: "She ___ work hard, even if her results are poor.", o: ["does", "do", "is", "did"]},
    {q: "I ___ send the email yesterday – check your spam folder.", o: ["did", "do", "was", "have"]},
    {q: "Emphatic form of \"He looks tired\": He ___ look tired.", o: ["does", "do", "did", "is"]},
    {q: "Please, ___ sit down and make yourself at home.", o: ["do", "you", "be", "does"]},
    {q: "They didn't win, but they ___ play very well.", o: ["did", "do", "had", "were"]},
    {q: "Emphatic form of \"I am listening\": I ___ listening!", o: ["AM", "do", "do am", "did"]},
    {q: "\"Why didn't you tell me?\" \"I ___ tell you! You forgot.\"", o: ["did", "do", "was", "had"]},
    {q: "Your English ___ improve a lot this year.", o: ["did", "does", "do", "was"]},
    {q: "It ___ seem strange that nobody noticed.", o: ["does", "do", "is", "did be"]}]
}
};
