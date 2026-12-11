# RALLY — Your Club, Your People, Your Game

A centralized sports club management platform for the hackathon problem statement:

> "Sports clubs need a centralized platform for members, training schedules, events, and communication."

RALLY gives a sports club one friendly home for its **members, training
schedules, events/tournaments, announcements, discussion, notifications and
attendance**. Four role logins, each with its own door and dashboard:
**Member** (main website), **Coach/Trainer** (own sessions and attendance),
**Admin** (separate Admin webpage running the whole club) and **Owner**
(revenue, growth and AI Insights).

## Live links (use these for the demo)

- **Live website (Vercel):** https://rally-sports-club.vercel.app
- **Member login (direct):** https://rally-sports-club.vercel.app/#login
- **Coach / Trainer login (direct):** https://rally-sports-club.vercel.app/#coach
- **Admin Dashboard (direct):** https://rally-sports-club.vercel.app/#admin
- **Owner login (direct):** https://rally-sports-club.vercel.app/#owner
- **Demo video:** `RALLY_Demo_Video.mp4` in this repo · **Explainer video:** `RALLY_Explainer_Video.mp4`
- **Contribute:** see `CONTRIBUTING.md` — forks and pull requests welcome!
- **Source code (GitHub):** https://github.com/SAISUJAY-PROG/RALLY
- **Test cases:** https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view (35 test cases, all PASS) · also `RALLY_Test_Case_Report.pdf` in this folder
  (one sheet per exam role, demo order 4 Problem → 2 Demo → 3 Testing → 1 Viva)

Deployment: Vercel is connected to the GitHub repo — every push to the
`main` branch auto-builds (`npm run build`) and updates the live site.
No manual upload is needed.

## Run it locally (VS Code)

