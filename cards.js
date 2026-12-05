// Мои карточки. Ключ объекта: слово; значение: { word, ipa, ru, time, deleted }.
// Удалённые карточки помечаются, чтобы удаление дошло и до других устройств.
const cardsKey = () => user ? "lgi-cards:" + user : "lgi-cards";
const cardId = word => "=" + word.trim().toLowerCase();
const loadCards = () => load(cardsKey(), {});
const myCards = () => Object.values(loadCards()).filter(c => !c.deleted).sort((a, b) => b.time - a.time);
const hasCard = word => { const c = loadCards()[cardId(word)]; return !!c && !c.deleted; };

function putCard(card) {
  const all = loadCards();
  all[cardId(card.word)] = { ...card, time:Date.now() };
  save(cardsKey(), all);
  syncCards();
}
const removeCard = card => putCard({ ...card, deleted:true });

// Для каждого слова побеждает более позднее изменение
async function syncCards() {
  const name = user;
  if (!db || !name) return;
  try {
    const { data } = await db.auth.getSession();
    const account = data.session?.user;
    if (!account || toName(account) !== name) return;
    const remote = await db.from("progress").select("cards").eq("user_id", account.id).maybeSingle();
    if (remote.error || user !== name) return;
    const all = loadCards();
    for (const [id, card] of Object.entries(remote.data?.cards ?? {}))
      if (!all[id] || card.time > all[id].time) all[id] = card;
    save(cardsKey(), all);
    await db.from("progress").upsert({ user_id:account.id, cards:all });
  } catch {} // Нет сети: карточки остаются в браузере до следующего раза
}

function addButton(word, ipa, ru) {
  const button = el("button", {onclick:() => { putCard({ word, ipa, ru }); mark(); }});
  const mark = () => {
    button.disabled = hasCard(word);
    button.textContent = t(button.disabled ? "added" : "addMine");
  };
  mark();
  return button;
}

function mine() {
  const input = (key, required) => el("input", { placeholder:t(key), required, maxLength:100, ariaLabel:t(key) });
  const word = input("word", true), ru = input("translation", true), ipa = input("ipa", false);
  const message = el("p", {role:"status"});
  const list = el("div"), found = el("div"), count = el("h2");
  const study = el("button", {className:"primary", textContent:t("study"), onclick:() => studyMine()});
  const test = el("button", {textContent:t("test"), onclick:() => wordTest(myCards(), mine)});
  const row = (c, ...buttons) => el("div", {className:"row"},
    el("div", {}, el("b", {textContent:c.word}), ` ${c.ipa || ""}`, el("div", {textContent:c.ru})), ...buttons);

  function refresh() {
    const cards = myCards();
    count.textContent = `${t("mine")}: ${cards.length}`;
    study.disabled = test.disabled = !cards.length;
    list.replaceChildren(...cards.map(c => row(c,
      el("button", {textContent:t("remove"), onclick:() => { removeCard(c); refresh(); search.oninput(); }}))));
  }
  const form = el("form", {className:"card fields", onsubmit:e => {
    e.preventDefault();
    const card = { word:word.value.trim(), ru:ru.value.trim(), ipa:ipa.value.trim() };
    if (!card.word || !card.ru) return;
    if (hasCard(card.word)) { message.textContent = t("exists"); return; }
    putCard(card); form.reset(); message.textContent = ""; refresh(); search.oninput(); word.focus();
  }}, el("h3", {textContent:t("newCard")}), word, ru, ipa,
    el("button", {className:"primary", textContent:t("add")}), message);

  const search = el("input", {type:"search", placeholder:t("search"), ariaLabel:t("search")});
  search.oninput = () => {
    const q = search.value.trim().toLowerCase();
    if (!q) { found.replaceChildren(); return; }
    // Сначала точные совпадения, потом по началу слова или перевода
    const hits = WORD_BASE.filter(([w, , r]) => w.startsWith(q) || r.split(", ").some(x => x.startsWith(q)))
      .sort((a, b) => (b[0] === q) - (a[0] === q)).slice(0, 10);
    found.replaceChildren(...(hits.length ? hits.map(([w, i, r]) => {
      const button = addButton(w, i, r);
      button.addEventListener("click", refresh);
      return row({ word:w, ipa:i, ru:r }, button);
    }) : [el("p", {textContent:t("notFound")})]));
  };

  show(el("h1", {textContent:t("mine")}),
    el("p", {textContent:t(user ? "synced" : "guestCards")}),
    el("div", {className:"actions"}, study, test), form,
    el("div", {className:"card fields"}, el("h3", {textContent:t("fromBase")}), search, found),
    count, list);
  refresh();
}

