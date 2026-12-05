// Общие аккаунты через Supabase. Пароли проверяет и хранит (в виде хешей) Supabase.
const db = SUPABASE_URL && SUPABASE_KEY && window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
// Supabase требует email, поэтому составляем технический адрес из логина
const toEmail = name => name + "@users.letsgetit.local";
const toName = account => account.email.split("@")[0];
const currentUser = () => db ? load("lgi-user", null) : null;
const unavailable = () => ({ error:SUPABASE_URL ? "errNet" : "errConfig" });

async function authenticate(method, name, password) {
  if (!db) return unavailable();
  name = name.trim().toLowerCase();
  try {
    const { data, error } = await db.auth[method]({ email:toEmail(name), password });
    if (error) {
      if (error.code === "user_already_exists") return { error:"errTaken" };
      if (error.code === "invalid_credentials") return { error:"errWrong" };
      if (error.code === "weak_password") return { error:"errPass" };
      return { error:"errNet" };
    }
    // Без session значит, что в Supabase не выключен Confirm email
    return data.session ? { name } : { error:"errNet" };
  } catch { return { error:"errNet" }; }
}

async function register(name, password) {
  if (!/^[a-z0-9_]{3,20}$/i.test(name.trim())) return { error:"errName" };
  if (password.length < 6) return { error:"errPass" };
  return authenticate("signUp", name, password);
}
const signIn = (name, password) => authenticate("signInWithPassword", name, password);
const signOut = async () => { await db?.auth.signOut({ scope:"local" }); };

// null: не вошли; undefined: проверить не удалось
async function sessionUser() {
  if (!db) return undefined;
  const { data, error } = await db.auth.getSession();
  if (error) return undefined;
  return data.session ? toName(data.session.user) : null;
}

// Объединяет прогресс: по каждому предмету остаётся лучший результат.
// reset = true заменяет прогресс на сервере (кнопка «Сбросить»).
async function syncScores(reset = false) {
  const name = user;
  if (!db || !name) return;
  try {
    const { data } = await db.auth.getSession();
    const account = data.session?.user;
    if (!account || toName(account) !== name) return;
    if (!reset) {
      const remote = await db.from("progress").select("scores").eq("user_id", account.id).maybeSingle();
      if (remote.error || user !== name) return;
      for (const [id, value] of Object.entries(remote.data?.scores ?? {}))
        scores[id] = Math.max(scores[id] || 0, value);
      save(scoresKey(), scores);
    }
    await db.from("progress").upsert({ user_id:account.id, scores });
  } catch {} // Нет сети: прогресс остаётся в браузере до следующего раза
}
