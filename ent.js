// ЕНТ: 3 обязательных предмета и 2 профильных по выбранной паре.
// Пары по списку testcenter.kz: https://testcenter.kz/?page_id=15074
const ENT_NAMES = {
  math:["Математика","Математика","Mathematics"], phys:["Физика","Физика","Physics"], info:["Информатика","Информатика","Computer science"],
  geo:["География","География","Geography"], bio:["Биология","Биология","Biology"], chem:["Химия","Химия","Chemistry"],
  lang:["Иностранный язык","Шет тілі","Foreign language"], world:["Всемирная история","Дүниежүзі тарихы","World history"],
  law:["Основы права","Құқық негіздері","Fundamentals of law"], kaz:["Казахский язык","Қазақ тілі","Kazakh language"],
  kazlit:["Казахская литература","Қазақ әдебиеті","Kazakh literature"], rus:["Русский язык","Орыс тілі","Russian language"],
  ruslit:["Русская литература","Орыс әдебиеті","Russian literature"]
};
const PAIRS = [["math","phys"],["math","info"],["math","geo"],["bio","chem"],["bio","geo"],["lang","world"],["geo","lang"],
  ["world","law"],["world","geo"],["kaz","kazlit"],["rus","ruslit"],["chem","phys"]];
const MANDATORY = ["history","mathlit","reading"];
const subjectById = id => SUBJECTS.find(s => s.id === id);
const pairName = pair => pair.map(id => tx(ENT_NAMES[id])).join(" + ");

// Выбор хранится рядом с карточками, поэтому синхронизируется с аккаунтом
const chosenPair = () => PAIRS.find(p => p.join("+") === loadCards()["!profile"]?.pair);
function choosePair(pair) {
  const all = loadCards();
  all["!profile"] = { pair, time:Date.now() };
  save(cardsKey(), all);
  syncCards();
}

// Карточка предмета с лучшим результатом
function subjectCard(id) {
  const set = subjectById(id);
  return link("#subject/" + id, "card" + (set || THEORY[id].length ? "" : " empty"),
    el("b", {textContent:tx(set?.name ?? ENT_NAMES[id])}),
    el("p", {textContent:id in scores ? `${t("best")}: ${scores[id]}%` : set ? `${set.questions.length} ${t("questions")}` : t("noQuestions")}),
    ...(set ? [el("progress", {max:100, value:scores[id] || 0})] : []));
}

function ent() {
  const pair = chosenPair();
  const select = el("select", {ariaLabel:t("pair"), onchange:e => { choosePair(e.target.value); ent(); }},
    ...(pair ? [] : [el("option", {value:"", textContent:t("pickPair"), disabled:true})]),
    ...PAIRS.map(p => el("option", {value:p.join("+"), textContent:pairName(p)})));
  select.value = pair ? pair.join("+") : "";
  show(el("h1", {textContent:t("ent")}),
    el("h2", {textContent:t("mandatory")}), el("div", {className:"grid"}, ...MANDATORY.map(subjectCard)),
    el("h2", {textContent:t("profileSubjects")}),
    el("div", {className:"card"}, el("p", {textContent:t(pair ? "changePair" : "pickPair")}), select),
    ...(pair ? [el("div", {className:"grid"}, ...pair.map(subjectCard))] : []),
    el("p", {textContent:t("entFormat")}));
}

const subjectName = id => id === "english" ? t("english") : tx(subjectById(id)?.name ?? ENT_NAMES[id]);

// Страница предмета: отдельно теория и отдельно тесты
function subject(id) {
  const set = subjectById(id), topics = THEORY[id].length;
  show(el("h1", {textContent:subjectName(id)}), el("div", {className:"grid"},
    link("#theory/" + id, "card", el("h3", {textContent:t("theory")}),
      el("p", {textContent:topics ? `${t("topics")}: ${topics}` : t("noTheory")})),
    set ? link("#quiz/" + id, "card", el("h3", {textContent:t("checks")}),
        el("p", {textContent:id in scores ? `${t("best")}: ${scores[id]}%` : `${set.questions.length} ${t("questions")}`}))
      : el("div", {className:"card empty"}, el("h3", {textContent:t("checks")}), el("p", {textContent:t("noQuestions")})),
    ...(id === "history" ? [link("#history-dates", "card", el("h3", {textContent:tx(HISTORY_TITLE)}),
      el("p", {textContent:`${HISTORY_DATES.length} ${t("cardsCount")}`}))] : []),
    ...(id === "geo" ? [link("#geo-prep", "card", el("h3", {textContent:"Подготовка к тесту"}),
      el("p", {textContent:"Конспект, карточки и тренировочный тест по географии"}))] : [])));
}

function theory(id) {
  const topics = THEORY[id];
  show(el("h1", {textContent:`${subjectName(id)}: ${t("theory")}`}),
    ...(topics.length ? topics.map(topic => el("details", {className:"card"},
        el("summary", {textContent:tx(topic.title)}),
        ...(topic.cards ? [el("div", {className:"actions more"},
          el("button", {className:"primary", textContent:t("cardsTitle"), onclick:() => topicCards(topic, () => theory(id))}),
          el("button", {textContent:t("topicTest"), onclick:() => topicTest(topic, () => theory(id))}))] : []),
        topic.md ? markdown(topic.md) : el("div", {className:"text", textContent:tx(topic.text)})))
      : [el("div", {className:"card"}, el("p", {textContent:t("noTheory")}))]));
}
