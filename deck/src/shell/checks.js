/* Deck shell: the problem set (Draft B study route). One question at a time
   with answered progress, a seven-question map and a study companion. Results
   are a state of the week's seventh question, grouped by first-try outcome,
   with review sessions for missed, unanswered and marked questions. */
(function () {
  "use strict";

  var Core = window.DeckCore;
  var Deck = window.Deck;
  var el = Deck.el;
  var LETTERS = ["A", "B", "C", "D"];
  var GROUPS = { missed: "Missed first try", unanswered: "Unanswered", marked: "Marked", correct: "Correct first try" };
  var MARKS = { correct: "✓", missed: "×", unanswered: "○" };

  // Session-only state: the language of each question, the review session in
  // progress ({ week, kind, ids }), and a seventh question to open as results.
  var langs = {};
  var group = null;
  var pendingResults = null;

  var UI = {
    th: {
      count: function (i, n) { return "ข้อ " + i + " / " + n; },
      choices: "ตัวเลือก",
      check: "ตรวจคำตอบ",
      mark: "ทำเครื่องหมายไว้ทบทวน",
      marked: "ทำเครื่องหมายแล้ว",
      companionTitle: "ทบทวนแนวคิด",
      companionText: "เปิดบทเรียนได้ทุกเมื่อ คำอธิบายคำตอบจะแสดงเมื่อตรวจคำตอบ",
      lesson: "ทบทวนบทเรียน",
      related: "บทเรียนที่เกี่ยวข้อง",
      correct: "ถูกต้อง",
      wrong: function (a) { return "ยังไม่ถูก คำตอบที่ถูกคือ " + a; },
      chosenHead: function (a) { return "คำอธิบายคำตอบที่เลือก · " + a; },
      why: function (a) { return "ทำไมจึงเป็น " + a; },
      first: function (f, ok) { return "คะแนนนับจากคำตอบแรกของคุณ คือ " + f + (ok ? " (ถูก)" : " (ผิด)"); },
      hint: "เลือกคำตอบหนึ่งข้อ แล้วกดตรวจคำตอบ",
      right: "คำตอบที่ถูก",
      chosen: "คำตอบที่เลือก",
      prev: "ข้อก่อนหน้า",
      next: "ข้อถัดไป",
      recap: "กลับไปบทสรุป",
      results: "ดูผลการทำแบบฝึกหัด",
      backResults: "กลับไปหน้าผล",
      toggle: "English",
      toggleLang: "en",
      toggleLabel: "Show this question in English",
    },
    en: {
      count: function (i, n) { return "Question " + i + " / " + n; },
      choices: "Answer choices",
      check: "Check answer",
      mark: "Mark for review",
      marked: "Marked for review",
      companionTitle: "Review the idea",
      companionText: "Open the lesson any time. Answer feedback appears after you check your choice.",
      lesson: "Review this lesson",
      related: "Related lesson",
      correct: "Correct.",
      wrong: function (a) { return "Not quite. The correct answer is " + a + "."; },
      chosenHead: function (a) { return "About your choice · " + a; },
      why: function (a) { return "Why " + a; },
      first: function (f, ok) { return "Your first answer, " + f + ", is the one that counts (" + (ok ? "correct" : "incorrect") + ")."; },
      hint: "Choose one answer, then check it.",
      right: "Correct answer",
      chosen: "Your choice",
      prev: "Previous",
      next: "Next question",
      recap: "Back to recap",
      results: "See results",
      backResults: "Back to results",
      toggle: "ภาษาไทย",
      toggleLang: "th",
      toggleLabel: "แสดงคำถามนี้เป็นภาษาไทย",
    },
  };

  function entry(qid) {
    return Deck.state().checks[qid] || { first: null, correct: null, latest: null, marked: false };
  }
  function status(qid) { return Core.questionStatus(Deck.state(), qid); }
  function weekOf(qid) { return Core.describe(qid).week; }
  function summaryOf(qid) { return qid.slice(0, 4) + "summary"; }
  function inGroup(qid) { return !!(group && group.ids.indexOf(qid) >= 0); }

  function keyLabel(qid, n) {
    var words = { unanswered: "unanswered", correct: "correct first try", missed: "missed first try" };
    return "Question " + n + ", " + words[status(qid)] + (entry(qid).marked ? ", marked" : "");
  }

  /* ---------- Shared page pieces ---------- */

  function weekPicker(qid, onPick) {
    var week = weekOf(qid);
    var select = el("select", { class: "week-picker", id: qid + "-week" });
    Deck.builtWeeks.forEach(function (w) {
      select.appendChild(el("option", { value: String(w), selected: w === week ? "" : null, text: w + " · " + Deck.course(w).title }));
    });
    select.addEventListener("change", function () { onPick(Number(select.value)); });
    return el("label", { class: "week-drop" }, [el("span", { text: "Week" }), select]);
  }

  function pageHead(qid, kicker, title, subtitle, onPick, titleAttrs) {
    return el("div", { class: "view-header" }, [
      el("header", { class: "study-intro" }, [
        el("p", { class: "kicker", text: kicker }),
        el("h1", Object.assign({ class: "study-title", text: title }, titleAttrs || {})),
        el("p", { class: "subtitle", text: subtitle }),
      ]),
      weekPicker(qid, onPick),
    ]);
  }

  function resultsButton(label, role, week) {
    var b = el("button", { type: "button", class: "button secondary", "data-role": role, text: label });
    b.addEventListener("click", function () { openResultsFor(week); });
    return b;
  }

  /* ---------- Problem set ---------- */

  function progressBar(qid) {
    var week = weekOf(qid);
    var qids = Deck.weekChecks(week);
    var s = Core.weekSummary(Deck.state(), qids);
    var map = el("nav", { class: "question-map", "aria-label": "Questions" });
    qids.forEach(function (id, i) {
      var st = status(id);
      map.appendChild(el("a", {
        class: "button q-key", href: "#" + id, "aria-label": keyLabel(id, i + 1), "aria-current": id === qid ? "step" : null,
      }, [
        el("span", { class: "map-number", "aria-hidden": "true", text: String(i + 1) }),
        el("span", { class: "map-state " + st, "aria-hidden": "true", text: MARKS[st] + (entry(id).marked ? " ⚑" : "") }),
      ]));
    });
    var see = el("a", { class: "button text", "data-role": "see-results", href: "#" + qids[qids.length - 1], text: "See results" });
    see.addEventListener("click", function (e) {
      e.preventDefault();
      openResultsFor(week);
    });
    return el("div", { class: "practice-progress" }, [
      el("div", { class: "progress-count" }, [
        el("strong", { text: Deck.answeredText(week) }),
        el("progress", { max: String(qids.length), value: String(s.answered), "aria-label": s.answered + " of " + qids.length + " answered" }),
      ]),
      map,
      see,
    ]);
  }

  function legend() {
    return el("div", { class: "map-legend", "aria-hidden": "true" }, [
      ["correct", "✓ Correct first try"], ["missed", "× Missed first try"], ["unanswered", "○ Unanswered"], ["marked", "⚑ Marked"],
    ].map(function (p) { return el("span", { class: "status " + p[0], text: p[1] }); }));
  }

  function banner(qid) {
    if (!inGroup(qid)) return null;
    return el("div", { class: "review-banner" }, [
      el("strong", { text: GROUPS[group.kind] + " · " + (group.ids.indexOf(qid) + 1) + " of " + group.ids.length }),
      el("span", { class: "muted", text: "Review session" }),
      resultsButton("Back to results", "back-to-results", group.week),
    ]);
  }

  function questionCard(section, qid, q, lang, selected) {
    var t = UI[lang];
    var copy = q[lang];
    var e = entry(qid);
    var d = Core.describe(qid);
    var checked = e.latest !== null;

    var toggle = el("button", { type: "button", class: "button text lang-toggle", lang: t.toggleLang, "aria-label": t.toggleLabel, text: t.toggle });
    toggle.addEventListener("click", function () {
      langs[qid] = lang === "th" ? "en" : "th";
      render(section, qid, "toggle");
    });

    var fieldset = el("fieldset", { class: "choices" }, [el("legend", { class: "sr-only", text: t.choices })]);
    LETTERS.forEach(function (letter) {
      var isAnswer = checked && letter === q.answer;
      var isWrong = checked && letter === e.latest && letter !== q.answer;
      fieldset.appendChild(el("label", { class: "choice" + (isAnswer ? " is-answer" : "") + (isWrong ? " is-wrong" : ""), "data-choice": letter }, [
        el("input", { type: "radio", name: qid, value: letter, checked: selected === letter ? "" : null }),
        el("span", { class: "choice-letter", text: letter }),
        el("span", { class: "choice-text" }, [
          el("span", { html: copy.choices[letter] }),
          isAnswer || isWrong ? el("small", { class: "choice-mark", text: isAnswer ? t.right : t.chosen }) : null,
        ]),
      ]));
    });

    var checkBtn = el("button", { type: "button", class: "button primary", "data-role": "check", disabled: selected ? null : "", text: t.check });
    var markBtn = el("button", { type: "button", class: "button text mark-toggle", "data-role": "mark", "aria-pressed": String(!!e.marked), text: e.marked ? "⚑ " + t.marked : t.mark });
    fieldset.addEventListener("change", function () { checkBtn.disabled = false; });
    checkBtn.addEventListener("click", function () {
      var pick = section.querySelector("input[type=radio]:checked");
      if (!pick) return;
      Deck.update(Core.recordAnswer(Deck.state(), qid, pick.value, pick.value === q.answer));
      render(section, qid, "check");
    });
    markBtn.addEventListener("click", function () {
      Deck.update(Core.toggleMark(Deck.state(), qid));
      render(section, qid, "mark");
    });

    return el("article", { class: "question-card" }, [
      el("div", { class: "question-head" }, [el("span", { text: t.count(d.index, d.total) }), toggle]),
      el("h2", { class: "prompt", id: qid + "-h", tabindex: "-1", html: copy.prompt }),
      fieldset,
      el("div", { class: "question-actions" }, [checkBtn, markBtn]),
      checked ? null : el("p", { class: "check-hint", text: t.hint }),
    ]);
  }

  /* Before checking: the lesson to review. After checking: feedback, reasoning and lessons. */
  function companion(qid, q, lang) {
    var t = UI[lang];
    var copy = q[lang];
    var e = entry(qid);
    var aside = el("aside", { class: "coach", "aria-label": "Study companion" });
    function lessonLink(role, target, label) {
      var a = el("a", { class: "button secondary lesson-link", "data-role": role, href: "#" + target, text: label });
      a.addEventListener("click", function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        Deck.revisit(qid, target);
      });
      return a;
    }
    function lessonNote(target) {
      return el("p", { class: "coach-lesson", lang: "en", text: "Lesson " + Deck.describe(target).index + " · " + Deck.headlineText(target) });
    }
    if (e.latest === null) {
      aside.appendChild(el("p", { class: "kicker", lang: "en", text: "Study companion" }));
      aside.appendChild(el("h2", { text: t.companionTitle }));
      aside.appendChild(el("p", { class: "muted", text: t.companionText }));
      aside.appendChild(lessonNote(q.revisit));
      aside.appendChild(el("p", { class: "actions" }, [lessonLink("revisit", q.revisit, t.lesson)]));
      return aside;
    }
    var ok = e.latest === q.answer;
    var fb = el("section", { class: "feedback " + (ok ? "is-correct" : "is-incorrect"), "aria-labelledby": qid + "-result" });
    fb.appendChild(el("h2", { class: "check-result", id: qid + "-result", tabindex: "-1" }, [
      el("span", { "aria-hidden": "true", text: ok ? "✓ " : "× " }),
      ok ? t.correct : t.wrong(q.answer),
    ]));
    if (!ok) {
      fb.appendChild(el("h3", { text: t.chosenHead(e.latest) }));
      fb.appendChild(el("p", { class: "check-chosen", html: copy.feedback[e.latest] }));
    }
    fb.appendChild(el("h3", { text: t.why(q.answer) }));
    fb.appendChild(el("p", { class: "check-why", html: copy.why }));
    if (e.first !== e.latest) fb.appendChild(el("p", { class: "check-first", text: t.first(e.first, e.correct) }));
    var links = [lessonLink("revisit", q.revisit, t.lesson)];
    if (q.related) links.push(lessonLink("related-review", q.related, t.related + " · " + Deck.describe(q.related).index));
    fb.appendChild(lessonNote(q.revisit));
    fb.appendChild(el("p", { class: "actions" }, links));
    aside.appendChild(fb);
    return aside;
  }

  function navLink(target, label, role) {
    return el("a", { class: "button secondary", "data-role": role, href: "#" + target, text: label });
  }

  /* Previous and Next: through the week, or through the review session's questions. */
  function questionNav(qid, lang) {
    var t = UI[lang];
    var week = weekOf(qid);
    var qids = Deck.weekChecks(week);
    var i = qids.indexOf(qid);
    var nav = el("nav", { class: "question-nav", "aria-label": "Question navigation", lang: lang });
    var parts = [];
    if (inGroup(qid)) {
      var g = group.ids.indexOf(qid);
      if (g > 0) parts.push(navLink(group.ids[g - 1], t.prev, "prev-question"));
      if (g < group.ids.length - 1) parts.push(navLink(group.ids[g + 1], t.next, "next-question"));
      parts.push(resultsButton(t.backResults, "back-to-results", week));
    } else {
      parts.push(i > 0 ? navLink(qids[i - 1], t.prev, "prev-question") : navLink(summaryOf(qid), t.recap, "prev-question"));
      if (i < qids.length - 1) parts.push(navLink(qids[i + 1], t.next, "next-question"));
      else parts.push(resultsButton(t.results, "nav-results", week));
    }
    parts.forEach(function (p) { nav.appendChild(p); });
    return nav;
  }

  function tools() {
    return el("p", { class: "study-tools" }, [
      el("button", { type: "button", class: "button text", "data-action": "terms", text: "Terms · คำศัพท์" }),
      el("button", { type: "button", class: "button text", "data-action": "sources", text: "Sources" }),
    ]);
  }

  function render(section, qid, keepFocus) {
    var q = Deck.checkData(qid);
    if (!q) return;
    var week = weekOf(qid);
    var lang = langs[qid] || "th";
    var old = section.querySelector("input[type=radio]:checked");
    var selected = old ? old.value : entry(qid).latest;

    section.classList.remove("is-end");
    section.innerHTML = "";
    var page = el("div", { class: "study study-wrap study-screen practice-page" });
    page.appendChild(pageHead(qid, "Week " + week + " · Problem set", Deck.course(week).title,
      "Check your reasoning. Your first checked answer counts.",
      function (w) { group = null; Deck.go(Deck.practiceTarget(w)); }));
    var b = banner(qid);
    if (b) page.appendChild(b);
    page.appendChild(progressBar(qid));
    page.appendChild(legend());
    page.appendChild(el("div", { class: "coach-layout", "data-check-region": "", lang: lang }, [
      questionCard(section, qid, q, lang, selected),
      companion(qid, q, lang),
    ]));
    page.appendChild(questionNav(qid, lang));
    page.appendChild(tools());
    section.appendChild(page);
    section.appendChild(el("div", { class: "end-panel", hidden: "" }));

    if (keepFocus === "toggle") section.querySelector(".lang-toggle").focus();
    if (keepFocus === "mark") section.querySelector('[data-role="mark"]').focus();
    if (keepFocus === "check") section.querySelector(".check-result").focus();
  }

  /* ---------- Results ---------- */

  function isResults(id) {
    var s = document.getElementById(id);
    return !!(s && s.classList.contains("is-end"));
  }

  function openResultsFor(week) {
    var qids = Deck.weekChecks(week);
    var last = qids[qids.length - 1];
    if (Deck.current() === last) {
      openEnd(last);
      return;
    }
    pendingResults = last;
    Deck.go(last);
  }

  function emptyMessage(kind, s) {
    var none = { missed: "No missed questions.", unanswered: "Every question has a checked answer.", marked: "Nothing is marked for review." }[kind];
    var parts = [];
    if (kind !== "missed" && s.incorrectIds.length) parts.push("review " + s.incorrectIds.length + " missed");
    if (kind !== "unanswered" && s.unanswered) parts.push("continue " + s.unanswered + " unanswered");
    if (kind !== "marked" && s.marked) parts.push("open " + s.marked + " marked");
    return none + " " + (parts.length ? "You can " + parts.join(", or ") + ", or open any question below." : "Open any question below to read its feedback again.");
  }

  function resultRow(id) {
    var st = status(id);
    return el("li", {}, [
      el("span", { class: "result-num", text: "Q" + Core.describe(id).index }),
      el("a", { class: "result-topic", href: "#" + id, text: Deck.headlineText(Deck.checkData(id).revisit) }),
      el("span", { class: "result-state" }, [
        el("span", { class: "status " + st, text: MARKS[st] + " " + GROUPS[st] }),
        entry(id).marked ? el("span", { class: "status marked", text: "⚑ Marked" }) : null,
      ]),
    ]);
  }

  function openEnd(qid) {
    var section = document.getElementById(qid);
    if (!section.querySelector(".end-panel")) render(section, qid);
    var week = weekOf(qid);
    var qids = Deck.weekChecks(week);
    var s = Core.weekSummary(Deck.state(), qids);
    group = null;

    var page = el("div", { class: "study study-wrap study-screen results-page" });
    page.appendChild(pageHead(qid, "Week " + week + " · Practice review", "See what to review",
      Deck.course(week).title + " · Your score uses your first checked answer for each question.",
      function (w) { openResultsFor(w); }, { id: qid + "-end-h", tabindex: "-1", "data-focus": "" }));

    var metrics = el("dl", { class: "result-metrics" });
    [["correct", "First try correct", " / " + qids.length], ["answered", "Answered"], ["unanswered", "Unanswered"], ["marked", "Marked"]].forEach(function (m) {
      metrics.appendChild(el("div", {}, [
        el("dt", { text: m[1] }),
        el("dd", {}, [el("span", { "data-count": m[0], text: String(s[m[0]]) }), m[2] ? el("small", { text: m[2] }) : null]),
      ]));
    });
    page.appendChild(metrics);

    var ids = { missed: s.incorrectIds, unanswered: s.unansweredIds, marked: s.markedIds };
    var note = el("p", { class: "result-note", role: "status" });
    var actions = el("div", { class: "result-actions" });
    [["missed", "Review missed", "secondary"], ["unanswered", "Continue unanswered", "primary"], ["marked", "Open marked", "secondary"]].forEach(function (a) {
      var b = el("button", { type: "button", class: "button " + a[2], "data-role": "review-" + a[0], text: a[1] + " · " + ids[a[0]].length });
      b.addEventListener("click", function () {
        if (!ids[a[0]].length) {
          note.textContent = emptyMessage(a[0], s);
          return;
        }
        group = { week: week, kind: a[0], ids: ids[a[0]].slice() };
        Deck.go(group.ids[0]);
      });
      actions.appendChild(b);
    });
    actions.appendChild(note);
    page.appendChild(actions);

    var list = el("section", { class: "results-list", "aria-label": "Question results" });
    [["missed", s.incorrectIds], ["unanswered", s.unansweredIds], ["correct", s.correctIds]].forEach(function (g) {
      if (!g[1].length) return;
      list.appendChild(el("div", { class: "result-group", "data-group": g[0] }, [
        el("h2", { text: GROUPS[g[0]] }),
        el("ol", {}, g[1].map(resultRow)),
      ]));
    });
    page.appendChild(list);

    var n = Deck.computeNextAfterEnd(qid);
    var back = el("a", { class: "button secondary", "data-role": "back-to-question", href: "#" + qid, text: "Back to question " + qids.length });
    back.addEventListener("click", function (e) {
      e.preventDefault();
      closeEnd(qid);
    });
    page.appendChild(el("p", { class: "actions result-end" }, [
      el("a", { class: "button primary", "data-role": "after-results", href: n.href, text: n.label }),
      back,
    ]));

    var panel = section.querySelector(".end-panel");
    panel.innerHTML = "";
    panel.appendChild(page);
    section.classList.add("is-end");
    section.querySelector(".practice-page").hidden = true;
    panel.hidden = false;
    Deck.refreshNav();
    Deck.updateTabs();
    Deck.where("Week " + week + " · Check results", "Results");
    window.scrollTo(0, 0);
    document.getElementById(qid + "-end-h").focus({ preventScroll: true });
  }

  function closeEnd(qid) {
    render(document.getElementById(qid), qid);
    Deck.refreshNav();
    Deck.updateTabs();
    Deck.where();
    var h = document.getElementById(qid + "-h");
    if (h) h.focus({ preventScroll: true });
  }

  /* ---------- Routing hooks ---------- */

  Deck.hooks.enter.push(function (id) {
    var d = Core.describe(id);
    // A review session lasts while the learner stays with its questions and their lessons.
    if (group && (id === "outline" || d.week !== group.week || (d.kind === "check" && !inGroup(id)))) group = null;
    if (d.kind !== "check") return;
    render(document.getElementById(id), id);
    if (pendingResults === id) {
      pendingResults = null;
      openEnd(id);
    }
  });

  Deck.hooks.nav.push(function (id, n) {
    var d = Core.describe(id);
    if (d.kind !== "check") return n;
    if (isResults(id)) {
      return { prev: { href: "#" + id, label: "Previous", action: function () { closeEnd(id); } }, next: Deck.computeNextAfterEnd(id) };
    }
    if (inGroup(id)) {
      var g = group.ids.indexOf(id);
      var week = d.week;
      var toResults = { href: "#" + id, label: "Results", action: function () { openResultsFor(week); } };
      return {
        prev: g > 0 ? { href: "#" + group.ids[g - 1], label: "Previous" } : toResults,
        next: g < group.ids.length - 1 ? { href: "#" + group.ids[g + 1], label: "Next" } : toResults,
      };
    }
    if (d.index === d.total) {
      return { prev: n.prev, next: { href: "#" + id, label: "Next", action: function () { openEnd(id); } } };
    }
    return n;
  });

  Deck.openResults = openResultsFor;
  Deck.isResults = isResults;
})();
