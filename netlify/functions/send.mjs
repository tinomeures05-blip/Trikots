// Empfängt die Trikot-Anfrage von der Website und schickt sie per Telegram-Bot weiter.
// Benötigte Umgebungsvariablen in Netlify: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID

const MAX_IMAGE_BYTES = 4 * 1024 * 1024;

const clean = (v, max = 200) => String(v ?? "").trim().slice(0, max);

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return new Response("Server nicht konfiguriert", { status: 500 });

  let data;
  try {
    data = await req.json();
  } catch {
    return new Response("Ungültige Anfrage", { status: 400 });
  }

  // Spam-Schutz: verstecktes Feld ist bei Bots ausgefüllt -> so tun, als ob alles ok wäre
  if (clean(data.website)) return Response.json({ ok: true });

  const f = {
    verein: clean(data.verein),
    saison: clean(data.saison),
    version: clean(data.version),
    groesse: clean(data.groesse),
    spieler: clean(data.spieler),
    nummer: clean(data.nummer, 10),
    patch: clean(data.patch),
    kunde: clean(data.kunde),
    kontakt: clean(data.kontakt, 50),
  };
  for (const k of ["verein", "saison", "version", "groesse", "kunde", "kontakt"]) {
    if (!f[k]) return new Response("Pflichtfeld fehlt: " + k, { status: 400 });
  }

  const image = Buffer.from(String(data.bild ?? ""), "base64");
  if (image.length === 0 || image.length > MAX_IMAGE_BYTES) {
    return new Response("Bild fehlt oder ist zu groß", { status: 400 });
  }

  const caption = [
    "🆕 Neue Trikot-Anfrage",
    "",
    "Verein: " + f.verein,
    "Saison: " + f.saison,
    "Version: " + f.version,
    "Größe: " + f.groesse,
    "Spielername: " + (f.spieler || "-"),
    "Rückennummer: " + (f.nummer || "-"),
    "Patch: " + (f.patch || "-"),
    "",
    "👤 " + f.kunde,
    "📱 " + f.kontakt,
  ].join("\n");

  const body = new FormData();
  body.append("chat_id", chatId);
  body.append("caption", caption);
  body.append("photo", new Blob([image], { type: "image/jpeg" }), "trikot.jpg");

  const tg = await fetch(`https://api.telegram.org/bot${token}/sendPhoto`, { method: "POST", body });
  if (!tg.ok) {
    console.error("Telegram-Fehler:", tg.status, await tg.text());
    return new Response("Senden fehlgeschlagen", { status: 502 });
  }
  return Response.json({ ok: true });
};

export const config = { path: "/api/send" };
