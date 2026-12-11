# SEE Viva & Test Cases — Team C3-3 (RALLY version)

Safa (R25EJ127) · Sahana (R25EJ128) · Sai (R25EJ129) · Saksham (R25EJ130)
Problem: "Sports clubs need a centralized platform for members, training
schedules, events, and communication."
Demo order: **4 Problem → 2 Demo → 3 Testing → 1 Viva**

> ⚠️ Use THIS sheet if you demo **RALLY** (updated 11 Dec 2026, latest
> build: four role logins + AI Insights + actual looping video, GIF,
> infographics and photos on the website). RALLY has a live Supabase
> backend and is hosted on Vercel: https://rally-sports-club.vercel.app
> (member: /#login · coach: /#coach · Admin: /#admin · owner: /#owner ·
> GitHub: https://github.com/SAISUJAY-PROG/RALLY ·
> Demo video 3:43 and explainer video 3:52 (both real website screens)
> are in the GitHub repo · LinkedIn: video-only post (demo video, no
> photos), 34 tags (Kasi sir + team + 30 others):
> https://www.linkedin.com/feed/update/urn:li:activity:7537156943891763200/ ·
> Test case report: RALLY_Test_Case_Report.pdf in the GitHub repo and on
> Drive: https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view ·
> Clean test cases only: RALLY_Test_Cases.md in the GitHub repo)
> — do not say
> "localStorage only / no backend" anymore; the screen (☁️ Supabase connected
> pill) would contradict you. The older Apex guide is still a different site:
> do not mix the two scripts.

## The four user types in RALLY (say exactly this)

Every login page shows all four role doors with one-tap demo buttons, and
correct credentials at the wrong door are rejected with a link to the right
page. Registration offers Member or Coach/Trainer.

1. **Club Member** — the main website: dashboard, schedule, events, Club Talk,
   reviews, coaches, plans, contact, profile. Login: member@rally.club / member123
