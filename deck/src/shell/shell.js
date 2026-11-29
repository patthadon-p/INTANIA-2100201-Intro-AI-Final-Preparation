/* Deck shell: router, navigation, outline, drawers, keyboard, saved
   progress and the widget lifecycle. Exposes window.Deck. */
(function () {
  "use strict";

  var Core = window.DeckCore;
  var KEY = "deck-2100201-v1";
  var data = JSON.parse(document.getElementById("deck-data").textContent);
  var builtWeeks = [];
  var order = [];
  var descriptions = new Map();
  data.course.forEach(function (c) {
    if (!c.built) return;
    builtWeeks.push(c.week);
    var ids = Core.weekIds(c.week, c.contentIds);
    ids.forEach(function (id) { descriptions.set(id, Core.describe(id, c.contentIds)); });
    order = order.concat(ids);
  });
  var known = new Set(order);

  var widgets = {};
  var originals = new Map();
  var layoutHandlers = new Map();
  // The production breakpoint: phones and portrait screens reflow (selected-design.md).
  var compactMQ = window.matchMedia("(max-width: 899px), (orientation: portrait)");
  var hooks = { nav: [], enter: [] };
  var current = null;
  var returnTo = null;
  var nav = { prev: null, next: null };
  var lastTrigger = null;

  function byId(id) { return document.getElementById(id); }
  var els = {
    app: byId("app"),
    header: byId("study-header"),
    crumb: byId("crumb"),
    where: byId("where"),
    prev: byId("nav-prev"),
    next: byId("nav-next"),
    backbar: byId("backbar"),
    back: byId("back-to-check"),
    outlineBody: byId("outline-body"),
    dlgOutline: byId("dlg-outline"),
    dlgSources: byId("dlg-sources"),
    dlgTerms: byId("dlg-terms"),
    dlgNotes: byId("dlg-notes"),
    dlgTools: byId("dlg-tools"),
    btnOutline: byId("btn-outline"),
    btnSources: byId("btn-sources"),
    btnTerms: byId("btn-terms"),
    btnNotes: byId("btn-notes"),
    btnMore: byId("btn-more"),
  };

  /* ---------- Saved progress (works without storage) ---------- */

  function storage() {
    try { return window.localStorage; } catch (e) { return null; }
  }
  function loadState() {
    var raw = null;
    try { var s = storage(); raw = s ? s.getItem(KEY) : null; } catch (e) { raw = null; }
    return Core.restore(raw);
  }
  var state = loadState();
  function saveState() {
    try { var s = storage(); if (s) s.setItem(KEY, JSON.stringify(state)); } catch (e) { /* session only */ }
  }
  function update(next) {
    state = next;
    saveState();
  }

  /* ---------- Small DOM helpers ---------- */

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else if (k === "class") node.className = attrs[k];
      else if (attrs[k] !== null && attrs[k] !== undefined && attrs[k] !== false) node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }

  function course(week) {
    return data.course.filter(function (c) { return c.week === week; })[0];
  }
  function describe(id) { return descriptions.get(id) || Core.describe(id); }
  function sectionOf(id) { return byId(id); }
  function headlineText(id) {
    var s = sectionOf(id);
    var h = s && s.querySelector(".headline");
    return h ? h.textContent.trim() : id;
  }

  /* ---------- Study route: weeks, lessons and practice targets ---------- */

  function weekIdsOf(week) { return Core.weekIds(week, course(week).contentIds); }
  function lessonIds(week) {
    return weekIdsOf(week).filter(function (id) { return describe(id).kind === "content"; });
  }
  function weekChecks(week) {
    return weekIdsOf(week).filter(function (id) { return describe(id).kind === "check"; });
  }
  /* Where practice continues: the first unanswered question, else question 1. */
  function practiceTarget(week) {
    var qids = weekChecks(week);
    return Core.firstUnanswered(state, qids) || qids[0];
  }
  function answeredText(week) {
    var s = Core.weekSummary(state, weekChecks(week));
    return s.answered + " / " + (s.answered + s.unanswered) + " answered";
  }

  function activeWeek() {
    var d = describe(current || "");
    if (d.week && builtWeeks.indexOf(d.week) >= 0) return d.week;
    var last = state.last ? describe(state.last).week : null;
    return last && builtWeeks.indexOf(last) >= 0 ? last : builtWeeks[0];
  }

  function link(href, text, attrs) {
    return el("a", Object.assign({ href: href, text: text }, attrs || {}));
  }

  /* A week's lesson headlines, in teaching order. */
  function lessonList(week) {
    var ol = el("ol", { class: "lesson-list" });
    lessonIds(week).forEach(function (id) {
      ol.appendChild(el("li", {}, [
        el("span", { class: "lesson-number", "aria-hidden": "true", text: String(describe(id).index) }),
        link("#" + id, headlineText(id)),
      ]));
    });
    return ol;
  }

  /* The Practice step: continue where practice stopped, or see a finished week's results. */
  function practiceActions(week, primary) {
    var s = Core.weekSummary(state, weekChecks(week));
    var box = el("div", { class: "actions" });
    if (s.unanswered) {
      box.appendChild(link("#" + practiceTarget(week), s.answered ? "Continue practice" : "Start practice", {
        class: "button " + primary, "data-role": "continue-practice",
      }));
    } else {
      var results = el("button", { type: "button", class: "button " + primary, "data-role": "open-results", text: "See your results" });
      results.addEventListener("click", function () {
        if (els.dlgOutline.open) { els.dlgOutline.dataset.navigating = "1"; els.dlgOutline.close(); }
        Deck.openResults(week);
      });
      box.appendChild(results);
      box.appendChild(link("#" + weekChecks(week)[0], "Return to question 1", { class: "button secondary" }));
    }
    return box;
  }

  function stage(n, title, children) {
    return el("div", { class: "route-stage" }, [
      el("span", { class: "step-number", "aria-hidden": "true", text: String(n) }),
      el("div", {}, [el("h3", { text: title })].concat(children)),
    ]);
  }

  /* Learn → Recap → Practice for one week. */
  function routeChapter(week) {
    var c = course(week);
    var ids = weekIdsOf(week);
    var recap = ids.filter(function (id) { return describe(id).kind === "summary"; })[0];
    var browse = el("details", { class: "lesson-browse" }, [el("summary", { text: "Browse lessons" }), lessonList(week)]);
    return el("section", { class: "route-chapter", id: "route-chapter", "aria-labelledby": "route-week-h" }, [
      el("header", {}, [
        el("p", { class: "kicker", text: "Week " + week }),
        el("h2", { id: "route-week-h", text: c.title }),
        c.theme ? el("p", { class: "muted", text: c.theme }) : null,
      ]),
      stage(1, "Learn the ideas", [
        el("p", {}, [link("#" + ids[0], "Week introduction"), " · " + lessonIds(week).length + " lessons"]),
        browse,
      ]),
      stage(2, "Connect what you learned", [el("p", {}, [link("#" + recap, "Read the recap")])]),
      stage(3, "Practice this week", [
        el("p", { text: answeredText(week) + " · Work at your own pace" }),
        practiceActions(week, "primary"),
      ]),
    ]);
  }

  var outlineWeek = null; // the week shown in the full outline, for this session

  function weekRail() {
    var rail = el("aside", { class: "week-rail", "aria-label": "Teaching weeks" }, [el("h2", { text: "Teaching weeks" })]);
    data.course.forEach(function (c) {
      var b = el("button", {
        type: "button", class: "button rail-week", "data-week": c.week,
        "aria-pressed": c.built ? String(c.week === outlineWeek) : null,
        "aria-disabled": c.built ? null : "true",
      }, [
        el("span", { class: "week-number", text: String(c.week) }),
        el("span", { class: "week-detail" }, [el("strong", { text: c.title }), c.built ? null : el("small", { text: "Not in this file" })]),
      ]);
      if (c.built) {
        b.addEventListener("click", function () {
          outlineWeek = c.week;
          rail.querySelectorAll("[aria-pressed]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
          var old = byId("route-chapter");
          old.parentNode.replaceChild(routeChapter(c.week), old);
          updateTabs();
        });
      }
      rail.appendChild(b);
    });
    return rail;
  }

  function renderOutlinePage(message) {
    var body = els.outlineBody;
    body.innerHTML = "";
    body.className = "outline-body study study-wrap study-screen";
    if (!outlineWeek || builtWeeks.indexOf(outlineWeek) < 0) outlineWeek = activeWeek();
    body.appendChild(el("header", { class: "study-intro" }, [
      el("p", { class: "kicker", text: "Course outline" }),
      el("h1", { class: "outline-title study-title", id: "outline-h", tabindex: "-1", text: "Follow your study route" }),
      el("p", { class: "subtitle", text: "Work through a chapter at your own pace, or jump straight to the part you need." }),
    ]));
    body.appendChild(el("p", { class: "outline-message", id: "outline-message", role: "status", text: message || "" }));
    if (state.last && known.has(state.last)) {
      body.appendChild(el("p", { class: "resume" }, [
        link("#" + state.last, "Resume last slide", { class: "button secondary", id: "resume-link" }),
        el("span", { class: "muted", text: describe(state.last).label + " · " + headlineText(state.last) }),
      ]));
    }
    body.appendChild(el("div", { class: "route-layout" }, [weekRail(), routeChapter(outlineWeek)]));
    var foot = el("div", { class: "outline-foot" });
    var reset = el("button", { type: "button", class: "button text", id: "reset-progress", text: "Reset progress" });
    var confirmRow = el("span", { class: "reset-confirm", hidden: "" }, [
      el("span", { text: "This clears your answers, review marks and last position. " }),
      el("button", { type: "button", class: "button primary", id: "reset-confirm", text: "Yes, clear my progress" }),
      el("button", { type: "button", class: "button text", id: "reset-cancel", text: "Cancel" }),
    ]);
    reset.addEventListener("click", function () {
      reset.hidden = true;
      confirmRow.hidden = false;
      byId("reset-confirm").focus();
    });
    foot.appendChild(el("span", { class: "muted", text: "Teaching weeks 8–13 · Progress stays in this browser" }));
    foot.appendChild(reset);
    foot.appendChild(confirmRow);
    body.appendChild(foot);
    byId("reset-cancel").addEventListener("click", function () {
      confirmRow.hidden = true;
      reset.hidden = false;
      reset.focus();
    });
    byId("reset-confirm").addEventListener("click", function () {
      update(Core.emptyState());
      renderOutlinePage("Progress cleared.");
      byId("outline-h").focus();
    });
  }

  /* ---------- Header tabs on the study pages ---------- */

  function pageWeek() {
    return current === "outline" ? outlineWeek || activeWeek() : activeWeek();
  }

  function updateTabs() {
    var week = pageWeek();
    var d = describe(current || "outline");
    var results = d.kind === "check" && Deck.isResults && Deck.isResults(current);
    var tabs = { outline: byId("tab-outline"), practice: byId("tab-practice"), review: byId("tab-review") };
    var on = current === "outline" ? "outline" : results ? "review" : d.kind === "check" ? "practice" : null;
    Object.keys(tabs).forEach(function (k) {
      if (k === on) tabs[k].setAttribute("aria-current", "page");
      else tabs[k].removeAttribute("aria-current");
    });
    if (current === "outline") tabs.outline.removeAttribute("aria-haspopup");
    else tabs.outline.setAttribute("aria-haspopup", "dialog");
    if (!week) return;
    tabs.practice.href = "#" + (d.kind === "check" && !results ? current : practiceTarget(week));
    tabs.review.href = "#" + weekChecks(week)[6];
  }

  /* ---------- Drawers ---------- */

  function openDialog(dlg, trigger) {
    lastTrigger = trigger || document.activeElement;
    dlg.dataset.navigating = "";
    dlg.showModal();
  }

  function setupDialog(dlg) {
    dlg.addEventListener("close", function () {
      if (dlg.dataset.navigating) return;
      if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus();
    });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
      var link = e.target.closest("a[href^='#']");
      if (link) {
        dlg.dataset.navigating = "1";
        dlg.close();
      }
    });
  }

  /* The quick outline: the current week's Learn, Recap and Practice, from a lesson or a question. */
  function openOutline(trigger) {
    var week = pageWeek();
    var c = course(week);
    var ids = weekIdsOf(week);
    var recap = ids.filter(function (id) { return describe(id).kind === "summary"; })[0];
    byId("dlg-outline-h").textContent = "Quick outline · Week " + week;
    var body = byId("dlg-outline-body");
    body.innerHTML = "";
    body.appendChild(el("p", { class: "quick-title", text: c.title }));
    if (c.theme) body.appendChild(el("p", { class: "muted", text: c.theme }));
    body.appendChild(el("p", { class: "actions" }, [link("#outline", "Open full outline", { class: "button primary" })]));
    function group(n, title, children) {
      body.appendChild(el("div", { class: "quick-group" }, [el("h3", {}, [el("span", { class: "step-number", "aria-hidden": "true", text: String(n) }), title])].concat(children)));
    }
    group(1, "Learn", [el("p", {}, [link("#" + ids[0], "Week introduction", { class: "button text quick-link" })]), lessonList(week)]);
    group(2, "Recap", [el("p", {}, [link("#" + recap, headlineText(recap), { class: "button text quick-link" })])]);
    group(3, "Practice", [el("p", { class: "muted", text: answeredText(week) }), practiceActions(week, "secondary")]);
    openDialog(els.dlgOutline, trigger);
    body.scrollTop = 0;
  }

  function sourcesFor(id) {
    var body = byId("dlg-sources-body");
    body.innerHTML = "";
    var d = describe(id);
    var target = id;
    if (d.kind === "check") {
      var q = checkData(id);
      body.appendChild(el("p", { text: "This question was written for the deck. It tests the idea on content slide " + describe(q.revisit).index + ", whose sources follow." }));
      target = q.revisit;
    }
    var aside = sectionOf(target) && sectionOf(target).querySelector("aside.sources");
    if (aside) body.insertAdjacentHTML("beforeend", aside.innerHTML);
    var c = course(d.week);
    if (c && c.slidesPdf === false) {
      body.appendChild(el("p", { class: "muted", text: "No lecture slide PDF is available for Week " + d.week + ". The transcript is the lecture source." }));
    }
    var pdf = c && c.slidesPdf ? "P = page of the lecture slide PDF, " : "";
    body.appendChild(el("p", { class: "cite-codes", text: "T = transcript line, " + pdf + "K = friend's recap section (cross-check only), S = supplemental example written for this deck." }));
  }

  function notesFor(id) {
    var body = byId("dlg-notes-body");
    body.innerHTML = "";
    var s = sectionOf(id);
    body.appendChild(el("p", { class: "muted", text: describe(id).label + " · " + headlineText(id) }));
    var notes = s && s.querySelector(".notes-content");
    if (notes) {
      body.insertAdjacentHTML("beforeend", notes.innerHTML);
      return;
    }
    // Slides not yet recomposed keep their panel copy and details.
    s.querySelectorAll(".lead").forEach(function (p) { body.appendChild(el("p", { html: p.innerHTML })); });
    s.querySelectorAll("details").forEach(function (d) {
      var title = d.querySelector("summary");
      body.appendChild(el("h3", { text: title ? title.textContent : "" }));
      Array.prototype.forEach.call(d.children, function (child) {
        if (child.tagName !== "SUMMARY") body.appendChild(child.cloneNode(true));
      });
    });
  }

  function hasNotes(id) {
    var s = sectionOf(id);
    return !!(s && describe(id).kind !== "check" && (s.querySelector(".notes-content") || s.querySelector("details, .lead")));
  }

  function termsFor(week) {
    var body = byId("dlg-terms-body");
    body.innerHTML = "";
    var w = data.weeks[String(week)];
    if (!w || !w.terms.length) {
      body.appendChild(el("p", { text: "This week has no term list yet." }));
      return;
    }
    body.appendChild(el("p", { class: "th muted", lang: "th", text: "คำศัพท์ที่ใช้ในบทเรียนนี้ ข้อสอบมักใช้คำภาษาอังกฤษปนในประโยคภาษาไทย" }));
    w.terms.forEach(function (term) {
      body.appendChild(el("div", { class: "term" }, [
        el("p", { class: "term-en" }, [el("span", { html: term.en }), el("a", { href: "#" + term.slide, text: "Lesson " + describe(term.slide).index })]),
        el("p", { class: "term-line" }, [el("span", { class: "k", text: "Heard in lecture" }), el("span", { lang: "th", html: term.heard })]),
        el("p", { class: "term-line", lang: "th" }, [el("span", { class: "k", text: "คำไทย" }), el("span", { html: term.th })]),
        el("p", { class: "term-line", lang: "th" }, [el("span", { class: "k", text: "คำอธิบาย" }), el("span", { html: term.explain })]),
      ]));
    });
  }

  function checkData(qid) {
    var week = describe(qid).week;
    var w = data.weeks[String(week)];
    return w ? w.checks.filter(function (c) { return c.id === qid; })[0] : null;
  }

  /* ---------- Widgets ---------- */

  function widget(name, mount) { widgets[name] = mount; }

  function mountSlide(section) {
    var fig = section.querySelector("[data-widget]");
    if (!fig) return;
    var controls = section.querySelector("[data-controls]");
    var caption = section.querySelector(".caption");
    var input = section.querySelector(".working-input");
    var band = section.querySelector(".equation-band");
    if (!originals.has(section.id)) {
      originals.set(section.id, {
        fig: fig.innerHTML,
        controls: controls ? controls.innerHTML : "",
        caption: caption ? caption.textContent : "",
        input: input ? input.innerHTML : "",
        band: band ? band.innerHTML : "",
      });
    }
    var o = originals.get(section.id);
    fig.innerHTML = o.fig;
    if (controls) controls.innerHTML = o.controls;
    if (caption) caption.textContent = o.caption;
    if (input) input.innerHTML = o.input;
    if (band) band.innerHTML = o.band;
    var layoutFns = [];
    layoutHandlers.set(section.id, layoutFns);
    var mount = widgets[fig.getAttribute("data-widget")];
    if (!mount) return;
    var ctx = {
      slide: section,
      figure: fig,
      input: input,
      controls: controls,
      /* The live takeaway in words. */
      caption: function (text) { if (caption) caption.textContent = text; },
      /* The worked calculation or trace (trusted HTML from the widget). */
      equation: function (html) { if (band) band.innerHTML = html; },
      /* True on phones and portrait screens. */
      compact: function () { return compactMQ.matches; },
      /* Redraw on a breakpoint change, keeping the widget's state. */
      onLayout: function (fn) { layoutFns.push(fn); },
      button: function (label, onClick, opts) {
        opts = opts || {};
        var b = el("button", {
          type: "button",
          class: "btn" + (opts.primary ? " primary" : ""),
          "data-role": opts.role || null,
          "aria-label": opts.label || null,
          "aria-pressed": opts.pressed === undefined ? null : String(!!opts.pressed),
        });
        b.innerHTML = label;
        b.addEventListener("click", function () { onClick(b); });
        (opts.parent || controls).appendChild(b);
        return b;
      },
      group: function (label) {
        var g = el("div", { class: "group", role: "group", "aria-label": label }, [el("span", { class: "group-label", "aria-hidden": "true", text: label })]);
        controls.appendChild(g);
        return g;
      },
    };
    try {
      mount(ctx);
    } catch (err) {
      if (caption) caption.textContent = "This example could not start. The text version below has the same result.";
      if (window.console) console.error(err);
      return;
    }
    if (controls) {
      var reset = el("button", { type: "button", class: "btn reset", "data-reset": "", text: "Reset" });
      reset.addEventListener("click", function () {
        mountSlide(section);
        var again = section.querySelector("[data-reset]");
        if (again) again.focus();
        ctx.caption("Example reset to its starting state.");
      });
      controls.appendChild(reset);
    }
  }

  /* ---------- Navigation ---------- */

  function computeNav(id) {
    var n;
    if (id === "outline") {
      n = { prev: null, next: order.length ? { href: "#" + order[0], label: "Start" } : null };
    } else {
      var nb = Core.neighbors(id, order);
      n = {
        prev: nb.prev ? { href: "#" + nb.prev, label: "Previous" } : { href: "#outline", label: "Outline" },
        next: nb.next ? { href: "#" + nb.next, label: "Next" } : { href: "#outline", label: "Course outline" },
      };
    }
    hooks.nav.forEach(function (fn) { n = fn(id, n) || n; });
    return n;
  }

  function setNavLink(link, entry) {
    link.classList.toggle("is-hidden", !entry);
    if (!entry) {
      link.setAttribute("aria-hidden", "true");
      link.tabIndex = -1;
      return;
    }
    link.removeAttribute("aria-hidden");
    link.removeAttribute("tabindex");
    link.href = entry.href;
    // Phones show a short form of the longest label so the footer fits 360 px.
    var short = { "Course outline": "Outline" }[entry.label];
    link.innerHTML = "";
    if (short) {
      link.appendChild(el("span", { class: "nav-long", text: entry.label }));
      link.appendChild(el("span", { class: "nav-short", "aria-hidden": "true", text: short }));
    } else {
      link.textContent = entry.label;
    }
  }

  function refreshNav() {
    nav = computeNav(current);
    setNavLink(els.prev, nav.prev);
    setNavLink(els.next, nav.next);
  }

  function activate(entry) {
    if (!entry) return;
    if (entry.action) entry.action();
    else if (location.hash !== entry.href) location.hash = entry.href;
  }

  function navClick(which) {
    return function (e) {
      var entry = nav[which];
      if (entry && entry.action) {
        e.preventDefault();
        entry.action();
      }
    };
  }

  function shortLabel(d) {
    if (d.kind === "content") return d.index + " / " + d.total;
    if (d.kind === "check") return "Q " + d.index + " / " + d.total;
    return { title: "Title", summary: "Recap", outline: "Outline" }[d.kind];
  }

  function setWhere(long, short) {
    els.where.innerHTML = "";
    els.where.appendChild(el("span", { class: "where-long", text: long }));
    els.where.appendChild(el("span", { class: "where-short", "aria-hidden": "true", text: short }));
  }

  function show(id, message) {
    var d = describe(id);
    document.querySelectorAll("#slides > section").forEach(function (s) { s.hidden = s.id !== id; });
    if (id === "outline" && current !== "outline") outlineWeek = null;
    current = id;
    // The outline, questions and results are study pages (Draft B); lessons keep the stage.
    var page = id === "outline" || d.kind === "check";
    els.app.classList.toggle("is-page", page);
    els.header.hidden = !page;
    setWhere(d.label, shortLabel(d));
    els.crumb.textContent = d.week ? "Week " + d.week + " · " + course(d.week).title : "2100201 Introduction to AI";
    els.btnSources.disabled = id === "outline";
    els.btnTerms.disabled = id === "outline" || !(data.weeks[String(d.week)] || { terms: [] }).terms.length;
    els.btnMore.disabled = id === "outline";
    els.btnNotes.disabled = !hasNotes(id);

    if (d.kind === "check" || id === "outline") returnTo = null;
    if (returnTo && describe(returnTo).week !== d.week) returnTo = null;
    els.backbar.hidden = !returnTo;
    if (returnTo) {
      els.back.href = "#" + returnTo;
      els.back.textContent = "Back to check " + describe(returnTo).index;
    }

    if (id === "outline") {
      renderOutlinePage(message);
    } else {
      update(Core.setLast(state, id));
      mountSlide(sectionOf(id));
    }
    hooks.enter.forEach(function (fn) { fn(id); });
    refreshNav();
    updateTabs();
  }

  function focusHeading(id) {
    var s = sectionOf(id);
    var target = s && (s.querySelector("[data-focus]") || s.querySelector(".headline, .prompt, .outline-title"));
    if (target) target.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function route(focus) {
    var parsed = Core.parseHash(location.hash, known);
    if (parsed.unknown) {
      history.replaceState(null, "", "#outline");
      show("outline", "That link doesn't match a slide in this deck. Choose a slide from the outline.");
    } else {
      show(parsed.id);
    }
    if (focus) focusHeading(current);
  }

  function go(id) {
    if (location.hash === "#" + id) route(true);
    else location.hash = "#" + id;
  }

  function revisit(fromQid, target) {
    returnTo = fromQid;
    go(target);
  }

  /* ---------- Wiring ---------- */

  function onKey(e) {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    if (document.querySelector("dialog[open]")) return;
    var t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable], [data-keys]")) return;
    e.preventDefault();
    activate(e.key === "ArrowRight" ? nav.next : nav.prev);
  }

  function openTool(tool, trigger) {
    if (tool === "terms") { termsFor(describe(current).week); openDialog(els.dlgTerms, trigger); }
    if (tool === "sources") { sourcesFor(current); openDialog(els.dlgSources, trigger); }
  }

  function onAction(e) {
    var tool = e.target.closest("[data-tool]");
    if (tool) {
      // Close More first; the drawer it opens returns focus to the More button.
      els.dlgTools.dataset.navigating = "1";
      els.dlgTools.close();
      openTool(tool.getAttribute("data-tool"), els.btnMore);
      return;
    }
    var b = e.target.closest("[data-action]");
    if (!b) return;
    var action = b.getAttribute("data-action");
    if (action === "outline") openOutline(b);
    if (action === "terms") { termsFor(describe(current).week); openDialog(els.dlgTerms, b); }
    if (action === "sources") { sourcesFor(current); openDialog(els.dlgSources, b); }
  }

  function start() {
    [els.dlgOutline, els.dlgSources, els.dlgTerms, els.dlgNotes, els.dlgTools].forEach(setupDialog);
    // Header tabs: Outline opens the quick outline away from the full outline; Review opens results.
    byId("tab-outline").addEventListener("click", function (e) {
      if (current === "outline") return;
      e.preventDefault();
      openOutline(e.currentTarget);
    });
    byId("tab-review").addEventListener("click", function (e) {
      e.preventDefault();
      Deck.openResults(pageWeek());
    });
    els.btnNotes.addEventListener("click", function () { notesFor(current); openDialog(els.dlgNotes, els.btnNotes); });
    els.btnMore.addEventListener("click", function () { openDialog(els.dlgTools, els.btnMore); });
    els.btnOutline.addEventListener("click", function () { openOutline(els.btnOutline); });
    els.btnSources.addEventListener("click", function () { sourcesFor(current); openDialog(els.dlgSources, els.btnSources); });
    els.btnTerms.addEventListener("click", function () { termsFor(describe(current).week); openDialog(els.dlgTerms, els.btnTerms); });
    els.prev.addEventListener("click", navClick("prev"));
    els.next.addEventListener("click", navClick("next"));
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onAction);
    window.addEventListener("hashchange", function () { route(true); });
    compactMQ.addEventListener("change", function () {
      (layoutHandlers.get(current) || []).forEach(function (fn) { fn(); });
    });
    route(false);
    // The browser's own scroll-to-fragment on first load resets focus, so
    // move focus to the heading only once loading has finished.
    function focusAfterLoad() { setTimeout(function () { focusHeading(current); }, 0); }
    if (document.readyState === "complete") focusAfterLoad();
    else window.addEventListener("load", focusAfterLoad, { once: true });
  }

  /* After a week's last check: the next week's title, or the outline. */
  function computeNextAfterEnd(qid) {
    var nb = Core.neighbors(qid, order);
    if (nb.next && describe(nb.next).kind === "title") return { href: "#" + nb.next, label: "Next week" };
    return { href: "#outline", label: "Course outline" };
  }

  function where(text, short) {
    var d = describe(current);
    setWhere(text || d.label, text ? short || text : shortLabel(d));
  }

  window.Deck = {
    data: data,
    order: order,
    builtWeeks: builtWeeks,
    describe: describe,
    course: course,
    headlineText: headlineText,
    lessonIds: lessonIds,
    weekChecks: weekChecks,
    practiceTarget: practiceTarget,
    answeredText: answeredText,
    activeWeek: activeWeek,
    updateTabs: updateTabs,
    openOutline: openOutline,
    /* Set by checks.js: results are a state of a week's seventh question. */
    openResults: function () {},
    isResults: function () { return false; },
    widget: widget,
    hooks: hooks,
    go: go,
    revisit: revisit,
    refreshNav: refreshNav,
    computeNextAfterEnd: computeNextAfterEnd,
    where: where,
    checkData: checkData,
    current: function () { return current; },
    state: function () { return state; },
    update: update,
    el: el,
    openDialog: openDialog,
  };

  document.addEventListener("DOMContentLoaded", start);
})();
