# KhataVoice
**Your voice. Your accounts. Your trust.**

A mobile-first, multilingual kirana ledger PWA. Designed for a single shopkeeper working at a busy counter. This is a runnable single-shop hackathon prototype, not a production payment verification service.

## Scaler × Flow — judge quick start (Docker)

The repository root contains `docker-compose.yml` and `Dockerfile`. With Docker Desktop / Docker Engine and Compose available, run from this folder:

```bash
docker compose up --build -d
```

Open **http://localhost:3000**. The root URL serves KhataVoice, not a default server page. **No API key, `.env` file, npm install, or external database is required.** The first Docker build needs access to the Node base image registry; application assets are bundled. SQLite data is initialized automatically and kept in a named Docker volume. To check the service:

```bash
docker compose ps
curl http://localhost:3000/api/status
```

On Windows PowerShell, use `Invoke-RestMethod http://localhost:3000/api/status` instead of curl if preferred. With no key the expected JSON is `{"cloudAI":false,"model":null}`. Optional AI is enabled only when an actual private Gemini key is supplied and the owner consents in the app. The main screen and deterministic demo remain available with no key. See `SUBMISSION.md` for the judge test checklist, GitHub instructions and video outline.

Stop with `docker compose down`. To reset the demo database, `docker compose down -v` **deletes stored server records**; also clear the site's local data in the browser for a completely fresh demo. Do not reset a real shop's records.

## Quick start without Docker (Windows / macOS / Linux)
1. Install Node.js 22.16 or newer (Node 24 LTS also works).
2. Extract the ZIP, open the `KhataVoice` folder in VS Code, then open the integrated terminal.
3. Run `npm start` and open http://localhost:3000 in Chrome or Edge.
4. Click the microphone and allow microphone access. Select English, Hindi, Telugu or Tamil. No npm install is required: React's browser builds are included and the server uses Node's built-in SQLite.
5. If the browser has no working speech engine, use **Demo phrases** (localized) to simulate transcripts, or the touch-only entry keypad. These modes are real ledger operations but simulated speech is not a live microphone test.

To run tests: `npm test`.

