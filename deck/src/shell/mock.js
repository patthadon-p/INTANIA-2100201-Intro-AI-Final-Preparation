/* Deck shell: mock exams (docs/superpowers/specs/2026-11-30-mock-exams-design.md).
   A start page, 50 questions answered in exam mode (no feedback until submission),
   a clock that counts down while a page holding the attempt is open, results by
   part and by week, and a read-only review that links each question to its lesson.
   Attempts are saved under their own key, apart from weekly progress. */
(function () {
  "use strict";

  var Core = window.DeckCore;
  var Deck = window.Deck;
  var el = Deck.el;
  var KEY = "deck-2100201-mock-v1";
  var LETTERS = ["A", "B", "C", "D"];
  var TEN_MINUTES = 600000;
  var GROUPS = { wrong: "Wrong answers", unanswered: "Unanswered", flagged: "Flagged" };

  var mocks = {};
  (Deck.data.mocks || []).forEach(function (m) {
    mocks[m.id] = m;
    Deck.addRoutes(Core.mockIds(m.id, m.questions.length));
  });
  // Reset progress clears mock attempts from any file, even one without a mock.
  Deck.resetMocks = function () {
    save(Core.mockEmpty());
    langs = {};
    lastQuestion = {};
    group = null;
  };
  if (!Object.keys(mocks).length) return;

  // Session-only: each question's language, the last question visited in each
  // mock, the review session in progress ({ mid, kind, ids }) and announcements made.
  var langs = {};
  var lastQuestion = {};
  var group = null;
  var announced = {};
  var memory = Core.mockEmpty();
  var timer = null;

  var UI = {
    th: {
      count: function (i, n) { return "ข้อ " + i + " / " + n; },
      choices: "ตัวเลือก",
      flag: "⚑ ทำเครื่องหมายไว้กลับมาดู",
      flagged: "⚑ ทำเครื่องหมายแล้ว",
      clear: "ล้างคำตอบ",
      prev: "ข้อก่อนหน้า",
      next: "ข้อถัดไป",
      submitEnd: "ตรวจทานและส่งคำตอบ",
      toggle: "English",
      toggleLang: "en",
      toggleLabel: "Show this question in English",
      correct: "ถูกต้อง",
      wrong: function (a) { return "ยังไม่ถูก คำตอบที่ถูกคือ " + a; },
      blank: function (a) { return "ไม่ได้ตอบข้อนี้ คำตอบที่ถูกคือ " + a; },
      chosenHead: function (a) { return "คำอธิบายคำตอบที่เลือก · " + a; },
      why: function (a) { return "ทำไมจึงเป็น " + a; },
      lesson: "ทบทวนบทเรียน",
      related: "บทเรียนที่เกี่ยวข้อง",
      right: "คำตอบที่ถูก",
      chosen: "คำตอบที่เลือก",
      backResults: "กลับไปหน้าผล",
    },
    en: {
      count: function (i, n) { return "Question " + i + " / " + n; },
      choices: "Answer choices",
      flag: "⚑ Flag for review",
      flagged: "⚑ Flagged",
      clear: "Clear answer",
      prev: "Previous",
      next: "Next question",
      submitEnd: "Review and submit",
      toggle: "ภาษาไทย",
      toggleLang: "th",
      toggleLabel: "แสดงคำถามนี้เป็นภาษาไทย",
      correct: "Correct.",
      wrong: function (a) { return "Not quite. The correct answer is " + a + "."; },
      blank: function (a) { return "Not answered. The correct answer is " + a + "."; },
      chosenHead: function (a) { return "About your choice · " + a; },
      why: function (a) { return "Why " + a; },
      lesson: "Review this lesson",
      related: "Related lesson",
      right: "Correct answer",
      chosen: "Your answer",
      backResults: "Back to results",
    },
  };

  /* ---------- Saved attempts (read before every change, so two tabs agree) ---------- */

  function storage() {
    try { return window.localStorage; } catch (e) { return null; }
  }
  function load() {
    try {
      var s = storage();
      if (s) {
        var raw = s.getItem(KEY);
        memory = raw === null ? Core.mockEmpty() : Core.mockRestore(raw);
      }
    } catch (e) { /* keep the session copy */ }
    return memory;
  }
  function save(state) {
    memory = state;
    try { var s = storage(); if (s) s.setItem(KEY, JSON.stringify(state)); } catch (e) { /* session only */ }
  }
  function mutate(fn) {
    var next = fn(load());
    save(next);
    return next;
  }

  /* ---------- Small helpers ---------- */

  function mockOf(id) { return Core.describe(id).mock; }
  function questions(mid) { return mocks[mid].questions; }
  function question(qid) { return questions(mockOf(qid))[Core.describe(qid).index - 1]; }
  function attempt(mid) { return Core.mockAttempt(load(), mid); }
  function status(mid) { return Core.mockStatus(load(), mid); }
  function qid(mid, n) { return mid + "-q" + (n < 10 ? "0" : "") + n; }
  function limitMs(mid) { return mocks[mid].minutes * 60000; }
  function setName(mid) { return "Mock exam " + mocks[mid].set; }
  function score(mid) { return Core.mockScore(attempt(mid), questions(mid), mocks[mid].parts); }
  function inGroup(id) { return !!(group && group.ids.indexOf(id) >= 0); }
  function weekTitle(mid, week) {
    var b = mocks[mid].blueprint.filter(function (x) { return x.week === week; })[0];
    return b ? b.topic : (Deck.course(week) || {}).title || "";
  }

  /* Where Practice continues: the last question visited, the first blank one, or the results. */
  function target(mid) {
    var st = status(mid);
    if (st === "none") return mid + "-title";
    if (st === "submitted") return mid + "-results";
    if (lastQuestion[mid]) return lastQuestion[mid];
    var a = attempt(mid);
    var blank = questions(mid).filter(function (q) { return !a.answers[q.id]; })[0];
    return blank ? blank.id : qid(mid, 1);
  }

  function clockLine(mid) {
    var a = attempt(mid);
    var c = Core.mockClock(a);
    if (c.leftMs === null) return Core.clockText(c.usedMs) + " used";
    if (c.over) return "Over by " + Core.clockText(c.leftMs);
    return Core.clockText(c.leftMs) + " left";
  }

  function statusText(mid) {
    var st = status(mid);
    if (st === "none") return "Not started";
    if (st === "submitted") {
      var r = score(mid);
      return "Last result " + r.score + " / " + r.total;
    }
    var a = attempt(mid);
    return "In progress · " + Object.keys(a.answers).length + " / " + questions(mid).length + " answered · " + clockLine(mid);
  }

  function usedLine(mode, usedMs, limit) {
    if (mode !== "timed") return "Untimed · used " + Core.clockText(usedMs);
    if (usedMs > limit) return "Timed · used " + Core.clockText(usedMs) + " (" + Core.clockText(usedMs - limit) + " over the " + Core.clockText(limit) + " limit)";
    return "Timed · used " + Core.clockText(usedMs) + " of " + Core.clockText(limit);
  }

  function when(ms) {
    try {
      return new Date(ms).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return new Date(ms).toISOString();
    }
  }

  function closeDialogs() {
    document.querySelectorAll("dialog[open]").forEach(function (d) {
      d.dataset.navigating = "1";
      d.close();
    });
  }

  function placeholderNote(mid) {
    if (mocks[mid].status !== "placeholder") return null;
    return el("p", { class: "mock-placeholder", role: "note", "data-role": "placeholder-note" }, [
      el("strong", { lang: "th", text: "ข้อสอบตัวอย่าง ยังไม่ใช่ข้อจริง" }),
      el("span", { text: " · Placeholder questions: the real questions come later." }),
    ]);
  }

  function lessonHref(target) {
    return Deck.known(target) ? "#" + target : "deck.html#" + target;
  }

  /* A link to a lesson: the revisit flow inside this file, else deck.html in a new tab. */
  function lessonLink(fromQid, target, label, role) {
    var inFile = Deck.known(target);
    var a = el("a", {
      class: "button secondary lesson-link", "data-role": role, href: lessonHref(target), text: label,
      target: inFile ? null : "_blank", rel: inFile ? null : "noopener",
    });
    if (inFile) {
      a.addEventListener("click", function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        Deck.revisit(fromQid, target);
      });
    }
    return a;
  }

  function lessonNote(mid, target) {
    var l = mocks[mid].lessons[target];
    return el("p", { class: "coach-lesson", lang: "en", text: "Week " + l.week + " · Lesson " + l.index + " · " + l.headline });
  }

  /* ---------- Starting, clock and submission ---------- */

  function start(mid, mode) {
    closeDialogs();
    mutate(function (s) { return Core.mockStart(s, mid, mode, mode === "timed" ? limitMs(mid) : null, Date.now()); });
    delete lastQuestion[mid];
    delete announced[mid];
    group = null;
    ensureTimer();
    Deck.go(qid(mid, 1));
  }

  function say(text) {
    var live = document.getElementById("mock-live");
    if (!live) {
      live = el("p", { id: "mock-live", class: "sr-only", "aria-live": "polite" });
      document.body.appendChild(live);
    }
    live.textContent = text;
  }

  function announce(mid, a) {
    var c = Core.mockClock(a);
    if (c.leftMs === null) return;
    var done = announced[mid] || (announced[mid] = {});
    if (!done.zero && c.leftMs <= 0) {
      done.zero = done.ten = true;
      say(setName(mid) + ": time is up. The clock now counts extra time. Submit when you are ready.");
    } else if (!done.ten && c.leftMs <= TEN_MINUTES) {
      done.ten = true;
      say(setName(mid) + ": " + Math.ceil(c.leftMs / 60000) + " minutes left.");
    }
  }

  function showClocks(state) {
    document.querySelectorAll("[data-role='mock-clock']").forEach(function (node) {
      var mid = node.getAttribute("data-mock");
      var a = Core.mockAttempt(state, mid);
      if (!a) return;
      var c = Core.mockClock(a);
      node.textContent = clockLine(mid);
      node.classList.toggle("is-over", c.over);
    });
  }

  function onTick() {
    var now = Date.now();
    var state = load();
    var active = Object.keys(mocks).filter(function (mid) { return Core.mockStatus(state, mid) === "active"; });
    if (!active.length) {
      clearInterval(timer);
      timer = null;
      return;
    }
    active.forEach(function (mid) { state = Core.mockTick(state, mid, now); });
    save(state);
    active.forEach(function (mid) { announce(mid, Core.mockAttempt(state, mid)); });
    showClocks(state);
  }

  function ensureTimer() {
    if (!timer) timer = setInterval(onTick, 1000);
    onTick();
  }

  /* Closing (or leaving) the page stops the clock; it restarts when a page opens the attempt again. */
  function stopClocks() {
    var now = Date.now();
    var state = load();
    Object.keys(mocks).forEach(function (mid) { state = Core.mockStop(state, mid, now); });
    save(state);
  }

  function submit(mid) {
    closeDialogs();
    mutate(function (s) { return Core.mockSubmit(s, mid, questions(mid), mocks[mid].parts, Date.now()); });
    group = null;
    Deck.go(mid + "-results");
  }

  function submitDialog(mid) {
    var a = attempt(mid);
    var qs = questions(mid);
    var blank = qs.filter(function (q) { return !a.answers[q.id]; });
    var flagged = qs.filter(function (q) { return a.flags.indexOf(q.id) >= 0; });
    var dlg = el("dialog", { class: "mock-dialog study", "aria-labelledby": mid + "-submit-h" });
    function jumpList(label, list) {
      if (!list.length) return null;
      var shown = list.slice(0, 12);
      return el("p", {}, [label + ": "].concat(shown.map(function (q, i) {
        var n = Core.describe(q.id).index;
        var link = el("a", { href: "#" + q.id, text: "Q" + n });
        link.addEventListener("click", function () { dlg.close(); });
        return el("span", {}, [i ? ", " : "", link]);
      }), list.length > shown.length ? [" and " + (list.length - shown.length) + " more"] : []));
    }
    var yes = el("button", { type: "button", class: "button primary", "data-role": "confirm-submit", text: "Submit" });
    var no = el("button", { type: "button", class: "button secondary", "data-role": "keep-working", text: "Keep working" });
    yes.addEventListener("click", function () { submit(mid); });
    no.addEventListener("click", function () { dlg.close(); });
    [
      el("h2", { id: mid + "-submit-h", text: "Submit " + setName(mid) + "?" }),
      el("p", { "data-role": "submit-summary", text: "You have answered " + (qs.length - blank.length) + " of " + qs.length + " questions." }),
      jumpList(blank.length + " unanswered", blank),
      jumpList(flagged.length + " flagged", flagged),
      el("p", { class: "muted", text: "After you submit, answers are locked and the results show what to review. Blank answers score 0." }),
      el("p", { class: "actions" }, [yes, no]),
    ].forEach(function (n) { if (n) dlg.appendChild(n); });
    dlg.addEventListener("close", function () { dlg.remove(); });
    document.body.appendChild(dlg);
    dlg.showModal();
    yes.focus();
  }

  /* ---------- The mock panel: blueprint, status and actions ---------- */

  function startButtons(mid) {
    var timed = el("button", { type: "button", class: "button primary", "data-role": "start-timed", text: "Start timed attempt · " + Core.clockText(limitMs(mid)) });
    var untimed = el("button", { type: "button", class: "button secondary", "data-role": "start-untimed", text: "Practise without a timer" });
    timed.addEventListener("click", function () { start(mid, "timed"); });
    untimed.addEventListener("click", function () { start(mid, "untimed"); });
    return [timed, untimed];
  }

  /* A button that reveals the start choices with a warning, or Cancel. */
  function restartRow(mid, label, role, warning) {
    var open = el("button", { type: "button", class: "button text", "data-role": role, text: label });
    var cancel = el("button", { type: "button", class: "button text", text: "Cancel" });
    var row = el("div", { class: "mock-restart", hidden: "" }, [el("p", { class: "muted", text: warning }), el("p", { class: "actions" }, startButtons(mid).concat(cancel))]);
    open.addEventListener("click", function () {
      open.hidden = true;
      row.hidden = false;
      row.querySelector("button").focus();
    });
    cancel.addEventListener("click", function () {
      row.hidden = true;
      open.hidden = false;
      open.focus();
    });
    return [open, row];
  }

  function panel(mid) {
    var m = mocks[mid];
    var st = status(mid);
    var blueprint = el("dl", { class: "mock-blueprint" });
    m.blueprint.forEach(function (b) {
      blueprint.appendChild(el("div", {}, [el("dt", { text: "Week " + b.week + " · " + b.topic }), el("dd", { text: String(b.questions) })]));
    });
    var actions = el("div", { class: "actions mock-actions" });
    var extra = null;
    if (st === "none") {
      startButtons(mid).forEach(function (b) { actions.appendChild(b); });
    } else if (st === "active") {
      var a = attempt(mid);
      actions.appendChild(el("a", {
        class: "button primary", "data-role": "continue-mock", href: "#" + target(mid),
        text: "Continue · " + Object.keys(a.answers).length + " / " + m.questions.length + " answered",
      }));
      var r = restartRow(mid, "Start over", "restart-mock", "Starting over clears the answers of the attempt in progress.");
      actions.appendChild(r[0]);
      extra = r[1];
    } else {
      actions.appendChild(el("a", { class: "button primary", "data-role": "mock-results", href: "#" + mid + "-results", text: "See results" }));
      var n = restartRow(mid, "Start a new attempt", "new-attempt", "Your last score stays in the history below; its question review is replaced by the new attempt.");
      actions.appendChild(n[0]);
      extra = n[1];
    }
    return el("div", { class: "mock-panel", "data-mock": mid }, [
      el("header", {}, [
        el("p", { class: "kicker", text: "Mock exam · ข้อสอบเสมือนจริง" }),
        el("h2", { text: setName(mid) }),
        el("p", { class: "muted", text: m.questions.length + " questions · " + Core.clockText(limitMs(mid)) + " · Thai first, English on request" }),
      ]),
      placeholderNote(mid),
      blueprint,
      el("p", { class: "mock-parts muted", text: m.parts.map(function (p) { return p.label + " " + p.total; }).join(" · ") }),
      el("p", { class: "mock-status", "data-role": "mock-status", text: statusText(mid) }),
      actions,
      extra,
    ]);
  }

  function history(mid) {
    var set = load().sets[mid];
    var list = set ? set.history.slice().reverse() : [];
    if (!list.length) return null;
    return el("section", { class: "mock-history", "aria-labelledby": mid + "-history-h" }, [
      el("h2", { id: mid + "-history-h", text: "Past attempts" }),
      el("ol", {}, list.map(function (h) {
        return el("li", {}, [
          el("span", { text: when(h.startedAt) }),
          el("strong", { text: h.score + " / " + h.total }),
          el("span", { class: "muted", text: usedLine(h.mode, h.usedMs, h.limitMs) }),
        ]);
      })),
    ]);
  }

  function intro(mid, kicker, title, subtitle, titleId) {
    return el("header", { class: "study-intro" }, [
      el("p", { class: "kicker", text: kicker }),
      el("h1", { class: "study-title", id: titleId, tabindex: "-1", "data-focus": "", text: title }),
      subtitle ? el("p", { class: "subtitle", text: subtitle }) : null,
    ]);
  }

  /* ---------- Start page ---------- */

  function renderTitle(section, mid) {
    section.innerHTML = "";
    var page = el("div", { class: "study study-wrap study-screen mock-page mock-start" });
    page.appendChild(intro(mid, "Mock exam · ข้อสอบเสมือนจริง", setName(mid), mocks[mid].title.split(" · ").slice(1).join(" · "), mid + "-title-h"));
    page.appendChild(el("div", { class: "mock-start-layout" }, [
      panel(mid),
      el("section", { class: "mock-rules", "aria-labelledby": mid + "-rules-h" }, [
        el("h2", { id: mid + "-rules-h", text: "How it works" }),
        el("ul", {}, [
          "Answer in any order, and change answers until you submit.",
          "⚑ Flag questions to come back to.",
          "No feedback until you submit. Your answer at submission counts, and blank answers score 0.",
          "A timed attempt counts down from " + Core.clockText(limitMs(mid)) + ". The clock stops while this page is closed and keeps counting past zero; you decide when to submit.",
          "After you submit, the results show your score by part and by week, and each question links to its lesson.",
        ].map(function (t) { return el("li", { text: t }); })),
      ]),
    ]));
    var h = history(mid);
    if (h) page.appendChild(h);
    section.appendChild(page);
  }

  /* ---------- Question map ---------- */

  function questionMap(mid, current, submitted) {
    var a = attempt(mid);
    var map = el("nav", { class: "question-map mock-map", "aria-label": "Questions" });
    questions(mid).forEach(function (q, i) {
      var chosen = a.answers[q.id];
      var flagged = a.flags.indexOf(q.id) >= 0;
      var st, mark, words;
      if (submitted) {
        st = !chosen ? "unanswered" : chosen === q.answer ? "correct" : "missed";
        mark = { unanswered: "○", correct: "✓", missed: "×" }[st];
        words = { unanswered: "unanswered", correct: "correct", missed: "wrong" }[st];
      } else {
        st = chosen ? "answered" : "unanswered";
        mark = chosen ? "●" : "○";
        words = chosen ? "answered" : "unanswered";
      }
      map.appendChild(el("a", {
        class: "button q-key mock-key", href: "#" + q.id, "data-state": st, "data-flagged": flagged ? "" : null,
        "aria-label": "Question " + (i + 1) + ", " + words + (flagged ? ", flagged" : ""),
        "aria-current": q.id === current ? "step" : null,
      }, [
        el("span", { class: "map-number", "aria-hidden": "true", text: String(i + 1) }),
        el("span", { class: "map-state " + st, "aria-hidden": "true", text: mark + (flagged ? " ⚑" : "") }),
      ]));
    });
    return map;
  }

  function legend(submitted) {
    var items = submitted
      ? [["correct", "✓ Correct"], ["missed", "× Wrong"], ["unanswered", "○ Unanswered"], ["marked", "⚑ Flagged"]]
      : [["answered", "● Answered"], ["unanswered", "○ Unanswered"], ["marked", "⚑ Flagged"]];
    return el("div", { class: "map-legend", "aria-hidden": "true" }, items.map(function (p) { return el("span", { class: "status " + p[0], text: p[1] }); }));
  }

  function progress(mid, current, submitted) {
    var a = attempt(mid);
    var n = questions(mid).length;
    var answered = Object.keys(a.answers).length;
    return el("div", { class: "practice-progress mock-progress" }, [
      el("div", { class: "progress-count" }, [
        el("strong", { "data-role": "answered-count", text: answered + " / " + n + " answered" }),
        el("progress", { max: String(n), value: String(answered), "aria-label": answered + " of " + n + " answered" }),
      ]),
      questionMap(mid, current, submitted),
    ]);
  }

  function langToggle(section, id, lang) {
    var t = UI[lang];
    var b = el("button", { type: "button", class: "button text lang-toggle", lang: t.toggleLang, "aria-label": t.toggleLabel, text: t.toggle });
    b.addEventListener("click", function () {
      langs[id] = lang === "th" ? "en" : "th";
      renderQuestion(section, id, "toggle");
    });
    return b;
  }

  function navLink(href, label, role) {
    return el("a", { class: "button secondary", "data-role": role, href: href, text: label });
  }

  /* ---------- Question page: exam mode, then read-only review ---------- */

  function renderQuestion(section, id, keepFocus) {
    var mid = mockOf(id);
    var st = status(mid);
    if (st === "none") {
      location.replace("#" + mid + "-title");
      return;
    }
    if (st === "submitted") {
      renderReview(section, id, keepFocus);
      return;
    }
    lastQuestion[mid] = id;
    var q = question(id);
    var d = Core.describe(id);
    var lang = langs[id] || "th";
    var t = UI[lang];
    var a = attempt(mid);
    var chosen = a.answers[id] || null;
    var flagged = a.flags.indexOf(id) >= 0;
    var n = questions(mid).length;

    section.innerHTML = "";
    var page = el("div", { class: "study study-wrap study-screen mock-page practice-page" });
    var submitBtn = el("button", { type: "button", class: "button primary", "data-role": "submit-mock", text: "Submit…" });
    submitBtn.addEventListener("click", function () { submitDialog(mid); });
    page.appendChild(el("div", { class: "mock-bar" }, [
      el("a", { class: "mock-name", href: "#" + mid + "-title", text: setName(mid) }),
      el("span", { class: "mock-clock", role: "timer", "aria-label": "Clock", "data-role": "mock-clock", "data-mock": mid, text: clockLine(mid) }),
      submitBtn,
    ]));
    var note = placeholderNote(mid);
    if (note) page.appendChild(note);

    var fieldset = el("fieldset", { class: "choices" }, [el("legend", { class: "sr-only", text: t.choices })]);
    LETTERS.forEach(function (letter) {
      fieldset.appendChild(el("label", { class: "choice", "data-choice": letter }, [
        el("input", { type: "radio", name: id, value: letter, checked: chosen === letter ? "" : null }),
        el("span", { class: "choice-letter", text: letter }),
        el("span", { class: "choice-text" }, [el("span", { html: q[lang].choices[letter] })]),
      ]));
    });
    fieldset.addEventListener("change", function (e) {
      var letter = e.target.value;
      mutate(function (s) { return Core.mockAnswer(s, mid, id, letter); });
      renderQuestion(section, id, "choice");
    });
    var flagBtn = el("button", { type: "button", class: "button text mark-toggle", "data-role": "flag", "aria-pressed": String(flagged), text: flagged ? t.flagged : t.flag });
    flagBtn.addEventListener("click", function () {
      mutate(function (s) { return Core.mockFlag(s, mid, id); });
      renderQuestion(section, id, "flag");
    });
    var clearBtn = el("button", { type: "button", class: "button text", "data-role": "clear-answer", disabled: chosen ? null : "", text: t.clear });
    clearBtn.addEventListener("click", function () {
      mutate(function (s) { return Core.mockAnswer(s, mid, id, null); });
      renderQuestion(section, id, "clear");
    });
    var nav = el("nav", { class: "question-nav", "aria-label": "Question navigation", lang: lang });
    nav.appendChild(d.index > 1 ? navLink("#" + qid(mid, d.index - 1), t.prev, "prev-question") : navLink("#" + mid + "-title", setName(mid), "prev-question"));
    if (d.index < n) nav.appendChild(navLink("#" + qid(mid, d.index + 1), t.next, "next-question"));
    else {
      var end = el("button", { type: "button", class: "button primary", "data-role": "submit-end", text: t.submitEnd });
      end.addEventListener("click", function () { submitDialog(mid); });
      nav.appendChild(end);
    }
    // The question and its navigation first; the map beside it on desktop, after it on phones.
    page.appendChild(el("div", { class: "coach-layout mock-layout", "data-check-region": "", lang: lang }, [
      el("div", { class: "mock-main" }, [
        el("article", { class: "question-card" }, [
          el("div", { class: "question-head" }, [el("span", { text: t.count(d.index, n) }), langToggle(section, id, lang)]),
          el("h2", { class: "prompt", id: id + "-h", tabindex: "-1", html: q[lang].prompt }),
          fieldset,
          el("div", { class: "question-actions" }, [flagBtn, clearBtn]),
        ]),
        nav,
      ]),
      el("aside", { class: "mock-side", lang: "en", "aria-label": "Question map" }, [progress(mid, id, false), legend(false)]),
    ]));
    section.appendChild(page);

    if (keepFocus === "choice") section.querySelector("input:checked").focus();
    if (keepFocus === "toggle") section.querySelector(".lang-toggle").focus();
    if (keepFocus === "flag") section.querySelector('[data-role="flag"]').focus();
    if (keepFocus === "clear") section.querySelector("input[type=radio]").focus();
  }

  function renderReview(section, id, keepFocus) {
    var mid = mockOf(id);
    var q = question(id);
    var d = Core.describe(id);
    var lang = langs[id] || "th";
    var t = UI[lang];
    var a = attempt(mid);
    var chosen = a.answers[id] || null;
    var n = questions(mid).length;

    section.innerHTML = "";
    var page = el("div", { class: "study study-wrap study-screen mock-page practice-page mock-review" });
    page.appendChild(el("div", { class: "mock-bar" }, [
      el("a", { class: "mock-name", href: "#" + mid + "-title", text: setName(mid) + " · Review" }),
      el("a", { class: "button secondary", "data-role": "back-to-results", href: "#" + mid + "-results", text: "Back to results" }),
    ]));
    if (inGroup(id)) {
      page.appendChild(el("div", { class: "review-banner" }, [
        el("strong", { text: GROUPS[group.kind] + " · " + (group.ids.indexOf(id) + 1) + " of " + group.ids.length }),
        el("span", { class: "muted", text: "Review session" }),
      ]));
    }
    var fieldset = el("fieldset", { class: "choices", disabled: "" }, [el("legend", { class: "sr-only", text: t.choices })]);
    LETTERS.forEach(function (letter) {
      var isAnswer = letter === q.answer;
      var isWrong = letter === chosen && !isAnswer;
      fieldset.appendChild(el("label", { class: "choice" + (isAnswer ? " is-answer" : "") + (isWrong ? " is-wrong" : ""), "data-choice": letter }, [
        el("input", { type: "radio", name: id, value: letter, checked: chosen === letter ? "" : null }),
        el("span", { class: "choice-letter", text: letter }),
        el("span", { class: "choice-text" }, [
          el("span", { html: q[lang].choices[letter] }),
          isAnswer || letter === chosen ? el("small", { class: "choice-mark", text: isAnswer ? t.right + (letter === chosen ? " · " + t.chosen : "") : t.chosen }) : null,
        ]),
      ]));
    });

    var ok = chosen === q.answer;
    var fb = el("section", { class: "feedback " + (ok ? "is-correct" : "is-incorrect"), "aria-labelledby": id + "-result" }, [
      el("h2", { class: "check-result", id: id + "-result", tabindex: "-1" }, [
        el("span", { "aria-hidden": "true", text: ok ? "✓ " : chosen ? "× " : "○ " }),
        ok ? t.correct : chosen ? t.wrong(q.answer) : t.blank(q.answer),
      ]),
    ]);
    if (chosen && !ok) {
      fb.appendChild(el("h3", { text: t.chosenHead(chosen) }));
      fb.appendChild(el("p", { class: "check-chosen", html: q[lang].feedback[chosen] }));
    }
    fb.appendChild(el("h3", { text: t.why(q.answer) }));
    fb.appendChild(el("p", { class: "check-why", html: q[lang].why }));
    fb.appendChild(lessonNote(mid, q.revisit));
    var links = [lessonLink(id, q.revisit, t.lesson, "mock-revisit")];
    if (q.related) links.push(lessonLink(id, q.related, t.related, "mock-related"));
    fb.appendChild(el("p", { class: "actions" }, links));

    page.appendChild(el("div", { class: "coach-layout", "data-check-region": "", lang: lang }, [
      el("article", { class: "question-card" }, [
        el("div", { class: "question-head" }, [el("span", { text: t.count(d.index, n) + " · Week " + q.week }), langToggle(section, id, lang)]),
        el("h2", { class: "prompt", id: id + "-h", tabindex: "-1", html: q[lang].prompt }),
        fieldset,
      ]),
      el("aside", { class: "coach", "aria-label": "Answer review" }, [fb]),
    ]));

    var nav = el("nav", { class: "question-nav", "aria-label": "Question navigation", lang: lang });
    var ids = inGroup(id) ? group.ids : questions(mid).map(function (x) { return x.id; });
    var i = ids.indexOf(id);
    if (i > 0) nav.appendChild(navLink("#" + ids[i - 1], t.prev, "prev-question"));
    if (i < ids.length - 1) nav.appendChild(navLink("#" + ids[i + 1], t.next, "next-question"));
    nav.appendChild(navLink("#" + mid + "-results", t.backResults, "nav-results"));
    page.appendChild(nav);
    page.appendChild(el("section", { class: "mock-review-map", "aria-label": "Question map" }, [progress(mid, id, true), legend(true)]));
    section.appendChild(page);
    if (keepFocus === "toggle") section.querySelector(".lang-toggle").focus();
  }

  /* ---------- Results ---------- */

  function practiceHref(week) {
    return Deck.builtWeeks.indexOf(week) >= 0 ? "#" + Deck.practiceTarget(week) : "deck.html#w" + (week < 10 ? "0" : "") + week + "-q01";
  }

  function emptyMessage(kind, r) {
    var none = { wrong: "No wrong answers.", unanswered: "Every question has an answer.", flagged: "No question is flagged." }[kind];
    return none + " Open any question below to read its explanation.";
  }

  function resultRow(mid, id) {
    var q = question(id);
    var chosen = attempt(mid).answers[id];
    var lesson = mocks[mid].lessons[q.revisit];
    var state = !chosen ? "unanswered" : chosen === q.answer ? "correct" : "missed";
    return el("li", {}, [
      el("span", { class: "result-num", text: "Q" + Core.describe(id).index }),
      el("a", { class: "result-topic", href: "#" + id, text: "Week " + q.week + " · " + lesson.headline }),
      el("span", { class: "result-state" }, [
        el("span", { class: "status " + state, text: chosen ? "You " + chosen + " · Answer " + q.answer : "Answer " + q.answer }),
        attempt(mid).flags.indexOf(id) >= 0 ? el("span", { class: "status marked", text: "⚑ Flagged" }) : null,
      ]),
    ]);
  }

  function renderResults(section, mid) {
    if (status(mid) !== "submitted") {
      location.replace("#" + mid + "-title");
      return;
    }
    var a = attempt(mid);
    var r = score(mid);
    var pct = Math.round((100 * r.score) / r.total);
    section.innerHTML = "";
    var page = el("div", { class: "study study-wrap study-screen results-page mock-page mock-results" });
    page.appendChild(intro(mid, setName(mid) + " · Results", r.score + " / " + r.total + " · " + pct + "%",
      usedLine(a.mode, a.elapsedMs, a.limitMs) + " · Submitted " + when(a.submittedAt), mid + "-results-h"));
    var note = placeholderNote(mid);
    if (note) page.appendChild(note);

    var metrics = el("dl", { class: "result-metrics" });
    [["score", "Score", r.score, r.total]].concat(r.byPart.map(function (p, i) { return ["part-" + i, p.label, p.correct, p.total]; }))
      .concat([["unanswered", "Unanswered", r.unansweredIds.length, null]])
      .forEach(function (m) {
        metrics.appendChild(el("div", {}, [
          el("dt", { text: m[1] }),
          el("dd", {}, [el("span", { "data-count": m[0], text: String(m[2]) }), m[3] === null ? null : el("small", { text: " / " + m[3] })]),
        ]));
      });
    page.appendChild(metrics);

    var weeks = el("ol", { class: "mock-weeks" });
    r.byWeek.forEach(function (w) {
      var share = w.total ? Math.round((100 * w.correct) / w.total) : 0;
      weeks.appendChild(el("li", { "data-week": String(w.week) }, [
        el("span", { class: "mock-week-name", text: "Week " + w.week + " · " + weekTitle(mid, w.week) }),
        el("strong", { class: "mock-week-score", "data-count": "week-" + w.week, text: w.correct + " / " + w.total }),
        el("span", { class: "mock-meter", "aria-hidden": "true" }, [el("span", { style: "width:" + share + "%" })]),
        el("a", { class: "button text", "data-role": "practise-week", href: practiceHref(w.week), text: "Practise Week " + w.week }),
      ]));
    });
    page.appendChild(el("section", { class: "mock-week-scores", "aria-labelledby": mid + "-weeks-h" }, [el("h2", { id: mid + "-weeks-h", text: "By week" }), weeks]));

    var ids = { wrong: r.wrongIds, unanswered: r.unansweredIds, flagged: r.flaggedIds };
    var noteLine = el("p", { class: "result-note", role: "status" });
    var actions = el("div", { class: "result-actions" });
    [["wrong", "Review wrong", "primary"], ["unanswered", "Review unanswered", "secondary"], ["flagged", "Review flagged", "secondary"]].forEach(function (x) {
      var b = el("button", { type: "button", class: "button " + x[2], "data-role": "review-" + x[0], text: x[1] + " · " + ids[x[0]].length });
      b.addEventListener("click", function () {
        if (!ids[x[0]].length) {
          noteLine.textContent = emptyMessage(x[0], r);
          return;
        }
        group = { mid: mid, kind: x[0], ids: ids[x[0]].slice() };
        Deck.go(group.ids[0]);
      });
      actions.appendChild(b);
    });
    actions.appendChild(noteLine);
    page.appendChild(actions);

    var list = el("section", { class: "results-list", "aria-label": "Question results" });
    // Wrong answers stay open; a long unanswered list and the correct ones fold away.
    [["missed", "Wrong", r.wrongIds, true], ["unanswered", "Unanswered", r.unansweredIds, r.unansweredIds.length <= 10], ["correct", "Correct", r.correctIds, false]].forEach(function (g) {
      if (!g[2].length) return;
      var rows = el("ol", {}, g[2].map(function (id) { return resultRow(mid, id); }));
      list.appendChild(g[3]
        ? el("div", { class: "result-group", "data-group": g[0] }, [el("h2", { text: g[1] + " · " + g[2].length }), rows])
        : el("details", { class: "result-group", "data-group": g[0] }, [el("summary", {}, [el("h2", { text: g[1] + " · " + g[2].length })]), rows]));
    });
    page.appendChild(list);

    var restart = restartRow(mid, "Start a new attempt", "new-attempt", "Your score stays in the history below; this question review is replaced by the new attempt.");
    page.appendChild(el("div", { class: "result-end" }, [
      el("p", { class: "actions" }, [el("a", { class: "button secondary", href: "#" + mid + "-title", text: "Mock overview" }), restart[0]]),
      restart[1],
    ]));
    var h = history(mid);
    if (h) page.appendChild(h);
    section.appendChild(page);
  }

  /* ---------- Routing hooks ---------- */

  Deck.hooks.enter.push(function (id) {
    var d = Core.describe(id);
    // A review session lasts while the learner stays with its questions and their lessons.
    if (group && (id === "outline" || (d.mock && !inGroup(id)))) group = null;
    if (!d.mock || !mocks[d.mock]) return;
    var section = document.getElementById(id);
    if (d.kind === "mock-title") renderTitle(section, d.mock);
    else if (d.kind === "mock-results") renderResults(section, d.mock);
    else renderQuestion(section, id);
    if (status(d.mock) === "active") ensureTimer();
  });

  Deck.hooks.nav.push(function (id, n) {
    var d = Core.describe(id);
    if (!d.mock || !mocks[d.mock]) return n;
    var mid = d.mock;
    var st = status(mid);
    var count = questions(mid).length;
    if (d.kind === "mock-title") {
      return { prev: { href: "#outline", label: "Outline" }, next: st === "none" ? null : { href: "#" + target(mid), label: "Next" } };
    }
    if (d.kind === "mock-results") {
      return { prev: { href: "#" + mid + "-title", label: "Previous" }, next: { href: "#outline", label: "Course outline" } };
    }
    if (inGroup(id)) {
      var g = group.ids.indexOf(id);
      var back = { href: "#" + mid + "-results", label: "Results" };
      return {
        prev: g > 0 ? { href: "#" + group.ids[g - 1], label: "Previous" } : back,
        next: g < group.ids.length - 1 ? { href: "#" + group.ids[g + 1], label: "Next" } : back,
      };
    }
    var prev = d.index > 1 ? { href: "#" + qid(mid, d.index - 1), label: "Previous" } : { href: "#" + mid + "-title", label: "Previous" };
    var next;
    if (d.index < count) next = { href: "#" + qid(mid, d.index + 1), label: "Next" };
    else if (st === "submitted") next = { href: "#" + mid + "-results", label: "Results" };
    else next = { href: "#" + id, label: "Submit", action: function () { submitDialog(mid); } };
    return { prev: prev, next: next };
  });

  window.addEventListener("pagehide", stopClocks);
  window.addEventListener("pageshow", function () {
    if (Object.keys(mocks).some(function (mid) { return status(mid) === "active"; })) ensureTimer();
  });

  Deck.mockPanel = panel;
  Deck.mockStatusText = statusText;
  Deck.mockTarget = target;
  Deck.mockStatus = status;
})();
