/* Week 9 widgets: decision trees, laid out as worked examples
   (docs/ux-ui/selected-design.md). Content: docs/html-slide-spec/week-09.md.
   All reports, readings and scores are synthetic teaching data.

   Each widget keeps its own state and renders inputs, figure, equation and
   takeaway from it. Figures are drawn at natural stage size on desktop
   (1 SVG unit = 1 stage px, labels 32 px) and redrawn for a 320-unit phone
   column (labels 22 px) when ctx.compact() is true. */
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
  const yn = (v) => (v ? "yes" : "no");

  /* ---------- helpers ---------- */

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

  /* SVG text at an explicit size in user units. */
  function T(x, y, str, fs, cls, anchor) {
    return s("text", { x, y, class: cls || null, "text-anchor": anchor || "start", style: `font-size:${fs}px`, text: str });
  }

  /* A test node (rectangle), a leaf (pill with its class mark) or a plain box. */
  function node(x, y, w, h, label, kind, k, fs) {
    const g = s("g", { class: `node ${kind}${k ? " c-" + k : ""}` });
    g.appendChild(s("rect", { x, y, width: w, height: h, rx: kind === "leaf" ? h / 2 : 8 }));
    const cy = y + h / 2;
    if (kind === "leaf" && k) {
      const mr = fs * 0.36;
      const tw = label ? label.length * fs * 0.37 : 0;
      const total = mr * 2 + (label ? 10 + tw : 0);
      const start = x + (w - total) / 2;
      g.appendChild(F.marker(k, start + mr, cy, mr));
      if (label) g.appendChild(T(start + mr * 2 + 10, cy + fs * 0.34, label, fs, k === "R" ? "c-recheck bold" : "c-routine bold"));
    } else {
      g.appendChild(T(x + w / 2, cy + fs * 0.34, label, fs, kind === "test" ? "bold" : null, "middle"));
    }
    g.box = { x, y, w, h, top: [x + w / 2, y], bottom: [x + w / 2, y + h] };
    return g;
  }

  function edge(from, to, label, side, fs) {
    const g = s("g", { class: "edge" });
    g.appendChild(s("line", { x1: from[0], y1: from[1], x2: to[0], y2: to[1] }));
    if (label) {
      const dx = to[0] - from[0];
      const dy = to[1] - from[1];
      const len = Math.hypot(dx, dy) || 1;
      const [nx, ny] = side === "left" ? [-dy / len, dx / len] : [dy / len, -dx / len];
      const off = fs * 0.55;
      const mx = (from[0] + to[0]) / 2 + nx * off;
      const my = (from[1] + to[1]) / 2 + ny * off + fs * 0.3;
      g.appendChild(T(mx, my, label, fs, "edge-label", side === "left" ? "end" : "start"));
    }
    return g;
  }

  const ask = (text) => `<span class="ask">${text}</span>`;
  const res = (text) => `<span class="t res">${text}</span>`;

  /* ---------- title ---------- */

  Deck.widget("w09-title-art", (ctx) => {
    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const W = P ? 320 : 820;
      const H = P ? 296 : 330;
      const fs = P ? 22 : 32;
      const svg = F.canvas(ctx.figure, W, H, "Reports A to D above two folded ways to sort them: by sensor flag and by morning shift.");
      const tw = P ? 66 : 150;
      const th = P ? 64 : 100;
      const gap = P ? 12 : 35;
      const x0 = (W - (4 * tw + 3 * gap)) / 2;
      REPORTS.forEach((r, i) => {
        const x = x0 + i * (tw + gap);
        const g = s("g", { class: "node box" });
        g.appendChild(s("rect", { x, y: 0, width: tw, height: th, rx: 8 }));
        g.appendChild(T(x + tw / 2, P ? 28 : 44, r.id, P ? 26 : 40, "bold", "middle"));
        if (P) g.appendChild(F.marker(r.outcome, x + tw / 2, 48, 9));
        else {
          g.appendChild(F.marker(r.outcome, x + 28, 74, 11));
          g.appendChild(T(x + 46, 84, NAME[r.outcome], fs, r.outcome === "R" ? "c-recheck" : "c-routine"));
        }
        svg.appendChild(g);
      });
      let y = th + 8;
      if (P) {
        svg.append(F.marker("R", 66, 84, 8), T(80, 92, "Recheck", fs), F.marker("U", 186, 84, 8), T(200, 92, "Routine", fs));
        y = 100;
      }
      const ruleY = P ? 150 : 196;
      const binTop = P ? 166 : 218;
      const binH = P ? 120 : 110;
      const binW = P ? 66 : 140;
      [["Sensor flag", W * 0.25], ["Morning shift", W * 0.75]].forEach(([label, cx]) => {
        svg.appendChild(s("path", { class: "edge-path", d: `M${W / 2} ${y} C ${W / 2} ${y + 30}, ${cx} ${y + 10}, ${cx} ${ruleY - fs}`, fill: "none", stroke: "#8f8aa8", "stroke-width": 3 }));
        svg.appendChild(T(cx, ruleY, label, fs, "bold", "middle"));
        [0, 1].forEach((j) => {
          const bx = cx + (j ? 6 : -6 - binW);
          const g = s("g", { class: "bin" });
          g.appendChild(s("rect", { x: bx, y: binTop, width: binW, height: binH, rx: 8 }));
          g.appendChild(T(bx + binW / 2, binTop + binH * 0.48, "?", P ? 26 : 40, "mark-unknown", "middle"));
          g.appendChild(T(bx + binW / 2, binTop + binH - (P ? 14 : 14), j ? "No" : "Yes", fs, "muted-text", "middle"));
          svg.appendChild(g);
        });
      });
    }
    ctx.onLayout(draw);
    draw();
  });

  /* ---------- c01: inputs and label ---------- */

  Deck.widget("w09-anatomy", (ctx) => {
    const plain = [
      F.el("p", { html: "<strong>ID</strong>: names the report" }),
      F.el("p", { html: "<strong>Flagged, Morning</strong>: what was measured" }),
      F.el("p", { html: "<strong>Outcome</strong>: what happened" }),
    ];
    const split = [
      F.el("p", { "data-band": "inputs", html: "<strong>Inputs (features)</strong>: Flagged, Morning" }),
      F.el("p", { "data-band": "label", html: "<strong>Label</strong>: Outcome, Recheck or Routine" }),
      F.el("p", { class: "muted", text: "The ID only identifies a report." }),
    ];
    ctx.input.append(F.el("h3", { text: "What a report holds" }), ...plain, ...split);

    const table = F.el("table", { class: "data-table compact" });
    const head = ["ID", "Flagged", "Morning", "Outcome"].map((h) => F.el("th", { scope: "col", text: h }));
    table.appendChild(F.el("thead", {}, [F.el("tr", {}, head)]));
    const body = F.el("tbody");
    const cells = [];
    REPORTS.concat([REPORT_E]).forEach((r) => {
      const row = [
        F.el("th", { scope: "row", text: r.id }),
        F.el("td", { text: yn(r.flagged) }),
        F.el("td", { text: yn(r.morning) }),
        F.el("td", { html: r.outcome ? `${F.cm(r.outcome)}<span class="w-${r.outcome}">${NAME[r.outcome]}</span>` : `${F.cm("Q")}unknown` }),
      ];
      cells.push(row);
      body.appendChild(F.el("tr", {}, row));
    });
    table.appendChild(body);
    ctx.figure.appendChild(table);

    let on = false;
    function render() {
      plain.forEach((p) => { p.hidden = on; });
      split.forEach((p) => { p.hidden = !on; });
      [head, ...cells].forEach((row) => {
        row[1].classList.toggle("is-input", on);
        row[2].classList.toggle("is-input", on);
        row[3].classList.toggle("is-label", on);
      });
      if (on) {
        ctx.equation(F.eq(["Inputs: Flagged, Morning", "→", "Label: Outcome", "·", "Report E: inputs known, label to predict"]));
        ctx.caption("Inputs: flagged and morning shift. Label: the outcome, Recheck or Routine.");
      } else {
        ctx.equation(ask("Which columns can the tree learn from, and which one must it predict?"));
        ctx.caption("Five reports. A to D have known outcomes; E’s outcome is still unknown.");
      }
    }
    const btn = ctx.button("Separate inputs and label", () => {
      on = !on;
      btn.setAttribute("aria-pressed", String(on));
      render();
    }, { primary: true, pressed: false, role: "separate" });
    render();
  });

  /* ---------- c02: follow one report ---------- */

  Deck.widget("w09-route", (ctx) => {
    const st = { flag: false, reading: 5, step: 0 };
    const pFlag = F.el("p");
    const pRead = F.el("p");
    const pTest = F.el("p", { class: "muted" });
    ctx.input.append(F.el("h3", { text: "Input report" }), pFlag, pRead, pTest);

    function path() {
      if (st.flag) return [{ k: "root", a: "Yes" }, { k: "leafA", leaf: "Recheck" }];
      const up = st.reading > 5;
      return [{ k: "root", a: "No" }, { k: "inner", a: up ? "Yes" : "No" }, { k: up ? "leafB" : "leafC", leaf: up ? "Recheck" : "Routine" }];
    }

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 232, root: [70, 0, 180, 46], leafA: [0, 92, 132, 46], inner: [150, 92, 170, 46], leafB: [118, 186, 98, 46], leafC: [222, 186, 98, 46] }
        : { W: 840, H: 300, root: [290, 0, 260, 62], leafA: [40, 120, 220, 62], inner: [470, 120, 280, 62], leafB: [400, 238, 200, 62], leafC: [630, 238, 200, 62] };
      const svg = F.canvas(ctx.figure, L.W, L.H, "Tree: the root asks Flag present. Yes leads to Recheck. No leads to Reading greater than 5, whose Yes leads to Recheck and No to Routine.");
      const n = {
        root: node(...L.root, "Flag present?", "test", null, fs),
        leafA: node(...L.leafA, "Recheck", "leaf", "R", fs),
        inner: node(...L.inner, "Reading > 5?", "test", null, fs),
        leafB: node(...L.leafB, "Recheck", "leaf", "R", fs),
        leafC: node(...L.leafC, "Routine", "leaf", "U", fs),
      };
      const e = {
        rootYes: edge(n.root.box.bottom, n.leafA.box.top, "Yes", "left", fs),
        rootNo: edge(n.root.box.bottom, n.inner.box.top, "No", "right", fs),
        innerYes: edge(n.inner.box.bottom, n.leafB.box.top, "Yes", "left", fs),
        innerNo: edge(n.inner.box.bottom, n.leafC.box.top, "No", "right", fs),
      };
      svg.append(...Object.values(e), ...Object.values(n));
      const p = path();
      p.slice(0, st.step).forEach((stepInfo, i) => {
        n[stepInfo.k].classList.add("is-visited");
        if (i === st.step - 1) n[stepInfo.k].classList.add("is-current");
        if (stepInfo.a && i < st.step - 1) {
          const which = stepInfo.k === "root" ? (stepInfo.a === "Yes" ? "rootYes" : "rootNo") : stepInfo.a === "Yes" ? "innerYes" : "innerNo";
          e[which].classList.add("is-taken");
        }
      });
    }

    function render() {
      pFlag.textContent = `Flag present: ${st.flag ? "Yes" : "No"}`;
      pRead.textContent = `Reading: ${st.reading}`;
      pTest.textContent = st.flag ? "The flag decides at the root; the reading is not needed." : `Strict test: ${st.reading} > 5 is ${st.reading > 5 ? "true" : "false"}.`;
      readingOut.textContent = String(st.reading);
      draw();
      const p = path();
      stepBtn.disabled = st.step >= p.length;
      if (st.step === 0) {
        ctx.equation(ask("Press Step to start at the root."));
        ctx.caption(`Report: ${st.flag ? "flagged" : "no flag"}, reading ${st.reading}. Press Step to start at the root.`);
        return;
      }
      const parts = [];
      p.slice(0, st.step).forEach((x) => {
        if (x.k === "root") parts.push("Root “Flag present?”", `→ ${x.a}`);
        else if (x.k === "inner") parts.push("→ internal node “Reading > 5?”", `→ ${x.a}`);
        else parts.push(`→ leaf: ${x.leaf}`);
      });
      ctx.equation(F.eq(parts));
      const last = p[st.step - 1];
      if (last.leaf) ctx.caption(`Leaf: ${last.leaf}. Path: ${p.filter((x) => x.a).map((x) => x.a).join(", then ")}.`);
      else if (last.k === "root") ctx.caption(`Root node: “Flag present?” ${last.a}, so the report takes the ${last.a} branch.`);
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
    ctx.onLayout(draw);
    render();
  });

  /* ---------- c03: two trees, same records ---------- */

  Deck.widget("w09-two-trees", (ctx) => {
    const st = { next: 0 };
    const rows = REPORTS.map((r) => F.el("div", { class: "report-row", html: `${F.cm(r.outcome)}<span class="rid">${r.id}</span><span>flag ${yn(r.flagged)}, morning ${yn(r.morning)}</span>` }));
    ctx.input.append(F.el("h3", { text: "Reports A to D" }), F.el("div", { class: "report-list" }, rows));

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? {
            W: 320, H: 420, t1: [0, 22], t2: [0, 186],
            r1: [110, 32, 100, 40], l1: [[20, 104, 130, 40], [170, 104, 130, 40]],
            r2: [100, 198, 120, 40], m: [[20, 272, 110, 40], [190, 272, 110, 40]],
            l2: [[0, 346, 72, 40], [80, 346, 72, 40], [168, 346, 72, 40], [248, 346, 72, 40]],
          }
        : {
            W: 960, H: 304, t1: [0, 30], t2: [385, 30],
            r1: [95, 44, 150, 56], l1: [[0, 146, 165, 56], [180, 146, 165, 56]],
            r2: [580, 44, 190, 56], m: [[449, 146, 150, 56], [754, 146, 150, 56]],
            l2: [[382, 248, 136, 56], [524, 248, 136, 56], [686, 248, 136, 56], [826, 248, 134, 56]],
          };
      const svg = F.canvas(ctx.figure, L.W, L.H, "Tree 1 tests Flag only. Tree 2 tests Morning shift, then Flag in both branches.");
      svg.append(T(...L.t1, "Tree 1", fs, "muted-text bold"), T(...L.t2, "Tree 2", fs, "muted-text bold"));
      if (!P) svg.appendChild(s("line", { x1: 362, y1: 10, x2: 362, y2: 300, stroke: "#dcd8e8", "stroke-width": 3 }));
      const leafLabel = (k) => (P ? "" : NAME[k]);
      const t1 = node(...L.r1, "Flag?", "test", null, fs);
      const t1R = node(...L.l1[0], leafLabel("R"), "leaf", "R", fs);
      const t1U = node(...L.l1[1], leafLabel("U"), "leaf", "U", fs);
      const t2 = node(...L.r2, "Morning?", "test", null, fs);
      const m1 = node(...L.m[0], "Flag?", "test", null, fs);
      const m2 = node(...L.m[1], "Flag?", "test", null, fs);
      const l = L.l2.map((b, i) => node(...b, leafLabel(i % 2 ? "U" : "R"), "leaf", i % 2 ? "U" : "R", fs));
      const e = {
        t1y: edge(t1.box.bottom, t1R.box.top, "Yes", "left", fs), t1n: edge(t1.box.bottom, t1U.box.top, "No", "right", fs),
        my: edge(t2.box.bottom, m1.box.top, "Yes", "left", fs), mn: edge(t2.box.bottom, m2.box.top, "No", "right", fs),
        ay: edge(m1.box.bottom, l[0].box.top, P ? "" : "Yes", "left", fs), an: edge(m1.box.bottom, l[1].box.top, P ? "" : "No", "right", fs),
        by: edge(m2.box.bottom, l[2].box.top, P ? "" : "Yes", "left", fs), bn: edge(m2.box.bottom, l[3].box.top, P ? "" : "No", "right", fs),
      };
      svg.append(...Object.values(e), t1, t1R, t1U, t2, m1, m2, ...l);
      if (P) svg.append(F.marker("R", 70, 408, 8), T(84, 416, "Recheck", fs), F.marker("U", 190, 408, 8), T(204, 416, "Routine", fs));
      const r = REPORTS[st.next - 1];
      if (r) {
        const p1 = r.flagged ? [t1, e.t1y, t1R] : [t1, e.t1n, t1U];
        const p2 = r.morning
          ? [t2, e.my, m1, r.flagged ? e.ay : e.an, r.flagged ? l[0] : l[1]]
          : [t2, e.mn, m2, r.flagged ? e.by : e.bn, r.flagged ? l[2] : l[3]];
        [...p1, ...p2].forEach((x) => x.classList.add(x.classList.contains("edge") ? "is-taken" : "is-visited"));
      }
    }

    function render() {
      rows.forEach((row, i) => row.classList.toggle("is-current", i === st.next - 1));
      draw();
      nextBtn.disabled = allBtn.disabled = st.next >= REPORTS.length;
      if (st.next === 0) {
        ctx.equation(ask("Predict which tree needs fewer tests, then run the reports."));
        ctx.caption("Reports A to D are ready. Predict which tree needs fewer tests, then run them.");
      } else if (st.next < REPORTS.length) {
        const r = REPORTS[st.next - 1];
        ctx.equation(F.eq([`Report ${r.id}:`, "Tree 1 → 1 test", "·", "Tree 2 → 2 tests", `→ both predict ${NAME[r.outcome]}`]));
        ctx.caption(`Report ${r.id} (${NAME[r.outcome]}): Tree 1 uses 1 test and Tree 2 uses 2. Both predict ${NAME[r.outcome]}.`);
      } else {
        ctx.equation(F.eq(["Tests used:", "Tree 1 = 1 + 1 + 1 + 1 = 4", "·", res("Tree 2 = 2 + 2 + 2 + 2 = 8")]));
        ctx.caption("All four reports done. Both trees predict every label. Tree 1 used 4 tests in total; Tree 2 used 8.");
      }
    }
    const nextBtn = ctx.button("Run next report", () => { if (st.next < REPORTS.length) st.next += 1; render(); }, { primary: true, role: "run-next" });
    const allBtn = ctx.button("Run all", () => { st.next = REPORTS.length; render(); }, { role: "run-all" });
    ctx.onLayout(draw);
    render();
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
      const G = phone
        ? { w: 320, h: 236, x0: 44, x1: 300, y0: 186, y1: 46, tickY: 214, titleY: 24, axisY: 236, fs: 22 }
        : { w: 760, h: 320, x0: 90, x1: 730, y0: 240, y1: 60, tickY: 280, titleY: 34, axisY: 316, fs: 32 };
      const svg = F.canvas(ctx.figure, G.w, G.h, "Binary entropy curve: 0 bits at a pure group, 1 bit at an even mix.");
      const px = (p) => G.x0 + p * (G.x1 - G.x0);
      const py = (h) => G.y0 - h * (G.y0 - G.y1);
      svg.append(
        s("line", { class: "axis", x1: G.x0, y1: G.y0, x2: G.x1, y2: G.y0 }),
        s("line", { class: "axis", x1: G.x0, y1: G.y0, x2: G.x0, y2: G.y1 - 8 }),
        T(G.x0 + 12, G.titleY, "Entropy (bits)", G.fs, "muted-text"),
        T(G.x0 - 12, py(1) + G.fs * 0.35, "1", G.fs, "muted-text", "end"),
        T(G.x0 - 12, py(0) + G.fs * 0.35, "0", G.fs, "muted-text", "end"),
        T(px(0), G.tickY, "0", G.fs, "muted-text", "middle"),
        T(px(0.5), G.tickY, "0.5", G.fs, "muted-text", "middle"),
        T(px(1), G.tickY, "1", G.fs, "muted-text", "middle"),
        T(px(0.5), G.axisY, "Fraction Recheck", G.fs, "muted-text", "middle")
      );
      let d = "";
      for (let i = 0; i <= 100; i++) d += `${i ? "L" : "M"}${px(i / 100).toFixed(1)} ${py(F.entropy([i, 100 - i])).toFixed(1)} `;
      svg.appendChild(s("path", { class: "curve", d }));
      const p = st.r / 8;
      const h = F.entropy([st.r, 8 - st.r]);
      svg.append(
        s("line", { class: "guide", x1: px(p), y1: G.y0, x2: px(p), y2: py(h) }),
        s("circle", { class: "dot", cx: px(p), cy: py(h), r: phone ? 7 : 10 }),
        T(G.x1, G.titleY, `H ${h === 0 || h === 1 ? "=" : "≈"} ${F.fmt(h)}`, G.fs, "result-text", "end")
      );
    }

    const TERMS = {
      0: [["H = −(1&nbsp;log<sub>2</sub>&nbsp;1)", "= 0 bits"], "Recheck has p = 0 and contributes 0."],
      2: [["H = −(0.25&nbsp;log<sub>2</sub>&nbsp;0.25", "+ 0.75&nbsp;log<sub>2</sub>&nbsp;0.75)", "≈ 0.811 bits"], ""],
      4: [["H = −(0.5&nbsp;log<sub>2</sub>&nbsp;0.5", "+ 0.5&nbsp;log<sub>2</sub>&nbsp;0.5)", "= 1 bit"], ""],
      6: [["H = −(0.75&nbsp;log<sub>2</sub>&nbsp;0.75", "+ 0.25&nbsp;log<sub>2</sub>&nbsp;0.25)", "≈ 0.811 bits"], ""],
      8: [["H = −(1&nbsp;log<sub>2</sub>&nbsp;1)", "= 0 bits"], "Routine has p = 0 and contributes 0."],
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
    const SPLITS = {
      flag: { name: "Flag", q: "Flag present?", key: "flagged" },
      morning: { name: "Morning shift", q: "Morning shift?", key: "morning" },
    };
    const st = { split: null, sorted: false, target: null };
    const buttons = REPORTS.map((r) => {
      const b = F.el("button", {
        type: "button",
        class: "report-btn",
        "data-report": r.id,
        "aria-label": `Report ${r.id}: flagged ${yn(r.flagged)}, morning ${yn(r.morning)}, ${NAME[r.outcome]}. Show where it goes.`,
        html: `${F.cm(r.outcome)}<span class="rid">${r.id}</span><span>flag ${yn(r.flagged)}, morning ${yn(r.morning)}</span>`,
      });
      b.addEventListener("click", () => traceOne(r));
      return b;
    });
    ctx.input.append(
      F.el("h3", { text: "Parent: reports A to D" }),
      F.el("div", { class: "report-list" }, buttons),
      F.el("p", { class: "muted", text: "2 Recheck, 2 Routine: entropy 1 bit. Select a report to see its branch." })
    );

    function groups() {
      const key = SPLITS[st.split].key;
      return [REPORTS.filter((r) => r[key]), REPORTS.filter((r) => !r[key])];
    }
    const hOf = (grp) => F.fmt(F.entropy([grp.filter((r) => r.outcome === "R").length, grp.filter((r) => r.outcome === "U").length]));

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 246, qY: 22, binY: 40, binH: 200, bins: [0, 165], binW: 155, headY: 72, chipY: 92, chipW: 66, chipH: 52, chipDX: 8, chipStep: 74, hY: 224 }
        : { W: 780, H: 300, qY: 30, binY: 70, binH: 226, bins: [10, 400], binW: 370, headY: 112, chipY: 140, chipW: 140, chipH: 72, chipDX: 40, chipStep: 170, hY: 272 };
      const svg = F.canvas(ctx.figure, L.W, L.H, "Two branch bins, Yes and No, for the chosen question.");
      svg.appendChild(T(L.W / 2, L.qY, st.split ? SPLITS[st.split].q : "Choose a question", fs, "bold", "middle"));
      const gs = st.split && st.sorted ? groups() : [[], []];
      L.bins.forEach((bx, j) => {
        svg.appendChild(s("line", { class: "axis", x1: L.W / 2, y1: L.qY + 10, x2: bx + L.binW / 2, y2: L.binY, "stroke-width": 2 }));
        const g = s("g", { class: "bin" + (st.target === j ? " is-target" : "") });
        g.appendChild(s("rect", { x: bx, y: L.binY, width: L.binW, height: L.binH, rx: 8 }));
        g.appendChild(T(bx + L.binW / 2, L.headY, st.split ? `${SPLITS[st.split].name === "Flag" ? "Flag" : "Morning"}: ${j ? "no" : "yes"}` : j ? "No" : "Yes", fs, "muted-text", "middle"));
        gs[j].forEach((r, k) => {
          const cx = bx + L.chipDX + k * L.chipStep;
          const chip = s("g", { class: "node box" });
          chip.appendChild(s("rect", { x: cx, y: L.chipY, width: L.chipW, height: L.chipH, rx: 8 }));
          chip.appendChild(T(cx + L.chipW * 0.36, L.chipY + L.chipH / 2 + fs * 0.34, r.id, fs, "bold", "middle"));
          chip.appendChild(F.marker(r.outcome, cx + L.chipW * 0.7, L.chipY + L.chipH / 2, fs * 0.36));
          g.appendChild(chip);
        });
        if (gs[j].length) g.appendChild(T(bx + L.binW / 2, L.hY, `H = ${hOf(gs[j])}`, fs, "result-text", "middle"));
        svg.appendChild(g);
      });
    }

    function traceOne(r) {
      buttons.forEach((b) => b.classList.toggle("is-current", b.getAttribute("data-report") === r.id));
      if (!st.split) {
        st.target = null;
        draw();
        ctx.caption("Choose a question first, then trace a report.");
        return;
      }
      const yes = r[SPLITS[st.split].key];
      st.target = yes ? 0 : 1;
      draw();
      ctx.caption(`Report ${r.id} goes to the ${yes ? "Yes" : "No"} branch under ${SPLITS[st.split].name}.`);
    }

    function sort() {
      if (!st.split) return;
      st.sorted = true;
      st.target = null;
      draw();
      const gs = groups();
      const set = (grp) => `{${grp.map((r) => r.id).join(", ")}}`;
      const [a, b] = gs.map(hOf);
      ctx.equation(F.eq([`${SPLITS[st.split].name}: ${set(gs[0])} → H = ${a}`, "·", `${set(gs[1])} → H = ${b}`]));
      ctx.caption(`Split on ${SPLITS[st.split].name}: ${set(gs[0])} entropy ${a} and ${set(gs[1])} entropy ${b}. ${a === "0" ? "Both groups are pure." : "Both groups stay mixed."}`);
    }

    segment(ctx, "Split on", [
      { value: "flag", text: "Flag", role: "split-flag" },
      { value: "morning", text: "Morning shift", role: "split-morning" },
    ], null, (v) => {
      st.split = v;
      st.sorted = false;
      st.target = null;
      sortBtn.disabled = false;
      draw();
      ctx.equation(ask(`${SPLITS[v].name} chosen. Predict how mixed each group will be, then sort.`));
      ctx.caption(`${SPLITS[v].name} chosen. Predict how mixed each group will be, then sort the reports.`);
    });
    const sortBtn = ctx.button("Sort reports", sort, { primary: true, role: "sort" });
    sortBtn.disabled = true;
    ctx.onLayout(draw);
    draw();
    ctx.equation(ask("Choose a question, predict how mixed each group will be, then sort."));
    ctx.caption("Parent group: A and B are Recheck, C and D are Routine, so entropy is 1 bit. Choose a question.");
  });

  /* ---------- c06: weight the children ---------- */

  Deck.widget("w09-weighting", (ctx) => {
    const H = F.entropy([2, 4]);
    const KIDS = [
      { name: "Left", n: 2, marks: ["R", "R"], h: 0, share: "2/8" },
      { name: "Right", n: 6, marks: ["R", "R", "U", "U", "U", "U"], h: H, share: "6/8" },
    ];
    const st = { weighted: false };
    const note = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "Account for all eight reports" }),
      F.el("p", { html: `Left: 2 ${F.cm("R")}Recheck` }),
      F.el("p", { html: `Right: 2 ${F.cm("R")}Recheck + 4 ${F.cm("U")}Routine` }),
      note
    );

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const svg = F.canvas(ctx.figure, P ? 320 : 790, 300, "Two child groups after a split: 2 Recheck on the left; 2 Recheck and 4 Routine on the right.");
      if (P) {
        KIDS.forEach((k, i) => {
          const y = i * 160;
          const g = s("g", { class: "child" });
          g.append(
            s("rect", { class: "child-box", x: 0, y, width: 320, height: 140 }),
            s("rect", { class: "child-top", x: 0, y, width: 6, height: 140 }),
            T(18, y + 30, `${k.name}: ${k.n} reports`, fs, "bold")
          );
          k.marks.forEach((m, j) => g.appendChild(F.marker(m, 32 + j * 34, y + 60, 12)));
          g.appendChild(T(18, y + 100, `H ${k.h ? "≈ 0.9183" : "= 0"} · ${st.weighted ? "weight " + k.share : "counted as ½"}`, fs));
          const share = st.weighted ? k.n / 8 : 0.5;
          g.append(s("rect", { x: 18, y: y + 114, width: 284, height: 12, fill: "#dcd8e8" }), s("rect", { class: "bar-val", x: 18, y: y + 114, width: 284 * share, height: 12 }));
          svg.appendChild(g);
        });
        return;
      }
      const widths = st.weighted ? [760 * 2 / 8, 760 * 6 / 8] : [380, 380];
      let x = 0;
      KIDS.forEach((k, i) => {
        const w = widths[i];
        const g = s("g", { class: "child" });
        g.append(
          s("rect", { class: "child-box", x, y: 8, width: w, height: 292 }),
          s("rect", { class: "child-top", x, y: 0, width: w, height: 8 }),
          T(x + 18, 60, `${k.name}: ${k.n} reports`, fs, "bold")
        );
        k.marks.forEach((m, j) => g.appendChild(F.marker(m, x + 38 + j * 48, 112, 17)));
        g.appendChild(T(x + 18, 190, k.h ? "H ≈ 0.9183" : "H = 0", fs));
        g.appendChild(T(x + 18, 262, st.weighted ? `Weight = ${k.share}` : "Counted as ½", fs, st.weighted ? "result-text" : "bad-text"));
        svg.appendChild(g);
        x += w + 30;
      });
    }

    function render() {
      draw();
      if (st.weighted) {
        note.innerHTML = '<span class="w-R">Equal average 0.459 bits is incorrect: it ignores group size.</span>';
        ctx.equation(F.eq(["(2/8 × 0)", "+ (6/8 × 0.9183)", res("≈ 0.689 bits")]));
        ctx.caption("Weighted remainder ≈ 0.689 bits. The larger child counts more.");
      } else {
        note.innerHTML = '<span class="muted">An equal average treats 2 reports like 6.</span>';
        ctx.equation(F.eq(["Equal average: (0 + 0.9183) ÷ 2", "≈ 0.459 bits"]) + ' <span class="t bad">incorrect: it ignores group size</span>');
        ctx.caption("Equal average ≈ 0.459 bits. This is incorrect: it treats 2 reports like 6.");
      }
    }
    segment(ctx, "Combine the children by", [
      { value: false, text: "Equal average", role: "equal" },
      { value: true, text: "Weight by reports", role: "weighted" },
    ], false, (v) => { st.weighted = v; render(); });
    ctx.onLayout(draw);
    render();
  });

  /* ---------- c07: gain ledger ---------- */

  Deck.widget("w09-ledger", (ctx) => {
    const H8 = F.entropy([2, 4]) * 6 / 8;
    const rows = [
      { group: "Reports A to D (lesson 5): parent entropy 1 bit" },
      { key: "flag", name: "Flag", parent: 1, left: 0 },
      { key: "morning", name: "Morning shift", parent: 1, left: 1 },
      { group: "Eight reports (lesson 6): a separate parent, entropy 1 bit" },
      { key: "eight", name: "Split from lesson 6", parent: 1, left: H8 },
    ];
    const table = F.el("table", { class: "data-table" });
    table.appendChild(F.el("thead", {}, [F.el("tr", {}, ["Candidate", "Parent", "Weighted children", "Gain"].map((h) => F.el("th", { scope: "col", text: h })))]));
    const body = F.el("tbody");
    const gains = {};
    rows.forEach((r) => {
      if (r.group) {
        body.appendChild(F.el("tr", { class: "group-row" }, [F.el("th", { colspan: "4", scope: "colgroup", text: r.group })]));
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
    ctx.equation(ask("Gain = parent − weighted children. Press Subtract to fill in the gains."));
    ctx.caption("Gains are hidden. Predict which candidate removes more uncertainty, then subtract.");
    const btn = ctx.button("Subtract", () => {
      Object.values(gains).forEach((g) => { g.cell.textContent = F.fmt(g.value); });
      const chosen = table.querySelector('[data-row="flag"]');
      chosen.classList.add("is-chosen");
      chosen.querySelector("th").appendChild(F.el("span", { class: "chosen-badge", text: " · chosen" }));
      btn.disabled = true;
      ctx.equation(F.eq(["Flag: 1 − 0 = 1 bit", "·", "Morning shift: 1 − 1 = 0", "·", "Eight reports: 1 − 0.689 ≈ 0.311 bits"]));
      ctx.caption("Flag gains 1 bit and Morning shift gains 0, so choose Flag. Compare 0.311 only with splits of the eight reports.");
    }, { primary: true, role: "subtract" });
  });

  /* ---------- c08: grow only where needed ---------- */

  Deck.widget("w09-grow", (ctx) => {
    const st = { mode: null };
    ctx.input.append(
      F.el("h3", { text: "Right child" }),
      F.markStrip(["R", "R", "U", "U", "U", "U"]),
      F.el("p", { text: "2 Recheck, 4 Routine: entropy 0.918" }),
      F.el("p", { class: "muted", text: "Its 2 Recheck have high readings; its 4 Routine have low ones." })
    );

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 246, root: [80, 0, 160, 44], left: [0, 90, 140, 44], right: [150, 90, 170, 44], pureY: 162, test: [160, 90, 160, 44], la: [60, 190, 125, 44], lb: [195, 190, 125, 44], noteX: 235, noteY: 176 }
        : { W: 880, H: 300, root: [330, 0, 240, 62], left: [40, 120, 240, 62], right: [520, 120, 320, 62], pureY: 222, test: [540, 120, 280, 62], la: [430, 238, 220, 62], lb: [670, 238, 210, 62], noteX: 680, noteY: 236 };
      const svg = F.canvas(ctx.figure, L.W, L.H, "A depth-1 tree: Flag present at the root, a pure Recheck leaf on the left and a mixed right child.");
      const root = node(...L.root, "Flag present?", "test", null, fs);
      const left = node(...L.left, "Recheck (2)", "leaf", "R", fs);
      svg.append(edge(root.box.bottom, left.box.top, "Yes", "left", fs));
      const rightTop = [L.right[0] + L.right[2] / 2, L.right[1]];
      svg.append(edge(root.box.bottom, rightTop, "No", "right", fs), root, left, T(L.left[0] + L.left[2] / 2, L.pureY, "pure", fs, "muted-text", "middle"));
      if (st.mode === "expand") {
        const t = node(...L.test, "Reading high?", "test", null, fs);
        const a = node(...L.la, "Recheck (2)", "leaf", "R", fs);
        const b = node(...L.lb, "Routine (4)", "leaf", "U", fs);
        svg.append(edge(t.box.bottom, a.box.top, "Yes", "left", fs), edge(t.box.bottom, b.box.top, "No", "right", fs), t, a, b);
      } else if (st.mode === "stop") {
        svg.append(node(...L.right, "Routine (4 of 6)", "leaf", "U", fs), T(L.noteX, L.noteY, "2 Recheck misclassified", fs, "bad-text", "middle"));
      } else {
        svg.append(node(...L.right, "2 Recheck, 4 Routine", "box", null, fs), T(L.noteX, L.noteY, "still mixed", fs, "muted-text", "middle"));
      }
    }

    function render() {
      draw();
      if (st.mode === "expand") {
        ctx.equation(F.eq(["Reading high? Yes → 2 Recheck (pure)", "·", "No → 4 Routine (pure)"]));
        ctx.caption("Expanded: within the right child only, a high reading gives two pure leaves.");
      } else if (st.mode === "stop") {
        ctx.equation(F.eq(["Stop: majority leaf Routine", "→ correct for 4 of 6", "·", "2 Recheck misclassified"]));
        ctx.caption("Stopped at depth 1: a Routine leaf by majority, 4 of 6; its 2 Recheck reports are misclassified.");
      } else {
        ctx.equation(ask("Expand the right child, or stop at depth 1?"));
        ctx.caption("The left child is pure. The right child holds 2 Recheck and 4 Routine. Expand it, or stop here?");
      }
    }
    segment(ctx, "Right child", [
      { value: "expand", text: "Expand right child", role: "expand" },
      { value: "stop", text: "Stop at depth 1", role: "stop" },
    ], null, (v) => { st.mode = v; render(); });
    ctx.onLayout(draw);
    render();
  });

  /* ---------- c09: gain ratio ---------- */

  Deck.widget("w09-gain-ratio", (ctx) => {
    const st = { info: false, routed: false };
    const cell = (t) => F.el("td", { text: t });
    const infoCells = [cell("?"), cell("?")];
    const ratioCells = [cell("?"), cell("?")];
    const table = F.el("table", { class: "data-table" }, [
      F.el("thead", {}, [F.el("tr", {}, [F.el("th", { scope: "col", html: '<span class="sr-only">Measure</span>' }), F.el("th", { scope: "col", text: "Flag" }), F.el("th", { scope: "col", text: "ID" })])]),
      F.el("tbody", {}, [
        F.el("tr", {}, [F.el("th", { scope: "row", text: "Information gain" }), cell("1 bit"), cell("1 bit")]),
        F.el("tr", {}, [F.el("th", { scope: "row", text: "Split information" }), ...infoCells]),
        F.el("tr", {}, [F.el("th", { scope: "row", text: "Gain ratio" }), ...ratioCells]),
      ]),
    ]);
    ctx.input.append(F.el("h3", { text: "Score both splits" }), table);

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 380, flag: { tx: 0, ty: 20, parent: [90, 32, 140, 40], br: [[10, 110, 140, 80], [170, 110, 140, 80]] }, id: { tx: 0, ty: 226, parent: [90, 238, 140, 40], br: [[0, 316, 74, 64], [82, 316, 74, 64], [164, 316, 74, 64], [246, 316, 74, 64]] } }
        : { W: 790, H: 300, flag: { tx: 0, ty: 30, parent: [60, 50, 210, 56], br: [[0, 180, 155, 112], [175, 180, 155, 112]] }, id: { tx: 370, ty: 30, parent: [475, 50, 210, 56], br: [[370, 180, 95, 112], [475, 180, 95, 112], [580, 180, 95, 112], [685, 180, 95, 112]] } };
      const svg = F.canvas(ctx.figure, L.W, L.H, "Two splits of reports A to D: Flag makes two branches of two; sample ID makes four branches of one.");
      if (!P) svg.appendChild(s("line", { x1: 350, y1: 10, x2: 350, y2: 296, stroke: "#dcd8e8", "stroke-width": 3 }));
      function split(spec, title, branches) {
        svg.appendChild(T(spec.tx, spec.ty, title, fs, "muted-text bold"));
        const parent = node(...spec.parent, "A, B, C, D", "box", null, fs);
        spec.br.forEach((b, i) => {
          const br = branches[i];
          svg.appendChild(s("line", { class: "axis", x1: parent.box.bottom[0], y1: parent.box.bottom[1], x2: b[0] + b[2] / 2, y2: b[1], "stroke-width": 2 }));
          const g = s("g", { class: "bin" + (st.routed && br.label === "No" ? " is-target" : "") });
          g.appendChild(s("rect", { x: b[0], y: b[1], width: b[2], height: b[3], rx: 8 }));
          g.appendChild(T(b[0] + b[2] / 2, b[1] + fs * 1.2, br.label, fs, "muted-text", "middle"));
          br.ids.forEach((id, j) => {
            const r = REPORTS.find((q) => q.id === id);
            const mx = b[0] + b[2] / 2 + (j - (br.ids.length - 1) / 2) * fs * 2.1;
            if (br.ids.length > 1 || br.label !== id) g.appendChild(T(mx - fs * 0.25, b[1] + b[3] - fs * 0.5, id, fs, "bold", "end"));
            g.appendChild(F.marker(r.outcome, mx + fs * 0.3, b[1] + b[3] - fs * 0.85, fs * 0.33));
          });
          svg.appendChild(g);
        });
        svg.appendChild(parent);
      }
      split(L.flag, "Split on Flag", [{ label: "Yes", ids: ["A", "B"] }, { label: "No", ids: ["C", "D"] }]);
      split(L.id, "Split on ID", ["A", "B", "C", "D"].map((id) => ({ label: id, ids: [id] })));
    }

    function render() {
      infoCells[0].textContent = st.info ? "1 bit" : "?";
      infoCells[1].textContent = st.info ? "2 bits" : "?";
      ratioCells[0].textContent = st.info ? "1 ÷ 1 = 1" : "?";
      ratioCells[1].textContent = st.info ? "1 ÷ 2 = ½" : "?";
      draw();
    }
    const info = ctx.button("Reveal branch-size entropy", () => {
      st.info = true;
      info.disabled = true;
      render();
      ctx.equation(F.eq(["Gain ratio = gain ÷ split information:", "Flag: 1 ÷ 1 = 1", "·", res("ID: 1 ÷ 2 = ½")]));
      ctx.caption("Split information: Flag 1 bit, ID 2 bits. Gain ratio: Flag 1 ÷ 1 = 1, ID 1 ÷ 2 = ½. Gain ratio prefers Flag.");
    }, { primary: true, role: "split-info" });
    const route = ctx.button("Route new report E", () => {
      st.routed = true;
      route.disabled = true;
      render();
      ctx.equation(F.eq(["New report E (no flag):", "Flag → No branch", "·", "ID → no branch for E"]));
      ctx.caption("New report E has no flag, so the Flag split sends it down the No branch. The ID split has no branch for E, so it cannot predict.");
    }, { role: "route-e" });
    ctx.onLayout(draw);
    render();
    ctx.equation(ask("Both splits gain 1 bit. Gain ratio = gain ÷ split information."));
    ctx.caption("Both splits leave pure branches, so both gain 1 bit. Which should a tree prefer?");
  });

  /* ---------- c10: Gini beside entropy ---------- */

  Deck.widget("w09-gini", (ctx) => {
    const st = { pct: 0 };
    const pShare = F.el("p");
    const pH = F.el("p");
    const pG = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "At this mix" }),
      pShare,
      pH,
      pG,
      F.el("p", { class: "muted", text: "Score every candidate split with the same criterion." })
    );

    function draw() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 290, x0: 44, x1: 306, plots: [{ ty: 20, y1: 34, y0: 110 }, { ty: 146, y1: 160, y0: 236 }], tickY: 272 }
        : { W: 880, H: 320, x0: 110, x1: 860, plots: [{ ty: 30, y1: 46, y0: 126 }, { ty: 176, y1: 192, y0: 272 }], tickY: 314 };
      const svg = F.canvas(ctx.figure, L.W, L.H, "Two stacked plots over the share of Recheck: entropy from 0 to 1 bit on top, Gini impurity from 0 to 0.5 below.");
      const px = (p) => L.x0 + p * (L.x1 - L.x0);
      const p = st.pct / 100;
      const specs = [
        { name: "Entropy (bits)", max: 1, top: "1", f: (q) => F.entropy([q, 1 - q]) },
        { name: "Gini impurity", max: 0.5, top: "0.5", f: (q) => F.gini([q, 1 - q]) },
      ];
      svg.appendChild(s("line", { class: "guide", x1: px(p), x2: px(p), y1: L.plots[0].y1 - 6, y2: L.plots[1].y0 }));
      specs.forEach((sp, i) => {
        const pl = L.plots[i];
        const py = (v) => pl.y0 - (v / sp.max) * (pl.y0 - pl.y1);
        svg.append(
          s("line", { class: "axis", x1: L.x0, y1: pl.y0, x2: L.x1, y2: pl.y0 }),
          s("line", { class: "axis", x1: L.x0, y1: pl.y0, x2: L.x0, y2: pl.y1 - 6 }),
          T(L.x0 + 12, pl.ty, sp.name, fs, "muted-text"),
          T(L.x0 - 10, pl.y1 + fs * 0.35, sp.top, fs, "muted-text", "end"),
          T(L.x0 - 10, pl.y0 + fs * 0.35, "0", fs, "muted-text", "end")
        );
        let d = "";
        for (let k = 0; k <= 100; k++) d += `${k ? "L" : "M"}${px(k / 100).toFixed(1)} ${py(sp.f(k / 100)).toFixed(1)} `;
        svg.append(s("path", { class: "curve", d }), s("circle", { class: "dot", cx: px(p), cy: py(sp.f(p)), r: P ? 6 : 9 }));
      });
      svg.append(
        T(px(0), L.tickY, "0%", fs, "muted-text", "middle"),
        T(px(0.5), L.tickY, "50%", fs, "muted-text", "middle"),
        T(px(1), L.tickY, "100%", fs, "muted-text", "end")
      );
    }

    const BAND = {
      0: ["Gini = 1 − (0² + 1²) = 0", "·", "Entropy = 0"],
      25: ["Gini = 1 − (0.25² + 0.75²) = 0.375", "·", "Entropy ≈ 0.811 bits"],
      50: ["Gini = 1 − (0.5² + 0.5²) = 0.5", "·", "Entropy = 1 bit"],
      75: ["Gini = 1 − (0.75² + 0.25²) = 0.375", "·", "Entropy ≈ 0.811 bits"],
      100: ["Gini = 1 − (1² + 0²) = 0", "·", "Entropy = 0"],
    };
    const MSG = {
      0: "0% Recheck: a pure node. Entropy 0 and Gini 0.",
      25: "25% Recheck: entropy ≈ 0.811 bits, Gini 0.375.",
      50: "50% Recheck: both at their maximum, entropy 1 bit and Gini 0.5.",
      75: "75% Recheck: entropy ≈ 0.811 bits, Gini 0.375.",
      100: "100% Recheck: pure again, so both are 0.",
    };
    function render() {
      const p = st.pct / 100;
      const h = F.entropy([p, 1 - p]);
      pShare.textContent = `p(Recheck) = ${st.pct}%`;
      pH.innerHTML = `Entropy ${h === 0 || h === 1 ? "=" : "≈"} ${F.fmt(h)} <span class="muted">(scale 0 to 1)</span>`;
      pG.innerHTML = `Gini = ${F.fmt(F.gini([p, 1 - p]))} <span class="muted">(scale 0 to 0.5)</span>`;
      draw();
      ctx.equation(F.eq(BAND[st.pct]));
      ctx.caption(MSG[st.pct]);
    }
    segment(ctx, "Share of Recheck", [0, 25, 50, 75, 100].map((v) => ({ value: v, text: `${v}%`, role: `p-${v}` })), 0, (v) => { st.pct = v; render(); });
    ctx.onLayout(draw);
    render();
  });

  /* ---------- c11: depth and pruning ---------- */

  Deck.widget("w09-depth", (ctx) => {
    const DATA = [{ d: 1, train: 75, val: 70 }, { d: 2, train: 90, val: 85 }, { d: 4, train: 100, val: 65 }];
    const st = { revealed: false, prune: null };
    const chartHost = F.el("div", { class: "chart-host" });
    ctx.input.append(chartHost);

    function drawChart() {
      chartHost.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 256, legend: [[0, 0], [130, 0]], sw: 20, x0: 40, y0: 210, top: 50, gx: (i) => 54 + i * 92, bw: 38, depthY: 244 }
        : { W: 660, H: 300, legend: [[60, 0], [260, 0]], sw: 28, x0: 70, y0: 250, top: 60, gx: (i) => 110 + i * 190, bw: 70, depthY: 292 };
      const svg = F.canvas(chartHost, L.W, L.H, "Training and validation accuracy for trees of depth 1, 2 and 4.");
      const py = (v) => L.y0 - (v / 100) * (L.y0 - L.top);
      svg.append(
        s("rect", { class: "bar-train", x: L.legend[0][0], y: L.legend[0][1], width: L.sw, height: L.sw }),
        T(L.legend[0][0] + L.sw + 8, L.legend[0][1] + L.sw * 0.85, "training", fs),
        s("rect", { class: "bar-val", x: L.legend[1][0], y: L.legend[1][1], width: L.sw, height: L.sw }),
        T(L.legend[1][0] + L.sw + 8, L.legend[1][1] + L.sw * 0.85, "validation", fs),
        s("line", { class: "axis", x1: L.x0, y1: L.y0, x2: L.W - 4, y2: L.y0 }),
        T(L.x0 - 8, py(100) + fs * 0.35, "100", fs, "muted-text", "end"),
        T(L.x0 - 8, py(0) + fs * 0.35, "0", fs, "muted-text", "end")
      );
      DATA.forEach((r, i) => {
        const x = L.gx(i);
        svg.append(
          s("rect", { class: "bar-train", x, y: py(r.train), width: L.bw, height: L.y0 - py(r.train) }),
          T(x + L.bw / 2, py(r.train) - 8, `${r.train}%`, fs, null, "middle")
        );
        const vx = x + L.bw + 6;
        if (st.revealed) {
          svg.append(s("rect", { class: "bar-val", x: vx, y: py(r.val), width: L.bw, height: L.y0 - py(r.val) }), T(vx + L.bw / 2, py(r.val) - 8, `${r.val}%`, fs, "result-text", "middle"));
        } else {
          svg.append(s("rect", { class: "bar-cover", x: vx, y: py(60), width: L.bw, height: L.y0 - py(60) }), T(vx + L.bw / 2, py(30), "?", fs, "mark-unknown", "middle"));
        }
        const keep = st.revealed && r.d === 2;
        svg.appendChild(T(x + L.bw + 3, L.depthY, keep ? `depth ${r.d} · keep` : `depth ${r.d}`, fs, keep ? "accent-text" : "muted-text", "middle"));
      });
    }

    // A lopsided depth-4 tree: [level, x on a 620–940 grid, parent index].
    const NODES = [
      [0, 780, -1], [1, 700, 0], [1, 860, 0],
      [2, 650, 1], [2, 750, 1], [2, 810, 2], [2, 910, 2],
      [3, 620, 3], [3, 680, 3], [3, 880, 6], [3, 940, 6],
      [4, 650, 8], [4, 710, 8], [4, 860, 9], [4, 910, 9],
    ];
    function drawTree() {
      ctx.figure.innerHTML = "";
      const P = ctx.compact();
      const fs = P ? 22 : 32;
      const L = P
        ? { W: 320, H: 250, titleY: 22, ys: [56, 100, 144, 188, 232], mapX: (x) => 92 + (x - 620) * 0.68, r: 9, labelX: 0 }
        : { W: 660, H: 300, titleY: 32, ys: [70, 124, 178, 232, 286], mapX: (x) => 190 + (x - 620) * 1.4, r: 12, labelX: 0 };
      const svg = F.canvas(ctx.figure, L.W, L.H, "A depth-4 tree used to compare pre-pruning and post-pruning.");
      const title = st.prune === "pre" ? "Pre-pruning: stop at depth 2" : st.prune === "post" ? "Post-pruning: grow, then cut" : "Full tree, depth 4";
      svg.appendChild(T(L.W / 2 + (P ? 20 : 40), L.titleY, title, fs, "bold", "middle"));
      L.ys.forEach((y, lvl) => svg.appendChild(T(L.labelX, y + fs * 0.35, `depth ${lvl}`, fs, lvl === 2 && st.prune ? "accent-text" : "muted-text")));
      NODES.forEach(([lvl, x, parent]) => {
        const cut = lvl > 2;
        if (st.prune === "pre" && cut) return;
        const removed = st.prune === "post" && cut;
        if (parent >= 0) {
          const [plvl, ppx] = NODES[parent];
          svg.appendChild(s("line", { class: removed ? "prune-cut-line" : "prune-line", x1: L.mapX(ppx), y1: L.ys[plvl], x2: L.mapX(x), y2: L.ys[lvl] }));
        }
        svg.appendChild(s("circle", { class: removed ? "prune-cut" : "prune-node", cx: L.mapX(x), cy: L.ys[lvl], r: L.r }));
      });
      if (st.prune === "pre") {
        const y = (L.ys[2] + L.ys[3]) / 2;
        svg.appendChild(s("line", { class: "cap-line", x1: P ? 70 : 140, x2: L.W, y1: y, y2: y }));
      }
    }

    function render() {
      drawChart();
      drawTree();
      if (st.revealed) ctx.equation(F.eq(["Validation: 70% → 85% → 65%", res("→ keep depth 2")]));
      else ctx.equation(F.eq(["Training: 75% → 90% → 100%", "·", "Validation: covered"]));
    }
    const reveal = ctx.button("Reveal validation", () => {
      st.revealed = true;
      reveal.disabled = true;
      render();
      ctx.caption("Validation: depth 1 scores 70%, depth 2 scores 85%, depth 4 scores 65%. Keep depth 2.");
    }, { primary: true, role: "reveal" });
    segment(ctx, "Pruning", [
      { value: "pre", text: "Pre-pruning", role: "pre" },
      { value: "post", text: "Post-pruning", role: "post" },
    ], null, (v) => {
      st.prune = v;
      render();
      ctx.caption(v === "pre"
        ? "Pre-pruning: growth stops at depth 2 while the tree is being built."
        : "Post-pruning: the full tree grows first, then branches below depth 2 that do not help on validation data are removed.");
    });
    ctx.onLayout(() => { drawChart(); drawTree(); });
    render();
    ctx.caption("Training accuracy rises with depth: 75%, 90%, 100%. Which depth holds up on new reports?");
  });

  /* ---------- c12: a fitted tree as a small program ---------- */

  Deck.widget("w09-program", (ctx) => {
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
    ctx.input.append(F.el("h3", { text: "A tree written as a rule (Python)" }), code);

    const INPUTS = [[true, 2], [false, 5], [false, 6]];
    const table = F.el("table", { class: "data-table" });
    table.appendChild(F.el("thead", {}, [F.el("tr", {}, ["Input", "flagged", "reading > 5", "Output"].map((h) => F.el("th", { scope: "col", text: h })))]));
    const tbody = F.el("tbody");
    const rows = INPUTS.map(([f, r]) => {
      const row = F.el("tr", {}, [F.el("th", { scope: "row", text: `(${f ? "True" : "False"}, ${r})` }), F.el("td", { text: "?" }), F.el("td", { text: "?" }), F.el("td", { text: "?" })]);
      tbody.appendChild(row);
      return row;
    });
    table.appendChild(tbody);
    ctx.figure.appendChild(table);

    const outs = [];
    let i = 0;
    function step() {
      if (i >= INPUTS.length) return;
      const [f, r] = INPUTS[i];
      const big = r > 5;
      const out = f || big ? "Recheck" : "Routine";
      const tds = rows[i].querySelectorAll("td");
      tds[0].textContent = f ? "True" : "False";
      tds[1].textContent = f ? "not needed" : big ? "True" : "False";
      tds[2].textContent = out;
      tds[2].className = out === "Recheck" ? "out-R" : "out-U";
      lines.forEach((l) => l.classList.remove("is-active"));
      lines[1].classList.add("is-active");
      lines[out === "Recheck" ? 2 : 3].classList.add("is-active");
      rows.forEach((c, k) => c.classList.toggle("is-current", k === i));
      outs.push(out);
      i += 1;
      const fl = f ? "True" : "False";
      ctx.equation(F.eq([`(${fl}, ${r}):`, `flagged = ${fl}`, "·", f ? "reading not needed" : `${r} > 5 = ${big ? "True" : "False"}`, res(`→ ${out}`)]));
      const why = f
        ? "flagged is True, so the condition is true without checking the reading"
        : big ? `flagged is False but ${r} > 5 is True` : `flagged is False and ${r} > 5 is False`;
      let msg = `(${fl}, ${r}): ${why}, so the output is ${out}.`;
      if (i === INPUTS.length) {
        msg += ` Outputs: ${outs.join(", ")}.`;
        nextBtn.disabled = allBtn.disabled = true;
      }
      ctx.caption(msg);
    }
    const nextBtn = ctx.button("Next input", step, { primary: true, role: "next-input" });
    const allBtn = ctx.button("Show all", () => { while (i < INPUTS.length) step(); }, { role: "show-all" });
    ctx.equation(ask("Predict each output, then step through the three inputs."));
    ctx.caption("Predict the outputs for (True, 2), (False, 5) and (False, 6), then step through.");
  });
})();
