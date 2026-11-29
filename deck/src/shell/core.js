/* Deck shell: core. Pure logic for IDs, routing, labels and saved progress.
   Runs in the browser (window.DeckCore) and in Node tests (module.exports). */
(function (root) {
  "use strict";

  var DEFAULT_CONTENT = 12;
  var CHECKS = 7;
  var STATE_VERSION = 1;
  var ID = /^w(\d\d)-(title|summary|c(\d\d)|q(\d\d))$/;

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
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.DeckCore = api;
})(typeof window !== "undefined" ? window : globalThis);