2. **Coach / Trainer** — own page (/#coach): my sessions, mark attendance,
   my members, post announcements. Login: coach@rally.club / coach123
3. **Admin** — a *separate Admin webpage* with its own login (footer → Admin
   Login): overview, members, schedule, events, Club Talk, reviews, payments,
   enquiries, club settings, AI Insights. Login: admin@rally.club / admin123
4. **Owner** — own page (/#owner): revenue, pending payments, member growth,
   plan mix and AI Insights. Login: owner@rally.club / owner123

## Role 4 — Problem & solution (~1 minute)

> Sports clubs manage members, schedules, events and announcements through
> registers, phone calls and WhatsApp groups. Information gets missed,
> schedules clash, members hear about changes late. RALLY brings everything
> into one platform: members see their sessions, register for events and read
> announcements in one place, and the admin runs the whole club from a
> separate admin webpage, coaches mark attendance from their own page, and
> the owner watches revenue and AI insights. Every number agrees — attendance 17/20 = 85%,
> reviews 4.3★, coaches 22 years combined — and every WhatsApp/Gmail button
> reaches the club's real number and email.

## Role 2 — Demo (~3 minutes; Sai suggested, confirm with the team)

Follow the demo script in RALLY/README.md. Key moments: member login →
register session + event → bell notification → Reviews Bad filter → logout →
Coach login (/#coach) → mark attendance → Owner login (/#owner) → revenue +
AI Insights → Admin Dashboard direct link (/#admin) → publish announcement /
mark payment paid → back as member and show the change. Then the cloud moment: point at the
"☁️ Supabase connected" pill, add a review on your phone, refresh the laptop —
it appears, because both load the same data from Supabase. Finish with the
"wrong door" test: admin credentials on the member login are rejected and
pointed to the Admin page.

## Role 3 — Test cases (speak these; mark Pass only for what you ran)

Authentication & authorization
1. Valid member login → member dashboard opens.
2. Wrong password → rejected with error, no dashboard.
3. Admin credentials on member login → rejected, guided to Admin page.
4. Member credentials on Admin page → rejected.
5. Empty email/password → validation message, no submit.
6. Duplicate email registration → rejected.
7. Forgot password: wrong 6-digit code rejected; correct code → new password
   logs in, old password fails.

Member functions
8. Register for a training session → appears in My Sessions; cancel removes it.
9. Register for an event → slot count decreases; cancel restores it.
10. Reviews default order: good reviews up, bad down; Bad filter shows only
    1–2★; average shows 4.3★.
11. Choose/renew a membership plan → payment record created, Profile expiry updates.
12. Send contact enquiry → success message; enquiry reaches Admin → Enquiries.
13. Post in Club Talk and reply → both appear in the feed.
14. Attendance in Profile reads 17/20 = 85% and matches the dashboard.

Admin functions
15. Admin adds a member → appears in member directory; edit and delete work.
16. Admin creates a session/event → visible to member after re-login.
17. Admin publishes announcement → member sees it + notification bell badge.
18. Admin marks a pending payment Paid → revenue total updates.
19. Admin deletes a review → gone from member Reviews page.
20. Admin changes club WhatsApp in Club Settings → contact buttons use new number.

Data & validation
21. Refresh the page → data persists (loaded from Supabase; localStorage is
    only the offline cache/fallback).
22. Invalid email/phone in forms → inline validation error.
23. WhatsApp button → opens chat to the club number +91 9113555879 with the
    message pre-filled (user taps Send; automatic sending needs WhatsApp
    Business API — future scope).
24. Cross-device sync: add a review/announcement on one device → refresh a
    second device → it appears (same Supabase `rally_state` table).
25. Offline fallback: network off → site still opens with local data and the
    pill shows "Local demo data"; changes sync again when back online.
26. Deployment: push to GitHub main → Vercel auto-builds and the live site
    https://rally-sports-club.vercel.app updates (no manual upload).

Coach, Owner, AI & media (final-step additions)
27. Coach login (coach@rally.club) → coach dashboard with my sessions.
28. Coach marks a member Present/Absent → saved; member attendance updates.
29. Coach posts announcement → appears in member Club Talk + notification.
30. Owner login → revenue, pending, growth chart, plan mix donut shown.
31. Wrong-door: coach credentials on Admin page (and vice versa) → rejected
    with link to correct door; member creds on Owner page → rejected.
32. Register choosing Coach/Trainer → account created with coach role,
    lands on Coach page.
33. AI Insights: paused/low-attendance member flagged High risk; popular
    sports chart and sentiment donut match underlying data (4.3★, 80% positive).
34. Media & recommendations: member dashboard smart recommendations show
    sessions in member's sports with a reason; landing page actual looping
    training video auto-plays muted and loops (poster shows while loading),
    animated GIF plays, AI Insights infographic band renders, and all six
    sport photos load — no broken images/video, layout does not shift.
35. Automated suite `node tests/run-tests.mjs` → 28/28 checks pass (roles,
    hashed passwords, honest numbers, AI logic, data integrity). Manual
    latest-build checks folded into the cases above: live Vercel site,
    looping video/GIF/infographics/photos (case 34), GitHub demo video
    3:43 + explainer video 3:52 open and play, LinkedIn post link opens.

**Total: 35 test cases, 35 PASS, 0 FAIL, 0 partial/blocked
(manual + automated); automated run 28/28 passed.**
Full report: RALLY_Test_Case_Report.pdf (GitHub repo + Drive
https://drive.google.com/file/d/15Pg6mZ-2Z2R2UaCpmPn6cgXhN23gVc-t/view);
clean list only: RALLY_Test_Cases.md in the GitHub repo.

Testing types to name: functional/black-box testing per user role,
authentication & authorization testing, form validation testing, data
persistence checks after create/update/delete, media loading checks
(video/GIF/photos/infographics), and deployment/link checks
(GitHub → Vercel, LinkedIn, demo/explainer videos).

## Role 1 — Viva answers

- **Authentication vs authorization:** who you are vs what you may access.
  RALLY separates them by role door: Member, Coach, Admin and Owner each
  have their own login page and dashboard, sessions never mix, and correct
  credentials at the wrong door are rejected.
- **Why React + Vite?** Component-based pages (src/pages, src/components),
  fast dev server for VS Code demo, production build with `npm run build`.
- **Where is the database?** Supabase — a ready-made cloud backend with a
  PostgreSQL database. Our club data (members, sessions, events, reviews,
  payments, enquiries) is stored in the `rally_state` table, so the same data
  shows on phone and laptop. localStorage is only an offline backup.
- **What is an API?** A messenger between two software — like a waiter between
  you and the kitchen. Our website never touches the database directly; it
  sends requests through the Supabase API, and the API saves/loads the data.
- **Why Supabase?** We needed a cloud database shared across devices.
  Supabase gives PostgreSQL plus ready APIs, so we did not build a separate
  backend server. RLS (Row Level Security) rules on the table decide who can
  read/write; the publishable/anon key in the frontend is safe because RLS
  protects the data — the secret key is never exposed. Passwords are stored
  SHA-256 hashed, never plain text.
- **What is Vercel / deployment?** Vercel hosts our website on the internet:
  https://rally-sports-club.vercel.app. Code is on GitHub; every push to the
  main branch auto-builds (`npm run build`) and updates the live site — that
  is deployment. It gives free HTTPS and fast loading via CDN.
- **Full flow (memorize):** "User opens our Vercel link. Vercel serves the
  React website. The website talks to Supabase through its API to load and
  save club data in the PostgreSQL database. Code is on GitHub, and every
  push auto-deploys through Vercel."
- **CRUD:** Create/Read/Update/Delete — e.g. admin member management.
- **Client-side validation:** quick feedback; a production server must
  re-validate because browser checks can be bypassed.
- **WhatsApp:** ready-made message, user taps Send, it reaches the club
  number. Fully automatic needs WhatsApp Business API.
- **What is the AI feature?** AI Insights — smart rule-based analytics
  (honest: not a trained ML model). It predicts attendance risk from recent
  form, finds popular sports/time slots from registrations, summarises
  review sentiment, and recommends sessions matching a member's sports.
  Every insight shows its reason, so it is explainable.
- **Future scope:** normalized Supabase tables with foreign keys, Supabase
  Auth with per-user RLS, online payment gateway,
  WhatsApp Business API for automatic alerts, push notifications, QR
  attendance, mobile app.

## If asked: "How is this related to real-world applications?"

Real platforms like **Playo** and **Hudle** (venue booking, find
players/coaches, reviews, payments) and **TeamSnap** / **SportsEngine**
(team scheduling, registration, payments, rosters) solve the same club
problems. **Same as RALLY:** member management, schedules, events and
registration, announcements/communication, memberships and payments,
coaches and reviews, an admin dashboard, cloud data and a live deployed
website. **Different:** those are big marketplaces with venue booking,
real payment gateways, mobile apps and lakhs of users; RALLY manages
**one club deeply**, uses demo checkout instead of real money, is a
responsive website instead of a native app, and runs on a completely
free stack (GitHub + Vercel + Supabase). That is the honest scope for a
hackathon build, and the future-scope list above is how it grows.
