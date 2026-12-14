// English Cards — simple, stable version
const $ = id => document.getElementById(id);
const DB_KEY = "englishCards.v1";
const STARTER_DATA = {"words": [{"id": "book-001", "en": "process", "ru": "обрабатывать (данные)", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-002", "en": "design", "ru": "проектировать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-003", "en": "develop", "ru": "разрабатывать; развивать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-004", "en": "implement", "ru": "выполнять; осуществлять", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-005", "en": "support", "ru": "поддерживать; поддержка", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-006", "en": "software", "ru": "программное обеспечение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-007", "en": "hardware", "ru": "аппаратное обеспечение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-008", "en": "raw data", "ru": "необработанные данные; первичные данные", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-009", "en": "store", "ru": "хранить", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-010", "en": "digit", "ru": "цифра", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-011", "en": "dependency", "ru": "зависимость", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-012", "en": "vulnerable", "ru": "уязвимый; ранимый", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-013", "en": "be responsible for", "ru": "отвечать за что-либо", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-014", "en": "protect", "ru": "защищать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-015", "en": "retrieve", "ru": "извлекать (данные)", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-016", "en": "transmit", "ru": "передавать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-017", "en": "perform", "ru": "выполнять; исполнять", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-018", "en": "installation", "ru": "установка", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-019", "en": "application", "ru": "приложение; прикладная программа; применение", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-020", "en": "network", "ru": "сеть", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-021", "en": "database", "ru": "база данных", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-022", "en": "peripheral", "ru": "периферийное устройство", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-023", "en": "impact", "ru": "оказывать влияние; влияние", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-024", "en": "reliable", "ru": "надёжный", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-025", "en": "thrive", "ru": "преуспевать", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-026", "en": "challenging", "ru": "требующий напряжения; сложный", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-027", "en": "commodities", "ru": "товары", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-028", "en": "interaction", "ru": "взаимодействие", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-029", "en": "access", "ru": "доступ", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-030", "en": "social networking", "ru": "социальная сеть", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-031", "en": "benefit", "ru": "выгода; польза; преимущество; приносить пользу/выгоду", "trans": "", "example": "", "folder": "Unit 1 — Information Technology in the World", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-032", "en": "design", "ru": "проектирование; разработка; проектировать; разрабатывать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-033", "en": "develop", "ru": "разрабатывать; развивать(ся)", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-034", "en": "be in charge of", "ru": "отвечать за что-либо", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-035", "en": "requirements", "ru": "требования", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-036", "en": "maintain", "ru": "поддерживать; обслуживать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-037", "en": "software", "ru": "программное обеспечение", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-038", "en": "hardware", "ru": "аппаратное обеспечение", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-039", "en": "help desk", "ru": "служба технической поддержки", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-040", "en": "troubleshooting", "ru": "поиск и устранение неисправностей", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-041", "en": "support", "ru": "поддержка; поддерживать", "trans": "", "example": "", "folder": "Unit 2 — Information Technology Jobs", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-042", "en": "personal computer (PC)", "ru": "персональный компьютер (ПК)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-043", "en": "store", "ru": "хранить; сохранять", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-044", "en": "retrieve", "ru": "извлекать (хранимую) информацию", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-045", "en": "process", "ru": "обрабатывать (данные)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-046", "en": "desktop computer (desktop)", "ru": "настольный компьютер", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-047", "en": "calculation", "ru": "вычисление", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-048", "en": "sophisticated", "ru": "сложный", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-049", "en": "digital", "ru": "цифровой", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-050", "en": "distinguish", "ru": "различать; характеризовать; служить отличительным признаком", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-051", "en": "flexible", "ru": "гибкий", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-052", "en": "propose", "ru": "предлагать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-053", "en": "execute", "ru": "исполнять; выполнять (программу, команду)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-054", "en": "versatility", "ru": "многофункциональность; универсальность", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-055", "en": "upgrade", "ru": "обновлять; модернизировать (аппаратные средства, ПО)", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-056", "en": "expand", "ru": "расширять; наращивать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-057", "en": "program", "ru": "программа; программировать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-058", "en": "features", "ru": "функции; характеристики", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-059", "en": "laptop computer (laptop)", "ru": "ноутбук", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-060", "en": "battery pack", "ru": "батарея; аккумулятор", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-061", "en": "portable", "ru": "портативный; переносной", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-062", "en": "access", "ru": "доступ; иметь доступ; получить доступ", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-063", "en": "all-in-one desktop computer (all-in-one)", "ru": "моноблочный ПК; моноблок", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-064", "en": "tilting screen", "ru": "экран с регулируемым углом наклона", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-065", "en": "setup", "ru": "устанавливать; настраивать", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-066", "en": "tablet computer (tablet)", "ru": "планшетный компьютер; планшет", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-067", "en": "handheld computer", "ru": "портативный (переносной) компьютер", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-068", "en": "touch-sensitive screen", "ru": "сенсорный экран", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-069", "en": "touchpad", "ru": "сенсорная панель", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}, {"id": "book-070", "en": "customize", "ru": "настраивать; адаптировать под пользователя", "trans": "", "example": "", "folder": "Computer Systems", "photo": null, "known": false, "seen": 0, "missed": 0}], "folders": ["Без папки", "Unit 1 — Information Technology in the World", "Unit 2 — Information Technology Jobs", "Computer Systems"]};
const EXTRA_WORDS = [
 ["common-001","improve","улучшать"],["common-002","achieve","достигать"],["common-003","require","требовать"],["common-004","allow","позволять"],["common-005","avoid","избегать"],["common-006","provide","предоставлять; обеспечивать"],["common-007","consider","рассматривать; считать"],["common-008","although","хотя"],["common-009","however","однако"],["common-010","therefore","следовательно; поэтому"],["common-011","available","доступный; имеющийся"],["common-012","necessary","необходимый"],["common-013","instead","вместо этого"],["common-014","environment","окружающая среда; среда"],["common-015","knowledge","знание"],["common-016","opportunity","возможность"],["common-017","purpose","цель; назначение"],["common-018","depend on","зависеть от"],["common-019","increase","увеличивать(ся); увеличение"],["common-020","reduce","уменьшать; сокращать"]
];
function addStarterVocabulary(target) {
  const folder = "General English";
  if (!target.folders.includes(folder)) target.folders.push(folder);
  for (const [id,en,ru] of EXTRA_WORDS) {
    if (!target.words.some(word => word.id === id)) target.words.push({id,en,ru,trans:"",example:"",folder,photo:null,known:false,seen:0,missed:0});
  }
  return target;
}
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
let grammarTopic = "modals";
let grammarQuestion = null;
let quizTopicMode = "*";
let photoData = null;


