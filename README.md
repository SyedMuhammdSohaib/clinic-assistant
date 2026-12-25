# Clinic Assistant: pediatric epilepsy care

A two-sided app for a child neurology clinic. Parents log seizures and medicine doses from
their phone in Urdu or English. The doctor sees each child's history, red-flag alerts
and a pre-visit summary on a dashboard. AI helps with the slow parts: turning a parent's
message into a form, finding the doctor's approved answer to a question, and reading a
prescription photo. The doctor keeps control of every medical decision.

> **Portfolio project.** Built as a working demo with made-up data. It is not deployed
> and has never held real patient records.

<img src="docs/screenshots/02-parent-home.png" alt="Parent app home" width="300">

## What it does

**Parent app** (mobile web, Urdu RTL and English, served by the backend at `/app/`)
- Log a seizure: when, how long, what it looked like, fever, ER visit.
- **AI:** write it in your own words ("kal raat 2 minute jhatke aaye, bukhar bhi tha") and the form fills itself. The parent checks it and saves.
- Today's medicines: mark each dose as given, late, missed or vomited.
- Questions: shows only answers the doctor approved. **AI** matches a question in the parent's own words to an approved answer; anything else goes to the doctor.
- **AI:** photo of a prescription slip. Medicines are read from it and sent to the doctor to approve.
- "Seizure happening now" screen with first aid and a 1122 call button.
- Phone number + one-time code login (code sent by SMS from the clinic's Android phone).

**Doctor dashboard** (Next.js)
- Patient list, children with unseen red flags first.
- Per-child timeline: seizures, medicine changes, drips (IV infusions), hospital visits.
- Red-flag rules, e.g. a seizure of 5 minutes or longer, or N seizures in H hours.
- 12-week seizure chart with medicine changes, 30-day dose adherence.
- Change a dose (the only place doses change), answer parents' questions, review slip photos.
- Printable pre-visit summary.

| Message → form* | Question → approved answer | Prescription photo |
|---|---|---|
| ![Seizure form filled from a Roman Urdu message](docs/screenshots/03-ai-fill-form.png) | ![A question matched to an approved answer](docs/screenshots/05-ai-question-match.png) | ![Medicines read from a prescription photo](docs/screenshots/07-ai-slip-reading.png) |

\* This screenshot shows the keyword-rules fallback, used when no Gemini key is set.

| Dashboard | Slip review |
|---|---|
| ![Dashboard timeline with red flag and seizure chart](docs/screenshots/10-dashboard-timeline.png) | ![Doctor reviewing a prescription photo](docs/screenshots/08-dashboard-slip-review.png) |

Both apps have light and dark colours (System, Light or Dark; System follows the phone or laptop). The pre-visit summary always prints in light colours.

![Dashboard timeline in dark mode](docs/screenshots/11-dashboard-dark.png)

All screenshots use made-up demo data. The medicines in the two prescription screenshots are a fixed demo reading, because the screenshots were taken without an AI key.

## How it is built

```mermaid
flowchart LR
  P[Parent app<br/>HTML/JS, Urdu + English] -->|Bearer session| API
  D[Doctor dashboard<br/>Next.js 15, server components] -->|doctor key, server side only| API
  API[FastAPI backend] --> DB[(PostgreSQL)]
  API -->|redacted text, photos| G[Google Gemini<br/>free tier]
  API -.->|no key or AI fails| R[Keyword rules +<br/>local embeddings]
```

| Part | Tech |
|---|---|
| Backend | Python, FastAPI, Pydantic v2, psycopg 3 |
| Database | PostgreSQL (views for timeline and adherence) |
| Doctor dashboard | Next.js 15, React 19, TypeScript |
| Parent app | Plain HTML, CSS, JavaScript, no build step |
| AI | Google Gemini: structured JSON output, vision, embeddings |
| Tests | pytest, 65 tests including a fake Gemini server |

## AI design: where it helps and where it is not allowed

| Feature | AI does | AI never does |
|---|---|---|
| Seizure message → form | Extracts time, duration, type, fever into a fixed JSON schema | Saves anything. The parent reviews the draft; the doctor's rules run on the saved values |
| Question → answer (RAG) | Embeds the question, finds the 3 closest approved answers, picks one or none | Writes an answer. The parent sees the doctor's text word for word |
| Prescription photo | Reads drug, dose and frequency (OD/BD/TDS) | Changes the medicine list. The doctor compares with the photo and approves each item |

Safety measures:
- **Redaction:** names, phone numbers, CNIC and emails are removed before text is sent to the model.
- **Prompt-injection fencing:** parent text is wrapped in markers and marked as data; outputs must match a schema, and impossible values (future times, negative durations) are dropped.
- **Graceful fallback:** with no key, a reached rate limit or any error, the app falls back to keyword rules or sends the item to the doctor, and logs the reason.
- **Unsure means "ask the doctor":** a question is only matched when the model is confident; otherwise it is routed to the doctor.

### Optional: general information while waiting for the doctor

When no approved answer matches, the question goes to the doctor as before. If the clinic
switches on Neuro Care (a separate RAG
service that answers only from CDC, NHS and NINDS pages, with sources), the parent also sees
general information to read while waiting:

- it is clearly labelled as AI-written general information, not the doctor's answer, with its sources;
- the question reaches the doctor first, so a slow or broken Neuro Care never loses it;
- names, phone numbers and ID numbers are removed before the question leaves the backend;
- text that sounds like an emergency gets Neuro Care's fixed 1122 message instead of an AI answer;
- dose questions are refused; only the doctor gives doses.

It is off unless `NEURO_CARE_URL` is set (see `backend/.env.example` and `run-backend.example.bat`).
On Windows, `start.bat` also starts Neuro Care when it is cloned next to this folder (`..\neuro-care`,
or set `NEURO_CARE_DIR`).
Code: `backend/app/ai/neuro_care.py`, endpoint `POST /parent/children/{id}/ai/general-answer`.

## Evaluation

Two test sets in `backend/evals/`: 30 seizure messages (Roman Urdu, Urdu, English,
including negations, ranges and a prompt-injection attempt) and 30 parent questions
(20 covered by an approved answer, 10 not). The key safety number is **wrong answers
shown**, which must stay at 0.

| Measure | Keyword rules (baseline) |
|---|---|
| Seizure messages, every field right | 83% |
| Questions answered or correctly routed | 57% |
| Wrong answers shown | 0 |

The baseline is flattering: its rules were written while looking at these same cases.
Run `python -m evals.run --provider gemini` to score the AI; see
[`backend/evals/README.md`](backend/evals/README.md).

## Run it locally

Needs Python 3.11+, Node 20+, PostgreSQL 16+.

```bash
# 1. Database
createdb clinic
psql -d clinic -f backend/db/schema.sql

# 2. Backend
cd backend
python -m venv .venv && .venv\Scripts\activate      # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
# set DATABASE_URL, DOCTOR_API_KEY, BOT_API_KEY (and optionally GEMINI_API_KEY); see .env.example
uvicorn app.main:app --reload                        # parent app: http://127.0.0.1:8000/app/

# 3. Dashboard (new terminal)
cd dashboard
npm install
copy .env.local.example .env.local                   # same DOCTOR_API_KEY as the backend
npm run dev                                          # http://localhost:3000
```

On Windows, copy `run-backend.example.bat` to `run-backend.bat` and fill in your values.
Then double-click `setup.bat` once (it installs the Python and Node packages, creates the
database and tables, writes `dashboard/.env.local`, and can register your phone number as a
demo parent), and `start.bat` every time after that to start everything. The dashboard runs in
production mode; after a `git pull` its first start takes 1-3 minutes to rebuild. If port 3000 is
taken on your PC, run `setx DASHBOARD_PORT 3005` once and open http://localhost:3005 instead. Details: [`backend/README.md`](backend/README.md),
[`dashboard/README.md`](dashboard/README.md).

Tests (need a throwaway database whose name ends in `_test`):

```bash
cd backend
createdb clinic_test
set TEST_DATABASE_URL=postgresql://postgres:PASSWORD@localhost/clinic_test
pytest
```

## Backups

Double-click `backup.bat` (PostgreSQL must be running). Each run makes a folder such as
`..\clinic-backups\clinic-2026-12-25_1430` next to this project, holding `clinic.dump` (the
whole database) and `uploads\` (the prescription photos). The file is read back before the run
counts as done, the newest 30 backups are kept, and nothing else in that folder is touched.
The database password comes from `run-backend.bat` and is not written anywhere.

- Another place: `setx BACKUP_DIR "D:\clinic-backups"`. A backup on the same drive is lost with
  that drive, so also keep a copy on a USB stick (below).
- Keep more or fewer: `setx BACKUP_KEEP 60`.
- Every day by itself: run `backup.bat /quiet` from Windows Task Scheduler (`/quiet` closes the
  window without waiting for a key).

### Copy to a USB stick

Plug in the USB and double-click `usb-backup.bat`. The first time it asks for the USB's letter
(for example `F:`) and writes `clinic-usb-backup.txt` on it; that file is how the USB is found
later, whatever letter Windows gives it. Backups go to `<USB>:\clinic-backups\`.

- Only backups the USB does not have yet are copied. Each copy is checked byte for byte against
  the original before it gets its real name, so a USB pulled out half way leaves no broken backup.
- Nothing on the USB is ever deleted or overwritten. When it fills up, move old backups off it
  yourself.
- While that USB is plugged in, `backup.bat` (and so the nightly task) also copies to it.
- The backups are not encrypted and hold patient data: keep the USB locked away, and eject it
  ("Safely Remove") before pulling it out.
- An external hard disk instead of a USB stick: run
  `.venv\Scripts\python backend\scripts\copy_backups_to_usb.py --setup F: --allow-fixed` once.

Restore into a **new** database first and check it before you use it:

```bat
createdb -U postgres clinic_restored
pg_restore -U postgres --no-owner -d clinic_restored "..\clinic-backups\clinic-2026-12-25_1430\clinic.dump"
```

Then point `DATABASE_URL` in `run-backend.bat` at `clinic_restored`, and copy the backup's
`uploads\` folder back to `backend\uploads\`.

## Limits (what a real deployment would still need)

- Login codes go by SMS from the clinic's own Android phone (free, see [`backend/README.md`](backend/README.md#login-codes-by-sms-free)); that phone must stay on. A paid SMS or WhatsApp service would be more reliable at scale.
- The doctor side uses a shared API key, not individual logins.
- No hosting, HTTPS or encryption at rest. Backups are local only (see [Backups](#backups)) and are not encrypted.
- On Gemini's free tier, Google may use the data to improve its products, so only demo data should be sent. Real patients would need a paid plan with a data agreement and the clinic's consent.

## License

MIT
