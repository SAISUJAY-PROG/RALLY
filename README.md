<div align="center">

# 🏆 RALLY — Sports Club Management System

**Your Club. Your People. Your Game.**

A centralized platform for sports clubs to manage members, training
schedules, events, attendance, payments and communication — built for the
SEE hackathon at REVA University by Team C3-3.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://rally-sports-club.vercel.app)
[![Tests](https://img.shields.io/badge/Test_Cases-35_PASS-brightgreen)](RALLY_Test_Cases.md)

[🌐 Live Demo](https://rally-sports-club.vercel.app) ·
[🎬 Demo Video](RALLY_Demo_Video.mp4) ·
[🧪 Test Cases](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view) ·
[💼 LinkedIn Post](https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/)

</div>

---

## 📌 About

> **Problem statement:** "Sports clubs need a centralized platform for
> members, training schedules, events, and communication."

Most clubs still juggle paper registers, scattered WhatsApp groups and
spreadsheets. RALLY brings everything into one friendly website with
**four role logins** — Member, Coach/Trainer, Admin and Owner — each with
its own door, dashboard and permissions. Sessions never mix: correct
credentials at the wrong door are rejected with a link to the right page.

## 🌐 Live Demo

| Page | Link |
| --- | --- |
| 🏠 Website | https://rally-sports-club.vercel.app |
| 👤 Member login | https://rally-sports-club.vercel.app/#login |
| 🏋️ Coach / Trainer login | https://rally-sports-club.vercel.app/#coach |
| 🛠️ Admin dashboard | https://rally-sports-club.vercel.app/#admin |
| 👑 Owner login | https://rally-sports-club.vercel.app/#owner |

Deployment is automatic: every push to `main` auto-builds on Vercel and
updates the live site.

## 🎬 Demo Video

| Video | Duration | What it shows |
| --- | --- | --- |
| ▶️ [RALLY_Demo_Video.mp4](RALLY_Demo_Video.mp4) | 3:43 | Project demo with actual website screens — all features, the four user pages, Supabase database saving/retrieving, and test cases passed |
| ▶️ [RALLY_Explainer_Video.mp4](RALLY_Explainer_Video.mp4) | 3:52 | Explainer — problem, market research, feature selection, implementation and testing over real website screens |

## 📸 Screenshots

| Home | Sign In |
| --- | --- |
| ![Home](docs/screenshots/home.jpg) | ![Sign In](docs/screenshots/signin.jpg) |

| Member Dashboard | Events |
| --- | --- |
| ![Member Dashboard](docs/screenshots/member-dashboard.jpg) | ![Events](docs/screenshots/events.jpg) |

| Reviews | Coach |
| --- | --- |
| ![Reviews](docs/screenshots/reviews.jpg) | ![Coach](docs/screenshots/coach.jpg) |

| Admin Console | AI Insights |
| --- | --- |
| ![Admin Console](docs/screenshots/admin.jpg) | ![AI Insights](docs/screenshots/ai-insights.jpg) |

| Owner Analytics | |
| --- | --- |
| ![Owner Analytics](docs/screenshots/owner.jpg) | |

## ✨ Features

- **👥 Four role logins** — Member, Coach/Trainer, Admin and Owner, each
  with its own door, dashboard and one-tap demo button. Registration lets
  you join as Member or Coach/Trainer.
- **📅 Training sessions & attendance** — schedules per sport, coach marks
  attendance, members see their own attendance percentage.
- **🏅 Events & announcements** — tournaments, club events and notices in
  one place.
- **💬 Club Talk** — in-club discussion and communication.
- **⭐ Member reviews** — ratings with a live average shown on the site.
- **💳 Payments & membership plans** — plan tiers, payment status and
  pending-payment tracking for the owner.
- **📩 Enquiries** — visitor enquiries land in the admin console.
- **🤖 AI Insights** — smart, honestly rule-based analytics: attendance-risk
  prediction per member, most-popular sports and busiest time-slot charts,
  review-sentiment summary, and smart recommendations on the member
  dashboard.
- **📱 WhatsApp & Gmail alerts** — ready-made messages you tap to send, so
  bookings and enquiries reach the club directly.
- **🎞️ Rich media home page** — real sports photos, an animated GIF,
  infographics and an actual looping training video.
- **☁️ Supabase sync** — data is saved to and retrieved from Supabase
  (PostgreSQL) through its inbuilt REST API, with an offline local fallback
  and a visible "Supabase connected" status pill.
- **📱 Responsive design** — works on mobile, tablet and desktop.

## 🔍 Market Research

Before writing code, we compared **10 real platforms** — Playo, Hudle,
TeamSnap, SportsEngine, LeagueApps, Spond, Heja, TeamLinkt, Pitchero and
ClubSpark — across **10 common features**.

**What we found:** member management, scheduling, events and payments
appear everywhere. But clear gaps remained:

1. A platform that is **free and built on your own code**
2. **True multi-role logins** (member / coach / admin / owner)
3. **WhatsApp-first communication** suited to Indian clubs
4. **AI attendance insights** for coaches and owners

**Feature selection:** from those gaps we selected multi-role logins,
attendance tracking, payments, WhatsApp alerts and AI Insights — and built
exactly that.

## 🛠️ Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | React 18 + Vite 5 |
| Backend / Database | Supabase (PostgreSQL) with inbuilt REST API |
| Hosting | Vercel (auto-deploy from GitHub on every push) |
| Source control | GitHub |
| Testing | Automated test suite (`tests/`) + 35 documented test cases |

In one line: **Vercel hosts the website, Supabase stores the data and
gives the API.**

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/SAISUJAY-PROG/RALLY.git
cd RALLY

# 2. Install dependencies
npm install

# 3. (Optional) configure Supabase
cp .env.example .env
# then edit .env:
# VITE_SUPABASE_URL=<your Supabase project URL>
# VITE_SUPABASE_ANON_KEY=<your Supabase publishable/anon key>

# 4. Run the dev server
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

> The app ships with built-in Supabase defaults, so it runs without any
> `.env` setup, and it falls back to local data when offline. The
> publishable/anon key is safe in frontend code — Row Level Security
> policies control access. Never put a service-role/secret key in `.env`.

### Other scripts

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

## 🔑 Demo Accounts

Every login page shows all four role doors with one-tap demo buttons.

| Role | Email | Password | Route |
| --- | --- | --- | --- |
| 👤 Member | `member@rally.club` | `member123` | `/#login` |
| 🏋️ Coach / Trainer | `coach@rally.club` | `coach123` | `/#coach` |
| 🛠️ Admin | `admin@rally.club` | `admin123` | `/#admin` |
| 👑 Owner | `owner@rally.club` | `owner123` | `/#owner` |

## 🧪 Testing

- **35 test cases — 35 PASS, 0 FAIL, 0 partial/blocked**
- Automated suite: **28/28 passed** (`node tests/run-tests.mjs`)
- 📄 [Test case report (Google Drive)](https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view)
- 📄 [RALLY_Test_Case_Report.pdf](RALLY_Test_Case_Report.pdf) — full report in this repo
- 📄 [RALLY_Test_Cases.md](RALLY_Test_Cases.md) — clean test-case list

## 📂 Project Structure

```
RALLY/
├── .github/                  # Issue & pull-request templates
├── docs/
│   └── screenshots/          # Website screenshots used in this README
├── public/                   # Static assets (GIF, media)
├── src/                      # React app source
├── tests/                    # Automated test suite
├── RALLY_Demo_Video.mp4      # 3:43 project demo video
├── RALLY_Explainer_Video.mp4 # 3:52 explainer video
├── RALLY_Test_Case_Report.pdf
├── RALLY_Test_Cases.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## 👨‍👩‍👧‍👦 Team C3-3

| Member | SRN |
| --- | --- |
| Safa | R25EJ127 |
| Sahana | R25EJ128 |
| Sai Sujay P | R25EJ129 |
| Saksham | R25EJ130 |

B.Tech Computer Science and Information Technology (CSIT),
REVA University, Bengaluru.

- 💼 LinkedIn post: https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/

## 🤝 Contributing

Contributions are welcome! If you run a club, coach a team, or just love
building — try the demo, star the repo ⭐, raise an issue, or send a pull
request. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and our
[Code of Conduct](CODE_OF_CONDUCT.md) first.

## 📄 License

This project is licensed under the [MIT License](LICENSE).
