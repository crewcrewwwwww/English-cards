// English Cards — simple, stable version
const $ = id => document.getElementById(id);
const DB_KEY = "englishCards.v1";
const STARTER_DATA = {"words": [{"id": "book-001", "en": "process", "ru": "обрабатывать (данные)", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-002", "en": "design", "ru": "проектировать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-003", "en": "develop", "ru": "разрабатывать; развивать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-004", "en": "implement", "ru": "выполнять; осуществлять", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-005", "en": "support", "ru": "поддерживать; поддержка", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-006", "en": "software", "ru": "программное обеспечение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-007", "en": "hardware", "ru": "аппаратное обеспечение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-008", "en": "raw data", "ru": "необработанные данные; первичные данные", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-009", "en": "store", "ru": "хранить", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-010", "en": "digit", "ru": "цифра", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-011", "en": "dependency", "ru": "зависимость", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-012", "en": "vulnerable", "ru": "уязвимый; ранимый", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-013", "en": "be responsible for", "ru": "отвечать за что-либо", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-014", "en": "protect", "ru": "защищать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-015", "en": "retrieve", "ru": "извлекать (данные)", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-016", "en": "transmit", "ru": "передавать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-017", "en": "perform", "ru": "выполнять; исполнять", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-018", "en": "installation", "ru": "установка", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-019", "en": "application", "ru": "приложение; прикладная программа; применение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-020", "en": "network", "ru": "сеть", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-021", "en": "database", "ru": "база данных", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-022", "en": "peripheral", "ru": "периферийное устройство", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-023", "en": "impact", "ru": "оказывать влияние; влияние", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-024", "en": "reliable", "ru": "надёжный", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-025", "en": "thrive", "ru": "преуспевать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-026", "en": "challenging", "ru": "требующий напряжения; сложный", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-027", "en": "commodities", "ru": "товары", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-028", "en": "interaction", "ru": "взаимодействие", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-029", "en": "access", "ru": "доступ", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-030", "en": "social networking", "ru": "социальная сеть", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-031", "en": "benefit", "ru": "выгода; польза; преимущество; приносить пользу/выгоду", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-032", "en": "design", "ru": "проектирование; разработка; проектировать; разрабатывать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-033", "en": "develop", "ru": "разрабатывать; развивать(ся)", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-034", "en": "be in charge of", "ru": "отвечать за что-либо", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-035", "en": "requirements", "ru": "требования", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-036", "en": "maintain", "ru": "поддерживать; обслуживать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-037", "en": "software", "ru": "программное обеспечение", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-038", "en": "hardware", "ru": "аппаратное обеспечение", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-039", "en": "help desk", "ru": "служба технической поддержки", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-040", "en": "troubleshooting", "ru": "поиск и устранение неисправностей", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-041", "en": "support", "ru": "поддержка; поддерживать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-042", "en": "personal computer (PC)", "ru": "персональный компьютер (ПК)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-043", "en": "store", "ru": "хранить; сохранять", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-044", "en": "retrieve", "ru": "извлекать (хранимую) информацию", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-045", "en": "process", "ru": "обрабатывать (данные)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-046", "en": "desktop computer (desktop)", "ru": "настольный компьютер", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-047", "en": "calculation", "ru": "вычисление", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-048", "en": "sophisticated", "ru": "сложный", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-049", "en": "digital", "ru": "цифровой", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-050", "en": "distinguish", "ru": "различать; характеризовать; служить отличительным признаком", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-051", "en": "flexible", "ru": "гибкий", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-052", "en": "propose", "ru": "предлагать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-053", "en": "execute", "ru": "исполнять; выполнять (программу, команду)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-054", "en": "versatility", "ru": "многофункциональность; универсальность", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-055", "en": "upgrade", "ru": "обновлять; модернизировать (аппаратные средства, ПО)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-056", "en": "expand", "ru": "расширять; наращивать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-057", "en": "program", "ru": "программа; программировать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-058", "en": "features", "ru": "функции; характеристики", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-059", "en": "laptop computer (laptop)", "ru": "ноутбук", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-060", "en": "battery pack", "ru": "батарея; аккумулятор", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-061", "en": "portable", "ru": "портативный; переносной", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-062", "en": "access", "ru": "доступ; иметь доступ; получить доступ", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-063", "en": "all-in-one desktop computer (all-in-one)", "ru": "моноблочный ПК; моноблок", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-064", "en": "tilting screen", "ru": "экран с регулируемым углом наклона", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-065", "en": "setup", "ru": "устанавливать; настраивать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-066", "en": "tablet computer (tablet)", "ru": "планшетный компьютер; планшет", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-067", "en": "handheld computer", "ru": "портативный (переносной) компьютер", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-068", "en": "touch-sensitive screen", "ru": "сенсорный экран", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-069", "en": "touchpad", "ru": "сенсорная панель", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-070", "en": "customize", "ru": "настраивать; адаптировать под пользователя", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}], "folders": ["Без папки", "Unit 1 — Information Technology in the World", "Unit 2 — Information Technology Jobs", "Computer Systems"]};
let data = loadData();
let currentCards = [];
let cardPos = 0;
let quizMode = "choice";
let studyDirection = "en-ru";
let quizDirection = "en-ru";
let selectedFolder = "*";
let singleWordMode = false;
let quizWord = null;
let quizAnswered = false;
let photoData = null;

