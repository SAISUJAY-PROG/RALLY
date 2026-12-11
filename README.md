<div align="center">

# RALLY — Sports Club Management System

**Your Club. Your People. Your Game.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL%20%2B%20REST%20API-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel&logoColor=white)](https://rally-sports-club.vercel.app)
[![Tests](https://img.shields.io/badge/Test%20Cases-35%20PASS-brightgreen)](RALLY_Test_Cases.md)
[![Automated](https://img.shields.io/badge/Automated-28%2F28%20passed-success)](tests/run-tests.mjs)

**RALLY** is a centralized platform for sports clubs to manage members,
training schedules, events, attendance, payments and communication — built
for the SEE hackathon at [REVA University](https://www.reva.edu.in) by
Team C3-3. It replaces paper registers, scattered WhatsApp groups and
spreadsheets with one website where **Member, Coach/Trainer, Admin and
Owner** each get their own login door, dashboard and permissions.

**Live Demo:** [https://rally-sports-club.vercel.app](https://rally-sports-club.vercel.app)

[Live Website](https://rally-sports-club.vercel.app) ·
[Demo Video](https://drive.google.com/file/d/1YoPpt7GPjTWeBIK2ZJ-WfBeQk9xlwrMG/view?usp=sharing) ·
[Test Cases](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view) ·
[LinkedIn Post](https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/) ·
[Contributing](CONTRIBUTING.md)

</div>

---

## Table of Contents

- [Quick Links](#quick-links)
- [About](#about)
- [Live Demo](#live-demo)
- [Demo Video](#demo-video)
- [Screenshots](#screenshots)
- [Features](#features)
- [AI Insights Summary](#ai-insights-summary)
- [Market Research](#market-research)
- [Architecture and Database](#architecture-and-database)
- [Tech Stack](#tech-stack)
- [Setup Steps](#setup-steps)
- [Demo Accounts](#demo-accounts)
- [Test Summary](#test-summary)
- [Project Structure](#project-structure)
- [Team](#team)
- [How to Contribute](#how-to-contribute)
- [License](#license)
- [Photo Credits](#photo-credits)
- [Acknowledgements](#acknowledgements)

---

## Quick Links

| What | Link |
| --- | --- |
| 🌐 Live website | [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app) |
| 👤 Member login | [/#login](https://rally-sports-club.vercel.app/#login) |
| 🏋️ Coach / Trainer login | [/#coach](https://rally-sports-club.vercel.app/#coach) |
| 🛠️ Admin dashboard | [/#admin](https://rally-sports-club.vercel.app/#admin) |
| 👑 Owner login | [/#owner](https://rally-sports-club.vercel.app/#owner) |
| 💻 GitHub repository | [github.com/SAISUJAY-PROG/RALLY](https://github.com/SAISUJAY-PROG/RALLY) |
| 🎬 Demo video (3:43) | [Watch demo video](https://drive.google.com/file/d/1YoPpt7GPjTWeBIK2ZJ-WfBeQk9xlwrMG/view?usp=sharing) |
| 🎞️ Explainer video (3:52) | [Watch explainer video](https://drive.google.com/file/d/1LfyD-RcjSrV3tm4BzG3dkpZti8AfN2Cg/view?usp=sharing) |
| 💼 LinkedIn post | [linkedin.com/feed/update/urn:li:activity:7537156943891763200](https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/) |
| 🧪 Test cases (Drive) | [35 test cases, all PASS](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view) |
| 📄 Test case report (PDF) | [RALLY_Test_Case_Report.pdf](RALLY_Test_Case_Report.pdf) |
| 📋 Test case list | [RALLY_Test_Cases.md](RALLY_Test_Cases.md) |
| 📊 Competitor comparison | [docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx](docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx) |
| 🗄️ Supabase schema | [supabase/schema.sql](supabase/schema.sql) |
| 🛠️ Supabase setup guide | [supabase/README.md](supabase/README.md) |
| 🌱 Seed notes | [supabase/seed.sql](supabase/seed.sql) |
| 🏗️ Architecture | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| 🔌 API reference | [docs/API.md](docs/API.md) |
| ✅ Testing guide | [docs/TESTING.md](docs/TESTING.md) |
| 🤝 Contributing guide | [CONTRIBUTING.md](CONTRIBUTING.md) |
| 📜 Code of Conduct | [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) |
| 📄 License | [MIT License](LICENSE) |

---

## About

> **Problem statement:** "Sports clubs need a centralized platform for
> members, training schedules, events, and communication."

Most clubs still juggle paper registers, scattered WhatsApp groups and
spreadsheets. Attendance lives in a notebook, payments in a chat thread,
and announcements get lost. RALLY brings all of it into one friendly
website:

- **Four role logins** — [Member](https://rally-sports-club.vercel.app/#login),
  [Coach/Trainer](https://rally-sports-club.vercel.app/#coach),
  [Admin](https://rally-sports-club.vercel.app/#admin) and
  [Owner](https://rally-sports-club.vercel.app/#owner) — each with its own
  door, dashboard and permissions. Sessions never mix: correct credentials
  at the wrong door are rejected with a link to the right page.
- **One source of truth** — members, sessions, attendance, events, reviews,
  payments and enquiries in a single
  [Supabase](https://supabase.com) PostgreSQL-backed store, synced through
  its inbuilt REST API (see [Architecture and Database](#architecture-and-database)).
- **Honest, believable numbers** — seeded demo data is internally
  consistent (attendance 17/20 = 85%, reviews average exactly 4.3★,
  coach experience sums to 22 years) and every contact action routes to the
  club's real WhatsApp/email.

---

## Live Demo

| Page | Route | Link |
| --- | --- | --- |
| 🏠 Home | `/` | [Open](https://rally-sports-club.vercel.app) |
| 👤 Member login | `/#login` | [Open](https://rally-sports-club.vercel.app/#login) |
| 🏋️ Coach / Trainer login | `/#coach` | [Open](https://rally-sports-club.vercel.app/#coach) |
| 🛠️ Admin dashboard | `/#admin` | [Open](https://rally-sports-club.vercel.app/#admin) |
| 👑 Owner login | `/#owner` | [Open](https://rally-sports-club.vercel.app/#owner) |

Deployment is automatic: every push to
[`main`](https://github.com/SAISUJAY-PROG/RALLY/tree/main) auto-builds on
[Vercel](https://vercel.com) and updates the
[live site](https://rally-sports-club.vercel.app). Demo credentials for all
four roles are in [Demo Accounts](#demo-accounts).

---

## Demo Video

Videos are hosted as links (not stored in this repository):

- **Demo video (3:43):** [Watch demo video](https://drive.google.com/file/d/1YoPpt7GPjTWeBIK2ZJ-WfBeQk9xlwrMG/view?usp=sharing)
  — project demo showing all implemented features with actual website
  screens: the four user pages (Member / Coach / Admin / Owner),
  [Supabase](https://supabase.com) database saving and retrieving, and
  [test cases passed](#test-summary).
- **Explainer video (3:52):** [Watch explainer video](https://drive.google.com/file/d/1LfyD-RcjSrV3tm4BzG3dkpZti8AfN2Cg/view?usp=sharing)
  — problem, [market research](#market-research), feature selection,
  implementation and testing, explained over real website screens.

---

## Screenshots

### Home Page

![RALLY Home Page](docs/screenshots/home.jpg)

Live route: [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app)

### Sign In — Four Role Doors

![RALLY Sign In](docs/screenshots/signin.jpg)

Live route: [/#login](https://rally-sports-club.vercel.app/#login)

### Member Dashboard

![RALLY Member Dashboard](docs/screenshots/member-dashboard.jpg)

Live route: [/#login](https://rally-sports-club.vercel.app/#login)
(demo member account in [Demo Accounts](#demo-accounts))

### Events

![RALLY Events](docs/screenshots/events.jpg)

Live route: [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app)

### Member Reviews

![RALLY Reviews](docs/screenshots/reviews.jpg)

Live route: [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app)

### Coach / Trainer Page

![RALLY Coach Page](docs/screenshots/coach.jpg)

Live route: [/#coach](https://rally-sports-club.vercel.app/#coach)

### Admin Console

![RALLY Admin Console](docs/screenshots/admin.jpg)

Live route: [/#admin](https://rally-sports-club.vercel.app/#admin)

### AI Insights

![RALLY AI Insights](docs/screenshots/ai-insights.jpg)

Live route: [/#admin](https://rally-sports-club.vercel.app/#admin)
(also on the [Owner page](https://rally-sports-club.vercel.app/#owner))

### Owner Analytics

![RALLY Owner Analytics](docs/screenshots/owner.jpg)

Live route: [/#owner](https://rally-sports-club.vercel.app/#owner)

---

## Features

- **👥 Four Role Logins & Access Control:** Separate doors and dashboards
  for [Member](https://rally-sports-club.vercel.app/#login),
  [Coach/Trainer](https://rally-sports-club.vercel.app/#coach),
  [Admin](https://rally-sports-club.vercel.app/#admin) and
  [Owner](https://rally-sports-club.vercel.app/#owner), each with a one-tap
  demo button. Registration lets you join as Member or Coach/Trainer.
  Wrong-door logins are rejected and redirected to the correct page, and
  role sessions never mix.
- **📅 Training Sessions & Attendance:** Schedules per sport
  (Football, Cricket, Badminton, Basketball, Athletics, Swimming), coaches
  mark attendance from the [Coach page](https://rally-sports-club.vercel.app/#coach),
  and members see their own attendance percentage on the
  [Member dashboard](https://rally-sports-club.vercel.app/#login)
  (demo member: 17/20 sessions = **85%**; club: 74/92 = **80%**).
- **🏅 Events & Announcements:** Tournaments, club events and notices in
  one place, with member registrations tracked per event — see the
  [Events screenshot](#events).
- **💬 Club Talk:** In-club discussion board so communication lives inside
  the club platform instead of scattered chat groups.
- **⭐ Member Reviews:** 1–5 star reviews with a live average
  (**4.3★** from 10 reviews: six 5★, two 4★, one 3★, one 2★) shown on the
  [Reviews page](#member-reviews) and summarised in
  [AI Insights](#ai-insights-summary).
- **💳 Payments & Membership Plans:** Plan tiers, payment status and
  pending-payment tracking, with revenue and plan-mix analytics on the
  [Owner page](https://rally-sports-club.vercel.app/#owner).
- **📩 Enquiries:** Visitor enquiries land directly in the
  [Admin console](https://rally-sports-club.vercel.app/#admin) for follow-up.
- **🤖 AI Insights:** Attendance-risk prediction per member, most-popular
  sports and busiest time-slot charts, review-sentiment summary and smart
  recommendations — detailed in [AI Insights Summary](#ai-insights-summary).
- **📱 WhatsApp & Gmail Alerts:** Ready-made messages you tap to send, so
  bookings and enquiries reach the club directly. Every WhatsApp button
  routes to the club's real number and every mail action to the club's real
  email — no fake contact details anywhere.
- **🎞️ Rich Media Home Page:** Real sports photos, an animated GIF
  ([`public/rally-motion.gif`](public/rally-motion.gif)), infographics and
  an actual looping training video on the
  [home page](https://rally-sports-club.vercel.app) — see
  [Photo Credits](#photo-credits).
- **☁️ Supabase Sync:** Data is saved to and retrieved from
  [Supabase](https://supabase.com) (PostgreSQL) through its inbuilt REST
  API, with an offline local fallback and a visible "Supabase connected"
  status pill — see [Architecture and Database](#architecture-and-database).
- **🔐 Hashed Passwords:** Passwords are stored as
  [SHA-256](https://en.wikipedia.org/wiki/SHA-2) hashes, never in plain
  text (verified by the [automated test suite](tests/run-tests.mjs)).
- **📱 Responsive Design:** Animated pastel theme with hover lift/shadow
  and scroll-in animations, wrapping cleanly on mobile, tablet and desktop.

---

## AI Insights Summary

RALLY's AI Insights are **honestly rule-based analytics** computed live from
club data in [`src/lib/insights.js`](src/lib/insights.js) — no black-box
claims. Available on the [Admin](https://rally-sports-club.vercel.app/#admin)
and [Owner](https://rally-sports-club.vercel.app/#owner) pages, with smart
recommendations on the member dashboard:

- **Attendance-risk prediction:** every member is scored and ranked
  (High / Medium / Low risk) from their attendance pattern, so coaches can
  follow up before a member drops out. In the demo data the paused member
  is correctly flagged 🔴 High risk.
- **Popularity analytics:** most-registered sports and busiest time slots,
  shown as animated charts.
- **Review sentiment:** positive / neutral / negative split of member
  reviews — demo data: **80% positive** (8/10), average **4.3★**.
- **Smart recommendations:** up to 3 sessions suggested per member that
  they are not already registered for, each with a stated reason.
- **Owner analytics:** revenue from paid payments, pending count/amount,
  plan mix and club attendance (**80%** rounded; demo member 17/20 = **85%**).

Every number above is checked by the
[automated test suite](tests/run-tests.mjs) — see [Test Summary](#test-summary).

---

## Market Research

Before writing code, we compared **10 real platforms** across **10 common
features** (tick / cross / partial). Full sheet:
[docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx](docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx).

| Platform | Website |
| --- | --- |
| Playo | [playo.co](https://playo.co) |
| Hudle | [hudle.in](https://hudle.in) |
| TeamSnap | [teamsnap.com](https://www.teamsnap.com) |
| SportsEngine | [sportsengine.com](https://www.sportsengine.com) |
| LeagueApps | [leagueapps.com](https://leagueapps.com) |
| Spond | [spond.com](https://spond.com) |
| Heja | [heja.io](https://heja.io) |
| TeamLinkt | [teamlinkt.com](https://teamlinkt.com) |
| Pitchero | [pitchero.com](https://www.pitchero.com) |
| ClubSpark | [clubspark.com](https://clubspark.com) |

**What we found:** member management, scheduling, events and payments are
present in some form everywhere. But clear gaps remained:

1. A platform that is **free and built on your own code** — the club owns
   the source ([MIT License](LICENSE)).
2. **True multi-role logins** — [Member / Coach / Admin / Owner](#demo-accounts)
   doors with sessions that never mix.
3. **WhatsApp-first communication** suited to Indian clubs
   (tap-to-send alerts, see [Features](#features)).
4. **AI attendance insights** for coaches and owners
   (see [AI Insights Summary](#ai-insights-summary)).

**Feature selection:** from those gaps we selected multi-role logins,
attendance tracking, payments, WhatsApp alerts and AI Insights — and built
exactly that. Each feature alone may exist somewhere in partial form; none
of the compared platforms combines all five for one club.

---

## Architecture and Database

```
Browser (React + Vite SPA on Vercel)
        │  HTTPS
        ▼
Supabase inbuilt REST API  ──►  PostgreSQL (public.rally_state)
        │
        └── offline / unreachable ──► localStorage fallback (rally-db-v6)
```

- **Frontend:** [React 18](https://react.dev) single-page app built with
  [Vite 5](https://vitejs.dev) — source in [`src/`](src), pages in
  [`src/pages/`](src/pages), shared UI in [`src/components/`](src/components).
- **Backend / Database:** [Supabase](https://supabase.com)
  [PostgreSQL](https://www.postgresql.org). The app state syncs to the
  `public.rally_state` table (`id`, `data` jsonb, `updated_at`) through
  Supabase's **inbuilt REST API** using
  [`@supabase/supabase-js`](https://supabase.com/docs/reference/javascript)
  ([`src/lib/supabase.js`](src/lib/supabase.js)) — saving and retrieving
  club data with a visible "Supabase connected" status pill. Schema:
  [`supabase/schema.sql`](supabase/schema.sql) · seed notes:
  [`supabase/seed.sql`](supabase/seed.sql) · setup guide:
  [`supabase/README.md`](supabase/README.md) · endpoints:
  [`docs/API.md`](docs/API.md) · full design:
  [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).
- **Offline fallback:** if Supabase is unreachable, the app keeps working
  from `localStorage` (`rally-db-v6`) and syncs again when back online
  ([`src/lib/store.jsx`](src/lib/store.jsx)).
- **Passwords:** stored as [SHA-256](https://en.wikipedia.org/wiki/SHA-2)
  hashes ([`src/lib/password.js`](src/lib/password.js)), never plain text.
- **Hosting:** [Vercel](https://vercel.com) — every push to
  [`main`](https://github.com/SAISUJAY-PROG/RALLY/tree/main) auto-deploys to
  [rally-sports-club.vercel.app](https://rally-sports-club.vercel.app).

In one line: **Vercel hosts the website, Supabase stores the data and
gives the API.**

---

## Tech Stack

| Layer | Technology | Link |
| --- | --- | --- |
| Frontend framework | React 18 | [react.dev](https://react.dev) |
| Build tool | Vite 5 | [vitejs.dev](https://vitejs.dev) |
| Backend / Database | Supabase (PostgreSQL + inbuilt REST API) | [supabase.com](https://supabase.com) |
| Database engine | PostgreSQL | [postgresql.org](https://www.postgresql.org) |
| Hosting / Deployment | Vercel (auto-deploy from GitHub) | [vercel.com](https://vercel.com) |
| Source control | GitHub | [github.com/SAISUJAY-PROG/RALLY](https://github.com/SAISUJAY-PROG/RALLY) |
| Testing | Node automated suite + 35 documented cases | [tests/run-tests.mjs](tests/run-tests.mjs) |
| Photos / Video | Unsplash / Pexels (sample imagery) | [Photo Credits](#photo-credits) |

---

## Setup Steps

1. **Clone the repository and install dependencies:**

   ```bash
   git clone https://github.com/SAISUJAY-PROG/RALLY.git
   cd RALLY
   npm install
   ```

   Requires [Node.js](https://nodejs.org) 18+ and npm.

2. **Configure environment variables (optional):**

   ```bash
   cp .env.example .env
   ```

   Required variables (see [`.env.example`](.env.example)):

   - `VITE_SUPABASE_URL` — your [Supabase](https://supabase.com) project URL
   - `VITE_SUPABASE_ANON_KEY` — your Supabase publishable/anon key

   To use your own Supabase project, first run
   [`supabase/schema.sql`](supabase/schema.sql) in the Dashboard SQL
   Editor — full steps in [`supabase/README.md`](supabase/README.md)
   (seed notes: [`supabase/seed.sql`](supabase/seed.sql)).
   >
   > The app ships with built-in Supabase defaults, so it runs without any
   > `.env` setup, and falls back to local data when offline. The
   > publishable/anon key is safe in frontend code — Row Level Security
   > policies control access. Never put a service-role/secret key in `.env`.

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open the URL [Vite](https://vitejs.dev) prints
   (usually [http://localhost:5173](http://localhost:5173)) and sign in with
   a [demo account](#demo-accounts).

4. **Production build / preview:**

   ```bash
   npm run build    # production build into dist/
   npm run preview  # preview the production build locally
   ```

5. **Deploy:** import the repo into [Vercel](https://vercel.com) — pushes to
   `main` then auto-deploy, exactly like the
   [live site](https://rally-sports-club.vercel.app).

---

## Demo Accounts

Every login page shows all four role doors with one-tap demo buttons.
Try them on the [live site](https://rally-sports-club.vercel.app):

| Role | Email | Password | Live Route |
| --- | --- | --- | --- |
| 👤 Member | `member@rally.club` | `member123` | [/#login](https://rally-sports-club.vercel.app/#login) |
| 🏋️ Coach / Trainer | `coach@rally.club` | `coach123` | [/#coach](https://rally-sports-club.vercel.app/#coach) |
| 🛠️ Admin | `admin@rally.club` | `admin123` | [/#admin](https://rally-sports-club.vercel.app/#admin) |
| 👑 Owner | `owner@rally.club` | `owner123` | [/#owner](https://rally-sports-club.vercel.app/#owner) |

---

## Test Summary

**35 documented test cases — 35 PASS, 0 FAIL, 0 partial/blocked**, plus an
automated suite of **28/28 passed**.

- 📄 Full report (Google Drive):
  [Test cases — 35 PASS](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view)
- 📄 Report PDF in this repo: [RALLY_Test_Case_Report.pdf](RALLY_Test_Case_Report.pdf)
- 📋 Clean test-case list: [RALLY_Test_Cases.md](RALLY_Test_Cases.md)
- 🤖 Automated suite: [`tests/run-tests.mjs`](tests/run-tests.mjs)

Run the automated checks:

```bash
node tests/run-tests.mjs
# 28 passed, 0 failed
```

The automated suite covers:

1. **Role accounts** — Member/Coach/Admin/Owner accounts exist with
   SHA-256 hashed passwords; no plain-text passwords stored.
2. **Honest numbers** — Sai attendance 17/20 = 85%, club 74/92,
   reviews average exactly 4.3★, coach experience sums to 22 years,
   six sports with coaches, WhatsApp/Gmail route only to the club's
   real contacts.
3. **AI Insights logic** — risk ranking covers all members and flags the
   paused member High; popularity lists sports and time slots; sentiment
   counts add up (80% positive); recommendations exclude already-registered
   sessions and always give a reason.
4. **Owner analytics** — revenue equals paid-payments sum, pending tracked,
   plan mix covers members with plans, club attendance 80% rounded.
5. **Data integrity** — sessions and events reference real members;
   coach sessions exist for the coach login.

Manual cases additionally verify the live
[Vercel site](https://rally-sports-club.vercel.app), media loading
(looping video/GIF/infographics/photos), database saving/retrieving and
the [demo video](#demo-video).

---

## Project Structure

Every file in the repository, linked — click any file to open it on GitHub.

### Root files

| File | What it is |
| --- | --- |
| [`.env.example`](.env.example) | Supabase env template (URL + publishable/anon key) |
| [`.gitignore`](.gitignore) | Ignored files (node_modules, dist, .env) |
| [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) | Community code of conduct |
| [`CONTRIBUTING.md`](CONTRIBUTING.md) | How to contribute (fork, branch, PR) |
| [`LICENSE`](LICENSE) | MIT License |
| [`RALLY_Test_Case_Report.pdf`](RALLY_Test_Case_Report.pdf) | Test case report — 35 cases, all PASS (PDF) |
| [`RALLY_Test_Cases.md`](RALLY_Test_Cases.md) | Clean test-case list — 35 cases, all PASS |
| [`README.md`](README.md) | This file |
| [`index.html`](index.html) | Vite entry HTML |
| [`package-lock.json`](package-lock.json) | Locked dependency versions |
| [`package.json`](package.json) | Dependencies and scripts (dev/build/preview) |
| [`vite.config.js`](vite.config.js) | Vite build configuration |

### `supabase/` — database

| File | What it is |
| --- | --- |
| [`supabase/README.md`](supabase/README.md) | Supabase setup guide (dashboard SQL editor, env vars) |
| [`supabase/schema.sql`](supabase/schema.sql) | Database schema — rally_state table + RLS demo policies |
| [`supabase/seed.sql`](supabase/seed.sql) | Seed notes — demo data, reset and inspect queries |

### `docs/` — documentation & screenshots

| File | What it is |
| --- | --- |
| [`docs/API.md`](docs/API.md) | Supabase REST API endpoints used |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Architecture, layers and data flow |
| [`docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx`](docs/RALLY_Competitor_Tick_Cross_Comparison.xlsx) | Competitor tick/cross comparison (10 platforms × 10 features) |
| [`docs/TESTING.md`](docs/TESTING.md) | Testing guide — report, Drive link, automated suite |
| [`docs/screenshots/admin.jpg`](docs/screenshots/admin.jpg) | Screenshot — Admin console |
| [`docs/screenshots/ai-insights.jpg`](docs/screenshots/ai-insights.jpg) | Screenshot — AI Insights |
| [`docs/screenshots/coach.jpg`](docs/screenshots/coach.jpg) | Screenshot — Coach page |
| [`docs/screenshots/events.jpg`](docs/screenshots/events.jpg) | Screenshot — Events |
| [`docs/screenshots/home.jpg`](docs/screenshots/home.jpg) | Screenshot — Home page |
| [`docs/screenshots/member-dashboard.jpg`](docs/screenshots/member-dashboard.jpg) | Screenshot — Member dashboard |
| [`docs/screenshots/owner.jpg`](docs/screenshots/owner.jpg) | Screenshot — Owner analytics |
| [`docs/screenshots/reviews.jpg`](docs/screenshots/reviews.jpg) | Screenshot — Member reviews |
| [`docs/screenshots/signin.jpg`](docs/screenshots/signin.jpg) | Screenshot — Sign in, four role doors |

### `src/` — app shell & styles

| File | What it is |
| --- | --- |
| [`src/App.jsx`](src/App.jsx) | App shell, hash routing, role guards |
| [`src/main.jsx`](src/main.jsx) | React entry point |
| [`src/styles.css`](src/styles.css) | Theme, animations, responsive styles |

### `src/pages/` — pages

| File | What it is |
| --- | --- |
| [`src/pages/Admin.jsx`](src/pages/Admin.jsx) | Admin console page |
| [`src/pages/Announcements.jsx`](src/pages/Announcements.jsx) | Club Talk announcements page |
| [`src/pages/Auth.jsx`](src/pages/Auth.jsx) | Member sign in / register page |
| [`src/pages/Coach.jsx`](src/pages/Coach.jsx) | Coach dashboard page |
| [`src/pages/Coaches.jsx`](src/pages/Coaches.jsx) | Coaches directory page |
| [`src/pages/Contact.jsx`](src/pages/Contact.jsx) | Contact page |
| [`src/pages/Dashboard.jsx`](src/pages/Dashboard.jsx) | Member dashboard page |
| [`src/pages/Events.jsx`](src/pages/Events.jsx) | Events page |
| [`src/pages/Landing.jsx`](src/pages/Landing.jsx) | Home / landing page |
| [`src/pages/Members.jsx`](src/pages/Members.jsx) | Members page |
| [`src/pages/Membership.jsx`](src/pages/Membership.jsx) | Membership plans page |
| [`src/pages/Owner.jsx`](src/pages/Owner.jsx) | Owner analytics page |
| [`src/pages/Profile.jsx`](src/pages/Profile.jsx) | Member profile page |
| [`src/pages/Reviews.jsx`](src/pages/Reviews.jsx) | Reviews page |
| [`src/pages/Schedule.jsx`](src/pages/Schedule.jsx) | Training schedule page |

### `src/components/` — shared UI

| File | What it is |
| --- | --- |
| [`src/components/Insights.jsx`](src/components/Insights.jsx) | AI Insights panels (Admin + Owner) |
| [`src/components/Layout.jsx`](src/components/Layout.jsx) | Navbar, footer, page layout |
| [`src/components/RoleLogin.jsx`](src/components/RoleLogin.jsx) | Shared role-login door component |
| [`src/components/cards.jsx`](src/components/cards.jsx) | Card components (coach/event/review…) |
| [`src/components/forms.jsx`](src/components/forms.jsx) | Form components |
| [`src/components/sections.jsx`](src/components/sections.jsx) | Landing-page sections |
| [`src/components/ui.jsx`](src/components/ui.jsx) | Shared UI primitives |

### `src/lib/` — store, seed, Supabase, insights

| File | What it is |
| --- | --- |
| [`src/lib/insights.js`](src/lib/insights.js) | AI Insights logic (rule-based analytics) |
| [`src/lib/password.js`](src/lib/password.js) | SHA-256 password hashing |
| [`src/lib/seed.js`](src/lib/seed.js) | Seed demo data + DB_VERSION |
| [`src/lib/store.jsx`](src/lib/store.jsx) | State store + Supabase sync + localStorage fallback |
| [`src/lib/supabase.js`](src/lib/supabase.js) | Supabase client (URL + publishable key) |

### `public/` — static assets

| File | What it is |
| --- | --- |
| [`public/favicon.svg`](public/favicon.svg) | Site favicon |
| [`public/rally-motion.gif`](public/rally-motion.gif) | Animated GIF shown on the website |

### `tests/` — automated checks

| File | What it is |
| --- | --- |
| [`tests/run-tests.mjs`](tests/run-tests.mjs) | Automated checks (28/28) |

### `.github/` — issue & PR templates

| File | What it is |
| --- | --- |
| [`.github/ISSUE_TEMPLATE/bug_report.md`](.github/ISSUE_TEMPLATE/bug_report.md) | Bug report template |
| [`.github/ISSUE_TEMPLATE/feature_request.md`](.github/ISSUE_TEMPLATE/feature_request.md) | Feature request template |
| [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md) | Pull request template |

Browse folders on GitHub: [`src/`](src) · [`src/pages/`](src/pages) · [`src/components/`](src/components) · [`src/lib/`](src/lib) · [`supabase/`](supabase) · [`docs/`](docs) · [`docs/screenshots/`](docs/screenshots) · [`public/`](public) · [`tests/`](tests) · [`.github/`](.github)

---
## Team

**Team C3-3** — B.Tech Computer Science and Information Technology (CSIT),
[REVA University](https://www.reva.edu.in), Bengaluru. SEE hackathon project:
*Sports Club Management System*.

| Member | SRN | Links |
| --- | --- | --- |
| Safa | R25EJ127 | — |
| Sahana | R25EJ128 | — |
| Sai Sujay P | R25EJ129 | [GitHub](https://github.com/SAISUJAY-PROG) · [LinkedIn](https://www.linkedin.com/in/saisujay-p/) |
| Saksham | R25EJ130 | — |

Project post on LinkedIn (demo video + tags):
[linkedin.com/feed/update/urn:li:activity:7537156943891763200](https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/)

---

## How to Contribute

Contributions are welcome! If you run a club, coach a team, or just love
building — try the [live demo](https://rally-sports-club.vercel.app),
star the repo ⭐, raise an issue, or send a pull request.

- 🐛 Found a bug? [Open a bug report](https://github.com/SAISUJAY-PROG/RALLY/issues/new?template=bug_report.md)
- 💡 Have an idea? [Open a feature request](https://github.com/SAISUJAY-PROG/RALLY/issues/new?template=feature_request.md)
- 🌱 New here? Look for
  [`good first issue`](https://github.com/SAISUJAY-PROG/RALLY/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22)
  and
  [`help wanted`](https://github.com/SAISUJAY-PROG/RALLY/issues?q=is%3Aissue+is%3Aopen+label%3A%22help+wanted%22)
  issues.
- 📖 Read the [Contributing Guide](CONTRIBUTING.md) before your first PR.
- 🤝 Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).

---

## License

This project is licensed under the [MIT License](LICENSE) — free to use,
copy and build on, which is exactly the gap our
[market research](#market-research) found: a club platform that is free
and built on your own code.

---

## Photo Credits

Sample imagery used on the [home page](https://rally-sports-club.vercel.app)
and in [screenshots](#screenshots):

- 📷 Sports photos: [Unsplash](https://unsplash.com)
  (Football, Cricket, Badminton, Basketball, Athletics, Swimming)
- 🎞️ Looping training video: [Pexels](https://www.pexels.com)
  ([video file](https://videos.pexels.com/video-files/6077710/6077710-hd_1280_720_25fps.mp4))
- 🎬 Animated GIF: [`public/rally-motion.gif`](public/rally-motion.gif)

---

## Acknowledgements

- 🙏 **Kasi Vishwanath J sir** — our teacher and guide for the SEE hackathon.
- 🎓 [REVA University](https://www.reva.edu.in), Bengaluru — B.Tech CSIT.
- 👨‍👩‍👧‍👦 Team C3-3 — Safa, Sahana, Sai and Saksham (see [Team](#team)).
- 🛠️ Built with [React](https://react.dev), [Vite](https://vitejs.dev),
  [Supabase](https://supabase.com) and [Vercel](https://vercel.com).

<div align="center">

**[⬆ Back to top](#table-of-contents)** ·
[Live Demo](https://rally-sports-club.vercel.app) ·
[Demo Video](https://drive.google.com/file/d/1YoPpt7GPjTWeBIK2ZJ-WfBeQk9xlwrMG/view?usp=sharing) ·
[Test Cases](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view)

</div>