const GRAMMAR = [
 {id:"modals",title:"Модальные глаголы",sub:"can, could, may, might, must, should и другие",body:`<p>Модальные глаголы показывают отношение говорящего к действию: возможность, способность, разрешение, обязанность, совет, запрет или предположение.</p><h3>Главное правило формы</h3><ul><li>После большинства модальных глаголов ставится глагол без <b>to</b>: <i>She can swim.</i> — Она умеет плавать.</li><li>В 3-м лице единственного числа нет окончания <b>-s</b>: <i>He must go.</i></li><li>Вопрос: модальный глагол ставится перед подлежащим: <i>Must I go?</i></li><li>Отрицание: добавляем <b>not</b>: <i>cannot / can't, must not / mustn't, should not / shouldn't</i>.</li><li>Обычные <b>do/does/did</b> с can, must, should не используются.</li></ul><h3>Основные модальные глаголы</h3><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Глагол</th><th>Основные значения</th><th>Пример</th></tr><tr><td>can</td><td>умение, возможность, разрешение</td><td>I can drive. — Я умею водить.</td></tr><tr><td>could</td><td>умение в прошлом; вежливая просьба; менее уверенная возможность</td><td>Could you help? — Не могли бы вы помочь?</td></tr><tr><td>may</td><td>разрешение; вероятность</td><td>May I come in? — Можно войти?</td></tr><tr><td>might</td><td>возможность, обычно менее уверенная</td><td>It might rain. — Возможно, будет дождь.</td></tr><tr><td>must</td><td>сильная необходимость; запрет в mustn't; логический вывод</td><td>You must study. — Ты должен заниматься.</td></tr><tr><td>should</td><td>совет, рекомендация, ожидание</td><td>You should rest. — Тебе следует отдохнуть.</td></tr><tr><td>ought to</td><td>совет, моральный долг</td><td>You ought to apologise. — Тебе следует извиниться.</td></tr><tr><td>shall</td><td>предложение/вопрос о действии (особенно I/we)</td><td>Shall we start? — Начнём?</td></tr><tr><td>will</td><td>будущее; готовность, обещание</td><td>I will call you. — Я тебе позвоню.</td></tr><tr><td>would</td><td>вежливая просьба; привычка в прошлом; условность</td><td>Would you open it? — Не могли бы вы открыть?</td></tr><tr><td>need</td><td>необходимость; needn't — нет необходимости</td><td>You needn't wait. — Тебе не нужно ждать.</td></tr><tr><td>dare</td><td>осмеливаться</td><td>How dare you? — Как ты смеешь?</td></tr></table></div>
 <h3>MUST, HAVE TO и BE TO</h3><p><b>Must</b> — сильная необходимость, которую говорящий считает важной; также приказ и логический вывод.</p><p><i>I must write to Ann.</i> — Я должен написать Анне (сам считаю это необходимым).<br><i>You must leave at once.</i> — Вы должны немедленно уйти (приказ).<br><i>She must be tired.</i> — Должно быть, она устала (вывод).</p><p><b>Mustn't</b> означает «нельзя, запрещено», а не «не нужно».</p><p><i>You mustn't smoke here.</i> — Здесь нельзя курить.</p><p><b>Have to</b> — необходимость из-за обстоятельств, правил или внешних причин. Это обычная конструкция, которая изменяется по временам.</p><p><i>I have to get up at six.</i> — Мне приходится вставать в шесть.<br><i>She has to work.</i> — Ей приходится работать.<br><i>We had to call a doctor.</i> — Нам пришлось вызвать врача.<br><i>I will have to work late.</i> — Мне придётся работать допоздна.</p><p>В вопросах и отрицаниях с <b>have to</b> используются do/does/did/will:</p><p><i>Do you have to go?</i> — Тебе нужно идти?<br><i>Did you have to wait?</i> — Тебе пришлось ждать?<br><i>I don't have to work.</i> — Мне не нужно работать.</p><p><b>Be to</b> — договорённость, план, расписание или строгий приказ.</p><p><i>We are to meet at nine.</i> — Мы должны встретиться в девять (так договорились).<br><i>The train is to leave at six.</i> — Поезд должен отправиться в шесть (по расписанию).<br><i>You are to stay here.</i> — Ты должен оставаться здесь (приказ).</p>
 <h3>Настоящее, прошедшее и будущее</h3><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Время</th><th>Форма необходимости</th><th>Пример</th></tr><tr><td>Present</td><td>must / have to / has to / am-is-are to</td><td>I must go. — Я должен идти.</td></tr><tr><td>Past</td><td>had to / was-were to</td><td>I had to go. — Мне пришлось уйти.</td></tr><tr><td>Future</td><td>will have to / am-is-are to (план)</td><td>I will have to go. — Мне придётся уйти.</td></tr></table></div><p><b>Важно:</b> must обычно не имеет собственной формы прошедшего и будущего времени. Для необходимости в прошлом употребляем <b>had to</b>, в будущем — <b>will have to</b>.</p>
 <h3>Когда необходимости нет</h3><p><b>Needn't + глагол</b> — не нужно делать действие.</p><p><i>You needn't hurry.</i> — Тебе не нужно торопиться.</p><p><b>Don't/doesn't have to</b> — тоже «не обязан / нет необходимости».</p><p><i>She doesn't have to come.</i> — Ей необязательно приходить.</p><p><b>Needn't have + V3</b> — действие уже совершили, но оно оказалось ненужным.</p><p><i>You needn't have hurried.</i> — Не стоило тебе торопиться (ты поторопился зря).</p><p><b>Didn't have to + V1</b> — необходимости не было; само по себе не говорит, сделал человек это или нет.</p><p><i>I didn't have to hurry.</i> — Мне не пришлось торопиться.</p>
 <h3>Формы способности и разрешения в разных временах</h3><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Значение</th><th>Форма</th><th>Пример</th></tr><tr><td>Способность сейчас</td><td>can</td><td>I can swim. — Я умею плавать.</td></tr><tr><td>Способность в прошлом</td><td>could / was able to</td><td>I could swim at five. — Я умел плавать в пять лет.</td></tr><tr><td>Успешное единичное действие в прошлом</td><td>was/were able to</td><td>We were able to escape. — Нам удалось выбраться.</td></tr><tr><td>Способность в будущем</td><td>will be able to</td><td>She will be able to drive. — Она сможет водить.</td></tr><tr><td>Разрешение сейчас</td><td>can / may / be allowed to</td><td>You may leave. — Вы можете идти.</td></tr><tr><td>Разрешение в прошлом</td><td>was/were allowed to</td><td>We were allowed to enter. — Нам разрешили войти.</td></tr><tr><td>Разрешение в будущем</td><td>will be allowed to</td><td>They will be allowed to come. — Им разрешат прийти.</td></tr></table></div><h3>Другие важные конструкции</h3><ul><li><b>have got to</b> — нужно, приходится (разговорный вариант have to): <i>I've got to go.</i> — Мне пора идти.</li><li><b>be able to</b> — быть в состоянии, мочь; заменяет can там, где нужна другая временная форма.</li><li><b>be allowed to</b> — иметь разрешение: <i>Are we allowed to use phones?</i> — Нам разрешено пользоваться телефонами?</li><li><b>be supposed to</b> — предполагаться по правилу/договорённости, ожидаться: <i>You are supposed to be here at nine.</i> — Ты должен быть здесь в девять.</li><li><b>had better + V1</b> — лучше бы, настоятельный совет: <i>You had better call her.</i> — Тебе лучше ей позвонить.</li><li><b>would rather + V1</b> — предпочёл бы: <i>I'd rather stay home.</i> — Я бы предпочёл остаться дома.</li><li><b>used to + V1</b> — раньше регулярно делал/было, но теперь нет: <i>I used to play tennis.</i> — Раньше я играл в теннис.</li></ul><h3>Модальные конструкции о прошлом</h3><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Форма</th><th>Значение</th><th>Пример и перевод</th></tr><tr><td>must have + V3</td><td>уверенный вывод о прошлом</td><td>He must have forgotten. — Должно быть, он забыл.</td></tr><tr><td>may/might have + V3</td><td>возможно, произошло</td><td>She may have left. — Возможно, она ушла.</td></tr><tr><td>can't/couldn't have + V3</td><td>не могло произойти</td><td>He can't have said that. — Не может быть, что он это сказал.</td></tr><tr><td>should have + V3</td><td>следовало сделать, но не сделал</td><td>You should have called. — Тебе следовало позвонить.</td></tr><tr><td>shouldn't have + V3</td><td>не следовало делать</td><td>You shouldn't have bought it. — Не стоило тебе это покупать.</td></tr><tr><td>could have + V3</td><td>мог бы сделать; была возможность</td><td>I could have helped. — Я мог бы помочь.</td></tr></table></div>
 <h3>Коротко: не путай</h3><ul><li><b>mustn't</b> = запрещено.</li><li><b>needn't / don't have to</b> = нет необходимости.</li><li><b>must</b> = говорящий считает необходимым; <b>have to</b> = вынуждают обстоятельства/правила.</li><li><b>had to</b> = пришлось в прошлом; <b>will have to</b> = придётся в будущем.</li><li><b>be to</b> = план, договорённость, расписание или приказ.</li></ul>`},
 {id:"tenses",title:"Времена английского языка",sub:"Present, Past, Future — Simple, Continuous, Perfect",body:`<p>В английском обычно изучают 12 основных временных форм. Они показывают не только когда происходит действие, но и как мы на него смотрим: как на факт, процесс или результат.</p><h3>Три группы</h3><ul><li><b>Simple</b> — факт, привычка или последовательность событий.</li><li><b>Continuous</b> — действие в процессе в определённый момент.</li><li><b>Perfect</b> — действие завершено к определённому моменту, важен результат или связь.</li><li><b>Perfect Continuous</b> — подчёркивается длительность действия до определённого момента.</li></ul><h3>Основные формы</h3><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Время</th><th>Формула</th><th>Пример</th></tr><tr><td>Present Simple</td><td>V1 / V-s</td><td>She works. — Она работает.</td></tr><tr><td>Present Continuous</td><td>am/is/are + V-ing</td><td>She is working. — Она сейчас работает.</td></tr><tr><td>Present Perfect</td><td>have/has + V3</td><td>She has worked. — Она уже поработала.</td></tr><tr><td>Present Perfect Continuous</td><td>have/has been + V-ing</td><td>She has been working for 2 hours. — Она работает уже 2 часа.</td></tr><tr><td>Past Simple</td><td>V2</td><td>She worked yesterday. — Она работала вчера.</td></tr><tr><td>Past Continuous</td><td>was/were + V-ing</td><td>She was working. — Она работала (в тот момент).</td></tr><tr><td>Past Perfect</td><td>had + V3</td><td>She had worked before I came. — Она поработала до моего прихода.</td></tr><tr><td>Past Perfect Continuous</td><td>had been + V-ing</td><td>She had been working for hours. — Она работала уже несколько часов.</td></tr><tr><td>Future Simple</td><td>will + V1</td><td>She will work. — Она будет работать.</td></tr><tr><td>Future Continuous</td><td>will be + V-ing</td><td>She will be working. — Она будет работать (в тот момент).</td></tr><tr><td>Future Perfect</td><td>will have + V3</td><td>She will have finished by six. — К шести она закончит.</td></tr><tr><td>Future Perfect Continuous</td><td>will have been + V-ing</td><td>By June, she will have been working here for a year. — К июню будет год, как она здесь работает.</td></tr></table></div><p>Вопросы и отрицания в Simple строятся с do/does/did (кроме be и модальных глаголов). В Continuous, Perfect и Future вспомогательный глагол ставится перед подлежащим в вопросе, а not — после него в отрицании.</p>`},
 {id:"passive",title:"Passive Voice — пассивный залог",sub:"Когда важнее действие, а не исполнитель",body:`<p>Пассивный залог используем, когда важнее само действие или его результат, а не тот, кто его выполняет.</p><p><b>Формула:</b> нужная форма глагола <b>to be + V3</b> (третья форма смыслового глагола).</p><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Время</th><th>Формула</th><th>Пример</th></tr><tr><td>Present Simple</td><td>am/is/are + V3</td><td>The room is cleaned. — Комнату убирают.</td></tr><tr><td>Past Simple</td><td>was/were + V3</td><td>The room was cleaned. — Комнату убрали.</td></tr><tr><td>Future Simple</td><td>will be + V3</td><td>The room will be cleaned. — Комнату уберут.</td></tr><tr><td>Present Perfect</td><td>have/has been + V3</td><td>The work has been done. — Работа выполнена.</td></tr><tr><td>Past Perfect</td><td>had been + V3</td><td>The work had been done. — Работа была выполнена.</td></tr><tr><td>Modal verbs</td><td>modal + be + V3</td><td>It must be done. — Это должно быть сделано.</td></tr></table></div><p>Исполнителя можно добавить с помощью <b>by</b>: <i>The book was written by Orwell.</i> — Книга была написана Оруэллом.</p>`},
 {id:"conditionals",title:"Conditionals — условные предложения",sub:"Zero, First, Second, Third и Mixed",body:`<p>Условное предложение состоит из условия (if-clause) и результата (main clause).</p><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Тип</th><th>Формула</th><th>Пример</th></tr><tr><td>Zero</td><td>If + Present, Present</td><td>If you heat ice, it melts. — Если нагреть лёд, он тает.</td></tr><tr><td>First</td><td>If + Present, will + V1</td><td>If it rains, I will stay home. — Если пойдёт дождь, я останусь дома.</td></tr><tr><td>Second</td><td>If + Past, would + V1</td><td>If I had time, I would travel. — Если бы у меня было время, я бы путешествовал.</td></tr><tr><td>Third</td><td>If + Past Perfect, would have + V3</td><td>If I had known, I would have come. — Если бы я знал, я бы пришёл.</td></tr></table></div><p>После <b>if</b> обычно не ставим will в First Conditional. В Second Conditional часто используется <b>were</b> для всех лиц: <i>If I were you...</i> — На твоём месте...</p>`},
 {id:"reported",title:"Reported Speech — косвенная речь",sub:"Передача чужих слов",body:`<p>Косвенная речь передаёт смысл чужих слов без точной цитаты. Часто после глагола в прошедшем времени времена сдвигаются на шаг назад.</p><div class="grammar-table-wrap"><table class="grammar-table"><tr><th>Прямая речь</th><th>Косвенная речь</th></tr><tr><td>Present Simple</td><td>Past Simple</td></tr><tr><td>Present Continuous</td><td>Past Continuous</td></tr><tr><td>Past Simple</td><td>Past Perfect</td></tr><tr><td>will</td><td>would</td></tr><tr><td>can</td><td>could</td></tr><tr><td>may</td><td>might</td></tr></table></div><p><i>“I am tired,” she said.</i> → <i>She said (that) she was tired.</i> — Она сказала, что устала.</p><p>Вопросы передаются с <b>asked</b>; порядок слов становится прямым: <i>He asked where I lived.</i> — Он спросил, где я живу.</p><p>При общеизвестных фактах или если информация всё ещё верна, сдвиг времени может не требоваться.</p>`},
 {id:"gerund",title:"Gerund and Infinitive",sub:"Глагол с -ing или с to",body:`<p><b>Gerund</b> — форма V-ing, которая используется как существительное. <b>Infinitive</b> — начальная форма глагола, часто с to.</p><p>После предлогов обычно ставим V-ing: <i>Thank you for helping.</i> — Спасибо, что помог.</p><p>После enjoy, avoid, finish, mind обычно V-ing: <i>I enjoy reading.</i> — Мне нравится читать.</p><p>После want, decide, hope, plan, promise обычно to + V1: <i>She decided to leave.</i> — Она решила уйти.</p><p>Некоторые глаголы меняют значение: <i>stop doing</i> — прекратить делать; <i>stop to do</i> — остановиться, чтобы сделать.</p>`},
 {id:"articles",title:"Articles — артикли",sub:"A / an, the и нулевой артикль",body:`<p><b>A/an</b> — один предмет, упоминается впервые, не конкретный: <i>I saw a dog.</i> — Я увидел собаку.</p><p><b>An</b> ставится перед гласным звуком: <i>an apple</i>, но <i>a university</i> (звук /j/).</p><p><b>The</b> — конкретный или уже известный предмет: <i>The dog was black.</i> — Эта собака была чёрной.</p><p><b>Нулевой артикль</b> часто используется с множественным числом и неисчисляемыми существительными в общем значении: <i>Books are useful.</i> — Книги полезны. <i>Water is important.</i> — Вода важна.</p>`},
 {id:"prepositions",title:"Prepositions — предлоги",sub:"Место, время и устойчивые сочетания",body:`<p><b>Время:</b> at — точное время (<i>at 5</i>), on — дни и даты (<i>on Monday</i>), in — месяцы, годы, сезоны и длительные периоды (<i>in July, in 2026</i>).</p><p><b>Место:</b> at — точка/место как пункт; in — внутри или в городе/стране; on — на поверхности.</p><p><i>at the station</i> — на станции; <i>in the room</i> — в комнате; <i>on the table</i> — на столе.</p><p>Многие предлоги нужно учить в сочетаниях: <i>interested in</i> — интересоваться; <i>good at</i> — хорошо уметь; <i>depend on</i> — зависеть от.</p>`},
 {id:"comparison",title:"Degrees of Comparison",sub:"Сравнительная и превосходная степени",body:`<p>Короткие прилагательные обычно образуют степени с <b>-er / -est</b>: <i>small — smaller — the smallest</i> (маленький — меньше — самый маленький).</p><p>Длинные прилагательные — с <b>more / the most</b>: <i>interesting — more interesting — the most interesting</i>.</p><p>Исключения: <i>good — better — the best</i>; <i>bad — worse — the worst</i>; <i>far — farther/further — the farthest/furthest</i>.</p><p>Сравнение часто строится с <b>than</b>: <i>This book is better than that one.</i> — Эта книга лучше той.</p>`},
 {id:"pronouns",title:"Pronouns — местоимения",sub:"Личные, притяжательные, возвратные и указательные",body:`<p><b>Личные:</b> I, you, he, she, it, we, they — я, ты/вы, он, она, оно, мы, они. В роли дополнения: me, you, him, her, it, us, them.</p><p><b>Притяжательные:</b> my/mine, your/yours, his, her/hers, its, our/ours, their/theirs. Перед существительным: <i>my book</i>; самостоятельно: <i>the book is mine</i>.</p><p><b>Возвратные:</b> myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.</p><p><b>Указательные:</b> this/these — этот/эти; that/those — тот/те.</p>`}
];
const GRAMMAR_QUESTIONS = {
 modals:[['You ___ wear a seat belt. It is the law.','must','must','mustn’t','needn’t','could'],['You ___ smoke here. It is forbidden.','mustn’t','mustn’t','don’t have to','couldn’t','needn’t'],['Yesterday I ___ work late.','had to','had to','must','have to','should'],['You ___ have bought any bread; we had enough.','needn’t','needn’t','mustn’t','should','had to'],['She ___ be at home; the lights are on.','must','must','has to','mustn’t','need'],['We ___ meet at 9; it was arranged.','are to','are to','mustn’t','can','would'],['I ___ swim when I was five.','could','could','can','may','must'],['___ I open the window?','May','May','Must','Should','Need'],['You ___ take an umbrella. It may rain.','should','should','mustn’t','can’t','needn’t'],['He ___ be in the office; his car is outside.','must','must','has to','mustn’t','need'],['She ___ come tomorrow; it is not necessary.','doesn’t have to','doesn’t have to','mustn’t','shouldn’t','couldn’t'],['They ___ finish the project by Friday; the deadline is fixed.','have to','have to','can','might','would'],['The train ___ leave at 7 according to the timetable.','is to','is to','mustn’t','could','would'],['You ___ have told me earlier.','should','should','must','can','may'],['He ___ have forgotten about the meeting.','might','might','mustn’t','should','has to'],['You ___ touch that wire. It is dangerous.','mustn’t','mustn’t','needn’t','don’t have to','could'],['I ___ go to the dentist yesterday.','had to','had to','must','have to','will have to'],['We ___ be able to help you next week.','will','will','would','had','are'],['___ you help me, please?','Could','Could','Must','Need','Shall'],['You ___ worry. Everything is ready.','needn’t','needn’t','mustn’t','couldn’t','should']],
 tenses:[['She ___ to work every day.','goes','goes','is going','go','has gone'],['Look! It ___ .','is raining','is raining','rains','rain','has rain'],['I ___ this film already.','have seen','have seen','saw','see','had see'],['They ___ to London last year.','went','went','go','have gone','were go']],
 passive:[['The room ___ every day.','is cleaned','is cleaned','cleans','cleaned','is cleaning'],['The letter ___ yesterday.','was sent','was sent','is sent','sent','has send'],['The work must ___ today.','be finished','be finished','finished','is finished','being finished']],
 conditionals:[['If water reaches 100°C, it ___.','boils','boils','will boil','boiled','would boil'],['If it rains, we ___ at home.','will stay','will stay','stayed','would stay','stay yesterday']],
 reported:[['“I am tired,” she said. → She said she ___ tired.','was','was','is','has been','will be'],['“I can swim,” he said. → He said he ___ swim.','could','could','can','will','may']],
 gerund:[['I enjoy ___ books.','reading','reading','to read','read','reads'],['She decided ___ early.','to leave','to leave','leaving','leave','left']],
 articles:[['I saw ___ elephant at the zoo.','an','an','a','the','—'],['___ sun is bright today.','The','The','A','An','—']],
 prepositions:[['The lesson starts ___ 9 o’clock.','at','at','in','on','by'],['My birthday is ___ May.','in','in','on','at','by']],
 comparison:[['This test is ___ than the last one.','easier','easier','easy','easiest','more easy'],['She is ___ student in the group.','the best','the best','better','good','best']],
 pronouns:[['This is Anna. ___ is my friend.','She','She','Her','Hers','He'],['This book is ___. I bought it.','mine','mine','my','me','I']],

 tenses:[['They ___ dinner when I called.','were having','were having','had','have','are having'],['By the time we arrived, the film ___.','had started','had started','starts','has started','will start'],['I ___ here since 2022.','have lived','have lived','lived','am living','will live'],['This time tomorrow, I ___ to Helsinki.','will be travelling','will be travelling','travel','have travelled','travelled']],
 passive:[['English ___ in many countries.','is spoken','is spoken','speaks','spoke','is speaking'],['The computers ___ tomorrow.','will be repaired','will be repaired','repair','repaired','will repair'],['The emails have ___ already.','been sent','been sent','sent','be sent','being sent'],['The building ___ in 1990.','was built','was built','built','is building','has build']],
 conditionals:[['If I ___ time, I will help you.','have','have','had','will have','would have'],['If I were you, I ___ apologise.','would','would','will','am','have'],['If they had left earlier, they ___ the train.','would have caught','would have caught','will catch','caught','would catch'],['If you heat water, it ___.','boils','boils','will boiled','would boil','boiled']],
 reported:[['He said, “I will call.” → He said he ___ call.','would','would','will','can','has'],['She asked, “Do you work here?” → She asked if I ___ there.','worked','worked','work','am working','will work'],['“We have finished,” they said. → They said they ___ finished.','had','had','have','will have','are'],['He asked, “Where do you live?” → He asked where I ___.','lived','lived','do live','did I live','live']],
 gerund:[['Would you mind ___ the door?','opening','opening','to open','open','opened'],['I hope ___ you soon.','to see','to see','seeing','see','saw'],['She is interested in ___ languages.','learning','learning','learn','to learn','learned'],['They avoided ___ about the problem.','talking','talking','to talk','talk','talked']],
 articles:[['She is ___ engineer.','an','an','a','the','—'],['I usually have ___ breakfast at 8.','—','—','a','an','the'],['Can you close ___ door, please?','the','the','a','an','—'],['He bought ___ new laptop yesterday.','a','a','an','the','—']],
 prepositions:[['The meeting is ___ Monday.','on','on','at','in','by'],['She was born ___ 2005.','in','in','at','on','by'],['I am interested ___ programming.','in','in','on','at','for'],['He is good ___ mathematics.','at','at','in','on','for']],
 comparison:[['My bag is ___ than yours.','heavier','heavier','heavy','heaviest','more heavy'],['This is the ___ day of my life.','best','best','better','good','well'],['A train is usually ___ than a bus.','faster','faster','fast','fastest','more fast'],['This task is ___ difficult than the last one.','less','less','least','little','few']],
 pronouns:[['Please give the book to ___.','me','me','I','my','mine'],['That is not your pen. It is ___.','hers','hers','her','she','herself'],['The children made the cake ___.','themselves','themselves','their','them','they'],['This is ___ house.','our','our','ours','us','we']]

};


