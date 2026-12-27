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
}
};
