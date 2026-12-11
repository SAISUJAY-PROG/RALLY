# Contributing to RALLY 🏆

Thanks for your interest in **RALLY — Sports Club Management System**! RALLY is a
centralized platform for sports clubs to manage members, training schedules, events,
and communication. It was built by Team C3-3 (Safa, Sahana, Sai, Saksham) for the SEE
hackathon at REVA University, and contributions of all sizes are welcome — bug fixes,
new features, docs, design polish, or even just a well-written issue.

- 🌐 Live demo: https://rally-sports-club.vercel.app
- 💻 Repository: https://github.com/SAISUJAY-PROG/RALLY

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer (with npm)
- Git

### Setup

```bash
git clone https://github.com/SAISUJAY-PROG/RALLY.git
cd RALLY
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

Other scripts:

```bash
npm run build    # production build into dist/
npm run preview  # preview the production build locally
```

### Demo accounts

Use these seeded accounts to explore every role — no sign-up needed:

| Role   | Email             | Password   |
| ------ | ----------------- | ---------- |
| Member | member@rally.club | member123  |
| Coach  | coach@rally.club  | coach123   |
| Admin  | admin@rally.club  | admin123   |
| Owner  | owner@rally.club  | owner123   |

### Demo data & Supabase fallback

RALLY ships with seeded demo data, so it works out of the box with **no backend setup**.
When Supabase environment variables are configured (`VITE_SUPABASE_URL` and
`VITE_SUPABASE_ANON_KEY` in a local `.env` file), the app syncs its state to Supabase
(PostgreSQL, accessed through Supabase's inbuilt REST API). If those variables are
missing or Supabase is unreachable, the app automatically falls back to local storage
with the seeded demo data — so you can develop and test everything offline.

> ⚠️ Never commit a real `.env` file or any secret keys. The demo accounts above are
> public sample credentials for the seeded data only — don't reuse those passwords
> anywhere else.

Note on two features, so expectations are clear:

- **WhatsApp / Gmail alerts** are ready-made, pre-filled messages that open in
  WhatsApp/Gmail for the user to tap and send — RALLY does not send messages
  automatically in the background.
- **AI Insights** are smart, rule-based analytics over attendance and engagement
  data (for example, flagging members whose attendance is dropping), not a trained
  machine-learning model.

## Project Structure

```
RALLY/
├── index.html              # Vite entry page
├── vite.config.js          # Vite configuration
├── package.json            # Scripts and dependencies
├── public/
│   └── favicon.svg
└── src/
    ├── main.jsx            # React entry point
    ├── App.jsx             # App shell and routing between pages
    ├── styles.css          # Global styles
    ├── components/
    │   ├── Layout.jsx      # Page layout / navigation shell
    │   ├── cards.jsx       # Card components
    │   ├── forms.jsx       # Form components
    │   ├── sections.jsx    # Reusable page sections
    │   └── ui.jsx          # Small shared UI primitives
    ├── lib/
    │   ├── seed.js         # Seeded demo data
    │   ├── store.jsx       # App state store (with Supabase sync + local fallback)
    │   ├── supabase.js     # Supabase client setup
    │   └── password.js     # Password hashing helpers
    └── pages/
        ├── Landing.jsx     # Home / landing page
        ├── Auth.jsx        # Login & sign-up
        ├── Dashboard.jsx   # Role dashboard
        ├── Members.jsx     # Member management
        ├── Coaches.jsx     # Coach directory
        ├── Schedule.jsx    # Training sessions & attendance
        ├── Events.jsx      # Events
        ├── Announcements.jsx # Announcements / Club Talk
        ├── Membership.jsx  # Plans & payments
        ├── Reviews.jsx     # Member reviews
        ├── Contact.jsx     # Enquiries / contact
        ├── Profile.jsx     # User profile
        └── Admin.jsx       # Admin console
```

**Tech stack:** React + Vite (frontend), Supabase PostgreSQL with its inbuilt REST
API (backend), deployed on Vercel with auto-deploy from GitHub.

## How to Contribute

1. **Fork** the repository on GitHub.
2. **Clone** your fork and create a branch for your change:

   ```bash
   git clone https://github.com/<your-username>/RALLY.git
   cd RALLY
   git checkout -b feature/short-description
   ```

   Use a clear branch name, e.g. `fix/attendance-count`, `feature/event-reminders`,
   or `docs/readme-screenshots`.
3. **Make your change.** Keep it focused — one feature or fix per pull request is
   much easier to review than a bundle of unrelated changes.
4. **Test it locally** with `npm run dev`: log in with the demo accounts above and
   check the roles your change touches. Also run `npm run build` to make sure the
   production build passes.
5. **Commit** with a clear message, e.g. `fix: correct attendance percentage when no sessions yet`.
6. **Push** your branch and open a **Pull Request** against `main`, describing:
   - what you changed and why,
   - how you tested it (which demo account / page),
   - screenshots or a short clip for any UI change.
7. Respond to review feedback — small follow-up commits on the same branch are fine.

Found a bug but not sure how to fix it? Opening an issue with steps to reproduce,
the role you were logged in as, and a screenshot is a great contribution too.

## Good First Issues

New here? These are friendly starting points:

- 📱 Improve responsive layout on small phones for a page of your choice
- ♿ Accessibility pass: labels, focus states, and keyboard navigation on forms
- 🌙 Dark-mode polish or a theme toggle
- 🔍 Add search/filter to the Members or Events page
- 📊 New AI Insights rule (e.g. "most consistent member this month")
- 🏅 Event RSVP counts or a waitlist when an event is full
- 📅 Export the training schedule as a calendar (.ics) file
- 🧪 Add unit tests for helpers in `src/lib/`
- 📝 Improve the README with screenshots or a feature walkthrough
- 🌐 Kannada/Hindi translations for key UI strings

Check the [Issues tab](https://github.com/SAISUJAY-PROG/RALLY/issues) for anything
labelled `good first issue`, and comment on an issue before starting so work isn't
duplicated.

## Code Style

- **React function components** with hooks; keep components small and focused.
- **Plain JavaScript / JSX** (no TypeScript in this project) — match the style of
  the file you're editing.
- Use **2-space indentation**, semicolons, and single quotes, consistent with the
  existing code.
- Put reusable UI in `src/components/`, page-level screens in `src/pages/`, and
  shared logic/data in `src/lib/`.
- Keep styling in `src/styles.css` using the existing class naming approach; avoid
  inline styles except for truly one-off dynamic values.
- Name things clearly (`attendancePercent`, not `ap`) and add a short comment when
  the *why* isn't obvious.
- Don't add a new dependency for something a few lines of code can do — if you do
  need one, mention why in your pull request.
- Keep demo data believable and internally consistent (attendance percentages,
  review averages, counts) — seeded numbers should always add up.
- Never hard-code real personal phone numbers or emails; contact actions should use
  the club's configured contact details.

## Questions?

Open a GitHub issue, or reach out through the live demo's contact/enquiries page.
If RALLY helps your club, a ⭐ on the repo means a lot to the team. Happy contributing!
