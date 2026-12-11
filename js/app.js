/* Padhai app: screens, storage and interactions. Logic lives in logic.js, syllabus in data.js. */
(function () {
  'use strict';
  var L = window.Logic;
  var SYL = L.indexSyllabus(window.SYLLABUS);
  var KEY = 'padhai:v1';
  var S = null;
  var ui = { syl: { open: null, filter: 'All' }, prog: { sort: 'Weakest' }, mis: { filter: '', open: null }, cov: null, review: null };
  var app = document.getElementById('app');

  // ---------- helpers ----------
  function today() { return L.ymd(new Date()); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function svg(p, size, sw) { size = size || 20; return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>'; }
  var I = {
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    back: '<path d="M15 6l-6 6 6 6"/>', chev: '<path d="M9 6l6 6-6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', up: '<path d="M6 15l6-6 6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12l5 5L20 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>', flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5"/>',
    clip: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 17h6"/>', weight: '<path d="M6 20V14M12 20V8M18 20V4"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    refresh: '<path d="M3 12a9 9 0 1 0 3-6.7M3 4v5h5"/>', checks: '<path d="M4 12l4 4L18 6M12 18h8"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    today: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/>',
    syllabus: '<path d="M3 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3z"/><path d="M21 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7z"/>',
    targets: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    mistakes: '<path d="M5 3h10l4 4v14H5z"/><path d="M9.5 11.5l5 5M14.5 11.5l-5 5"/>', progress: '<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>',
    study: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    cards: '<rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>'
  };
  var PLAY = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';
  function star(size) { return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.8l2.85 5.78 6.38.93-4.62 4.5 1.09 6.35L12 17.36 6.3 20.36l1.09-6.35-4.62-4.5 6.38-.93z"/></svg>'; }
  var DOTS3 ='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>';

  function topics() { return L.allTopics(S, SYL); }
  function topicMap() { var m = {}; topics().forEach(function (t) { m[t.id] = t; }); return m; }
  function topicName(id) { var t = topicMap()[id]; return t ? t.name : ''; }
  function secShort(id) { return id && SYL.sectionById[id] ? SYL.sectionById[id].short : ''; }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function fmtH(h) { return (Math.round(h * 10) / 10).toString(); }

  // ---------- storage ----------
  function load() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) { raw = null; }
    S = L.migrate(raw, SYL, today());
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('Could not save. Phone storage may be full.'); }
    syncReminder();
  }
  var undoSnap = null;
  function snap() { undoSnap = JSON.stringify(S); }
  function undo() { if (!undoSnap) return; S = JSON.parse(undoSnap); undoSnap = null; save(); render(); toast('Undone'); }

  var IDB = {
    p: null,
    open: function () {
      if (!this.p) this.p = new Promise(function (res, rej) {
        var r = indexedDB.open('padhai', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('photos'); };
        r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); };
      });
      return this.p;
    },
    tx: function (mode, fn) {
      return this.open().then(function (db) {
        return new Promise(function (res, rej) {
          var t = db.transaction('photos', mode), st = t.objectStore('photos'), out = fn(st);
          t.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); }; t.onerror = function () { rej(t.error); };
        });
      });
    },
    put: function (k, v) { return this.tx('readwrite', function (s) { s.put(v, k); }); },
    get: function (k) { return this.tx('readonly', function (s) { return s.get(k); }); },
    del: function (k) { return this.tx('readwrite', function (s) { s.delete(k); }); },
    clear: function () { return this.tx('readwrite', function (s) { s.clear(); }); },
    all: function () {
      return this.open().then(function (db) {
        return new Promise(function (res, rej) {
          var out = {}, t = db.transaction('photos', 'readonly'), c = t.objectStore('photos').openCursor();
          c.onsuccess = function () { var cur = c.result; if (cur) { out[cur.key] = cur.value; cur.continue(); } };
          t.oncomplete = function () { res(out); }; t.onerror = function () { rej(t.error); };
        });
      });
    }
  };

  // ---------- toast & sheet ----------
  var toastTimer = null;
  function toast(msg, withUndo) {
    var old = document.querySelector('.toast'); if (old) old.remove();
    var el = document.createElement('div');
    el.className = 'toast' + (withUndo ? '' : ' solo');
    el.setAttribute('role', 'status');
    el.innerHTML = '<span>' + esc(msg) + '</span>' + (withUndo ? '<button data-act="undo">Undo</button>' : '');
    document.body.appendChild(el);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.remove(); }, withUndo ? 5000 : 2600);
  }
  function sheet(title, body) {
    closeSheet();
    var el = document.createElement('div');
    el.className = 'backdrop'; el.id = 'sheet';
    el.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="between"><h2 style="font-size:20px">' + esc(title) + '</h2>' +
      '<button class="icon-btn" data-act="closeSheet" aria-label="Close">' + svg(I.close, 20, 2.5) + '</button></div>' + body + '</div>';
    el.addEventListener('click', function (e) { if (e.target === el) closeSheet(); });
    document.body.appendChild(el);
    var f = el.querySelector('[autofocus]'); if (f) setTimeout(function () { f.focus(); }, 50);
    return el;
  }
  function closeSheet() { var s = document.getElementById('sheet'); if (s) s.remove(); }

  // ---------- routing ----------
  function route() {
    var h = (location.hash || '').replace(/^#\/?/, '').split('/');
    return { name: h[0] || 'study', arg: h.slice(1).map(decodeURIComponent).join('/') || null };
  }
  function go(path) { if (location.hash === '#/' + path) render(); else location.hash = '#/' + path; }

  var TABS = [['study', 'Timer'], ['today', 'Today'], ['cards', 'Cards'], ['syllabus', 'Syllabus'], ['targets', 'Targets'], ['mistakes', 'Mistakes'], ['progress', 'Progress']];
  function nav(active) {
    return '<nav class="tabs" aria-label="Main"><div>' + TABS.map(function (t) {
      return '<a href="#/' + t[0] + '"' + (t[0] === active ? ' aria-current="page"' : '') + '>' + svg(I[t[0]], 22) + t[1] + '</a>';
    }).join('') + '</div></nav>';
  }
  function backBar(href, label, right) {
    return '<div class="between"><a class="icon-btn" style="margin-left:-10px" href="' + href + '" aria-label="' + esc(label) + '">' + svg(I.back, 22, 2.5) + '</a>' + (right || '') + '</div>';
  }

  function render() {
    closeSheet();
    var r = route();
    if (!(r.name === 'cards' && r.arg === 'review')) ui.rv = null;
    if (!S.setupDone && r.name !== 'setup') { location.replace('#/setup/welcome'); r = { name: 'setup', arg: 'welcome' }; }
    var V = VIEWS[r.name] || VIEWS.today;
    var html = V(r.arg);
    var tab = r.name === 'cards' && r.arg === 'review' ? null : { study: 'study', today: 'today', cards: 'cards', syllabus: 'syllabus', topic: 'syllabus', targets: 'targets', mistakes: 'mistakes', progress: 'progress', settings: 'today', checklist: 'today' }[r.name];
    app.innerHTML = html + (tab ? nav(tab) : '');
    document.title = 'Padhai';
    if (r.name === 'focus') tickFocus();
    if (r.name === 'study') tickWatch();
    var after = AFTER[r.name]; if (after) after(r.arg);
  }
  var AFTER = {};

  // ---------- shared bits ----------
  function dotsHtml(id, conf, act) {
    var out = '<span class="dots' + (conf > 0 && conf <= 2 ? ' low' : '') + '">';
    for (var n = 1; n <= 5; n++) out += '<button class="dot' + (n <= conf ? ' on' : '') + '" data-act="' + (act || 'conf') + '" data-id="' + esc(id) + '" data-n="' + n + '" aria-label="Confidence ' + n + ' of 5" aria-pressed="' + (n <= conf) + '"><i></i></button>';
    return out + '</span>';
  }
  function topicOptions(selected, allowNone) {
    var out = allowNone ? '<option value="">No specific topic</option>' : '';
    var list = topics();
    SYL.sections.forEach(function (s) {
      out += '<optgroup label="' + esc(s.short) + '">';
      list.filter(function (t) { return t.sectionId === s.id; }).forEach(function (t) {
        out += '<option value="' + esc(t.id) + '"' + (t.id === selected ? ' selected' : '') + '>' + esc(t.name) + '</option>';
      });
      out += '</optgroup>';
    });
    return out;
  }
  function sectionOptions(selected, allLabel) {
    return (allLabel ? '<option value="">' + esc(allLabel) + '</option>' : '') + SYL.sections.map(function (s) {
      return '<option value="' + s.id + '"' + (s.id === selected ? ' selected' : '') + '>' + esc(s.short) + '</option>';
    }).join('');
  }
  function streak() {
    var active = {};
    S.logs.forEach(function (l) { active[l.date] = 1; });
    S.sessions.forEach(function (s) { active[L.ymd(new Date(s.start))] = 1; });
    var d = today(), n = 0;
    if (!active[d]) d = L.addDays(d, -1);
    while (active[d]) { n++; d = L.addDays(d, -1); }
    return n;
  }

  // ======================================================================
  // SETUP
  // ======================================================================
  function setupWelcome() {
    var row = function (on, txt) {
      return '<div class="line-row"><span class="check' + (on ? ' on' : '') + '" style="margin:0;width:auto"><span>' + svg(I.check, 14, 3.5).replace('currentColor', '#fff') + '</span></span><span class="bold"' + (on ? '' : ' style="color:var(--mut)"') + '>' + txt + '</span></div>';
    };
    return '<div class="screen no-nav" style="min-height:100vh">' +
      '<span class="label" style="margin-top:12px">GATE BT 2027</span>' +
      '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:28px">' +
      '<div class="card tight" aria-hidden="true">' + row(1, 'Mendelian inheritance') + row(1, 'Enzyme kinetics') + row(0, 'Reactor design') + '</div>' +
      '<div class="stack-10"><h1 class="title" style="font-size:36px">Already studied some topics?</h1><p class="mut" style="margin:0;font-size:16px;line-height:1.45">Tick them off so your plan starts from where you are.</p></div></div>' +
      '<div class="stack-10"><a class="btn primary big" href="#/setup/covered">Yes, mark topics</a>' +
      '<button class="btn ghost big" data-act="finishSetup">Start fresh</button>' +
      '<p class="mut small" style="text-align:center;margin:4px 0 0">You can change this later in Syllabus.</p></div></div>';
  }

  function covState() {
    if (!ui.cov) {
      var sel = {}, conf = {};
      topics().forEach(function (t) { if (t.status === 2) sel[t.id] = 1; conf[t.id] = t.conf || 3; });
      ui.cov = { sel: sel, conf: conf, open: SYL.sections[0].id, q: '' };
    }
    return ui.cov;
  }
  function setupCovered() {
    var c = covState();
    return '<div class="screen no-nav">' +
      '<div class="between"><a class="icon-btn" style="margin-left:-10px" href="' + (S.setupDone ? '#/syllabus' : '#/setup/welcome') + '" aria-label="Back">' + svg(I.back, 22, 2.5) + '</a>' +
      '<span class="small mut bold">Step 1 of 2</span><button class="btn" style="min-height:44px;padding:0;color:var(--teal)" data-act="finishSetup">' + (S.setupDone ? 'Cancel' : 'Skip') + '</button></div>' +
      '<div class="between" style="align-items:baseline"><h1 class="title">What’s covered?</h1><span class="small bold" style="color:var(--teal)" id="cov-count">' + Object.keys(c.sel).length + ' ticked</span></div>' +
      '<label class="row field" style="background:#fff">' + svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 18) +
      '<input id="cov-q" data-on="covSearch" class="grow" style="border:0;outline:0;background:transparent;min-height:44px" placeholder="Find a topic" aria-label="Find a topic" value="' + esc(c.q) + '"></label>' +
      '<div id="cov-list" class="stack">' + covList() + '</div></div>' +
      '<div class="bottom-bar"><div><button class="btn primary big block" data-act="covNext">Next ' + svg(I.arrow, 18, 2.5) + '</button></div></div>';
  }
  function covList() {
    var c = covState(), list = topics(), q = L.tokens(c.q);
    if (q.length) {
      var hits = list.filter(function (t) { var n = L.tokens(t.name + ' ' + t.keys).join(' '); return q.every(function (w) { return n.indexOf(w) >= 0; }); });
      if (!hits.length) return '<p class="empty">No topic matches “' + esc(c.q) + '”</p>';
      return '<div class="card list">' + hits.map(covRow).join('') + '</div>';
    }
    return SYL.sections.map(function (s) {
      var inSec = list.filter(function (t) { return t.sectionId === s.id; });
      var sel = inSec.filter(function (t) { return c.sel[t.id]; }).length;
      var open = c.open === s.id;
      var body = '';
      if (open) {
        body = '<div class="sec-body">' + s.subjects.map(function (sub) {
          var ts = inSec.filter(function (t) { return t.subjectId === sub.id; });
          var all = ts.length && ts.every(function (t) { return c.sel[t.id]; });
          return '<div class="subj"><span class="label">' + esc(sub.name) + '</span><button class="small bold" style="color:var(--teal);min-height:36px;padding:0 4px" data-act="covAll" data-id="' + sub.id + '">' + (all ? 'Clear' : 'All') + '</button></div>' + ts.map(covRow).join('');
        }).join('') + '</div>';
      }
      return '<div class="sec"><button class="sec-head" style="flex-direction:row;justify-content:space-between;align-items:center;min-height:52px;padding:0 14px" data-act="covOpen" data-id="' + s.id + '" aria-expanded="' + open + '">' +
        '<span class="bold">' + esc(s.short) + '</span><span class="row" style="gap:8px"><span class="chip ' + (sel ? 'teal' : '') + '">' + sel + '/' + inSec.length + '</span>' + svg(open ? I.up : I.down, 18, 2.5) + '</span></button>' + body + '</div>';
    }).join('');
  }
  function covRow(t) {
    var on = !!covState().sel[t.id];
    return '<label class="line-row" style="min-height:44px;cursor:pointer"><input type="checkbox" class="box" data-on="covToggle" data-id="' + esc(t.id) + '"' + (on ? ' checked' : '') + '><span' + (on ? ' class="bold"' : '') + '>' + esc(t.name) + '</span></label>';
  }
  function setupRate() {
    var c = covState(), list = topics().filter(function (t) { return c.sel[t.id]; });
    var rows = '', last = null;
    list.forEach(function (t) {
      if (t.sectionId !== last) { rows += '<span class="label" style="padding:12px 0 4px;display:block">' + esc(secShort(t.sectionId)) + '</span>'; last = t.sectionId; }
      rows += '<div class="between" style="min-height:46px;border-top:1px solid var(--line2)"><span class="small bold grow">' + esc(t.name) + '</span>' + dotsHtml(t.id, c.conf[t.id], 'covConf') + '</div>';
    });
    var setAll = [1, 2, 3, 4, 5].map(function (n) { return '<button class="icon-btn bordered" style="font-weight:700" data-act="covSetAll" data-n="' + n + '" aria-label="Set all to ' + n + '">' + n + '</button>'; }).join('');
    return '<div class="screen no-nav">' +
      '<div class="between"><a class="icon-btn" style="margin-left:-10px" href="#/setup/covered" aria-label="Back">' + svg(I.back, 22, 2.5) + '</a><span class="small mut bold">Step 2 of 2</span><button class="btn" style="min-height:44px;padding:0;color:var(--teal)" data-act="covDone" data-skip="1">Skip</button></div>' +
      '<div class="stack" style="gap:4px"><h1 class="title">How sure are you?</h1><span class="mut small">1 = shaky · 5 = exam-ready</span></div>' +
      '<div class="card between" style="padding:6px 6px 6px 14px"><span class="small bold">Set all</span><div class="row" style="gap:4px">' + setAll + '</div></div>' +
      '<div class="card" style="padding:2px 6px 6px 14px">' + (rows || '<p class="empty">No topics ticked.</p>') + '</div></div>' +
      '<div class="bottom-bar"><div><button class="btn primary big block" data-act="covDone">Done</button></div></div>';
  }

  // ======================================================================
  // TODAY
  // ======================================================================
  var KIND = {
    new: ['New', 'blue'], rev: ['R', 'teal'], pyq: ['PYQs', 'amber'], fix: ['Fix', 'red'], mock: ['Mock', 'dark'], study: ['Study', 'purple']
  };
  function planRow(item, d) {
    var done = L.planItemDone(S, item, d);
    var k = KIND[item.kind], tag = item.kind === 'rev' ? 'R' + item.round : k[0];
    var label, href = null, start = '#/focus';
    if (item.kind === 'new' || item.kind === 'rev' || item.kind === 'study') { label = topicName(item.topicId) || 'Removed topic'; href = '#/topic/' + encodeURIComponent(item.topicId); start = '#/focus/' + encodeURIComponent(item.topicId); }
    else if (item.kind === 'pyq') { label = (secShort(item.sectionId) || 'PYQs') + ' · ' + fmtH(L.sumLogs(S, 'pyq', d, d)) + '/' + item.goal; }
    else if (item.kind === 'fix') { label = plural(S.mistakes.filter(function (m) { return !m.reviewed; }).length, 'mistake') + ' to review'; href = '#/mistakes'; }
    else { label = 'Full mock test'; }
    var text = href ? '<a href="' + href + '" class="grow bold' + (done ? ' done-text' : '') + '" style="color:' + (done ? 'var(--mut)' : 'var(--ink)') + '">' + esc(label) + '</a>'
      : '<span class="grow bold' + (done ? ' done-text' : '') + '">' + esc(label) + '</span>';
    return '<div class="line-row">' +
      '<button class="check' + (done ? ' on' : '') + '" data-act="planTick" data-key="' + esc(item.key) + '" aria-pressed="' + done + '" aria-label="' + (done ? 'Done: ' : 'Mark done: ') + esc(label) + '"><span>' + svg(I.check, 14, 3.5).replace('currentColor', '#fff') + '</span></button>' +
      '<span class="tag chip ' + k[1] + '" style="border-radius:7px;justify-content:center">' + tag + '</span>' + text +
      (ui.planEdit ? '<button class="icon-btn" style="color:#B93A3A" data-act="planRemove" data-key="' + esc(item.key) + '" aria-label="Remove from today: ' + esc(label) + '">' + svg(I.close, 18, 2.5) + '</button>'
        : '<a class="icon-btn" style="color:var(--teal)" href="' + start + '" aria-label="Start focus timer: ' + esc(label) + '">' + PLAY + '</a>') + '</div>';
  }

  function cardsLink() {
    var q = cardQueue(), n = q.due.length + q.fresh.length;
    if (!n) return '';
    return '<a class="card between link" href="#/cards/review" style="color:var(--ink)"><span class="row" style="gap:12px">' + svg(I.cards, 22) +
      '<span class="col"><span class="bold">Flashcards</span><span class="small mut">' + q.due.length + ' due · ' + q.fresh.length + ' new</span></span></span><span class="chip teal">Review ' + n + '</span></a>';
  }
  function viewToday() {
    var d = today(), st = S.settings;
    var list = topics(), stt = L.stats(list);
    var days = L.diffDays(d, st.examDate);
    var count = days > 1 ? days + ' days' : days === 1 ? '1 day' : days === 0 ? 'Exam day' : 'Exam done';
    var cl = S.checklist.filter(function (x) { return x.done; }).length;
    var plan = L.planFor(S, SYL, d);
    save();
    var doneN = plan.filter(function (p) { return L.planItemDone(S, p, d); }).length;
    var hrs = L.sumLogs(S, 'hours', d, d);
    var final = L.isFinalWeeks(S, d);
    var bh = L.bestHours(S, Date.now());
    var confFull = Math.floor(stt.conf), confHalf = stt.conf - confFull >= 0.5;
    var seg = ''; for (var i = 1; i <= 5; i++) seg += '<i style="height:8px;border-radius:2px;display:block;background:' + (i <= confFull ? 'var(--teal)' : i === confFull + 1 && confHalf ? 'var(--teal-l)' : 'var(--track)') + '"></i>';
    var weak = L.weakSpots(S, SYL, d, 3);
    var focusPill = S.focus && (S.focus.runStart || S.focus.elapsed > 0) ? '<a class="chip teal" href="#/focus' + (S.focus.topicId ? '/' + encodeURIComponent(S.focus.topicId) : '') + '" style="min-height:32px">' + svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>', 14) + 'Focus on</a>' : '';
    return '<div class="screen">' +
      '<div class="between"><span class="row" style="gap:8px"><span class="label">GATE ' + esc(st.paper) + ' 2027</span>' + focusPill + '</span>' +
      '<a class="icon-btn" style="margin-right:-10px" href="#/settings" aria-label="Settings">' + svg(I.gear, 22) + '</a></div>' +
      '<div class="between"><div class="row" style="align-items:baseline;white-space:nowrap;min-width:0"><h1 class="display" style="font-size:46px">' + count + '</h1>' + (days > 0 ? '<span class="mut">to ' + L.fmtDay(st.examDate) + '</span>' : '') + '</div>' +
      '<a class="btn ghost" style="min-height:44px;padding:0 12px;border-radius:12px;font-size:14px" href="#/checklist" aria-label="Exam checklist, ' + cl + ' of ' + S.checklist.length + ' done">' + svg(I.clip, 18) + cl + '/' + S.checklist.length + '</a></div>' +
      (final ? '<div class="card dark row" style="padding:12px 14px">' + svg(I.refresh, 20, 2.5).replace('currentColor', 'var(--mint)') + '<span class="small bold">Final weeks: revision &amp; mocks only</span></div>' : '') +
      '<div class="grid2">' +
      '<a class="card stack" href="#/syllabus" style="color:var(--ink)"><span class="between"><span class="small mut">Syllabus</span><span class="tiny mut">' + stt.done + '/' + stt.total + '</span></span><span class="display" style="font-size:30px">' + stt.pct + '%</span><span class="bar"><i style="width:' + stt.pct + '%"></i></span></a>' +
      '<a class="card stack" href="#/progress" style="color:var(--ink)"><span class="small mut">Confidence</span><span class="display" style="font-size:30px">' + (stt.conf || '–') + '<span style="font-size:16px;color:var(--mut);font-weight:500">/5</span></span><span style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px">' + seg + '</span></a></div>' +
      '<section class="card" style="padding:14px 8px 10px 14px"><div class="between" style="padding-right:6px"><h2 class="sub">Today’s plan</h2>' +
      '<span class="row small bold" style="gap:10px"><span class="mut">' + doneN + '/' + plan.length + ' · ' + fmtH(hrs) + '/' + st.dailyGoal + ' h</span><span class="row" style="gap:3px;color:var(--amber)">' + svg(I.flame, 15) + streak() + '</span>' +
      (ui.planEdit ? '<button class="icon-btn" style="width:32px;height:32px;color:var(--mut)" data-act="replan" aria-label="Rebuild suggestions">' + svg(I.refresh, 16) + '</button>' : '') +
      '<button class="small bold" style="color:var(--teal);min-height:36px;padding:0 4px" data-act="planEdit" aria-pressed="' + !!ui.planEdit + '">' + (ui.planEdit ? 'Done' : 'Edit') + '</button></span></div>' +
      '<div class="bar thin" style="margin:8px 6px 4px 0"><i style="width:' + (plan.length ? Math.round(doneN / plan.length * 100) : 0) + '%"></i></div>' +
      (st.bestHoursPlan && bh.ready && plan.some(function (p) { return p.kind === 'new'; }) ? '<span class="row tiny mut" style="gap:5px;padding:4px 0">' + svg(I.sun, 14) + 'New topics fit best ' + L.windowLabel(bh.start, bh.end) + '</span>' : '') +
      (plan.length ? plan.map(function (p) { return planRow(p, d); }).join('') : '<p class="empty">Nothing planned yet.</p>') +
      '<button class="btn dashed block" style="margin:8px 6px 0 0;width:calc(100% - 6px)" data-act="planPick">+ Add topic</button></section>' +
      cardsLink() +
      logCard() +
      (weak.length ? '<section class="card stack" style="gap:4px"><div class="between"><h2 class="sub">Weak spots</h2><a class="small bold" style="min-height:44px;display:flex;align-items:center" href="#/progress">All</a></div>' +
        weak.map(function (w) { return '<a class="line-row link" style="min-height:44px" href="#/topic/' + encodeURIComponent(w.id) + '"><span class="grow bold">' + esc(w.name) + '</span><span class="chip amber">' + esc(w.why) + '</span></a>'; }).join('') + '</section>' : '') +
      '</div>';
  }

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function logCard() {
    var r = ui.review;
    var rows = '';
    if (r && r.length) {
      var chip = { hours: 'blue', pyq: 'amber', done: 'teal', rev: 'teal', study: 'purple' };
      rows = '<div class="stack" style="gap:6px;border-top:1px solid var(--line2);padding-top:10px">' + r.map(function (e, i) {
        var tag = e.kind === 'hours' ? fmtH(e.value) + ' h' : e.kind === 'pyq' ? e.value + ' Q' : e.kind === 'done' ? 'Done' : e.kind === 'rev' ? 'Revised' : 'Started';
        return '<div class="row" style="gap:8px"><span class="tag chip ' + chip[e.kind] + '" style="border-radius:7px;justify-content:center;width:64px">' + tag + '</span>' +
          '<select class="field grow" style="min-height:44px;font-size:14px' + (e.topicId || e.kind === 'hours' || e.kind === 'pyq' ? '' : ';border-color:var(--orange)') + '" data-on="reviewTopic" data-i="' + i + '" aria-label="Topic">' + topicOptions(e.topicId, true) + '</select>' +
          '<button class="icon-btn" style="width:36px;color:var(--mut)" data-act="reviewDrop" data-i="' + i + '" aria-label="Remove entry">' + svg(I.close, 18, 2.5) + '</button></div>';
      }).join('') + '<button class="btn primary" data-act="reviewSave">Save</button></div>';
    } else if (r && !r.length) {
      rows = '<p class="small mut" style="margin:0">Couldn’t read that. Try “2 hrs PCR, 15 PYQs genetics”.</p>';
    }
    return '<section class="card stack-10"><label for="log" class="sub" style="font-size:17px;font-weight:700">Log study</label>' +
      '<div class="row" style="align-items:flex-start;gap:8px"><textarea id="log" class="field grow" rows="2" placeholder="What did you study?">' + esc(ui.logText || '') + '</textarea>' +
      '<div class="stack" style="gap:6px">' + (SR ? '<button class="icon-btn filled round" data-act="mic" id="mic" aria-label="Speak">' + svg(I.mic, 20) + '</button>' : '') +
      '<button class="icon-btn round" style="border:1px solid var(--teal);color:var(--teal)" data-act="parse" aria-label="Read it">' + svg(I.arrow, 20, 2.5) + '</button></div></div>' + rows + '</section>';
  }

  // ======================================================================
  // SYLLABUS & TOPIC
  // ======================================================================
  var STATUS = ['To do', 'Learning', 'Done'];
  function topicRow(t) {
    return '<div class="topic"><div class="between"><a class="topic-name" href="#/topic/' + encodeURIComponent(t.id) + '">' + esc(t.name) + '</a>' +
      '<span class="row" style="gap:6px;flex:none">' + askedChip(t) +
      '<button class="chip" style="min-height:30px;background:#fff;border:1px solid var(--border)" data-act="pyqQuick" data-id="' + esc(t.id) + '" aria-label="' + t.pyq + ' PYQs solved. Tap to add">' + t.pyq + ' PYQs</button><button class="icon-btn" style="width:36px;height:36px;color:var(--mut)" data-act="topicMenu" data-id="' + esc(t.id) + '" aria-label="Edit or remove ' + esc(t.name) + '">' + DOTS3 + '</button></span></div>' +
      '<div class="between" style="gap:6px"><span class="row" style="gap:6px"><button class="status s' + t.status + '" data-act="cycle" data-id="' + esc(t.id) + '" aria-label="Status: ' + STATUS[t.status] + '. Tap to change">' + STATUS[t.status] + '</button>' +
      '<button class="rev-btn" data-act="revise" data-id="' + esc(t.id) + '" aria-label="Revision rounds ' + t.rev + '. Tap to log a revision">R' + t.rev + '</button></span>' + dotsHtml(t.id, t.conf) + '</div></div>';
  }
  function askedChip(t) {
    var st = 'font-size:11px;padding:2px 7px';
    if (!t.asked) return t.high ? '<span class="chip amber" style="' + st + '">' + svg(I.weight, 11, 3) + 'High</span>' : '';
    return '<button class="chip ' + (t.high ? 'amber' : '') + '" style="' + st + ';min-height:30px" data-act="askedList" data-id="' + esc(t.id) + '" aria-label="Asked ' + t.asked + ' times in past papers. Show the questions">' + svg(I.weight, 11, 3) + t.asked + '×</button>';
  }
  function yy(y) { return '’' + String(y).slice(2); }
  function pdfAt(url, page) { return esc(url + (page ? '#page=' + page : '')); }
  function askedListSheet(id) {
    var P = SYL.pyq, t = topicMap()[id];
    if (!P || !t) return;
    var rows = (P.topics[id] && P.topics[id].q) || [];
    var restart = { 2012: 0, 2013: 0 };
    var setter = (SYL.setter || {})[SYL.examYear], starred = 0;
    var body = rows.map(function (r) {
      var y = r[0], qno = r[1], pg = r[2], kp = r[3], sp = r[4], src = P.src[y] || {};
      var same = !!setter && SYL.setter[y] === setter;
      if (same) starred++;
      var bt = y <= 2021 && !(y in restart) ? ' (BT part)' : '';
      var links = '<a class="chip teal" style="min-height:34px" href="' + pdfAt(src.p, pg) + '" target="_blank" rel="noopener">' + svg(I.arrow, 12, 2.5) + 'Paper</a>' +
        (kp ? '<a class="chip" style="min-height:34px" href="' + pdfAt(src.k || src.p, kp) + '" target="_blank" rel="noopener">Answer · p' + kp + '</a>' : '') +
        (sp && src.s ? '<a class="chip" style="min-height:34px" href="' + pdfAt(src.s, sp) + '" target="_blank" rel="noopener">Solution · p' + sp + '</a>' : '');
      return '<div class="stack" style="gap:6px;padding:10px 0;border-bottom:1px solid var(--line2)">' +
        '<div class="row" style="gap:10px;align-items:baseline"><span class="bold" style="min-width:40px">' + y + '</span><span class="small grow">Question ' + qno + bt + ' on page ' + pg + '</span>' +
          (same ? '<span class="chip amber" style="font-size:11px;padding:2px 7px;align-self:center" title="Set by ' + esc(setter) + '">' + star(12) + esc(setter) + '</span>' : '') + '</div>' +
        '<div class="row" style="gap:6px;flex-wrap:wrap;padding-left:50px">' + links + '</div></div>';
    }).join('');
    sheet('Asked ' + t.asked + '× · ' + t.name,
      '<p class="tiny mut" style="margin:0">Opens the PDF. If it doesn’t jump to the page, scroll to it. ' + (rows.length < t.asked ? (t.asked - rows.length) + ' from years without a page list.' : '') + '</p>' +
      (setter ? '<p class="tiny row" style="margin:0;gap:5px;color:var(--amber)">' + star(12) + (starred ? plural(starred, 'question') + ' from papers set by ' + esc(setter) + ', who set GATE ' + SYL.examYear + '.' : 'None from papers set by ' + esc(setter) + ', who set GATE ' + SYL.examYear + '.') + '</p>' : '') +
      '<div class="stack" style="gap:0;max-height:62vh;overflow:auto">' + (body || '<p class="empty">No questions listed.</p>') + '</div>');
  }
  function pyqInfoSheet() {
    var P = SYL.pyq; if (!P) return;
    var top = topics().filter(function (t) { return t.asked; }).sort(function (a, b) { return b.asked - a.asked; }).slice(0, 8);
    var drop = Object.keys(P.dropped), dropN = drop.reduce(function (a, k) { return a + P.dropped[k]; }, 0);
    sheet('Past papers', '<div class="stack" style="gap:14px">' +
      '<p class="small" style="margin:0">' + svg(I.weight, 13, 2.5) + ' <b>N×</b> = BT questions on that topic in ' + P.years.length + ' GATE BT papers (' + P.total + ' Qs). <b>High</b> = ' + SYL.highMin + '+.</p>' +
      '<div class="row" style="gap:5px;flex-wrap:wrap">' + P.years.map(function (y) { return '<span class="chip">' + y + '</span>'; }).join('') + '</div>' +
      (P.missing && P.missing.length ? '<span class="tiny mut">Not counted: ' + P.missing.join(', ') + ' (only scanned copies online)</span>' : '') +
      '<div class="stack" style="gap:2px"><span class="label">Most asked</span>' + top.map(function (t) {
        return '<a class="line-row link" style="min-height:40px" href="#/topic/' + encodeURIComponent(t.id) + '"><span class="grow small bold">' + esc(t.name) + '</span><span class="small mut">' + t.asked + '×</span></a>';
      }).join('') + '</div>' +
      (dropN ? '<div class="stack" style="gap:4px"><span class="label">Not in 2027 syllabus · ' + dropN + ' Qs</span><span class="small mut">' + drop.map(function (k) { return esc(k) + ' ' + P.dropped[k]; }).join(' · ') + '</span></div>' : '') +
      '</div>');
  }
  function matchesFilter(t, f, d) {
    if (f === 'To do') return t.status !== 2;
    if (f === 'Weak') return (t.conf > 0 && t.conf <= 2) || (t.status === 2 && t.due && t.due < d && t.rev === 0);
    if (f === 'Most asked') return t.high;
    return true;
  }
  function viewSyllabus() {
    var d = today(), list = topics(), stt = L.stats(list), f = ui.syl.filter;
    if (ui.syl.open === null) ui.syl.open = SYL.sections[0].id;
    var filters = ['All', 'To do', 'Weak', 'Most asked'].map(function (x) { return '<button class="pill-btn' + (x === f ? ' on' : '') + '" data-act="sylFilter" data-f="' + x + '">' + x + '</button>'; }).join('');
    var secs = SYL.sections.map(function (s) {
      var inSec = list.filter(function (t) { return t.sectionId === s.id; });
      var shown = inSec.filter(function (t) { return matchesFilter(t, f, d); });
      if (f !== 'All' && !shown.length) return '';
      var done = inSec.filter(function (t) { return t.status === 2; }).length;
      var open = f !== 'All' || ui.syl.open === s.id;
      var body = '';
      if (open) {
        body = '<div class="sec-body">' + s.subjects.map(function (sub) {
          var ts = shown.filter(function (t) { return t.subjectId === sub.id; });
          if (f === 'Most asked') ts.sort(function (a, b) { return b.asked - a.asked; });
          if (!ts.length && f !== 'All') return '';
          return '<div class="subj"><span class="label">' + esc(sub.name) + '</span><span class="tiny mut">Confidence</span></div>' + ts.map(topicRow).join('');
        }).join('') + (f === 'All' ? '<button class="btn dashed block" style="margin-top:10px" data-act="addTopic" data-sec="' + s.id + '">+ Topic</button>' : '') + '</div>';
      }
      var pct = inSec.length ? Math.round(done / inSec.length * 100) : 0;
      return '<div class="sec"><button class="sec-head" data-act="sylOpen" data-id="' + s.id + '" aria-expanded="' + open + '"><span class="between" style="width:100%"><span class="bold">' + esc(s.short) + '</span><span class="small mut">' + done + '/' + inSec.length + '</span></span>' +
        '<span class="bar thin" style="width:100%"><i style="width:' + pct + '%"></i></span></button>' + body + '</div>';
    }).join('');
    return '<div class="screen"><div class="between"><div class="col"><h1 class="title" style="font-size:30px">Syllabus</h1><span class="small mut">' + stt.done + '/' + stt.total + ' done' +
      (SYL.pyq ? ' · <button class="small bold" style="color:var(--teal);min-height:32px;padding:0" data-act="pyqInfo">' + svg(I.weight, 12, 3) + ' = asked in GATE</button>' : '') + '</span></div>' +
      '<div class="row" style="gap:8px"><a class="btn ghost" style="min-height:44px;padding:0 12px;border-radius:12px;font-size:14px" href="#/setup/covered" data-act="startCovered" aria-label="Mark topics already covered">' + svg(I.checks, 18, 2.5) + 'Mark covered</a>' +
      '<button class="icon-btn filled" data-act="addTopic" aria-label="Add topic">' + svg(I.plus, 20, 2.5) + '</button></div></div>' +
      '<div class="pills">' + filters + '</div><div class="stack">' + (secs || '<p class="empty">Nothing here.</p>') + '</div></div>';
  }

  function revTimeline(t) {
    var gaps = S.settings.revGaps;
    var revLogs = S.logs.filter(function (l) { return l.kind === 'rev' && l.topicId === t.id; }).sort(function (a, b) { return a.ts - b.ts; });
    var steps = [{ label: 'Learned', date: t.learnedOn, state: t.status === 2 ? 'done' : 'later' }];
    var next = t.due;
    for (var r = 1; r <= 3; r++) {
      var lg = revLogs.filter(function (l) { return l.value === r; }).pop();
      if (r <= t.rev) steps.push({ label: 'R' + r, date: lg ? lg.date : null, state: 'done' });
      else if (r === t.rev + 1 && t.status === 2) steps.push({ label: 'R' + r, date: next, state: next && next <= today() ? 'due' : 'later' });
      else { if (next && t.status === 2) next = L.addDays(next, gaps[r - 1] || 7); steps.push({ label: 'R' + r, date: t.status === 2 ? next : null, state: 'later' }); }
    }
    return '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative"><div style="position:absolute;left:12%;right:12%;top:13px;height:2px;background:var(--line)"></div>' +
      steps.map(function (s) {
        var c = s.state === 'done' ? 'background:var(--teal);color:#fff;border:0' : s.state === 'due' ? 'background:#fff;border:2px solid var(--orange)' : 'background:#fff;border:2px solid var(--border)';
        var dateTxt = s.date ? (s.state === 'due' ? (s.date === today() ? 'Due today' : 'Overdue') : L.fmtDay(s.date)) : '–';
        return '<div class="col" style="align-items:center;gap:6px;position:relative"><span style="width:28px;height:28px;border-radius:14px;display:flex;align-items:center;justify-content:center;' + c + '">' + (s.state === 'done' ? svg(I.check, 14, 3.5) : '') + '</span>' +
          '<span class="small bold">' + s.label + '</span><span class="tiny" style="color:' + (s.state === 'due' ? 'var(--orange);font-weight:700' : 'var(--mut)') + '">' + dateTxt + '</span></div>';
      }).join('') + '</div>';
  }
  function inToday(id) { return (S.plans[today()] || []).some(function (p) { return p.topicId === id; }); }
  function todayBtn(id) {
    return inToday(id) ? '<button class="btn ghost big" disabled>' + svg(I.check, 18, 2.5) + 'In today</button>'
      : '<button class="btn outline big" data-act="planAdd" data-id="' + esc(id) + '">' + svg(I.plus, 18, 2.5) + 'Add to today</button>';
  }
  function viewTopic(id) {
    var t = topicMap()[id];
    if (!t) return '<div class="screen">' + backBar('#/syllabus', 'Back to syllabus') + '<p class="empty">This topic was removed.</p></div>';
    var sub = SYL.subjectById[t.subjectId];
    var seg = STATUS.map(function (s, i) { return '<button class="' + (t.status === i ? 'on' : '') + '" data-act="setStatus" data-id="' + esc(id) + '" data-n="' + i + '" aria-pressed="' + (t.status === i) + '">' + s + '</button>'; }).join('');
    var mis = S.mistakes.filter(function (m) { return m.topicId === id; });
    var revBtn = t.status === 2 && t.rev < 3 ? '<button class="btn outline" data-act="revise" data-id="' + esc(id) + '">Mark R' + (t.rev + 1) + ' done</button>' : '';
    return '<div class="screen">' + backBar('#/syllabus', 'Back to syllabus', '<button class="icon-btn" style="margin-right:-10px" data-act="topicMenu" data-id="' + esc(id) + '" aria-label="Rename or remove">' + DOTS3 + '</button>') +
      '<div class="stack" style="gap:6px"><span class="small mut">' + esc(secShort(t.sectionId)) + (sub ? ' · ' + esc(sub.name) : '') + '</span><h1 class="title">' + esc(t.name) + '</h1>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap"><button class="chip ' + (t.high ? 'amber' : '') + '" style="min-height:30px" data-act="toggleHigh" data-id="' + esc(id) + '" aria-pressed="' + t.high + '">' + svg(I.weight, 13, 2.5) + (t.high ? 'High weight' : 'Normal weight') + '</button>' +
      '<span class="chip">' + t.pyq + ' PYQs</span><button class="chip teal" style="min-height:30px" data-act="pyqQuick" data-id="' + esc(id) + '">+ PYQs</button></div>' +
      (SYL.pyq && !t.custom ? '<button class="small mut" style="text-align:left;min-height:32px;padding:0" data-act="' + (t.asked ? 'askedList" data-id="' + esc(id) : 'pyqInfo') + '">' +
        (t.asked ? 'Asked <b style="color:var(--ink)">' + t.asked + '×</b> in GATE · ' + t.askedYears.slice().reverse().map(yy).join(' ') + ' <b style="color:var(--teal)">See questions</b>' : 'Not asked in ' + SYL.pyq.years[0] + '–' + yy(SYL.pyq.years[SYL.pyq.years.length - 1])) + '</button>' : '') +
      '</div>' +
      '<div class="seg" role="group" aria-label="Status">' + seg + '</div>' +
      '<div class="card between" style="padding:4px 6px 4px 14px"><span class="small bold">Confidence</span>' + dotsHtml(id, t.conf) + '</div>' +
      '<section class="card stack-10" style="gap:12px"><h2 class="sub">Revisions</h2>' + revTimeline(t) + revBtn + '</section>' +
      '<a class="card between link" href="#/cards/topic/' + encodeURIComponent(id) + '" style="color:var(--ink)"><span class="row" style="gap:12px">' + svg(I.cards, 20) + '<span class="bold">Flashcards</span></span><span class="row small mut" style="gap:4px">' + plural(cardsOf(id).length, 'card') + svg(I.chev, 18, 2.5) + '</span></a>' +
      '<div class="grid2"><a class="btn primary big" href="#/focus/' + encodeURIComponent(id) + '">' + PLAY + 'Start focus</a>' + todayBtn(id) + '</div>' +
      '<section class="card stack"><h2 class="sub"><label for="notes">Notes &amp; formulas</label></h2><textarea id="notes" class="field" rows="5" data-on="notes" data-id="' + esc(id) + '" placeholder="Formulas, key points, tricks to remember" style="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;line-height:1.6">' + esc(t.notes) + '</textarea></section>' +
      '<section class="card stack" style="gap:4px"><div class="between"><h2 class="sub">Mistakes</h2><button class="small bold" style="color:var(--teal);min-height:40px" data-act="addMistake" data-id="' + esc(id) + '">+ Log</button></div>' +
      (mis.length ? mis.map(function (m) { return '<a class="line-row link" href="#/mistakes"><span class="grow small bold">' + esc(m.note || 'No note') + '</span>' + reasonChip(m.reason) + '</a>'; }).join('') : '<span class="small mut">None logged.</span>') + '</section></div>';
  }

  // ======================================================================
  // TARGETS
  // ======================================================================
  var TKIND = { hours: ['Study hours', 'h'], pyq: ['PYQs', 'Q'], topics: ['Topics', 'topics'], revision: ['Revisions', 'rounds'], mock: ['Mock tests', 'mocks'] };
  function weeklyTarget(d) { var ws = L.weekStart(d); return { id: 'week', kind: 'hours', goal: S.settings.dailyGoal * 7, from: ws, due: L.addDays(ws, 6), builtIn: true }; }
  function viewTargets() {
    var d = today(), p = L.pace(S, SYL, d), wk = L.weekHours(S, d), ws = L.weekStart(d);
    var max = Math.max(S.settings.dailyGoal + 1, Math.max.apply(null, wk.map(function (x) { return x.hours; })));
    var goalPx = Math.round(S.settings.dailyGoal / max * 110);
    var tw = L.sumLogs(S, 'hours', ws, d);
    var bars = wk.map(function (x) { return '<div class="col" style="align-items:center;gap:4px"><span class="tiny mut">' + (x.future || !x.hours ? '' : fmtH(x.hours)) + '</span><div style="width:100%;border-radius:6px 6px 0 0;background:' + (x.today ? 'var(--teal-l)' : 'var(--teal)') + ';height:' + (x.hours ? Math.max(4, Math.round(x.hours / max * 110)) : 0) + 'px"></div></div>'; }).join('');
    var labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(function (l, i) { return '<span class="tiny mut" style="text-align:center;' + (wk[i].today ? 'font-weight:700;color:var(--ink)' : '') + '">' + l + '</span>'; }).join('');
    var all = [weeklyTarget(d)].concat(S.targets.filter(function (t) { return L.diffDays(t.due, d) <= 7; }).sort(function (a, b) { return a.due < b.due ? -1 : 1; }));
    var goals = all.map(function (t) {
      var pr = L.targetProgress(S, SYL, t, d), k = TKIND[t.kind];
      var name = (t.builtIn ? 'This week' : k[0]) + (t.sectionId ? ' · ' + secShort(t.sectionId) : '');
      var due = pr.met ? 'Done' : pr.overdue ? 'Missed' : t.due === d ? 'Today' : L.diffDays(d, t.due) < 7 ? ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][L.weekday(t.due)] : L.fmtDay(t.due);
      var plus = t.kind === 'hours' || t.kind === 'pyq' || t.kind === 'mock' ? '<button class="icon-btn bordered" style="width:40px;height:40px;color:var(--teal)" data-act="bump" data-id="' + t.id + '" aria-label="Add to ' + esc(name) + '">' + svg(I.plus, 16, 2.5) + '</button>'
        : '<a class="icon-btn" style="width:40px;height:40px;color:var(--mut)" href="#/syllabus" aria-label="Open syllabus">' + svg(I.chev, 18, 2.5) + '</a>';
      return '<div class="card" style="padding:10px 10px 12px 14px"><div class="between"><button class="bold" style="text-align:left" data-act="targetMenu" data-id="' + t.id + '">' + esc(name) + '</button><span class="row" style="gap:8px"><span class="small mut">' + fmtH(pr.value) + '/' + t.goal + ' ' + k[1] + ' · ' + due + '</span>' + plus + '</span></div>' +
        '<div class="bar" style="margin:6px 4px 0 0"><i style="width:' + pr.pct + '%;background:' + (pr.overdue ? 'var(--orange)' : 'var(--teal)') + '"></i></div></div>';
    }).join('');
    var paceCard = p.remaining === 0 ? '<div class="card" style="background:var(--teal-soft);border:0"><span class="bold" style="color:var(--teal-d)">All topics done. Keep revising.</span></div>'
      : '<a class="card ' + (p.behind ? 'amber' : '') + ' between" href="#/syllabus" style="' + (p.behind ? '' : 'background:var(--teal-soft);border:0;color:var(--teal-d)') + '"><span class="col" style="gap:2px"><span class="small bold">' + (p.behind ? 'Behind pace' : 'On pace') + '</span>' +
        '<span class="display" style="font-size:26px">' + p.last7 + '<span style="font-size:15px;font-weight:500"> / ' + p.perWeek + ' topics this week</span></span><span class="tiny">to finish by ' + L.fmtDay(S.settings.finishBy) + '</span></span>' + svg(I.chev, 22, 2.5) + '</a>';
    return '<div class="screen"><div class="between"><div class="row" style="align-items:baseline"><h1 class="title">Targets</h1><span class="small mut">' + L.fmtDay(ws) + ' – ' + L.fmtDay(L.addDays(ws, 6)) + '</span></div>' +
      '<button class="icon-btn filled" data-act="newTarget" aria-label="New target">' + svg(I.plus, 20, 2.5) + '</button></div>' + paceCard +
      '<section class="card stack" style="gap:12px"><div class="between" style="align-items:baseline"><h2 class="sub">Hours</h2><span class="small mut"><b class="display" style="color:var(--ink);font-size:20px">' + fmtH(tw) + '</b>/' + S.settings.dailyGoal * 7 + '</span></div>' +
      '<div role="img" aria-label="Hours studied each day this week" style="position:relative;height:120px;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;align-items:end;border-bottom:1px solid var(--border)">' +
      '<div style="position:absolute;left:0;right:0;bottom:' + goalPx + 'px;border-top:2px dashed var(--dash)"></div><span class="tiny mut" style="position:absolute;right:0;bottom:' + (goalPx + 4) + 'px;background:#fff;padding:0 4px">' + S.settings.dailyGoal + ' h</span>' + bars + '</div>' +
      '<div style="display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px;margin-top:-6px">' + labels + '</div></section>' +
      '<div class="stack">' + goals + '</div></div>';
  }

  // ======================================================================
  // MISTAKES
  // ======================================================================
  var REASONS = { Concept: ['#B93A3A', 'red'], Calculation: ['#2F5DA8', 'blue'], Misread: ['#C2620E', 'amber'], Guessed: ['#6B4FA8', 'purple'] };
  function reasonChip(r) { return '<span class="chip ' + (REASONS[r] ? REASONS[r][1] : '') + '">' + esc(r || 'Other') + '</span>'; }
  function viewMistakes() {
    var f = ui.mis.filter, counts = {};
    Object.keys(REASONS).forEach(function (k) { counts[k] = 0; });
    S.mistakes.forEach(function (m) { counts[m.reason] = (counts[m.reason] || 0) + 1; });
    var open = S.mistakes.filter(function (m) { return !m.reviewed; }).length;
    var total = S.mistakes.length;
    var bar = total ? Object.keys(REASONS).filter(function (k) { return counts[k]; }).map(function (k) { return '<div style="flex:' + counts[k] + ';background:' + REASONS[k][0] + '"></div>'; }).join('') : '<div style="flex:1;background:var(--track)"></div>';
    var chips = Object.keys(REASONS).map(function (k) { return '<button class="pill-btn' + (f === k ? '' : '') + '" style="' + (f === k ? 'border-color:' + REASONS[k][0] + ';background:var(--' + REASONS[k][1] + '-soft)' : '') + '" data-act="misFilter" data-f="' + k + '" aria-pressed="' + (f === k) + '"><i style="width:9px;height:9px;border-radius:5px;display:block;background:' + REASONS[k][0] + '"></i>' + k + ' ' + counts[k] + '</button>'; }).join('');
    var list = S.mistakes.filter(function (m) { return !f || m.reason === f; }).sort(function (a, b) { return (a.reviewed - b.reviewed) || (b.ts - a.ts); });
    var cards = list.map(function (m) {
      var isOpen = ui.mis.open === m.id;
      return '<div class="card" style="padding:12px 8px 12px 14px;' + (m.reviewed ? 'opacity:.72' : '') + '"><div class="row" style="align-items:flex-start">' +
        '<button class="grow col" style="gap:6px;text-align:left" data-act="misOpen" data-id="' + m.id + '" aria-expanded="' + isOpen + '"><span class="between" style="width:100%"><span class="bold">' + esc(topicName(m.topicId) || 'General') + '</span><span class="tiny mut">' + esc([m.source, m.qtype].filter(Boolean).join(' · ')) + '</span></span>' +
        (m.note ? '<span class="small" style="color:var(--ink2);line-height:1.4">' + esc(m.note) + '</span>' : '') + '<span>' + reasonChip(m.reason) + (m.photo ? ' <span class="chip">' + svg(I.camera, 12) + 'Photo</span>' : '') + '</span></button>' +
        '<button class="icon-btn" data-act="misReviewed" data-id="' + m.id + '" aria-pressed="' + !!m.reviewed + '" aria-label="' + (m.reviewed ? 'Mark as not reviewed' : 'Mark as reviewed') + '"><span class="check' + (m.reviewed ? ' on' : '') + '" style="margin:0;height:auto"><span style="border-radius:13px;width:26px;height:26px">' + svg(I.check, 14, 3.5).replace('currentColor', '#fff') + '</span></span></button></div>' +
        (isOpen ? '<div id="photo-' + m.id + '"></div><div class="row" style="gap:8px;margin-top:10px">' + (m.topicId ? '<a class="btn ghost" style="min-height:40px;flex:1" href="#/topic/' + encodeURIComponent(m.topicId) + '">Open topic</a>' : '') + '<button class="btn ghost" style="min-height:40px;flex:1;color:#B93A3A" data-act="misDelete" data-id="' + m.id + '">Delete</button></div>' : '') + '</div>';
    }).join('');
    return '<div class="screen"><div class="between"><div class="row" style="align-items:baseline"><h1 class="title">Mistakes</h1><span class="small mut">' + open + ' to review</span></div>' +
      '<button class="icon-btn filled" data-act="addMistake" aria-label="Log a mistake">' + svg(I.plus, 20, 2.5) + '</button></div>' +
      '<section class="card stack-10"><span class="small bold mut">Why you lose marks</span><div style="display:flex;height:12px;border-radius:6px;overflow:hidden;gap:2px">' + bar + '</div><div class="pills" style="gap:6px">' + chips + '</div></section>' +
      '<div class="stack">' + (cards || '<p class="empty">No mistakes logged yet. Add the ones from PYQs and mocks with +.</p>') + '</div></div>';
  }
  AFTER.mistakes = function () {
    var m = S.mistakes.filter(function (x) { return x.id === ui.mis.open && x.photo; })[0];
    if (!m) return;
    IDB.get(m.id).then(function (src) { var el = document.getElementById('photo-' + m.id); if (el && src) el.innerHTML = '<img class="thumb" alt="Photo of the question" src="' + src + '">'; }).catch(function () {});
  };

  // ======================================================================
  // PROGRESS
  // ======================================================================
  function viewProgress() {
    var d = today(), list = topics(), stt = L.stats(list);
    var C = 2 * Math.PI * 40, dash = (stt.readiness / 100 * C).toFixed(1) + ' ' + C.toFixed(1);
    var bh = L.bestHours(S, Date.now());
    var maxRate = Math.max.apply(null, bh.bars.map(function (b) { return b.rate; })) || 1;
    var bestCard = '<section class="card stack-10"><div class="between"><h2 class="sub">Best hours</h2><span class="tiny mut bold">Last 14 days</span></div>' +
      (bh.ready ? '<div class="row" style="align-items:baseline;gap:8px"><span class="display" style="font-size:28px;color:var(--teal)">' + L.windowLabel(bh.start, bh.end) + '</span><span class="small" style="color:var(--ink2)">' + bh.ratio + '× your usual output</span></div>' +
        '<div role="img" aria-label="Output per study hour by time of day; best ' + L.windowLabel(bh.start, bh.end) + '" class="stack" style="gap:4px"><div style="height:84px;display:grid;grid-template-columns:repeat(18,minmax(0,1fr));gap:3px;align-items:end">' +
        bh.bars.map(function (b) { var inWin = b.hour >= bh.start && b.hour < bh.end; return '<div style="border-radius:3px 3px 0 0;background:' + (inWin ? 'var(--teal)' : '#A9CFCA') + ';height:' + (b.minutes ? Math.max(3, Math.round(b.rate / maxRate * 84)) : 0) + 'px"></div>'; }).join('') +
        '</div><div style="display:grid;grid-template-columns:repeat(6,minmax(0,1fr))" class="tiny mut"><span>6a</span><span>9a</span><span>12p</span><span>3p</span><span>6p</span><span>9p</span></div></div>'
        : '<span class="small" style="color:var(--ink2)">Use the focus timer on ' + bh.need + ' days to see when you study best.</span><div class="between"><div class="bar grow"><i style="width:' + Math.round(Math.min(bh.days, bh.need) / bh.need * 100) + '%"></i></div><span class="tiny mut bold">' + Math.min(bh.days, bh.need) + '/' + bh.need + ' days</span></div>') +
      '<div class="between" style="border-top:1px solid var(--line2);padding-top:10px"><span class="small bold">Plan new topics in these hours</span>' +
      '<button class="switch" role="switch" aria-checked="' + !!S.settings.bestHoursPlan + '" aria-label="Plan new topics in best hours" data-act="toggleSetting" data-k="bestHoursPlan"><i></i></button></div></section>';
    var secs = L.sectionStats(S, SYL);
    if (ui.prog.sort === 'Weakest') secs.sort(function (a, b) { return (a.pct * (a.conf || 0.5)) - (b.pct * (b.conf || 0.5)); });
    var sorts = ['Weakest', 'In order'].map(function (x) { return '<button class="pill-btn' + (ui.prog.sort === x ? ' on' : '') + '" style="min-height:34px;font-size:12px" data-act="progSort" data-f="' + x + '">' + x + '</button>'; }).join('');
    var mocks = S.mocks.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).slice(-8);
    var last = mocks[mocks.length - 1];
    return '<div class="screen"><h1 class="title" style="font-size:34px">Progress</h1>' +
      '<section class="card dark row" style="gap:18px;padding:16px"><div style="position:relative;width:96px;height:96px;flex:none"><svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Readiness ' + stt.readiness + ' percent"><circle cx="48" cy="48" r="40" fill="none" stroke="#3A3D44" stroke-width="10"/><circle cx="48" cy="48" r="40" fill="none" stroke="#5FC2B6" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + dash + '" transform="rotate(-90 48 48)"/></svg>' +
      '<span class="display" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:26px">' + stt.readiness + '%</span></div>' +
      '<div class="grow stack"><div class="between"><h2 class="sub">Ready</h2><button class="icon-btn" style="width:36px;height:36px;color:#C9CBD0" data-act="readyInfo" aria-label="How readiness is worked out">' + svg(I.info, 18) + '</button></div>' +
      '<div class="row tiny" style="gap:18px;color:#C9CBD0;align-items:flex-start"><span><b class="display" style="display:block;font-size:18px;color:#fff">' + stt.pct + '%</b>done</span><span><b class="display" style="display:block;font-size:18px;color:#fff">' + (stt.conf || '–') + '/5</b>confidence</span></div></div></section>' +
      bestCard +
      '<section class="card stack-10"><div class="between"><h2 class="sub">Sections</h2><div class="row" style="gap:6px">' + sorts + '</div></div>' +
      '<div class="legend"><span><i style="background:var(--teal)"></i>Done</span><span><i style="background:var(--orange)"></i>Confidence</span></div>' +
      secs.map(function (s) { return '<div class="stack" style="gap:5px;padding:8px 0;border-top:1px solid var(--line2)"><div class="between small"><span class="bold">' + esc(s.short) + '</span><span class="mut">' + s.pct + '% · ' + (s.conf || '–') + '</span></div><div class="bar thin"><i style="width:' + s.pct + '%"></i></div><div class="bar thin orange"><i style="width:' + Math.round(s.conf / 5 * 100) + '%"></i></div></div>'; }).join('') + '</section>' +
      '<section class="card stack"><div class="between"><h2 class="sub">Mocks</h2><button class="icon-btn" style="width:40px;height:40px;border:1px solid var(--teal);color:var(--teal);border-radius:10px" data-act="addMock" aria-label="Log a mock">' + svg(I.plus, 18, 2.5) + '</button></div>' +
      (mocks.length ? mockChart(mocks) + mockDetail(last) : '<p class="empty" style="padding:8px">Log your mock scores here to see the trend.</p>') + '</section></div>';
  }
  function mockChart(m) {
    var top = Math.max(60, Math.ceil((Math.max.apply(null, m.map(function (x) { return x.score; })) + 5) / 20) * 20);
    var W = 330, H = 140, x0 = 34, x1 = 318;
    var xs = m.map(function (_, i) { return m.length === 1 ? (x0 + x1) / 2 : x0 + 12 + i * ((x1 - x0 - 24) / (m.length - 1)); });
    var ys = m.map(function (x) { return 10 + (1 - x.score / top) * (H - 20); });
    var grid = ''; for (var g = 0; g <= top; g += top / 3) { var y = 10 + (1 - g / top) * (H - 20); grid += '<line x1="' + x0 + '" y1="' + y + '" x2="' + W + '" y2="' + y + '" stroke="#EEECE6"/><text x="0" y="' + (y + 4) + '">' + Math.round(g) + '</text>'; }
    var pts = xs.map(function (x, i) { return x.toFixed(1) + ',' + ys[i].toFixed(1); }).join(' ');
    return '<svg width="100%" viewBox="0 0 ' + W + ' ' + (H + 18) + '" role="img" aria-label="Mock scores: ' + m.map(function (x) { return x.score + ' on ' + L.fmtDay(x.date); }).join(', ') + '">' +
      '<g font-family="Inter, sans-serif" font-size="11" fill="#5B5F66">' + grid + '</g>' +
      (m.length > 1 ? '<polyline points="' + pts + '" fill="none" stroke="#0E6B63" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' : '') +
      xs.map(function (x, i) { return '<circle cx="' + x + '" cy="' + ys[i] + '" r="5" fill="#fff" stroke="#0E6B63" stroke-width="3"/><text x="' + x + '" y="' + (ys[i] - 10) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#16181D">' + fmtH(m[i].score) + '</text><text x="' + x + '" y="' + (H + 14) + '" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#5B5F66">' + L.fmtDay(m[i].date) + '</text>'; }).join('') + '</svg>';
  }
  function mockDetail(m) {
    var parts = [['MCQ', m.mcq], ['MSQ', m.msq], ['NAT', m.nat]].filter(function (x) { return x[1] != null && x[1] !== ''; });
    return '<div class="stack" style="border-top:1px solid var(--line2);padding-top:10px"><div class="between"><span class="small bold">' + esc(m.name || 'Latest mock') + ' · ' + fmtH(m.score) + '/100</span>' + (m.negative ? '<span class="chip amber">−' + fmtH(m.negative) + ' negative</span>' : '') + '</div>' +
      (parts.length ? '<div class="grid3">' + parts.map(function (p) { return '<div style="background:var(--field);border:1px solid var(--line2);border-radius:10px;padding:8px 10px" class="col"><span class="tiny bold mut">' + p[0] + '</span><span class="display" style="font-size:20px">' + fmtH(p[1]) + '</span></div>'; }).join('') + '</div>' : '') +
      (m.weak ? '<span class="tiny mut">Weakest: ' + esc(secShort(m.weak)) + '</span>' : '') + '</div>';
  }

  // ======================================================================
  // FOCUS
  // ======================================================================
  function focusLen() { return (S.settings.focusMinutes || 25) * 60; }
  function focusElapsed() { var f = S.focus; if (!f) return 0; return f.elapsed + (f.runStart ? (Date.now() - f.runStart) / 1000 : 0); }
  function sessionsToday() { var d = today(); return S.sessions.filter(function (s) { return L.ymd(new Date(s.start)) === d; }).length; }
  function viewFocus(arg) {
    var t = arg ? topicMap()[arg] : null;
    if (!S.focus || (!S.focus.runStart && !S.focus.elapsed && (S.focus.topicId || null) !== (arg || null))) {
      S.focus = { topicId: t ? t.id : null, sectionId: t ? t.sectionId : null, label: t ? t.name : 'Study session', elapsed: 0, runStart: null, sessionStart: null };
      save();
    }
    var f = S.focus;
    var n = sessionsToday(), pips = '';
    for (var i = 0; i < Math.max(4, n + 1); i++) pips += '<span style="width:28px;height:6px;border-radius:3px;background:' + (i < n ? 'var(--mint)' : '#3A3D44') + '"></span>';
    var tag = f.topicId && S.topics[f.topicId] && S.topics[f.topicId].status === 2 ? 'R' + Math.min(3, S.topics[f.topicId].rev + 1) : f.topicId ? 'New' : 'Focus';
    return '<div class="focus"><div class="between"><a class="icon-btn" style="margin-left:-10px;color:#fff" href="#/today" aria-label="Close">' + svg(I.close, 22, 2.5) + '</a><span class="small bold" style="color:#C9CBD0">Session ' + (n + 1) + '</span><span style="width:34px"></span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px">' +
      '<div class="col" style="align-items:center;gap:8px"><span class="chip" style="background:var(--mint);color:#0A524C">' + tag + '</span><h1 class="display" style="font-size:28px;text-align:center;line-height:1.2">' + esc(f.label) + '</h1></div>' +
      '<div class="ring"><svg width="260" height="260" viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="118" fill="none" stroke="#2A2D33" stroke-width="12"/><circle id="f-ring" cx="130" cy="130" r="118" fill="none" stroke="#5FC2B6" stroke-width="12" stroke-linecap="round" stroke-dasharray="0.1 741.4" transform="rotate(-90 130 130)"/></svg>' +
      '<div><span id="f-clock" role="timer" class="display" style="font-size:64px">25:00</span><span id="f-phase" class="small" style="color:#C9CBD0">Ready</span></div></div>' +
      '<div class="row" style="gap:8px" aria-label="' + n + ' sessions today">' + pips + '</div></div>' +
      '<div class="stack" style="gap:12px"><button id="f-toggle" class="btn big" style="min-height:60px;border-radius:30px;background:var(--mint);color:#0B2B28;font-size:18px" data-act="focusToggle">Start</button>' +
      '<button class="btn" style="color:var(--mint)" data-act="focusStop" id="f-stop">Stop &amp; log</button></div></div>';
  }
  function tickFocus() {
    if (route().name !== 'focus' || !S.focus) return;
    var total = focusLen(), el = focusElapsed();
    if (el >= total && S.focus.runStart) { completeFocus(total); return; }
    var left = Math.max(0, Math.ceil(total - el));
    var c = document.getElementById('f-clock'); if (!c) return;
    c.textContent = String(Math.floor(left / 60)).padStart(2, '0') + ':' + String(left % 60).padStart(2, '0');
    var C = 2 * Math.PI * 118;
    document.getElementById('f-ring').setAttribute('stroke-dasharray', Math.max(0.1, el / total * C).toFixed(1) + ' ' + C.toFixed(1));
    document.getElementById('f-phase').textContent = S.focus.runStart ? 'Focus' : el > 0 ? 'Paused' : 'Ready';
    document.getElementById('f-toggle').textContent = S.focus.runStart ? 'Pause' : el > 0 ? 'Resume' : 'Start';
    document.getElementById('f-stop').textContent = 'Stop & log ' + Math.floor(el / 60) + ' min';
  }
  // Records a study session: a session (for best-hours stats) plus an hours log on the topic.
  function logStudy(topicId, sectionId, seconds, start) {
    var mins = Math.round(seconds / 60);
    if (mins >= 1) {
      S.sessions.push({ start: start || (Date.now() - seconds * 1000), minutes: mins, topicId: topicId });
      L.addLog(S, { date: today(), kind: 'hours', value: Math.round(mins / 60 * 100) / 100, topicId: topicId, sectionId: sectionId, source: 'focus' });
      if (topicId && S.topics[topicId] && S.topics[topicId].status === 0) S.topics[topicId].status = 1;
    }
    return mins;
  }
  function logFocus(seconds) { var f = S.focus; return logStudy(f.topicId, f.sectionId, seconds, f.sessionStart); }
  function completeFocus(total) {
    var mins = logFocus(total);
    var keep = { topicId: S.focus.topicId, sectionId: S.focus.sectionId, label: S.focus.label };
    S.focus = { topicId: keep.topicId, sectionId: keep.sectionId, label: keep.label, elapsed: 0, runStart: null, sessionStart: null };
    save();
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
    notify('Session done', mins + ' min logged. Take a 5 minute break.');
    render();
    toast(mins + ' min logged. Take a short break.');
  }
  setInterval(function () { if (S && S.focus && S.focus.runStart) tickFocus(); if (S && S.watch && S.watch.runStart) { tickWatch(); checkQuote(); } }, 1000);

  // ======================================================================
  // STUDY TIMER (home screen): start studying first, say which topic when stopping
  // ======================================================================
  // S.watch = { runStart, elapsed, sessionStart }. Time comes from timestamps, so it keeps
  // counting while the phone is locked or the app is closed.
  function watchElapsed() { var w = S.watch; if (!w) return 0; return w.elapsed + (w.runStart ? (Date.now() - w.runStart) / 1000 : 0); }
  function clockText(sec) {
    sec = Math.floor(sec);
    var h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : String(m).padStart(2, '0')) + ':' + String(s).padStart(2, '0');
  }
  function durText(mins) { return mins < 60 ? mins + ' min' : Math.floor(mins / 60) + 'h' + (mins % 60 ? ' ' + (mins % 60) + 'm' : ''); }
  function timeOfDay(ms) { return new Date(ms).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
  function viewStudy() {
    var w = S.watch, el = watchElapsed(), d = today();
    var done = S.sessions.filter(function (s) { return L.ymd(new Date(s.start)) === d; });
    var total = done.reduce(function (a, s) { return a + s.minutes; }, 0);
    var state = !w ? 'idle' : w.runStart ? 'run' : 'pause';
    var btns = state === 'idle'
      ? '<button class="btn primary big block" style="min-height:64px;border-radius:32px;font-size:19px" data-act="watchStart">' + PLAY + 'Start studying</button>'
      : '<div class="grid2"><button class="btn outline big" style="min-height:60px;border-radius:30px" data-act="watchToggle">' + (state === 'run' ? 'Pause' : 'Resume') + '</button>' +
        '<button class="btn primary big" style="min-height:60px;border-radius:30px" data-act="watchStop">Stop</button></div>';
    var list = done.slice().reverse().map(function (s) {
      return '<div class="line-row"><span class="grow small bold">' + esc(topicName(s.topicId) || 'Study session') + '</span><span class="small mut">' + timeOfDay(s.start) + ' · ' + durText(s.minutes) + '</span></div>';
    }).join('');
    return '<div class="screen"><div class="between"><span class="label">Study timer</span>' +
      '<span class="small mut">Today <b style="color:var(--ink)">' + durText(total) + '</b> <span id="w-stars" style="color:var(--orange)">' +
      stars(S.milestone && S.milestone.date === d ? S.milestone.h : 0) + '</span></span></div>' +
      '<div class="col" style="align-items:center;gap:6px;padding:48px 0 36px">' +
      '<span id="w-clock" role="timer" class="display" style="font-size:72px;font-variant-numeric:tabular-nums;letter-spacing:-1px">' + clockText(el) + '</span>' +
      '<span id="w-phase" class="small mut">' + (state === 'idle' ? 'Pick the topic when you stop' : state === 'run' ? 'Studying since ' + timeOfDay(w.sessionStart) : 'Paused') + '</span></div>' +
      btns +
      '<div id="w-quote">' + (state !== 'idle' ? quoteCard(w.quote, w.quoteHead) : '') + '</div>' +
      (list ? '<section class="card stack" style="margin-top:20px"><span class="label">Today’s sessions</span><div class="list">' + list + '</div></section>' : '') +
      '</div>';
  }
  function tickWatch() {
    if (route().name !== 'study') return;
    var c = document.getElementById('w-clock'); if (c) c.textContent = clockText(watchElapsed());
  }
  // A motivation line every 30 minutes of study (pauses don't count). If the phone froze the app,
  // the missed line shows once, as soon as she is back.
  var QUOTE_EVERY = 30 * 60;
  // A shayari carries its own line breaks; a plain line has none. An hour reward has a heading.
  function quoteCard(q, head) {
    if (!q) return '';
    var poem = q.indexOf('\n') >= 0;
    return '<div class="card amber" style="margin-top:20px;font-size:' + (poem ? '16px;line-height:1.75' : '15px;line-height:1.5') +
      ';text-align:center' + (head ? ';border:2px solid var(--orange);padding-top:18px;padding-bottom:18px' : '') + '">' +
      (head ? '<div style="font-size:13px;font-weight:700;letter-spacing:.3px;color:var(--amber);margin-bottom:8px">' + esc(head) + '</div>' : '') +
      '<div' + (poem ? ' style="font-style:italic"' : '') + '>' + esc(q).replace(/\n/g, '<br>') + '</div></div>';
  }
  // Minutes studied today: logged sessions plus the timer that is running now.
  function todayStudyMins() {
    var d = today();
    return S.sessions.reduce(function (a, s) { return L.ymd(new Date(s.start)) === d ? a + s.minutes : a; }, 0) + (S.watch ? watchElapsed() / 60 : 0);
  }
  function stars(h) { return h > 0 ? new Array(Math.min(h, 6) + 1).join('★') : ''; }
  function hoursText(h) { return h + (h > 1 ? ' hours' : ' hour'); }
  // Reads the line aloud with the phone's own voice. Only works while the app is on screen.
  function speakQuote(text) {
    if (!S.settings.speakQuotes || !('speechSynthesis' in window)) return;
    try {
      var u = new SpeechSynthesisUtterance(text), vs = speechSynthesis.getVoices();
      var v = vs.filter(function (x) { return /^en[-_]IN/i.test(x.lang); })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0];
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-IN';
      u.rate = 0.95;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  }
  if ('speechSynthesis' in window) speechSynthesis.getVoices(); // voices load late on some phones
  // Each full hour of the day's total earns a bigger reward instead of the usual line. A plain
  // line that would land within 10 minutes of a reward is skipped, so they never pile up.
  function checkQuote() {
    var w = S.watch; if (!w || !window.QUOTES) return;
    var el = watchElapsed(), n = Math.floor(el / QUOTE_EVERY);
    var d = today(), hrs = Math.floor(todayStudyMins() / 60);
    var got = S.milestone && S.milestone.date === d ? S.milestone.h : 0;
    var q, title, said, head = '';
    if (hrs > got) {
      q = QUOTES.milestone(hrs);
      S.milestone = { date: d, h: hrs };
      head = stars(hrs) + '  ' + hoursText(hrs) + ' today · ' + q.title;
      title = hoursText(hrs) + ' today, ' + QUOTES.name + '! ' + q.title;
      said = hoursText(hrs) + ' today! ' + q.title + '! ';
      w.rewardAt = el;
      if (navigator.vibrate) navigator.vibrate([150, 80, 150, 80, 300]);
    } else {
      if (n <= (w.quoted || 0)) return;
      if (w.rewardAt != null && el - w.rewardAt < 600) { w.quoted = n; save(); return; }
      q = QUOTES.pick(w.quoteI);
      title = durText(n * 30) + ' studied, ' + QUOTES.name + '!';
      var mins = n * 30, h = Math.floor(mins / 60), m = mins % 60;
      said = (h ? hoursText(h) : '') + (h && m ? ' ' : '') + (m ? m + ' minutes' : '') + ' done. ';
    }
    w.quoted = Math.max(n, w.quoted || 0); if (q.i >= 0) w.quoteI = q.i; w.quote = q.text; w.quoteHead = head; save();
    if (!document.hidden) speakQuote(said + q.text.replace(/\n/g, ', ')); // a comma makes the voice pause between the lines of a shayari
    if (document.hidden) {
      if ('Notification' in window && Notification.permission === 'granted' && navigator.serviceWorker) {
        navigator.serviceWorker.getRegistration().then(function (r) {
          if (r) r.showNotification(title, { body: q.text, tag: 'padhai-quote', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './#/study' } });
        }).catch(function () {});
      }
    } else if (route().name === 'study') {
      var box = document.getElementById('w-quote'); if (box) box.innerHTML = quoteCard(q.text, head);
      var st = document.getElementById('w-stars'); if (st) st.textContent = stars(hrs > got ? hrs : got);
    } else toast((head ? head + ': ' : '') + q.text.replace(/\n/g, ' '));
  }
  // A notification while the timer runs, so she sees it outside the app. Tapping it opens the timer.
  function timerNote() {
    if (!('serviceWorker' in navigator) || !('Notification' in window)) return;
    navigator.serviceWorker.getRegistration().then(function (r) {
      if (!r) return;
      return r.getNotifications({ tag: 'padhai-timer' }).then(function (ns) {
        ns.forEach(function (n) { n.close(); });
        var w = S.watch;
        if (!w || Notification.permission !== 'granted') return;
        var title = w.runStart ? 'Studying since ' + timeOfDay(w.sessionStart) : 'Timer paused at ' + clockText(watchElapsed());
        return r.showNotification(title, { body: 'Tap to open the timer. Stop it to log the topic.', tag: 'padhai-timer', silent: true, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { url: './#/study' } });
      });
    }).catch(function () {});
  }
  function subjectOptions(secId, subId) {
    return SYL.sections.map(function (s) {
      return '<optgroup label="' + esc(s.short) + '">' + s.subjects.map(function (sub) {
        var on = subId ? sub.id === subId : secId && sub.sectionId === secId && sub === s.subjects[0];
        return '<option value="' + sub.id + '"' + (on ? ' selected' : '') + '>' + esc(sub.name) + '</option>';
      }).join('') + '</optgroup>';
    }).join('');
  }
  function stopList(q) {
    var list = topics(), qt = L.tokens(q || ''), hits, head = '';
    if (qt.length) {
      hits = list.filter(function (t) { var n = L.tokens(t.name + ' ' + t.keys + ' ' + secShort(t.sectionId)).join(' '); return qt.every(function (w) { return n.indexOf(w) >= 0; }); }).slice(0, 30);
    } else {
      // Recently studied first, then topics she is in the middle of.
      var seen = {}, recent = [], map = topicMap();
      for (var i = S.sessions.length - 1; i >= 0 && recent.length < 6; i--) {
        var id = S.sessions[i].topicId;
        if (id && !seen[id] && map[id]) { seen[id] = 1; recent.push(map[id]); }
      }
      hits = recent.concat(list.filter(function (t) { return t.status === 1 && !seen[t.id]; })).slice(0, 10);
      head = hits.length ? '<span class="label" style="display:block;padding:4px 0">Recent</span>' : '';
    }
    var rows = hits.map(function (t) {
      return '<button class="line-row" style="width:100%;text-align:left;min-height:52px" data-act="watchLog" data-id="' + esc(t.id) + '">' +
        '<span class="grow col"><span class="bold">' + esc(t.name) + '</span><span class="tiny mut">' + esc(secShort(t.sectionId)) + ' · ' + esc((SYL.subjectById[t.subjectId] || {}).name || '') + '</span></span>' +
        '<span class="icon-btn" style="color:var(--teal)">' + svg(I.check, 20, 2.5) + '</span></button>';
    }).join('');
    var add = '<button class="btn dashed block" style="margin-top:8px" data-act="watchNewTopic">' + svg(I.plus, 18, 2.5) + (q && q.trim() ? 'Add “' + esc(q.trim()) + '” as a new topic' : 'Add a new topic') + '</button>';
    return head + (rows || (qt.length ? '<p class="empty">No topic matches “' + esc(q) + '”</p>' : '<p class="empty">Search for the topic you studied</p>')) + add;
  }
  function stopSheet() {
    var mins = Math.round(watchElapsed() / 60);
    sheet('What did you study?', '<p class="small mut" style="margin:0">' + durText(mins) + ' to log. Pick the topic or add a new one.</p>' +
      '<label class="row field" style="background:#fff">' + svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 18) +
      '<input id="stop-q" data-on="stopSearch" class="grow" style="border:0;outline:0;background:transparent;min-height:44px" placeholder="Search topics" aria-label="Search topics" autocomplete="off"></label>' +
      '<div id="stop-list" class="col">' + stopList('') + '</div>' +
      '<button class="btn" style="color:#B93A3A" data-act="watchDiscard">Discard this session</button>');
  }
  function newTopicSheet(name) {
    sheet('New topic', '<label class="field-label" for="n-name">Topic</label><input id="n-name" class="field" autocomplete="off" value="' + esc(name || '') + '"' + (name ? '' : ' autofocus') + '>' +
      '<label class="field-label" for="n-sub">Which chapter is it in?</label><select id="n-sub" class="field"' + (name ? ' autofocus' : '') + '><option value="">Choose a chapter</option>' + subjectOptions() + '</select>' +
      '<button class="btn primary big" data-act="watchSaveTopic">Add topic &amp; log ' + durText(Math.round(watchElapsed() / 60)) + '</button>' +
      '<button class="btn" data-act="watchStop">Back to the list</button>');
  }
  function finishWatch(topicId) {
    var w = S.watch, t = topicMap()[topicId];
    if (!w || !t) return;
    var mins = logStudy(t.id, t.sectionId, watchElapsed(), w.sessionStart);
    S.watch = null; save(); closeSheet(); timerNote(); render();
    toast(durText(mins) + ' logged to ' + t.name);
  }

  // ======================================================================
  // SETTINGS & CHECKLIST
  // ======================================================================
  function sw(k, label) { return '<button class="switch" role="switch" aria-checked="' + !!S.settings[k] + '" aria-label="' + esc(label) + '" data-act="toggleSetting" data-k="' + k + '"><i></i></button>'; }
  function stepper(k, min, max, unit) {
    return '<span class="row" style="gap:4px"><button class="icon-btn bordered" style="width:40px;height:40px;font-size:18px;font-weight:700" data-act="step" data-k="' + k + '" data-d="-1" data-min="' + min + '" data-max="' + max + '" aria-label="Less">−</button>' +
      '<span class="display" style="min-width:52px;text-align:center;font-size:18px">' + S.settings[k] + ' ' + unit + '</span>' +
      '<button class="icon-btn bordered" style="width:40px;height:40px;font-size:18px;font-weight:700" data-act="step" data-k="' + k + '" data-d="1" data-min="' + min + '" data-max="' + max + '" aria-label="More">+</button></span>';
  }
  function setRow(label, ctrl, sub, last) {
    return '<div class="between" style="min-height:54px' + (last ? '' : ';border-bottom:1px solid var(--line2)') + '"><span class="col"><span class="bold">' + label + '</span>' + (sub ? '<span class="small mut">' + sub + '</span>' : '') + '</span>' + ctrl + '</div>';
  }
  function dateInput(k, label) { return '<input type="date" class="inline-input" data-on="setDate" data-k="' + k + '" value="' + S.settings[k] + '" aria-label="' + esc(label) + '">'; }
  function viewSettings() {
    var st = S.settings;
    var removed = Object.keys(S.topics).filter(function (k) { return S.topics[k].removed; }).length;
    var notif = 'Notification' in window ? Notification.permission : 'unsupported';
    return '<div class="screen"><div class="row" style="gap:4px"><a class="icon-btn" style="margin-left:-10px" href="#/today" aria-label="Back to Today">' + svg(I.back, 22, 2.5) + '</a><h1 class="title" style="font-size:28px">Settings</h1></div>' +
      '<span class="label">Exam</span><div class="card tight">' + setRow('Paper', '<span class="mut">Biotechnology (BT)</span>') + setRow('Exam date', dateInput('examDate', 'Exam date'), null, true) + '</div>' +
      '<span class="label">Plan</span><div class="card tight">' + setRow('Daily goal', stepper('dailyGoal', 1, 14, 'h')) + setRow('PYQs a day', stepper('pyqPerDay', 0, 100, '')) + setRow('New flashcards a day', stepper('newCards', 0, 100, '')) +
      setRow('Focus session', stepper('focusMinutes', 10, 90, 'min')) + setRow('Finish syllabus by', dateInput('finishBy', 'Finish syllabus by')) +
      setRow('Final weeks mode', sw('finalWeeksOn', 'Final weeks mode'), 'Revision &amp; mocks only') + setRow('Final weeks start', dateInput('finalWeeksFrom', 'Final weeks start')) +
      setRow('Read quotes aloud', sw('speakQuotes', 'Read quotes aloud'), 'Every 30 min on the study timer, and a bigger reward for every hour studied in a day') +
      setRow('Revision gaps', '<span class="mut">' + st.revGaps.join(' · ') + ' days</span>', null, true) + '</div>' +
      '<span class="label">Reminder</span><div class="card tight">' + setRow('Daily reminder', sw('reminderOn', 'Daily reminder'), notif === 'denied' ? 'Notifications are blocked for this site' : notif === 'unsupported' ? 'Not supported here, use the calendar alert' : '') +
      setRow('Time', '<input type="time" class="inline-input" data-on="setTime" value="' + st.reminderTime + '" aria-label="Reminder time">') +
      '<div class="stack" style="padding:12px 0"><button class="btn ghost" data-act="calendar">' + svg(I.today, 18) + 'Add daily calendar alert</button><span class="tiny mut">The calendar alert rings even when Padhai is closed.</span></div></div>' +
      '<span class="label">Data</span><div class="card tight"><a class="between link" style="min-height:52px;border-bottom:1px solid var(--line2);color:var(--ink)" href="#/setup/covered" data-act="startCovered"><span class="bold">Mark covered topics</span>' + svg(I.chev, 18, 2.5) + '</a>' +
      (removed ? '<button class="between" style="min-height:52px;width:100%;border-bottom:1px solid var(--line2)" data-act="restoreTopics"><span class="bold">Restore ' + plural(removed, 'removed topic') + '</span>' + svg(I.refresh, 18) + '</button>' : '') +
      '<div class="grid3" style="padding:12px 0"><button class="btn ghost" style="min-height:44px;font-size:14px" data-act="backup">Backup</button><label class="btn ghost" style="min-height:44px;font-size:14px">Restore<input type="file" accept=".json,application/json" class="sr" data-on="restore"></label><button class="btn ghost" style="min-height:44px;font-size:14px" data-act="exportCsv">CSV</button></div>' +
      '<button class="btn" style="color:#B93A3A;min-height:44px;width:100%;margin-bottom:6px" data-act="wipe">Delete all data</button></div>' +
      '<p class="tiny mut" style="text-align:center">Everything stays on this phone. Back up before changing phones.<br>Syllabus: GATE 2027 BT (IIT Madras).</p></div>';
  }
  function viewChecklist() {
    var d = today(), days = L.diffDays(d, S.settings.examDate);
    var n = S.checklist.filter(function (x) { return x.done; }).length, tot = S.checklist.length;
    return '<div class="screen">' + backBar('#/today', 'Back to Today') +
      '<div class="between" style="align-items:flex-end"><div><h1 class="title">Exam checklist</h1><span class="small mut">' + (days > 0 ? plural(days, 'day') + ' · ' : '') + L.fmtDay(S.settings.examDate) + '</span></div><span class="display" style="font-size:24px;color:var(--teal)">' + n + '/' + tot + '</span></div>' +
      '<div class="bar"><i style="width:' + (tot ? Math.round(n / tot * 100) : 0) + '%"></i></div>' +
      '<div class="card tight">' + S.checklist.map(function (c) {
        return '<div class="line-row" style="min-height:60px"><label class="row grow" style="cursor:pointer;min-height:56px"><input type="checkbox" class="box" data-on="checkItem" data-id="' + c.id + '"' + (c.done ? ' checked' : '') + '><span class="bold grow' + (c.done ? ' done-text' : '') + '">' + esc(c.text) + '</span></label>' +
          (c.when ? '<span class="chip">' + esc(c.when) + '</span>' : '') + '<button class="icon-btn" style="width:34px;color:var(--mut)" data-act="checkDel" data-id="' + c.id + '" aria-label="Delete ' + esc(c.text) + '">' + svg(I.close, 16, 2.5) + '</button></div>';
      }).join('') + '</div><button class="btn dashed" data-act="checkAdd">+ Add item</button></div>';
  }

  // ======================================================================
  // FLASHCARDS
  // Built-in cards live in js/cards/*.js as DECK[topicId] = [[front, back], ...]; a card's id is
  // topicId#index, so new cards are added at the end of a topic. Her own cards are in S.myCards.
  // Schedule per card in S.cards[id] = { iv (days), due, n (reviews), lapse }.
  // ======================================================================
  var DECK = window.DECK || {};
  function fmtCard(s) {
    return esc(s).replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
  }
  function cardsOf(topicId) {
    var out = (DECK[topicId] || []).map(function (c, i) { return { id: topicId + '#' + i, topicId: topicId, f: c[0], b: c[1] }; });
    S.myCards.forEach(function (c) { if (c.topicId === topicId) out.push({ id: c.id, topicId: topicId, f: c.f, b: c.b, mine: true }); });
    return out;
  }
  function cardsFor(list) { var out = []; list.forEach(function (t) { out = out.concat(cardsOf(t.id)); }); return out; }
  function cardById(id) {
    var h = id.lastIndexOf('#');
    if (h < 0) { var m = S.myCards.filter(function (c) { return c.id === id; })[0]; return m ? { id: m.id, topicId: m.topicId, f: m.f, b: m.b, mine: true } : null; }
    var tid = id.slice(0, h), c = (DECK[tid] || [])[+id.slice(h + 1)];
    return c && topicMap()[tid] ? { id: id, topicId: tid, f: c[0], b: c[1] } : null;
  }
  function cardDay() { var d = today(); if (!S.cardDay || S.cardDay.date !== d) S.cardDay = { date: d, fresh: 0, done: 0 }; return S.cardDay; }
  // Today's review: cards due, then new ones. New cards come from topics she has studied first,
  // then high-weight topics, then the rest in syllabus order.
  function cardQueue() {
    var d = today(), due = [], fresh = [];
    var list = topics(), rank = {};
    list.forEach(function (t) { rank[t.id] = t.status === 2 ? 0 : t.status === 1 ? 1 : t.high ? 2 : 3; });
    cardsFor(list).forEach(function (c, i) {
      var st = S.cards[c.id];
      c.k = i;
      if (st) { if (st.due <= d) due.push(c); } else fresh.push(c);
    });
    due.sort(function (a, b) { var x = S.cards[a.id].due, y = S.cards[b.id].due; return x < y ? -1 : x > y ? 1 : a.k - b.k; });
    fresh.sort(function (a, b) { return rank[a.topicId] - rank[b.topicId] || a.k - b.k; });
    var room = Math.max(0, (S.settings.newCards || 0) - cardDay().fresh);
    return { due: due, fresh: fresh.slice(0, room) };
  }
  // Again: see it again today. Good / Easy: wait longer each time (1, 3, 8, 20 days ... or 4, 14, 49).
  function nextIv(st, g) {
    if (g === 0) return 0;
    var iv = st && st.iv ? st.iv : 0;
    return Math.min(120, iv ? Math.round(iv * (g === 2 ? 3.5 : 2.5)) : g === 2 ? 4 : 1);
  }
  function gradeCard(id, g) {
    var d = today(), day = cardDay(), st = S.cards[id];
    if (!st) { st = S.cards[id] = { iv: 0, due: d, n: 0, lapse: 0 }; day.fresh++; }
    st.iv = nextIv(st, g);
    st.n++; if (g === 0) st.lapse++;
    var due = L.addDays(d, st.iv), last = L.addDays(S.settings.examDate, -1);
    st.due = st.iv && due > last && last > d ? last : due;
    day.done++;
  }
  function ivText(n) { return n === 0 ? 'Today' : n === 1 ? '1 day' : n < 30 ? n + ' days' : Math.round(n / 30) + ' mo'; }
  function cardBody(c, open, num) {
    return '<div class="fc-f">' + (num ? '<span class="tiny mut bold" style="margin-right:6px">' + num + '</span>' : '') + fmtCard(c.f) + '</div>' +
      '<div class="fc-b"' + (open ? '' : ' hidden') + '>' + fmtCard(c.b) + '</div>';
  }

  function viewCards(arg) {
    if (arg === 'review') return viewReview();
    var m = /^(topic|sub)\/(.+)$/.exec(arg || '');
    if (m) return viewCardList(m[1], m[2]);
    var q = cardQueue(), n = q.due.length + q.fresh.length, day = cardDay();
    var list = topics(), all = cardsFor(list), seen = all.filter(function (c) { return S.cards[c.id]; }).length;
    var pct = all.length ? Math.round(seen / all.length * 100) : 0;
    var top = n
      ? '<section class="card dark stack" style="gap:12px"><span class="label" style="color:var(--mint)">Today’s review</span>' +
        '<div class="row" style="align-items:baseline;gap:10px"><span class="display" style="font-size:48px">' + n + '</span><span>' + (n === 1 ? 'card' : 'cards') + ' · ' + q.due.length + ' due, ' + q.fresh.length + ' new</span></div>' +
        '<a class="btn primary big" href="#/cards/review">' + PLAY + 'Start review</a></section>'
      : '<section class="card stack" style="gap:6px"><span class="row bold" style="gap:8px;color:var(--teal)">' + svg(I.check, 20, 3) + 'Today’s review is done</span><span class="small mut">' +
        (day.done ? plural(day.done, 'card') + ' reviewed today. ' : '') + 'More cards tomorrow, or revise a chapter below.</span></section>';
    var secs = SYL.sections.map(function (s) {
      var rows = s.subjects.map(function (sub) {
        var ts = list.filter(function (t) { return t.subjectId === sub.id; }), cs = cardsFor(ts);
        if (!cs.length) return '';
        var done = cs.filter(function (c) { return S.cards[c.id]; }).length;
        return '<a class="line-row link" href="#/cards/sub/' + encodeURIComponent(sub.id) + '"><span class="grow col"><span class="bold">' + esc(sub.name) + '</span>' +
          '<span class="tiny mut">' + plural(cs.length, 'card') + (done ? ' · ' + done + ' started' : '') + '</span></span>' + svg(I.chev, 18, 2.5) + '</a>';
      }).join('');
      return rows ? '<span class="label" style="margin-top:6px">' + esc(s.short) + '</span><div class="card list">' + rows + '</div>' : '';
    }).join('');
    return '<div class="screen"><div class="between"><h1 class="title">Flashcards</h1>' +
      '<button class="icon-btn filled" data-act="addCard" aria-label="Add your own card">' + svg(I.plus, 20, 2.5) + '</button></div>' +
      top +
      '<div class="stack" style="gap:6px"><div class="between small"><span class="mut">Cards started</span><span class="bold">' + seen + ' / ' + all.length + '</span></div><span class="bar thin"><i style="width:' + pct + '%"></i></span></div>' +
      '<div class="stack" style="gap:4px"><h2 class="sub" style="margin-top:6px">Revise a chapter</h2><span class="small mut">All cards of a chapter on one page, for quick one-shot revision.</span></div>' +
      secs + '</div>';
  }

  function viewCardList(kind, id) {
    var tm = topicMap(), ts, title, back, sub;
    if (kind === 'topic') { if (!tm[id]) return '<div class="screen">' + backBar('#/cards', 'Back to flashcards') + '<p class="empty">This topic was removed.</p></div>'; ts = [tm[id]]; title = tm[id].name; back = '#/topic/' + encodeURIComponent(id); sub = SYL.subjectById[tm[id].subjectId]; }
    else { sub = SYL.subjectById[id]; ts = topics().filter(function (t) { return t.subjectId === id; }); title = sub ? sub.name : 'Chapter'; back = '#/cards'; }
    var hide = !!ui.cardsHide, n = 0;
    var body = ts.map(function (t) {
      var cs = cardsOf(t.id);
      var items = cs.map(function (c) {
        n++;
        return '<div class="card fc' + (hide ? ' fc-hide' : '') + '" data-act="cardFlip" role="button" tabindex="0" aria-label="Card ' + n + (hide ? ', tap to show the answer' : '') + '">' + cardBody(c, !hide, n) +
          (c.mine ? '<div class="row" style="justify-content:flex-end;gap:2px;margin:-4px -8px -8px 0"><span class="tiny mut grow">Your card</span>' +
            '<button class="icon-btn" style="width:36px;height:36px;color:var(--mut)" data-act="editCard" data-id="' + esc(c.id) + '" aria-label="Edit card">' + svg(I.edit, 16) + '</button>' +
            '<button class="icon-btn" style="width:36px;height:36px;color:#B93A3A" data-act="deleteCard" data-id="' + esc(c.id) + '" aria-label="Delete card">' + svg(I.trash, 16) + '</button></div>' : '') + '</div>';
      }).join('');
      return (kind === 'sub' ? '<div class="between" style="margin-top:8px"><h2 class="sub">' + esc(t.name) + '</h2><a class="small bold" style="min-height:40px;display:flex;align-items:center" href="#/topic/' + encodeURIComponent(t.id) + '">Topic</a></div>' : '') +
        (items || '<p class="small mut" style="margin:0">No cards yet.</p>');
    }).join('');
    return '<div class="screen">' + backBar(back, kind === 'topic' ? 'Back to topic' : 'Back to flashcards',
        '<button class="pill-btn' + (hide ? ' on' : '') + '" data-act="cardsHide" aria-pressed="' + hide + '">' + (hide ? 'Answers hidden' : 'Hide answers') + '</button>') +
      '<div class="stack" style="gap:4px">' + (sub && kind === 'topic' ? '<span class="small mut">' + esc(sub.name) + '</span>' : '') + '<h1 class="title">' + esc(title) + '</h1><span class="small mut">' + plural(n, 'card') + (hide ? ' · tap a card to see its answer' : '') + '</span></div>' +
      (n ? '<div class="grid2"><button class="btn primary" data-act="cardsTest" data-kind="' + kind + '" data-id="' + esc(id) + '">' + PLAY + 'Test me</button>' : '<div class="grid2">') +
      '<button class="btn ghost" data-act="addCard" data-id="' + esc(kind === 'topic' ? id : '') + '">' + svg(I.plus, 18, 2.5) + 'Add card</button></div>' +
      body + '</div>';
  }

  function viewReview() {
    var r = ui.rv;
    if (!r) { var q = cardQueue(); r = ui.rv = { q: q.due.concat(q.fresh).map(function (c) { return c.id; }), i: 0, show: false, back: '#/cards', good: 0 }; }
    while (r.i < r.q.length && !cardById(r.q[r.i])) r.i++;
    var head = '<div class="between"><a class="icon-btn" style="margin-left:-10px" href="' + r.back + '" aria-label="Close review">' + svg(I.close, 22, 2.5) + '</a>' +
      '<span class="small mut bold">' + Math.min(r.i + 1, r.q.length) + ' / ' + r.q.length + '</span></div>' +
      '<div class="bar thin"><i style="width:' + (r.q.length ? Math.round(r.i / r.q.length * 100) : 100) + '%"></i></div>';
    if (r.i >= r.q.length) {
      return '<div class="screen no-nav">' + head + '<div class="col" style="align-items:center;gap:10px;padding:56px 0 24px;text-align:center">' +
        '<span style="width:64px;height:64px;border-radius:32px;background:var(--teal-soft);color:var(--teal);display:flex;align-items:center;justify-content:center">' + svg(I.check, 32, 3) + '</span>' +
        '<h1 class="title">' + (r.q.length ? 'Well done, ' + esc(window.QUOTES ? QUOTES.name : '') + '!' : 'Nothing to review') + '</h1>' +
        '<span class="mut">' + (r.q.length ? plural(cardDay().done, 'card') + ' reviewed today.' : 'No cards are due right now.') + '</span></div>' +
        '<a class="btn primary big block" href="' + r.back + '">Done</a></div>';
    }
    var c = cardById(r.q[r.i]), st = S.cards[c.id], t = topicMap()[c.topicId];
    var g = [['Again', 0, 'red'], ['Good', 1, ''], ['Easy', 2, '']].map(function (x) {
      return '<button class="btn ' + (x[1] === 1 ? 'primary' : 'ghost') + '" style="flex-direction:column;gap:0;min-height:58px' + (x[1] === 0 ? ';color:#B93A3A' : '') + '" data-act="grade" data-g="' + x[1] + '">' + x[0] +
        '<span class="tiny" style="font-weight:500;opacity:.85">' + ivText(nextIv(st, x[1])) + '</span></button>';
    }).join('');
    return '<div class="screen no-nav">' + head +
      '<span class="row small mut" style="gap:6px">' + (st ? '' : '<span class="chip teal">New</span>') + esc(t ? t.name : '') + '</span>' +
      '<div class="card fc fc-big" data-act="cardShow" role="button" tabindex="0" aria-label="' + (r.show ? 'Card' : 'Show answer') + '">' + cardBody(c, r.show) +
      (r.show ? '' : '<span class="small mut" style="display:block;margin-top:18px">Tap to see the answer</span>') + '</div>' +
      '<div class="bottom-bar"><div>' + (r.show ? '<div class="grid3">' + g + '</div>' : '<button class="btn primary big block" data-act="cardShow">Show answer</button>') + '</div></div></div>';
  }

  function cardSheet(topicId, cardId) {
    var c = cardId ? S.myCards.filter(function (x) { return x.id === cardId; })[0] : null;
    sheet(c ? 'Edit card' : 'New card',
      '<label class="field-label" for="c-topic">Topic</label><select id="c-topic" class="field">' + topicOptions(c ? c.topicId : topicId || '', false) + '</select>' +
      '<label class="field-label" for="c-f">Front: question or formula name</label><textarea id="c-f" class="field" rows="3" placeholder="e.g. Monod equation" autofocus>' + esc(c ? c.f : '') + '</textarea>' +
      '<label class="field-label" for="c-b">Back: answer</label><textarea id="c-b" class="field" rows="4" placeholder="e.g. μ = μ_{max}·S / (K_{s} + S)">' + esc(c ? c.b : '') + '</textarea>' +
      '<span class="tiny mut">Write x^{2} for a power and C_{O2} for a subscript.</span>' +
      '<button class="btn primary big" data-act="saveCard" data-id="' + esc(cardId || '') + '">Save</button>');
  }

  var VIEWS = {
    today: viewToday, syllabus: viewSyllabus, topic: viewTopic, targets: viewTargets, mistakes: viewMistakes, progress: viewProgress,
    study: viewStudy, cards: viewCards, focus: viewFocus, settings: viewSettings, checklist: viewChecklist,
    setup: function (a) { return a === 'covered' ? setupCovered() : a === 'rate' ? setupRate() : setupWelcome(); }
  };

  // ======================================================================
  // SHEETS
  // ======================================================================
  function chips(name, opts, sel) {
    return '<div class="pills" data-group="' + name + '">' + opts.map(function (o) { return '<button type="button" class="pill-btn' + (o === sel ? ' on' : '') + '" style="min-height:40px;font-size:14px" data-act="pick" data-g="' + name + '" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div>';
  }
  function picked(root, name) { var b = root.querySelector('[data-group="' + name + '"] .on'); return b ? b.dataset.v : null; }
  function val(root, id) { var el = root.querySelector('#' + id); return el ? el.value : ''; }

  function mistakeSheet(topicId) {
    var el = sheet('Log a mistake',
      '<label class="field-label" for="m-topic">Topic</label><select id="m-topic" class="field">' + topicOptions(topicId || '', true) + '</select>' +
      '<span class="field-label">Why</span>' + chips('why', Object.keys(REASONS), 'Concept') +
      '<label class="field-label" for="m-note">Note</label><input id="m-note" class="field" placeholder="What went wrong, in one line" autocomplete="off">' +
      '<div class="grid2"><select id="m-src" class="field" aria-label="Source"><option>PYQ</option><option>Mock</option><option>Practice</option></select>' + chips('qtype', ['MCQ', 'MSQ', 'NAT'], null).replace('class="pills"', 'class="pills" style="flex-wrap:nowrap;gap:4px"') + '</div>' +
      '<label class="btn ghost" style="border-style:dashed" id="m-photo-l">' + svg(I.camera, 18) + '<span id="m-photo-t">Add photo</span><input id="m-photo" type="file" accept="image/*" capture="environment" class="sr" data-on="photoPicked"></label>' +
      '<button class="btn primary big" data-act="saveMistake">Save</button>');
    el.querySelectorAll('[data-g=qtype]').forEach(function (b) { b.style.minHeight = '48px'; b.style.padding = '0 10px'; });
  }
  var pendingPhoto = null;
  function compress(file) {
    return new Promise(function (res, rej) {
      var img = new Image(), url = URL.createObjectURL(file);
      img.onload = function () {
        var max = 1200, w = img.width, h = img.height, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
        res(c.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = rej; img.src = url;
    });
  }

  function targetSheet() {
    var d = today();
    sheet('New target', chips('tkind', ['Hours', 'PYQs', 'Topics', 'Revisions', 'Mocks'], 'PYQs') +
      '<label class="field-label" for="t-sec">Section</label><select id="t-sec" class="field">' + sectionOptions('', 'All sections') + '</select>' +
      '<div class="grid2"><div class="stack"><label class="field-label" for="t-amt">How many</label><input id="t-amt" class="field" type="number" inputmode="decimal" min="1" value="40"></div>' +
      '<div class="stack"><label class="field-label" for="t-due">By</label><input id="t-due" class="field" type="date" min="' + d + '" value="' + L.addDays(d, 6) + '"></div></div>' +
      '<button class="btn primary big" data-act="saveTarget">Add</button>');
  }
  function mockSheet() {
    sheet('Log a mock', '<div class="grid2"><div class="stack"><label class="field-label" for="k-score">Score /100</label><input id="k-score" class="field" type="number" inputmode="decimal" step="0.01" autofocus></div>' +
      '<div class="stack"><label class="field-label" for="k-date">Date</label><input id="k-date" class="field" type="date" value="' + today() + '"></div></div>' +
      '<span class="field-label">Marks by type (optional)</span><div class="grid3"><input id="k-mcq" class="field" type="number" inputmode="decimal" step="0.01" placeholder="MCQ" aria-label="MCQ marks"><input id="k-msq" class="field" type="number" inputmode="decimal" step="0.01" placeholder="MSQ" aria-label="MSQ marks"><input id="k-nat" class="field" type="number" inputmode="decimal" step="0.01" placeholder="NAT" aria-label="NAT marks"></div>' +
      '<div class="grid2"><div class="stack"><label class="field-label" for="k-neg">Negative marks</label><input id="k-neg" class="field" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0"></div>' +
      '<div class="stack"><label class="field-label" for="k-weak">Weakest section</label><select id="k-weak" class="field">' + sectionOptions('', '–') + '</select></div></div>' +
      '<input id="k-name" class="field" placeholder="Name, e.g. Mock 5 (optional)" aria-label="Mock name">' +
      '<button class="btn primary big" data-act="saveMock">Save</button>');
  }
  function pyqSheet(topicId, sectionId) {
    sheet('Log PYQs', '<div class="grid2"><div class="stack"><label class="field-label" for="q-n">How many</label><input id="q-n" class="field" type="number" inputmode="numeric" min="1" value="' + (S.settings.pyqPerDay || 20) + '" autofocus></div>' +
      '<div class="stack"><label class="field-label" for="q-sec">Section</label><select id="q-sec" class="field">' + sectionOptions(sectionId || '', '–') + '</select></div></div>' +
      '<input type="hidden" id="q-topic" value="' + esc(topicId || '') + '"><button class="btn primary big" data-act="savePyq">Save</button>');
  }
  function addTopicSheet(secId) {
    var opts = subjectOptions(secId);
    sheet('Add topic', '<label class="field-label" for="a-name">Topic</label><input id="a-name" class="field" autocomplete="off" autofocus>' +
      '<label class="field-label" for="a-sub">Under</label><select id="a-sub" class="field">' + opts + '</select><button class="btn primary big" data-act="saveTopic">Add</button>');
  }
  function topicMenuSheet(id) {
    var t = topicMap()[id];
    sheet(t.name, (inToday(id) ? '' : '<button class="btn primary" data-act="planAdd" data-id="' + esc(id) + '">' + svg(I.plus, 18, 2.5) + 'Add to today\u2019s plan</button>') +
      '<label class="field-label" for="r-name">Name</label><input id="r-name" class="field" value="' + esc(t.name) + '">' +
      '<button class="btn primary" data-act="renameTopic" data-id="' + esc(id) + '">Save name</button>' +
      '<div class="between" style="min-height:52px"><span class="bold">High weight</span><button class="switch" role="switch" aria-checked="' + t.high + '" aria-label="High weight" data-act="toggleHigh" data-id="' + esc(id) + '" data-stay="1"><i></i></button></div>' +
      (t.status !== 0 ? '<button class="btn ghost" data-act="resetTopic" data-id="' + esc(id) + '">Reset progress</button>' : '') +
      '<button class="btn ghost" style="color:#B93A3A" data-act="removeTopic" data-id="' + esc(id) + '">Remove from syllabus</button>');
  }
  function pickList(q) {
    var d = today(), list = topics(), qt = L.tokens(q || '');
    var plan = L.planFor(S, SYL, d), inPlan = {};
    plan.forEach(function (p) { if (p.topicId) inPlan[p.topicId] = 1; });
    var hits;
    if (qt.length) {
      hits = list.filter(function (t) { var n = L.tokens(t.name + ' ' + t.keys + ' ' + secShort(t.sectionId)).join(' '); return qt.every(function (w) { return n.indexOf(w) >= 0; }); }).slice(0, 30);
    } else {
      var due = L.revisionsDue(S, SYL, d).map(function (t) { return t.id; });
      hits = list.filter(function (t) { return t.status === 1 || due.indexOf(t.id) >= 0; })
        .concat(list.filter(function (t) { return t.status === 0 && t.high; })).slice(0, 12);
    }
    if (!hits.length) return '<p class="empty">No topic matches \u201c' + esc(q) + '\u201d</p>';
    var STAT = ['To do', 'Learning', 'Done'];
    return (qt.length ? '' : '<span class="label" style="display:block;padding:4px 0">Suggestions</span>') + hits.map(function (t) {
      var added = inPlan[t.id];
      return '<button class="line-row" style="width:100%;text-align:left;min-height:52px" data-act="' + (added ? 'noop' : 'planAdd') + '" data-id="' + esc(t.id) + '" data-stay="1"' + (added ? ' aria-disabled="true"' : '') + '>' +
        '<span class="grow col"><span class="bold">' + esc(t.name) + '</span><span class="tiny mut">' + esc(secShort(t.sectionId)) + ' \u00b7 ' + (t.status === 2 ? 'R' + t.rev : STAT[t.status]) + '</span></span>' +
        (added ? '<span class="chip teal">' + svg(I.check, 12, 3) + 'Added</span>' : '<span class="icon-btn" style="color:var(--teal)">' + svg(I.plus, 20, 2.5) + '</span>') + '</button>';
    }).join('');
  }
  function pickSheet() {
    sheet('Add to today', '<label class="row field" style="background:#fff">' + svg('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', 18) +
      '<input id="pick-q" data-on="pickSearch" class="grow" style="border:0;outline:0;background:transparent;min-height:44px" placeholder="Search topics" aria-label="Search topics" autocomplete="off"></label>' +
      '<div id="pick-list" class="col">' + pickList('') + '</div>');
  }
  function confirmSheet(title, text, label, act, danger) {
    sheet(title, '<p style="margin:0;line-height:1.5;color:var(--ink2)">' + text + '</p><button class="btn ' + (danger ? 'danger' : 'primary') + ' big" data-act="' + act + '">' + label + '</button>');
  }

  // ======================================================================
  // ACTIONS
  // ======================================================================
  function rerender() { save(); render(); }
  var ACT = {
    undo: undo,
    cardFlip: function (el) { if (!el.classList.contains('fc-hide')) return; var b = el.querySelector('.fc-b'); b.hidden = !b.hidden; },
    cardsHide: function () { ui.cardsHide = !ui.cardsHide; var y = window.scrollY; render(); window.scrollTo(0, y); },
    cardShow: function () { if (ui.rv && !ui.rv.show) { ui.rv.show = true; render(); } },
    grade: function (el) {
      var r = ui.rv; if (!r || !r.show) return;
      var id = r.q[r.i], g = +el.dataset.g;
      gradeCard(id, g);
      if (g === 0) r.q.push(id);
      r.i++; r.show = false; save(); render(); window.scrollTo(0, 0);
    },
    cardsTest: function (el) {
      var ts = el.dataset.kind === 'topic' ? [topicMap()[el.dataset.id]] : topics().filter(function (t) { return t.subjectId === el.dataset.id; });
      ui.rv = { q: cardsFor(ts).map(function (c) { return c.id; }), i: 0, show: false, back: location.hash };
      go('cards/review');
    },
    addCard: function (el) { var r = route(); cardSheet(el.dataset.id || (r.name === 'topic' ? r.arg : ''), null); },
    editCard: function (el) { cardSheet(null, el.dataset.id); },
    saveCard: function (el) {
      var root = document.getElementById('sheet'), f = val(root, 'c-f').trim(), b = val(root, 'c-b').trim(), tid = val(root, 'c-topic');
      if (!f || !b) { toast(f ? 'Write the answer' : 'Write the front of the card'); return; }
      var id = el.dataset.id;
      if (id) { var c = S.myCards.filter(function (x) { return x.id === id; })[0]; if (c) { c.f = f; c.b = b; c.topicId = tid; } }
      else S.myCards.push({ id: 'm' + Date.now().toString(36), topicId: tid, f: f, b: b });
      closeSheet(); rerender(); toast(id ? 'Card saved' : 'Card added');
    },
    deleteCard: function (el) {
      snap(); var id = el.dataset.id;
      S.myCards = S.myCards.filter(function (x) { return x.id !== id; }); delete S.cards[id];
      rerender(); toast('Card deleted', true);
    },
    closeSheet: closeSheet,
    pick: function (el) { el.parentNode.querySelectorAll('.pill-btn').forEach(function (b) { b.classList.toggle('on', b === el); }); },

    finishSetup: function () {
      ui.cov = null;
      if (!S.setupDone) { S.setupDone = true; save(); go('today'); } else go('syllabus');
    },
    startCovered: function () { ui.cov = null; go('setup/covered'); },
    covOpen: function (el) { var c = covState(); c.open = c.open === el.dataset.id ? null : el.dataset.id; document.getElementById('cov-list').innerHTML = covList(); },
    covAll: function (el) {
      var c = covState(), ts = topics().filter(function (t) { return t.subjectId === el.dataset.id; });
      var all = ts.every(function (t) { return c.sel[t.id]; });
      ts.forEach(function (t) { if (all) delete c.sel[t.id]; else c.sel[t.id] = 1; });
      document.getElementById('cov-list').innerHTML = covList();
      document.getElementById('cov-count').textContent = Object.keys(c.sel).length + ' ticked';
    },
    covNext: function () { if (Object.keys(covState().sel).length) go('setup/rate'); else ACT.covDone(); },
    covConf: function (el) {
      var c = covState(), n = +el.dataset.n, id = el.dataset.id;
      c.conf[id] = c.conf[id] === n ? n - 1 : n;
      el.parentNode.outerHTML = dotsHtml(id, c.conf[id], 'covConf');
    },
    covSetAll: function (el) { var c = covState(); Object.keys(c.sel).forEach(function (id) { c.conf[id] = +el.dataset.n; }); render(); },
    covDone: function (el) {
      var c = covState(), d = today(), skip = el && el.dataset.skip;
      snap();
      var newly = [];
      topics().forEach(function (t) {
        var st = S.topics[t.id];
        if (c.sel[t.id]) {
          if (st.status !== 2) newly.push(t.id);
          if (!skip) st.conf = c.conf[t.id];
        } else if (st.status === 2) {
          st.status = 0; st.rev = 0; st.due = null; st.learnedOn = null;
        }
      });
      L.applyCovered(S, newly, d);
      delete S.plans[d];
      var first = !S.setupDone;
      S.setupDone = true; ui.cov = null; save(); go('today');
      toast(first ? 'All set. ' + plural(newly.length, 'topic') + ' marked covered.' : 'Syllabus updated', !first);
    },

    planTick: function (el) {
      var d = today(), item = (S.plans[d] || []).filter(function (p) { return p.key === el.dataset.key; })[0];
      if (!item) return;
      var done = L.planItemDone(S, item, d);
      S.ticks[d] = S.ticks[d] || {};
      if (done) { if (S.ticks[d][item.key]) { delete S.ticks[d][item.key]; rerender(); } else toast('Already done'); return; }
      if (item.kind === 'new') { snap(); L.markDone(S, SYL, item.topicId, d); rerender(); toast(topicName(item.topicId) + ' done. First revision in ' + S.settings.revGaps[0] + ' days.', true); }
      else if (item.kind === 'rev') { snap(); L.markRevision(S, SYL, item.topicId, d); rerender(); toast('R' + item.round + ' done', true); }
      else if (item.kind === 'pyq') pyqSheet(null, item.sectionId);
      else if (item.kind === 'mock') mockSheet();
      else if (item.kind === 'fix') go('mistakes');
      else if (item.kind === 'study') { S.ticks[d][item.key] = true; rerender(); }
    },
    replan: function () { L.rebuildPlan(S, SYL, today()); rerender(); toast('Suggestions rebuilt. Your picks stayed.'); },
    planEdit: function () { ui.planEdit = !ui.planEdit; render(); },
    planPick: function () { pickSheet(); },
    noop: function () {},
    planAdd: function (el) {
      var r = L.addToPlan(S, SYL, today(), el.dataset.id);
      save();
      if (!r.ok) { toast(r.reason === 'already' ? 'Already in today\u2019s plan' : 'Topic not found'); return; }
      var name = topicName(el.dataset.id);
      if (el.dataset.stay && document.getElementById('pick-list')) {
        var q = document.getElementById('pick-q');
        document.getElementById('pick-list').innerHTML = pickList(q ? q.value : '');
        var root = route().name;
        if (root === 'today') { var keep = document.getElementById('sheet'); keep.remove(); render(); document.body.appendChild(keep); }
        toast(name + ' added');
      } else { closeSheet(); render(); toast(name + ' added to today'); }
    },
    planRemove: function (el) { snap(); L.removeFromPlan(S, today(), el.dataset.key); rerender(); toast('Removed from today', true); },
    mic: function (el) {
      if (ui.rec) { ui.rec.stop(); return; }
      var r = new SR(); r.lang = 'en-IN'; r.interimResults = true; r.continuous = false;
      var ta = document.getElementById('log'), base = ta.value ? ta.value.replace(/\s*$/, ', ') : '';
      r.onresult = function (e) { var s = ''; for (var i = 0; i < e.results.length; i++) s += e.results[i][0].transcript; ta.value = base + s; ui.logText = ta.value; };
      r.onend = function () { ui.rec = null; el.classList.remove('on'); el.style.background = ''; el.setAttribute('aria-label', 'Speak'); if (ta.value.trim()) ACT.parse(); };
      r.onerror = function (e) { if (e.error === 'not-allowed') toast('Allow the microphone to speak your log'); };
      ui.rec = r; el.style.background = 'var(--orange)'; el.setAttribute('aria-label', 'Stop listening');
      try { r.start(); } catch (err) { ui.rec = null; }
    },
    parse: function () {
      var ta = document.getElementById('log'); ui.logText = ta.value;
      if (!ta.value.trim()) { ta.focus(); return; }
      ui.review = L.parseLog(ta.value, S, SYL).map(function (e) { e.orig = e.topicId; return e; });
      render();
      var sec = document.getElementById('log'); if (sec) sec.closest('section').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    },
    reviewDrop: function (el) { ui.review.splice(+el.dataset.i, 1); if (!ui.review.length) ui.review = null; render(); },
    reviewSave: function () {
      var d = today(); snap();
      ui.review.forEach(function (e) { if (e.topicId && e.topicId !== e.orig && e.phrase) L.learnPhrase(S, e.phrase, e.topicId); if (e.topicId) e.sectionId = L.sectionOf(S, SYL, e.topicId); });
      var n = L.applyEntries(S, SYL, ui.review, d, Date.now());
      ui.review = null; ui.logText = ''; rerender(); toast(n === 1 ? 'Saved 1 entry' : 'Saved ' + n + ' entries', true);
    },

    sylOpen: function (el) { if (ui.syl.filter !== 'All') return; ui.syl.open = ui.syl.open === el.dataset.id ? '' : el.dataset.id; render(); },
    sylFilter: function (el) { ui.syl.filter = el.dataset.f; render(); },
    cycle: function (el) {
      var id = el.dataset.id, t = S.topics[id], d = today(); snap();
      if (t.status === 2) { t.status = 0; t.rev = 0; t.due = null; t.learnedOn = null; }
      else L.setStatus(S, SYL, id, t.status + 1, d);
      rerender();
    },
    setStatus: function (el) {
      var id = el.dataset.id, n = +el.dataset.n, t = S.topics[id]; snap();
      if (n === t.status) return;
      if (n < 2 && t.status === 2) { t.rev = 0; t.due = null; t.learnedOn = null; }
      L.setStatus(S, SYL, id, n, today()); rerender();
    },
    revise: function (el) {
      var id = el.dataset.id, t = S.topics[id];
      if (t.rev >= 3) { toast('All three revisions done'); return; }
      snap(); L.markRevision(S, SYL, id, today()); rerender();
      toast('R' + S.topics[id].rev + ' done' + (S.topics[id].due ? '. Next on ' + L.fmtDay(S.topics[id].due) : ''), true);
    },
    conf: function (el) { var id = el.dataset.id, n = +el.dataset.n, t = S.topics[id]; t.conf = t.conf === n ? n - 1 : n; save(); el.parentNode.outerHTML = dotsHtml(id, t.conf); },
    toggleHigh: function (el) {
      var t = S.topics[el.dataset.id]; t.high = !t.high; save();
      if (el.dataset.stay) el.setAttribute('aria-checked', t.high); else render();
    },
    pyqQuick: function (el) { pyqSheet(el.dataset.id, L.sectionOf(S, SYL, el.dataset.id)); },
    savePyq: function () {
      var root = document.getElementById('sheet'), n = Math.round(+val(root, 'q-n')), tid = val(root, 'q-topic') || null, sec = val(root, 'q-sec') || null;
      if (!(n > 0)) { root.querySelector('#q-n').focus(); return; }
      snap(); L.applyEntries(S, SYL, [{ kind: 'pyq', value: n, topicId: tid, sectionId: sec }], today(), Date.now());
      closeSheet(); rerender(); toast(n + ' PYQs logged', true);
    },
    topicMenu: function (el) { topicMenuSheet(el.dataset.id); },
    pyqInfo: function () { pyqInfoSheet(); },
    askedList: function (el) { askedListSheet(el.dataset.id); },
    renameTopic: function (el) { var v = val(document.getElementById('sheet'), 'r-name').trim(); if (!v) return; S.topics[el.dataset.id].name = v; rerender(); },
    resetTopic: function (el) { snap(); var t = S.topics[el.dataset.id]; t.status = 0; t.rev = 0; t.due = null; t.learnedOn = null; t.conf = 0; rerender(); toast('Progress reset', true); },
    removeTopic: function (el) { snap(); S.topics[el.dataset.id].removed = true; delete S.plans[today()]; save(); if (route().name === 'topic') go('syllabus'); else render(); toast('Topic removed', true); },
    restoreTopics: function () { Object.keys(S.topics).forEach(function (k) { delete S.topics[k].removed; }); rerender(); toast('Topics restored'); },
    addTopic: function (el) { addTopicSheet(el.dataset.sec); },
    saveTopic: function () {
      var root = document.getElementById('sheet'), name = val(root, 'a-name').trim(), sub = SYL.subjectById[val(root, 'a-sub')];
      if (!name) { root.querySelector('#a-name').focus(); return; }
      var id = 'c-' + L.uid('');
      S.custom.push({ id: id, name: name, sectionId: sub.sectionId, subjectId: sub.id, custom: true, keys: '' });
      S.topics[id] = { status: 0, conf: 0, rev: 0, learnedOn: null, due: null, pyq: 0, high: false, notes: '' };
      ui.syl.open = sub.sectionId; ui.syl.filter = 'All'; closeSheet(); rerender(); toast('Added ' + name);
    },

    newTarget: targetSheet,
    saveTarget: function () {
      var root = document.getElementById('sheet'), map = { Hours: 'hours', PYQs: 'pyq', Topics: 'topics', Revisions: 'revision', Mocks: 'mock' };
      var kind = map[picked(root, 'tkind')] || 'pyq', goal = +val(root, 't-amt'), due = val(root, 't-due') || L.addDays(today(), 6);
      if (!(goal > 0)) { root.querySelector('#t-amt').focus(); return; }
      S.targets.push({ id: L.uid('t'), kind: kind, goal: goal, from: today(), due: due, sectionId: kind === 'mock' ? null : val(root, 't-sec') || null });
      closeSheet(); rerender(); toast('Target added');
    },
    bump: function (el) {
      var t = el.dataset.id === 'week' ? weeklyTarget(today()) : S.targets.filter(function (x) { return x.id === el.dataset.id; })[0];
      if (!t) return;
      if (t.kind === 'mock') { mockSheet(); return; }
      if (t.kind === 'pyq') { pyqSheet(null, t.sectionId); return; }
      sheet('Log hours', '<label class="field-label" for="h-n">Hours</label><input id="h-n" class="field" type="number" inputmode="decimal" step="0.25" min="0.25" value="1" autofocus>' +
        '<label class="field-label" for="h-sec">Section</label><select id="h-sec" class="field">' + sectionOptions(t.sectionId || '', '–') + '</select><button class="btn primary big" data-act="saveHours">Save</button>');
    },
    saveHours: function () {
      var root = document.getElementById('sheet'), h = +val(root, 'h-n');
      if (!(h > 0)) return;
      snap(); L.addLog(S, { date: today(), kind: 'hours', value: h, sectionId: val(root, 'h-sec') || null, source: 'manual' });
      closeSheet(); rerender(); toast(fmtH(h) + ' h logged', true);
    },
    targetMenu: function (el) {
      if (el.dataset.id === 'week') { sheet('This week', '<p style="margin:0" class="mut">Weekly hours come from your daily goal (' + S.settings.dailyGoal + ' h × 7). Change it in Settings.</p><a class="btn ghost" href="#/settings">Open settings</a>'); return; }
      sheet('Target', '<button class="btn ghost" style="color:#B93A3A" data-act="deleteTarget" data-id="' + el.dataset.id + '">Delete target</button>');
    },
    deleteTarget: function (el) { snap(); S.targets = S.targets.filter(function (t) { return t.id !== el.dataset.id; }); closeSheet(); rerender(); toast('Target deleted', true); },

    misFilter: function (el) { ui.mis.filter = ui.mis.filter === el.dataset.f ? '' : el.dataset.f; render(); },
    misOpen: function (el) { ui.mis.open = ui.mis.open === el.dataset.id ? null : el.dataset.id; render(); },
    misReviewed: function (el) {
      var m = S.mistakes.filter(function (x) { return x.id === el.dataset.id; })[0];
      m.reviewed = !m.reviewed; m.reviewedOn = m.reviewed ? today() : null; rerender();
    },
    misDelete: function (el) {
      snap(); var id = el.dataset.id;
      S.mistakes = S.mistakes.filter(function (x) { return x.id !== id; });
      rerender(); toast('Mistake deleted', true);
    },
    addMistake: function (el) { pendingPhoto = null; mistakeSheet(el.dataset.id); },
    saveMistake: function () {
      var root = document.getElementById('sheet');
      var m = { id: L.uid('m'), ts: Date.now(), date: today(), topicId: val(root, 'm-topic') || null, reason: picked(root, 'why') || 'Concept', note: val(root, 'm-note').trim(), source: val(root, 'm-src'), qtype: picked(root, 'qtype'), reviewed: false, photo: !!pendingPhoto };
      var photo = pendingPhoto; pendingPhoto = null;
      S.mistakes.push(m); closeSheet(); rerender(); toast('Mistake logged');
      if (photo) IDB.put(m.id, photo).catch(function () { m.photo = false; save(); toast('Photo could not be saved'); });
    },

    progSort: function (el) { ui.prog.sort = el.dataset.f; render(); },
    readyInfo: function () { sheet('Readiness', '<p style="margin:0;line-height:1.5;color:var(--ink2)">A topic counts fully once it’s done, revised at least once and rated 5. Done but not revised counts 80%, learning counts 35%, and each is scaled by your confidence rating.</p>'); },
    addMock: mockSheet,
    saveMock: function () {
      var root = document.getElementById('sheet'), score = +val(root, 'k-score');
      if (!(score >= -33 && score <= 100) || val(root, 'k-score') === '') { root.querySelector('#k-score').focus(); return; }
      var num = function (id) { var v = val(root, id); return v === '' ? null : +v; };
      S.mocks.push({ id: L.uid('k'), date: val(root, 'k-date') || today(), score: score, mcq: num('k-mcq'), msq: num('k-msq'), nat: num('k-nat'), negative: num('k-neg') || 0, weak: val(root, 'k-weak') || null, name: val(root, 'k-name').trim() });
      closeSheet(); rerender(); toast('Mock saved');
    },

    focusToggle: function () {
      var f = S.focus;
      if (f.runStart) { f.elapsed += (Date.now() - f.runStart) / 1000; f.runStart = null; }
      else { f.runStart = Date.now(); if (!f.sessionStart) f.sessionStart = Date.now(); if ('Notification' in window && Notification.permission === 'default' && S.settings.reminderOn) Notification.requestPermission(); }
      save(); tickFocus();
    },
    watchStart: function () {
      S.watch = { runStart: Date.now(), elapsed: 0, sessionStart: Date.now(), quoted: 0 };
      save(); render();
      if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(timerNote).catch(function () {});
      else timerNote();
    },
    watchToggle: function () {
      var w = S.watch; if (!w) return;
      if (w.runStart) { w.elapsed += (Date.now() - w.runStart) / 1000; w.runStart = null; }
      else w.runStart = Date.now();
      save(); render(); timerNote();
    },
    watchStop: function () {
      var w = S.watch; if (!w) return;
      if (w.runStart) { w.elapsed += (Date.now() - w.runStart) / 1000; w.runStart = null; save(); render(); timerNote(); }
      if (w.elapsed < 60) { S.watch = null; save(); render(); timerNote(); toast('Under a minute, so nothing was logged'); return; }
      stopSheet();
    },
    watchLog: function (el) { finishWatch(el.dataset.id); },
    watchNewTopic: function () { var q = document.getElementById('stop-q'); newTopicSheet(q ? q.value.trim() : ''); },
    watchSaveTopic: function () {
      var root = document.getElementById('sheet'), name = val(root, 'n-name').trim(), sub = SYL.subjectById[val(root, 'n-sub')];
      if (!name) { root.querySelector('#n-name').focus(); return; }
      if (!sub) { root.querySelector('#n-sub').focus(); toast('Choose the chapter'); return; }
      var id = 'c-' + L.uid('');
      S.custom.push({ id: id, name: name, sectionId: sub.sectionId, subjectId: sub.id, custom: true, keys: '' });
      S.topics[id] = { status: 0, conf: 0, rev: 0, learnedOn: null, due: null, pyq: 0, high: false, notes: '' };
      finishWatch(id);
    },
    watchDiscard: function () {
      snap(); S.watch = null; save(); closeSheet(); timerNote(); render();
      toast('Session discarded', true);
    },
    focusStop: function () {
      var el = focusElapsed(), mins = logFocus(el);
      S.focus = null; save(); go('today');
      toast(mins >= 1 ? mins + ' min logged' : 'Session discarded');
    },

    toggleSetting: function (el) {
      var k = el.dataset.k; S.settings[k] = !S.settings[k];
      if (k === 'finalWeeksOn') delete S.plans[today()];
      if (k === 'reminderOn' && S.settings.reminderOn) enableReminder();
      if (k === 'speakQuotes' && S.settings.speakQuotes && window.QUOTES) speakQuote(QUOTES.pick(-1).text.replace(/\n/g, ', '));
      if (k === 'speakQuotes' && !S.settings.speakQuotes && 'speechSynthesis' in window) speechSynthesis.cancel();
      el.setAttribute('aria-checked', S.settings[k]); save();
    },
    step: function (el) {
      var k = el.dataset.k, v = (+S.settings[k]) + (+el.dataset.d) * (k === 'pyqPerDay' || k === 'newCards' ? 5 : k === 'focusMinutes' ? 5 : 1);
      S.settings[k] = Math.max(+el.dataset.min, Math.min(+el.dataset.max, v));
      delete S.plans[today()]; rerender();
    },
    calendar: function () { download('padhai-reminder.ics', L.ics(S.settings.reminderTime, 'Padhai: today’s study plan'), 'text/calendar'); toast('Open the file to add it to your calendar'); },
    backup: function () {
      IDB.all().catch(function () { return {}; }).then(function (photos) {
        download('padhai-backup-' + today() + '.json', JSON.stringify({ app: 'padhai', v: 1, exportedAt: new Date().toISOString(), state: S, photos: photos }), 'application/json');
        toast('Backup saved to Downloads');
      });
    },
    exportCsv: function () { download('padhai-log-' + today() + '.csv', L.csv(S, SYL), 'text/csv'); },
    wipe: function () { confirmSheet('Delete all data?', 'This removes every topic tick, log, mistake and mock from this phone. Back up first if you might want them.', 'Delete everything', 'wipeYes', true); },
    wipeYes: function () { localStorage.removeItem(KEY); IDB.clear().catch(function () {}); load(); ui.cov = null; closeSheet(); go('setup/welcome'); toast('All data deleted'); },
    restoreYes: function () {
      var b = ui.pendingRestore; ui.pendingRestore = null; if (!b) return;
      S = L.migrate(b.state, SYL, today()); save();
      var ps = b.photos || {};
      IDB.clear().then(function () { return Promise.all(Object.keys(ps).map(function (k) { return IDB.put(k, ps[k]); })); }).catch(function () {});
      closeSheet(); go('today'); toast('Backup restored');
    },

    checkDel: function (el) { snap(); S.checklist = S.checklist.filter(function (c) { return c.id !== el.dataset.id; }); rerender(); toast('Item deleted', true); },
    checkAdd: function () { sheet('Add item', '<input id="c-text" class="field" placeholder="e.g. Charge calculator-free watch" autofocus><input id="c-when" class="field" placeholder="When, e.g. Day before (optional)"><button class="btn primary big" data-act="checkSave">Add</button>'); },
    checkSave: function () { var r = document.getElementById('sheet'), t = val(r, 'c-text').trim(); if (!t) return; S.checklist.push({ id: L.uid('c'), text: t, when: val(r, 'c-when').trim(), done: false }); closeSheet(); rerender(); }
  };

  var ON = {
    pickSearch: function (el) { document.getElementById('pick-list').innerHTML = pickList(el.value); },
    stopSearch: function (el) { document.getElementById('stop-list').innerHTML = stopList(el.value); },
    covSearch: function (el) { covState().q = el.value; document.getElementById('cov-list').innerHTML = covList(); },
    covToggle: function (el) {
      var c = covState(); if (el.checked) c.sel[el.dataset.id] = 1; else delete c.sel[el.dataset.id];
      document.getElementById('cov-count').textContent = Object.keys(c.sel).length + ' ticked';
      el.nextElementSibling.className = el.checked ? 'bold' : '';
      if (!c.q) { var list = document.getElementById('cov-list'), y = window.scrollY; list.innerHTML = covList(); window.scrollTo(0, y); }
    },
    reviewTopic: function (el) { var e = ui.review[+el.dataset.i]; e.topicId = el.value || null; e.sectionId = e.topicId ? L.sectionOf(S, SYL, e.topicId) : e.sectionId; el.style.borderColor = ''; },
    notes: function (el) { S.topics[el.dataset.id].notes = el.value; clearTimeout(ui.notesT); ui.notesT = setTimeout(save, 400); },
    setDate: function (el) { if (!el.value) return; S.settings[el.dataset.k] = el.value; delete S.plans[today()]; save(); },
    setTime: function (el) { if (el.value) { S.settings.reminderTime = el.value; save(); } },
    checkItem: function (el) { var c = S.checklist.filter(function (x) { return x.id === el.dataset.id; })[0]; c.done = el.checked; rerender(); },
    photoPicked: function (el) {
      var f = el.files && el.files[0]; if (!f) return;
      document.getElementById('m-photo-t').textContent = 'Processing…';
      compress(f).then(function (data) { pendingPhoto = data; document.getElementById('m-photo-t').textContent = 'Photo added'; })
        .catch(function () { document.getElementById('m-photo-t').textContent = 'Could not read photo'; });
    },
    restore: function (el) {
      var f = el.files && el.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var b = JSON.parse(r.result);
          if (b.app !== 'padhai' || !b.state) throw new Error('not padhai');
          ui.pendingRestore = b;
          confirmSheet('Restore backup?', 'This replaces everything on this phone with the backup from ' + esc((b.exportedAt || '').slice(0, 10)) + '.', 'Restore', 'restoreYes', false);
        } catch (e) { toast('That file isn’t a Padhai backup'); }
      };
      r.readAsText(f); el.value = '';
    }
  };

  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var fn = ACT[el.dataset.act];
    if (!fn) return;
    if (el.tagName === 'A' && el.dataset.act !== 'startCovered') return;
    e.preventDefault();
    fn(el, e);
  });
  document.addEventListener('input', function (e) {
    var el = e.target;
    if (el.id === 'log') { ui.logText = el.value; return; }
    if (el.dataset && el.dataset.on && (el.dataset.on === 'covSearch' || el.dataset.on === 'notes' || el.dataset.on === 'pickSearch' || el.dataset.on === 'stopSearch')) ON[el.dataset.on](el);
  });
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.dataset && el.dataset.on && ON[el.dataset.on] && el.dataset.on !== 'covSearch' && el.dataset.on !== 'notes' && el.dataset.on !== 'pickSearch' && el.dataset.on !== 'stopSearch') ON[el.dataset.on](el);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSheet();
    var r = route();
    if (r.name === 'cards' && r.arg === 'review' && ui.rv && !document.getElementById('sheet')) {
      if (!ui.rv.show && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); ACT.cardShow(); return; }
      if (ui.rv.show && /^[123]$/.test(e.key)) { var gb = document.querySelector('[data-act=grade][data-g="' + (e.key - 1) + '"]'); if (gb) ACT.grade(gb); return; }
    }
    if (e.key === 'Enter' && !e.shiftKey && e.target.id === 'log') { e.preventDefault(); ACT.parse(); }
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S) { if (route().name === 'today' && !S.plans[today()]) render(); tickFocus(); } });

  function download(name, text, type) {
    var url = URL.createObjectURL(new Blob([text], { type: type }));
    var a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
  }

  // ---------- reminders ----------
  function notify(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted' || !document.hidden) return;
    if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (r) { r.showNotification(title, { body: body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png' }); }).catch(function () {});
  }
  function enableReminder() {
    if (!('Notification' in window)) { toast('Use the calendar alert on this phone'); return; }
    Notification.requestPermission().then(function (p) {
      if (p !== 'granted') { toast('Notifications blocked. Use the calendar alert.'); return; }
      registerSync();
      toast('Reminder on at ' + S.settings.reminderTime);
    });
  }
  function registerSync() {
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.ready.then(function (reg) {
      if (reg.periodicSync) {
        return navigator.permissions.query({ name: 'periodic-background-sync' }).then(function (st) {
          if (st.state === 'granted') return reg.periodicSync.register('padhai-daily', { minInterval: 6 * 60 * 60 * 1000 });
        }).catch(function () {});
      }
    }).catch(function () {});
  }
  function syncReminder() {
    if (!('caches' in window) || !S) return;
    var d = today(), plan = S.plans[d] || [];
    var due = L.revisionsDue(S, SYL, d).length;
    var body = due ? plural(due, 'revision') + ' due' : 'Your plan for today is ready';
    if (plan.length) body += ' · ' + plan.length + ' items';
    var cfg = { on: !!S.settings.reminderOn, time: S.settings.reminderTime, body: body, days: L.diffDays(d, S.settings.examDate) };
    caches.open('padhai-meta').then(function (c) { return c.put('reminder.json', new Response(JSON.stringify(cfg), { headers: { 'Content-Type': 'application/json' } })); }).catch(function () {});
  }

  // ---------- start ----------
  load();
  // Opening the app lands on the study timer.
  if (!location.hash || location.hash === '#/' || location.hash === '#/today') history.replaceState(null, '', '#/study');
  window.addEventListener('hashchange', render);
  render();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    navigator.serviceWorker.register('sw.js').then(function () { if (S.settings.reminderOn) registerSync(); }).catch(function () {});
  }
  window.__padhai = { get state() { return S; }, render: render };
})();
