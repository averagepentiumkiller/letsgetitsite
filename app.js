const UI = {
  ent:["ЕНТ","ҰБТ","ENT"], english:["Английский","Ағылшын тілі","English"], progress:["Прогресс","Прогресс","Progress"],
  hero:["Готовься к ЕНТ и учи языки","ҰБТ-ға дайындал, тіл үйрен","Prepare for the ENT and learn languages"],
  sub:["Тестовая версия: вопросы учебные, не официальные.","Сынақ нұсқасы: сұрақтар оқу үшін, ресми емес.","Test version: practice questions, not official ones."],
  questions:["вопросов","сұрақ","questions"], next:["Дальше","Келесі","Next"], result:["Результат","Нәтиже","Result"],
  again:["Пройти ещё раз","Қайта өту","Try again"], words:["Карточки слов","Сөз карточкалары","Flashcards"],
  grammar:["Грамматика","Грамматика","Grammar"], flip:["Нажми, чтобы перевернуть","Аудару үшін бас","Tap to flip"],
  best:["Лучший результат","Үздік нәтиже","Best score"], none:["Пока нет результатов","Әзірге нәтиже жоқ","No results yet"],
  reset:["Сбросить","Тазарту","Reset"], soon:["Другие языки — скоро","Басқа тілдер — жақында","More languages coming soon"],
  level:["Уровень","Деңгей","Level"], prev:["Назад","Артқа","Back"], listen:["🔊 Слушать","🔊 Тыңдау","🔊 Listen"],
  shuffle:["Перемешать","Араластыру","Shuffle"],
  noVoice:["Этот браузер не умеет озвучивать слова","Бұл браузер сөздерді дыбыстай алмайды","This browser cannot read words aloud"],
  mine:["Мои карточки", "Менің карточкаларым", "My cards"],
  addMine:["＋ В мои", "＋ Өзіме", "＋ Add to mine"],
  added:["✓ В моих", "✓ Қосылды", "✓ Added"],
  newCard:["Новая карточка", "Жаңа карточка", "New card"],
  word:["Слово", "Сөз", "Word"],
  translation:["Перевод", "Аударма", "Translation"],
  ipa:["Транскрипция (необязательно)", "Транскрипция (міндетті емес)", "Transcription (optional)"],
  add:["Добавить", "Қосу", "Add"],
  exists:["Такая карточка уже есть", "Мұндай карточка бар", "This card already exists"],
  remove:["Удалить", "Жою", "Delete"],
  study:["Учить", "Жаттау", "Study"],
  fromBase:["Добавить из базы", "Базадан қосу", "Add from the word base"],
  search:["Слово на английском или русском", "Ағылшынша немесе орысша сөз", "Word in English or Russian"],
  notFound:["Ничего не найдено", "Ештеңе табылмады", "Nothing found"],
  toList:["К списку", "Тізімге", "Back to list"],
  synced:["Карточки сохраняются в вашем аккаунте.", "Карточкалар аккаунтыңызда сақталады.", "Cards are saved to your account."],
  guestCards:["Гостевой режим: карточки пропадут после закрытия или обновления страницы.","Қонақ режимі: бет жабылса немесе жаңартылса, карточкалар жоғалады.","Guest mode: cards are lost when you close or reload the page."],
  languages:["Языки","Тілдер","Languages"],
  main:["Главная","Басты бет","Home"], profile:["Профиль","Профиль","Profile"], guestName:["Гость","Қонақ","Guest"],
  guestMode:["Гостевой режим без сохранения","Сақтаусыз қонақ режимі","Guest mode, nothing is saved"],
  timeSpent:["Время на сайте","Сайтта өткізген уақыт","Time on the site"], hours:["ч","сағ","h"], minutes:["мин","мин","min"],
  subjects:["Предметы и прогресс","Пәндер мен прогресс","Subjects and progress"],
  test:["Пройти тест", "Тест тапсыру", "Take a test"],
  testTitle:["Тест по словам", "Сөздер бойынша тест", "Word test"],
  mistakes:["Ошибки", "Қателер", "Mistakes"],
  toCards:["К карточкам", "Карточкаларға", "Back to cards"],
  signin:["Войти","Кіру","Sign in"], signup:["Создать аккаунт","Аккаунт құру","Create account"], logout:["Выйти","Шығу","Sign out"],
  username:["Логин","Логин","Username"], password:["Пароль","Құпиясөз","Password"], password2:["Повторите пароль","Құпиясөзді қайталаңыз","Repeat password"],
  haveAccount:["У меня уже есть аккаунт","Менің аккаунтым бар","I already have an account"], signedAs:["Вы вошли как","Сіз кірдіңіз:","Signed in as"],
  local:["Входите с любого устройства. Восстановить забытый пароль самостоятельно нельзя.","Кез келген құрылғыдан кіріңіз. Ұмытылған құпиясөзді өзіңіз қалпына келтіре алмайсыз.","Sign in from any device. You cannot recover a forgotten password yourself."],
  errName:["Логин: 3–20 латинских букв, цифр или _","Логин: 3–20 латын әрпі, сан немесе _","Username: 3–20 Latin letters, digits or _"],
  errPass:["Пароль: минимум 6 символов","Құпиясөз: кемінде 6 таңба","Password: at least 6 characters"],
  errMatch:["Пароли не совпадают","Құпиясөздер сәйкес емес","Passwords do not match"],
  errTaken:["Такой логин уже есть","Мұндай логин бар","This username is taken"],
  errWrong:["Неверный логин или пароль","Логин немесе құпиясөз қате","Wrong username or password"],
  errNet:["Не получилось. Проверьте интернет и попробуйте позже","Болмады. Интернетті тексеріп, кейінірек қайталаңыз","Something went wrong. Check your connection and try later"],
  errConfig:["Аккаунты пока не подключены","Аккаунттар әлі қосылмаған","Accounts are not connected yet"]
};

