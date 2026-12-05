// Локальные аккаунты: всё хранится в localStorage этого браузера.
// Пароль не сохраняется, только его хеш PBKDF2 со случайной солью.
const getUsers = () => load("lgi-users", []);
const findUser = name => getUsers().find(u => u.name.toLowerCase() === name.trim().toLowerCase());
const currentUser = () => findUser(String(load("lgi-user", "") || ""))?.name ?? null;
const toHex = bytes => Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return toHex(await crypto.subtle.deriveBits(
    { name:"PBKDF2", hash:"SHA-256", salt:new TextEncoder().encode(salt), iterations:200000 }, key, 256));
}

async function register(name, password) {
  name = name.trim();
  if (!/^[\p{L}\p{N}_]{3,20}$/u.test(name)) return { error:"errName" };
  if (password.length < 6) return { error:"errPass" };
  if (!globalThis.crypto?.subtle) return { error:"errCrypto" };
  if (findUser(name)) return { error:"errTaken" };
  const salt = toHex(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(password, salt);
  if (findUser(name)) return { error:"errTaken" };
  const first = getUsers().length === 0;
  save("lgi-users", [...getUsers(), { name, salt, hash }]);
  if (!findUser(name)) return { error:"errStore" };
  // Прогресс, набранный до появления аккаунтов, достаётся первому из них
  if (first) save("lgi-scores:" + name, load("lgi-scores", {}));
  if (first) save("lgi-scores", {});
  return { name };
}

async function signIn(name, password) {
  if (!globalThis.crypto?.subtle) return { error:"errCrypto" };
  const found = findUser(name);
  if (!found || await hashPassword(password, found.salt) !== found.hash) return { error:"errWrong" };
  return { name:found.name };
}
