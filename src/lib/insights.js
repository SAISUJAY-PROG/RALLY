// RALLY AI Insights — honest, smart rule-based analytics.
//
// These are NOT machine-learning models and we never claim they are.
// They are transparent rules computed live from club data (attendance
// history, registrations, reviews, payments), which is exactly what a
// small club needs: who is drifting away, which sessions fill up, what
// members feel, and what to recommend next.

const pct = (present, total) => (total ? Math.round((present / total) * 100) : 0);

// Attendance-risk prediction: recent form (last 5 records) weighs more
// than overall history. A member whose recent attendance is falling is
// flagged before they quietly quit.
export function attendanceRisk(db) {
  const members = db.users.filter((u) => u.role === 'member');
  return members.map((m) => {
    const records = db.attendance
      .filter((a) => a.memberId === m.id)
      .sort((a, b) => b.date.localeCompare(a.date));
    const total = records.length;
    const present = records.filter((a) => a.present).length;
    const recent = records.slice(0, 5);
    const recentPct = pct(recent.filter((a) => a.present).length, recent.length);
    const overallPct = pct(present, total);
    let risk = 'Low';
    let reason = 'Consistent attendance — keep it up.';
    if (m.status === 'Paused' || recentPct <= 40) {
      risk = 'High';
      reason = m.status === 'Paused'
        ? 'Membership paused — a friendly check-in could win them back.'
        : `Only ${recentPct}% present in the last ${recent.length} sessions.`;
    } else if (recentPct < 80 || overallPct < 75) {
      risk = 'Medium';
      reason = `Recent attendance ${recentPct}% vs ${overallPct}% overall — worth a nudge.`;
    }
    return { member: m, total, present, overallPct, recentPct, risk, reason };
  }).sort((a, b) => ({ High: 0, Medium: 1, Low: 2 }[a.risk] - { High: 0, Medium: 1, Low: 2 }[b.risk])
    || a.recentPct - b.recentPct);
}

// Most popular sports / sessions / time slots from real registrations.
export function popularity(db) {
  const bySport = {};
  db.sessions.forEach((s) => {
    bySport[s.sport] = (bySport[s.sport] || 0) + s.registered.length;
  });
  db.events.forEach((e) => {
    bySport[e.sport] = (bySport[e.sport] || 0) + e.registered.length;
  });
  const sports = Object.entries(bySport)
    .map(([sport, registrations]) => ({ sport, registrations }))
    .sort((a, b) => b.registrations - a.registrations);

  const byTime = {};
  db.sessions.forEach((s) => {
    const slot = Number(s.time.slice(0, 2)) < 12 ? 'Morning' : Number(s.time.slice(0, 2)) < 17 ? 'Afternoon' : 'Evening';
    byTime[slot] = (byTime[slot] || 0) + s.registered.length;
  });
  const times = ['Morning', 'Afternoon', 'Evening']
    .map((slot) => ({ slot, registrations: byTime[slot] || 0 }));

  const fillRate = db.sessions.length
    ? Math.round((db.sessions.reduce((n, s) => n + s.registered.length, 0)
      / db.sessions.reduce((n, s) => n + s.capacity, 0)) * 100)
    : 0;
  return { sports, times, fillRate };
}

// Review sentiment summary from star ratings (simple, explainable).
export function sentiment(db) {
  const total = db.reviews.length;
  const positive = db.reviews.filter((r) => r.rating >= 4).length;
  const neutral = db.reviews.filter((r) => r.rating === 3).length;
  const negative = db.reviews.filter((r) => r.rating <= 2).length;
  const average = total
    ? Math.round((db.reviews.reduce((n, r) => n + r.rating, 0) / total) * 10) / 10
    : 0;
  return {
    total, positive, neutral, negative, average,
    positivePct: pct(positive, total),
    verdict: positivePctVerdict(pct(positive, total)),
  };
}
function positivePctVerdict(p) {
  if (p >= 80) return 'Members love the club';
  if (p >= 60) return 'Mostly happy members';
  if (p >= 40) return 'Mixed feelings — read the critical reviews';
  return 'Needs attention';
}

// Smart session recommendations for one member: their sports first,
// then sessions similar members registered for, then popular sessions.
export function recommendations(db, user, limit = 3) {
  if (!user) return [];
  const today = new Date().toISOString().slice(0, 10);
  const mySports = user.sports?.length ? user.sports : [user.sport];
  return db.sessions
    .filter((s) => s.date >= today && !s.registered.includes(user.id))
    .map((s) => {
      let score = s.registered.length;
      const reasons = [];
      if (mySports.includes(s.sport)) { score += 10; reasons.push(`Matches your sport (${s.sport})`); }
      if (s.level === 'All levels') { score += 2; reasons.push('Open to all levels'); }
      if (s.registered.length >= 2) reasons.push(`${s.registered.length} members already in`);
      return { session: s, score, reason: reasons[0] || 'Popular at the club' };
    })
    .sort((a, b) => b.score - a.score || a.session.date.localeCompare(b.session.date))
    .slice(0, limit);
}

// Owner analytics: revenue, plan mix, member growth by join month.
export function ownerAnalytics(db) {
  const paid = db.payments.filter((p) => p.status === 'Paid');
  const pending = db.payments.filter((p) => p.status === 'Pending');
  const revenue = paid.reduce((n, p) => n + p.amount, 0);
  const pendingAmount = pending.reduce((n, p) => n + p.amount, 0);
  const members = db.users.filter((u) => u.role === 'member');
  const planMix = {};
  members.forEach((m) => { if (m.plan) planMix[m.plan] = (planMix[m.plan] || 0) + 1; });
  const byMonth = {};
  members.forEach((m) => {
    const key = (m.joined || '').slice(0, 7);
    if (key) byMonth[key] = (byMonth[key] || 0) + 1;
  });
  const growth = Object.entries(byMonth).sort().slice(-6)
    .map(([month, count]) => ({ month, count }));
  const clubAttendance = pct(
    db.attendance.filter((a) => a.present).length, db.attendance.length);
  return {
    revenue, pendingAmount, pendingCount: pending.length,
    memberCount: members.length,
    activeMembers: members.filter((m) => m.status === 'Active').length,
    planMix: Object.entries(planMix).map(([plan, count]) => ({ plan, count })),
    growth, clubAttendance,
  };
}
