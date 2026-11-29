/* Deck shell: checks. Four-choice, Thai-first check cards and the end
   panel shown after a week's seventh check. */
(function () {
  "use strict";

  var Core = window.DeckCore;
  var Deck = window.Deck;
  var el = Deck.el;
  var langs = {}; // chosen language per card, for this session only

  var UI = {
    th: {
      count: function (i, n) { return "ข้อ " + i + " จาก " + n; },
      choices: "ตัวเลือก",
      check: "ตรวจคำตอบ",
      mark: "ทำเครื่องหมายไว้ทบทวน",
      revisit: "ทบทวนเนื้อหานี้",
      related: "ทบทวนบทเรียนที่ ",
      correct: "ถูกต้อง",
      wrong: function (a) { return "ยังไม่ถูก คำตอบที่ถูกคือ " + a; },
      why: function (a) { return "ทำไมจึงเป็น " + a; },
      first: function (f, ok) { return "คะแนนนับจากคำตอบแรกของคุณ คือ " + f + (ok ? " (ถูก)" : " (ผิด)"); },
      hint: "เลือกคำตอบหนึ่งข้อ แล้วกดตรวจคำตอบ",
      explain: "ดูคำอธิบาย",
      explainTitle: "คำอธิบาย",
      right: "คำตอบที่ถูก",
      chosen: "คำตอบที่เลือก",
      toggle: "English",
      toggleLang: "en",
      toggleLabel: "Show this question in English",
    },
    en: {
      count: function (i, n) { return "Check " + i + " of " + n; },
      choices: "Choices",
      check: "Check answer",
      mark: "Mark for review",
      revisit: "Review this idea",
      related: "Review lesson ",
      correct: "Correct.",
      wrong: function (a) { return "Not quite. The correct answer is " + a + "."; },
      why: function (a) { return "Why " + a; },
      first: function (f, ok) { return "Your first answer, " + f + ", is the one that counts (" + (ok ? "correct" : "incorrect") + ")."; },
      hint: "Choose one answer, then check it.",
      explain: "See explanation",
      explainTitle: "Explanation",
      right: "Correct answer",
      chosen: "Your choice",
      toggle: "ภาษาไทย",
      toggleLang: "th",
      toggleLabel: "แสดงคำถามนี้เป็นภาษาไทย",
    },
  };

  function entry(qid) {
    return Deck.state().checks[qid] || { first: null, correct: null, latest: null, marked: false };
  }

  function renderCard(section, qid, keepFocus) {
    var q = Deck.checkData(qid);
    if (!q) return;
    var d = Core.describe(qid);
    var lang = langs[qid] || "th";
    var t = UI[lang];
    var copy = q[lang];
    var e = entry(qid);
    var old = section.querySelector("input[type=radio]:checked");
    var selected = old ? old.value : e.latest;

    section.classList.remove("is-end");
    section.innerHTML = "";
    var region = el("div", { class: "check", "data-check-region": "", lang: lang });

    var toggle = el("button", { type: "button", class: "tool lang-toggle", lang: t.toggleLang, "aria-label": t.toggleLabel, text: t.toggle });
    toggle.addEventListener("click", function () {
      langs[qid] = lang === "th" ? "en" : "th";
      renderCard(section, qid, "toggle");
    });
    region.appendChild(el("div", { class: "check-head" }, [
      el("p", { class: "check-count", text: t.count(d.index, d.total) }),
      toggle,
    ]));
    region.appendChild(el("h2", { class: "prompt", id: qid + "-h", tabindex: "-1", html: copy.prompt }));

    var fieldset = el("fieldset", { class: "choices" }, [el("legend", { class: "sr-only", text: t.choices })]);
    var checked = e.latest !== null;
    ["A", "B", "C", "D"].forEach(function (letter) {
      var isAnswer = checked && letter === q.answer;
      var isWrong = checked && letter === e.latest && letter !== q.answer;
      var input = el("input", { type: "radio", name: qid, value: letter, checked: selected === letter ? "" : null });
      var mark = isAnswer ? t.right : isWrong ? t.chosen : "";
      fieldset.appendChild(el("label", { class: "choice" + (isAnswer ? " is-answer" : "") + (isWrong ? " is-wrong" : ""), "data-choice": letter }, [
        input,
        el("span", { class: "choice-letter", text: letter }),
        el("span", { class: "choice-text", html: copy.choices[letter] }),
        el("span", { class: "choice-mark", text: mark }),
      ]));
    });
    region.appendChild(fieldset);

    var checkBtn = el("button", { type: "button", class: "btn primary", "data-role": "check", disabled: selected ? null : "", text: t.check });
    var markBtn = el("button", { type: "button", class: "btn", "data-role": "mark", "aria-pressed": String(!!e.marked), text: t.mark });
    var revisit = el("a", { class: "tool", "data-role": "revisit", href: "#" + q.revisit, text: t.revisit });
    region.appendChild(el("div", { class: "check-actions" }, [checkBtn, markBtn, revisit]));
    if (!checked) region.appendChild(el("p", { class: "check-hint", text: t.hint }));

    // A short result on the card; the full reasoning opens in an overlay.
    var explainBtn = null;
    if (checked) {
      var ok = e.latest === q.answer;
      explainBtn = el("button", { type: "button", class: "btn", "data-role": "explanation", "aria-haspopup": "dialog", text: t.explain });
      explainBtn.addEventListener("click", function () { openExplanation(qid, explainBtn); });
      region.appendChild(el("div", { class: "check-brief " + (ok ? "is-correct" : "is-incorrect"), "aria-live": "polite" }, [
        el("p", { class: "check-result", text: ok ? t.correct : t.wrong(q.answer) }),
        explainBtn,
      ]));
    }
    section.appendChild(region);
    section.appendChild(el("div", { class: "end-panel", hidden: "" }));

    fieldset.addEventListener("change", function () { checkBtn.disabled = false; });
    checkBtn.addEventListener("click", function () {
      var pick = section.querySelector("input[type=radio]:checked");
      if (!pick) return;
      Deck.update(Core.recordAnswer(Deck.state(), qid, pick.value, pick.value === q.answer));
      renderCard(section, qid, "check");
    });
    markBtn.addEventListener("click", function () {
      Deck.update(Core.toggleMark(Deck.state(), qid));
      markBtn.setAttribute("aria-pressed", String(!!entry(qid).marked));
    });
    revisit.addEventListener("click", function (ev) {
      ev.preventDefault();
      Deck.revisit(qid, q.revisit);
    });

    if (keepFocus === "toggle") section.querySelector(".lang-toggle").focus();
    if (keepFocus === "check") section.querySelector('[data-role="check"]').focus();
  }

  /* Full feedback for the latest checked answer, in the card's language. */
  function openExplanation(qid, trigger) {
    var q = Deck.checkData(qid);
    var lang = langs[qid] || "th";
    var t = UI[lang];
    var copy = q[lang];
    var e = entry(qid);
    var ok = e.latest === q.answer;
    var dlg = document.getElementById("dlg-feedback");
    document.getElementById("dlg-feedback-h").textContent = t.explainTitle;
    var body = document.getElementById("dlg-feedback-body");
    body.innerHTML = "";
    body.className = "drawer-body feedback-body " + (ok ? "is-correct" : "is-incorrect");
    body.setAttribute("lang", lang);
    body.appendChild(el("p", { class: "check-result", text: ok ? t.correct : t.wrong(q.answer) }));
    if (!ok) {
      body.appendChild(el("p", { class: "check-chosen" }, [el("strong", { text: e.latest + ". " }), el("span", { html: copy.feedback[e.latest] })]));
    }
    body.appendChild(el("p", { class: "check-why" }, [el("strong", { text: t.why(q.answer) + " " }), el("span", { html: copy.why })]));
    if (e.first !== e.latest) body.appendChild(el("p", { class: "check-first muted", text: t.first(e.first, e.correct) }));
    if (q.related) {
      var link = el("a", {
        class: "tool", href: "#" + q.related, "data-role": "related-review",
        text: t.related + Deck.describe(q.related).index,
      });
      link.addEventListener("click", function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        dlg.close();
        Deck.revisit(qid, q.related);
      });
      body.appendChild(el("p", {}, [link]));
    }
    Deck.openDialog(dlg, trigger);
  }

  /* ---------- End panel ---------- */

  function weekChecks(week) {
    return Deck.order.filter(function (id) {
      var d = Deck.describe(id);
      return d.week === week && d.kind === "check";
    });
  }

  function statusText(qid) {
    var e = entry(qid);
    var s = e.first === null ? "Not answered" : e.correct ? "Correct first try" : "Incorrect first try";
    return e.marked ? s + ", marked for review" : s;
  }

  function linkOrNote(role, ids, label, empty) {
    if (!ids.length) return el("span", { class: "btn", "aria-disabled": "true", "data-role": role, text: empty });
    return el("a", { class: "btn", "data-role": role, href: "#" + ids[0], text: label });
  }

  function openEnd(qid) {
    var section = document.getElementById(qid);
    var week = Core.describe(qid).week;
    var qids = weekChecks(week);
    var s = Core.weekSummary(Deck.state(), qids);
    var panel = section.querySelector(".end-panel");
    panel.innerHTML = "";
    panel.appendChild(el("h2", { class: "headline", id: qid + "-end-h", tabindex: "-1", text: "Week " + week + " checks: your results" }));
    var counts = el("dl", { class: "end-counts" });
    [["correct", "Correct on first try"], ["answered", "Answered"], ["unanswered", "Unanswered"], ["marked", "Marked for review"]].forEach(function (pair) {
      counts.appendChild(el("div", { class: "end-count" }, [
        el("dt", { text: pair[1] }),
        el("dd", { "data-count": pair[0], text: String(s[pair[0]]) }),
      ]));
    });
    panel.appendChild(counts);
    panel.appendChild(el("p", { class: "muted", text: "Each check counts your first answer, out of " + qids.length + "." }));
    var list = el("ol", { class: "end-list" });
    qids.forEach(function (id, i) {
      list.appendChild(el("li", {}, [el("a", { href: "#" + id, text: "Check " + (i + 1) }), el("span", { class: "end-status", text: statusText(id) })]));
    });
    panel.appendChild(list);
    var n = Deck.computeNextAfterEnd(qid);
    panel.appendChild(el("div", { class: "end-actions" }, [
      linkOrNote("review-incorrect", s.incorrectIds, "Review incorrect", "No incorrect answers"),
      linkOrNote("review-marked", s.markedIds, "Review marked", "Nothing marked"),
      el("a", { class: "btn primary", href: n.href, text: n.label }),
    ]));

    section.classList.add("is-end");
    section.querySelector("[data-check-region]").hidden = true;
    panel.hidden = false;
    Deck.refreshNav();
    Deck.where("Week " + week + " · Check results", "Results");
    panel.querySelector(".headline").focus({ preventScroll: true });
  }

  function closeEnd(qid) {
    renderCard(document.getElementById(qid), qid);
    Deck.refreshNav();
    Deck.where();
    var h = document.getElementById(qid + "-h");
    if (h) h.focus({ preventScroll: true });
  }

  Deck.hooks.enter.push(function (id) {
    if (Core.describe(id).kind === "check") renderCard(document.getElementById(id), id);
  });

  Deck.hooks.nav.push(function (id, n) {
    var d = Core.describe(id);
    if (d.kind !== "check" || d.index !== d.total) return n;
    var section = document.getElementById(id);
    if (!section.classList.contains("is-end")) {
      return { prev: n.prev, next: { href: "#" + id, label: "Next", action: function () { openEnd(id); } } };
    }
    return {
      prev: { href: "#" + id, label: "Previous", action: function () { closeEnd(id); } },
      next: Deck.computeNextAfterEnd(id),
    };
  });
})();