const QUICK_HINTS = {
 modals: `<p><b>Must</b> — сильная необходимость или уверенный вывод. <i>You must study.</i> — Ты должен заниматься.</p><p><b>Have to</b> — необходимость из-за обстоятельств/правил: <i>I had to work.</i> — Мне пришлось работать.</p><p><b>Mustn't</b> — запрещено. <b>Needn't / don't have to</b> — нет необходимости.</p><p><b>Be to</b> — план, договорённость, расписание или приказ. В прошлом: <b>had to / was to</b>; в будущем: <b>will have to</b>.</p><p><b>Can</b> — умение/возможность; <b>could</b> — умение в прошлом или вежливая просьба; <b>may/might</b> — разрешение/возможность; <b>should/ought to</b> — совет.</p><p>После большинства модальных глаголов ставится начальная форма без <b>to</b>: <i>She can swim.</i> Вопрос — модальный глагол перед подлежащим; отрицание — с <b>not</b>.</p>`,
 tenses: `<p><b>Simple</b> — факт/привычка; <b>Continuous</b> — процесс; <b>Perfect</b> — результат к моменту; <b>Perfect Continuous</b> — длительность до момента.</p><p>Present: am/is/are, have/has. Past: was/were, had, V2. Future: will + начальная форма.</p><p>Маркеры времени помогают, но ориентируйся прежде всего на смысл предложения.</p>`,
 passive: `<p><b>Passive Voice = форма to be + V3.</b> Время меняет форму be: <i>is done</i> (Present), <i>was done</i> (Past), <i>will be done</i> (Future), <i>has been done</i> (Present Perfect).</p><p>Исполнителя можно назвать через <b>by</b>. После модального глагола: <b>modal + be + V3</b>.</p>`,
 conditionals: `<p><b>Zero:</b> If + Present, Present — общий факт.</p><p><b>First:</b> If + Present, will + V1 — реальное будущее.</p><p><b>Second:</b> If + Past, would + V1 — маловероятная/воображаемая ситуация.</p><p><b>Third:</b> If + Past Perfect, would have + V3 — нереальное прошлое.</p><p>В обычной if-части не ставим will.</p>`,
 reported: `<p>В косвенной речи часто происходит сдвиг времени назад: Present → Past, will → would, can → could, may → might.</p><p>В косвенном вопросе порядок слов прямой: <i>He asked where I lived.</i> Не используем вопросительную инверсию.</p>`,
 gerund: `<p><b>Gerund = V-ing</b> как существительное: <i>I enjoy reading.</i> После enjoy, avoid, finish обычно V-ing.</p><p><b>Infinitive = to + V1.</b> После want, decide, hope обычно to + V1: <i>She decided to leave.</i></p>`,
 articles: `<p><b>a/an</b> — один предмет, упоминается впервые; <b>the</b> — конкретный/уже известный предмет; без артикля — часто множественное число или неисчисляемое в общем значении.</p><p><b>An</b> ставится перед гласным звуком, а не просто буквой.</p>`,
 prepositions: `<p><b>At</b> — точное время: at 9; <b>on</b> — дни и даты: on Monday; <b>in</b> — месяцы, годы, сезоны и части дня: in May, in 2026, in the morning.</p><p>У многих глаголов и выражений предлог нужно запоминать вместе со словом.</p>`,
 comparison: `<p>Короткие прилагательные: <b>-er / -est</b> (small — smaller — the smallest). Длинные: <b>more / the most</b>.</p><p>После сравнительной степени часто ставим <b>than</b>. Исключения: good — better — best; bad — worse — worst.</p>`,
 pronouns: `<p><b>Подлежащее:</b> I, he, she, we, they. <b>Дополнение:</b> me, him, her, us, them.</p><p><b>Притяжательное перед существительным:</b> my book; самостоятельно: the book is mine.</p><p>Возвратные: myself, yourself, himself и т. д.</p>`
};

