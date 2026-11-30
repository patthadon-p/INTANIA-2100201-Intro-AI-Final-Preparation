/* Deck shell: core. Pure logic for IDs, routing, labels and saved progress.
   Runs in the browser (window.DeckCore) and in Node tests (module.exports). */
(function (root) {
  "use strict";

  var DEFAULT_CONTENT = 12;
  var CHECKS = 7;
  var STATE_VERSION = 1;
  var ID = /^w(\d\d)-(title|summary|c(\d\d)|q(\d\d))$/;
  var MOCK_ID = /^m(\d)-(title|results|q(\d\d))$/;
  var MOCK_QUESTIONS = 50;
  var MOCK_VERSION = 1;
  var MOCK_HISTORY = 10;
  var MAX_TICK_GAP = 120000; // a longer gap (a sleeping laptop) is not counted

  function pad(n) {
    return (n < 10 ? "0" : "") + n;
  }

  function weekIds(week, contentIds) {
    var p = "w" + pad(week) + "-";
    if (!contentIds) {
      contentIds = [];
      for (var c = 1; c <= DEFAULT_CONTENT; c++) contentIds.push(p + "c" + pad(c));
    }
    var ids = [p + "title"].concat(contentIds, p + "summary");
    for (var q = 1; q <= CHECKS; q++) ids.push(p + "q" + pad(q));
    return ids;
  }

  function parseHash(hash, known) {
    var raw = String(hash || "").replace(/^#/, "");
    var id;
    try {
      id = decodeURIComponent(raw);
    } catch (e) {
      return { id: "outline", unknown: true };
    }
    if (id === "" || id === "outline") return { id: "outline", unknown: false };
    if (known.has(id)) return { id: id, unknown: false };
    return { id: "outline", unknown: true };
  }

  function neighbors(id, order) {
    var i = order.indexOf(id);
    if (i < 0) return { prev: null, next: null };
    return { prev: i > 0 ? order[i - 1] : null, next: i < order.length - 1 ? order[i + 1] : null };
  }

  function describe(id, contentIds) {
    var mm = MOCK_ID.exec(id);
    if (mm) {
      var mock = "m" + mm[1];
      var name = "Mock exam " + mm[1] + " · ";
      if (mm[3]) {
        var n = Number(mm[3]);
        return { week: null, mock: mock, kind: "mock-question", index: n, total: MOCK_QUESTIONS, label: name + "Question " + n + " of " + MOCK_QUESTIONS };
      }
      var start = mm[2] === "title";
      return { week: null, mock: mock, kind: start ? "mock-title" : "mock-results", index: null, total: MOCK_QUESTIONS, label: name + (start ? "Start" : "Results") };
    }
    var m = ID.exec(id);
    if (!m) return { week: null, kind: "outline", index: null, total: null, label: "Course outline" };
    var week = Number(m[1]);
    var head = "Week " + week + " · ";
    if (m[2] === "title") return { week: week, kind: "title", index: null, total: null, label: head + "Title" };
    if (m[2] === "summary") {
      return { week: week, kind: "summary", index: null, total: null, label: head + "Conclusion" };
    }
    if (m[3]) {
      var c = contentIds ? contentIds.indexOf(id) + 1 : Number(m[3]);
      var total = contentIds ? contentIds.length : DEFAULT_CONTENT;
      return { week: week, kind: "content", index: c, total: total, label: head + "Content " + c + " of " + total };
    }
    var q = Number(m[4]);
    return { week: week, kind: "check", index: q, total: CHECKS, label: head + "Check " + q + " of " + CHECKS };
  }

  function emptyState() {
    return { v: STATE_VERSION, last: null, checks: {} };
  }

  function copy(state) {
    var checks = {};
    Object.keys(state.checks).forEach(function (k) {
      checks[k] = Object.assign({}, state.checks[k]);
    });
    return { v: state.v, last: state.last, checks: checks };
  }

  function entry(state, qid) {
    return state.checks[qid] || { first: null, correct: null, latest: null, marked: false };
  }

  function recordAnswer(state, qid, choice, correct) {
    var next = copy(state);
    var e = Object.assign({}, entry(state, qid));
    if (e.first === null) {
      e.first = choice;
      e.correct = correct;
    }
    e.latest = choice;
    next.checks[qid] = e;
    return next;
  }

  function toggleMark(state, qid) {
    var next = copy(state);
    var e = Object.assign({}, entry(state, qid));
    e.marked = !e.marked;
    next.checks[qid] = e;
    return next;
  }

  function setLast(state, id) {
    var next = copy(state);
    next.last = id;
    return next;
  }

  function restore(raw) {
    var data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return emptyState();
    }
    if (!data || typeof data !== "object" || data.v !== STATE_VERSION || typeof data.checks !== "object") {
      return emptyState();
    }
    return copy({ v: STATE_VERSION, last: typeof data.last === "string" ? data.last : null, checks: data.checks || {} });
  }

  /* "unanswered", "correct" or "missed": the first checked answer decides. */
  function questionStatus(state, qid) {
    var e = entry(state, qid);
    if (e.first === null) return "unanswered";
    return e.correct ? "correct" : "missed";
  }

  function weekSummary(state, qids) {
    var out = {
      correct: 0, answered: 0, unanswered: 0, marked: 0,
      correctIds: [], incorrectIds: [], unansweredIds: [], markedIds: [],
    };
    qids.forEach(function (qid) {
      var e = entry(state, qid);
      var status = questionStatus(state, qid);
      if (status === "unanswered") {
        out.unanswered++;
        out.unansweredIds.push(qid);
      } else {
        out.answered++;
        if (status === "correct") {
          out.correct++;
          out.correctIds.push(qid);
        } else out.incorrectIds.push(qid);
      }
      if (e.marked) {
        out.marked++;
        out.markedIds.push(qid);
      }
    });
    return out;
  }

  /* Where practice continues: the first question with no checked answer. */
  function firstUnanswered(state, qids) {
    for (var i = 0; i < qids.length; i++) {
      if (questionStatus(state, qids[i]) === "unanswered") return qids[i];
    }
    return null;
  }

  /* ---------- Mock exams: attempt state, clock and scoring ---------- */
  /* Stored apart from weekly progress. Each set ("m1") has the current or last
     submitted attempt and the summaries of submitted attempts. Every function
     returns a new state. */

  function mockIds(mid, n) {
    var ids = [mid + "-title"];
    for (var q = 1; q <= (n || MOCK_QUESTIONS); q++) ids.push(mid + "-q" + pad(q));
    ids.push(mid + "-results");
    return ids;
  }

  function mockEmpty() {
    return { v: MOCK_VERSION, sets: {} };
  }

  function mclone(state) {
    return JSON.parse(JSON.stringify(state));
  }

  function isNum(x) { return typeof x === "number" && isFinite(x); }
  function numOrNull(x) { return x === null || isNum(x); }

  function validAttempt(a) {
    return !!a && typeof a === "object" &&
      (a.mode === "timed" || a.mode === "untimed") &&
      isNum(a.startedAt) && isNum(a.elapsedMs) && numOrNull(a.limitMs) && numOrNull(a.tickAt) && numOrNull(a.submittedAt) &&
      !!a.answers && typeof a.answers === "object" && !Array.isArray(a.answers) &&
      Object.keys(a.answers).every(function (k) { return /^[A-D]$/.test(a.answers[k]); }) &&
      Array.isArray(a.flags) && a.flags.every(function (f) { return typeof f === "string"; });
  }

  function validSummary(h) {
    return !!h && typeof h === "object" && isNum(h.score) && isNum(h.total) && isNum(h.usedMs) && isNum(h.startedAt);
  }

  function mockRestore(raw) {
    var data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return mockEmpty();
    }
    if (!data || typeof data !== "object" || data.v !== MOCK_VERSION || !data.sets || typeof data.sets !== "object") {
      return mockEmpty();
    }
    var out = mockEmpty();
    Object.keys(data.sets).forEach(function (mid) {
      if (!/^m\d$/.test(mid)) return;
      var set = data.sets[mid] || {};
      out.sets[mid] = {
        attempt: validAttempt(set.attempt) ? mclone(set.attempt) : null,
        history: Array.isArray(set.history) ? mclone(set.history.filter(validSummary)).slice(-MOCK_HISTORY) : [],
      };
    });
    return out;
  }

  function mockAttempt(state, mid) {
    var set = state.sets[mid];
    return set && set.attempt ? set.attempt : null;
  }

  /* "none", "active" or "submitted". */
  function mockStatus(state, mid) {
    var a = mockAttempt(state, mid);
    if (!a) return "none";
    return a.submittedAt === null ? "active" : "submitted";
  }

  /* Change the active attempt with fn(attempt); a no-op unless an attempt is in progress. */
  function withActive(state, mid, fn) {
    if (mockStatus(state, mid) !== "active") return state;
    var next = mclone(state);
    fn(next.sets[mid].attempt);
    return next;
  }

  function mockStart(state, mid, mode, limitMs, now) {
    var next = mclone(state);
    var set = next.sets[mid] || { attempt: null, history: [] };
    set.attempt = {
      mode: mode, limitMs: mode === "timed" ? limitMs : null, startedAt: now,
      elapsedMs: 0, tickAt: now, answers: {}, flags: [], submittedAt: null,
    };
    next.sets[mid] = set;
    return next;
  }

  /* Choose a letter, or pass null to clear the answer. */
  function mockAnswer(state, mid, qid, letter) {
    return withActive(state, mid, function (a) {
      if (letter) a.answers[qid] = letter;
      else delete a.answers[qid];
    });
  }

  function mockFlag(state, mid, qid) {
    return withActive(state, mid, function (a) {
      var i = a.flags.indexOf(qid);
      if (i >= 0) a.flags.splice(i, 1);
      else a.flags.push(qid);
    });
  }

  /* Count the time since the last tick by any open page; a stopped clock restarts here. */
  function tick(a, now) {
    if (a.tickAt !== null) {
      var gap = now - a.tickAt;
      if (gap > 0 && gap <= MAX_TICK_GAP) a.elapsedMs += gap;
    }
    a.tickAt = a.tickAt === null ? now : Math.max(now, a.tickAt);
  }

  function mockTick(state, mid, now) {
    return withActive(state, mid, function (a) { tick(a, now); });
  }

  /* The page is closing: count up to now, then stop the clock. */
  function mockStop(state, mid, now) {
    return withActive(state, mid, function (a) {
      tick(a, now);
      a.tickAt = null;
    });
  }

  function mockScore(attempt, questions, parts) {
    var out = { score: 0, total: questions.length, answered: 0, byWeek: [], byPart: [], wrongIds: [], unansweredIds: [], correctIds: [], flaggedIds: [] };
    var weeks = {};
    questions.forEach(function (q) {
      var chosen = attempt.answers[q.id];
      var w = weeks[q.week] || (weeks[q.week] = { week: q.week, correct: 0, total: 0 });
      w.total++;
      if (!chosen) out.unansweredIds.push(q.id);
      else {
        out.answered++;
        if (chosen === q.answer) {
          out.score++;
          w.correct++;
          out.correctIds.push(q.id);
        } else out.wrongIds.push(q.id);
      }
      if (attempt.flags.indexOf(q.id) >= 0) out.flaggedIds.push(q.id);
    });
    out.byWeek = Object.keys(weeks).map(Number).sort(function (a, b) { return a - b; }).map(function (k) { return weeks[k]; });
    out.byPart = (parts || []).map(function (p) {
      var r = { label: p.label, correct: 0, total: 0 };
      out.byWeek.forEach(function (w) {
        if (p.weeks.indexOf(w.week) < 0) return;
        r.correct += w.correct;
        r.total += w.total;
      });
      return r;
    });
    return out;
  }

  function mockSubmit(state, mid, questions, parts, now) {
    var next = withActive(state, mid, function (a) {
      tick(a, now);
      a.tickAt = null;
      a.submittedAt = now;
    });
    if (next === state) return state;
    var a = next.sets[mid].attempt;
    var r = mockScore(a, questions, parts);
    next.sets[mid].history.push({
      mode: a.mode, limitMs: a.limitMs, startedAt: a.startedAt, submittedAt: now, usedMs: a.elapsedMs, score: r.score, total: r.total,
    });
    next.sets[mid].history = next.sets[mid].history.slice(-MOCK_HISTORY);
    return next;
  }

  /* Time used, and time left (negative once past the limit; null when untimed). */
  function mockClock(attempt) {
    var left = attempt.limitMs === null ? null : attempt.limitMs - attempt.elapsedMs;
    return { usedMs: attempt.elapsedMs, leftMs: left, over: left !== null && left < 0 };
  }

  /* "h:mm:ss" of the absolute time, in whole seconds. */
  function clockText(ms) {
    var t = Math.floor(Math.abs(ms) / 1000);
    var h = Math.floor(t / 3600);
    var m = Math.floor((t % 3600) / 60);
    return h + ":" + pad(m) + ":" + pad(t % 60);
  }

  var api = {
    weekIds: weekIds,
    parseHash: parseHash,
    neighbors: neighbors,
    describe: describe,
    emptyState: emptyState,
    recordAnswer: recordAnswer,
    toggleMark: toggleMark,
    setLast: setLast,
    restore: restore,
    weekSummary: weekSummary,
    questionStatus: questionStatus,
    firstUnanswered: firstUnanswered,
    mockIds: mockIds,
    mockEmpty: mockEmpty,
    mockRestore: mockRestore,
    mockAttempt: mockAttempt,
    mockStatus: mockStatus,
    mockStart: mockStart,
    mockAnswer: mockAnswer,
    mockFlag: mockFlag,
    mockTick: mockTick,
    mockStop: mockStop,
    mockSubmit: mockSubmit,
    mockScore: mockScore,
    mockClock: mockClock,
    clockText: clockText,
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.DeckCore = api;
})(typeof window !== "undefined" ? window : globalThis);
