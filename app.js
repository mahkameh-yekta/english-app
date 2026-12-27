"use strict";
/* English with Yekta — Telegram Mini App. Plain JS, no build step. */
const tg = window.Telegram && window.Telegram.WebApp;
const C = window.CONTENT, LESSONS = window.LESSONS || {}, VERBS = window.VERBS || [], PL = window.PLACEMENT, AUDIO = window.AUDIO || {};
const FREE_PER_LEVEL = 3;    // the first 3 grammar topics and the first 3 word topics of EVERY level are free
const NEW_PER_DAY = 10;      // new flashcards per day
const LEVELS = ["A1", "A2", "B1", "B2", "C1"];          // grammar levels
const VLEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];   // vocabulary levels

/* ---------------- texts ---------------- */
const T = {
  fa: {app: "انگلیسی با یکتا", grammar: "گرامر", vocab: "لغت", verbs: "صرف فعل", phrases: "جمله‌های روزمره", listening: "شنیداری",
    search: "جستجو", mistakes: "بانک اشتباه‌ها", settings: "تنظیمات", today: "درس امروز", todaySub: "۵ تا ۱۰ دقیقه",
    start: "شروع", cont: "ادامه", streak: "روز پشت سر هم", progress: "پیشرفت", level: "سطح شما",
    chooseLang: "زبان برنامه را انتخاب کنید", placementTitle: "تست تعیین سطح",
    placementIntro: "چند سؤال کوتاه از آسان به سخت. هر جا سؤال‌ها خیلی سخت شد، تست تمام می‌شود و سطح شما مشخص می‌شود.",
    skip: "رد شدن (شروع از A1)", yourLevel: "سطح شما:", goHome: "رفتن به صفحه‌ی اصلی",
    explain: "توضیح", table: "جدول", examples: "مثال‌ها", quiz: "کوئیز", startQuiz: "شروع کوئیز",
    chooseMode: "نوع کوئیز را انتخاب کنید", mc: "۴ گزینه‌ای", typed: "تایپ جواب", typeHere: "جواب را بنویسید…",
    check: "بررسی", next: "بعدی", correct: "درست!", wrong: "غلط. جواب درست:", finish: "پایان",
    score: "نمره", review: "مرور جواب‌های غلط", yours: "جواب شما", retryWrong: "تمرین دوباره‌ی غلط‌ها", back: "بازگشت",
    noMistakes: "بانک اشتباه‌ها خالی است. آفرین!", practice: "تمرین", soon: "در حال آماده‌سازی",
    premium: "پریمیوم", premiumText: "این بخش در نسخه‌ی پریمیوم باز می‌شود. درس‌های اول هر بخش رایگان‌اند.",
    premiumSoon: "پرداخت کارت‌به‌کارت (ایران) از داخل ربات انجام می‌شود. بعد از تأیید رسید، ربات یک دکمه برایت می‌فرستد که پریمیوم را باز می‌کند.", buy: "خرید اشتراک در ربات", premiumUntil: "پریمیوم فعال است تا", premiumOn: "✅ پریمیوم فعال شد!", openBot: "ربات را باز کنید و /premium را بفرستید.", topicsTitle: "موضوع‌ها", levelNote: "لغت‌ها و درس‌های گرامر از همین سطح شروع می‌شوند. سطح را بعداً در تنظیمات هم می‌توانی عوض کنی.", tellBot: "فرستادن سطح به ربات (برای لغت‌های روزانه)", tellBotCmd: "برای اینکه لغت‌های روزانه‌ی ربات هم از این سطح باشد، در ربات بفرست:", myLevelSet: "سطح من", todaySet: "لغت‌های امروز",
    flashcards: "فلش‌کارت", wordList: "فهرست لغت‌ها", wordQuiz: "کوئیز لغت", tapToFlip: "برای دیدن معنی ضربه بزنید",
    again: "دوباره", hard: "سخت", good: "خوب", easy: "آسان", doneToday: "کارت‌های امروز تمام شد!",
    newCards: "جدید", dueCards: "مرور", learned: "یاد گرفته‌شده",
    verbTable: "جدول صرف", verbPractice: "تمرین صرف", searchVerbs: "جستجوی فعل…",
    listenIntro: "جمله را گوش کنید و همان را بنویسید.", play: "پخش", slow: "آهسته",
    searchPh: "به فارسی، انگلیسی یا ایتالیایی بنویسید…", noResults: "چیزی پیدا نشد.",
    uiLang: "زبان برنامه", meaningLang: "زبان معنی لغت‌ها", theme: "تم", auto: "خودکار", light: "روشن", dark: "تیره",
    both: "هر دو", redoTest: "انجام دوباره‌ی تست تعیین سطح", reset: "پاک کردن همه‌ی پیشرفت", resetQ: "همه‌ی پیشرفت پاک شود؟",
    done: "انجام شد", topics: "موضوع", all: "همه", steps: "قدم‌های امروز", resume: "ادامه از جای قبلی",
    noAudio: "پخش صدا روی این دستگاه ممکن نیست.", words: "لغت", of: "از"},
  en: {app: "English with Yekta", grammar: "Grammar", vocab: "Vocabulary", verbs: "Verb forms", phrases: "Everyday phrases", listening: "Listening",
    search: "Search", mistakes: "Mistakes bank", settings: "Settings", today: "Today's lesson", todaySub: "5–10 minutes",
    start: "Start", cont: "Continue", streak: "day streak", progress: "Progress", level: "Your level",
    chooseLang: "Choose the app language", placementTitle: "Placement test",
    placementIntro: "Short questions from easy to hard. When they get too hard, the test stops and shows your level.",
    skip: "Skip (start at A1)", yourLevel: "Your level:", goHome: "Go to home",
    explain: "Explanation", table: "Table", examples: "Examples", quiz: "Quiz", startQuiz: "Start quiz",
    chooseMode: "Choose the quiz type", mc: "Multiple choice", typed: "Type the answer", typeHere: "Type your answer…",
    check: "Check", next: "Next", correct: "Correct!", wrong: "Wrong. Correct answer:", finish: "Finish",
    score: "Score", review: "Review your mistakes", yours: "Your answer", retryWrong: "Practise the wrong ones", back: "Back",
    noMistakes: "Your mistakes bank is empty. Well done!", practice: "Practice", soon: "Coming soon",
    premium: "Premium", premiumText: "This part opens with Premium. The first lessons of every section are free.",
    premiumSoon: "Pay by card transfer (Iran) inside the bot. After the receipt is approved, the bot sends you a button that unlocks Premium.", buy: "Buy in the bot", premiumUntil: "Premium is active until", premiumOn: "✅ Premium is active!", openBot: "Open the bot and send /premium.", topicsTitle: "Topics", levelNote: "Vocabulary and grammar now start at this level. You can change it later in Settings.", tellBot: "Send my level to the bot (for daily words)", tellBotCmd: "So the bot's daily words match this level, send it:", myLevelSet: "My level", todaySet: "Today's words",
    flashcards: "Flashcards", wordList: "Word list", wordQuiz: "Word quiz", tapToFlip: "Tap to see the meaning",
    again: "Again", hard: "Hard", good: "Good", easy: "Easy", doneToday: "You've finished today's cards!",
    newCards: "new", dueCards: "review", learned: "learned",
    verbTable: "Verb table", verbPractice: "Verb practice", searchVerbs: "Search a verb…",
    listenIntro: "Listen to the sentence and write what you hear.", play: "Play", slow: "Slow",
    searchPh: "Type in English, Persian or Italian…", noResults: "Nothing found.",
    uiLang: "App language", meaningLang: "Word meanings in", theme: "Theme", auto: "Auto", light: "Light", dark: "Dark",
    both: "Both", redoTest: "Take the placement test again", reset: "Reset all progress", resetQ: "Delete all progress?",
    done: "Done", topics: "topics", all: "All", steps: "Today's steps", resume: "Continue where you left off",
    noAudio: "Audio can't play on this device.", words: "words", of: "of"},
  it: {app: "Inglese con Yekta", grammar: "Grammatica", vocab: "Vocabolario", verbs: "Coniugazione", phrases: "Frasi quotidiane", listening: "Ascolto",
    search: "Cerca", mistakes: "Banca degli errori", settings: "Impostazioni", today: "Lezione di oggi", todaySub: "5–10 minuti",
    start: "Inizia", cont: "Continua", streak: "giorni di fila", progress: "Progressi", level: "Il tuo livello",
    chooseLang: "Scegli la lingua dell'app", placementTitle: "Test di livello",
    placementIntro: "Domande brevi, dalle più facili alle più difficili. Quando diventano troppo difficili, il test si ferma e mostra il tuo livello.",
    skip: "Salta (inizia da A1)", yourLevel: "Il tuo livello:", goHome: "Vai alla home",
    explain: "Spiegazione", table: "Tabella", examples: "Esempi", quiz: "Quiz", startQuiz: "Inizia il quiz",
    chooseMode: "Scegli il tipo di quiz", mc: "Scelta multipla", typed: "Scrivi la risposta", typeHere: "Scrivi la risposta…",
    check: "Controlla", next: "Avanti", correct: "Giusto!", wrong: "Sbagliato. Risposta giusta:", finish: "Fine",
    score: "Punteggio", review: "Rivedi gli errori", yours: "La tua risposta", retryWrong: "Ripeti quelle sbagliate", back: "Indietro",
    noMistakes: "La banca degli errori è vuota. Bravo!", practice: "Esercizio", soon: "In preparazione",
    premium: "Premium", premiumText: "Questa parte si apre con Premium. Le prime lezioni di ogni sezione sono gratuite.",
    premiumSoon: "Pagamento con bonifico su carta (Iran) dentro il bot. Dopo l'approvazione della ricevuta, il bot ti manda un pulsante che sblocca Premium.", buy: "Acquista nel bot", premiumUntil: "Premium attivo fino al", premiumOn: "✅ Premium attivato!", openBot: "Apri il bot e invia /premium.", topicsTitle: "Argomenti", levelNote: "Vocabolario e grammatica ora partono da questo livello. Puoi cambiarlo dopo nelle Impostazioni.", tellBot: "Invia il mio livello al bot (per le parole del giorno)", tellBotCmd: "Perché le parole del giorno del bot siano di questo livello, invia:", myLevelSet: "Il mio livello", todaySet: "Parole di oggi",
    flashcards: "Flashcard", wordList: "Elenco parole", wordQuiz: "Quiz di parole", tapToFlip: "Tocca per vedere il significato",
    again: "Di nuovo", hard: "Difficile", good: "Bene", easy: "Facile", doneToday: "Hai finito le carte di oggi!",
    newCards: "nuove", dueCards: "ripasso", learned: "imparate",
    verbTable: "Tabella del verbo", verbPractice: "Esercizio sui verbi", searchVerbs: "Cerca un verbo…",
    listenIntro: "Ascolta la frase e scrivi quello che senti.", play: "Ascolta", slow: "Lento",
    searchPh: "Scrivi in inglese, persiano o italiano…", noResults: "Nessun risultato.",
    uiLang: "Lingua dell'app", meaningLang: "Significato delle parole in", theme: "Tema", auto: "Automatico", light: "Chiaro", dark: "Scuro",
    both: "Entrambe", redoTest: "Rifai il test di livello", reset: "Cancella tutti i progressi", resetQ: "Cancellare tutti i progressi?",
    done: "Fatto", topics: "argomenti", all: "Tutti", steps: "I passi di oggi", resume: "Riprendi da dove eri",
    noAudio: "L'audio non funziona su questo dispositivo.", words: "parole", of: "su"},
};
const CAT = {verbs: ["فعل", "Verbs", "Verbi"], tenses: ["زمان‌ها", "Tenses", "Tempi"], pronouns: ["ضمیرها", "Pronouns", "Pronomi"],
  articles: ["حروف تعریف", "Articles", "Articoli"], nouns: ["اسم", "Nouns", "Nomi"], adjectives: ["صفت", "Adjectives", "Aggettivi"],
  adverbs: ["قید", "Adverbs", "Avverbi"], prepositions: ["حروف اضافه", "Prepositions", "Preposizioni"], modals: ["فعل‌های کمکی وجهی", "Modals", "Modali"],
  questions: ["سؤال", "Questions", "Domande"], quantifiers: ["کمیت‌نماها", "Quantifiers", "Quantificatori"], "verb-patterns": ["الگوهای فعلی", "Verb patterns", "Costruzioni verbali"],
  linking: ["کلمه‌های ربط", "Linking words", "Connettivi"], conditionals: ["شرطی‌ها", "Conditionals", "Periodo ipotetico"], passive: ["مجهول", "Passive", "Passivo"],
  reported: ["نقل قول", "Reported speech", "Discorso indiretto"], clauses: ["جمله‌واره‌ها", "Clauses", "Proposizioni"], "word-order": ["ترتیب و تأکید", "Word order", "Ordine delle parole"],
  vocabulary: ["واژگان", "Vocabulary", "Lessico"]};