## Enable optional Gemini multimodal AI
Create an API key in Google AI Studio (https://aistudio.google.com/apikey). Copy `.env.example` to `.env` (PowerShell: `Copy-Item .env.example .env`; macOS/Linux: `cp .env.example .env`). Add your own key as `GEMINI_API_KEY=...`, choose a supported model via `GEMINI_MODEL`, then restart `npm start`. The key stays on the server. In the app, open **Demo / privacy** and opt into cloud AI. Cloud recording captures a short audio clip with microphone noise suppression, and Gemini returns a transcript plus structured fields. Tap the mic again to finish a recording early. It also supports transcript extraction and image analysis. Without a key, the browser speech API and deterministic multilingual parser still work (browser support varies). Real API calls may incur usage charges. No key is bundled. Model availability may change; configure an available audio/image-capable model.

## System design
```
Mobile React PWA
  ├─ mic → browser STT / optional Gemini audio → transcript
  ├─ transcript → local rules / Gemini structured JSON
  ├─ validate → missing field clarification → spoken confirmation
  ├─ confirmed entry → localStorage queue → /api/sync → SQLite
  ├─ balances and daily totals ← deterministic ledger calculations
  ├─ reminder → spoken confirmation → WhatsApp draft handoff
  └─ screenshot → optional Gemini vision → reference/time/visual risk rules
```
- React 16 browser builds are vendored for a no-install demo; no JSX bundler needed. Migrate to a maintained React release and build pipeline before production.
- Service worker caches the app shell; localStorage persists records and unsynced changes. Automatic sync while the app is open and reconnects; repeated IDs do not duplicate entries. Rejected conflicts remain queued and are flagged for review (no conflict resolution UI yet).
- SQLite is seeded on first run with Ramesh ₹1,250, Rakesh ₹780 and Lakshmi ₹420 outstanding, plus today's ₹180 cash sale. Data is stored in `data/ledger.sqlite` (created automatically). Cash sales do not reduce outstanding credit; repayments do, but are not counted as new sales. Daily totals use India Standard Time.
- High-value entries above ₹5,000 use digit-by-digit readback and a clear spoken yes. A labelled simulated yes is available only inside the demo panel. Regular entries can use visual/tap confirmation as an accessibility fallback. Actual spoken readback depends on installed device voices.
- Browser-only recognition starts in the selected language, then detects language from the transcript; true multilingual audio auto-detection uses optional cloud audio mode. Offline voice depends on supported browser and installed speech packs. Offline touch entry remains available.
- Rules normalize common spoken numbers in all four languages, not every possible number phrase. Unknown or multiple names require selection from the three seeded customers; no new customer registration yet. Items/quantities can be left empty for amount-only bookkeeping. The extraction confidence is a heuristic/model estimate, not calibrated accuracy.
- WhatsApp handoff opens a share draft after a verbal yes (or explicitly labelled demo simulation). You select the real recipient and press Send in WhatsApp. Direct WhatsApp Business API delivery is not configured; no messages are sent silently.
- Screenshot inspection flags uncommon reference format, missing or suspicious timestamps, duplicate references on the device, unclear success status and visible editing signs. The common 12-digit RRN check is not universal. A screenshot never proves settlement; verify the transaction in the actual bank or UPI app. Without cloud AI, upload shows a preview and manual metadata checks; the synthetic risk example works offline. Never use actual customer payment screenshots in a public demo without consent.
- Demo privacy: no accounts, auth, encryption at rest, tenant separation, remote backup or rate limiting. Direct Node startup binds localhost by default; Docker binds 0.0.0.0 to support the published port. Do not expose this prototype publicly with real financial/customer data. Use HTTPS, authentication, proper database migrations, an audit trail, secure storage, consent and retention policies for a pilot. Service worker and microphone require HTTPS or localhost; for phone testing, use a trusted HTTPS development tunnel or deployment after adding access controls. A plain LAN IP may not permit mic/PWA use.

## Demo script
1. Fresh install → Ramesh balance ₹1,250.
2. Say `Ramesh ko 200 udhaar, 2 kilo chawal`, or choose the Hindi demo phrase. Confirm `haan`. Ramesh now owes ₹1,450. The card changes amber to green.
3. Ask `Ramesh ka kitna baaki hai?` → ledger, ₹1,450.
4. Switch Telugu: `రమేష్ బాకీ ఎంత?`; Tamil: `ரமேஷ் பாக்கி எவ்வளவு?`.
5. Ask `aaj ka hisaab`. Fresh demo after the new credit: sales ₹380, cash ₹180, new credit ₹200, overall dues ₹2,650.
6. Ask `Ramesh ko reminder bhejo`; confirm aloud; open the WhatsApp draft (do not send to a real number during the pitch).
7. Open the UPI tool and click **Try flagged demo**. It generates deliberately suspicious metadata (invalid reference, future timestamp, possible edits, no clear success) and shows a red warning. With cloud AI configured, upload an authorized sample screenshot to demonstrate image extraction.
8. After first load, disconnect network. Add a small transaction via touch keypad, confirm, reload the installed/cached PWA, then reconnect. Verify pending sync clears. To test noise, speak unclearly and allow two failures; fallback appears. Test this on your presentation phone before the event.

## Example extraction
```json
{"intent":"entry","customer":"ramesh","item":"Rice","quantity":"2 kilo","amount":200,"type":"credit","confidence":0.88,"language":"hi","transcript":"Ramesh ko 200 udhaar, 2 kilo chawal","source":"rules"}
```

## Pilot plan (targets, not results)
90-day pilot: target 1,000 shops in Andhra Pradesh, Telangana and Karnataka, potentially serving about 100,000 regular customers (planning estimate from the brief). Measure weekly use after day 30 (≥70%), first-attempt field-exact voice accuracy (≥85%), reduction of missing/disputed entries against each shop's baseline (≥30%), and confirmed fraud among flagged screenshots (≥80% precision using actual bank records as ground truth). Also measure false negatives, correction rate, latency, and accuracy by language/noise level; do not claim pilot results until collected. Begin with a small consented usability test and no real customer data in the demo.

## Files
- `public/app.js` React interface, voice flow, TTS, fallback, reminders and offline state.
- `public/core.js` shared parser, validation, accounting and screenshot metadata risk rules.
- `public/style.css` responsive interface.
- `public/sw.js`, `manifest.webmanifest` and icons — installable PWA shell.
- `server.js` HTTP API, SQLite, optional Gemini gateway.
- `tests/` automated Node tests (18 passing at build time, including real HTTP/SQLite integration).


## Verification status
Node syntax checks and 18 automated tests passed. A headless Chromium browser launch was attempted, but the environment blocked local navigation (`ERR_BLOCKED_BY_ADMINISTRATOR`). Docker Compose YAML was parsed and the key-free server entrypoint, all static assets and persistence after restart were tested directly on Node 22.16. Docker is unavailable in the build environment, so the actual container build/start still needs verification on your machine. Real microphone, TTS, PWA install/reconnect, Gemini and WhatsApp handoff still require device testing. No external credentials were available, and no live messages or payments were sent.

References: [MDN Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API/Using_the_Web_Speech_API), [Gemini API documentation](https://ai.google.dev/gemini-api/docs), [Node SQLite](https://nodejs.org/api/sqlite.html).

### English mode
Select **English** (en-IN). Try “Ramesh bought two kilos of rice on credit for two hundred rupees”, say “yes” to confirm, then ask “What is Ramesh’s balance?” or “Today’s summary”. English also supports reminders, cash sales, repayments and digit-by-digit readback. Auto mode detects language from recognized text in key-free mode; optional Gemini audio can detect spoken language. Actual recognition and TTS depend on browser/device support.