const QUICK_TRANSLATIONS = {
 "you":"ты; вы", "must":"должен; обязан (по смыслу предложения)", "wear":"носить; надевать", "seat":"сиденье; место", "belt":"ремень", "it":"это; он/она/оно", "is":"есть; является", "the":"определённый артикль", "law":"закон", "smoke":"курить; дым", "here":"здесь", "forbidden":"запрещённый", "yesterday":"вчера", "work":"работать; работа", "late":"поздно; допоздна", "needn't":"не нужно; нет необходимости", "needn’t":"не нужно; нет необходимости", "bought":"купил(а) (buy — bought — bought)", "any":"какой-либо; сколько-нибудь", "bread":"хлеб", "enough":"достаточно", "she":"она", "be":"быть", "at":"в; у; около", "home":"дома; дом", "lights":"огни; свет", "are":"есть; находятся", "on":"на; включён", "we":"мы", "meet":"встречаться", "was":"был; была", "arranged":"договорились; организовали", "mustn't":"нельзя; запрещено", "mustn’t":"нельзя; запрещено", "don't":"не (вспомогательный глагол)", "don’t":"не (вспомогательный глагол)", "have":"иметь; должен (в have to)", "to":"частица инфинитива; в", "could":"мог; мог бы", "should":"следует; стоило бы", "can":"мочь; уметь", "may":"можно; возможно", "might":"возможно; мог бы", "has":"имеет", "had":"имел; пришлось (в had to)", "will":"будет; вспомогательный глагол будущего", "able":"способный", "allowed":"разрешённый", "should've":"следовало бы", "should’ve":"следовало бы", "shouldn't":"не следует", "shouldn’t":"не следует", "done":"сделанный; выполненный", "go":"идти; ехать", "leave":"уходить; оставлять", "call":"звонить; вызывать", "doctor":"врач", "hurry":"торопиться", "plenty":"много; достаточно", "time":"время", "open":"открывать", "window":"окно", "take":"брать", "umbrella":"зонт", "rain":"дождь; идти (о дожде)", "office":"офис; кабинет", "car":"машина", "outside":"снаружи", "come":"приходить", "tomorrow":"завтра", "necessary":"необходимый", "finish":"заканчивать", "project":"проект", "deadline":"срок сдачи", "fixed":"установленный; фиксированный", "train":"поезд", "leave":"уходить; отправляться", "timetable":"расписание", "earlier":"раньше", "forgotten":"забыл (forget — forgot — forgotten)", "meeting":"встреча; собрание", "touch":"трогать; прикасаться", "wire":"провод", "dangerous":"опасный", "dentist":"стоматолог", "next":"следующий", "week":"неделя", "help":"помогать; помощь", "please":"пожалуйста", "everything":"всё", "ready":"готовый", "i":"я", "swim":"плавать", "when":"когда", "five":"пять", "window":"окно", "umbrella":"зонт", "may":"можно; возможно", "he":"он", "his":"его", "car":"машина", "outside":"снаружи", "they":"они", "project":"проект", "by":"к; к сроку; посредством", "friday":"пятница", "according":"согласно", "train":"поезд", "timetable":"расписание", "earlier":"раньше", "told":"сказал; сообщил", "me":"мне; меня", "about":"о; об", "meeting":"встреча; собрание", "that":"тот; что", "wire":"провод", "touch":"трогать", "everything":"всё", "already":"уже", "film":"фильм", "arrived":"прибыли; приехали", "started":"начался", "since":"с; начиная с", "lived":"жил(а)", "here":"здесь", "tomorrow":"завтра", "travelling":"путешествовать; ехать", "english":"английский язык", "spoken":"на котором говорят", "countries":"страны", "emails":"электронные письма", "sent":"отправленный", "building":"здание", "built":"построенный", "water":"вода", "reaches":"достигает", "rains":"идёт дождь", "stay":"оставаться", "home":"дома", "were":"были", "having":"есть; проводить (время)", "if":"если", "time":"время", "help":"помогать", "you":"ты; вы", "apologise":"извиняться", "caught":"поймал; успел на (транспорт)", "heat":"нагревать", "boils":"кипит", "enjoy":"наслаждаться", "books":"книги", "decided":"решила; решил", "early":"рано", "mind":"возражать; разум", "opening":"открытие; открывая", "hope":"надеяться", "see":"видеть", "interested":"заинтересованный", "learning":"изучение; обучение", "languages":"языки", "avoided":"избегал", "talking":"разговор; разговаривать", "elephant":"слон", "sun":"солнце", "bright":"яркий", "lesson":"урок", "starts":"начинается", "o’clock":"часов", "birthday":"день рождения", "may":"май; можно (по контексту)", "test":"тест", "last":"последний; прошлый", "easier":"легче", "student":"студент", "group":"группа", "this":"это; этот", "anna":"Анна", "friend":"друг", "book":"книга", "mine":"мой; моя; моё (самостоятельно)", "bought":"купил(а)"
};
let lookupCurrentWord = "";
function renderInteractiveSentence(sentence) {
  return safeText(sentence).replace(/[A-Za-z]+(?:['’][A-Za-z]+)?/g, token => `<button type="button" class="sentence-word" data-lookup-word="${safeText(token)}">${token}</button>`);
}
function showWordLookup(rawWord) {
  const word = rawWord.toLowerCase().replace(/[.,!?;:()[\]{}]/g, "");
  lookupCurrentWord = word;
  const existing = data.words.find(item => item.en.toLowerCase() === word);
  const translation = existing?.ru || QUICK_TRANSLATIONS[word] || "Перевод пока не добавлен. Можно сохранить слово в словарик и заполнить перевод вручную.";
  $("lookupWordTitle").textContent = rawWord;
  $("lookupWordTranslation").textContent = translation;
  $("lookupWordContext").textContent = "Перевод показан с учётом значения слова в этом предложении, если оно есть в мини-словаре. Можешь уточнить его ниже.";
  $("lookupCustomTranslation").value = existing?.ru || (QUICK_TRANSLATIONS[word] ? QUICK_TRANSLATIONS[word] : "");
  $("addLookupWord").textContent = existing ? "✓ Уже в словарике" : "＋ Добавить в словарик";
  $("addLookupWord").disabled = !!existing;
  $("wordLookupModal").classList.remove("hidden");
}
function openQuizHint() {
  const value = $("quizTopic").value || "*";
  const id = value.startsWith("grammar:") ? value.slice(8) : "";
  const topic = GRAMMAR.find(item => item.id === id);
  $("quizHelpTitle").textContent = topic ? topic.title : "Как выполнять задание";
  $("quizHelpContent").innerHTML = topic ? (QUICK_HINTS[id] || "<p>Открой раздел грамматики, чтобы посмотреть подробное правило.</p>") : "<p>В этом тесте проверяются слова из выбранного набора. Нажми на английское или русское слово в задании, чтобы посмотреть перевод. Чтобы сменить тему, воспользуйся списком «Тема заданий».</p>";
  $("quizHelpModal").classList.remove("hidden");
}

function copy(value) { return JSON.parse(JSON.stringify(value)); }
function loadData() {
  try {
    const saved = localStorage.getItem(DB_KEY);
    if (!saved) return addStarterVocabulary(copy(STARTER_DATA));
    const parsed = JSON.parse(saved);
    if (!parsed || !Array.isArray(parsed.words) || !Array.isArray(parsed.folders)) return addStarterVocabulary(copy(STARTER_DATA));
    return addStarterVocabulary(parsed);
  } catch (error) { return addStarterVocabulary(copy(STARTER_DATA)); }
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
  if (viewId === "grammarView") renderGrammarList();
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
function fillQuizTopics() {
  const select = $("quizTopic"); if (!select) return;
  const previous = select.value || "*";
  select.innerHTML = '<option value="*">Слова — все наборы</option>' + data.folders.map(folder => `<option value="${safeText(folder)}">${safeText(folder)}</option>`).join("") + '<optgroup label="Грамматика">' + GRAMMAR.map(t=>`<option value="grammar:${t.id}">${safeText(t.title)}</option>`).join("") + '</optgroup>';
  if ([...select.options].some(o => o.value === previous)) select.value = previous;
}
function renderGrammarList() {
  $("grammarList").innerHTML = GRAMMAR.map(topic => `<button class="grammar-card" data-grammar="${topic.id}"><span class="grammar-card-icon">✧</span><span><b>${topic.title}</b><small>${topic.sub}</small></span><strong>→</strong></button>`).join("");
  document.querySelectorAll("[data-grammar]").forEach(button => button.addEventListener("click", () => openGrammar(button.dataset.grammar)));
}
function openGrammar(id) {
  const topic = GRAMMAR.find(item => item.id === id); if (!topic) return;
  grammarTopic = id;
  $("grammarContent").innerHTML = `<article class="grammar-article panel"><p class="eyebrow">ENGLISH GRAMMAR</p><h2>${topic.title}</h2><p class="muted">${topic.sub}</p><div class="grammar-body">${topic.body}</div></article>`;
  showView("grammarDetailView", false);
}
function startGrammarPractice() {
  quizTopicMode = grammarTopic;
  showView("quizView", false);
  $("quizTopic").value = "grammar:" + grammarTopic;
  newQuestion();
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
  fillQuizTopics();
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
  const topicValue = $("quizTopic")?.value || quizTopicMode || "*";
  quizTopicMode = topicValue;
  if (topicValue.startsWith("grammar:")) {
    quizMode = "choice"; document.querySelectorAll(".mode").forEach(button => button.classList.toggle("active", button.dataset.mode === "choice"));
    $("quizModeLabel").textContent = "ВЫБЕРИ ПРАВИЛЬНЫЙ ОТВЕТ";
    const topic = topicValue.slice(8);
    const bank = GRAMMAR_QUESTIONS[topic] || [];
    if (!bank.length) { $("quizPrompt").textContent = "Для этой темы упражнения скоро появятся."; $("choiceOptions").innerHTML = ""; $("writeArea").classList.add("hidden"); return; }
    grammarQuestion = bank[Math.floor(Math.random()*bank.length)]; quizAnswered = false; quizWord = null;
    $("quizProgress").textContent = "Грамматика · " + (GRAMMAR.find(t=>t.id===topic)?.title || topic);
    $("quizFeedback").textContent = ""; $("quizFeedback").className = "feedback"; $("nextQuestion").classList.add("hidden");
    $("quizPrompt").innerHTML = renderInteractiveSentence(grammarQuestion[0]); $("choiceOptions").classList.remove("hidden"); $("writeArea").classList.add("hidden");
    const opts = grammarQuestion.slice(1).sort(()=>Math.random()-.5);
    $("choiceOptions").innerHTML = opts.map((option,i)=>`<button class="option" data-grammar-answer="${safeText(option)}">${safeText(option)}</button>`).join("");
    document.querySelectorAll("[data-grammar-answer]").forEach(button=>button.addEventListener("click",()=>{
      if(quizAnswered)return; quizAnswered=true; const correct=button.dataset.grammarAnswer===grammarQuestion[1]; button.classList.add(correct?"correct":"wrong");
      if(!correct){const right=[...document.querySelectorAll("[data-grammar-answer]")].find(b=>b.dataset.grammarAnswer===grammarQuestion[1]); if(right)right.classList.add("correct");}
      $("quizFeedback").textContent=correct?"Верно!":"Правильный ответ: "+grammarQuestion[1]; $("quizFeedback").className="feedback "+(correct?"good":"bad"); $("nextQuestion").classList.remove("hidden");
    }));
    return;
  }
  const folder = topicValue;
  const availableWords = data.words.filter(word => folder === "*" || word.folder === folder);
  if (!availableWords.length) { $("quizPrompt").textContent = "В этой теме пока нет слов. Добавь слова в соответствующий набор."; $("choiceOptions").innerHTML = ""; $("writeArea").classList.add("hidden"); $("quizProgress").textContent=""; return; }
  quizWord = availableWords[Math.floor(Math.random() * availableWords.length)]; quizAnswered = false;
  $("quizProgress").textContent = "Слова · " + availableWords.length + " в теме";
  $("quizFeedback").textContent = ""; $("quizFeedback").className = "feedback"; $("nextQuestion").classList.add("hidden");
  const forward = quizDirection === "en-ru";
  $("quizPrompt").textContent = quizMode === "choice" ? (forward ? quizWord.en : quizWord.ru) : (forward ? `Как будет «${quizWord.en}» по-русски?` : `Как будет «${quizWord.ru}» по-английски?`);
  $("typedAnswer").placeholder = forward ? "Введи перевод на русском" : "Введи английское слово";
  $("choiceOptions").classList.toggle("hidden", quizMode !== "choice"); $("writeArea").classList.toggle("hidden", quizMode !== "write"); $("typedAnswer").value = "";
  if (quizMode === "choice") {
    const wrong = availableWords.filter(word => word.id !== quizWord.id).sort(() => Math.random() - 0.5).slice(0, 3);
    const options = [quizWord, ...wrong].sort(() => Math.random() - 0.5);
    $("choiceOptions").innerHTML = options.map(word => `<button class="option" data-answer="${safeText(word.id)}">${safeText(forward ? word.ru : word.en)}</button>`).join("");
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
  $("grammarBack").addEventListener("click",()=>showView("grammarView",false));
  $("grammarPractice").addEventListener("click",startGrammarPractice);
  $("quizTopic").addEventListener("change",()=>{quizTopicMode=$("quizTopic").value;newQuestion();});
  $("quizHelpBtn").addEventListener("click", openQuizHint);
  document.querySelectorAll("[data-close-modal]").forEach(button => button.addEventListener("click", () => $(button.dataset.closeModal).classList.add("hidden")));
  ["quizHelpModal","wordLookupModal"].forEach(id => $(id).addEventListener("click", event => { if (event.target.id === id) $(id).classList.add("hidden"); }));
  $("quizPrompt").addEventListener("click", event => { const word = event.target.closest("[data-lookup-word]"); if (word) showWordLookup(word.dataset.lookupWord); });
  $("addLookupWord").addEventListener("click", () => {
    if (!lookupCurrentWord || data.words.some(item => item.en.toLowerCase() === lookupCurrentWord)) return;
    const folder = "Из упражнений";
    if (!data.folders.includes(folder)) data.folders.push(folder);
    const ru = $("lookupCustomTranslation").value.trim() || $("lookupWordTranslation").textContent;
    if (ru.startsWith("Перевод пока")) { toast("Впиши перевод слова перед добавлением"); $("lookupCustomTranslation").focus(); return; }
    data.words.push({id:makeId(),en:lookupCurrentWord,ru,trans:"",example:grammarQuestion?.[0] || "",folder,photo:null,known:false,seen:0,missed:0});
    save(); fillFolderSelects(); fillQuizTopics(); $("wordLookupModal").classList.add("hidden"); toast("Добавлено в набор «Из упражнений»");
  });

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
    if (( $("quizTopic").value || "" ).startsWith("grammar:")) { $("quizTopic").value = "*"; quizTopicMode = "*"; }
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
  renderGrammarList();
  setupStudy();
  newQuestion();
}
document.addEventListener("DOMContentLoaded", init);