/* ---------------- helpers ---------------- */
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const t = k => (T[S.ui] && T[S.ui][k]) || T.en[k] || k;
const pctSign = () => S.ui === "fa" ? "٪" : "%";
const num = n => S.ui === "fa" ? String(n).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(n);
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const dayNum = s => Math.round(new Date(s + "T12:00:00").getTime() / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uiIdx = () => ({fa: 0, en: 1, it: 2})[S.ui];
const topicTitle = tp => S.ui === "fa" ? tp.fa : tp.en;
const bidi = s => esc(s).replace(/[A-Za-z][^\u0600-\u06FF]*[A-Za-z0-9;)]/g, m => `<bdi>${m}</bdi>`);
function norm(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[‘’ʼ`´]/g, "'").replace(/[.,!?;:"()…]/g, " ").replace(/\s+/g, " ").trim();
}
function normFa(s) {
  return norm(s).replace(/[ي]/g, "ی").replace(/[ك]/g, "ک").replace(/[‌ً-ْ]/g, "").replace(/\s+/g, " ");
}
function toast(msg) {
  const d = document.createElement("div"); d.className = "toast"; d.textContent = msg; document.body.appendChild(d);
  setTimeout(() => d.remove(), 2200);
}
function haptic(type) { try { tg && tg.HapticFeedback.notificationOccurred(type); } catch (e) {} }

/* ---------------- audio ---------------- */
function fnv(s) {
  let h = 0x811c9dc5; for (const b of new TextEncoder().encode(s)) { h ^= b; h = Math.imul(h, 0x01000193) >>> 0; }
  return h.toString(16).padStart(8, "0");
}
let curAudio = null;
function say(text, slow) {
  const k = fnv(text);
  if (curAudio) { curAudio.pause(); curAudio = null; }
  if (AUDIO[k]) {
    curAudio = new Audio("audio/" + k + ".mp3"); curAudio.playbackRate = slow ? 0.75 : 1;
    curAudio.play().catch(() => speak(text, slow)); return;
  }
  speak(text, slow);
}
function speak(text, slow) {
  if (!("speechSynthesis" in window)) { toast(t("noAudio")); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = slow ? 0.7 : 0.95;
  const v = speechSynthesis.getVoices().find(v => /^en[-_]US/i.test(v.lang)) || speechSynthesis.getVoices().find(v => /^en/i.test(v.lang));
  if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const sayBtn = text => `<button class="say" type="button" data-say="${esc(text)}" aria-label="play">🔊</button>`;

/* ---------------- state ---------------- */
const KEY = "ewy_state_v1";
function fresh() {
  return {v: 1, ts: 0, ui: null, ml: "fa", theme: "auto", level: null, done: {}, quiz: {}, bank: [], srs: {}, days: [],
    newDay: {d: "", n: 0}, todayDone: {d: "", g: 0, f: 0, l: 0}, premiumUntil: ""};
}
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const cloud = tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast("6.9") ? tg.CloudStorage : null;
let saveTimer = null;
function save() {
  S.ts = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveTimer); saveTimer = setTimeout(saveCloud, 1200);
}
function saveCloud() {
  if (!cloud) return;
  const s = JSON.stringify(S), parts = [];
  for (let i = 0; i < s.length; i += 3800) parts.push(s.slice(i, i + 3800));
  parts.forEach((p, i) => cloud.setItem("s" + i, p));
  cloud.setItem("sn", String(parts.length));
}
function loadCloud() {
  if (!cloud) return;
  cloud.getItem("sn", (err, n) => {
    n = parseInt(n || "0", 10); if (err || !n) return;
    const keys = Array.from({length: n}, (_, i) => "s" + i);
    cloud.getItems(keys, (err2, vals) => {
      if (err2 || !vals) return;
      try {
        const remote = JSON.parse(keys.map(k => vals[k] || "").join(""));
        if ((remote.ts || 0) > (S.ts || 0)) { S = Object.assign(fresh(), remote); localStorage.setItem(KEY, JSON.stringify(S)); applyTheme(); render(); }
      } catch (e) {}
    });
  });
}
function markActive() {
  const d = today(); if (!S.days.includes(d)) { S.days.push(d); S.days = S.days.slice(-400); }
}
function streak() {
  const set = new Set(S.days.map(dayNum)); let d = dayNum(today());
  if (!set.has(d)) d -= 1;
  let n = 0; while (set.has(d)) { n++; d--; }
  return n;
}
function todayState() { if (S.todayDone.d !== today()) S.todayDone = {d: today(), g: 0, f: 0, l: 0}; return S.todayDone; }

/* ---------------- theme ---------------- */
function applyTheme() {
  let dark = S.theme === "dark";
  if (S.theme === "auto") dark = tg && tg.colorScheme ? tg.colorScheme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle("dark", dark);
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  try { tg && tg.setHeaderColor(bg); tg && tg.setBackgroundColor(bg); } catch (e) {}
}

/* ---------------- content access ---------------- */
const topicIndex = id => C.syllabus.findIndex(x => x.id === id);
const isPremium = () => !!S.premiumUntil && S.premiumUntil >= today();
const myLevel = () => S.level || "A1";                       // vocabulary level (A1-C2)
const gLevel = () => myLevel() === "C2" ? "C1" : myLevel();    // grammar level (syllabus ends at C1)
const levelTopics = l => C.syllabus.filter(x => x.l === l);
const topicLocked = id => { const tp = C.syllabus[topicIndex(id)]; return !isPremium() && levelTopics(tp.l).indexOf(tp) >= FREE_PER_LEVEL; };
const catsOf = l => C.wordCats.filter(c => c.l === l);
const catLocked = cid => { const c = C.wordCats.find(x => x.id === cid); return !isPremium() && catsOf(c.l).indexOf(c) >= FREE_PER_LEVEL; };
const wordLocked = i => catLocked(C.words[i].c);
const levelWords = l => C.words.filter(w => w.l === l);
// today's grammar topic: only from the learner's own level
function nextTopic() {
  const list = levelTopics(gLevel());
  return list.find(x => LESSONS[x.id] && !S.done[x.id] && !topicLocked(x.id))
      || list.find(x => !S.done[x.id] && !topicLocked(x.id)) || list[0];
}

/* ---------------- router ---------------- */
let stack = [];
function go(name, arg, replace) { if (replace) stack.pop(); stack.push({name, arg}); render(); window.scrollTo(0, 0); }
function back() { if (stack.length > 1) { stack.pop(); render(); window.scrollTo(0, 0); } }
function render() {
  if (!S.ui) { stack = [{name: "lang"}]; }
  else if (!stack.length) stack = [{name: S.level ? "home" : "placementIntro"}];
  const cur = stack[stack.length - 1];
  document.documentElement.lang = S.ui || "fa";
  document.documentElement.dir = (S.ui || "fa") === "fa" ? "rtl" : "ltr";
  const canBack = stack.length > 1;
  $("#back").hidden = !canBack || !!(tg && tg.BackButton && tg.platform !== "unknown");
  try { if (tg && tg.BackButton) canBack ? tg.BackButton.show() : tg.BackButton.hide(); } catch (e) {}
  const s = streak(); $("#streak").hidden = !S.ui || !s; $("#streak").textContent = "🔥 " + num(s);
  const v = VIEWS[cur.name];
  const out = v(cur.arg);
  $("#title").textContent = out.title || t("app");
  $("#app").innerHTML = out.html;
  out.after && out.after();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-say]");
  if (b) { e.stopPropagation(); say(b.dataset.say, b.dataset.slow === "1"); return; }
  const g = e.target.closest("[data-go]");
  if (g) { go(g.dataset.go, g.dataset.arg); }
});
$("#back").addEventListener("click", back);
if (tg) { tg.ready(); tg.expand(); try { tg.BackButton.onClick(back); tg.onEvent("themeChanged", applyTheme); } catch (e) {} }

/* ---------------- views ---------------- */
const VIEWS = {};

VIEWS.lang = () => ({title: "English", html: `
  <div class="card center"><h2>🌍 انتخاب زبان · Language · Lingua</h2>
  <button class="block primary" data-l="fa">فارسی</button>
  <button class="block primary" data-l="en">English</button>
  <button class="block primary" data-l="it">Italiano</button></div>`,
  after() { document.querySelectorAll("[data-l]").forEach(b => b.onclick = () => {
    S.ui = b.dataset.l; S.ml = b.dataset.l === "it" ? "it" : "fa"; save(); stack = [{name: S.level ? "home" : "placementIntro"}]; render(); }); }});

VIEWS.placementIntro = () => ({title: t("placementTitle"), html: `
  <div class="card"><h2>🎯 ${t("placementTitle")}</h2><p>${t("placementIntro")}</p>
  <button class="block primary" id="go">${t("start")}</button>
  <button class="block" id="skip">${t("skip")}</button></div>`,
  after() {
    $("#go").onclick = () => startQuiz("pl", "mc");
    $("#skip").onclick = () => { S.level = "A1"; save(); stack = [{name: "home"}]; render(); };
  }});

VIEWS.placementResult = lvl => ({title: t("placementTitle"), html: `
  <div class="card center"><p>${t("yourLevel")}</p><div class="big en">${esc(lvl)}</div>
  <p class="small muted">${t("levelNote")}</p>
  ${(window.CONFIG || {}).bot ? `<button class="block" id="tell">📩 ${t("tellBot")}</button>` : `<p class="small">${t("tellBotCmd")} <b class="en">/level ${esc(lvl)}</b></p>`}
  <button class="block primary" id="home">${t("goHome")}</button></div>`,
  after() {
    $("#home").onclick = () => { stack = [{name: "home"}]; render(); };
    const b = $("#tell"); if (b) b.onclick = () => openBot("lvl_" + lvl);
  }});
function openBot(param) {
  const link = "https://t.me/" + (window.CONFIG || {}).bot + "?start=" + param;
  if (tg && tg.openTelegramLink && tg.platform !== "unknown") { tg.openTelegramLink(link); tg.close(); } else window.open(link, "_blank");
}

VIEWS.home = () => {
  const td = todayState(), nt = nextTopic();
  const lw = levelWords(myLevel()), lt = levelTopics(gLevel());
  const gDone = lt.filter(x => S.done[x.id]).length, wLearn = learnedIn(lw);
  const steps = [td.g, td.f, td.l].filter(Boolean).length;
  const tiles = [["grammar", "📘"], ["vocab", "🃏"], ["verbs", "🔤"], ["phrases", "💬"], ["listening", "🎧"], ["search", "🔍"], ["bank", "📌"], ["settings", "⚙️"]];
  return {title: t("app"), html: `
    <div class="card hero">
      <div class="row" style="justify-content:space-between"><b>☀️ ${t("today")}</b><span class="small muted">${t("todaySub")}</span></div>
      <div class="small muted">${nt ? esc(topicTitle(nt)) : ""} · ${num(NEW_PER_DAY)} ${t("flashcards")} · ${t("listening")}</div>
      <div class="bar"><i style="width:${steps / 3 * 100}%"></i></div>
      <button class="block" data-go="today">${steps ? t("cont") : t("start")} (${num(steps)}/${num(3)})</button>
    </div>
    <div class="card row" style="justify-content:space-around;text-align:center">
      <div><div class="big" style="font-size:1.5rem">🔥 ${num(streak())}</div><div class="small muted">${t("streak")}</div></div>
      <div><div class="big en" style="font-size:1.5rem">${esc(S.level || "A1")}</div><div class="small muted">${t("level")}</div></div>
      <div><div class="big" style="font-size:1.5rem">${num(Math.round(100 * (gDone / lt.length + wLearn / lw.length) / 2))}${pctSign()}</div><div class="small muted">${t("progress")}</div></div>
    </div>
    <div class="grid">${tiles.map(([k, ic]) => `<button class="tile" data-go="${k}"><span class="ic">${ic}</span><b>${t(k === "bank" ? "mistakes" : k)}</b>
      ${k === "bank" && S.bank.length ? `<span class="small muted">${num(S.bank.length)}</span>` : ""}</button>`).join("")}</div>`};
};

VIEWS.today = () => {
  const td = todayState(), nt = nextTopic();
  const step = (ok, ic, label, sub, act) => `<button class="item" id="${act}"><span class="st">${ok ? "✅" : ic}</span><span class="t"><b>${label}</b><small>${sub}</small></span></button>`;
  return {title: t("today"), html: `<h2>${t("steps")}</h2><div class="list">
    ${step(td.g, "📘", t("grammar"), nt ? esc(topicTitle(nt)) : "", "s1")}
    ${step(td.f, "🃏", t("flashcards"), num(NEW_PER_DAY) + " " + t("words"), "s2")}
    ${step(td.l, "🎧", t("listening"), num(5), "s3")}</div>`,
    after() {
      $("#s1").onclick = () => nt && (LESSONS[nt.id] ? go("lesson", nt.id) : go("grammar", gLevel()));
      $("#s2").onclick = () => go("flash", "L:" + myLevel());
      $("#s3").onclick = () => go("listening");
    }};
};

VIEWS.grammar = arg => {
  const lv = arg || gLevel();
  const list = C.syllabus.filter(x => x.l === lv);
  return {title: t("grammar"), html: `
    <div class="chips">${LEVELS.map(l => `<button class="${l === lv ? "on" : ""} en" data-lv="${l}">${l}</button>`).join("")}</div>
    <div class="list">${list.map(tp => {
      const has = !!LESSONS[tp.id], lock = topicLocked(tp.id), d = S.done[tp.id];
      return `<button class="item ${has && !lock ? "" : "lock"}" data-tp="${tp.id}">
        <span class="st">${d ? "✅" : lock ? "💎" : has ? "📘" : "⏳"}</span>
        <span class="t"><b>${bidi(topicTitle(tp))}</b><small>${esc(CAT[tp.c] ? CAT[tp.c][uiIdx()] : tp.c)}${S.ui === "fa" ? ` · <span class="en">${esc(tp.en)}</span>` : ""}${!has ? " · " + t("soon") : ""}${d ? " · " + num(d) + pctSign() : ""}</small></span></button>`;
    }).join("")}</div>`,
    after() {
      document.querySelectorAll("[data-lv]").forEach(b => b.onclick = () => go("grammar", b.dataset.lv, true));
      document.querySelectorAll("[data-tp]").forEach(b => b.onclick = () => {
        const id = b.dataset.tp;
        if (topicLocked(id)) return go("premium");
        if (!LESSONS[id]) return toast(t("soon"));
        go("lesson", id);
      });
    }};
};

VIEWS.lesson = id => {
  const tp = C.syllabus[topicIndex(id)], L = LESSONS[id];
  const text = S.ui === "fa" ? L.fa : L.en;
  const second = S.ui === "fa" ? `<details><summary class="small muted">English</summary><p class="en">${esc(L.en)}</p></details>` : "";
  const mean = e => S.ui === "it" ? e.it : S.ui === "fa" ? e.fa : (S.ml === "it" ? e.it : e.fa);
  const resume = S.quiz["g:" + id] && S.quiz["g:" + id].i < S.quiz["g:" + id].items.length ? S.quiz["g:" + id] : null;
  return {title: topicTitle(tp), html: `
    <div class="card"><h3>📖 ${t("explain")}</h3><p>${esc(text)}</p>${second}</div>
    <div class="card"><h3>📊 ${t("table")}</h3><div class="tablewrap"><table>
      <tr>${L.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr>
      ${L.table.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</table></div></div>
    <div class="card"><h3>🔊 ${t("examples")}</h3>
      ${L.ex.map(e => `<div class="ex">${sayBtn(e.en)}<div class="t"><div class="en"><b>${esc(e.en)}</b></div><div class="small muted">${esc(mean(e))}</div></div></div>`).join("")}</div>
    ${resume ? `<button class="block" id="res">${t("resume")} (${num(resume.i + 1)}/${num(resume.items.length)})</button>` : ""}
    <button class="block primary" data-go="mode" data-arg="g:${id}">✍️ ${t("startQuiz")}</button>`,
    after() { const r = $("#res"); if (r) r.onclick = () => go("quiz", "g:" + id); }};
};

VIEWS.mode = key => ({title: t("quiz"), html: `
  <div class="card"><h2>${t("chooseMode")}</h2>
  <button class="block primary" id="mc">🔘 ${t("mc")}</button>
  <button class="block primary" id="ty">⌨️ ${t("typed")}</button></div>`,
  after() { $("#mc").onclick = () => startQuiz(key, "mc", true); $("#ty").onclick = () => startQuiz(key, "type", true); }});

VIEWS.premium = () => ({title: t("premium"), html: isPremium()
  ? `<div class="card center"><div class="big">💎</div><h2>${t("premiumOn")}</h2><p>${t("premiumUntil")} <span class="en">${esc(S.premiumUntil)}</span></p></div>`
  : `<div class="card center"><div class="big">💎</div><h2>${t("premium")}</h2><p>${t("premiumText")}</p><p class="small muted">${t("premiumSoon")}</p>
     <button class="block primary" id="buy">💳 ${t("buy")}</button></div>`,
  after() { const b = $("#buy"); if (b) b.onclick = () => {
    if (!(window.CONFIG || {}).bot) return toast(t("openBot"));
    openBot("premium");
  }; }});

/* ---------------- links from the bot: ?set=N&p=<uid>.<yyyymmdd>.<signature> (query, because Telegram uses the #hash) ---------------- */
function b64url(s) { s = s.replace(/-/g, "+").replace(/_/g, "/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c => c.charCodeAt(0)); }
async function checkPremium(code) {
  // The bot signs "uid:yyyymmdd" with its private key (ECDSA P-256); the app only has the public key.
  try {
    const [uid, until, sig] = code.split(".");
    const me = tg && tg.initDataUnsafe && tg.initDataUnsafe.user && String(tg.initDataUnsafe.user.id);
    const jwk = (window.CONFIG || {}).premiumKey;
    if (!me || me !== uid || !jwk || !/^\d{8}$/.test(until) || !crypto.subtle) return;
    const key = await crypto.subtle.importKey("jwk", jwk, {name: "ECDSA", namedCurve: "P-256"}, false, ["verify"]);
    const ok = await crypto.subtle.verify({name: "ECDSA", hash: "SHA-256"}, key, b64url(sig), new TextEncoder().encode(uid + ":" + until));
    if (!ok) return;
    const d = until.slice(0, 4) + "-" + until.slice(4, 6) + "-" + until.slice(6);
    if (d !== S.premiumUntil) { S.premiumUntil = d; save(); if (d >= today()) toast(t("premiumOn")); render(); }
  } catch (e) {}
}
function readLink() {
  const h = new URLSearchParams(location.search);
  if (h.get("p")) checkPremium(h.get("p"));
  if (h.get("set") !== null && S.ui && S.level) { stack = [{name: "home"}, {name: "daySet", arg: h.get("set") + "|" + (h.get("lv") || myLevel())}]; }
}

/* ---------------- quiz engine ---------------- */
// item: {q, o:[correct, ...distractors], a:[extra accepted], listen?:text, src}
function buildItems(key) {
  const [kind, arg] = [key.split(":")[0], key.slice(key.indexOf(":") + 1)];
  if (kind === "g") return LESSONS[arg].quiz.map(x => ({q: x.q, o: x.o, a: x.a || [], src: key}));
  if (kind === "pl") return PL.q.map(x => ({q: x.q, o: x.o, a: [], l: x.l, src: "pl"}));
  if (kind === "bank") return shuffle(S.bank).slice(0, 15).map(x => Object.assign({}, x, {fromBank: true}));
  if (kind === "verbs") return verbItems(10);
  if (kind === "ph") return phraseItems(arg);
  if (kind === "w") return wordItems(arg);
  if (kind === "set") return setItems(arg);
  return [];
}
function startQuiz(key, mode, replace) {
  const items = buildItems(key);
  if (!items.length) { toast(key === "bank" ? t("noMistakes") : t("soon")); return; }
  S.quiz[key] = {key, mode, items, i: 0, right: 0, wrong: [], order: items.map(it => shuffle(it.o))};
  save(); go("quiz", key, replace);
}
const isRight = (it, val) => { const v = norm(val); return !!v && [it.o[0]].concat(it.a || []).some(x => norm(x) === v); };
function bankAdd(it) {
  if (it.src === "pl") return;
  const k = it.src + "|" + (it.listen || it.q);
  if (!S.bank.some(b => b.src + "|" + (b.listen || b.q) === k)) S.bank.push({q: it.q, o: it.o, a: it.a, listen: it.listen, src: it.src});
}
function bankDrop(it) { const k = it.src + "|" + (it.listen || it.q); S.bank = S.bank.filter(b => b.src + "|" + (b.listen || b.q) !== k); }

VIEWS.quiz = key => {
  const Q = S.quiz[key];
  if (!Q) return {html: ""};
  if (Q.i >= Q.items.length) return quizEnd(key);
  const it = Q.items[Q.i], opts = Q.order[Q.i];
  const prompt = it.listen
    ? `<div class="row center" style="justify-content:center">${sayBtn(it.listen)}<button class="say" data-say="${esc(it.listen)}" data-slow="1">🐢</button></div><p class="small muted center">${t("listenIntro")}</p>`
    : `<div class="qtext" dir="auto">${esc(it.q)}</div>`;
  const body = Q.mode === "mc" && !it.listen
    ? `<div class="opts">${opts.map((o, j) => `<button class="opt en" data-j="${j}">${esc(o)}</button>`).join("")}</div>`
    : `<input class="ans" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t("typeHere")}">
       <button class="block primary" id="chk">${t("check")}</button>`;
  return {title: key === "pl" ? t("placementTitle") : t("quiz"), html: `
    <div class="row small muted" style="justify-content:space-between"><span>${num(Q.i + 1)} / ${num(Q.items.length)}</span><span>✅ ${num(Q.right)}</span></div>
    <div class="bar"><i style="width:${Q.i / Q.items.length * 100}%"></i></div>
    <div class="card">${prompt}${body}<div class="fb" id="fb"></div><button class="block primary" id="nx" hidden>${t("next")}</button></div>`,
    after() {
      let answered = false;
      const finish = (ok, given) => {
        answered = true;
        if (ok) { Q.right++; haptic("success"); if (it.fromBank) bankDrop(it); }
        else { Q.wrong.push({q: it.listen || it.q, c: it.o[0], y: given}); haptic("error"); bankAdd(it); }
        $("#fb").className = "fb " + (ok ? "ok" : "bad");
        $("#fb").innerHTML = ok ? t("correct") : `${t("wrong")} <span class="en">${esc(it.o[0])}</span>`;
        if (it.listen && !ok) say(it.listen);
        Q.i++;
        if (key === "pl" && placementStop(Q)) Q.i = Q.items.length;
        save();
        $("#nx").hidden = false; $("#nx").focus();
      };
      document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
        if (answered) return;
        const val = opts[+b.dataset.j], ok = val === it.o[0];
        document.querySelectorAll(".opt").forEach(x => { if (opts[+x.dataset.j] === it.o[0]) x.classList.add("ok"); });
        if (!ok) b.classList.add("bad");
        finish(ok, val);
      });
      const inp = $("#ans");
      if (inp) {
        inp.focus();
        const chk = () => { if (answered || !inp.value.trim()) return; const ok = isRight(it, inp.value); inp.classList.add(ok ? "ok" : "bad"); inp.readOnly = true; $("#chk").hidden = true; finish(ok, inp.value); };
        $("#chk").onclick = chk;
        inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); answered ? render() : chk(); } });
      }
      $("#nx").onclick = () => render();
    }};
};
function placementStop(Q) {
  // after each level block of 6, stop when fewer than PASS answers were right in that block
  const lvl = Q.items[Q.i - 1].l, next = Q.items[Q.i];
  if (next && next.l === lvl) return false;
  Q.lv = Q.lv || {}; Q.lv[lvl] = Q.rightAt ? Q.right - Q.rightAt : Q.right; Q.rightAt = Q.right;
  return Q.lv[lvl] < PL.pass;
}
function quizEnd(key) {
  const Q = S.quiz[key], n = Q.items.length;
  if (key === "pl") {
    const lv = PL.levels.find(l => (Q.lv || {})[l] !== undefined && Q.lv[l] < PL.pass) || "C2";
    S.level = lv; delete S.quiz[key]; markActive(); save();
    stack = [{name: "placementResult", arg: lv}];
    return VIEWS.placementResult(lv);
  }
  const pct = Math.round(100 * Q.right / n);
  if (!Q.closed) {
    Q.closed = true;
    if (key.startsWith("g:") && pct >= 70) { S.done[key.slice(2)] = Math.max(pct, S.done[key.slice(2)] || 0); todayState().g = 1; }
    if (key.startsWith("g:") && pct < 70) todayState().g = todayState().g || 0;
    markActive(); save();
  }
  return {title: t("score"), html: `
    <div class="card center"><div class="small muted">${t("score")}</div><div class="big">${num(Q.right)} / ${num(n)}</div>
      <div class="bar"><i style="width:${pct}%"></i></div><div>${num(pct)}${pctSign()} ${pct >= 90 ? "🌟" : pct >= 70 ? "👏" : "💪"}</div></div>
    ${Q.wrong.length ? `<div class="card"><h3>${t("review")}</h3>${Q.wrong.map(w => `<div class="ex"><div class="t">
      <div class="en">${esc(w.q)}</div><div class="small" style="color:var(--ok)">✔ <span class="en">${esc(w.c)}</span></div>
      <div class="small" style="color:var(--bad)">✘ ${t("yours")}: <span class="en">${esc(w.y)}</span></div></div></div>`).join("")}</div>
      <button class="block primary" id="rw">🔁 ${t("retryWrong")}</button>` : ""}
    <button class="block" id="fin">${t("back")}</button>`,
    after() {
      const rw = $("#rw");
      if (rw) rw.onclick = () => { delete S.quiz[key]; save(); startQuiz("bank", Q.mode, true); };
      $("#fin").onclick = () => { delete S.quiz[key]; save(); back(); };
    }};
}

VIEWS.bank = () => ({title: t("mistakes"), html: S.bank.length ? `
  <div class="card"><p>${num(S.bank.length)} ✏️</p>
  <div class="list">${S.bank.slice(0, 30).map(b => `<div class="ex"><div class="t"><div class="en">${esc(b.listen ? "🎧 " + b.listen : b.q)}</div><div class="small" style="color:var(--ok)">✔ <span class="en">${esc(b.o[0])}</span></div></div></div>`).join("")}</div></div>
  <button class="block primary" data-go="mode" data-arg="bank:all">${t("practice")}</button>` : `<div class="card center">${t("noMistakes")}</div>`});

/* ---------------- vocabulary (spaced repetition, by level, topic by topic) ---------------- */
const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 64];
const meaning = w => S.ml === "both" ? `${w.fa} · ${w.it}` : S.ml === "it" ? w.it : w.fa;
const wkey = w => w.w + "|" + w.p;
const catTitle = c => c[S.ui] || c.en;
const learnedIn = list => list.filter(w => S.srs[wkey(w)] && S.srs[wkey(w)].b >= 3).length;
// scope: a topic id, or "L:<level>" = every topic of that level in order (new words come from its first unfinished topic)
function inScope(w, scope) { return !scope ? w.l === myLevel() : scope.startsWith("L:") ? w.l === scope.slice(2) : w.c === scope; }
function flashQueue(scope) {
  const now = dayNum(today());
  const all = C.words.map((w, i) => ({w, i})).filter(x => !wordLocked(x.i) && inScope(x.w, scope));
  const due = all.filter(x => S.srs[wkey(x.w)] && S.srs[wkey(x.w)].due <= now);
  if (S.newDay.d !== today()) S.newDay = {d: today(), n: 0};
  const room = Math.max(0, NEW_PER_DAY - S.newDay.n);
  const fresh = all.filter(x => !S.srs[wkey(x.w)]).slice(0, room);
  return due.concat(fresh);
}
let flashSession = null;
VIEWS.vocab = arg => {
  const lv = arg || myLevel(), lw = levelWords(lv), learned = learnedIn(lw), q = flashQueue("L:" + lv);
  return {title: t("vocab"), html: `
    <div class="chips">${VLEVELS.map(l => `<button class="${l === lv ? "on" : ""} en" data-vl="${l}">${l}${l === myLevel() ? " ⭐" : ""}</button>`).join("")}</div>
    <div class="card"><b class="en">${lv}</b> · <b>${num(learned)} / ${num(lw.length)}</b> <span class="muted small">${t("learned")}</span>
      <div class="bar"><i style="width:${lw.length ? learned / lw.length * 100 : 0}%"></i></div>
      <button class="block primary" data-go="flash" data-arg="L:${lv}">🃏 ${t("flashcards")} (${num(q.length)})</button></div>
    <h3>${t("topicsTitle")}</h3>
    <div class="list">${catsOf(lv).map(c => {
      const list = C.words.filter(w => w.c === c.id), l = learnedIn(list), lock = catLocked(c.id);
      return `<button class="item ${lock ? "lock" : ""}" data-wc="${c.id}"><span class="st">${l === list.length ? "✅" : lock ? "💎" : "📂"}</span>
        <span class="t"><b>${esc(catTitle(c))}</b><small>${S.ui !== "en" ? `<span class="en">${esc(c.en)}</span> · ` : ""}${num(l)} / ${num(list.length)} ${t("learned")}</small>
        <span class="bar"><i style="width:${l / list.length * 100}%"></i></span></span></button>`;
    }).join("")}</div>`,
    after() {
      document.querySelectorAll("[data-vl]").forEach(b => b.onclick = () => go("vocab", b.dataset.vl, true));
      document.querySelectorAll("[data-wc]").forEach(b => b.onclick = () => catLocked(b.dataset.wc) ? go("premium") : go("wordCat", b.dataset.wc));
    }};
};
VIEWS.wordCat = id => {
  const c = C.wordCats.find(x => x.id === id), list = C.words.map((w, i) => ({w, i})).filter(x => x.w.c === id);
  return {title: catTitle(c), html: `
    <div class="row" style="gap:8px;margin-bottom:12px">
      <button class="primary" style="flex:1" data-go="flash" data-arg="${id}">🃏 ${t("flashcards")} (${num(flashQueue(id).length)})</button>
      <button style="flex:1" data-go="mode" data-arg="w:${id}">✍️ ${t("wordQuiz")}</button></div>
    <div class="list">${list.map(({w, i}) => wordRow(w, i)).join("")}</div>`};
};
const wordRow = (w, i) => `<div class="item ${wordLocked(i) ? "lock" : ""}">${sayBtn(w.w)}<span class="t"><b class="en">${esc(w.w)}</b> <span class="small muted en">${esc(w.p)}</span>
  <small>${wordLocked(i) ? "💎" : esc(meaning(w))}</small>${wordLocked(i) ? "" : `${w.d ? `<small class="en">${esc(w.d)}</small>` : ""}<small class="en"><i>${esc(w.ex)}</i></small>`}</span>${S.srs[wkey(w)] && S.srs[wkey(w)].b >= 3 ? "✅" : ""}</div>`;
VIEWS.flash = scope => {
  scope = scope || "L:" + myLevel();
  if (!flashSession || flashSession.d !== today() || flashSession.scope !== scope) flashSession = {d: today(), scope, q: flashQueue(scope), flipped: false};
  const F = flashSession;
  if (!F.q.length) {
    todayState().f = 1; markActive(); save();
    return {title: t("flashcards"), html: `<div class="card center"><div class="big">🎉</div><p>${t("doneToday")}</p><button class="block" id="b">${t("back")}</button></div>`,
      after() { $("#b").onclick = back; }};
  }
  const {w} = F.q[0], k = wkey(w), c = S.srs[k], wc = C.wordCats.find(x => x.id === w.c);
  return {title: t("flashcards"), html: `
    <div class="row small muted" style="justify-content:space-between"><span>📂 <span class="en">${esc(w.l)}</span> · ${esc(wc ? catTitle(wc) : "")} · ${num(F.q.length)}</span><span class="pill">${c ? t("dueCards") : t("newCards")}</span></div>
    <div class="card flash" id="card">
      <div class="w en">${esc(w.w)}</div><div class="small muted en">${esc(w.p)}</div>
      <div style="margin-top:8px">${sayBtn(w.w)}</div>
      ${F.flipped ? `<hr style="width:60%;border:none;border-top:1px solid var(--line)"><div style="font-size:1.2rem"><b>${esc(meaning(w))}</b></div>
        ${w.d ? `<div class="en small muted" style="margin-top:4px">${esc(w.d)}</div>` : ""}
        <div class="row" style="justify-content:center;margin-top:6px">${sayBtn(w.ex)}<span class="en">${esc(w.ex)}</span></div>`
      : `<p class="small muted">${t("tapToFlip")}</p>`}
    </div>
    ${F.flipped ? `<div class="rate"><button data-r="0">${t("again")}</button><button data-r="1">${t("hard")}</button><button data-r="2" class="primary">${t("good")}</button><button data-r="3">${t("easy")}</button></div>` : ""}`,
    after() {
      if (!F.flipped) { $("#card").onclick = e => { if (e.target.closest(".say")) return; F.flipped = true; render(); }; say(w.w); }
      document.querySelectorAll("[data-r]").forEach(b => b.onclick = () => {
        const r = +b.dataset.r, now = dayNum(today());
        if (!c) S.newDay.n++;
        const box = c ? c.b : 0;
        const nb = r === 0 ? 0 : r === 1 ? Math.max(1, box) : r === 2 ? box + 1 : box + 2;
        S.srs[k] = {b: Math.min(nb, INTERVALS.length - 1), due: now + (r === 0 ? 0 : INTERVALS[Math.min(nb, INTERVALS.length - 1)])};
        const card = F.q.shift();
        if (r === 0) F.q.push(card);
        F.flipped = false; markActive(); save(); render();
      });
    }};
};
// quiz: show the meaning (and the English definition from B1 up), answer = the English word; wrong options from the same level
function wordItems(scope) {
  if (!scope || scope === "all") scope = "L:" + myLevel();
  const lvl = scope.startsWith("L:") ? scope.slice(2) : (C.wordCats.find(c => c.id === scope) || {}).l || myLevel();
  const pool = C.words.filter((w, i) => !wordLocked(i) && w.l === lvl);
  const inS = pool.filter(w => inScope(w, scope));
  const seen = inS.filter(w => S.srs[wkey(w)]);
  const base = scope.startsWith("L:") && seen.length >= 10 ? seen : inS;
  return pick(base, 10).map(w => {
    const same = pool.filter(x => x.w !== w.w && x.c === w.c), more = pool.filter(x => x.w !== w.w && x.p === w.p);
    const others = [...new Set(pick(same, 3).concat(pick(more, 3)).map(x => x.w))].filter(x => x !== w.w).slice(0, 3);
    return {q: meaning(w) + (w.d ? "\n(" + w.d + ")" : ""), o: [w.w].concat(others), a: [], src: "w:" + scope};
  });
}

/* ---------------- today's set (same set the bot sends in the daily message) ---------------- */
const SET_WORDS = 5, SET_PHRASES = 2;
// sets of a level = each topic of that level cut into groups of 5 words, topic after topic (same rule in bot/bot.py)
function daySets(lv) {
  return catsOf(lv).flatMap(c => { const w = C.words.filter(x => x.c === c.id), out = [];
    for (let i = 0; i < w.length; i += SET_WORDS) out.push(w.slice(i, i + SET_WORDS)); return out; });
}
function daySet(arg) {
  const [ns, lvRaw] = String(arg).split("|"), n = Math.max(0, parseInt(ns, 10) || 0);
  const lv = VLEVELS.includes(lvRaw) ? lvRaw : myLevel(), sets = daySets(lv), P = C.phrases;
  return {words: sets[n % sets.length], phrases: Array.from({length: SET_PHRASES}, (_, k) => P[(n * SET_PHRASES + k) % P.length]), lv};
}
VIEWS.daySet = arg => {
  const {words, phrases, lv} = daySet(arg), wc = C.wordCats.find(x => x.id === words[0].c);
  return {title: t("todaySet"), html: `
    <div class="card"><h3>📂 <span class="en">${esc(lv)}</span> · ${esc(wc ? catTitle(wc) : "")}</h3>
      ${words.map(w => `<div class="ex">${sayBtn(w.w)}<div class="t"><b class="en">${esc(w.w)}</b> <span class="small muted en">${esc(w.p)}</span>
        <div>${esc(meaning(w))}</div>${w.d ? `<div class="small muted en">${esc(w.d)}</div>` : ""}<div class="small en"><i>${esc(w.ex)}</i></div></div></div>`).join("")}</div>
    <div class="card"><h3>💬 ${t("phrases")}</h3>
      ${phrases.map(p => `<div class="ex">${sayBtn(p.en)}<div class="t"><b class="en">${esc(p.en)}</b><div class="small muted">${esc(phMean(p))}</div></div></div>`).join("")}</div>
    <button class="block primary" data-go="mode" data-arg="set:${esc(arg)}">✍️ ${t("practice")}</button>`,
    after() {
      const now = dayNum(today());
      words.forEach(w => { if (!S.srs[wkey(w)]) S.srs[wkey(w)] = {b: 0, due: now}; });
      markActive(); save();
    }};
};
function setItems(arg) {
  const {words, phrases, lv} = daySet(arg), pool = levelWords(lv);
  return words.map(w => ({q: meaning(w), o: [w.w].concat(pick(pool.filter(x => x.c === w.c && x.w !== w.w), 3).map(x => x.w)), a: [], src: "set"}))
    .concat(phrases.map(p => ({q: phMean(p), o: [p.en].concat(pick(C.phrases.filter(x => x !== p), 3).map(x => x.en)), a: [], src: "set"})));
}

/* ---------------- verbs ---------------- */
const PRONS = ["I", "you", "he / she / it", "we", "they"];
const TENSES = [["Present simple", "حال ساده", "Present simple"], ["Present continuous", "حال استمراری", "Present continuous"],
  ["Past simple", "گذشته‌ی ساده", "Past simple"], ["Present perfect", "حال کامل", "Present perfect"], ["Future (will)", "آینده (will)", "Futuro (will)"]];
function form(v, ti, pi) {
  const third = pi === 2;
  const be = {0: ["am", "are", "is", "are", "are"], 2: ["was", "were", "was", "were", "were"]};
  if (v.b === "be" && be[ti]) return be[ti][pi];
  if (ti === 0) return third ? v.s : v.b;
  if (ti === 1) return (pi === 0 ? "am " : third ? "is " : "are ") + v.g;
  if (ti === 2) return v.p.split("/")[0];
  if (ti === 3) return (third ? "has " : "have ") + v.pp;
  return "will " + v.b;
}
function contractions(f) {
  return [f.replace(/^am /, "'m ").replace(/^is /, "'s ").replace(/^are /, "'re ").replace(/^has /, "'s ").replace(/^have /, "'ve ").replace(/^will /, "'ll ")];
}
const tname = ti => TENSES[ti][S.ui === "fa" ? 1 : S.ui === "it" ? 2 : 0];
VIEWS.verbs = () => ({title: t("verbs"), html: `
  <button class="block primary" data-go="mode" data-arg="verbs:all">✍️ ${t("verbPractice")}</button><div style="height:10px"></div>
  <input class="search en" id="vs" placeholder="${t("searchVerbs")}">
  <div class="list" id="vl" style="margin-top:10px"></div>`,
  after() {
    const draw = () => { const q = norm($("#vs").value);
      $("#vl").innerHTML = VERBS.map((v, i) => ({v, i})).filter(x => !q || x.v.b.startsWith(q) || x.v.fa.includes($("#vs").value.trim())).slice(0, 80)
        .map(({v, i}) => `<button class="item" data-go="verb" data-arg="${i}"><span class="t"><b class="en">${esc(v.b)}</b> <span class="small muted en">${esc(v.p)} · ${esc(v.pp)}</span><small>${esc(v.fa)}${v.irr ? " · ⚡" : ""}</small></span></button>`).join(""); };
    $("#vs").oninput = draw; draw();
  }});
VIEWS.verb = i => {
  const v = VERBS[+i];
  return {title: v.b, html: `
    <div class="card"><div class="row">${sayBtn(v.b)}<b class="en" style="font-size:1.5rem">${esc(v.b)}</b><span class="muted">${esc(v.fa)}</span></div>
    <div class="small muted en">${esc(v.b)} – ${esc(v.p)} – ${esc(v.pp)} · -ing: ${esc(v.g)}${v.irr ? " · irregular" : ""}</div></div>
    ${TENSES.map((tn, ti) => `<div class="card"><h3>${tname(ti)}${S.ui !== "en" ? ` <span class="small muted en">${tn[0]}</span>` : ""}</h3>
      ${ti === 1 && v.st ? `<p class="small muted">⚠️ ${S.ui === "fa" ? "این فعل معمولاً به شکل استمراری به کار نمی‌رود." : S.ui === "it" ? "Questo verbo di solito non si usa nella forma progressiva." : "This verb is not usually used in the continuous form."}</p>` : ""}
      <table>${PRONS.map((p, pi) => { const s = (pi === 2 ? "she" : p) + " " + form(v, ti, pi);
        return `<tr><td style="width:40%">${esc(p)}</td><td><b>${esc(form(v, ti, pi))}</b></td><td style="width:44px">${sayBtn(s)}</td></tr>`; }).join("")}</table></div>`).join("")}`};
};
function verbItems(n) {
  const pool = VERBS.slice(0, isPremium() ? VERBS.length : 60);
  return Array.from({length: n}, () => {
    const v = pool[Math.floor(Math.random() * pool.length)];
    let ti = Math.floor(Math.random() * 5); if (ti === 1 && v.st) ti = 0;
    const pi = Math.floor(Math.random() * 5), pron = pi === 2 ? pick(["he", "she", "it"], 1)[0] : PRONS[pi];
    const right = form(v, ti, pi);
    const wrong = [...new Set([0, 1, 2, 3, 4].filter(x => x !== ti).map(x => form(v, x, pi)).concat([form(v, ti, pi === 2 ? 0 : 2)]))].filter(x => x !== right);
    return {q: `${pron} ___ (${v.b} · ${TENSES[ti][0]})`, o: [right].concat(pick(wrong, 3)), a: contractions(right), src: "verbs"};
  });
}

/* ---------------- phrases ---------------- */
VIEWS.phrases = () => ({title: t("phrases"), html: `<div class="list">${C.phraseCats.map(c => `
  <button class="item" data-go="phraseCat" data-arg="${c.id}"><span class="st">💬</span><span class="t"><b>${esc(c[S.ui] || c.en)}</b>
  <small>${num(C.phrases.filter(p => p.c === c.id).length)}</small></span></button>`).join("")}</div>`});
const phMean = p => S.ui === "it" ? p.it : S.ui === "en" ? (S.ml === "it" ? p.it : p.fa) : (S.ml === "both" ? `${p.fa} · ${p.it}` : S.ml === "it" ? p.it : p.fa);
VIEWS.phraseCat = id => {
  const c = C.phraseCats.find(x => x.id === id), list = C.phrases.filter(p => p.c === id);
  return {title: c[S.ui] || c.en, html: `<div class="card">${list.map(p => `<div class="ex">${sayBtn(p.en)}<div class="t"><b class="en">${esc(p.en)}</b>
    <div class="small muted">${esc(phMean(p))}</div></div></div>`).join("")}</div>
    <button class="block primary" data-go="mode" data-arg="ph:${id}">✍️ ${t("practice")}</button>`};
};
function phraseItems(cat) {
  const list = C.phrases.filter(p => p.c === cat);
  return shuffle(list).map(p => ({q: phMean(p), o: [p.en].concat(pick(list.filter(x => x !== p), 3).map(x => x.en)), a: [], src: "ph:" + cat}));
}

/* ---------------- listening ---------------- */
function listenPool() {
  const fromLessons = Object.keys(LESSONS).flatMap(id => LESSONS[id].ex.map(e => e.en));
  return C.phrases.map(p => p.en).concat(fromLessons);
}
VIEWS.listening = () => ({title: t("listening"), html: `
  <div class="card"><p>🎧 ${t("listenIntro")}</p><button class="block primary" id="go">${t("start")} (${num(5)})</button></div>`,
  after() { $("#go").onclick = () => {
    const items = pick(listenPool(), 5).map(s => ({q: "", listen: s, o: [s], a: [s.replace(/'/g, "")], src: "listen"}));
    S.quiz["listen"] = {key: "listen", mode: "type", items, i: 0, right: 0, wrong: [], order: items.map(x => x.o)};
    todayState().l = 1; save(); go("quiz", "listen", true);
  }; }});

/* ---------------- search ---------------- */
VIEWS.search = () => ({title: t("search"), html: `<input class="search" id="q" placeholder="${t("searchPh")}" autocomplete="off"><div id="res" style="margin-top:12px"></div>`,
  after() {
    const inp = $("#q"); inp.focus();
    inp.oninput = () => {
      const raw = inp.value.trim(), q = normFa(raw);
      if (q.length < 2) { $("#res").innerHTML = ""; return; }
      const has = s => normFa(s).includes(q);
      const W = C.words.map((w, i) => ({w, i})).filter(x => has(x.w.w) || has(x.w.fa) || has(x.w.it)).slice(0, 15);
      const Ph = C.phrases.filter(p => has(p.en) || has(p.fa) || has(p.it)).slice(0, 10);
      const Tp = C.syllabus.filter(x => has(x.en) || has(x.fa)).slice(0, 10);
      const Vb = VERBS.map((v, i) => ({v, i})).filter(x => [x.v.b, x.v.p, x.v.pp, x.v.s, x.v.g, x.v.fa].some(has)).slice(0, 10);
      const sec = (title, html) => html ? `<h3>${title}</h3><div class="list">${html}</div>` : "";
      const out = sec(t("vocab"), W.map(({w, i}) => `<div class="item">${sayBtn(w.w)}<span class="t"><b class="en">${esc(w.w)}</b> <span class="small muted en">${esc(w.p)}</span>
            <small>${wordLocked(i) ? "💎" : esc(w.fa) + " · " + esc(w.it)}</small>${wordLocked(i) ? "" : `<small class="en">${esc(w.ex)}</small>`}</span></div>`).join(""))
        + sec(t("verbs"), Vb.map(({v, i}) => `<button class="item" data-go="verb" data-arg="${i}"><span class="t"><b class="en">${esc(v.b)} – ${esc(v.p)} – ${esc(v.pp)}</b><small>${esc(v.fa)}</small></span></button>`).join(""))
        + sec(t("grammar"), Tp.map(tp => `<button class="item" data-tp="${tp.id}"><span class="st">${LESSONS[tp.id] ? "📘" : "⏳"}</span><span class="t"><b>${esc(topicTitle(tp))}</b><small class="en">${esc(tp.l)} · ${esc(tp.en)}</small></span></button>`).join(""))
        + sec(t("phrases"), Ph.map(p => `<div class="item">${sayBtn(p.en)}<span class="t"><b class="en">${esc(p.en)}</b><small>${esc(p.fa)} · ${esc(p.it)}</small></span></div>`).join(""));
      $("#res").innerHTML = out || `<p class="muted center">${t("noResults")}</p>`;
      document.querySelectorAll("#res [data-tp]").forEach(b => b.onclick = () => {
        const id = b.dataset.tp; if (topicLocked(id)) return go("premium"); if (!LESSONS[id]) return toast(t("soon")); go("lesson", id); });
    };
  }});

/* ---------------- settings ---------------- */
VIEWS.settings = () => {
  const seg = (name, cur, opts) => `<div class="chips">${opts.map(([v, l]) => `<button class="${v === cur ? "on" : ""}" data-set="${name}" data-v="${v}">${l}</button>`).join("")}</div>`;
  return {title: t("settings"), html: `
    <div class="card"><h3>${t("uiLang")}</h3>${seg("ui", S.ui, [["fa", "فارسی"], ["en", "English"], ["it", "Italiano"]])}
    <h3>${t("meaningLang")}</h3>${seg("ml", S.ml, [["fa", "فارسی"], ["it", "Italiano"], ["both", t("both")]])}
    <h3>${t("theme")}</h3>${seg("theme", S.theme, [["auto", t("auto")], ["light", t("light")], ["dark", t("dark")]])}
    <h3>${t("myLevelSet")}</h3>${seg("level", myLevel(), VLEVELS.map(l => [l, l]))}</div>
    <button class="block" id="redo">🎯 ${t("redoTest")}</button>
    <button class="block" id="reset" style="color:var(--bad)">${t("reset")}</button>`,
    after() {
      document.querySelectorAll("[data-set]").forEach(b => b.onclick = () => { S[b.dataset.set] = b.dataset.v; save(); applyTheme(); render(); });
      $("#redo").onclick = () => go("placementIntro");
      $("#reset").onclick = () => {
        const doIt = ok => { if (!ok) return; const ui = S.ui; S = fresh(); S.ui = ui; save(); stack = []; render(); };
        tg && tg.showConfirm ? tg.showConfirm(t("resetQ"), doIt) : doIt(confirm(t("resetQ")));
      };
    }};
};

/* ---------------- boot ---------------- */
if ("speechSynthesis" in window) speechSynthesis.getVoices();
applyTheme();
if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", applyTheme);
readLink();
render();
loadCloud();
