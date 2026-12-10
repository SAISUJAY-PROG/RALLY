# RALLY — Your Club, Your People, Your Game

A centralized sports club management platform for the hackathon problem statement:

> "Sports clubs need a centralized platform for members, training schedules, events, and communication."

RALLY gives a sports club one friendly home for its **members, training
schedules, events/tournaments, announcements, discussion, notifications and
attendance**. The main website is for **club members**; the club **admin**
runs everything from a **separate Admin webpage** with its own login.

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

Requirements: Node.js 18+ and npm. No other services, accounts or API keys are
needed — the project runs fully offline after `npm install`.

## Demo accounts — two separate sign-ins

**Member website** (Get Started / Login): members only.

| Who | Email | Password |
| --- | --- | --- |
| Club Member (Sai Sujay) | `member@rally.club` | `member123` |

**Admin webpage** (landing-page footer → **Admin Login**, or "Are you the
admin? Open Admin page" on the member sign-in page): admin only, with its
own console to see and manage members, schedule, events, Club Talk,
reviews, payments, enquiries and club settings.

| Who | Email | Password |
| --- | --- | --- |
| Admin | `admin@rally.club` | `admin123` |

Both pages have a one-tap demo button. The two sign-ins are kept apart on
purpose: admin credentials on the member website are rejected with a link
to the Admin page, and member credentials on the Admin page are rejected
too. You can also create a brand-new member account from **Create Account**.

## What is implemented

- **Landing page** — startup-style hero ("Everything your club needs. All in one
  place."), features, how-it-works, sports showcase, call-to-action and footer.
- **Member authentication** — login, registration and forgot-password with
  validation, a one-tap member demo account and a login-alert window.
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

## Honest note about the "backend"

This hackathon build has **no server backend and claims none**. Demo accounts
and all club data are stored in the browser's `localStorage`
(`src/lib/store.jsx` + seed data in `src/lib/seed.js`), so the project runs
anywhere, offline, with zero setup. The data shapes mirror a real API
(users / sessions / events / announcements / attendance / notifications /
reviews / coaches / plans / payments / enquiries / settings), so
swapping the store for REST or Supabase calls later would not require changing
the pages. Use **Profile → Reset demo data** to restore the original sample club
(Sai's attendance 17/20 = 85%, review average 4.3★, coaches 22 years
combined). The storage key is versioned (`rally-db-v4`) so older cached
demo numbers are replaced automatically on refresh.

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
    │   └── store.jsx       # context store: auth, CRUD, toasts, notifications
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
- `localStorage` persistence for the demo data layer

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
5. Log out → landing footer → **Admin Login** → one-tap **Admin (demo)**.
6. Admin console: Overview stats (attendance 74/92 = 80%, revenue,
   enquiries, 4.3★), then Members / Schedule / Events / Club Talk /
   Reviews / Payments / Enquiries / Club Settings — e.g. publish an
   announcement or mark a payment paid, log out of Admin, sign back in as
   the member and see the change.
7. Try the wrong door: admin credentials on the member sign-in (and member
   credentials on the Admin page) are rejected with guidance.
8. Refresh the page — everything is still there.

Team C3-3 — Safa · Sahana · Sai · Saksham
