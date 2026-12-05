const UI = {
  ent:["ЕНТ","ҰБТ","ENT"], english:["Английский","Ағылшын тілі","English"], progress:["Прогресс","Прогресс","Progress"],
  hero:["Готовься к ЕНТ и учи языки","ҰБТ-ға дайындал, тіл үйрен","Prepare for the ENT and learn languages"],
  sub:["Тестовая версия: вопросы учебные, не официальные.","Сынақ нұсқасы: сұрақтар оқу үшін, ресми емес.","Test version: practice questions, not official ones."],
  questions:["вопросов","сұрақ","questions"], next:["Дальше","Келесі","Next"], result:["Результат","Нәтиже","Result"],
  again:["Пройти ещё раз","Қайта өту","Try again"], words:["Карточки слов","Сөз карточкалары","Flashcards"],
  grammar:["Грамматика","Грамматика","Grammar"], flip:["Нажми, чтобы перевернуть","Аудару үшін бас","Tap to flip"],
  best:["Лучший результат","Үздік нәтиже","Best score"], none:["Пока нет результатов","Әзірге нәтиже жоқ","No results yet"],
  reset:["Сбросить","Тазарту","Reset"], soon:["Другие языки — скоро","Басқа тілдер — жақында","More languages coming soon"]
};

// Хранилище может быть недоступно (например, в приватном режиме)
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let lang = load("lgi-lang", 0);
let scores = load("lgi-scores", {});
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

function home() {
  show(el("h1", {textContent:t("hero")}), el("p", {textContent:t("sub")}),
    el("div", {className:"grid"},
      link("#ent", "card", el("h2", {textContent:t("ent")})),
      link("#english", "card", el("h2", {textContent:t("english")}))));
}

function ent() {
  show(el("h1", {textContent:t("ent")}), el("div", {className:"grid"},
    ...SUBJECTS.map(s => link("#quiz/" + s.id, "card",
      el("h3", {textContent:tx(s.name)}), el("p", {textContent:s.questions.length + " " + t("questions")})))));
}

function english() {
  show(el("h1", {textContent:t("english")}), el("div", {className:"grid"},
    link("#words", "card", el("h3", {textContent:t("words")})),
    link("#quiz/grammar", "card", el("h3", {textContent:t("grammar")}))),
    el("p", {textContent:t("soon")}));
}

function quiz(set) {
  let i = 0, right = 0;
  function step() {
    if (i === set.questions.length) {
      scores[set.id] = Math.max(scores[set.id] || 0, Math.round(right / i * 100));
      save("lgi-scores", scores);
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

function words() {
  let i = 0, back = false;
  function draw() {
    const w = WORDS[i];
    // В английском интерфейсе показываем перевод на русский и казахский
    const translation = lang === 0 ? w[1] : lang === 1 ? w[2] : `${w[1]} / ${w[2]}`;
    show(el("h2", {textContent:t("words")}), el("p", {textContent:`${i + 1} / ${WORDS.length}. ${t("flip")}`}),
      el("button", {className:"card flash", textContent:back ? translation : w[0], onclick:() => { back = !back; draw(); }}),
      el("button", {className:"primary", textContent:t("next"), onclick:() => { i = (i + 1) % WORDS.length; back = false; draw(); }}));
  }
  draw();
}

function progress() {
  const rows = [...SUBJECTS, GRAMMAR_SET].filter(s => s.id in scores).map(s =>
    el("div", {className:"card"}, el("b", {textContent:tx(s.name)}),
      el("p", {textContent:`${t("best")}: ${scores[s.id]}%`}), el("progress", {max:100, value:scores[s.id]})));
  show(el("h1", {textContent:t("progress")}),
    ...(rows.length ? rows : [el("p", {textContent:t("none")})]),
    el("button", {textContent:t("reset"), onclick:() => { scores = {}; save("lgi-scores", scores); progress(); }}));
}

function route() {
  const [page, id] = location.hash.slice(1).split("/");
  document.documentElement.lang = ["ru","kk","en"][lang];
  document.querySelectorAll("[data-t]").forEach(a => a.textContent = t(a.dataset.t));
  document.querySelectorAll("[data-l]").forEach(b => b.classList.toggle("on", +b.dataset.l === lang));
  const set = [...SUBJECTS, GRAMMAR_SET].find(s => s.id === id);
  if (page === "quiz" && set) quiz(set);
  else ({ ent, english, words, progress }[page] || home)();
}

// Смена языка начинает текущий тест заново
document.getElementById("langs").onclick = e => {
  if (!e.target.dataset.l) return;
  lang = +e.target.dataset.l; save("lgi-lang", lang); route();
};
window.onhashchange = route;
route();
