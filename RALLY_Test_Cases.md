# RALLY — Sports Club Management System: Test Cases

**Team C3-3** — Safa (R25EJ127) · Sahana (R25EJ128) · Sai Sujay P (R25EJ129) · Saksham (R25EJ130)

- Live website: https://rally-sports-club.vercel.app
- GitHub: https://github.com/SAISUJAY-PROG/RALLY

| # | Test Case | Expected Result | Actual Result | Status |
|---|-----------|-----------------|---------------|--------|
| 1 | Valid member login | Member dashboard opens | As expected | Pass |
| 2 | Wrong password login | Rejected with error, no dashboard | As expected | Pass |
| 3 | Admin credentials on member login | Rejected, guided to Admin page | As expected | Pass |
| 4 | Member credentials on Admin page | Rejected | As expected | Pass |
| 5 | Empty email/password on login | Validation message, no submit | As expected | Pass |
| 6 | Duplicate email registration | Rejected | As expected | Pass |
| 7 | Forgot password with wrong 6-digit code, then correct code | Wrong code rejected; correct code sets new password, new password logs in, old password fails | As expected | Pass |
| 8 | Register for a training session, then cancel | Session appears in My Sessions; cancel removes it | As expected | Pass |
| 9 | Register for an event, then cancel | Slot count decreases; cancel restores it | As expected | Pass |
| 10 | Reviews order and Bad filter | Good reviews up, bad down; Bad filter shows only 1–2★; average shows 4.3★ | As expected | Pass |
| 11 | Choose/renew a membership plan | Payment record created, Profile expiry updates | As expected | Pass |
| 12 | Send contact enquiry | Success message; enquiry reaches Admin → Enquiries | As expected | Pass |
| 13 | Post in Club Talk and reply | Both appear in the feed | As expected | Pass |
| 14 | Attendance in Profile | Reads 17/20 = 85% and matches the dashboard | As expected | Pass |
| 15 | Admin adds a member, then edits and deletes | Member appears in directory; edit and delete work | As expected | Pass |
| 16 | Admin creates a session/event | Visible to member after re-login | As expected | Pass |
| 17 | Admin publishes announcement | Member sees it + notification bell badge | As expected | Pass |
| 18 | Admin marks a pending payment Paid | Revenue total updates | As expected | Pass |
| 19 | Admin deletes a review | Gone from member Reviews page | As expected | Pass |
| 20 | Admin changes club WhatsApp in Club Settings | Contact buttons use new number | As expected | Pass |
| 21 | Refresh the page | Data persists (loaded from Supabase; localStorage is only the offline cache/fallback) | As expected | Pass |
| 22 | Invalid email/phone in forms | Inline validation error | As expected | Pass |
| 23 | WhatsApp button | Opens chat to the club number +91 9113555879 with the message pre-filled (user taps Send) | As expected | Pass |
| 24 | Cross-device sync: add a review/announcement on one device, refresh a second device | It appears on the second device (same Supabase `rally_state` table) | As expected | Pass |
| 25 | Offline fallback: network off | Site still opens with local data, pill shows "Local demo data"; changes sync again when back online | As expected | Pass |
| 26 | Deployment: push to GitHub main | Vercel auto-builds and the live site https://rally-sports-club.vercel.app updates (no manual upload) | As expected | Pass |
| 27 | Coach login (coach@rally.club) | Coach dashboard with my sessions | As expected | Pass |
| 28 | Coach marks a member Present/Absent | Saved; member attendance updates | As expected | Pass |
| 29 | Coach posts announcement | Appears in member Club Talk + notification | As expected | Pass |
| 30 | Owner login | Revenue, pending, growth chart, plan mix donut shown | As expected | Pass |
| 31 | Wrong-door logins: coach credentials on Admin page (and vice versa), member credentials on Owner page | Rejected with link to correct door | As expected | Pass |
| 32 | Register choosing Coach/Trainer | Account created with coach role, lands on Coach page | As expected | Pass |
| 33 | AI Insights | Paused/low-attendance member flagged High risk; popular sports chart and sentiment donut match underlying data (4.3★, 80% positive) | As expected | Pass |
| 34 | Media & recommendations | Smart recommendations show sessions in member's sports with a reason; looping training video auto-plays muted and loops, animated GIF plays, AI Insights infographic band renders, all six sport photos load — no broken media, layout does not shift | As expected | Pass |
| 35 | Automated suite `node tests/run-tests.mjs` + manual latest-build checks (live Vercel site, media, GitHub demo video 3:43 + explainer video 3:52, LinkedIn post link) | 28/28 automated checks pass; manual checks open and play correctly | As expected | Pass |

**Total: 35 test cases, 35 passed, 0 failed; automated run 28/28 passed.**
