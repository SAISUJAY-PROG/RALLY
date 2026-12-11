# RALLY — Testing

**35 test cases, 35 PASS, 0 FAIL** — plus an automated suite that runs
**28/28 checks** against the seed data and AI Insights logic.

## Test documents

| Document | Link |
| --- | --- |
| Test case report (PDF, in this repo) | [`RALLY_Test_Case_Report.pdf`](../RALLY_Test_Case_Report.pdf) |
| Test case report (Google Drive) | [drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view) |
| Clean test-case list (Markdown) | [`RALLY_Test_Cases.md`](../RALLY_Test_Cases.md) |
| Automated checks | [`tests/run-tests.mjs`](../tests/run-tests.mjs) |

## What the 35 cases cover

- **Authentication & roles:** Member/Coach/Admin/Owner logins, one-tap
  demo buttons, wrong-door rejection, registration (Member/Coach),
  session separation.
- **Member:** dashboard, attendance (17/20 = 85%), schedule, events,
  Club Talk, reviews (average 4.3★), membership plans, payments.
- **Coach:** my sessions, mark attendance, my members, announcements.
- **Admin:** overview stats, members, schedule, events, Club Talk,
  reviews, payments, enquiries, settings, AI Insights.
- **Owner:** revenue, pending payments, growth chart, plan mix,
  AI Insights.
- **Data & sync:** Supabase save/retrieve (`rally_state` upsert + read,
  see [`docs/API.md`](API.md)), localStorage offline fallback,
  SHA-256 password hashing, WhatsApp/Gmail contact actions.
- **UI:** responsive layout, animated hero/GIF/video, infographics,
  no layout breakage on mobile.

Each case in the report lists Description, Expected Result, Actual
Result and Status (all PASS).

## Run the automated suite

```bash
npm install
node tests/run-tests.mjs
# 28 passed, 0 failed
```

The automated checks verify seed-data consistency (attendance maths,
review average, coach experience total, contact numbers), AI Insights
outputs (attendance-risk flags, sentiment split, popular sports/time
slots) and demo-account integrity — the numbers the UI displays.

## Build check

```bash
npm run build
```

Production build must pass before every push; Vercel auto-deploys
`main` to [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app).
