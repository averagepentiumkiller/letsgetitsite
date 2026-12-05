// Контакты поддержки: впишите свои данные между кавычками.
const SUPPORT_TELEGRAM = ""; // ссылка на бота, например "https://t.me/ваш_бот"
const SUPPORT_EMAIL = "";    // почта, например "support@example.com"

function support() {
  const contact = (title, text, href) => el("div", {className:"card"}, el("h3", {textContent:title}),
    text ? el("a", {href, textContent:text, target:href.startsWith("mailto:") ? "" : "_blank", rel:"noopener"})
      : el("p", {textContent:t("contactSoon")}));
  show(el("h1", {textContent:t("support")}), el("p", {textContent:t("supportText")}),
    el("div", {className:"grid"},
      contact("Telegram", SUPPORT_TELEGRAM, SUPPORT_TELEGRAM),
      contact("Email", SUPPORT_EMAIL, "mailto:" + SUPPORT_EMAIL)));
}
