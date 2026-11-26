# Trikot-Bestellseite

Kunden laden ein Bild ihres Wunsch-Trikots hoch und füllen die Daten aus.
Beim Absenden kommt automatisch eine **Telegram-Nachricht mit Bild und allen Angaben** bei dir an.

## Einrichtung (einmalig, ca. 10 Minuten, kostenlos)

### 1. Telegram-Bot erstellen
1. In Telegram den Kontakt **@BotFather** öffnen und `/newbot` schicken.
2. Einen Namen und einen Benutzernamen (muss auf `bot` enden) vergeben.
3. Der BotFather schickt dir einen **Token** (sieht so aus: `123456789:AAH...`). Gut aufheben, nicht weitergeben!
4. Deinen neuen Bot in Telegram öffnen und auf **Start** drücken (sonst darf er dir nicht schreiben).

### 2. Deine Chat-ID herausfinden
1. Im Browser öffnen (TOKEN durch deinen Token ersetzen):
   `https://api.telegram.org/botTOKEN/getUpdates`
2. Dort steht etwas wie `"chat":{"id":987654321,...` – diese Zahl ist deine **Chat-ID**.
   (Steht da nichts: dem Bot nochmal irgendeine Nachricht schicken und die Seite neu laden.)

### 3. Website bei Netlify online stellen
1. Auf <https://app.netlify.com> mit dem GitHub-Konto anmelden.
2. **Add new site → Import an existing project → GitHub** → dieses Repository auswählen → **Deploy**.
3. Unter **Site configuration → Environment variables** zwei Variablen anlegen:
   - `TELEGRAM_BOT_TOKEN` = dein Token aus Schritt 1
   - `TELEGRAM_CHAT_ID` = deine Chat-ID aus Schritt 2
4. Unter **Deploys → Trigger deploy → Deploy site** einmal neu veröffentlichen.

Fertig – den Netlify-Link (z. B. `https://dein-name.netlify.app`) kannst du jetzt teilen.
Test: Formular einmal selbst ausfüllen, die Nachricht sollte sofort in Telegram ankommen.

## Dateien
- `index.html` – die Website
- `netlify/functions/send.mjs` – schickt die Anfrage an Telegram (der Token bleibt geheim auf dem Server)
- `netlify.toml` – Netlify-Einstellungen
