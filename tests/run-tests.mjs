// Automated checks for RALLY data + AI insights logic (node, no browser).
import { seedDb, SPORTS } from '../src/lib/seed.js';
import { attendanceRisk, popularity, sentiment, recommendations, ownerAnalytics } from '../src/lib/insights.js';
import { createHash } from 'node:crypto';

let pass = 0, fail = 0;
const t = (name, cond) => { cond ? pass++ : fail++; console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}`); };
const db = seedDb();
const hash = (p) => createHash('sha256').update(p).digest('hex');

// Roles
for (const [role, email, pw] of [['member','member@rally.club','member123'],['coach','coach@rally.club','coach123'],['admin','admin@rally.club','admin123'],['owner','owner@rally.club','owner123']]) {
  const u = db.users.find(x => x.email === email);
  t(`TC-role-${role}: ${role} account exists with hashed password`, !!u && u.role === role && u.passwordHash === hash(pw));
}
t('No plaintext passwords stored', db.users.every(u => !('password' in u)));

// Honest numbers
const sai = db.attendance.filter(a => a.memberId === 'u-sai');
t('Sai attendance 17/20 = 85%', sai.length === 20 && sai.filter(a=>a.present).length === 17);
t('Club attendance 74/92', db.attendance.length === 92 && db.attendance.filter(a=>a.present).length === 74);
const avg = db.reviews.reduce((n,r)=>n+r.rating,0)/db.reviews.length;
t('Reviews average exactly 4.3', Math.abs(avg-4.3) < 1e-9);
t('Coach experience sums to 22 years', db.coaches.reduce((n,c)=>n+c.experience,0) === 22);
t('WhatsApp only Sai number', db.settings.whatsapp === '919113555879');
t('Gmail only Sai email', db.settings.email === 'psaisujay0420@gmail.com');
t('Six sports with coaches', SPORTS.length === 6 && db.coaches.length === 6);

// AI insights
const risks = attendanceRisk(db);
t('AI risk covers all members', risks.length === db.users.filter(u=>u.role==='member').length);
t('AI flags paused Rohan high risk', risks.find(r=>r.member.id==='u-rohan')?.risk === 'High');
t('AI risk sorted high first', risks[0].risk === 'High');
const pop = popularity(db);
t('Popularity lists sports with registrations', pop.sports.length >= 4 && pop.sports[0].registrations >= pop.sports.at(-1).registrations);
t('Popularity time slots present', pop.times.length === 3);
const sent = sentiment(db);
t('Sentiment counts add up', sent.positive+sent.neutral+sent.negative === sent.total && sent.average === 4.3);
t('Sentiment positive 8/10 = 80%', sent.positive === 8 && sent.positivePct === 80);
const me = db.users.find(u=>u.id==='u-sai');
const recs = recommendations(db, me);
t('Recommendations for Sai (<=3, not already registered)', recs.length>0 && recs.length<=3 && recs.every(r=>!r.session.registered.includes('u-sai')));
t('Recommendation has reason', recs.every(r=>r.reason.length>3));
const oa = ownerAnalytics(db);
t('Owner revenue = paid payments sum', oa.revenue === db.payments.filter(p=>p.status==='Paid').reduce((n,p)=>n+p.amount,0));
t('Owner pending tracked', oa.pendingCount === 2 && oa.pendingAmount === 3700);
t('Owner plan mix covers members with plans', oa.planMix.reduce((n,p)=>n+p.count,0) === 9);
t('Club attendance 80% rounded', oa.clubAttendance === 80);

// Data integrity
t('Sessions reference real members', db.sessions.every(s=>s.registered.every(id=>db.users.some(u=>u.id===id))));
t('Events reference real members', db.events.every(e=>e.registered.every(id=>db.users.some(u=>u.id===id))));
t('Coach sessions exist for Ravi (coach login)', db.sessions.filter(s=>s.coach==='Ravi Shankar').length >= 3);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
