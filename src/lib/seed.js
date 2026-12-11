// Realistic demo data for RALLY.
//
// DB_VERSION is stored inside the db as __v. The Supabase sync only adopts
// cloud data whose __v matches, so a stale cloud row can never override a
// newer app version. Bump it whenever the db shape changes.
export const DB_VERSION = 6;

// SHA-256 hashes of the two demo login passwords (admin123 / member123).
// Plaintext passwords are never stored or synced to Supabase; other seeded
// members have no login password at all.
const ADMIN_PASSWORD_HASH = '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9';
const MEMBER_PASSWORD_HASH = '5600376e863d2f57a053518f324ad3840b0bc2348b573af281a7b7cbe7a228c6';
const COACH_PASSWORD_HASH = '777a025f5ca4a20f7bafee940f2820e28e1f4bbcbd9dd774bbce883166ef7c55'; // coach123
const OWNER_PASSWORD_HASH = '43a0d17178a9d26c9e0fe9a74b0b45e38d32f27aed887a008a54bf6e033bf7b9'; // owner123
// Dates are computed relative to "today" so upcoming / past items always
// look correct whenever the demo is opened.

export const SPORTS = [
  { name: 'Football', color: '#1d7a4f', soft: '#e2f3e8', blurb: 'Team training, leagues and weekend matches on the main turf.' },
  { name: 'Cricket', color: '#b45309', soft: '#fdeed3', blurb: 'Batting, bowling and fielding with Saturday match practice.' },
  { name: 'Badminton', color: '#7c3aed', soft: '#efe7fd', blurb: 'Indoor courts with coaching from beginner to advanced.' },
  { name: 'Basketball', color: '#ea580c', soft: '#ffe9db', blurb: 'Skills training, 3x3 games and inter-club tournaments.' },
  { name: 'Athletics', color: '#0369a1', soft: '#e0f0fa', blurb: 'Sprint, endurance and fitness conditioning on the track.' },
  { name: 'Swimming', color: '#0e7490', soft: '#dcf3f8', blurb: 'Learn-to-swim batches and competitive squad training.' },
];

export const sportMeta = (name) =>
  SPORTS.find((s) => s.name === name) || { name, color: '#123524', soft: '#eef3e4', blurb: '' };

export const PLANS = [
  {
    id: 'plan-monthly', name: 'Monthly', price: 1000, months: 1, featured: false,
    tagline: 'Flexible, month to month',
    benefits: ['All training sessions in your sports', 'Event registration', 'Club announcements & discussion', 'Attendance tracking', 'Pause anytime'],
  },
  {
    id: 'plan-quarterly', name: 'Quarterly', price: 2700, months: 3, featured: true,
    tagline: 'Best value — save ₹300',
    benefits: ['Everything in Monthly', 'Priority event slots', 'One guest pass every month', 'Quarterly fitness assessment', 'Save ₹300 vs monthly'],
  },
  {
    id: 'plan-yearly', name: 'Yearly', price: 9600, months: 12, featured: false,
    tagline: 'For the committed — save ₹2,400',
    benefits: ['Everything in Quarterly', 'Free club jersey', 'Tournament entry included', 'Two guest passes every month', 'Save ₹2,400 vs monthly'],
  },
];

const DAY = 86400000;
export const iso = (offsetDays) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);
export const todayIso = () => iso(0);