function copy(value) { return JSON.parse(JSON.stringify(value)); }
function loadData() {
  try {
    const saved = localStorage.getItem(DB_KEY);
    if (!saved) return copy(STARTER_DATA);
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.words) || !Array.isArray(parsed.folders)) return copy(STARTER_DATA);
    return parsed;
  } catch (error) { return copy(STARTER_DATA); }
}
function save() {
  localStorage.setItem(DB_KEY, JSON.stringify(data));
  renderAll();
}
function makeId() { return "w-" + Date.now() + "-" + Math.random().toString(16).slice(2); }
function toast(message) {
  const box = $("toast");
  if (!box) return;
  box.textContent = message;
  box.classList.add("show");
  setTimeout(() => box.classList.remove("show"), 2200);
}
function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[ch]);
}
function showView(viewId, resetStudy = true) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === viewId));
  document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === viewId));
  if (viewId === "studyView" && resetStudy) { singleWordMode = false; setupStudy(); }
  if (viewId === "quizView") newQuestion();
}
function fillFolderSelects() {
  ["wordFolder", "studyFolder"].forEach(id => {
    const select = $(id);
    if (!select) return;
    const previous = select.value;
    select.innerHTML = (id === "studyFolder" ? '<option value="*">Все папки</option>' : "") +
      data.folders.map(folder => `<option value="${safeText(folder)}">${safeText(folder)}</option>`).join("");
    if ([...select.options].some(option => option.value === previous)) select.value = previous;
  });
}
function renderStats() {
  const total = data.words.length;
  const known = data.words.filter(word => word.known).length;
  $("totalStat").textContent = total;
  $("knownStat").textContent = known;
  $("reviewStat").textContent = total - known;
}
function renderFolders() {
  $("folderList").innerHTML = data.folders.map(folder => {
    const count = data.words.filter(word => word.folder === folder).length;
    return `<button class="folder-row folder-button" data-folder-open="${safeText(folder)}"><div><b>▤ ${safeText(folder)}</b><small>${count} слов</small></div><span>Открыть →</span></button>`;
  }).join("");
  document.querySelectorAll("[data-folder-open]").forEach(button => button.addEventListener("click", () => {
    selectedFolder = button.dataset.folderOpen;
    renderWords();
    $("wordListTitle").textContent = selectedFolder;
    $("showAllWords").classList.remove("hidden");
    document.querySelector("#wordList").scrollIntoView({behavior:"smooth", block:"start"});
  }));
}
function renderWords() {
  const words = selectedFolder === "*" ? data.words : data.words.filter(word => word.folder === selectedFolder);
  $("wordList").innerHTML = words.length ? words.map(word =>
    `<div class="word-row"><button class="word-open" data-word-open="${safeText(word.id)}"><b>${safeText(word.en)}</b><small>${safeText(word.ru)} · ${safeText(word.trans || "транскрипция не добавлена")}</small></button><button data-delete="${safeText(word.id)}">Удалить</button></div>`
  ).join("") : '<p class="muted">В этой папке пока нет слов.</p>';
  document.querySelectorAll("[data-word-open]").forEach(button => button.addEventListener("click", () => {
    const word = data.words.find(item => item.id === button.dataset.wordOpen);
    if (!word) return;
    singleWordMode = true;
    currentCards = [word]; cardPos = 0;
    showView("studyView", false); showCard();
  }));
  document.querySelectorAll("[data-delete]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("Удалить это слово?")) return;
      data.words = data.words.filter(word => word.id !== button.dataset.delete);
      save(); renderAll(); toast("Слово удалено");
    });
  });
}
function renderProgress() {
  const total = data.words.length;
  const known = data.words.filter(word => word.known).length;
  const percent = total ? Math.round(known / total * 100) : 0;
  $("progressPercent").textContent = percent + "%";
  $("progressRing").style.background = `conic-gradient(var(--accent) ${percent * 3.6}deg, var(--line) 0)`;
  $("progressText").textContent = total ? `Выучено ${known} из ${total} слов.` : "Добавь первое слово — и начнём!";
  $("pTotal").textContent = total;
  $("pKnown").textContent = known;
  $("pReview").textContent = total - known;
  $("pFolders").textContent = data.folders.length;
}
function renderAll() {
  renderStats();
  renderFolders();
  renderWords();
  fillFolderSelects();
  renderProgress();
}
function setupStudy() {
  const folder = $("studyFolder").value || "*";
  currentCards = data.words.filter(word => folder === "*" || word.folder === folder);
  for (let i = currentCards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]]; }
  singleWordMode = false;
  cardPos = 0;
  showCard();
}
function showCard() {
  const word = currentCards[cardPos];
  $("studyCounter").textContent = currentCards.length + " слов";
  $("cardIndex").textContent = currentCards.length ? `${cardPos + 1} / ${currentCards.length}` : "0 / 0";
  $("studyEmpty").classList.toggle("hidden", !!word);
  $("flashcard").classList.toggle("hidden", !word);
  $("reviewActions").classList.add("hidden");
  $("speechFeedback").textContent = "";
  if (!word) return;
  const forward = studyDirection === "en-ru";
  $("cardDirectionLabel").textContent = forward ? "ENGLISH WORD" : "РУССКИЙ ПЕРЕВОД";
  $("cardWord").textContent = forward ? word.en : word.ru;
  $("cardTranscription").textContent = word.trans ? (forward ? word.trans : `Транскрипция английского: ${word.trans}`) : "";
  $("cardTranslation").textContent = forward ? word.ru : word.en;
  $("cardExample").textContent = word.example || "";
  $("cardAnswer").classList.add("hidden");
  $("revealBtn").textContent = forward ? "Показать перевод" : "Показать английское слово";
  $("revealBtn").classList.remove("hidden");
  $("cardPhoto").classList.toggle("hidden", !word.photo);
  $("cardPhoto").innerHTML = word.photo ? `<img src="${word.photo}" alt="Иллюстрация">` : "";
}
function nextCard(known) {
  const word = currentCards[cardPos];
  if (!word) return;
  const original = data.words.find(item => item.id === word.id);
  if (original) {
    original.known = known;
    original.seen = (original.seen || 0) + 1;
    if (!known) original.missed = (original.missed || 0) + 1;
  }
  save();
  if (singleWordMode) { singleWordMode = false; setupStudy(); return; }
  cardPos = currentCards.length ? (cardPos + 1) % currentCards.length : 0;
  showCard();
}
function speakWord(text, language = "en-US") {
  if (!("speechSynthesis" in window)) { toast("Озвучивание не поддерживается"); return; }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = language;
  utterance.rate = 0.85;
  speechSynthesis.speak(utterance);
}
function newQuestion() {
  if (!data.words.length) {
    $("quizPrompt").textContent = "Добавь слова, чтобы начать тест";
    $("choiceOptions").innerHTML = "";
    $("writeArea").classList.add("hidden");
    $("quizProgress").textContent = "";
    return;
  }
  quizWord = data.words[Math.floor(Math.random() * data.words.length)];
  quizAnswered = false;
  $("quizProgress").textContent = "Тренировка";
  $("quizFeedback").textContent = "";
  $("quizFeedback").className = "feedback";
  $("nextQuestion").classList.add("hidden");
  const forward = quizDirection === "en-ru";
  $("quizPrompt").textContent = quizMode === "choice"
    ? (forward ? quizWord.en : quizWord.ru)
    : (forward ? `Как будет «${quizWord.en}» по-русски?` : `Как будет «${quizWord.ru}» по-английски?`);
  $("typedAnswer").placeholder = forward ? "Введи перевод на русском" : "Введи английское слово";
  $("choiceOptions").classList.toggle("hidden", quizMode !== "choice");
  $("writeArea").classList.toggle("hidden", quizMode !== "write");
  $("typedAnswer").value = "";
  if (quizMode === "choice") {
    const wrong = data.words.filter(word => word.id !== quizWord.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [quizWord, ...wrong].sort(() => Math.random() - 0.5);
    $("choiceOptions").innerHTML = options.map(word =>
      `<button class="option" data-answer="${safeText(word.id)}">${safeText(forward ? word.ru : word.en)}</button>`
    ).join("");
    document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => answerChoice(button)));
  }
}
function finishQuestion(correct, message) {
  $("quizFeedback").textContent = message;
  $("quizFeedback").className = "feedback " + (correct ? "good" : "bad");
  $("nextQuestion").classList.remove("hidden");
  quizAnswered = true;
  const original = data.words.find(word => word.id === quizWord.id);
  if (original) {
    original.seen = (original.seen || 0) + 1;
    if (!correct) { original.known = false; original.missed = (original.missed || 0) + 1; }
    save();
  }
}
function answerChoice(button) {
  if (quizAnswered) return;
  const correct = button.dataset.answer === quizWord.id;
  button.classList.add(correct ? "correct" : "wrong");
  if (!correct) {
    const right = document.querySelector(`[data-answer="${CSS.escape(quizWord.id)}"]`);
    if (right) right.classList.add("correct");
  }
  const rightAnswer = quizDirection === "en-ru" ? quizWord.ru : quizWord.en;
  finishQuestion(correct, correct ? "Верно! Отличная работа." : "Правильный ответ: " + rightAnswer);
}
function exportData() {
  const file = new Blob([JSON.stringify(data, null, 2)], {type:"application/json"});
  const link = document.createElement("a");
  const url = URL.createObjectURL(file);
  link.href = url;
  link.download = "english-cards-backup.json";
  link.click();
  URL.revokeObjectURL(url);
  toast("Резервная копия скачана");
}
function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (!Array.isArray(imported.words) || !Array.isArray(imported.folders)) throw new Error("bad backup");
      if (confirm("Заменить текущие слова данными из резервной копии?")) {
        data = imported;
        save();
        toast("Слова восстановлены");
      }
    } catch { toast("Не удалось прочитать файл"); }
  };
  reader.readAsText(file);
}
function init() {
  document.querySelectorAll("[data-view]").forEach(button => button.addEventListener("click", () => showView(button.dataset.view)));
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showView(button.dataset.go)));

  $("wordForm").addEventListener("submit", event => {
    event.preventDefault();
    const en = $("english").value.trim();
    const ru = $("translation").value.trim();
    if (!en || !ru) return;
    data.words.push({
      id: makeId(), en, ru,
      trans: $("transcription").value.trim(),
      example: $("example").value.trim(),
      folder: $("wordFolder").value || "Без папки",
      photo: photoData, known: false, seen: 0, missed: 0
    });
    save();
    event.target.reset();
    photoData = null;
    $("photoPreview").classList.add("hidden");
    toast("Слово добавлено");
    showView("studyView");
  });

  $("photo").addEventListener("change", event => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      photoData = reader.result;
      $("photoPreview").innerHTML = `<img src="${photoData}" alt="Фото слова">`;
      $("photoPreview").classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });

  $("scanBtn").addEventListener("click", async () => {
    const file = $("photo").files[0];
    if (!file) { toast("Сначала выбери фото"); return; }
    $("scanStatus").textContent = "Распознаю текст…";
    try {
      if (!window.Tesseract) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.appendChild(script);
        });
      }
      const result = await Tesseract.recognize(file, "eng");
      const firstLine = result.data.text.split(/\r?\n/).map(line => line.trim()).find(Boolean) || "";
      const english = firstLine.replace(/[^a-zA-Z' -]/g, "").trim();
      if (english) $("english").value = english;
      $("scanStatus").textContent = english ? "Текст распознан. Проверь результат." : "Не удалось найти английское слово.";
    } catch (error) {
      $("scanStatus").textContent = "Не получилось распознать фото. Можно ввести слово вручную.";
    }
  });

  document.querySelectorAll("[data-study-direction]").forEach(button => button.addEventListener("click", () => {
    studyDirection = button.dataset.studyDirection;
    document.querySelectorAll("[data-study-direction]").forEach(item => item.classList.toggle("active", item === button));
    showCard();
  }));
  document.querySelectorAll("[data-quiz-direction]").forEach(button => button.addEventListener("click", () => {
    quizDirection = button.dataset.quizDirection;
    document.querySelectorAll("[data-quiz-direction]").forEach(item => item.classList.toggle("active", item === button));
    newQuestion();
  }));

  $("studyFolder").addEventListener("change", setupStudy);
  $("shuffleBtn").addEventListener("click", () => {
    for (let i = currentCards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [currentCards[i], currentCards[j]] = [currentCards[j], currentCards[i]]; }
    cardPos = 0;
    showCard();
  });
  $("revealBtn").addEventListener("click", () => {
    if (!currentCards[cardPos]) return;
    $("cardAnswer").classList.remove("hidden");
    $("revealBtn").classList.add("hidden");
    $("reviewActions").classList.remove("hidden");
  });
  $("knownBtn").addEventListener("click", () => nextCard(true));
  $("againBtn").addEventListener("click", () => nextCard(false));
  $("speakBtn").addEventListener("click", () => {
    const word = currentCards[cardPos];
    if (word) speakWord(studyDirection === "en-ru" ? word.en : word.ru, studyDirection === "en-ru" ? "en-US" : "ru-RU");
  });
  $("listenBtn").addEventListener("click", () => {
    const word = currentCards[cardPos];
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!word) return;
    if (!Recognition) { $("speechFeedback").textContent = "Распознавание речи не поддерживается этим браузером."; return; }
    const recognition = new Recognition();
    recognition.lang = "en-US";
    $("speechFeedback").textContent = "Слушаю… произнеси слово по-английски.";
    recognition.onresult = event => {
      const said = event.results[0][0].transcript.trim();
      $("speechFeedback").textContent = said.toLowerCase() === word.en.toLowerCase() ? "Отлично! Слово распознано." : "Я услышал(а): " + said;
    };
    recognition.onerror = () => $("speechFeedback").textContent = "Не удалось распознать речь. Проверь микрофон и интернет.";
    recognition.start();
  });

  document.querySelectorAll(".mode").forEach(button => button.addEventListener("click", () => {
    quizMode = button.dataset.mode;
    document.querySelectorAll(".mode").forEach(item => item.classList.toggle("active", item === button));
    $("quizModeLabel").textContent = quizMode === "choice" ? "ВЫБЕРИ ПРАВИЛЬНЫЙ ОТВЕТ" : "НАПИШИ АНГЛИЙСКОЕ СЛОВО";
    newQuestion();
  }));
  $("checkWrite").addEventListener("click", () => {
    if (quizAnswered || !quizWord) return;
    const expected = quizDirection === "en-ru" ? quizWord.ru : quizWord.en;
    const entered = $("typedAnswer").value.trim().toLowerCase();
    const correct = entered === expected.toLowerCase();
    finishQuestion(correct, correct ? "Правильно!" : "Правильный ответ: " + expected);
  });
  $("typedAnswer").addEventListener("keydown", event => { if (event.key === "Enter") $("checkWrite").click(); });
  $("nextQuestion").addEventListener("click", newQuestion);

  $("folderForm").addEventListener("submit", event => {
    event.preventDefault();
    const folder = $("newFolder").value.trim();
    if (!folder) return;
    if (data.folders.includes(folder)) { toast("Такая папка уже есть"); return; }
    data.folders.push(folder);
    $("newFolder").value = "";
    save();
    toast("Папка создана");
  });
  $("showAllWords").addEventListener("click", () => { selectedFolder = "*"; $("wordListTitle").textContent = "Все слова"; $("showAllWords").classList.add("hidden"); renderWords(); });
  $("exportBtn").addEventListener("click", exportData);
  $("backupBtn").addEventListener("click", exportData);
  $("importBtn").addEventListener("click", () => $("importFile").click());
  $("importFile").addEventListener("change", event => {
    if (event.target.files[0]) importData(event.target.files[0]);
    event.target.value = "";
  });

  renderAll();
  setupStudy();
  newQuestion();
}
document.addEventListener("DOMContentLoaded", init);
