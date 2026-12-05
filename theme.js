// Тема и цвет сайта. Это настройка устройства, поэтому хранится в браузере.
// Подключается в <head>, чтобы страница не мигала при загрузке.
const THEMES = ["system", "light", "dark"];
const COLORS = ["blue", "indigo", "purple", "pink", "red", "orange", "gold", "green", "teal", "sky", "brown", "gray"];
const darkQuery = matchMedia("(prefers-color-scheme: dark)");
const look = { theme:"system", color:"blue" };
try { Object.assign(look, JSON.parse(localStorage.getItem("lgi-look"))); } catch {}

function applyLook() {
  const dark = look.theme === "dark" || (look.theme === "system" && darkQuery.matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  document.documentElement.dataset.color = look.color;
}
function setLook(change) {
  Object.assign(look, change);
  try { localStorage.setItem("lgi-look", JSON.stringify(look)); } catch {}
  applyLook();
}
// Если выбрано «как на устройстве», меняемся вместе с ним
darkQuery.addEventListener("change", applyLook);
applyLook();