export function seedDb() {
  const users = [
    { id: 'u-admin', name: 'RALLY Admin', email: 'admin@rally.club', passwordHash: ADMIN_PASSWORD_HASH, role: 'admin', phone: '+91 9113555879', sport: 'Football', sports: ['Football'], status: 'Active', joined: iso(-420), color: '#123524' },
    { id: 'u-coach', name: 'Ravi Shankar', email: 'coach@rally.club', passwordHash: COACH_PASSWORD_HASH, role: 'coach', coachId: 'c-ravi', phone: '+91 9113555879', sport: 'Football', sports: ['Football'], status: 'Active', joined: iso(-420), color: '#1d7a4f' },
    { id: 'u-owner', name: 'Club Owner', email: 'owner@rally.club', passwordHash: OWNER_PASSWORD_HASH, role: 'owner', phone: '+91 9113555879', sport: 'Football', sports: ['Football'], status: 'Active', joined: iso(-420), color: '#b45309' },
    { id: 'u-sai', name: 'Sai Sujay', email: 'member@rally.club', passwordHash: MEMBER_PASSWORD_HASH, role: 'member', phone: '+91 9113555879', sport: 'Football', sports: ['Football', 'Athletics'], status: 'Active', joined: iso(-210), color: '#1d7a4f' },
    { id: 'u-safa', name: 'Safa', email: 'safa@rally.club', role: 'member', phone: '', sport: 'Badminton', sports: ['Badminton'], status: 'Active', joined: iso(-180), color: '#7c3aed' },
    { id: 'u-sahana', name: 'Sahana', email: 'sahana@rally.club', role: 'member', phone: '', sport: 'Athletics', sports: ['Athletics', 'Swimming'], status: 'Active', joined: iso(-165), color: '#0369a1' },
    { id: 'u-saksham', name: 'Saksham', email: 'saksham@rally.club', role: 'member', phone: '', sport: 'Cricket', sports: ['Cricket', 'Football'], status: 'Active', joined: iso(-150), color: '#b45309' },
    { id: 'u-divya', name: 'Divya Rao', email: 'divya@rally.club', role: 'member', phone: '', sport: 'Swimming', sports: ['Swimming'], status: 'Active', joined: iso(-120), color: '#0e7490' },
    { id: 'u-karthik', name: 'Karthik M', email: 'karthik@rally.club', role: 'member', phone: '', sport: 'Basketball', sports: ['Basketball'], status: 'Active', joined: iso(-95), color: '#ea580c' },
    { id: 'u-ananya', name: 'Ananya Iyer', email: 'ananya@rally.club', role: 'member', phone: '', sport: 'Badminton', sports: ['Badminton', 'Athletics'], status: 'Active', joined: iso(-60), color: '#db2777' },
    { id: 'u-rohan', name: 'Rohan Shetty', email: 'rohan@rally.club', role: 'member', phone: '', sport: 'Football', sports: ['Football'], status: 'Paused', joined: iso(-300), color: '#475569' },
    { id: 'u-meera', name: 'Meera Joseph', email: 'meera@rally.club', role: 'member', phone: '', sport: 'Cricket', sports: ['Cricket'], status: 'Active', joined: iso(-25), color: '#15803d' },
  ];

  const sessions = [
    { id: 's1', title: 'Football — Morning Conditioning', sport: 'Football', coach: 'Ravi Shankar', date: iso(1), time: '06:00', venue: 'Main Turf', level: 'All levels', capacity: 24, registered: ['u-sai', 'u-saksham', 'u-rohan'], details: 'Warm-up, passing drills and small-sided games. Bring turf shoes and a water bottle.' },
    { id: 's2', title: 'Badminton — Footwork & Drills', sport: 'Badminton', coach: 'Meena Joseph', date: iso(1), time: '17:30', venue: 'Indoor Court 1', level: 'Beginner', capacity: 16, registered: ['u-safa', 'u-ananya'], details: 'Six-point footwork, net shots and rally consistency.' },
    { id: 's3', title: 'Athletics — Sprint Intervals', sport: 'Athletics', coach: 'Coach Daniel', date: iso(2), time: '06:30', venue: 'Running Track', level: 'Intermediate', capacity: 20, registered: ['u-sahana', 'u-sai'], details: '6 × 200m intervals with full recovery. Spikes optional.' },
    { id: 's4', title: 'Cricket — Net Practice', sport: 'Cricket', coach: 'Arvind Kumar', date: iso(3), time: '07:00', venue: 'Cricket Ground', level: 'All levels', capacity: 22, registered: ['u-saksham', 'u-meera'], details: 'Batting rotations against pace and spin, plus fielding drills.' },
    { id: 's5', title: 'Basketball — Shooting Lab', sport: 'Basketball', coach: 'Coach Sara', date: iso(4), time: '18:00', venue: 'Outdoor Court', level: 'All levels', capacity: 18, registered: ['u-karthik'], details: 'Form shooting, free throws and 3x3 scrimmages.' },
    { id: 's6', title: 'Swimming — Technique Batch', sport: 'Swimming', coach: 'Coach Leena', date: iso(5), time: '08:00', venue: 'Pool', level: 'Beginner', capacity: 14, registered: ['u-divya', 'u-sahana'], details: 'Freestyle breathing and body position. Caps compulsory.' },
    { id: 's7', title: 'Football — Tactical Session', sport: 'Football', coach: 'Ravi Shankar', date: iso(6), time: '06:00', venue: 'Main Turf', level: 'Advanced', capacity: 24, registered: ['u-sai'], details: 'Pressing triggers and build-up play ahead of the Inter-Club Cup.' },
    { id: 's8', title: 'Badminton — Match Play', sport: 'Badminton', coach: 'Meena Joseph', date: iso(8), time: '17:30', venue: 'Indoor Court 1', level: 'Intermediate', capacity: 16, registered: ['u-safa'], details: 'Ladder matches — winners move up a court.' },
    { id: 's0', title: 'Football — Fitness Testing', sport: 'Football', coach: 'Ravi Shankar', date: iso(-2), time: '06:00', venue: 'Main Turf', level: 'All levels', capacity: 24, registered: ['u-sai', 'u-saksham', 'u-rohan'], details: 'Beep test and sprint timing for the season baseline.' },
    { id: 's-1', title: 'Athletics — Endurance Run', sport: 'Athletics', coach: 'Coach Daniel', date: iso(-4), time: '06:30', venue: 'Running Track', level: 'All levels', capacity: 20, registered: ['u-sahana', 'u-sai', 'u-ananya'], details: 'Easy 5k group run with pacing groups.' },
  ];

  const events = [
    { id: 'e1', title: 'Inter-Club Football Cup', sport: 'Football', date: iso(9), time: '09:00', venue: 'Main Turf', slots: 64, registered: ['u-sai', 'u-saksham'], desc: 'Knockout tournament with eight visiting clubs. Squad lists close two days before kick-off.' },
    { id: 'e2', title: 'Badminton Singles Championship', sport: 'Badminton', date: iso(13), time: '10:00', venue: 'Indoor Court 1', slots: 32, registered: ['u-safa', 'u-ananya'], desc: 'Singles draw across beginner and advanced categories, with trophies for finalists.' },
    { id: 'e3', title: 'Annual Sports Day', sport: 'Athletics', date: iso(21), time: '08:00', venue: 'Running Track', slots: 200, registered: ['u-sai', 'u-sahana', 'u-safa'], desc: 'Track events, relays, fun games and prize distribution for the whole club family.' },
    { id: 'e4', title: 'Cricket Premier League — Club Edition', sport: 'Cricket', date: iso(17), time: '07:30', venue: 'Cricket Ground', slots: 60, registered: ['u-saksham', 'u-meera'], desc: 'Four house teams, T10 format, auction night the Friday before.' },
    { id: 'e0', title: 'Monsoon Fitness Challenge', sport: 'Athletics', date: iso(-12), time: '06:30', venue: 'Running Track', slots: 100, registered: ['u-sai', 'u-sahana'], desc: 'A month of daily movement goals. Completed — congratulations to all finishers!' },
    { id: 'e-1', title: 'Basketball 3x3 Night', sport: 'Basketball', date: iso(-20), time: '19:00', venue: 'Outdoor Court', slots: 36, registered: ['u-karthik'], desc: 'Floodlit 3x3 under the lights. Completed.' },
  ];

  const announcements = [
    { id: 'a1', title: 'New morning football batch', body: 'A new 6 AM football batch starts this week on the Main Turf. Check the Schedule page and register for your sessions.', category: 'Schedule update', date: iso(-1), author: 'RALLY Admin' },
    { id: 'a2', title: 'Inter-Club Football Cup — registrations open', body: 'Squad registrations for the Inter-Club Football Cup are open. Register from the Events page before slots fill up.', category: 'Event', date: iso(-2), author: 'RALLY Admin' },
    { id: 'a3', title: 'Pool maintenance on Sunday morning', body: 'The pool will open one hour later this Sunday for routine maintenance. The technique batch moves to 9 AM.', category: 'Notice', date: iso(-3), author: 'RALLY Admin' },
    { id: 'a4', title: 'Welcome to RALLY!', body: 'Our club now runs on RALLY — members, training schedules, events and announcements, all in one place. Say hello in the club discussion below.', category: 'Club news', date: iso(-6), author: 'RALLY Admin' },
  ];

  const messages = [
    { id: 'm1', authorId: 'u-safa', authorName: 'Safa', text: 'Who is up for extra badminton practice this weekend?', date: iso(-1),
      replies: [
        { id: 'r1', authorName: 'Ananya Iyer', text: 'Count me in! Saturday morning?', date: iso(-1) },
        { id: 'r2', authorName: 'Safa', text: 'Perfect, booking Court 1 for 8 AM.', date: iso(-1) },
      ] },
    { id: 'm2', authorId: 'u-saksham', authorName: 'Saksham', text: 'Cricket nets were brilliant today. Arvind sir fixed my cover drive in one session.', date: iso(-2), replies: [] },
    { id: 'm3', authorId: 'u-sahana', authorName: 'Sahana', text: 'Sports Day relay teams — I need two more runners for our squad. Anyone?', date: iso(-3),
      replies: [{ id: 'r3', authorName: 'Sai Sujay', text: 'I will run the second leg!', date: iso(-3) }] },
  ];

  // Attendance history is intentionally believable and internally consistent:
  // Sai is 17/20 (85%), and the whole club is 74/92 (80% rounded).
  // Records carry their own title/sport so Profile can show a real history
  // without inventing extra "planned" sessions in the Schedule.
  const attendanceTitles = {
    Football: ['Football — Morning Conditioning', 'Football — Passing & Pressing', 'Football — Small-Sided Games', 'Football — Tactical Session'],
    Athletics: ['Athletics — Sprint Intervals', 'Athletics — Endurance Run', 'Athletics — Track Conditioning', 'Athletics — Relay Practice'],
    Badminton: ['Badminton — Footwork & Drills', 'Badminton — Match Play', 'Badminton — Net Practice', 'Badminton — Ladder Matches'],
    Cricket: ['Cricket — Net Practice', 'Cricket — Batting Rotations', 'Cricket — Fielding Drills', 'Cricket — Match Practice'],
    Basketball: ['Basketball — Shooting Lab', 'Basketball — 3x3 Scrimmage', 'Basketball — Skills Training', 'Basketball — Defensive Drills'],
    Swimming: ['Swimming — Technique Batch', 'Swimming — Freestyle Drills', 'Swimming — Endurance Sets', 'Swimming — Starts & Turns'],
  };
  const attendancePlan = [
    // memberId, sports to alternate, total sessions, absent indexes, newest offset, gap days
    ['u-sai', ['Football', 'Athletics'], 20, [3, 10, 16], 2, 2],
    ['u-safa', ['Badminton'], 10, [2, 7], 3, 3],
    ['u-sahana', ['Athletics', 'Swimming'], 10, [5], 2, 3],
    ['u-saksham', ['Cricket', 'Football'], 10, [1, 8], 3, 3],
    ['u-divya', ['Swimming'], 10, [6], 4, 3],
    ['u-karthik', ['Basketball'], 10, [2, 5, 9], 3, 3],
    ['u-ananya', ['Badminton', 'Athletics'], 10, [4, 8], 4, 3],
    ['u-rohan', ['Football'], 6, [1, 3, 5], 16, 4],
    ['u-meera', ['Cricket'], 6, [4], 3, 3],
  ];
  const attendance = attendancePlan.flatMap(([memberId, sports, total, absent, newest, gap]) =>
    Array.from({ length: total }, (_, i) => {
      const sport = sports[i % sports.length];
      return {
        id: `at-${memberId}-${i + 1}`,
        sessionId: `history-${memberId}-${i + 1}`,
        memberId,
        title: attendanceTitles[sport][i % attendanceTitles[sport].length],
        sport,
        date: iso(-(newest + i * gap)),
        present: !absent.includes(i),
      };
    }));

  const notifications = [
    { id: 'n1', title: 'New announcement', body: 'New morning football batch — check the Schedule page.', date: iso(-1), forRole: 'all', readBy: [] },
    { id: 'n2', title: 'Event registrations open', body: 'Inter-Club Football Cup registrations are open.', date: iso(-2), forRole: 'all', readBy: [] },
    { id: 'n3', title: 'Schedule update', body: 'Sunday swimming batch moves to 9 AM this week.', date: iso(-3), forRole: 'all', readBy: [] },
  ];

  const activity = [
    { id: 'ac1', text: 'Sai Sujay registered for Inter-Club Football Cup', date: iso(0) },
    { id: 'ac2', text: 'RALLY Admin published “New morning football batch”', date: iso(-1) },
    { id: 'ac3', text: 'Safa started a discussion in Club Talk', date: iso(-1) },
    { id: 'ac4', text: 'Meera Joseph joined the club (Cricket)', date: iso(-2) },
    { id: 'ac5', text: 'Attendance marked for Football — Fitness Testing', date: iso(-2) },
  ];

  // Membership plan + expiry on each member (admin has none).
  const memberPlans = {
    'u-sai': ['Quarterly', 62], 'u-safa': ['Monthly', 18], 'u-sahana': ['Quarterly', 88],
    'u-saksham': ['Yearly', 240], 'u-divya': ['Quarterly', 71], 'u-karthik': ['Monthly', 9],
    'u-ananya': ['Monthly', 23], 'u-rohan': ['Monthly', -6], 'u-meera': ['Quarterly', 80],
  };
  users.forEach((u) => {
    const [plan, days] = memberPlans[u.id] || [null, null];
    u.plan = plan;
    u.planExpiry = days === null ? null : iso(days);
  });

  const coaches = [
    { id: 'c-ravi', name: 'Ravi Shankar', match: 'Ravi Shankar', sport: 'Football', experience: 6, color: '#1d7a4f', bio: 'State-league midfielder turned coach. Builds teams that press together and pass with purpose.', speciality: 'Tactics & conditioning' },
    { id: 'c-meena', name: 'Meena Joseph', match: 'Meena Joseph', sport: 'Badminton', experience: 4, color: '#7c3aed', bio: 'Competitive doubles player who makes footwork drills feel like a game.', speciality: 'Footwork & net play' },
    { id: 'c-daniel', name: 'Daniel Mathew', match: 'Coach Daniel', sport: 'Athletics', experience: 3, color: '#0369a1', bio: 'Sprint coach and marathoner. Obsessed with warm-ups, form and injury-free progress.', speciality: 'Sprint & endurance' },
    { id: 'c-arvind', name: 'Arvind Kumar', match: 'Arvind Kumar', sport: 'Cricket', experience: 5, color: '#b45309', bio: 'Former club cricketer and batting mentor. Fixes cover drives in a single net session.', speciality: 'Batting technique' },
    { id: 'c-sara', name: 'Sara Thomas', match: 'Coach Sara', sport: 'Basketball', experience: 2, color: '#ea580c', bio: '3x3 specialist who runs high-energy shooting labs and weekend scrimmages.', speciality: 'Shooting & 3x3' },
    { id: 'c-leena', name: 'Leena Nair', match: 'Coach Leena', sport: 'Swimming', experience: 2, color: '#0e7490', bio: 'Certified swim instructor who has helped 180+ beginners feel confident in the water.', speciality: 'Technique & learn-to-swim' },
  ];

  const reviews = [
    { id: 'rv1', name: 'Sai Sujay', memberId: 'u-sai', sport: 'Football', rating: 5, title: 'Best club experience in the city', text: 'Morning conditioning with Ravi sir changed my game completely. Schedules, registrations, everything is on RALLY — no more missed sessions.', date: iso(-4), color: '#1d7a4f' },
    { id: 'rv2', name: 'Safa', memberId: 'u-safa', sport: 'Badminton', rating: 5, title: 'Coaching that actually improves you', text: 'Meena ma’am spots tiny footwork mistakes and fixes them kindly. The ladder matches every week keep it competitive and fun.', date: iso(-7), color: '#7c3aed' },
    { id: 'rv3', name: 'Saksham', memberId: 'u-saksham', sport: 'Cricket', rating: 5, title: 'Nets, matches, community', text: 'Proper net practice, a club premier league, and coaches who know your name. Yearly plan was an easy decision.', date: iso(-10), color: '#b45309' },
    { id: 'rv4', name: 'Sahana', memberId: 'u-sahana', sport: 'Athletics', rating: 4, title: 'Great track, great people', text: 'Sprint intervals are tough but the pacing groups make every level welcome. Would love one more evening batch.', date: iso(-13), color: '#0369a1' },
    { id: 'rv5', name: 'Divya Rao', memberId: 'u-divya', sport: 'Swimming', rating: 5, title: 'Learned freestyle in two months', text: 'Leena ma’am is patient and precise. Small batches, clean pool, and my breathing finally clicked.', date: iso(-16), color: '#0e7490' },
    { id: 'rv6', name: 'Karthik M', memberId: 'u-karthik', sport: 'Basketball', rating: 4, title: '3x3 nights are addictive', text: 'Shooting lab plus floodlit 3x3 — perfect combo. Courts get busy on weekends, book your slot early on the app.', date: iso(-19), color: '#ea580c' },
    { id: 'rv7', name: 'Ananya Iyer', memberId: 'u-ananya', sport: 'Badminton', rating: 5, title: 'Organised and welcoming', text: 'Joined as a complete beginner and never felt out of place. Coaching is patient, courts are easy to book, and announcements actually reach you here.', date: iso(-23), color: '#db2777' },
    { id: 'rv8', name: 'Meera Joseph', memberId: 'u-meera', sport: 'Cricket', rating: 3, title: 'Good, but weekend nets fill fast', text: 'Coaching is solid and the ground is well kept. Weekend net slots disappear quickly — a waitlist would help.', date: iso(-27), color: '#15803d' },
    { id: 'rv9', name: 'Rohan Shetty', memberId: 'u-rohan', sport: 'Football', rating: 2, title: 'Paused my membership for now', text: 'Training quality is fine, but morning-only football batches do not suit my work schedule. Hoping for evening sessions soon.', date: iso(-31), color: '#475569' },
    { id: 'rv10', name: 'Vikram Reddy', memberId: null, sport: 'Athletics', rating: 5, title: 'Trial session sold it for me', text: 'Booked a trial, got a clear reporting point and a proper warm-up with the squad. Friendly coaches, clean track, zero confusion — I joined the same week.', date: iso(-36), color: '#9333ea' },
  ];

  const payments = [
    { id: 'p1', memberId: 'u-sai', memberName: 'Sai Sujay', plan: 'Quarterly', amount: 2700, date: iso(-28), status: 'Paid', method: 'UPI' },
    { id: 'p2', memberId: 'u-safa', memberName: 'Safa', plan: 'Monthly', amount: 1000, date: iso(-12), status: 'Paid', method: 'UPI' },
    { id: 'p3', memberId: 'u-saksham', memberName: 'Saksham', plan: 'Yearly', amount: 9600, date: iso(-125), status: 'Paid', method: 'Card' },
    { id: 'p4', memberId: 'u-sahana', memberName: 'Sahana', plan: 'Quarterly', amount: 2700, date: iso(-2), status: 'Pending', method: 'UPI' },
    { id: 'p5', memberId: 'u-karthik', memberName: 'Karthik M', plan: 'Monthly', amount: 1000, date: iso(-21), status: 'Paid', method: 'Cash' },
    { id: 'p6', memberId: 'u-divya', memberName: 'Divya Rao', plan: 'Quarterly', amount: 2700, date: iso(-19), status: 'Paid', method: 'UPI' },
    { id: 'p7', memberId: 'u-meera', memberName: 'Meera Joseph', plan: 'Quarterly', amount: 2700, date: iso(-10), status: 'Paid', method: 'Card' },
    { id: 'p8', memberId: 'u-ananya', memberName: 'Ananya Iyer', plan: 'Monthly', amount: 1000, date: iso(-7), status: 'Pending', method: 'UPI' },
  ];

  const enquiries = [
    { id: 'en1', name: 'Nikhil Verma', email: 'nikhil@example.com', phone: '', topic: 'Membership', message: 'Hi! I want to join football training. Can I come for a free trial this Saturday morning?', date: iso(-1), status: 'New' },
    { id: 'en2', name: 'Shreya Kulkarni', email: 'shreya@example.com', phone: '', topic: 'Kids coaching', message: 'Do you have badminton coaching for a 10-year-old? What are the batch timings and fees?', date: iso(-3), status: 'Done' },
  ];

  const settings = {
    clubName: 'RALLY Sports Club',
    whatsapp: '919113555879',
    email: 'psaisujay0420@gmail.com',
    phone: '+91 9113555879',
    address: 'RALLY Sports Club, Greenfield Road, Bengaluru 560001',
    hours: 'Mon–Sat · 5:30 AM – 9:30 PM · Sun · 7:00 AM – 12:00 PM',
  };

  return {
    __v: DB_VERSION,
    users, sessions, events, announcements, messages, attendance, notifications, activity,
    coaches, reviews, plans: PLANS, payments, enquiries, settings,
  };
}
