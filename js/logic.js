/* Padhai core logic: pure functions, no DOM. Used by app.js and by logic.test.js in Node. */
(function (root) {
  'use strict';

  // ---------- dates (local, as YYYY-MM-DD strings) ----------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDay(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parseDay(s); d.setDate(d.getDate() + n); return ymd(d); }
  function diffDays(a, b) { return Math.round((parseDay(b) - parseDay(a)) / 86400000); }
  function weekday(s) { return parseDay(s).getDay(); } // 0 Sun .. 6 Sat
  function weekStart(s) { var w = weekday(s); return addDays(s, w === 0 ? -6 : 1 - w); } // Monday
  function fmtDay(s) {
    var M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var d = parseDay(s); return d.getDate() + ' ' + M[d.getMonth()];
  }

  // ---------- state ----------
  var DEFAULT_SETTINGS = {
    paper: 'BT',
    examDate: '2027-02-06',
    dailyGoal: 6,
    finishBy: '2027-01-25',
    finalWeeksOn: true,
    finalWeeksFrom: '2027-01-20',
    reminderOn: false,
    reminderTime: '07:00',
    revGaps: [3, 7, 21],
    bestHoursPlan: true,
    pyqPerDay: 20,
    focusMinutes: 25,
    speakQuotes: true,
    newCards: 20
  };

  var DEFAULT_CHECKLIST = [
    ['Download admit card', 'January'],
    ['Check centre & route', 'After card'],
    ['Practise on the virtual calculator', 'Now'],
    ['Full mock at your slot time', 'Weekly'],
    ['Shift sleep to exam timing', 'Last week'],
    ['Pack printed admit card + photo ID', 'Day before']
  ];

  function freshState(syl, today) {
    var topics = {};
    syl.topics.forEach(function (t) {
      topics[t.id] = { status: 0, conf: 0, rev: 0, learnedOn: null, due: null, pyq: 0, high: t.high, notes: '' };
    });
    return {
      v: 1,
      createdOn: today,
      setupDone: false,
      settings: JSON.parse(JSON.stringify(DEFAULT_SETTINGS)),
      topics: topics,
      custom: [],
      logs: [],
      sessions: [],
      mistakes: [],
      targets: [],
      mocks: [],
      checklist: DEFAULT_CHECKLIST.map(function (c, i) { return { id: 'c' + i, text: c[0], when: c[1], done: false }; }),
      plans: {},
      ticks: {},
      learned: {},
      highFrom: syl.pyq ? 'pyq-v1' : null,
      watch: null,
      cards: {},
      myCards: [],
      cardDay: null,
      milestone: null
    };
  }

  // Fill gaps after loading an older or partial save.
  function migrate(state, syl, today) {
    var base = freshState(syl, today);
    if (!state || typeof state !== 'object') return base;
    // First load with past-paper counts: replace the old guessed "High weight" flags once.
    if (syl.pyq && state.highFrom !== 'pyq-v1' && state.topics) {
      syl.topics.forEach(function (t) { if (state.topics[t.id]) state.topics[t.id].high = t.high; });
      state.highFrom = 'pyq-v1';
    }
    Object.keys(base).forEach(function (k) { if (state[k] === undefined) state[k] = base[k]; });
    Object.keys(base.settings).forEach(function (k) { if (state.settings[k] === undefined) state.settings[k] = base.settings[k]; });
    syl.topics.forEach(function (t) { if (!state.topics[t.id]) state.topics[t.id] = base.topics[t.id]; });
    return state;
  }

  // Merged topic list: syllabus + custom topics, minus removed ones.
  function allTopics(state, syl) {
    var out = [];
    var order = 0;
    syl.sections.forEach(function (sec) {
      sec.subjects.forEach(function (sub) {
        sub.topics.forEach(function (id) {
          var base = syl.byId[id];
          var st = state.topics[id];
          if (!st || st.removed) return;
          out.push(merge(base, st, order++));
        });
        state.custom.forEach(function (c) {
          if (c.subjectId === sub.id) {
            var st2 = state.topics[c.id];
            if (st2 && !st2.removed) out.push(merge(c, st2, order++));
          }
        });
      });
    });
    return out;
  }
  function merge(base, st, order) {
    return {
      id: base.id, name: st.name || base.name, keys: base.keys || '', sectionId: base.sectionId, subjectId: base.subjectId,
      status: st.status, conf: st.conf, rev: st.rev, learnedOn: st.learnedOn, due: st.due, pyq: st.pyq || 0,
      high: !!st.high, notes: st.notes || '', custom: !!base.custom, order: order,
      asked: base.asked || 0, askedYears: base.askedYears || []
    };
  }

  function indexSyllabus(syl) {
    syl.byId = {};
    syl.sectionById = {};
    syl.subjectById = {};
    syl.topics.forEach(function (t) { syl.byId[t.id] = t; });
    syl.sections.forEach(function (s) {
      syl.sectionById[s.id] = s;
      s.subjects.forEach(function (sub) { sub.sectionId = s.id; syl.subjectById[sub.id] = sub; });
    });
    return syl;
  }

  // ---------- logs & topic actions ----------
  var seq = 0;
  function uid(p) { seq = (seq + 1) % 1000; return (p || 'x') + Date.now().toString(36) + seq.toString(36) + Math.random().toString(36).slice(2, 5); }

  function addLog(state, e) {
    var log = { id: uid('l'), date: e.date, ts: e.ts || Date.now(), kind: e.kind, value: e.value || 0, topicId: e.topicId || null, sectionId: e.sectionId || null, source: e.source || 'log' };
    state.logs.push(log);
    return log;
  }

  function capDue(state, d, today) {
    var last = addDays(state.settings.examDate, -2);
    if (d > last) d = last > today ? last : addDays(today, 1);
    return d;
  }

  function markDone(state, syl, id, today, ts) {
    var t = state.topics[id];
    if (!t || t.status === 2) return false;
    t.status = 2;
    t.learnedOn = today;
    if (t.rev === 0) t.due = capDue(state, addDays(today, state.settings.revGaps[0]), today);
    addLog(state, { date: today, ts: ts, kind: 'done', topicId: id, sectionId: sectionOf(state, syl, id) });
    return true;
  }

  function markRevision(state, syl, id, today, ts) {
    var t = state.topics[id];
    if (!t) return false;
    if (t.status !== 2) { t.status = 2; t.learnedOn = t.learnedOn || today; }
    if (t.rev >= 3) return false;
    t.rev += 1;
    t.due = t.rev < 3 ? capDue(state, addDays(today, state.settings.revGaps[t.rev]), today) : null;
    addLog(state, { date: today, ts: ts, kind: 'rev', value: t.rev, topicId: id, sectionId: sectionOf(state, syl, id) });
    return true;
  }

  function setStatus(state, syl, id, status, today) {
    var t = state.topics[id];
    if (!t) return;
    if (status === 2) return markDone(state, syl, id, today);
    t.status = status;
    if (status === 0) { t.due = null; }
  }

  // Topics ticked during setup: mark done and spread first revisions over two weeks, weakest first.
  function applyCovered(state, ids, today) {
    var list = ids.filter(function (id) { return state.topics[id]; });
    list.forEach(function (id) {
      var t = state.topics[id];
      t.status = 2; t.rev = 0; t.learnedOn = t.learnedOn || today;
    });
    scheduleCovered(state, list, today);
  }
  function scheduleCovered(state, ids, today) {
    var list = ids.slice().sort(function (a, b) { return (state.topics[a].conf || 0) - (state.topics[b].conf || 0); });
    var perDay = Math.max(1, Math.ceil(list.length / 14));
    list.forEach(function (id, i) {
      state.topics[id].due = capDue(state, addDays(today, 1 + Math.floor(i / perDay)), today);
    });
  }

  function sectionOf(state, syl, id) {
    if (syl.byId[id]) return syl.byId[id].sectionId;
    for (var i = 0; i < state.custom.length; i++) if (state.custom[i].id === id) return state.custom[i].sectionId;
    return null;
  }

  // ---------- stats ----------
  function topicScore(t) {
    var w = t.status === 2 ? (t.rev >= 1 ? 1 : 0.8) : t.status === 1 ? 0.35 : 0;
    return w * (t.conf / 5);
  }
  function stats(list) {
    var n = list.length, done = 0, confSum = 0, rated = 0, ready = 0;
    list.forEach(function (t) {
      if (t.status === 2) done++;
      if (t.conf > 0) { confSum += t.conf; rated++; }
      ready += topicScore(t);
    });
    return {
      total: n, done: done,
      pct: n ? Math.round((done / n) * 100) : 0,
      conf: rated ? Math.round((confSum / rated) * 10) / 10 : 0,
      readiness: n ? Math.round((ready / n) * 100) : 0
    };
  }

  function sectionStats(state, syl) {
    var list = allTopics(state, syl);
    return syl.sections.map(function (s) {
      var st = stats(list.filter(function (t) { return t.sectionId === s.id; }));
      st.id = s.id; st.name = s.name; st.short = s.short;
      return st;
    });
  }

  function weakSpots(state, syl, today, n) {
    var out = [];
    allTopics(state, syl).forEach(function (t) {
      var why = null, score = 0;
      if (t.status > 0 && t.conf > 0 && t.conf <= 2) { why = 'Low confidence'; score = 10 - t.conf * 2; }
      else if (t.status === 2 && t.rev === 0 && t.due && t.due < today) { why = 'Revision overdue'; score = 6 + Math.min(diffDays(t.due, today), 7) / 2; }
      else if (t.status === 2 && t.conf === 0) { why = 'Not rated'; score = 3; }
      else if (t.status === 0 && t.high) { why = 'Not started'; score = 3; }
      if (why) out.push({ id: t.id, name: t.name, why: why, score: score * (t.high ? 2 : 1), order: t.order });
    });
    out.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    return n ? out.slice(0, n) : out;
  }

  function pace(state, syl, today) {
    var list = allTopics(state, syl);
    var remaining = list.filter(function (t) { return t.status !== 2; }).length;
    var daysLeft = Math.max(1, diffDays(today, state.settings.finishBy));
    var perWeek = remaining ? Math.ceil(remaining / (daysLeft / 7)) : 0;
    var from = addDays(today, -6);
    var last7 = state.logs.filter(function (l) { return l.kind === 'done' && l.date >= from && l.date <= today; }).length;
    return { remaining: remaining, daysLeft: daysLeft, perWeek: perWeek, last7: last7, behind: remaining > 0 && last7 < perWeek };
  }

  function sumLogs(state, kind, from, to, sectionId) {
    var s = 0;
    state.logs.forEach(function (l) {
      if (l.kind === kind && l.date >= from && l.date <= to && (!sectionId || l.sectionId === sectionId)) s += kind === 'hours' || kind === 'pyq' ? l.value : 1;
    });
    return Math.round(s * 100) / 100;
  }

  function weekHours(state, today) {
    var start = weekStart(today);
    var out = [];
    for (var i = 0; i < 7; i++) {
      var d = addDays(start, i);
      out.push({ date: d, hours: sumLogs(state, 'hours', d, d), future: d > today, today: d === today });
    }
    return out;
  }

  // ---------- targets ----------
  function targetProgress(state, syl, t, today) {
    var to = t.due < today ? t.due : today;
    var v = 0;
    if (t.kind === 'hours') v = sumLogs(state, 'hours', t.from, to, t.sectionId);
    else if (t.kind === 'pyq') v = sumLogs(state, 'pyq', t.from, to, t.sectionId);
    else if (t.kind === 'topics') v = sumLogs(state, 'done', t.from, to, t.sectionId);
    else if (t.kind === 'revision') v = sumLogs(state, 'rev', t.from, to, t.sectionId);
    else if (t.kind === 'mock') v = state.mocks.filter(function (m) { return m.date >= t.from && m.date <= to; }).length;
    v = Math.round(v * 10) / 10;
    return { value: Math.min(v, t.goal), raw: v, pct: Math.min(100, Math.round((v / t.goal) * 100)), met: v >= t.goal, overdue: today > t.due && v < t.goal };
  }

  // ---------- daily plan ----------
  function isFinalWeeks(state, today) {
    return !!state.settings.finalWeeksOn && today >= state.settings.finalWeeksFrom && today <= state.settings.examDate;
  }

  function revisionsDue(state, syl, today) {
    return allTopics(state, syl).filter(function (t) { return t.status === 2 && t.rev < 3 && t.due && t.due <= today; })
      .sort(function (a, b) { return a.due < b.due ? -1 : a.due > b.due ? 1 : a.conf - b.conf || a.order - b.order; });
  }

  function buildPlan(state, syl, today) {
    var final = isFinalWeeks(state, today);
    var items = [];
    var due = revisionsDue(state, syl, today).slice(0, final ? 8 : 5);
    due.forEach(function (t) { items.push({ key: 'r:' + t.id, kind: 'rev', topicId: t.id, round: t.rev + 1 }); });
    if (!final) {
      var list = allTopics(state, syl);
      var remaining = list.filter(function (t) { return t.status !== 2; });
      var daysLeft = Math.max(1, diffDays(today, state.settings.finishBy));
      var n = remaining.length ? Math.max(1, Math.min(4, Math.ceil(remaining.length / daysLeft))) : 0;
      remaining.sort(function (a, b) {
        return (b.status === 1) - (a.status === 1) || (b.high - a.high) || a.order - b.order;
      });
      remaining.slice(0, n).forEach(function (t) { items.push({ key: 'n:' + t.id, kind: 'new', topicId: t.id }); });
      var sec = remaining.length ? remaining[0].sectionId : (due[0] && due[0].sectionId) || null;
      items.push({ key: 'p:' + today, kind: 'pyq', sectionId: sec, goal: state.settings.pyqPerDay });
    } else {
      // Final weeks: keep at least 4 revisions a day by pulling the next ones forward, weakest first.
      if (due.length < 4) {
        var have = {}; due.forEach(function (t) { have[t.id] = 1; });
        allTopics(state, syl).filter(function (t) { return t.status === 2 && t.rev < 3 && !have[t.id]; })
          .sort(function (a, b) { return a.conf - b.conf || ((a.due || '9') < (b.due || '9') ? -1 : 1); })
          .slice(0, 4 - due.length)
          .forEach(function (t) { items.push({ key: 'r:' + t.id, kind: 'rev', topicId: t.id, round: t.rev + 1, early: true }); });
      }
      var open = state.mistakes.filter(function (m) { return !m.reviewed; }).length;
      if (open) items.push({ key: 'f:' + today, kind: 'fix', goal: Math.min(open, 10) });
    }
    var wd = weekday(today);
    var lastMock = state.mocks.reduce(function (m, x) { return x.date > m ? x.date : m; }, '');
    var mockDue = final ? (wd === 0 || wd === 6) : (wd === 0 && (!lastMock || diffDays(lastMock, today) >= 6));
    if (mockDue) items.push({ key: 'm:' + today, kind: 'mock' });
    return items;
  }

  // Plan is fixed once made for a day so ticking items doesn't reshuffle the list.
  function planFor(state, syl, today) {
    if (!state.plans[today]) {
      state.plans[today] = buildPlan(state, syl, today);
      var keep = {};
      Object.keys(state.plans).sort().slice(-14).forEach(function (k) { keep[k] = state.plans[k]; });
      state.plans = keep;
    }
    return state.plans[today];
  }

  // Topics she picks herself. New -> 'new', done but not fully revised -> next revision, else free study.
  function addToPlan(state, syl, today, topicId) {
    var plan = planFor(state, syl, today);
    if (plan.some(function (p) { return p.topicId === topicId; })) return { ok: false, reason: 'already' };
    var t = state.topics[topicId];
    if (!t || t.removed) return { ok: false, reason: 'missing' };
    var item = t.status !== 2 ? { key: 'n:' + topicId, kind: 'new', topicId: topicId }
      : t.rev < 3 ? { key: 'r:' + topicId, kind: 'rev', topicId: topicId, round: t.rev + 1 }
      : { key: 's:' + topicId, kind: 'study', topicId: topicId };
    item.manual = true;
    var firstOther = plan.findIndex(function (p) { return p.kind === 'pyq' || p.kind === 'fix' || p.kind === 'mock'; });
    if (firstOther < 0) plan.push(item); else plan.splice(firstOther, 0, item);
    return { ok: true, item: item };
  }
  function removeFromPlan(state, today, key) {
    var plan = state.plans[today] || [];
    state.plans[today] = plan.filter(function (p) { return p.key !== key; });
    return plan.length !== state.plans[today].length;
  }
  // Rebuild the automatic part of today's plan but keep what she added herself.
  function rebuildPlan(state, syl, today) {
    var mine = (state.plans[today] || []).filter(function (p) { return p.manual; });
    delete state.plans[today];
    var plan = planFor(state, syl, today);
    mine.forEach(function (m) { if (!plan.some(function (p) { return p.topicId === m.topicId; })) plan.unshift(m); });
    return plan;
  }

  function planItemDone(state, item, today) {
    var ticks = state.ticks[today] || {};
    if (ticks[item.key]) return true;
    if (item.kind === 'new') { var t = state.topics[item.topicId]; return !!t && t.status === 2; }
    if (item.kind === 'rev') return state.logs.some(function (l) { return l.kind === 'rev' && l.topicId === item.topicId && l.date === today; });
    if (item.kind === 'pyq') return sumLogs(state, 'pyq', today, today) >= item.goal;
    if (item.kind === 'mock') return state.mocks.some(function (m) { return m.date === today; });
    if (item.kind === 'fix') return state.mistakes.filter(function (m) { return m.reviewedOn === today; }).length >= item.goal;
    return false;
  }

  // ---------- best hours ----------
  function bestHours(state, now) {
    var nowD = new Date(now);
    var today = ymd(nowD);
    var from = addDays(today, -13);
    var mins = new Array(24).fill(0), outs = new Array(24).fill(0);
    var days = {};
    state.sessions.forEach(function (s) {
      var d = ymd(new Date(s.start));
      if (d < from || d > today) return;
      days[d] = 1;
      var t = s.start, left = s.minutes;
      while (left > 0) {
        var h = new Date(t).getHours();
        var minsToNext = 60 - new Date(t).getMinutes();
        var take = Math.min(left, minsToNext);
        mins[h] += take; left -= take; t += take * 60000;
      }
    });
    state.logs.forEach(function (l) {
      if (l.date < from || l.date > today || l.kind === 'hours') return;
      var w = l.kind === 'pyq' ? l.value / 5 : 1;
      outs[new Date(l.ts).getHours()] += w;
    });
    var nDays = Object.keys(days).length;
    var need = 10;
    var totalM = mins.reduce(function (a, b) { return a + b; }, 0);
    var totalO = outs.reduce(function (a, b) { return a + b; }, 0);
    var bars = [];
    for (var h = 6; h < 24; h++) bars.push({ hour: h, rate: mins[h] ? outs[h] / mins[h] * 60 : 0, minutes: mins[h] });
    var best = null;
    for (var s2 = 5; s2 <= 21; s2++) {
      var m = mins[s2] + mins[s2 + 1] + mins[s2 + 2], o = outs[s2] + outs[s2 + 1] + outs[s2 + 2];
      if (m < 90 || mins[s2] < 15 || mins[s2 + 2] < 15) continue;
      var r = o / m;
      if (!best || r > best.r) best = { start: s2, end: s2 + 3, r: r };
    }
    var overall = totalM ? totalO / totalM : 0;
    return {
      ready: nDays >= need && !!best && overall > 0,
      days: nDays, need: need, bars: bars,
      start: best ? best.start : null, end: best ? best.end : null,
      ratio: best && overall ? Math.round((best.r / overall) * 10) / 10 : null
    };
  }
  function hourLabel(h) {
    var hh = h % 24, ap = hh < 12 ? 'am' : 'pm', x = hh % 12 || 12;
    return { n: x, ap: ap };
  }
  function windowLabel(start, end) {
    var a = hourLabel(start), b = hourLabel(end);
    return a.ap === b.ap ? a.n + '–' + b.n + ' ' + b.ap : a.n + ' ' + a.ap + '–' + b.n + ' ' + b.ap;
  }

  // ---------- log parser ----------
  var STOP = ('a an the of and in on for with my i did do was to from at by some more then also today ' +
    'hrs hr hour hours h min mins minute minutes pyq pyqs question questions qs ques q problems problem mcq mcqs ' +
    'finished finish completed complete done covered learnt learned studied study studying read reading revised revise revision revisited reviewed ' +
    'practised practiced practice solved solve topic chapter around about nearly almost').split(' ');
  var STOPSET = {};
  STOP.forEach(function (w) { STOPSET[w] = 1; });
  var NUMWORDS = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, fifteen: 15, twenty: 20, thirty: 30, forty: 40, fifty: 50, half: 0.5 };

  function norm(s) { return (s || '').toLowerCase().replace(/[–—]/g, ' ').replace(/[^a-z0-9.+\- ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function tokens(s) {
    return norm(s).replace(/[.+\-]/g, ' ').split(' ').filter(function (w) { return w && !STOPSET[w] && !/^\d+$/.test(w); });
  }

  function buildIndex(state, syl) {
    var list = allTopics(state, syl);
    var learned = state.learned || {};
    return list.map(function (t) {
      var sub = syl.subjectById[t.subjectId], sec = syl.sectionById[t.sectionId];
      var nameT = tokens(t.name + ' ' + (t.keys || ''));
      var extra = Object.keys(learned).filter(function (k) { return learned[k] === t.id; }).join(' ');
      return {
        id: t.id, name: t.name, sectionId: t.sectionId, subjectId: t.subjectId, order: t.order, high: t.high,
        set: toSet(nameT.concat(tokens(extra))),
        groupSet: toSet(tokens((sub ? sub.name : '') + ' ' + (sec ? sec.name + ' ' + sec.short : '')))
      };
    });
  }
  function toSet(arr) { var s = {}; arr.forEach(function (w) { s[w] = 1; }); return s; }

  function scoreSet(q, set) {
    var s = 0;
    q.forEach(function (w) {
      if (set[w]) { s += 3; return; }
      if (w.length >= 4) {
        for (var k in set) {
          if (k.length >= 4 && (k.indexOf(w) === 0 || w.indexOf(k) === 0)) { s += 1.5; return; }
        }
      }
    });
    return s;
  }

  // Best topic for a phrase. Returns {topicId, sectionId, sure}.
  function matchTopic(phrase, index, learned) {
    var q = tokens(phrase);
    if (!q.length) return null;
    var key = q.join(' ');
    if (learned && learned[key]) {
      var hit = index.filter(function (x) { return x.id === learned[key]; })[0];
      if (hit) return { topicId: hit.id, sectionId: hit.sectionId, sure: true };
    }
    var best = null, second = 0;
    index.forEach(function (x) {
      var s = scoreSet(q, x.set) + scoreSet(q, x.groupSet) * 0.3 + (x.high ? 0.05 : 0);
      if (!best || s > best.s) { second = best ? best.s : 0; best = { x: x, s: s }; }
      else if (s > second) second = s;
    });
    if (!best || best.s < 2.5) {
      // Maybe it names a whole section/subject (e.g. "genetics").
      var g = null;
      index.forEach(function (x) { var s = scoreSet(q, x.groupSet); if (s >= 3 && (!g || s > g.s)) g = { x: x, s: s }; });
      return g ? { topicId: null, sectionId: g.x.sectionId, sure: false } : null;
    }
    var groupOnly = scoreSet(q, best.x.set) < 3 && scoreSet(q, best.x.groupSet) >= 3;
    return { topicId: groupOnly ? null : best.x.id, sectionId: best.x.sectionId, sure: best.s - second >= 2 };
  }

  function num(s) {
    if (s == null) return null;
    if (NUMWORDS[s] != null) return NUMWORDS[s];
    var v = parseFloat(s);
    return isNaN(v) ? null : v;
  }

  var NUM = '(\\d+(?:\\.\\d+)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|forty|fifty|half)';
  var RE_HOURS = new RegExp(NUM + '\\s*(?:and\\s+(?:a\\s+)?half\\s+)?(?:hours?|hrs?|h)\\b', 'i');
  var RE_HALF = /\b(?:and\s+(?:a\s+)?half)\b/i;
  var RE_AN_HOUR = /\b(?:an|one)\s+hour\b/i;
  var RE_HALF_HOUR = /\bhalf\s+(?:an\s+)?hour\b/i;
  var RE_MINS = new RegExp(NUM + '\\s*(?:minutes?|mins?|m)\\b', 'i');
  var RE_PYQ = new RegExp(NUM + '\\s*(?:pyqs?|questions?|qs|ques|problems?|mcqs?|numericals?)\\b', 'i');
  var RE_PYQ_AFTER = new RegExp('\\b(?:pyqs?|questions?)\\b([^\\d]{0,24}?)' + NUM + '\\b', 'i');
  var RE_DONE = /\b(finished|finish|completed|complete|done|covered|learnt|learned|over)\b/i;
  var RE_REV = /\b(revised|revise|revision|revisited|reviewed|re-?read)\b/i;
  var RE_STUDY = /\b(studied|study|studying|read|reading|started|learning|watched|lecture)\b/i;

  function splitChunks(text) {
    var out = [];
    String(text || '').split(/[,;\n]+|\.\s+/).forEach(function (part) {
      norm(part).split(/\s*(?:\band then\b|\bthen\b|\band also\b|\balso\b|\band\b(?!\s+(?:a\s+)?half))\s*/i).forEach(function (c) {
        c = c.trim(); if (c) out.push(c);
      });
    });
    return out;
  }

  function parseLog(text, state, syl) {
    var index = buildIndex(state, syl);
    var learned = state.learned || {};
    var out = [];
    var lastTopic = null, lastSection = null, lastKind = null;
    splitChunks(text).forEach(function (chunk) {
      var c = ' ' + chunk + ' ';
      var hours = null, pyq = null, kind = null;
      var m;
      if (RE_HALF_HOUR.test(c)) { hours = 0.5; c = c.replace(RE_HALF_HOUR, ' '); }
      else if ((m = c.match(RE_HOURS))) { hours = num(m[1].toLowerCase()); if (RE_HALF.test(m[0])) hours += 0.5; c = c.replace(m[0], ' '); }
      else if (RE_AN_HOUR.test(c)) { hours = 1; c = c.replace(RE_AN_HOUR, ' '); }
      else if ((m = c.match(RE_MINS))) { hours = Math.round((num(m[1].toLowerCase()) / 60) * 100) / 100; c = c.replace(m[0], ' '); }
      if ((m = c.match(RE_PYQ))) { pyq = num(m[1].toLowerCase()); c = c.replace(m[0], ' '); }
      else if ((m = c.match(RE_PYQ_AFTER))) { pyq = num(m[2].toLowerCase()); c = c.replace(m[0], ' ' + m[1] + ' '); }
      if (RE_REV.test(c)) kind = 'rev';
      else if (RE_DONE.test(c)) kind = 'done';
      else if (RE_STUDY.test(c)) kind = 'study';
      var rest = c.replace(/\b\d+(?:\.\d+)?\b/g, ' ');
      var hit = matchTopic(rest, index, learned);
      var topicId = hit ? hit.topicId : null;
      var sectionId = hit ? hit.sectionId : null;
      var sure = hit ? hit.sure : false;
      if (!hit && (hours != null || pyq != null || kind)) { topicId = lastTopic; sectionId = lastSection; sure = !!lastTopic; }
      var phrase = tokens(rest).join(' ');
      // "revised glycolysis, TCA and ETC": a bare topic after a done/revised clause gets the same action.
      if (!kind && hours == null && pyq == null && topicId && (lastKind === 'done' || lastKind === 'rev')) kind = lastKind;
      var dup = (kind === 'done' || kind === 'rev') && out.some(function (x) { return x.kind === kind && x.topicId === topicId; });
      if (dup) kind = null;
      if (hours != null && hours > 0) out.push({ kind: 'hours', value: hours, topicId: topicId, sectionId: sectionId, sure: sure, phrase: phrase });
      if (pyq != null && pyq > 0) out.push({ kind: 'pyq', value: Math.round(pyq), topicId: topicId, sectionId: sectionId, sure: sure, phrase: phrase });
      if (kind === 'done' || kind === 'rev') out.push({ kind: kind, value: 1, topicId: topicId, sectionId: sectionId, sure: sure && !!topicId, phrase: phrase });
      else if (kind === 'study' && hours == null && pyq == null && topicId) out.push({ kind: 'study', value: 0, topicId: topicId, sectionId: sectionId, sure: sure, phrase: phrase });
      if (kind === 'done' || kind === 'rev') lastKind = kind;
      else if (hours != null || pyq != null) lastKind = null;
      if (topicId) { lastTopic = topicId; lastSection = sectionId; }
      else if (sectionId) { lastSection = sectionId; }
    });
    return out;
  }

  // Remember a corrected match so the same words map to that topic next time.
  function learnPhrase(state, phrase, topicId) {
    if (!phrase || !topicId) return;
    state.learned = state.learned || {};
    state.learned[phrase] = topicId;
  }

  function applyEntries(state, syl, entries, today, ts) {
    var n = 0;
    entries.forEach(function (e) {
      if (e.kind === 'hours') { addLog(state, { date: today, ts: ts, kind: 'hours', value: e.value, topicId: e.topicId, sectionId: e.sectionId || sectionOf(state, syl, e.topicId) }); n++; }
      else if (e.kind === 'pyq') {
        addLog(state, { date: today, ts: ts, kind: 'pyq', value: e.value, topicId: e.topicId, sectionId: e.sectionId || sectionOf(state, syl, e.topicId) });
        if (e.topicId && state.topics[e.topicId]) state.topics[e.topicId].pyq = (state.topics[e.topicId].pyq || 0) + e.value;
        n++;
      }
      else if (e.kind === 'done' && e.topicId) { if (markDone(state, syl, e.topicId, today, ts)) n++; }
      else if (e.kind === 'rev' && e.topicId) { if (markRevision(state, syl, e.topicId, today, ts)) n++; }
      else if (e.kind === 'study' && e.topicId) { var t = state.topics[e.topicId]; if (t && t.status === 0) { t.status = 1; n++; } }
      if (e.kind === 'hours' && e.topicId && state.topics[e.topicId] && state.topics[e.topicId].status === 0) state.topics[e.topicId].status = 1;
    });
    return n;
  }

  // ---------- export ----------
  function csv(state, syl) {
    var name = {};
    allTopics(state, syl).forEach(function (t) { name[t.id] = t.name; });
    var rows = [['date', 'time', 'kind', 'value', 'topic', 'section']];
    state.logs.slice().sort(function (a, b) { return a.ts - b.ts; }).forEach(function (l) {
      var d = new Date(l.ts);
      rows.push([l.date, pad(d.getHours()) + ':' + pad(d.getMinutes()), l.kind, l.value, name[l.topicId] || '', l.sectionId && syl.sectionById[l.sectionId] ? syl.sectionById[l.sectionId].short : '']);
    });
    return rows.map(function (r) { return r.map(function (v) { v = String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','); }).join('\n');
  }

  function ics(time, title) {
    var p = time.split(':');
    var start = ymd(new Date()).replace(/-/g, '') + 'T' + pad(+p[0]) + pad(+p[1]) + '00';
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Padhai//EN', 'BEGIN:VEVENT', 'UID:padhai-daily@local', 'DTSTAMP:' + start,
      'DTSTART:' + start, 'DURATION:PT15M', 'RRULE:FREQ=DAILY', 'SUMMARY:' + title,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }

  var API = {
    ymd: ymd, parseDay: parseDay, addDays: addDays, diffDays: diffDays, weekday: weekday, weekStart: weekStart, fmtDay: fmtDay,
    DEFAULT_SETTINGS: DEFAULT_SETTINGS, freshState: freshState, migrate: migrate, indexSyllabus: indexSyllabus, allTopics: allTopics,
    uid: uid, addLog: addLog, markDone: markDone, markRevision: markRevision, setStatus: setStatus, applyCovered: applyCovered, sectionOf: sectionOf,
    topicScore: topicScore, stats: stats, sectionStats: sectionStats, weakSpots: weakSpots, pace: pace, sumLogs: sumLogs, weekHours: weekHours,
    targetProgress: targetProgress, isFinalWeeks: isFinalWeeks, revisionsDue: revisionsDue, buildPlan: buildPlan, planFor: planFor, planItemDone: planItemDone, addToPlan: addToPlan, removeFromPlan: removeFromPlan, rebuildPlan: rebuildPlan,
    bestHours: bestHours, windowLabel: windowLabel,
    tokens: tokens, buildIndex: buildIndex, matchTopic: matchTopic, parseLog: parseLog, learnPhrase: learnPhrase, applyEntries: applyEntries,
    csv: csv, ics: ics
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  else root.Logic = API;
})(this);