// Хранилище может быть недоступно (например, в приватном режиме).
// Данные гостя живут только в памяти и пропадают после перезагрузки.
let guestData = {};
const guestOnly = k => /^lgi-(scores|cards|words|time)$/.test(k) && !user;
const load = (k, d) => {
  if (guestOnly(k)) return guestData[k] ?? d;
  try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; }
};
const save = (k, v) => {
  if (guestOnly(k)) { guestData[k] = v; return; }
  try { localStorage.setItem(k, JSON.stringify(v)); } catch {}
};
let lang = load("lgi-lang", 0);
// У каждого аккаунта свой прогресс
let user = currentUser();
let guest = false;
try { guest = !user && sessionStorage.getItem("lgi-guest") === "1"; } catch {}
function setGuest(on) {
  guest = on;
  try { sessionStorage.setItem("lgi-guest", on ? "1" : "0"); } catch {}
}
const scoresKey = () => user ? "lgi-scores:" + user : "lgi-scores";
let scores = load(scoresKey(), {});
const app = document.getElementById("app");
const t = k => UI[k][lang];
const tx = v => Array.isArray(v) ? v[lang] : v;
const GRAMMAR_SET = { id:"grammar", name:UI.grammar, questions:GRAMMAR };

function el(tag, props = {}, ...kids) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
}
const link = (href, cls, ...kids) => el("a", { href, className:cls }, ...kids);
const show = (...nodes) => app.replaceChildren(...nodes);

async function logout() {
  await syncTime();
  await signOut();
  setUser(null);
  goHome();
}
const goHome = () => { if (location.hash.length > 1) location.hash = ""; else route(); };

function home() {
  const minutes = Math.floor(totalSeconds() / 60);
  const rows = [...SUBJECTS, GRAMMAR_SET].map(s => link("#quiz/" + s.id, "card",
    el("b", {textContent:tx(s.name)}),
    el("p", {textContent:s.id in scores ? `${t("best")}: ${scores[s.id]}%` : t("none")}),
    el("progress", {max:100, value:scores[s.id] || 0})));
  show(el("h1", {textContent:t("main")}), el("p", {textContent:t("sub")}),
    el("div", {className:"grid"},
      el("div", {className:"card"}, el("h3", {textContent:t("profile")}),
        el("p", {textContent:user || t("guestName")}),
        el("button", {textContent:t(user ? "logout" : "signin"), onclick:user ? logout : () => { location.hash = "login"; }})),
      el("div", {className:"card"}, el("h3", {textContent:t("timeSpent")}),
        el("p", {className:"big", id:"time", textContent:formatTime(minutes)})),
      link("#my", "card", el("h3", {textContent:t("mine")}), el("p", {className:"big", textContent:String(myCards().length)}))),
    el("h2", {textContent:t("subjects")}), el("div", {className:"grid"}, ...rows),
    el("button", {textContent:t("reset"), onclick:() => { scores = {}; save(scoresKey(), scores); syncScores(true); home(); }}));
}

