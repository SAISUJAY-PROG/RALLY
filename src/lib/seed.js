// Realistic demo data for RALLY.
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

const DAY = 86400000;
export const iso = (offsetDays) => new Date(Date.now() + offsetDays * DAY).toISOString().slice(0, 10);
export const todayIso = () => iso(0);

export function seedDb() {
  const users = [
    { id: 'u-admin', name: 'Priya Nair', email: 'admin@rally.club', password: 'admin123', role: 'admin', phone: '98450 10001', sport: 'Football', sports: ['Football'], status: 'Active', joined: iso(-420), color: '#123524' },
    { id: 'u-sai', name: 'Sai Sujay', email: 'member@rally.club', password: 'member123', role: 'member', phone: '98450 10005', sport: 'Football', sports: ['Football', 'Athletics'], status: 'Active', joined: iso(-210), color: '#1d7a4f' },
    { id: 'u-safa', name: 'Safa', email: 'safa@rally.club', password: 'member123', role: 'member', phone: '98450 10006', sport: 'Badminton', sports: ['Badminton'], status: 'Active', joined: iso(-180), color: '#7c3aed' },
    { id: 'u-sahana', name: 'Sahana', email: 'sahana@rally.club', password: 'member123', role: 'member', phone: '98450 10007', sport: 'Athletics', sports: ['Athletics', 'Swimming'], status: 'Active', joined: iso(-165), color: '#0369a1' },
    { id: 'u-saksham', name: 'Saksham', email: 'saksham@rally.club', password: 'member123', role: 'member', phone: '98450 10008', sport: 'Cricket', sports: ['Cricket', 'Football'], status: 'Active', joined: iso(-150), color: '#b45309' },
    { id: 'u-divya', name: 'Divya Rao', email: 'divya@rally.club', password: 'member123', role: 'member', phone: '98450 10009', sport: 'Swimming', sports: ['Swimming'], status: 'Active', joined: iso(-120), color: '#0e7490' },
    { id: 'u-karthik', name: 'Karthik M', email: 'karthik@rally.club', password: 'member123', role: 'member', phone: '98450 10010', sport: 'Basketball', sports: ['Basketball'], status: 'Active', joined: iso(-95), color: '#ea580c' },
    { id: 'u-ananya', name: 'Ananya Iyer', email: 'ananya@rally.club', password: 'member123', role: 'member', phone: '98450 10011', sport: 'Badminton', sports: ['Badminton', 'Athletics'], status: 'Active', joined: iso(-60), color: '#db2777' },
    { id: 'u-rohan', name: 'Rohan Shetty', email: 'rohan@rally.club', password: 'member123', role: 'member', phone: '98450 10012', sport: 'Football', sports: ['Football'], status: 'Paused', joined: iso(-300), color: '#475569' },
    { id: 'u-meera', name: 'Meera Joseph', email: 'meera@rally.club', password: 'member123', role: 'member', phone: '98450 10013', sport: 'Cricket', sports: ['Cricket'], status: 'Active', joined: iso(-25), color: '#15803d' },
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
    { id: 'a1', title: 'New morning football batch', body: 'A new 6 AM football batch starts this week on the Main Turf. Check the Schedule page and register for your sessions.', category: 'Schedule update', date: iso(-1), author: 'Priya Nair' },
    { id: 'a2', title: 'Inter-Club Football Cup — registrations open', body: 'Squad registrations for the Inter-Club Football Cup are open. Register from the Events page before slots fill up.', category: 'Event', date: iso(-2), author: 'Priya Nair' },
    { id: 'a3', title: 'Pool maintenance on Sunday morning', body: 'The pool will open one hour later this Sunday for routine maintenance. The technique batch moves to 9 AM.', category: 'Notice', date: iso(-3), author: 'Priya Nair' },
    { id: 'a4', title: 'Welcome to RALLY!', body: 'Our club now runs on RALLY — members, training schedules, events and announcements, all in one place. Say hello in the club discussion below.', category: 'Club news', date: iso(-6), author: 'Priya Nair' },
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

  const attendance = [
    { id: 'at1', sessionId: 's0', memberId: 'u-sai', date: iso(-2), present: true },
    { id: 'at2', sessionId: 's0', memberId: 'u-saksham', date: iso(-2), present: true },
    { id: 'at3', sessionId: 's0', memberId: 'u-rohan', date: iso(-2), present: false },
    { id: 'at4', sessionId: 's-1', memberId: 'u-sahana', date: iso(-4), present: true },
    { id: 'at5', sessionId: 's-1', memberId: 'u-sai', date: iso(-4), present: true },
    { id: 'at6', sessionId: 's-1', memberId: 'u-ananya', date: iso(-4), present: true },
    { id: 'at7', sessionId: 's0', memberId: 'u-safa', date: iso(-9), present: true },
    { id: 'at8', sessionId: 's-1', memberId: 'u-sai', date: iso(-11), present: false },
    { id: 'at9', sessionId: 's-1', memberId: 'u-sai', date: iso(-18), present: true },
  ];

  const notifications = [
    { id: 'n1', title: 'New announcement', body: 'New morning football batch — check the Schedule page.', date: iso(-1), forRole: 'all', readBy: [] },
    { id: 'n2', title: 'Event registrations open', body: 'Inter-Club Football Cup registrations are open.', date: iso(-2), forRole: 'all', readBy: [] },
    { id: 'n3', title: 'Schedule update', body: 'Sunday swimming batch moves to 9 AM this week.', date: iso(-3), forRole: 'all', readBy: [] },
  ];

  const activity = [
    { id: 'ac1', text: 'Sai Sujay registered for Inter-Club Football Cup', date: iso(0) },
    { id: 'ac2', text: 'Priya Nair published “New morning football batch”', date: iso(-1) },
    { id: 'ac3', text: 'Safa started a discussion in Club Talk', date: iso(-1) },
    { id: 'ac4', text: 'Meera Joseph joined the club (Cricket)', date: iso(-2) },
    { id: 'ac5', text: 'Attendance marked for Football — Fitness Testing', date: iso(-2) },
  ];

  return { users, sessions, events, announcements, messages, attendance, notifications, activity };
}
