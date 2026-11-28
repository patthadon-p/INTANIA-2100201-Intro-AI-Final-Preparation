/* Week 9 widgets: decision trees. Storyboard: docs/html-slide-spec/week-09.md.
   All reports, readings and scores are synthetic teaching data. */
(function () {
  "use strict";

  const F = window.DeckFig;
  const s = F.svg;
  const Deck = window.Deck;

  const REPORTS = [
    { id: "A", flagged: true, morning: true, outcome: "R" },
    { id: "B", flagged: true, morning: false, outcome: "R" },
    { id: "C", flagged: false, morning: true, outcome: "U" },
    { id: "D", flagged: false, morning: false, outcome: "U" },
  ];
  const REPORT_E = { id: "E", flagged: false, morning: true, outcome: null };
  const NAME = { R: "Recheck", U: "Routine" };

  /* ---------- helpers ---------- */

  /* An SVG canvas; `top` adds headroom so the corner tag never covers content. */
  function stage(ctx, w, h, label, top = 0) {
    const root = s("svg", { viewBox: `0 ${-top} ${w} ${h + top}`, role: "img", "aria-label": label, preserveAspectRatio: "xMidYMid meet" });
    ctx.figure.appendChild(root);
    return root;
  }

  function text(x, y, str, cls, anchor) {
    return s("text", { x, y, class: cls || null, "text-anchor": anchor || "start", text: str });
  }

  function show(node, visible) {
    node.style.display = visible ? "" : "none";
  }

  /* A row of mutually exclusive buttons with aria-pressed. */
  function segment(ctx, label, options, initial, onChange) {
    const g = ctx.group(label);
    const buttons = options.map((o) =>
      ctx.button(o.text, () => set(o.value, true), { parent: g, pressed: o.value === initial, role: o.role, label: o.label })
    );
    function set(v, fire) {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(options[i].value === v)));
      if (fire) onChange(v);
    }
    return { set };
  }

  /* A test or leaf node: box with centred text. kind = "test" | "leaf". */
  function node(x, y, w, h, label, kind, cls) {
    const g = s("g", { class: `node ${kind}` });
    g.appendChild(s("rect", { x, y, width: w, height: h, rx: kind === "leaf" ? h / 2 : 6 }));
    if (kind === "leaf") {
      g.appendChild(F.marker(cls, x + 34, y + h / 2, 13));
      g.appendChild(text(x + 56, y + h / 2 + 9, label, `leaf-word ${cls === "R" ? "c-recheck" : "c-routine"}`));
    } else {
      g.appendChild(text(x + w / 2, y + h / 2 + 10, label, "node-word", "middle"));
    }
    g.box = { x, y, w, h, top: [x + w / 2, y], bottom: [x + w / 2, y + h] };
    return g;
  }

  function edge(from, to, label, side) {
    const g = s("g", { class: "edge" });
    g.appendChild(s("line", { x1: from[0], y1: from[1], x2: to[0], y2: to[1] }));
    const mx = (from[0] + to[0]) / 2 + (side === "left" ? -18 : 18);
    const my = (from[1] + to[1]) / 2;
    g.appendChild(text(mx, my, label, "edge-label", side === "left" ? "end" : "start"));
    return g;
  }

  function place(g, x, y) {
    g.removeAttribute("transform");
    g.style.transform = `translate(${x}px, ${y}px)`;
  }

  /* ---------- title ---------- */

  Deck.widget("w09-title-art", (ctx) => {
    const svg = stage(ctx, 960, 500, "Reports A to D above two ways to sort them: Sensor flag and Morning shift. Both bins are still folded.");
    REPORTS.forEach((r, i) => svg.appendChild(F.reportTag(r, 150 + i * 180, 10, { w: 130, h: 110, compact: true })));
    [["Sensor flag", 60], ["Morning shift", 510]].forEach(([label, x]) => {
      svg.appendChild(s("path", { class: "fold", d: `M480 150 C 480 180, ${x + 195} 170, ${x + 195} 205` }));
      svg.appendChild(text(x + 195, 240, label, "rule-name", "middle"));
      [0, 1].forEach((j) => {
        const bx = x + 20 + j * 190;
        svg.appendChild(s("path", { class: "folded-bin", d: `M${bx} 280 h160 v150 h-160 Z M${bx} 280 l80 40 l80 -40` }));
        svg.appendChild(text(bx + 80, 395, j ? "No" : "Yes", "edge-label", "middle"));
        svg.appendChild(text(bx + 80, 362, "?", "mark-unknown", "middle"));
      });
    });
  });

  /* ---------- c01: inputs and label ---------- */

  Deck.widget("w09-anatomy", (ctx) => {
    const svg = stage(ctx, 960, 460, "Five report tags A to E. Each lists flagged, morning shift and outcome; E's outcome is unknown.");
    const inputs = s("rect", { class: "band band-inputs", "data-band": "inputs", x: 10, y: 160, width: 940, height: 100, rx: 8 });
    const label = s("rect", { class: "band band-label", "data-band": "label", x: 10, y: 270, width: 940, height: 72, rx: 8 });
    const inText = text(14, 50, "Inputs, or features: flagged and morning shift", "band-text c-routine");
    const labText = text(14, 430, "Label: the outcome. E’s label is what the tree must predict.", "band-text c-recheck");
    [inputs, label, inText, labText].forEach((n) => show(n, false));
    svg.append(inputs, label);
    REPORTS.concat([REPORT_E]).forEach((r, i) => svg.appendChild(F.reportTag(r, 24 + i * 186, 90, { w: 168, h: 260 })));
    svg.append(inText, labText);
    const start = "Five reports. A to D have known outcomes; E’s outcome is still unknown.";
    ctx.caption(start);
    const btn = ctx.button("Separate inputs and label", () => {
      const on = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(on));
      [inputs, label, inText, labText].forEach((n) => show(n, on));
      ctx.caption(on ? "Inputs: flagged and morning shift. Label: the outcome, Recheck or Routine. E’s label is the one to predict." : start);
    }, { primary: true, pressed: false, role: "separate" });
  });

  /* ---------- c02: follow one report ---------- */

  Deck.widget("w09-route", (ctx) => {
    const svg = stage(ctx, 960, 470, "Tree: root asks Flag present. Yes leads to Recheck. No leads to Reading greater than 5, whose Yes leads to Recheck and No to Routine.");
    const root = node(330, 20, 300, 76, "Flag present?", "test");
    const leafA = node(60, 200, 230, 76, "Recheck", "leaf", "R");
    const inner = node(560, 190, 300, 76, "Reading > 5?", "test");
    const leafB = node(410, 380, 230, 76, "Recheck", "leaf", "R");
    const leafC = node(700, 380, 230, 76, "Routine", "leaf", "U");
    const eYes = edge(root.box.bottom, leafA.box.top, "Yes", "left");
    const eNo = edge(root.box.bottom, inner.box.top, "No", "right");
    const eYes2 = edge(inner.box.bottom, leafB.box.top, "Yes", "left");
    const eNo2 = edge(inner.box.bottom, leafC.box.top, "No", "right");
    svg.append(eYes, eNo, eYes2, eNo2, root, leafA, inner, leafB, leafC);
    const chip = s("g", { class: "chip" }, [s("rect", { x: 14, y: 14, width: 250, height: 96, rx: 8 })]);
    const chipText = [text(30, 52, "", "chip-line"), text(30, 92, "", "chip-line")];
    chip.append(...chipText);
    svg.appendChild(chip);
    const tags = {
      root: text(330, 124, "root", "role-tag"),
      inner: text(870, 180, "internal node", "role-tag", "end"),
      branch: text(0, 0, "branch", "role-tag"),
      leaf: text(0, 0, "leaf", "role-tag"),
    };
    Object.values(tags).forEach((t) => { show(t, false); svg.appendChild(t); });

    const st = { flag: false, reading: 5, step: 0 };
    function path() {
      if (st.flag) return [{ n: root, e: eYes, a: "Yes" }, { n: leafA, leaf: "Recheck" }];
      const up = st.reading > 5;
      return [{ n: root, e: eNo, a: "No" }, { n: inner, e: up ? eYes2 : eNo2, a: up ? "Yes" : "No" }, { n: up ? leafB : leafC, leaf: up ? "Recheck" : "Routine" }];
    }
    function startCaption() {
      return `Report: ${st.flag ? "flagged" : "no flag"}, reading ${st.reading}. Press Step to start at the root.`;
    }
    function render() {
      const p = path();
      [root, leafA, inner, leafB, leafC].forEach((n) => n.classList.remove("is-visited", "is-current"));
      [eYes, eNo, eYes2, eNo2].forEach((e) => e.classList.remove("is-taken"));
      Object.values(tags).forEach((t) => show(t, false));
      chipText[0].textContent = `Flag: ${st.flag ? "yes" : "no"}`;
      chipText[1].textContent = `Reading: ${st.reading}`;
      readingOut.textContent = String(st.reading);
      p.slice(0, st.step).forEach((stepInfo, i) => {
        stepInfo.n.classList.add("is-visited");
        if (i === st.step - 1) stepInfo.n.classList.add("is-current");
        if (stepInfo.e && i < st.step - 1) stepInfo.e.classList.add("is-taken");
      });
      if (st.step >= 1) show(tags.root, true);
      if (st.step >= 2 && !st.flag) show(tags.inner, true);
      if (st.step >= 2) {
        const taken = p[0].e.querySelector("text");
        tags.branch.setAttribute("x", Number(taken.getAttribute("x")) + (p[0].a === "Yes" ? -60 : 60));
        tags.branch.setAttribute("y", Number(taken.getAttribute("y")) + 30);
        tags.branch.setAttribute("text-anchor", p[0].a === "Yes" ? "end" : "start");
        show(tags.branch, true);
      }
      const last = p[st.step - 1];
      if (last && last.leaf) {
        tags.leaf.setAttribute("x", last.n.box.x + last.n.box.w / 2);
        tags.leaf.setAttribute("y", last.n.box.y + last.n.box.h + 30);
        tags.leaf.setAttribute("text-anchor", "middle");
        show(tags.leaf, true);
      }
      stepBtn.disabled = st.step >= p.length;
      if (st.step === 0) ctx.caption(startCaption());
      else if (last.leaf) ctx.caption(`Leaf: ${last.leaf}. Path: ${p.filter((x) => x.a).map((x) => x.a).join(", then ")}.`);
      else if (last.n === root) ctx.caption(`Root node: “Flag present?” ${last.a}, so the report takes the ${last.a} branch.`);
      else ctx.caption(`Internal node: “Reading > 5?” ${st.reading} ${st.reading > 5 ? "is" : "is not"} greater than 5, so it takes the ${last.a} branch.`);
    }

    segment(ctx, "Flag present", [
      { value: false, text: "No", role: "flag-no" },
      { value: true, text: "Yes", role: "flag-yes" },
    ], false, (v) => { st.flag = v; st.step = 0; render(); });
    const g = ctx.group("Reading");
    ctx.button("−", () => { st.reading = Math.max(0, st.reading - 1); st.step = 0; render(); }, { parent: g, role: "reading-down", label: "Lower the reading" });
    const readingOut = F.el("output", { class: "readout", "aria-live": "off", text: "5" });
    g.appendChild(readingOut);
    ctx.button("+", () => { st.reading = Math.min(9, st.reading + 1); st.step = 0; render(); }, { parent: g, role: "reading-up", label: "Raise the reading" });
    const stepBtn = ctx.button("Step", () => { st.step += 1; render(); }, { primary: true, role: "step" });
    ctx.button("Show path", () => { st.step = path().length; render(); }, { role: "show-path" });
    render();
  });

  /* ---------- c03: two trees, same records ---------- */

  Deck.widget("w09-two-trees", (ctx) => {
    const svg = stage(ctx, 960, 520, "Tree 1 tests Flag only. Tree 2 tests Morning shift, then Flag in both branches.");
    svg.append(text(20, 36, "Tree 1", "tree-name"), text(500, 36, "Tree 2", "tree-name"));
    svg.appendChild(s("line", { class: "divider", x1: 470, y1: 20, x2: 470, y2: 420 }));
    // Tree 1
    const t1 = node(135, 60, 180, 64, "Flag?", "test");
    const t1R = node(20, 220, 190, 64, "Recheck", "leaf", "R");
    const t1U = node(240, 220, 200, 64, "Routine", "leaf", "U");
    const t1y = edge(t1.box.bottom, t1R.box.top, "Yes", "left");
    const t1n = edge(t1.box.bottom, t1U.box.top, "No", "right");
    // Tree 2
    const t2 = node(620, 60, 220, 64, "Morning?", "test");
    const m1 = node(495, 190, 190, 64, "Flag?", "test");
    const m2 = node(770, 190, 180, 64, "Flag?", "test");
    const l = [
      node(480, 330, 112, 56, "Re", "leaf", "R"), node(604, 330, 112, 56, "Ro", "leaf", "U"),
      node(724, 330, 112, 56, "Re", "leaf", "R"), node(846, 330, 112, 56, "Ro", "leaf", "U"),
    ];
    const e2 = {
      my: edge(t2.box.bottom, m1.box.top, "Yes", "left"), mn: edge(t2.box.bottom, m2.box.top, "No", "right"),
      ay: edge(m1.box.bottom, l[0].box.top, "Yes", "left"), an: edge(m1.box.bottom, l[1].box.top, "No", "right"),
      by: edge(m2.box.bottom, l[2].box.top, "Yes", "left"), bn: edge(m2.box.bottom, l[3].box.top, "No", "right"),
    };
    svg.append(t1y, t1n, ...Object.values(e2), t1, t1R, t1U, t2, m1, m2, ...l);
    svg.appendChild(text(480, 410, "Re = Recheck, Ro = Routine", "edge-label"));
    const tally1 = text(20, 470, "", "tally");
    const tally2 = text(500, 470, "", "tally");
    svg.append(tally1, tally2);

    const all = [t1, t1R, t1U, t2, m1, m2, ...l];
    const edges = [t1y, t1n, ...Object.values(e2)];
    const st = { next: 0, tests1: 0, tests2: 0, ok1: 0, ok2: 0 };
    function tally() {
      tally1.textContent = `${st.tests1} tests · ${st.ok1} of 4 correct`;
      tally2.textContent = `${st.tests2} tests · ${st.ok2} of 4 correct`;
    }
    function trace(r) {
      all.forEach((n) => n.classList.remove("is-visited"));
      edges.forEach((e) => e.classList.remove("is-taken"));
      const p1 = r.flagged ? [t1, t1y, t1R] : [t1, t1n, t1U];
      const mid = r.morning ? m1 : m2;
      const p2 = r.morning
        ? [t2, e2.my, m1, r.flagged ? e2.ay : e2.an, r.flagged ? l[0] : l[1]]
        : [t2, e2.mn, m2, r.flagged ? e2.by : e2.bn, r.flagged ? l[2] : l[3]];
      [...p1, ...p2].forEach((x) => x.classList.add(x.classList.contains("edge") ? "is-taken" : "is-visited"));
      st.tests1 += 1;
      st.tests2 += 2;
      st.ok1 += 1;
      st.ok2 += 1;
      return mid;
    }
    function runNext() {
      if (st.next >= REPORTS.length) return;
      const r = REPORTS[st.next];
      trace(r);
      st.next += 1;
      tally();
      nextBtn.disabled = allBtn.disabled = st.next >= REPORTS.length;
      if (st.next >= REPORTS.length) finish();
      else ctx.caption(`Report ${r.id} (${NAME[r.outcome]}): Tree 1 uses 1 test and Tree 2 uses 2. Both predict ${NAME[r.outcome]}.`);
    }
    function finish() {
      ctx.caption("All four reports done. Both trees predict every label. Tree 1 used 4 tests in total; Tree 2 used 8.");
    }
    const nextBtn = ctx.button("Run next report", runNext, { primary: true, role: "run-next" });
    const allBtn = ctx.button("Run all", () => { while (st.next < REPORTS.length) runNext(); }, { role: "run-all" });
    tally();
    ctx.caption("Reports A to D are ready. Predict which tree needs fewer tests, then run them.");
  });

  /* ---------- c04: entropy curve ---------- */

  Deck.widget("w09-entropy", (ctx) => {
    const st = { r: 0 };
    const pR = F.el("p");
    const pU = F.el("p");
    const strip = F.el("div");
    ctx.input.append(
      F.el("h3", { text: "Class mix" }),
      strip,
      F.el("p", { class: "legend", html: `${F.cm("R")}Recheck ${F.cm("U")}Routine` }),
      pR,
      pU,
      F.el("p", { class: "muted", html: "H = −Σ p log<sub>2</sub> p" })
    );

    function draw() {
      ctx.figure.innerHTML = "";
      const phone = ctx.compact();
      // Geometry in stage px (desktop) or for a 320-unit-wide phone column.
      const G = phone
        ? { w: 320, h: 236, x0: 44, x1: 300, y0: 186, y1: 46, tickY: 214, titleY: 24, axisY: 236, fs: 22 }
        : { w: 760, h: 320, x0: 90, x1: 730, y0: 240, y1: 60, tickY: 280, titleY: 34, axisY: 316, fs: 32 };
      const svg = F.canvas(ctx.figure, G.w, G.h, "Binary entropy curve: 0 bits at a pure group, 1 bit at an even mix.");
      const px = (p) => G.x0 + p * (G.x1 - G.x0);
      const py = (h) => G.y0 - h * (G.y0 - G.y1);
      const label = (x, y, str, cls, anchor) =>
        s("text", { x, y, class: cls || null, "text-anchor": anchor || "start", style: `font-size:${G.fs}px`, text: str });
      svg.append(
        s("line", { class: "axis", x1: G.x0, y1: G.y0, x2: G.x1, y2: G.y0 }),
        s("line", { class: "axis", x1: G.x0, y1: G.y0, x2: G.x0, y2: G.y1 - 8 }),
        label(G.x0 + 12, G.titleY, "Entropy (bits)", "muted-text"),
        label(G.x0 - 12, py(1) + G.fs * 0.35, "1", "muted-text", "end"),
        label(G.x0 - 12, py(0) + G.fs * 0.35, "0", "muted-text", "end"),
        label(px(0), G.tickY, "0", "muted-text", "middle"),
        label(px(0.5), G.tickY, "0.5", "muted-text", "middle"),
        label(px(1), G.tickY, "1", "muted-text", "middle"),
        label(px(0.5), G.axisY, "Fraction Recheck", "muted-text", "middle")
      );
      let d = "";
      for (let i = 0; i <= 100; i++) d += `${i ? "L" : "M"}${px(i / 100).toFixed(1)} ${py(F.entropy([i, 100 - i])).toFixed(1)} `;
      svg.appendChild(s("path", { class: "curve", d }));
      const p = st.r / 8;
      const h = F.entropy([st.r, 8 - st.r]);
      svg.append(
        s("line", { class: "guide", x1: px(p), y1: G.y0, x2: px(p), y2: py(h) }),
        s("circle", { class: "dot", cx: px(p), cy: py(h), r: phone ? 7 : 10 }),
        label(G.x1, G.titleY, `H ${h === 0 || h === 1 ? "=" : "≈"} ${F.fmt(h)}`, "result-text", "end")
      );
    }

    const TERMS = {
      0: [["H = −(1 log<sub>2</sub> 1)", "= 0 bits"], "Recheck has p = 0 and contributes 0."],
      2: [["H = −(0.25 log<sub>2</sub> 0.25", "+ 0.75 log<sub>2</sub> 0.75)", "≈ 0.811 bits"], ""],
      4: [["H = −(0.5 log<sub>2</sub> 0.5", "+ 0.5 log<sub>2</sub> 0.5)", "= 1 bit"], ""],
      6: [["H = −(0.75 log<sub>2</sub> 0.75", "+ 0.25 log<sub>2</sub> 0.25)", "≈ 0.811 bits"], ""],
      8: [["H = −(1 log<sub>2</sub> 1)", "= 0 bits"], "Routine has p = 0 and contributes 0."],
    };
    const MSG = {
      0: "0 of 8 Recheck: every report has the same label, so entropy is 0 bits.",
      2: "2 of 8 Recheck: entropy ≈ 0.811 bits.",
      4: "4 of 8 Recheck: an even mix, so entropy is 1 bit, its maximum.",
      6: "6 of 8 Recheck: entropy ≈ 0.811 bits, the same as 2 of 8.",
      8: "8 of 8 Recheck: one label again, so entropy is 0 bits.",
    };
    function render() {
      strip.replaceChildren(F.markStrip(Array.from({ length: 8 }, (_, i) => (i < st.r ? "R" : "U"))));
      pR.innerHTML = `p(Recheck) = ${st.r}/8 = ${F.fmt(st.r / 8, 2)}`;
      pU.innerHTML = `p(Routine) = ${8 - st.r}/8 = ${F.fmt((8 - st.r) / 8, 2)}`;
      draw();
      const [parts, note] = TERMS[st.r];
      ctx.equation(F.eq(parts) + (note ? ` <span class="t op">·</span> <span class="t ask">${note}</span>` : ""));
      ctx.caption(MSG[st.r]);
    }
    segment(ctx, "Recheck out of 8", [0, 2, 4, 6, 8].map((v) => ({ value: v, text: String(v), role: `r-${v}` })), 0, (v) => {
      st.r = v;
      render();
    });
    ctx.onLayout(draw);
    render();
  });

  /* ---------- c05: compare two splits ---------- */

  Deck.widget("w09-split-compare", (ctx) => {
    const svg = stage(ctx, 960, 520, "A parent group of reports A to D above two branch bins, Yes and No.", 30);
    svg.appendChild(s("rect", { class: "parent-box", x: 180, y: 6, width: 600, height: 168, rx: 8 }));
    svg.appendChild(text(480, 36, "Parent: 2 Recheck, 2 Routine · entropy 1 bit", "box-title", "middle"));
    svg.append(
      s("path", { class: "fold", d: "M480 176 L480 214 L240 214 L240 296" }),
      s("path", { class: "fold", d: "M480 214 L720 214 L720 296" })
    );
    const question = text(480, 252, "Choose a question", "rule-name", "middle");
    svg.appendChild(question);
    const bins = [0, 1].map((j) => {
      const g = s("g", { class: "bin" });
      const x = 40 + j * 480;
      g.appendChild(s("rect", { x, y: 300, width: 400, height: 210, rx: 8 }));
      const head = text(x + 200, 334, j ? "No" : "Yes", "box-title", "middle");
      const ent = text(x + 200, 496, "", "bin-entropy", "middle");
      g.append(head, ent);
      g.head = head;
      g.ent = ent;
      g.x = x;
      svg.appendChild(g);
      return g;
    });
    const SPLITS = {
      flag: { name: "Flag", q: "Flag present?", key: "flagged" },
      morning: { name: "Morning shift", q: "Morning shift?", key: "morning" },
    };
    const tags = REPORTS.map((r, i) => {
      const g = F.reportTag(r, 0, 0, { w: 128, h: 104, compact: true });
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", `Report ${r.id}: flagged ${r.flagged ? "yes" : "no"}, morning ${r.morning ? "yes" : "no"}, ${NAME[r.outcome]}. Show where it goes.`);
      g.home = [205 + i * 142, 54];
      place(g, ...g.home);
      g.addEventListener("click", () => traceOne(r));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          traceOne(r);
        }
      });
      svg.appendChild(g);
      return g;
    });
    const st = { split: null, sorted: false };
    function groups() {
      const key = SPLITS[st.split].key;
      return [REPORTS.filter((r) => r[key]), REPORTS.filter((r) => !r[key])];
    }
    function reset() {
      st.sorted = false;
      tags.forEach((g) => place(g, ...g.home));
      bins.forEach((b) => { b.ent.textContent = ""; b.classList.remove("is-target"); });
    }
    function traceOne(r) {
      bins.forEach((b) => b.classList.remove("is-target"));
      if (!st.split) {
        ctx.caption("Choose a question first, then trace a report.");
        return;
      }
      const yes = r[SPLITS[st.split].key];
      bins[yes ? 0 : 1].classList.add("is-target");
      ctx.caption(`Report ${r.id} goes to the ${yes ? "Yes" : "No"} branch under ${SPLITS[st.split].name}.`);
    }
    function sort() {
      if (!st.split) return;
      const gs = groups();
      gs.forEach((grp, j) => {
        grp.forEach((r, k) => place(tags[REPORTS.indexOf(r)], bins[j].x + 52 + k * 168, 356));
        bins[j].ent.textContent = `entropy ${F.fmt(F.entropy([grp.filter((r) => r.outcome === "R").length, grp.filter((r) => r.outcome === "U").length]))}`;
      });
      st.sorted = true;
      const set = (grp) => `{${grp.map((r) => r.id).join(", ")}}`;
      const [a, b] = gs.map((grp) => F.fmt(F.entropy([grp.filter((r) => r.outcome === "R").length, grp.filter((r) => r.outcome === "U").length])));
      ctx.caption(`Split on ${SPLITS[st.split].name}: ${set(gs[0])} entropy ${a} and ${set(gs[1])} entropy ${b}. ${a === "0" ? "Both groups are pure." : "Both groups stay mixed."}`);
    }
    segment(ctx, "Split on", [
      { value: "flag", text: "Flag", role: "split-flag" },
      { value: "morning", text: "Morning shift", role: "split-morning" },
    ], null, (v) => {
      st.split = v;
      reset();
      question.textContent = SPLITS[v].q;
      bins[0].head.textContent = `${SPLITS[v].name}: yes`;
      bins[1].head.textContent = `${SPLITS[v].name}: no`;
      sortBtn.disabled = false;
      ctx.caption(`${SPLITS[v].name} chosen. Predict how mixed each group will be, then sort the reports.`);
    });
    const sortBtn = ctx.button("Sort reports", sort, { primary: true, role: "sort" });
    sortBtn.disabled = true;
    ctx.caption("Parent group: A and B are Recheck, C and D are Routine, so entropy is 1 bit. Choose a question.");
  });

  /* ---------- c06: weight the children ---------- */

  Deck.widget("w09-weighting", (ctx) => {
    const svg = stage(ctx, 960, 480, "Two child groups after a split: 2 Recheck on the left, 2 Recheck and 4 Routine on the right.");
    const H = F.entropy([2, 4]);
    const kids = [
      { name: "Left child", n: 2, tiles: ["R", "R"], h: 0 },
      { name: "Right child", n: 6, tiles: ["R", "R", "U", "U", "U", "U"], h: H },
    ];
    const cards = kids.map((k) => {
      const g = s("g", { class: "child-card" });
      g.rect = s("rect", { y: 40, height: 290, rx: 8 });
      g.title = text(0, 82, k.name, "box-title");
      g.count = text(0, 118, `${k.n} reports`, "tick");
      g.tiles = s("g");
      g.ent = text(0, 268, `entropy ${F.fmt(k.h)}`, "bin-entropy");
      g.share = text(0, 308, "", "share");
      g.append(g.rect, g.title, g.count, g.tiles, g.ent, g.share);
      svg.appendChild(g);
      return g;
    });
    const eq = text(30, 400, "", "equation");
    const note = text(30, 448, "", "tick");
    svg.append(eq, note);

    function layout(weighted) {
      const total = 870;
      const widths = weighted ? [total * 2 / 8, total * 6 / 8] : [total / 2, total / 2];
      let x = 30;
      cards.forEach((g, i) => {
        g.rect.setAttribute("x", x);
        g.rect.setAttribute("width", widths[i]);
        [g.title, g.count, g.ent, g.share].forEach((t) => t.setAttribute("x", x + 20));
        g.tiles.innerHTML = "";
        kids[i].tiles.forEach((k, j) => g.tiles.appendChild(F.tile(k, x + 20 + j * 64, 140, 56)));
        g.share.textContent = weighted ? `share ${kids[i].n}/8` : "counted as ½";
        g.classList.toggle("is-weighted", weighted);
        x += widths[i] + 30;
      });
      if (weighted) {
        eq.textContent = "Weighted: (2/8) × 0 + (6/8) × 0.918 ≈ 0.689 bits";
        note.textContent = "The 6-report child carries three times the weight of the 2-report child.";
        ctx.caption("Weighted by reports: ¼ × 0 + ¾ × 0.918 ≈ 0.689 bits remain after the split.");
      } else {
        eq.textContent = "Equal average: (0 + 0.918) ÷ 2 ≈ 0.459 bits";
        note.textContent = "Equal widths let 2 reports count as much as 6.";
        ctx.caption("Equal average of the two children: (0 + 0.918) ÷ 2 ≈ 0.459 bits. This treats 2 reports like 6.");
      }
    }
    segment(ctx, "Combine the children by", [
      { value: false, text: "Equal average", role: "equal" },
      { value: true, text: "Weight by reports", role: "weighted" },
    ], false, layout);
    layout(false);
  });

  /* ---------- c07: gain ledger ---------- */

  Deck.widget("w09-ledger", (ctx) => {
    const H8 = F.entropy([2, 4]) * 6 / 8;
    const rows = [
      { group: "Reports A–D" },
      { key: "flag", name: "Flag", parent: 1, left: 0 },
      { key: "morning", name: "Morning shift", parent: 1, left: 1 },
      { group: "Eight reports (slide 6)" },
      { key: "eight", name: "Split from slide 6", parent: 1, left: H8 },
    ];
    const table = F.el("table", { class: "ledger" });
    table.appendChild(F.el("thead", {}, [F.el("tr", {}, ["Candidate", "Parent", "Weighted children", "Gain"].map((h) => F.el("th", { scope: "col", text: h })))]));
    const body = F.el("tbody");
    const gains = {};
    rows.forEach((r) => {
      if (r.group) {
        body.appendChild(F.el("tr", { class: "ledger-group" }, [F.el("th", { colspan: "4", scope: "colgroup", text: r.group })]));
        return;
      }
      const gain = F.el("td", { class: "gain", "data-gain": r.key, text: "?" });
      gains[r.key] = { cell: gain, value: r.parent - r.left };
      body.appendChild(F.el("tr", { "data-row": r.key }, [
        F.el("th", { scope: "row", text: r.name }),
        F.el("td", { text: F.fmt(r.parent) }),
        F.el("td", { text: F.fmt(r.left) }),
        gain,
      ]));
    });
    table.appendChild(body);
    ctx.figure.appendChild(table);
    ctx.figure.appendChild(F.el("p", { class: "ledger-note", text: "Gain = parent − weighted children. Compare rows that share a parent." }));
    ctx.caption("Gains are hidden. Predict which candidate removes more uncertainty, then subtract.");
    const btn = ctx.button("Subtract", () => {
      Object.values(gains).forEach((g) => { g.cell.textContent = F.fmt(g.value); });
      const chosen = table.querySelector('[data-row="flag"]');
      chosen.classList.add("is-chosen");
      chosen.querySelector("th").appendChild(F.el("span", { class: "chosen-badge", text: " · chosen" }));
      btn.disabled = true;
      ctx.caption("Flag gains 1 bit and Morning shift gains 0, so choose Flag. The eight-report split gains about 0.311 bits; compare it only with other splits of those eight reports.");
    }, { primary: true, role: "subtract" });
  });

  /* ---------- c08: grow only where needed ---------- */

  Deck.widget("w09-grow", (ctx) => {
    const svg = stage(ctx, 960, 500, "A depth-1 tree: Flag present at the root, a pure Recheck leaf on the left and a mixed child of 2 Recheck and 4 Routine on the right.");
    const root = node(360, 20, 260, 70, "Flag present?", "test");
    const left = node(60, 180, 260, 70, "Recheck (2)", "leaf", "R");
    svg.append(edge(root.box.bottom, left.box.top, "Yes", "left"));
    const rightEdge = edge(root.box.bottom, [700, 170], "No", "right");
    svg.append(rightEdge, root, left);
    svg.appendChild(text(190, 280, "pure", "role-tag", "middle"));
    const right = s("g");
    svg.appendChild(right);

    function mixed() {
      right.innerHTML = "";
      right.appendChild(s("rect", { class: "parent-box", x: 520, y: 170, width: 360, height: 130, rx: 8 }));
      right.appendChild(text(700, 202, "2 Recheck, 4 Routine", "box-title", "middle"));
      ["R", "R", "U", "U", "U", "U"].forEach((k, i) => right.appendChild(F.tile(k, 538 + i * 56, 220, 48)));
      right.appendChild(text(700, 330, "still mixed: entropy 0.918", "role-tag", "middle"));
    }
    function expand() {
      right.innerHTML = "";
      const t = node(560, 170, 280, 70, "Reading high?", "test");
      const a = node(470, 360, 220, 70, "Recheck (2)", "leaf", "R");
      const b = node(720, 360, 220, 70, "Routine (4)", "leaf", "U");
      right.append(edge(t.box.bottom, a.box.top, "Yes", "left"), edge(t.box.bottom, b.box.top, "No", "right"), t, a, b);
      right.appendChild(text(700, 470, "both leaves pure", "role-tag", "middle"));
      ctx.caption("Expanded: within the right child only, a high reading separates the 2 Recheck from the 4 Routine, giving two pure leaves.");
    }
    function stop() {
      right.innerHTML = "";
      const leaf = node(560, 170, 280, 70, "Routine (4 of 6)", "leaf", "U");
      right.appendChild(leaf);
      ["R", "R", "U", "U", "U", "U"].forEach((k, i) => right.appendChild(F.tile(k, 556 + i * 50, 270, 44)));
      right.appendChild(text(700, 360, "2 Recheck reports misclassified", "role-tag", "middle"));
      ctx.caption("Stopped at depth 1: the right child becomes a Routine leaf by majority, 4 of 6, and misclassifies its 2 Recheck training reports.");
    }
    segment(ctx, "Right child", [
      { value: "expand", text: "Expand right child", role: "expand" },
      { value: "stop", text: "Stop at depth 1", role: "stop" },
    ], null, (v) => (v === "expand" ? expand() : stop()));
    mixed();
    ctx.caption("The left child is pure. The right child holds 2 Recheck and 4 Routine. Expand it, or stop here?");
  });

  /* ---------- c09: gain ratio ---------- */

  Deck.widget("w09-gain-ratio", (ctx) => {
    const svg = stage(ctx, 960, 520, "Two splits of reports A to D: Flag makes two branches of two; sample ID makes four branches of one.");
    svg.appendChild(s("line", { class: "divider", x1: 400, y1: 10, x2: 400, y2: 500 }));
    function split(x0, title, branches, bw) {
      svg.appendChild(text(x0, 34, title, "tree-name"));
      const cx = x0 + (branches.length * (bw + 16) - 16) / 2;
      svg.appendChild(s("rect", { class: "parent-box", x: cx - 100, y: 56, width: 200, height: 56, rx: 8 }));
      svg.appendChild(text(cx, 94, "A, B, C, D", "box-title", "middle"));
      branches.forEach((br, i) => {
        const bx = x0 + i * (bw + 16);
        svg.appendChild(s("line", { class: "fold", x1: cx, y1: 112, x2: bx + bw / 2, y2: 190 }));
        svg.appendChild(s("rect", { class: "branch-box", x: bx, y: 190, width: bw, height: 96, rx: 8 }));
        svg.appendChild(text(bx + bw / 2, 222, br.label, "edge-label", "middle"));
        br.ids.forEach((id, j) => {
          const r = REPORTS.find((q) => q.id === id);
          const mx = bx + bw / 2 + (j - (br.ids.length - 1) / 2) * 56;
          svg.appendChild(F.marker(r.outcome, mx - 14, 258, 11));
          svg.appendChild(text(mx + 4, 268, id, "box-title"));
        });
      });
    }
    split(20, "Split on Flag", [{ label: "Yes", ids: ["A", "B"] }, { label: "No", ids: ["C", "D"] }], 170);
    split(430, "Split on ID", ["A", "B", "C", "D"].map((id) => ({ label: id, ids: [id] })), 118);
    function metrics(x, rows) {
      return rows.map((r, i) => {
        const t = text(x, 340 + i * 42, r, i ? "tick" : "box-title");
        svg.appendChild(t);
        return t;
      });
    }
    const left = metrics(20, ["Information gain: 1 bit", "Split information: 1 bit", "Gain ratio: 1 ÷ 1 = 1"]);
    const right = metrics(430, ["Information gain: 1 bit", "Split information: 2 bits", "Gain ratio: 1 ÷ 2 = ½"]);
    [left[1], left[2], right[1], right[2]].forEach((t) => show(t, false));
    const eLeft = text(20, 480, "New report E (no flag): No branch", "band-text c-routine");
    const eRight = text(430, 480, "New report E: no branch for ID E", "band-text c-recheck");
    [eLeft, eRight].forEach((t) => { show(t, false); svg.appendChild(t); });
    ctx.caption("Both splits leave pure branches, so both gain 1 bit. Which should a tree prefer?");
    const info = ctx.button("Reveal branch-size entropy", () => {
      [left[1], left[2], right[1], right[2]].forEach((t) => show(t, true));
      left[2].setAttribute("class", "result-word");
      right[2].setAttribute("class", "box-title");
      info.disabled = true;
      ctx.caption("Split information: Flag 1 bit, ID 2 bits. Gain ratio: Flag 1 ÷ 1 = 1, ID 1 ÷ 2 = ½. Gain ratio prefers Flag.");
    }, { primary: true, role: "split-info" });
    const routeBtn = ctx.button("Route new report E", () => {
      show(eLeft, true);
      show(eRight, true);
      routeBtn.disabled = true;
      ctx.caption("New report E has no flag, so the Flag split sends it down the No branch. The ID split has no branch for E, so it cannot predict.");
    }, { role: "route-e" });
  });

  /* ---------- c10: Gini beside entropy ---------- */

  Deck.widget("w09-gini", (ctx) => {
    const svg = stage(ctx, 960, 500, "Two stacked plots over the share of Recheck: entropy from 0 to 1 bit on top, Gini impurity from 0 to 0.5 below.");
    const X0 = 150, W = 740;
    const px = (p) => X0 + p * W;
    const plots = [
      { name: "Entropy (bits)", top: 30, h: 170, max: 1, f: (p) => F.entropy([p, 1 - p]), ticks: [0, 0.5, 1] },
      { name: "Gini impurity", top: 270, h: 170, max: 0.5, f: (p) => F.gini([p, 1 - p]), ticks: [0, 0.25, 0.5] },
    ];
    plots.forEach((pl) => {
      const y0 = pl.top + pl.h;
      const py = (v) => y0 - (v / pl.max) * pl.h;
      svg.append(
        s("line", { class: "axis", x1: X0, y1: y0, x2: X0 + W, y2: y0 }),
        s("line", { class: "axis", x1: X0, y1: y0, x2: X0, y2: pl.top - 6 }),
        text(X0 + 12, pl.top + 4, pl.name, "axis-title")
      );
      pl.ticks.forEach((t) => svg.appendChild(text(X0 - 12, py(t) + 8, String(t), "tick", "end")));
      let d = "";
      for (let i = 0; i <= 100; i++) d += `${i ? "L" : "M"}${px(i / 100).toFixed(1)} ${py(pl.f(i / 100)).toFixed(1)} `;
      svg.appendChild(s("path", { class: "curve", d }));
      pl.dot = s("circle", { class: "dot", r: 9 });
      pl.read = text(0, 0, "", "readout-svg");
      pl.py = py;
      svg.append(pl.dot, pl.read);
    });
    [0, 0.25, 0.5, 0.75, 1].forEach((t) => svg.appendChild(text(px(t), 476, `${t * 100}%`, "tick", "middle")));
    svg.appendChild(text(X0 + W, 500, "Share of Recheck", "axis-title", "end"));
    const cursor = s("line", { class: "guide", y1: 24, y2: 446 });
    svg.insertBefore(cursor, svg.firstChild);
    const msg = {
      0: "0% Recheck: a pure node. Entropy 0 and Gini 0.",
      25: "25% Recheck: entropy ≈ 0.811 bits, Gini 0.375.",
      50: "50% Recheck: both at their maximum, entropy 1 bit and Gini 0.5.",
      75: "75% Recheck: entropy ≈ 0.811 bits, Gini 0.375.",
      100: "100% Recheck: pure again, so both are 0.",
    };
    function set(pct) {
      const p = pct / 100;
      cursor.setAttribute("x1", px(p));
      cursor.setAttribute("x2", px(p));
      plots.forEach((pl) => {
        const v = pl.f(p);
        pl.dot.setAttribute("cx", px(p));
        pl.dot.setAttribute("cy", pl.py(v));
        pl.read.textContent = F.fmt(v);
        pl.read.setAttribute("x", Math.min(px(p) + 16, X0 + W - 90));
        pl.read.setAttribute("y", Math.max(pl.py(v) - 14, pl.top + 30));
      });
      ctx.caption(msg[pct]);
    }
    segment(ctx, "Share of Recheck", [0, 25, 50, 75, 100].map((v) => ({ value: v, text: `${v}%`, role: `p-${v}` })), 0, set);
    set(0);
  });

  /* ---------- c11: depth and pruning ---------- */

  Deck.widget("w09-depth", (ctx) => {
    const svg = stage(ctx, 960, 500, "Bar chart of training and validation accuracy for trees of depth 1, 2 and 4, beside a small tree diagram for pruning.");
    const DATA = [{ d: 1, train: 75, val: 70 }, { d: 2, train: 90, val: 85 }, { d: 4, train: 100, val: 65 }];
    const Y0 = 420, H = 330, X0 = 70;
    const py = (v) => Y0 - (v / 100) * H;
    svg.append(s("line", { class: "axis", x1: X0, y1: Y0, x2: 560, y2: Y0 }), text(X0, 40, "Accuracy (%)", "axis-title"));
    [0, 50, 100].forEach((t) => svg.appendChild(text(X0 - 10, py(t) + 8, String(t), "tick", "end")));
    const vals = [];
    DATA.forEach((r, i) => {
      const x = X0 + 30 + i * 160;
      svg.appendChild(s("rect", { class: "bar-train", x, y: py(r.train), width: 56, height: (r.train / 100) * H }));
      svg.appendChild(text(x + 28, py(r.train) - 10, `${r.train}%`, "tick", "middle"));
      const cover = s("rect", { class: "bar-cover", x: x + 62, y: py(100), width: 56, height: H });
      const bar = s("rect", { class: "bar-val", x: x + 62, y: py(r.val), width: 56, height: (r.val / 100) * H });
      const lab = text(x + 90, py(r.val) - 10, `${r.val}%`, "tick", "middle");
      const q = text(x + 90, py(50), "?", "mark-unknown", "middle");
      show(bar, false);
      show(lab, false);
      svg.append(cover, bar, lab, q);
      vals.push({ cover, bar, lab, q, r });
      svg.appendChild(text(x + 59, Y0 + 34, `depth ${r.d}`, "tick", "middle"));
    });
    svg.append(
      s("rect", { class: "bar-train", x: 300, y: 20, width: 24, height: 24 }), text(332, 40, "training", "tick"),
      s("rect", { class: "bar-val", x: 430, y: 20, width: 24, height: 24 }), text(462, 40, "validation", "tick")
    );
    const keep = text(X0 + 30 + 160 + 59, Y0 + 70, "", "result-word", "middle");
    svg.appendChild(keep);

    // Pruning schematic: a depth-4 tree drawn as levels of nodes.
    svg.appendChild(s("line", { class: "divider", x1: 600, y1: 20, x2: 600, y2: 490 }));
    const tree = s("g");
    svg.appendChild(tree);
    // A lopsided depth-4 tree: [level, x, parent index].
    const LEVEL_Y = [70, 150, 230, 310, 390];
    const NODES = [
      [0, 780, -1], [1, 700, 0], [1, 860, 0],
      [2, 650, 1], [2, 750, 1], [2, 810, 2], [2, 910, 2],
      [3, 620, 3], [3, 680, 3], [3, 880, 6], [3, 940, 6],
      [4, 650, 8], [4, 710, 8], [4, 860, 9], [4, 910, 9],
    ];
    function drawTree(mode) {
      tree.innerHTML = "";
      const title = mode === "pre" ? "Pre-pruning" : mode === "post" ? "Post-pruning" : "Full tree, depth 4";
      tree.appendChild(text(780, 34, title, "tree-name", "middle"));
      NODES.forEach(([lvl, x, parent]) => {
        const cut = lvl > 2;
        if (mode === "pre" && cut) return;
        const cls = mode === "post" && cut ? "prune-cut" : "prune-node";
        if (parent >= 0) {
          const [plvl, px2] = NODES[parent];
          tree.appendChild(s("line", { class: cls === "prune-cut" ? "prune-cut-line" : "prune-line", x1: px2, y1: LEVEL_Y[plvl], x2: x, y2: LEVEL_Y[lvl] }));
        }
        tree.appendChild(s("circle", { class: cls, cx: x, cy: LEVEL_Y[lvl], r: 11 }));
      });
      if (mode === "pre") {
        tree.appendChild(s("line", { class: "guide", x1: 610, x2: 950, y1: 270, y2: 270 }));
        tree.appendChild(text(780, 310, "growth stops at depth 2", "role-tag", "middle"));
      }
      if (mode === "post") tree.appendChild(text(780, 450, "branches below depth 2 removed", "role-tag", "middle"));
    }
    drawTree(null);
    ctx.caption("Training accuracy rises with depth: 75%, 90%, 100%. Validation scores are covered. Which depth will hold up on new reports?");
    const reveal = ctx.button("Reveal validation", () => {
      vals.forEach((v) => { show(v.cover, false); show(v.q, false); show(v.bar, true); show(v.lab, true); });
      keep.textContent = "keep depth 2";
      reveal.disabled = true;
      ctx.caption("Validation: depth 1 scores 70%, depth 2 scores 85%, depth 4 scores 65%. Keep depth 2.");
    }, { primary: true, role: "reveal" });
    segment(ctx, "Pruning", [
      { value: "pre", text: "Pre-pruning", role: "pre" },
      { value: "post", text: "Post-pruning", role: "post" },
    ], null, (v) => {
      drawTree(v);
      ctx.caption(v === "pre"
        ? "Pre-pruning: growth stops at depth 2 while the tree is being built."
        : "Post-pruning: the full tree grows first, then branches below depth 2 that do not help on validation data are removed.");
    });
  });

  /* ---------- c12: a fitted tree as a small program ---------- */

  Deck.widget("w09-program", (ctx) => {
    const flow = F.el("ol", { class: "workflow", "aria-label": "Lecture demo workflow" }, [
      F.el("li", { text: "4 Iris measurements + species" }),
      F.el("li", { text: "fit a tree" }),
      F.el("li", { text: "inspect thresholds and class counts" }),
    ]);
    const code = F.el("pre", { class: "code-block", "aria-label": "Python rule" });
    const lines = [
      "def classify(flagged, reading):",
      "    if flagged or reading > 5:",
      '        return "Recheck"',
      '    return "Routine"',
    ].map((l) => {
      const span = F.el("span", { class: "code-line", text: l });
      code.appendChild(span);
      return span;
    });
    const INPUTS = [[true, 2], [false, 5], [false, 6]];
    const table = F.el("table", { class: "ledger trace" });
    table.appendChild(F.el("thead", {}, [F.el("tr", {}, ["Input", "flagged", "reading > 5", "Output"].map((h) => F.el("th", { scope: "col", text: h })))]));
    const tbody = F.el("tbody");
    const cells = INPUTS.map(([f, r]) => {
      const row = F.el("tr", {}, [F.el("th", { scope: "row", text: `(${f ? "True" : "False"}, ${r})` }), F.el("td", { text: "?" }), F.el("td", { text: "?" }), F.el("td", { text: "?" })]);
      tbody.appendChild(row);
      return row;
    });
    table.appendChild(tbody);
    const grid = F.el("div", { class: "program-grid" }, [code, table]);
    ctx.figure.append(F.el("p", { class: "workflow-label", text: "Lecture demo (Python, Iris flowers)" }), flow, F.el("p", { class: "workflow-label", text: "A tree written as a rule" }), grid);
    const outs = [];
    let i = 0;
    function step() {
      if (i >= INPUTS.length) return;
      const [f, r] = INPUTS[i];
      const big = r > 5;
      const out = f || big ? "Recheck" : "Routine";
      const tds = cells[i].querySelectorAll("td");
      tds[0].textContent = f ? "True" : "False";
      tds[1].textContent = f ? "not needed" : big ? "True" : "False";
      tds[2].textContent = out;
      tds[2].className = out === "Recheck" ? "c-recheck-text" : "c-routine-text";
      lines.forEach((l) => l.classList.remove("is-active"));
      lines[1].classList.add("is-active");
      lines[out === "Recheck" ? 2 : 3].classList.add("is-active");
      cells.forEach((c, k) => c.classList.toggle("is-current", k === i));
      outs.push(out);
      i += 1;
      const why = f
        ? "flagged is True, so the condition is true without checking the reading"
        : big ? `flagged is False but ${r} > 5 is True` : `flagged is False and ${r} > 5 is False`;
      let msg = `(${f ? "True" : "False"}, ${r}): ${why}, so the output is ${out}.`;
      if (i === INPUTS.length) {
        msg += ` Outputs: ${outs.join(", ")}.`;
        nextBtn.disabled = allBtn.disabled = true;
      }
      ctx.caption(msg);
    }
    const nextBtn = ctx.button("Next input", step, { primary: true, role: "next-input" });
    const allBtn = ctx.button("Show all", () => { while (i < INPUTS.length) step(); }, { role: "show-all" });
    ctx.caption("Predict the outputs for (True, 2), (False, 5) and (False, 6), then step through.");
  });

  /* ---------- summary ---------- */

  Deck.widget("w09-summary-art", (ctx) => {
    const svg = stage(ctx, 960, 500, "Recap. Training: Flag gains 1 bit, so choose Flag. Prediction: report B is flagged, so Recheck. Validation: depth 2 scores 85 percent, depth 4 scores 65 percent.");
    function box(x, y, w, label, cls) {
      const g = s("g", { class: `strip-box ${cls || ""}` });
      g.append(s("rect", { x, y, width: w, height: 70, rx: 8 }), text(x + w / 2, y + 45, label, "box-title", "middle"));
      svg.appendChild(g);
      return [x, y, w];
    }
    function arrow(x1, x2, y) {
      svg.appendChild(s("path", { class: "arrow", d: `M${x1} ${y} H${x2 - 14} M${x2 - 24} ${y - 10} L${x2 - 8} ${y} L${x2 - 24} ${y + 10}` }));
    }
    svg.appendChild(text(20, 70, "Training", "strip-name"));
    box(180, 30, 430, "Flag gains 1 bit, Morning 0 bits");
    arrow(615, 680, 65);
    box(680, 30, 260, "choose Flag", "is-result");
    svg.appendChild(s("path", { class: "fold", d: "M810 104 V150 H350 V180" }));
    svg.appendChild(text(580, 140, "becomes the root question", "edge-label", "middle"));
    svg.appendChild(text(20, 225, "Prediction", "strip-name"));
    box(180, 185, 240, "Report B: flagged");
    arrow(425, 480, 220);
    box(480, 185, 240, "Flag present? Yes");
    arrow(725, 780, 220);
    const leaf = s("g", { class: "node leaf is-visited" });
    leaf.append(s("rect", { x: 780, y: 185, width: 160, height: 70, rx: 35 }), F.marker("R", 812, 220, 13), text(834, 230, "Recheck", "leaf-word c-recheck"));
    svg.appendChild(leaf);
    svg.appendChild(text(20, 345, "Validation", "strip-name"));
    [["Depth 2", 0.85, "85%", "bar-keep"], ["Depth 4", 0.65, "65%", "bar-drop"]].forEach(([label, v, pct, cls], i) => {
      const y = 305 + i * 70;
      svg.appendChild(text(180, y + 36, label, "tick"));
      svg.appendChild(s("rect", { class: cls, x: 300, y: y + 8, width: v * 520, height: 40, rx: 4 }));
      svg.appendChild(text(310 + v * 520, y + 38, pct, "box-title"));
    });
    svg.appendChild(text(940, 470, "keep depth 2", "result-word", "end"));
  });
})();