function ent() {
  show(el("h1", {textContent:t("ent")}), el("div", {className:"grid"},
    ...SUBJECTS.map(s => link("#quiz/" + s.id, "card",
      el("h3", {textContent:tx(s.name)}), el("p", {textContent:s.questions.length + " " + t("questions")})))));
}

// Новые языки добавляются сюда карточками
function languages() {
  show(el("h1", {textContent:t("languages")}), el("div", {className:"grid"},
    link("#english", "card", el("h3", {textContent:t("english")}))),
    el("p", {textContent:t("soon")}));
}

function english() {
  show(el("h1", {textContent:t("english")}), el("div", {className:"grid"},
    link("#words", "card", el("h3", {textContent:t("words")})),
    link("#quiz/grammar", "card", el("h3", {textContent:t("grammar")}))));
}

function quiz(set) {
  let i = 0, right = 0;
  function step() {
    if (i === set.questions.length) {
      scores[set.id] = Math.max(scores[set.id] || 0, Math.round(right / i * 100));
      save(scoresKey(), scores);
      syncScores();
      show(el("h1", {textContent:`${t("result")}: ${right} / ${i}`}),
        el("button", {className:"primary", textContent:t("again"), onclick:() => quiz(set)}));
      return;
    }
    const q = set.questions[i];
    const after = el("div");
    const buttons = q.o.map((o, n) => el("button", {className:"option", textContent:tx(o), onclick:() => {
      buttons.forEach(b => b.disabled = true);
      buttons[q.a].classList.add("right");
      if (n === q.a) right++; else buttons[n].classList.add("wrong");
      after.append(el("p", {textContent:tx(q.e)}),
        el("button", {className:"primary", textContent:t("next"), onclick:() => { i++; step(); }}));
    }}));
    show(el("h2", {textContent:tx(set.name)}),
      el("p", {textContent:`${i + 1} / ${set.questions.length}`}),
      ...(set.passage ? [el("div", {className:"card", textContent:tx(set.passage)})] : []),
      el("div", {className:"card"}, el("h3", {textContent:tx(q.q)}), ...buttons, after));
  }
  step();
}

// Произношение озвучивает сам браузер, аудиофайлы не нужны
function speak(text) {
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-US";
  voice.voice = speechSynthesis.getVoices().find(v => v.lang.replace("_", "-") === "en-US") ?? null;
  voice.rate = 0.9;
  speechSynthesis.cancel();
  speechSynthesis.speak(voice);
}

const LEVEL_SIZE = 500;
const wordsKey = () => user ? "lgi-words:" + user : "lgi-words";

function words() {
  const levels = Math.ceil(WORD_BASE.length / LEVEL_SIZE);
  // Запоминаем уровень и карточку в этом браузере
  const place = load(wordsKey(), { level:0, at:{} });
  let list, i, back = false;
  const open = level => {
    place.level = level;
    list = WORD_BASE.slice(level * LEVEL_SIZE, (level + 1) * LEVEL_SIZE);
    i = Math.min(place.at[level] || 0, list.length - 1);
    back = false;
    draw();
  };
  const move = step => { i = (i + step + list.length) % list.length; back = false; draw(); };
  function draw() {
    place.at[place.level] = i;
    save(wordsKey(), place);
    const [word, ipa, ru] = list[i];
    // Казахский перевод есть только у слов из data.js
    const kk = WORDS.find(w => w[0] === word)?.[2];
    const translation = lang !== 0 && kk ? `${kk} / ${ru}` : ru;
    const select = el("select", { onchange:e => open(+e.target.value) },
      ...Array.from({ length:levels }, (_, n) => el("option", { value:n, textContent:`${t("level")} ${n + 1}` })));
    select.value = place.level;
    const canSpeak = "speechSynthesis" in window;
    show(el("h2", {textContent:t("words")}), select,
      el("p", {textContent:`${i + 1} / ${list.length}. ${t("flip")}`}),
      el("button", {className:"card flash", onclick:() => { back = !back; draw(); }},
        el("span", {textContent:back ? translation : word}),
        ...(back ? [] : [el("small", {textContent:ipa})])),
      el("div", {className:"actions"},
        addButton(word, ipa, ru),
        el("button", {textContent:t("prev"), onclick:() => move(-1)}),
        canSpeak ? el("button", {textContent:t("listen"), onclick:() => speak(word)}) : el("span", {textContent:t("noVoice")}),
        el("button", {className:"primary", textContent:t("next"), onclick:() => move(1)}),
        el("button", {textContent:t("shuffle"), onclick:() => {
          for (let n = list.length - 1; n > 0; n--) {
            const m = Math.floor(Math.random() * (n + 1));
            [list[n], list[m]] = [list[m], list[n]];
          }
          i = 0; back = false; draw();
        }}),
        el("button", {className:i === list.length - 1 ? "primary" : "", textContent:t("test"), onclick:() =>
          wordTest(list.slice(0, i + 1).map(([w, , r]) => ({ word:w, ru:r })), words)})));
  }
  open(Math.min(place.level, levels - 1));
}

