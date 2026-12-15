// Темы с разметкой: таблицы в справочнике, карточки и тест по теме

// **жирный** внутри строки
const inline = text => text.split("**").map((part, i) => i % 2 ? el("b", {textContent:part}) : part);

// Понимает только то, что есть в наших конспектах: ## ###, абзацы, списки, таблицы и блоки ">"
function markdown(source) {
  const box = el("div", {className:"md"});
  const lines = source.split("\n");
  for (let i = 0; i < lines.length;) {
    const line = lines[i];
    const take = mark => {
      const found = [];
      while (i < lines.length && lines[i].startsWith(mark)) found.push(lines[i++]);
      return found;
    };
    if (!line.trim()) i++;
    else if (line.startsWith("### ")) { box.append(el("h3", {textContent:line.slice(4)})); i++; }
    else if (line.startsWith("## ")) { box.append(el("h2", {textContent:line.slice(3)})); i++; }
    else if (line.startsWith("|")) {
      const rows = take("|").filter(r => !/^\|[-| ]+\|$/.test(r)).map(r => r.slice(1, -1).split("|"));
      box.append(el("div", {className:"table"}, el("table", {}, ...rows.map((r, n) =>
        el("tr", {}, ...r.map(c => el(n ? "td" : "th", {}, ...inline(c.trim()))))))));
    }
    else if (line.startsWith(">")) box.append(el("blockquote", {}, ...take(">").map(l => el("div", {}, ...inline(l.slice(1).trim())))));
    else if (/^(-|\d+\.) /.test(line)) {
      const list = el(line[0] === "-" ? "ul" : "ol");
      while (i < lines.length && /^(-|\d+\.) /.test(lines[i])) list.append(el("li", {}, ...inline(lines[i++].replace(/^(-|\d+\.) /, ""))));
      box.append(list);
    }
    else { box.append(el("p", {}, ...inline(line))); i++; }
  }
  return box;
}

// Карточки темы: случайный порядок, нажатие переворачивает
function topicCards(topic, exit) {
  let cards = mix(topic.cards);
  let i = 0, back = false;
  function draw() {
    const [front, answer] = cards[i];
    const face = el("button", {className:"card flash long", textContent:back ? answer : front,
      onclick:() => { back = !back; draw(); app.querySelector(".flash").focus(); }});
    const move = step => { i += step; back = false; draw(); };
    show(el("h2", {textContent:`${tx(topic.title)}: ${t("cardsTitle")}`}),
      el("p", {textContent:`${i + 1} / ${cards.length}. ${t("flip")}`}), face,
      el("div", {className:"actions"},
        el("button", {textContent:t("prev"), disabled:!i, onclick:() => move(-1)}),
        el("button", {className:"primary", textContent:t("next"), disabled:i === cards.length - 1, onclick:() => move(1)}),
        el("button", {textContent:t("shuffle"), onclick:() => { cards = mix(topic.cards); i = 0; back = false; draw(); }}),
        el("button", {textContent:t("close"), onclick:exit})));
  }
  draw();
}

// Тест темы: один ответ (a — число), несколько (a — массив) и соответствие (есть left)
function topicTest(topic, exit) {
  let i = 0, right = 0;
  function step() {
    if (i === topic.test.length) {
      show(el("h1", {textContent:`${t("result")}: ${right} / ${i}`}),
        el("div", {className:"actions"},
          el("button", {className:"primary", textContent:t("again"), onclick:() => topicTest(topic, exit)}),
          el("button", {textContent:t("close"), onclick:exit})));
      return;
    }
    const q = topic.test[i], after = el("div"), body = el("div");
    const finish = ok => {
      if (ok) right++;
      after.append(el("p", {textContent:q.e}),
        el("button", {className:"primary", textContent:t("next"), onclick:() => { i++; step(); }}));
    };
    const letter = n => "ABCDEF"[n];
    if (q.left) {
      const selects = q.left.map((item, k) => el("select", {ariaLabel:item},
        el("option", {value:"", textContent:"—"}), ...q.o.map((_, n) => el("option", {value:n, textContent:letter(n)}))));
      const check = el("button", {className:"primary", textContent:t("check"), disabled:true, onclick:() => {
        check.remove();
        selects.forEach((s, k) => { s.disabled = true; s.classList.add(+s.value === q.a[k] ? "right" : "wrong"); });
        after.append(el("p", {textContent:q.left.map((_, k) => `${k + 1} — ${letter(q.a[k])}`).join(", ")}));
        finish(selects.every((s, k) => +s.value === q.a[k]));
      }});
      selects.forEach(s => s.onchange = () => { check.disabled = selects.some(x => !x.value); });
      body.append(...q.o.map((o, n) => el("p", {textContent:`${letter(n)}) ${o}`})),
        ...q.left.map((item, k) => el("div", {className:"row"}, el("b", {textContent:`${k + 1}) ${item}`}), selects[k])), check);
    } else {
      const many = Array.isArray(q.a), correct = many ? q.a : [q.a], picked = new Set();
      let check;
      const mark = () => {
        buttons.forEach((b, n) => {
          b.disabled = true;
          b.classList.remove("chosen");
          if (correct.includes(n)) b.classList.add("right"); else if (picked.has(n)) b.classList.add("wrong");
        });
        finish(picked.size === correct.length && correct.every(n => picked.has(n)));
      };
      const buttons = q.o.map((o, n) => el("button", {className:"option", textContent:`${letter(n)}) ${o}`, onclick:e => {
        if (!many) { picked.add(n); mark(); return; }
        if (!picked.delete(n)) picked.add(n);
        e.target.classList.toggle("chosen", picked.has(n));
        e.target.ariaPressed = String(picked.has(n));
        check.disabled = !picked.size;
      }}));
      body.append(...buttons);
      if (many) {
        check = el("button", {className:"primary", textContent:t("check"), disabled:true, onclick:() => { check.remove(); mark(); }});
        body.prepend(el("p", {textContent:t("manyHint")}));
        body.append(check);
      }
    }
    show(el("h2", {textContent:tx(topic.title)}), el("p", {textContent:`${i + 1} / ${topic.test.length}`}),
      el("div", {className:"card"}, el("h3", {textContent:q.q}), body, after));
  }
  step();
}
