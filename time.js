// Время на сайте. Хранится по устройствам: { id устройства: секунды },
// поэтому при синхронизации время с разных устройств складывается.
const TICK = 5;
const timeKey = () => user ? "lgi-time:" + user : "lgi-time";
const totalSeconds = () => Object.values(load(timeKey(), {})).reduce((a, b) => a + b, 0);
const formatTime = minutes => `${Math.floor(minutes / 60)} ${t("hours")} ${minutes % 60} ${t("minutes")}`;
let deviceId, lastActive = Date.now();

function device() {
  deviceId ??= load("lgi-device", null) ?? Math.random().toString(36).slice(2);
  save("lgi-device", deviceId);
  return deviceId;
}
for (const type of ["pointerdown", "pointermove", "keydown", "scroll"])
  addEventListener(type, () => { lastActive = Date.now(); }, { passive:true });

// Считаем, только когда вкладка активна и было действие за последние 5 минут
setInterval(() => {
  if ((!user && !guest) || !document.hasFocus() || Date.now() - lastActive > 300000) return;
  const all = load(timeKey(), {});
  all[device()] = (all[device()] || 0) + TICK;
  save(timeKey(), all);
  const shown = document.getElementById("time");
  if (shown) shown.textContent = formatTime(Math.floor(totalSeconds() / 60));
}, TICK * 1000);

async function syncTime() {
  const name = user;
  if (!db || !name) return;
  try {
    const { data } = await db.auth.getSession();
    const account = data.session?.user;
    if (!account || toName(account) !== name) return;
    const remote = await db.from("progress").select("time").eq("user_id", account.id).maybeSingle();
    if (remote.error || user !== name) return;
    const all = load(timeKey(), {});
    for (const [id, seconds] of Object.entries(remote.data?.time ?? {}))
      all[id] = Math.max(all[id] || 0, seconds);
    save(timeKey(), all);
    await db.from("progress").upsert({ user_id:account.id, time:all });
  } catch {} // Нет сети: время остаётся в браузере до следующего раза
}
setInterval(syncTime, 60000);

async function syncAll() {
  await syncScores();
  await syncCards();
  await syncTime();
}