function setUser(name) {
  user = name;
  guestData = {};
  setGuest(false);
  save("lgi-user", name);
  scores = load(scoresKey(), {});
}

function login(creating = false) {
  const field = (label, type, autocomplete) => {
    const input = el("input", {type, autocomplete, required:true});
    return [input, el("label", {}, t(label), input)];
  };
  const [name, nameRow] = field("username", "text", "username");
  const [pass, passRow] = field("password", "password", creating ? "new-password" : "current-password");
  const [pass2, pass2Row] = field("password2", "password", "new-password");
  const error = el("p", {className:"error", role:"alert"});
  const submit = el("button", {className:"primary", textContent:t(creating ? "signup" : "signin")});
  const form = el("form", {className:"card auth", onsubmit:async e => {
    e.preventDefault();
    if (creating && pass.value !== pass2.value) { error.textContent = t("errMatch"); return; }
    submit.disabled = true;
    const result = await (creating ? register : signIn)(name.value, pass.value);
    // Пока проверяли пароль, пользователь мог уйти со страницы
    if (!form.isConnected) return;
    submit.disabled = false;
    if (result.error) { error.textContent = t(result.error); return; }
    setUser(result.name);
    await syncAll();
    goHome();
  }}, nameRow, passRow, ...(creating ? [pass2Row] : []), error, submit);
  show(el("h1", {textContent:t(creating ? "signup" : "signin")}), form,
    el("button", {textContent:t(creating ? "haveAccount" : "signup"), onclick:() => login(!creating)}),
    el("p", {textContent:t("local")}),
    el("button", {className:"guest", textContent:t("guestMode"), onclick:() => { setGuest(true); goHome(); }}));
}

function route() {
  const [page, id] = location.hash.slice(1).split("/");
  document.documentElement.lang = ["ru","kk","en"][lang];
  document.querySelectorAll("[data-t]").forEach(a => a.textContent = t(a.dataset.t));
  document.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", +b.dataset.l === lang));
  document.getElementById("account").textContent = user || t("signin");
  document.getElementById("account").href = user ? "#" : "#login";
  // Пока не вошли и не выбрали гостевой режим, видна только страница входа
  const gate = !user && !guest;
  document.body.classList.toggle("gate", gate);
  if (gate) { login(); return; }
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === location.hash || (!a.hash && !location.hash)));
  const set = [...SUBJECTS, GRAMMAR_SET].find(s => s.id === id);
  if (page === "quiz" && set) quiz(set);
  else ({ ent, languages, english, words, my:mine, login:() => user ? home() : login() }[page] || home)();
}

// Смена языка начинает текущий тест заново
document.getElementById("langs").onclick = e => {
  if (!e.target.dataset.l) return;
  lang = +e.target.dataset.l; save("lgi-lang", lang); route();
};
window.onhashchange = route;
route();

// Проверяем сохранённый вход и подтягиваем данные с других устройств
(async () => {
  const name = await sessionUser();
  if (name === undefined) return;
  const changed = name !== user;
  // Гостя без сессии не трогаем, иначе пропадёт гостевой режим
  if (changed && (name || user)) setUser(name);
  await syncAll();
  // Не перерисовываем тест или форму, чтобы не сбить ввод
  if (changed || (user && !location.hash.slice(1))) route();
})();
