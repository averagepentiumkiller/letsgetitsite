// Свайп карточек, списки «Выучить» и «Выучено», отдельная страница тестов.
// Отметки хранятся вместе с карточками под ключом "?слово" и синхронизируются так же.
let syncTimer;
const wordsByStatus = status => Object.entries(loadCards())
  .filter(([id, c]) => id[0] === "?" && c.status === status)
  .map(([, c]) => c).sort((a, b) => b.time - a.time);
const statusOf = word => loadCards()["?" + word.toLowerCase()]?.status;

function setStatus(card, status) {
  const all = loadCards();
  all["?" + card.word.toLowerCase()] = { word:card.word, ipa:card.ipa || "", ru:card.ru, status, time:Date.now() };
  save(cardsKey(), all);
  // Не отправляем на сервер после каждого свайпа
  clearTimeout(syncTimer);
  syncTimer = setTimeout(syncCards, 1500);
}

const fromBase = ([word, ipa, ru]) => ({ word, ipa, ru });
const levelWords = level => WORD_BASE.slice(level * LEVEL_SIZE, (level + 1) * LEVEL_SIZE).map(fromBase);

// Стрелки на клавиатуре заменяют свайп
let onArrow = null;
addEventListener("keydown", e => {
  if (!onArrow || !onArrow.node.isConnected || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  e.preventDefault();
  onArrow.answer(e.key === "ArrowRight");
});

// Колода в случайном порядке: вправо «знаю», влево «не знаю»
function deck(title, source, exit, ...top) {
  const cards = mix(source);
  let i = 0, back = false, known = 0;
  function draw() {
    const header = [el("h2", {textContent:title}), ...top];
    if (i === cards.length) {
      show(...header,
        el("p", {textContent:cards.length ? `${t("knownList")}: ${known}. ${t("learnList")}: ${cards.length - known}.` : t("emptyDeck")}),
        el("div", {className:"actions"},
          ...(cards.length ? [el("button", {className:"primary", textContent:t("test"), onclick:() => wordTest(cards, exit)})] : []),
          el("button", {textContent:t("toCards"), onclick:() => exit()})));
      return;
    }
    const c = cards[i];
    // Казахский перевод есть только у слов из data.js
    const kk = WORDS.find(w => w[0] === c.word)?.[2];
    const translation = lang !== 0 && kk ? `${kk} / ${c.ru}` : c.ru;
    const answer = knows => {
      setStatus(c, knows ? "known" : "learn");
      if (knows) known++;
      i++; back = false; draw();
    };
    let startX = null, dx = 0, dragged = false;
    const face = el("button", {className:"card flash swipe"},
      el("span", {textContent:back ? translation : c.word}),
      ...(back || !c.ipa ? [] : [el("small", {textContent:c.ipa})]));
    const reset = () => { startX = null; dx = 0; face.style.transform = ""; face.classList.remove("yes", "no"); };
    face.onpointerdown = e => { startX = e.clientX; dragged = false; face.setPointerCapture(e.pointerId); };
    face.onpointermove = e => {
      if (startX === null) return;
      dx = e.clientX - startX;
      if (Math.abs(dx) > 8) dragged = true;
      face.style.transform = `translateX(${dx}px) rotate(${dx / 25}deg)`;
      face.classList.toggle("yes", dx > 80);
      face.classList.toggle("no", dx < -80);
    };
    face.onpointerup = () => { const move = dx; reset(); if (Math.abs(move) > 80) answer(move > 0); };
    face.onpointercancel = reset;
    // Обычное нажатие переворачивает карточку
    face.onclick = () => { if (!dragged) { back = !back; draw(); app.querySelector(".swipe").focus(); } };
    show(...header, el("p", {textContent:`${i + 1} / ${cards.length}. ${t("swipeHint")}`}), face,
      el("div", {className:"actions"},
        el("button", {className:"no", textContent:t("dontKnow"), onclick:() => answer(false)}),
        el("button", {className:"yes", textContent:t("know"), onclick:() => answer(true)})),
      el("div", {className:"actions more"},
        ..."speechSynthesis" in window ? [el("button", {textContent:t("listen"), onclick:() => speak(c.word)})] : [el("span", {textContent:t("noVoice")})],
        addButton(c.word, c.ipa, c.ru),
        ...(i ? [el("button", {textContent:t("prev"), onclick:() => { if (statusOf(cards[i - 1].word) === "known") known--; i--; back = false; draw(); }})] : []),
        el("button", {textContent:t("close"), onclick:() => exit()})));
    onArrow = { node:face, answer };
  }
  draw();
}

// Карточки из базы: каждый заход в новом порядке, выученные не повторяются
function words() {
  const place = load(wordsKey(), {});
  const levels = Math.ceil(WORD_BASE.length / LEVEL_SIZE);
  const level = Math.min(place.level || 0, levels - 1);
  const select = el("select", {onchange:e => { save(wordsKey(), { level:+e.target.value }); words(); }},
    ...Array.from({ length:levels }, (_, n) => el("option", { value:n, textContent:`${t("level")} ${n + 1}` })));
  select.value = level;
  deck(t("words"), levelWords(level).filter(c => statusOf(c.word) !== "known"), () => { location.hash === "#english" ? route() : location.hash = "english"; }, select);
}

function lists() {
  const block = (status, title) => {
    const cards = wordsByStatus(status);
    const study = el("button", {className:"primary", textContent:t("study"), disabled:!cards.length,
      onclick:() => deck(title, wordsByStatus(status), lists)});
    return el("div", {className:"card"}, el("h3", {textContent:`${title}: ${cards.length}`}), study,
      el("details", {}, el("summary", {textContent:t("showWords")}),
        ...cards.map(c => el("div", {className:"row"}, el("b", {textContent:c.word}), el("span", {textContent:c.ru})))));
  };
  show(el("h1", {textContent:t("lists")}), block("learn", t("learnList")), block("known", t("knownList")));
}

function tests() {
  const card = (title, cards) => el("button", {className:"card pick", disabled:!cards.length,
    onclick:() => wordTest(cards, tests)}, el("b", {textContent:title}), el("div", {textContent:`${cards.length} ${t("wordCount")}`}));
  const levels = Math.ceil(WORD_BASE.length / LEVEL_SIZE);
  show(el("h1", {textContent:t("tests")}), el("p", {textContent:t("testHint")}),
    el("div", {className:"grid"},
      card(t("learnList"), wordsByStatus("learn")), card(t("knownList"), wordsByStatus("known")), card(t("mine"), myCards())),
    el("h2", {textContent:t("words")}),
    el("div", {className:"grid"}, ...Array.from({ length:levels }, (_, n) => card(`${t("level")} ${n + 1}`, levelWords(n)))));
}