function studyMine() {
  const cards = myCards();
  let i = 0, back = false;
  const move = step => { i = (i + step + cards.length) % cards.length; back = false; draw(); };
  function draw() {
    const c = cards[i];
    show(el("h2", {textContent:t("mine")}), el("p", {textContent:`${i + 1} / ${cards.length}. ${t("flip")}`}),
      el("button", {className:"card flash", onclick:() => { back = !back; draw(); }},
        el("span", {textContent:back ? c.ru : c.word}),
        ...(back || !c.ipa ? [] : [el("small", {textContent:c.ipa})])),
      el("div", {className:"actions"},
        el("button", {textContent:t("prev"), onclick:() => move(-1)}),
        ..."speechSynthesis" in window ? [el("button", {textContent:t("listen"), onclick:() => speak(c.word)})] : [],
        el("button", {className:"primary", textContent:t("next"), onclick:() => move(1)}),
        el("button", {textContent:t("toList"), onclick:mine}),
        el("button", {className:i === cards.length - 1 ? "primary" : "", textContent:t("test"),
          onclick:() => wordTest(cards, studyMine)})));
  }
  draw();
}

// Тест: слово и четыре варианта перевода
const TEST_SIZE = 20;
const mix = list => {
  const copy = [...list];
  for (let n = copy.length - 1; n > 0; n--) {
    const m = Math.floor(Math.random() * (n + 1));
    [copy[n], copy[m]] = [copy[m], copy[n]];
  }
  return copy;
};

// Неправильные варианты не должны совпадать по смыслу с правильным и между собой
function options(card, pool) {
  const used = new Set();
  const take = ru => {
    const parts = ru.toLowerCase().split(/[,;]/).map(p => p.trim());
    if (parts.some(p => used.has(p))) return false;
    parts.forEach(p => used.add(p));
    return true;
  };
  take(card.ru);
  const wrong = [];
  // Сначала из тех же карточек, а если их мало, из базы
  for (const other of [...mix(pool), ...mix(WORD_BASE.slice(0, 500)).map(([, , ru]) => ({ ru }))]) {
    if (wrong.length === 3) break;
    if (take(other.ru)) wrong.push(other.ru);
  }
  return mix([card.ru, ...wrong]);
}

function wordTest(cards, exit) {
  const questions = mix(cards).slice(0, TEST_SIZE);
  const missed = [];
  let i = 0;
  function step() {
    if (i === questions.length) {
      show(el("h1", {textContent:`${t("result")}: ${i - missed.length} / ${i}`}),
        ...(missed.length ? [el("h3", {textContent:t("mistakes")}),
          ...missed.map(c => el("div", {className:"row"}, el("b", {textContent:c.word}), el("span", {textContent:c.ru})))] : []),
        el("div", {className:"actions"},
          el("button", {className:"primary", textContent:t("again"), onclick:() => wordTest(cards, exit)}),
          el("button", {textContent:t("toCards"), onclick:() => exit()})));
      return;
    }
    const card = questions[i];
    const next = el("button", {className:"primary", textContent:t("next"), hidden:true, onclick:() => { i++; step(); }});
    const buttons = options(card, cards).map(ru => el("button", {className:"option", textContent:ru, onclick:e => {
      buttons.forEach(b => { b.disabled = true; if (b.textContent === card.ru) b.classList.add("right"); });
      if (ru !== card.ru) { e.target.classList.add("wrong"); missed.push(card); }
      next.hidden = false;
    }}));
    show(el("h2", {textContent:t("testTitle")}), el("p", {textContent:`${i + 1} / ${questions.length}`}),
      el("div", {className:"card"}, el("h3", {textContent:card.word}), ...buttons, next),
      el("button", {textContent:t("toCards"), onclick:() => exit()}));
  }
  step();
}