Open this `RALLY` folder in Visual Studio Code, open the integrated terminal
(`` Ctrl + ` ``), then run:

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually **http://localhost:5173**) in your browser.

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

Requirements: Node.js 18+ and npm. No other setup is needed — the Supabase
connection has built-in defaults (see the Supabase section below), and the
app falls back to local data if you are offline.

## Demo accounts — four role logins (Member / Coach / Admin / Owner)

**Member website** (Get Started / Login): members only.

| Who | Email | Password |
| --- | --- | --- |
| Club Member (Sai Sujay) | `member@rally.club` | `member123` |

**Admin webpage** (direct link https://rally-sports-club.vercel.app/#admin,
landing-page footer → **Admin Login**, or "Are you the admin? Open Admin
page" on the member sign-in page): admin only, with its
own console to see and manage members, schedule, events, Club Talk,
reviews, payments, enquiries and club settings.

| Who | Email | Password |
| --- | --- | --- |
| Admin | `admin@rally.club` | `admin123` |

**Coach / Trainer page** (/#coach): own sessions, mark attendance, my
members, post announcements.

| Who | Email | Password |
| --- | --- | --- |
| Coach (Ravi Shankar, Football) | `coach@rally.club` | `coach123` |

**Owner page** (/#owner): revenue, member growth, plan mix and AI Insights.

| Who | Email | Password |
| --- | --- | --- |
| Club Owner | `owner@rally.club` | `owner123` |

Every login page shows all four role doors with one-tap demo buttons.
Sessions are kept apart on purpose: correct credentials at the wrong door
are rejected with a link to the right page. Registration lets you join as
**Member or Coach/Trainer**.

## What is implemented

- **Landing page** — startup-style hero ("Everything your club needs. All in one
  place."), features, how-it-works, sports showcase, call-to-action and footer.
- **Member authentication** — login, registration and forgot-password with
  validation, a one-tap member demo account and a login-alert window.
- **Four role logins** — Member, Coach/Trainer (my sessions, attendance
  marking, my members, announcements), Admin (full console) and Owner
  (revenue/growth analytics), each with its own door and dashboard.
- **AI Insights (smart rule-based analytics)** — attendance-risk prediction
  per member, most-popular sports/time-slot charts, review sentiment
  summary, and smart session recommendations on the member dashboard.
  Animated SVG infographic charts; honest rules, not fake ML claims.
- **Photos, GIF & infographics** — realistic sports photography gallery,
  animated stats/infographic bands and role cards on the landing page.
- **Separate Admin webpage** — its own admin login and console (Overview,
  Members, Schedule, Events, Club Talk, Reviews, Payments, Enquiries,
  Club Settings) with stats, recent activity, quick actions and a
  notification bell. Reached from the landing footer (**Admin Login**) or
  the member sign-in page; admin and member sessions never mix.
- **Member dashboard** — personalised welcome, my sessions, upcoming events,
  announcements, attendance summary and registered sports.
- **Training schedule** — calendar (month grid) and list views, sport/date/search
  filters, member register/cancel with capacity tracking, admin
  create/edit/delete, and an admin attendance-marking panel.
- **Events & tournaments** — visual cards with date blocks and live slot counts,
  upcoming vs past tabs, register/cancel, admin create/edit/delete with
  registration lists.
- **Member directory** — initials avatars, sports, status, membership plan, join
  date, search, sport/status filters, sorting, admin add/edit/remove.
- **Club Talk (communication)** — admin announcements feed (publish/delete) plus a
  functional member discussion with posts and replies.
- **Notifications** — bell icon with unread badge and dropdown; generated for new
  announcements, sessions, events, schedule changes/cancellations, registrations
  and new members. Mark one or all as read.
- **Reviews** — star-rated member reviews, good reviews sorted up and bad
  reviews down by default, Good (4–5★) / Average (3★) / Bad (1–2★) filters,
  Best/Worst/Newest sorting, search, average-rating summary with distribution
  bars, add-review form with a star picker, admin can delete reviews.
- **Coaches** — a specialist coach per sport with photo-initials, experience
  (22 years combined), session/member counts from live data, speciality,
  next session and a "Message via club WhatsApp" button that routes to the
  club number with the coach named in the message. Previewed on the landing
  page too.
- **Membership plans & payments** — Monthly ₹1,000 / Quarterly ₹2,700
  (featured) / Yearly ₹9,600 with benefits. Members choose/renew a plan
  (demo checkout): a payment record is created and plan + expiry update in
  Profile and on the dashboard. Admin sees revenue, pending payments and a
  full payments table with mark paid/pending.
- **Contact & enquiries** — RALLY Sports Club, Greenfield Road,
  Bengaluru 560001 · **+91 9113555879** · **psaisujay0420@gmail.com** ·
  Mon–Sat 5:30 AM–9:30 PM, Sun 7:00 AM–12:00 PM. Every WhatsApp button
  opens a ready-made message to the club number and every Gmail button
  addresses the club Gmail; tapping send delivers it there. The enquiry
  form (validated) also saves the enquiry and notifies the admin, who can
  mark it done or delete it.
- **Forgot password** — enter your email, get a 6-digit reset code (shown on
  screen in this demo because there is no mail server, honestly labelled,
  with WhatsApp/Gmail send buttons), wrong codes are rejected, and the new
  password works for sign-in immediately.
- **Login alert window** — after sign-in, a window offers ready-made
  "Get this alert on WhatsApp" / "Get this alert on Gmail" buttons.
  Automatic sending would need the WhatsApp Business API / a mail service,
  and the UI says so.
- **Club settings (admin)** — edit the club WhatsApp number, email, phone,
  address and hours; every WhatsApp/Gmail button and the contact page use
  the saved values.
- **Information-rich landing** — live stats band (members, sports, sessions
  this week, upcoming events, average rating), coaches preview, plans,
  top reviews, FAQ accordion, contact section and a full footer.
- **Profile** — avatar, membership plan + expiry, payment history, registered
  sports (editable), attendance history and event participation history.
- **Everywhere** — form validation with inline errors, success/error toasts,
  empty states, confirmation dialogs for deletes, fully responsive layout with a
  mobile bottom navigation bar, and data that persists after refresh.

## Supabase backend

RALLY is connected to **Supabase** (Postgres). Because the Free Plan allows
only 2 active projects, RALLY reuses Sai's existing project
**sports-club-management-system** (Mumbai, `ap-south-1`) and stores its data
in its own table, **`public.rally_state`** — completely separate from the
older Apex tables in the same project.

How the sync works (`src/lib/supabase.js` + `src/lib/store.jsx`):

- The app renders immediately from local seed/`localStorage` data, then
  fetches the single `rally_state` row (`id = 1`) in the background.
- If the row's version (`__v`) matches the app, the cloud data is adopted
  and cached locally; if there is no row (or a stale version), the current
  local data is upserted as the cloud state.
- Every later change (registration, review, announcement, payment,
  enquiry, ...) is upserted back to Supabase, debounced by ~600ms — so a
  change made on one device shows up on another after refresh.
- A small status pill shows the honest state everywhere:
  **"☁️ Supabase connected"**, **"Connecting to Supabase…"**, or
  **"Local demo data (Supabase unreachable)"**. If the network drops, the
  app keeps working on `localStorage` and retries on the next change — the
  demo never breaks offline.
- Passwords are never stored or synced in plaintext: only SHA-256 hashes
  (`src/lib/password.js`) are kept.
- **Profile → Reset demo data** restores the original sample club locally
  *and* in Supabase (Sai's attendance 17/20 = 85%, review average 4.3★,
  coaches 22 years combined). The local storage key is versioned
  (`rally-db-v5`) so older cached demo data is replaced automatically.

Configuration: the publishable (anon) key is safe to ship in frontend code —
access is controlled by Row Level Security policies on the table, and the
service-role/secret key is never used here. Defaults are built in so
`npm run dev` works with zero setup; to override, copy `.env.example` to
`.env`, or set these in **Vercel → Project Settings → Environment
Variables**:

```bash
VITE_SUPABASE_URL=https://grdlmrilmjofgkqgbcbv.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_geM5QjwwaJ0bBMJP2x4n2w_vuum3g0o
```

Honest demo note: for the hackathon, `rally_state` uses public demo RLS
policies (anyone with the publishable key can read/write the one demo row),
and the whole club state is one JSONB document. A production version would
use Supabase Auth for real accounts, per-user RLS policies, and normalized
tables (users / sessions / events / registrations / attendance / ...).

## Folder structure

```
RALLY/
├── index.html              # Vite entry page
├── package.json            # dependencies + dev/build/preview scripts
├── vite.config.js          # Vite + React plugin configuration
├── public/
│   └── favicon.svg         # RALLY ball logo
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # tiny router (landing / member app / Admin page)
    ├── styles.css          # full design system (cream, forest, lime, coral)
    ├── lib/
    │   ├── seed.js         # sports catalogue + realistic demo data
    │   ├── supabase.js     # Supabase client (publishable key, rally_state table)
    │   ├── password.js     # SHA-256 password hashing (crypto.subtle)
    │   └── store.jsx       # context store: auth, CRUD, Supabase sync, toasts
    ├── components/
    │   ├── Layout.jsx      # member sidebar, topbar, notification bell, mobile nav
    │   ├── ui.jsx          # logo, avatars, badges, modal, icons, helpers
    │   ├── forms.jsx       # member / session / event / announcement forms
    │   ├── cards.jsx       # session & event cards with register/cancel
    │   └── sections.jsx    # reviews, coaches, plans, contact, payments, login alert
    └── pages/
        ├── Landing.jsx     # marketing home page
        ├── Auth.jsx        # member login / register / forgot password
        ├── Admin.jsx       # SEPARATE Admin webpage: admin login + console
        ├── Dashboard.jsx   # member home (+ admin overview used by Admin page)
        ├── Schedule.jsx    # calendar + list, filters, attendance marking
        ├── Events.jsx      # upcoming/past events, registration
        ├── Members.jsx     # searchable member directory
        ├── Announcements.jsx # announcements + club discussion
        ├── Reviews.jsx     # star reviews, filters, add review
        ├── Coaches.jsx     # coach directory with WhatsApp contact
        ├── Membership.jsx  # plans, choose/renew, payments, revenue
        ├── Contact.jsx     # contact info + enquiry form
        └── Profile.jsx     # profile, membership, payments, history
```

## Tech stack

- **React 18** + **Vite 5** (fast local dev server, instant reload in VS Code)
- Hand-written CSS design system — no UI framework, so every style is easy to
  explain in a viva
- **Supabase** (`@supabase/supabase-js`) — cloud sync of the club state to
  the `rally_state` table, with `localStorage` as the offline cache/fallback
- **GitHub** — source code hosting (https://github.com/SAISUJAY-PROG/RALLY)
- **Vercel** — hosting/deployment; auto-deploys on every push to `main`

## Demo script (2 minutes)

1. Landing page → **Get Started** → one-tap **Club Member (Sai)** demo login.
2. Member dashboard → register for a training session and an event; check
   the bell for the registration confirmation.
3. Post in **Club Talk**, reply to a thread, then open **Profile** for
   attendance (17/20 = 85%) and event history.
4. Open **Reviews** (4.3★, good up / bad down — try the Bad filter),
   **Coaches** (22 years combined; message the club about a coach),
   **Plans** (renew Quarterly and watch Profile update) and **Contact**
   (send an enquiry — it goes to the admin).
5. Log out → open the direct Admin link
   (https://rally-sports-club.vercel.app/#admin) → one-tap **Admin (demo)**.
6. Admin console: Overview stats (attendance 74/92 = 80%, revenue,
   enquiries, 4.3★), then Members / Schedule / Events / Club Talk /
   Reviews / Payments / Enquiries / Club Settings — e.g. publish an
   announcement or mark a payment paid, log out of Admin, sign back in as
   the member and see the change.
7. Try the wrong door: admin credentials on the member sign-in (and member
   credentials on the Admin page) are rejected with guidance.
8. Refresh the page — everything is still there. Open the site on another
   device/browser: the same data loads from Supabase (watch the
   "☁️ Supabase connected" pill).

Team C3-3 — Safa · Sahana · Sai · Saksham
