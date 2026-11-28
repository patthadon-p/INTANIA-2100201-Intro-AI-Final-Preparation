/* Week 12 widgets: convolutional neural networks, laid out as worked examples
   (docs/ux-ui/selected-design.md). Content: docs/html-slide-spec/week-12.md.
   Desktop geometry only for now (1 SVG unit = 1 stage px, labels 32 px);
   phones scale these drawings down until the later phone phase.
   All pixels, filters and scores are synthetic teaching data. */
(function () {
  "use strict";

  const F = window.DeckFig;
  const s = F.svg;
  const T = F.text;
  const Deck = window.Deck;
  const FS = 32;
  const SM = 28;
  const ask = F.ask;
  const res = F.res;
  const C = {
    ink: "#292848", accent: "#62539d", dark: "#4e4183", tint: "#f0edf8", rule: "#a9a3c6",
    rust: "#983a21", teal: "#006c66", water: "#4a4670", bank: "#e6e1f3", faint: "#f7f6fb",
  };
  const n = (v) => String(v).replace("-", "−");
  const bad = (str) => `<span class="bad">${str}</span>`;

  /* White text for dark cells (inline style beats the stylesheet's fill). */
  function light(t) {
    t.style.fill = "#ffffff";
    return t;
  }

  /* A grid of square cells; cell(r, c) returns {fill, stroke, sw, dash, text, cls, light}. */
  function grid(parent, x, y, size, rows, cols, cell, fs) {
    const g = s("g");
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const k = cell(r, c) || {};
        g.appendChild(s("rect", {
          x: x + c * size, y: y + r * size, width: size, height: size,
          fill: k.fill || "#ffffff", stroke: k.stroke || C.rule, "stroke-width": k.sw || 2, "stroke-dasharray": k.dash || null,
        }));
        if (k.text !== undefined && k.text !== null && k.text !== "") {
          const f = fs || SM;
          const t = T(x + c * size + size / 2, y + r * size + size / 2 + f * 0.34, n(k.text), f, k.cls || null, "middle");
          g.appendChild(k.light ? light(t) : t);
        }
      }
    }
    parent.appendChild(g);
    return g;
  }

  /* A thick outline around a block of cells. */
  function frame(parent, x, y, w, h, color, dash) {
    parent.appendChild(s("rect", {
      x: x - 3, y: y - 3, width: w + 6, height: h + 6, rx: 4, fill: "none",
      stroke: color || C.accent, "stroke-width": 6, "stroke-dasharray": dash || null,
    }));
  }

  /* A straight arrow from (x1, y1) to (x2, y2). */
  function arrow(parent, x1, y1, x2, y2, color, dash) {
    const col = color || C.ink;
    parent.appendChild(s("line", { x1, y1, x2, y2, stroke: col, "stroke-width": 3, "stroke-dasharray": dash || null }));
    const a = Math.atan2(y2 - y1, x2 - x1);
    const p = (d) => `${x2 - 14 * Math.cos(a + d)} ${y2 - 14 * Math.sin(a + d)}`;
    parent.appendChild(s("path", { d: `M${p(0.45)} L${x2} ${y2} L${p(-0.45)}`, fill: "none", stroke: col, "stroke-width": 3 }));
  }

  /* A labelled box; `on` draws it in the accent colour, `off` fades it. */
  function box(parent, x, y, w, h, label, opts) {
    const o = opts || {};
    const g = s("g", { opacity: o.off ? 0.4 : 1 });
    g.appendChild(s("rect", {
      x, y, width: w, height: h, rx: 8,
      fill: o.on ? C.tint : "#ffffff", stroke: o.on ? C.accent : C.rule, "stroke-width": o.on ? 4 : 3,
      "stroke-dasharray": o.dash || null,
    }));
    const f = o.fs || SM;
    g.appendChild(T(x + w / 2, y + h / 2 + f * 0.34, label, f, o.cls || (o.on ? "bold" : null), "middle"));
    parent.appendChild(g);
    return g;
  }

  /* A stack of `depth` squares drawn back to front, offset up and right. */
  function stack(parent, x, y, size, depth, opts) {
    const o = opts || {};
    for (let i = depth - 1; i >= 0; i--) {
      parent.appendChild(s("rect", {
        x: x + i * 14, y: y - i * 14, width: size, height: size, rx: 4,
        fill: o.fill || "#ffffff", stroke: o.stroke || C.accent, "stroke-width": 3, "stroke-dasharray": o.dash || null,
      }));
    }
  }

  /* ---------- title ---------- */

  Deck.widget("w12-title-art", (ctx) => {
    const X = [0, 0, 0, 1, 1, 0, 0, 1, 1, 0];
    const size = 60, x0 = 40, y0 = 70;
    const svg = F.canvas(ctx.figure, 700, 330, "A strip of canal-bank pixels with the pattern water, bank, bank at two places, four pixels apart, each outlined by the same 3 by 3 detector.");
    svg.appendChild(T(x0, 40, "dark: water · light: bank", SM, "muted-text"));
    grid(svg, x0, y0, size, 3, 10, (r, c) => ({ fill: X[c] ? C.bank : C.water }));
    [2, 6].forEach((st) => frame(svg, x0 + st * size, y0, 3 * size, 3 * size));
    svg.appendChild(T(x0 + 3.5 * size, y0 + 3 * size + 50, "patch", FS, "accent-text", "middle"));
    svg.appendChild(T(x0 + 7.5 * size, y0 + 3 * size + 50, "same patch", FS, "accent-text", "middle"));
    arrow(svg, x0 + 3.5 * size, y0 + 3 * size + 80, x0 + 7.5 * size, y0 + 3 * size + 80, C.accent);
    svg.appendChild(T(x0 + 5.5 * size, y0 + 3 * size + 72 - 10, "4 pixels", SM, "muted-text", "middle"));
  });

  /* ---------- c01: one filter slides along the bank ---------- */

  Deck.widget("w12-slide", (ctx) => {
    const X = [0, 0, 0, 1, 1, 0, 0, 1, 1, 0];
    const W = [-1, 1, 0];
    const MAP = Array.from({ length: 8 }, (_, st) => 3 * W.reduce((a, w, i) => a + w * X[st + i], 0));
    const st = { at: 2, seen: [2], all: false };
    ctx.input.append(F.el("h3", { text: "One filter, nine weights" }));
    const fsvg = F.canvas(ctx.input, 200, 170, "Filter weights: each row is minus 1, 1, 0.");
    grid(fsvg, 10, 8, 50, 3, 3, (r, c) => ({ fill: W[c] ? C.tint : "#ffffff", stroke: C.accent, text: W[c], cls: W[c] ? "bold" : "muted-text" }), FS);
    const pAt = F.el("p");
    ctx.input.append(F.el("p", { text: "Each row: −1, 1, 0 · bias 0" }), pAt);

    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 800, 340, "A 3 by 10 strip of water and bank pixels with the filter window outlined, and the feature map row below.");
      const size = 60, x0 = 130, y0 = 50, oy = 270;
      for (let c = 0; c < 10; c++) svg.appendChild(T(x0 + c * size + size / 2, 36, String(c), SM, "muted-text", "middle"));
      svg.appendChild(T(x0 - 16, y0 + 100, "input", FS, "muted-text", "end"));
      grid(svg, x0, y0, size, 3, 10, (r, c) => ({ fill: X[c] ? C.bank : C.water, text: X[c], light: !X[c] }));
      frame(svg, x0 + st.at * size, y0, 3 * size, 3 * size);
      arrow(svg, x0 + (st.at + 1.5) * size, y0 + 3 * size + 8, x0 + (st.at + 1.5) * size, oy - 8, C.accent);
      svg.appendChild(T(x0 - 16, oy + 42, "map", FS, "muted-text", "end"));
      grid(svg, x0 + size, oy, size, 1, 8, (r, c) => {
        const shown = st.all || st.seen.includes(c);
        const here = c === st.at;
        return {
          fill: here ? C.tint : "#ffffff", stroke: here ? C.accent : C.rule, sw: here ? 4 : 2,
          text: shown ? MAP[c] : "", cls: shown && MAP[c] === 3 ? "result-text" : null,
        };
      }, FS);
    }
    function render() {
      draw();
      pAt.textContent = `Window start: ${st.at}`;
      move.disabled = st.at === 6;
      fill.disabled = st.all;
      if (st.all) {
        ctx.equation(F.eq(["Feature map:", res("[0, 0, 3, 0, −3, 0, 3, 0]")]));
        ctx.caption("One filter fills the whole map: 3 where water meets bank, −3 where bank meets water again.");
      } else if (st.at === 6) {
        ctx.equation(F.eq(["Start 6: the same nine weights on the same patch 0, 1, 1", res("→ score 3")]));
        ctx.caption("The same weights land on an identical patch and give the same score, 3, in map cell 6.");
      } else {
        ctx.equation(F.eq(["Each row: −1 × 0 + 1 × 1 + 0 × 1 = 1", res("→ 3 rows: score 3")]));
        ctx.caption("Over the first edge the window scores 3, written to map cell 2.");
      }
    }
    const move = ctx.button("Move right 4", () => { st.at = 6; if (!st.seen.includes(6)) st.seen.push(6); render(); }, { primary: true, role: "move" });
    const fill = ctx.button("Fill the map", () => { st.all = true; render(); }, { role: "fill" });
    render();
  });

  /* ---------- c02: one patch, one score ---------- */

  Deck.widget("w12-score", (ctx) => {
    const IN = [[1, 2, 0], [0, 3, 1], [2, 1, 0]];
    const WT = [[0, 0, 0], [-1, 0, 1], [0, 0, 0]];
    const st = { hl: false, sum: false };
    const pCount = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "Multiply, then add" }),
      F.el("p", { text: "score = Σ weight × input + bias" }),
      F.el("p", { text: "bias = 0" }),
      pCount
    );
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 900, 300, "A 3 by 3 input patch, a 3 by 3 filter, their cell-by-cell products and the score.");
      const size = 64, y0 = 70;
      const xs = [10, 290, 570];
      const live = (r, c) => WT[r][c] !== 0;
      [["input", xs[0]], ["filter", xs[1]], ["products", xs[2]]].forEach(([t, x]) => svg.appendChild(T(x + 96, 46, t, FS, "muted-text", "middle")));
      svg.appendChild(T(xs[0] + 3 * size + 44, y0 + 108, "×", FS, null, "middle"));
      svg.appendChild(T(xs[1] + 3 * size + 44, y0 + 108, "=", FS, null, "middle"));
      grid(svg, xs[0], y0, size, 3, 3, (r, c) => ({
        fill: st.hl && live(r, c) ? C.tint : "#ffffff", stroke: st.hl && live(r, c) ? C.accent : C.rule, sw: st.hl && live(r, c) ? 4 : 2,
        text: IN[r][c], cls: st.hl && !live(r, c) ? "muted-text" : null,
      }), FS);
      grid(svg, xs[1], y0, size, 3, 3, (r, c) => ({
        fill: live(r, c) ? (st.hl ? C.tint : "#ffffff") : "#ffffff", stroke: st.hl && live(r, c) ? C.accent : C.rule, sw: st.hl && live(r, c) ? 4 : 2,
        text: WT[r][c], cls: live(r, c) ? "bold" : "muted-text",
      }), FS);
      grid(svg, xs[2], y0, size, 3, 3, (r, c) => ({
        fill: st.hl && live(r, c) ? C.tint : "#ffffff", stroke: st.hl && live(r, c) ? C.accent : C.rule, sw: st.hl && live(r, c) ? 4 : 2,
        dash: st.hl ? null : "6 6", text: st.hl ? WT[r][c] * IN[r][c] + 0 : "", cls: live(r, c) ? "bold" : "muted-text",
      }), FS);
      svg.appendChild(T(xs[2] + 3 * size + 24, y0 + 108, "→", FS, null, "middle"));
      svg.append(
        s("rect", { x: 800, y: y0 + 64, width: 64, height: 64, fill: st.sum ? C.tint : "#ffffff", stroke: st.sum ? C.accent : C.rule, "stroke-width": st.sum ? 4 : 2, "stroke-dasharray": st.sum ? null : "6 6" }),
        T(832, 46, "score", FS, "muted-text", "middle"),
        T(832, y0 + 107, st.sum ? "1" : "?", FS, st.sum ? "result-text" : "muted-text", "middle")
      );
    }
    function render() {
      draw();
      pCount.textContent = st.hl ? "Nonzero weights: 2 of 9" : "";
      if (st.sum) {
        ctx.equation(F.eq(["(−1 × 0) + (1 × 1) + 0", res("= 1")]));
        ctx.caption("The patch scores 1: its right side is brighter than its left side by 1.");
      } else if (st.hl) {
        ctx.equation(F.eq(["middle-left: −1 × 0 = 0", "·", "middle-right: 1 × 1 = 1", "·", "the other 7 weights are 0"]));
        ctx.caption("Only two weights are nonzero, so only the middle-left and middle-right inputs count.");
      } else {
        ctx.equation(ask("Multiply each input by the weight in the same cell, add the products, then add the bias."));
        ctx.caption("Predict which of the nine inputs can change the score.");
      }
    }
    ctx.button("Highlight the signed weights", () => { st.hl = true; render(); }, { role: "highlight" });
    ctx.button("Sum", () => { st.hl = true; st.sum = true; render(); }, { primary: true, role: "sum" });
    render();
  });

  /* ---------- c03: where a window fits (stride and padding) ---------- */

  Deck.widget("w12-stride", (ctx) => {
    const st = { pad: 1, k: 0, rows: false };
    const pPad = F.el("p");
    const pStarts = F.el("p");
    ctx.input.append(F.el("h3", { text: "Where the window fits" }), F.el("p", { text: "D = 5, K = 3, s = 2" }), pPad, pStarts);
    const starts = () => (st.pad ? [0, 2, 4] : [0, 2]);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 860, 340, "A padded grid with the 3 by 3 window and its starting positions, and the output map beside it.");
      const L = 5 + 2 * st.pad;
      const size = 40, x0 = 60, y0 = 60;
      const S = starts();
      const out = S.length;
      const shownStarts = st.rows ? S : S.slice(0, st.k);
      for (let c = 0; c < L; c++) {
        svg.appendChild(T(x0 + c * size + size / 2, 44, String(c), SM, shownStarts.includes(c) ? "accent-text" : "muted-text", "middle"));
      }
      grid(svg, x0, y0, size, L, L, (r, c) => {
        const padCell = st.pad && (r === 0 || c === 0 || r === L - 1 || c === L - 1);
        return padCell ? { fill: "#ffffff", dash: "5 5", text: "0", cls: "muted-text" } : { fill: C.bank };
      }, 22);
      if (st.rows) {
        S.forEach((r0) => S.forEach((c0) => svg.appendChild(s("circle", { cx: x0 + c0 * size + size / 2, cy: y0 + r0 * size + size / 2, r: 9, fill: C.accent }))));
        frame(svg, x0 + S[out - 1] * size, y0 + S[out - 1] * size, 3 * size, 3 * size);
      } else if (st.k > 0) {
        S.slice(0, st.k).forEach((c0) => svg.appendChild(s("circle", { cx: x0 + c0 * size + size / 2, cy: y0 + size / 2, r: 9, fill: C.accent })));
        frame(svg, x0 + S[st.k - 1] * size, y0, 3 * size, 3 * size);
      } else {
        frame(svg, x0, y0, 3 * size, 3 * size, C.accent, "10 8");
      }
      const ox = 520, osz = 60, oy = 90;
      svg.appendChild(T(ox, 64, `output ${out} × ${out}`, FS, "muted-text"));
      grid(svg, ox, oy, osz, out, out, (r, c) => {
        const on = st.rows || (r === 0 && c < st.k);
        return { fill: on ? C.tint : "#ffffff", stroke: on ? C.accent : C.rule, sw: on ? 4 : 2, dash: on ? null : "6 6" };
      });
    }
    function render() {
      const S = starts();
      const out = S.length;
      draw();
      pPad.textContent = st.pad ? "P = 1 → padded length 7 (cells 0–6)" : "P = 0 → length 5 (cells 0–4)";
      pStarts.textContent = st.rows || st.k ? `Starts: ${(st.rows ? S : S.slice(0, st.k)).join(", ")}` : "Starts: ?";
      step.disabled = st.rows || st.k >= out;
      fill.disabled = st.rows;
      if (st.rows) {
        ctx.equation(F.eq([`floor((5 + 2 × ${st.pad} − 3) ÷ 2) + 1 = ${out}`, res(`→ ${out} × ${out} output`)]));
        ctx.caption(`The same starts work down the rows: ${out} × ${out} window positions, so a ${out} × ${out} map.`);
      } else if (st.k === out) {
        ctx.equation(F.eq([`Starts ${S.join(", ")}`, res(`→ ${out} positions per row`)]));
        ctx.caption(st.pad ? "A start at 6 would need cells 7 and 8, so only 0, 2 and 4 fit." : "A start at 4 would need cells 5 and 6, so only 0 and 2 fit.");
      } else if (st.k > 0) {
        const c0 = S[st.k - 1];
        ctx.equation(F.eq([`Start ${c0} covers cells ${c0}–${c0 + 2}`, "→ step 2 cells right"]));
        ctx.caption(`Start ${c0} fits inside the ${st.pad ? "padded " : ""}row.`);
      } else {
        ctx.equation(ask("Step the window across the top row, two cells at a time."));
        ctx.caption(st.pad ? "Zero padding adds one cell on each side, so the padded row has 7 cells, numbered 0–6." : "Without padding the row has 5 cells, numbered 0–4.");
      }
    }
    const step = ctx.button("Step across", () => { st.k += 1; render(); }, { primary: true, role: "step" });
    const fill = ctx.button("Fill rows", () => { st.rows = true; st.k = starts().length; render(); }, { role: "fill" });
    F.segment(ctx, "Padding", [
      { value: 1, text: "P = 1", role: "pad-1" },
      { value: 0, text: "P = 0", role: "pad-0" },
    ], 1, (v) => { st.pad = v; st.k = 0; st.rows = false; render(); });
    render();
  });

  /* ---------- c04: each filter writes a map; count the parameters ---------- */

  Deck.widget("w12-filters", (ctx) => {
    const st = { b: false, count: false, depth: 1 };
    const pW = F.el("p");
    const pTotal = F.el("p");
    ctx.input.append(F.el("h3", { text: "Count per filter" }), pW, F.el("p", { text: "Biases per filter: 1" }), pTotal);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 860, 340, "A padded input, one or two 3 by 3 filters, and the 3 by 3 map each filter writes.");
      const d = st.depth;
      stack(svg, 20, 110 + (d - 1) * 14, 150, d, { fill: C.bank, stroke: C.rule });
      svg.appendChild(T(95 + (d - 1) * 7, 310, `input 5 × 5 × ${d}`, SM, "muted-text", "middle"));
      const rows = [[70, "A", true], [200, "B", st.b]];
      rows.forEach(([y, name, on]) => {
        const fy = y + (d - 1) * 14;
        stack(svg, 290, fy, 70, d, on ? { fill: C.tint } : { stroke: C.rule, dash: "6 6" });
        svg.appendChild(T(325 + (d - 1) * 7, fy + 46, name, FS, on ? "bold" : "muted-text", "middle"));
        if (!on) return;
        arrow(svg, 220 + (d - 1) * 14, 185, 282, fy + 35, C.rule);
        arrow(svg, 380 + (d - 1) * 14, fy + 35, 480, y + 45, C.accent);
        grid(svg, 490, y, 30, 3, 3, () => ({ fill: C.tint, stroke: C.accent }));
        svg.appendChild(T(600, y + 56, `map ${name}`, FS, null));
      });
      if (!st.b) svg.appendChild(T(490, 255, "no filter B yet", SM, "muted-text"));
      svg.appendChild(T(860, 330, `output 3 × 3 × ${st.b ? 2 : 1}`, FS, "result-text", "end"));
    }
    function render() {
      const f = st.b ? 2 : 1;
      const per = 9 * st.depth;
      const total = f * (per + 1);
      draw();
      pW.textContent = `Weights per filter: 3 × 3 × ${st.depth} = ${per}`;
      pTotal.innerHTML = st.count ? `<strong>Total: ${f} × (${per} + 1) = ${total}</strong>` : "";
      addB.disabled = st.b;
      if (st.count) {
        ctx.equation(F.eq([`Parameters = ${f} × (3 × 3 × ${st.depth} + 1)`, res(`= ${total}`), "·", `output 3 × 3 × ${f}`]));
        if (st.depth === 3) ctx.caption(`Three input channels make each filter 3 × 3 × 3: still ${f} map${f > 1 ? "s" : ""}, now ${total} parameters.`);
        else ctx.caption(`${f === 2 ? "Two filters" : "One filter"} with 9 weights and 1 bias each: ${total} learned values, whatever the output size.`);
      } else if (st.b) {
        ctx.equation(F.eq(["2 filters", res("→ output 3 × 3 × 2")]));
        ctx.caption("Filter B writes its own map: the number of filters sets the number of output channels.");
      } else {
        ctx.equation(F.eq(["1 filter", res("→ output 3 × 3 × 1")]));
        ctx.caption("Filter A slides over the whole padded input and writes one 3 × 3 map.");
      }
    }
    const addB = ctx.button("Add filter B", () => { st.b = true; render(); }, { primary: true, role: "add-b" });
    ctx.button("Count parameters", () => { st.count = true; render(); }, { role: "count" });
    F.segment(ctx, "Input depth", [
      { value: 1, text: "1", role: "depth-1", label: "Input depth 1" },
      { value: 3, text: "3", role: "depth-3", label: "Input depth 3" },
    ], 1, (v) => { st.depth = v; render(); });
    render();
  });

  /* ---------- c05: max and mean pooling, per channel ---------- */

  Deck.widget("w12-pool", (ctx) => {
    const M = [
      [[2, 6, 2], [4, 0, 0], [4, 0, 8]],
      [[1, 3, 5], [3, 1, 3], [5, 3, 1]],
    ];
    const pool = (m, r, c, mode) => {
      const v = [m[r][c], m[r][c + 1], m[r + 1][c], m[r + 1][c + 1]];
      return mode === "max" ? Math.max(...v) : v.reduce((a, b) => a + b, 0) / 4;
    };
    const st = { mode: "max", all: false };
    const pRule = F.el("p");
    ctx.input.append(F.el("h3", { text: "2 × 2 window, stride 1" }), F.el("p", { text: "Highlighted: 0, 0, 0, 8" }), pRule, F.el("p", { text: "Learned weights: 0" }));
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 900, 320, "Two 3 by 3 feature maps and their 2 by 2 pooled outputs.");
      const size = 60, y0 = 80, xs = [10, 470], ox = [270, 730], osz = 64;
      ["map 1", "map 2"].forEach((t, i) => svg.appendChild(T(xs[i] + 90, 50, t, FS, "muted-text", "middle")));
      ["pooled 1", "pooled 2"].forEach((t, i) => svg.appendChild(T(ox[i] + osz, 50, t, FS, "muted-text", "middle")));
      [0, 1].forEach((i) => arrow(svg, xs[i] + 3 * size + 8, y0 + 1.5 * size, ox[i] - 10, y0 + osz, i ? C.rule : C.accent));
      M.forEach((m, i) => {
        grid(svg, xs[i], y0, size, 3, 3, (r, c) => {
          const inWin = i === 0 && r >= 1 && c >= 1;
          return { fill: inWin ? C.tint : "#ffffff", text: m[r][c], cls: inWin ? "bold" : null };
        }, FS);
        grid(svg, ox[i], y0, osz, 2, 2, (r, c) => {
          const key = i === 0 && r === 1 && c === 1;
          const on = st.all || key;
          return {
            fill: key ? C.tint : "#ffffff", stroke: key ? C.accent : C.rule, sw: key ? 4 : 2, dash: on ? null : "6 6",
            text: on ? F.fmt(pool(m, r, c, st.mode), 2) : "", cls: key ? "result-text" : null,
          };
        }, FS);
      });
      frame(svg, xs[0] + size, y0 + size, 2 * size, 2 * size);
      svg.appendChild(T(450, 310, st.all ? "output 2 × 2 × 2" : "", FS, "result-text", "middle"));
    }
    function render() {
      draw();
      pRule.textContent = st.mode === "max" ? "max → 8" : "mean → 8 ÷ 4 = 2";
      trace.disabled = st.all;
      if (st.all) {
        ctx.equation(F.eq(["3 × 3 maps, 2 × 2 windows, stride 1", res("→ 2 × 2 × 2"), "· 0 weights"]));
        ctx.caption(`Each map is ${st.mode}-pooled on its own: two 3 × 3 maps become 2 × 2 × 2, and nothing is learned.`);
      } else if (st.mode === "max") {
        ctx.equation(F.eq(["max(0, 0, 0, 8)", res("= 8")]));
        ctx.caption("Max pooling keeps the peak: 8.");
      } else {
        ctx.equation(F.eq(["(0 + 0 + 0 + 8) ÷ 4", res("= 2")]));
        ctx.caption("Mean pooling spreads the peak over four cells: 2.");
      }
    }
    F.segment(ctx, "Rule", [
      { value: "max", text: "Max", role: "max" },
      { value: "mean", text: "Mean", role: "mean" },
    ], "max", (v) => { st.mode = v; render(); });
    const trace = ctx.button("Trace all windows", () => { st.all = true; render(); }, { primary: true, role: "trace" });
    render();
  });

  /* ---------- c06: receptive field of two stacked 3 × 3 layers ---------- */

  Deck.widget("w12-field", (ctx) => {
    const st = { s1: 1, step: 0 };
    const pL1 = F.el("p");
    const pL2 = F.el("p");
    ctx.input.append(F.el("h3", { text: "Per axis" }), F.el("p", { text: "r ← r + (K − 1) × j" }), F.el("p", { text: "then j ← j × s" }), pL1, pL2);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 920, 340, "The input, the first map and the second map, with one output of map 2 traced back to the input.");
      const cell = 24, cy = 190;
      const m1 = st.s1 === 1 ? 9 : 5;
      const m2 = m1 - 2;
      const c2 = (m2 - 1) / 2;
      const lo = c2 * st.s1;
      const hi = (c2 + 2) * st.s1 + 2;
      const X = { inp: 10, m1: 340, m2: 640 };
      const top = (k) => cy - (k * cell) / 2;
      svg.appendChild(T(X.inp, 40, "input 11 × 11", SM, "muted-text"));
      svg.appendChild(T(X.m1, 40, `map 1: ${m1} × ${m1}`, SM, "muted-text"));
      svg.appendChild(T(X.m2, 40, `map 2: ${m2} × ${m2}`, SM, "muted-text"));
      grid(svg, X.inp, top(11), cell, 11, 11, (r, c) => {
        const on = st.step >= 2 && r >= lo && r <= hi && c >= lo && c <= hi;
        return { fill: on ? C.tint : "#ffffff", stroke: on ? C.accent : C.rule, sw: on ? 2 : 1 };
      });
      grid(svg, X.m1, top(m1), cell, m1, m1, (r, c) => {
        const on = st.step >= 1 && r >= c2 && r <= c2 + 2 && c >= c2 && c <= c2 + 2;
        return { fill: on ? C.tint : "#ffffff", stroke: on ? C.accent : C.rule, sw: on ? 2 : 1 };
      });
      grid(svg, X.m2, top(m2), cell, m2, m2, (r, c) => {
        const on = r === c2 && c === c2;
        return { fill: on ? C.accent : "#ffffff", stroke: on ? C.accent : C.rule, sw: on ? 2 : 1 };
      });
      if (st.step >= 1) {
        frame(svg, X.m1 + c2 * cell, top(m1) + c2 * cell, 3 * cell, 3 * cell);
        arrow(svg, X.m2 - 10, cy, X.m1 + m1 * cell + 12, cy, C.accent);
      }
      if (st.step >= 2) {
        frame(svg, X.inp + lo * cell, top(11) + lo * cell, (hi - lo + 1) * cell, (hi - lo + 1) * cell);
        arrow(svg, X.m1 - 10, cy, X.inp + 11 * cell + 12, cy, C.accent);
        svg.appendChild(T(X.inp + 5.5 * cell, top(11) + 11 * cell + 44, `${hi - lo + 1} × ${hi - lo + 1}`, FS, "result-text", "middle"));
      }
    }
    function render() {
      draw();
      const r2 = 3 + 2 * st.s1;
      pL1.textContent = `Layer 1: r = 1 + 2 × 1 = 3, j = ${st.s1}`;
      pL2.innerHTML = `Layer 2: r = 3 + 2 × ${st.s1} = <strong>${r2}</strong>`;
      trace.disabled = st.step >= 2;
      if (st.step >= 2) {
        const gap = st.s1;
        ctx.equation(F.eq([`3 cells, centers ${gap} apart:`, `3 + ${gap} + ${gap}`, res(`= ${r2} → ${r2} × ${r2} input pixels`)]));
        ctx.caption(st.s1 === 1 ? "Those nine windows overlap and cover 5 × 5 input pixels." : "With first stride 2 the same 3 × 3 block of map 1 covers 7 × 7 input pixels.");
      } else if (st.step === 1) {
        ctx.equation(F.eq(["The map 2 output", res("← a 3 × 3 block of map 1")]));
        ctx.caption("The output reads a 3 × 3 block of map 1. Trace back again to reach the input.");
      } else {
        ctx.equation(ask("Trace the highlighted output in map 2 back to the input."));
        ctx.caption(st.s1 === 1 ? "Both layers use 3 × 3 filters with stride 1." : "Layer 1 now has stride 2, so its outputs sit two input pixels apart.");
      }
    }
    const trace = ctx.button("Trace back", () => { st.step += 1; render(); }, { primary: true, role: "trace" });
    F.segment(ctx, "First stride", [
      { value: 1, text: "1", role: "stride-1", label: "First stride 1" },
      { value: 2, text: "2", role: "stride-2", label: "First stride 2" },
    ], 1, (v) => { st.s1 = v; render(); });
    render();
  });

  /* ---------- c07: ReLU, pooling, flatten, dense head ---------- */

  Deck.widget("w12-head", (ctx) => {
    const A = [[1, -2, 0], [3, 2, -1], [0, 1, 4]];
    const PA = [[3, 2], [3, 4]];
    const PB = [[1, 2], [2, 1]];
    const FLAT = [3, 2, 3, 4, 1, 2, 2, 1];
    const st = { relu: false, head: false };
    const pA = F.el("p");
    const pB = F.el("p");
    ctx.input.append(F.el("h3", { text: "Follow one value" }), pA, pB);
    function strip(svg, on) {
      const names = ["conv", "ReLU", "max pool", "flatten", "dense"];
      const xs = [10, 160, 310, 500, 700];
      names.forEach((t, i) => {
        box(svg, xs[i], 10, t.length > 5 ? 160 : 120, 50, t, { on: on.includes(i), off: !on.includes(i), fs: SM });
        if (i) arrow(svg, xs[i - 1] + (names[i - 1].length > 5 ? 160 : 120) + 4, 35, xs[i] - 4, 35, C.rule);
      });
    }
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 880, 340, st.head ? "Pooled maps flattened to eight features, feeding two class scores." : "One 3 by 3 map of the convolution output, before and after ReLU.");
      if (!st.head) {
        strip(svg, st.relu ? [1] : [0]);
        const size = 60, y0 = 104;
        svg.appendChild(s("rect", { x: 30 + 16, y: y0 - 16, width: 3 * size, height: 3 * size, fill: C.faint, stroke: C.rule, "stroke-width": 2 }));
        svg.appendChild(T(30 + 3 * size + 24, y0 - 2, "B", SM, "muted-text"));
        grid(svg, 30, y0, size, 3, 3, (r, c) => {
          const key = r === 0 && c === 1;
          return { fill: key ? C.tint : "#ffffff", stroke: key ? C.rust : C.rule, sw: key ? 4 : 2, text: A[r][c], cls: key ? "bad-text" : null };
        }, FS);
        svg.appendChild(T(30 + 1.5 * size, y0 + 3 * size + 36, "map A (of 2)", SM, "muted-text", "middle"));
        arrow(svg, 290, y0 + 1.5 * size, 420, y0 + 1.5 * size, st.relu ? C.accent : C.rule);
        svg.appendChild(T(355, y0 + 1.5 * size - 16, "ReLU", FS, st.relu ? "accent-text" : "muted-text", "middle"));
        grid(svg, 440, y0, size, 3, 3, (r, c) => {
          const key = r === 0 && c === 1;
          if (!st.relu) return { dash: "6 6" };
          return { fill: key ? C.tint : "#ffffff", stroke: key ? C.accent : C.rule, sw: key ? 4 : 2, text: Math.max(0, A[r][c]), cls: key ? "result-text" : null };
        }, FS);
        svg.appendChild(T(440 + 1.5 * size, y0 + 3 * size + 36, "after ReLU", SM, "muted-text", "middle"));
        return;
      }
      strip(svg, [2, 3, 4]);
      const psz = 48;
      [[PA, 86, "A"], [PB, 196, "B"]].forEach(([m, y, name]) => {
        svg.appendChild(T(14, y + psz + 10, name, FS, "muted-text"));
        grid(svg, 46, y, psz, 2, 2, (r, c) => ({ fill: C.tint, stroke: C.accent, text: m[r][c] }), SM);
      });
      svg.appendChild(T(94, 330, "2 × 2 × 2", SM, "muted-text", "middle"));
      arrow(svg, 154, 210, 196, 210, C.accent);
      const fx = 206, fsz = 46, fy = 186;
      svg.appendChild(T(fx + 8 * fsz + 12, fy + fsz / 2 + 10, "8 features", SM, "muted-text"));
      grid(svg, fx, fy, fsz, 1, 8, (r, c) => ({ fill: C.tint, stroke: C.accent, text: FLAT[c] }), SM);
      const nx = 700;
      [["inspect", 110], ["clear", 250]].forEach(([t, y]) => {
        for (let c = 0; c < 8; c++) svg.appendChild(s("line", { x1: fx + c * fsz + fsz / 2, y1: y < fy ? fy : fy + fsz, x2: nx, y2: y + 25, stroke: C.rule, "stroke-width": 1.5 }));
        box(svg, nx, y, 170, 50, t, { on: true, fs: SM });
      });
      svg.appendChild(T(nx + 85, 330, "dense: 18 parameters", SM, "muted-text", "middle"));
    }
    function render() {
      draw();
      pA.textContent = st.head ? "Pooled: 2 × 2 × 2 = 8 values" : st.relu ? "ReLU(−2) = 0" : "Convolution output 3 × 3 × 2";
      pB.textContent = st.head ? "Flatten adds 0 weights" : "Value to follow: −2";
      relu.disabled = st.relu;
      head.disabled = st.head;
      if (st.head) {
        ctx.equation(F.eq(["2 × 2 × 2 pooled", "→ flatten: 8 features, 0 weights", res("→ dense: 8 × 2 + 2 = 18 parameters")]));
        ctx.caption("Flatten only rearranges the 8 pooled values; the dense head learns the weights for inspect and clear.");
      } else if (st.relu) {
        ctx.equation(F.eq(["ReLU(−2) = max(0, −2)", res("= 0")]));
        ctx.caption("ReLU turns the negative response into 0 and keeps the positive ones.");
      } else {
        ctx.equation(ask("Follow the highlighted value, −2, through ReLU."));
        ctx.caption("Convolution gave a 3 × 3 × 2 output; one value in map A is −2.");
      }
    }
    const relu = ctx.button("Follow one value", () => { st.relu = true; render(); }, { primary: true, role: "relu" });
    const head = ctx.button("Open the head", () => { st.relu = true; st.head = true; render(); }, { role: "head" });
    render();
  });

  /* ---------- c08: batch normalization ---------- */

  Deck.widget("w12-bn", (ctx) => {
    const RAW = [2, 2, 6, 6];
    const STD = RAW.map((v) => (v - 4) / 2);
    const AFF = STD.map((v) => 2 * v + 1);
    const st = { stage: 0 };
    ctx.input.append(
      F.el("h3", { text: "One channel, one batch" }),
      F.el("p", { text: "mean 4, standard deviation 2" }),
      F.el("p", { text: "standardize: (x − mean) ÷ sd" }),
      F.el("p", { text: "then: learned scale × value + learned shift" })
    );
    function line(svg, y, title, vals, on) {
      const px = (v) => 80 + (v + 2) * 70;
      svg.appendChild(T(20, y - 92, title, FS, on ? "bold" : "muted-text"));
      svg.appendChild(s("line", { class: "axis", x1: px(-2) - 20, y1: y, x2: px(8) + 20, y2: y }));
      for (let v = -2; v <= 8; v++) {
        svg.appendChild(s("line", { x1: px(v), y1: y - 6, x2: px(v), y2: y + 6, stroke: C.ink, "stroke-width": 2 }));
        svg.appendChild(T(px(v), y + 36, n(v), SM, "muted-text", "middle"));
      }
      if (!vals) return;
      const seen = {};
      vals.forEach((v) => {
        const k = (seen[v] = (seen[v] || 0) + 1);
        svg.appendChild(s("circle", { cx: px(v), cy: y - 22 - (k - 1) * 34, r: 15, fill: on ? C.accent : C.rule }));
      });
    }
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 880, 340, "Number lines showing the raw batch values and the values after batch normalization.");
      line(svg, 130, "Raw batch: [2, 2, 6, 6]", RAW, st.stage === 0);
      const px = (v) => 80 + (v + 2) * 70;
      svg.appendChild(s("line", { class: "guide", x1: px(4), y1: 50, x2: px(4), y2: 130 }));
      svg.appendChild(T(px(4) + 10, 66, "mean 4", SM, "accent-text"));
      const vals = st.stage === 0 ? null : st.stage === 1 ? STD : AFF;
      const title = st.stage === 0 ? "After: ?" : st.stage === 1 ? "Standardized: [−1, −1, 1, 1]" : "Scale 2, shift 1: [−1, −1, 3, 3]";
      line(svg, 290, title, vals, st.stage > 0);
    }
    function render() {
      draw();
      stdBtn.disabled = st.stage >= 1;
      affBtn.disabled = st.stage >= 2;
      if (st.stage === 2) {
        ctx.equation(F.eq(["2 × [−1, −1, 1, 1] + 1", res("= [−1, −1, 3, 3]")]));
        ctx.caption("Scale 2 and shift 1 move the peaks to −1 and 3. At evaluation, running estimates replace batch statistics.");
      } else if (st.stage === 1) {
        ctx.equation(F.eq(["(x − 4) ÷ 2", res("= [−1, −1, 1, 1]")]));
        ctx.caption("Mean 0 and standard deviation 1, but still two separate peaks: no bell curve appears.");
      } else {
        ctx.equation(F.eq(["mean 4", "·", "standard deviation 2"]));
        ctx.caption("Two levels, 2 and 6. Predict where they land after standardizing.");
      }
    }
    const stdBtn = ctx.button("Standardize", () => { st.stage = 1; render(); }, { primary: true, role: "standardize" });
    const affBtn = ctx.button("Apply scale 2, shift 1", () => { st.stage = 2; render(); }, { role: "affine" });
    render();
  });

  /* ---------- c09: a 1 × 1 convolution mixes channels ---------- */

  Deck.widget("w12-mix", (ctx) => {
    const V = [2, 1, 4];
    const st = { mixed: false, f2: false };
    const pF2 = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "At one pixel" }),
      F.el("p", { text: "Channels: [2, 1, 4]" }),
      F.el("p", { text: "Filter 1: [1, 0, −1], bias 0" }),
      pF2
    );
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 900, 320, "Three 4 by 4 channel maps with one pixel highlighted, and the output maps of the 1 by 1 filters.");
      const size = 36, y0 = 80, hr = 1, hc = 2;
      const xs = [0, 165, 330];
      ["ch 1", "ch 2", "ch 3"].forEach((t, i) => {
        svg.appendChild(T(xs[i] + 72, 56, t, SM, "muted-text", "middle"));
        grid(svg, xs[i], y0, size, 4, 4, (r, c) => {
          const on = r === hr && c === hc;
          return { fill: on ? C.tint : C.faint, stroke: on ? C.accent : C.rule, sw: on ? 4 : 1, text: on ? V[i] : "", cls: "bold" };
        });
      });
      arrow(svg, 486, y0 + 72, 540, y0 + 72, C.accent);
      svg.appendChild(T(513, y0 + 52, "1×1", SM, "accent-text", "middle"));
      const outs = [["out 1", st.mixed ? -2 : null, true], ["out 2", st.f2 ? 1 : null, st.f2]];
      outs.forEach(([t, v, on], i) => {
        const x = 560 + i * 170;
        svg.appendChild(T(x + 72, 56, t, SM, on ? "muted-text" : "muted-text", "middle"));
        grid(svg, x, y0, size, 4, 4, (r, c) => {
          const key = r === hr && c === hc;
          if (!on) return { dash: "5 5" };
          return { fill: key && v !== null ? C.tint : C.faint, stroke: key ? C.accent : C.rule, sw: key ? 4 : 1, text: key && v !== null ? v : "", cls: "result-text" };
        });
      });
      svg.appendChild(T(450, 290, st.mixed ? `height and width stay 4 × 4 · ${st.f2 ? 2 : 1} output channel${st.f2 ? "s" : ""}` : "", SM, "muted-text", "middle"));
    }
    function render() {
      draw();
      pF2.textContent = st.f2 ? "Filter 2: [0, 1, 0], bias 0" : "";
      mix.disabled = st.mixed;
      add.disabled = st.f2;
      if (st.f2) {
        ctx.equation(F.eq(["Filter 2: 2 × 0 + 1 × 1 + 4 × 0", res("= 1"), "· output 4 × 4 × 2"]));
        ctx.caption("A second filter adds a second output map. Height and width stay 4 × 4; only the channel count changes.");
      } else if (st.mixed) {
        ctx.equation(F.eq(["2 × 1 + 1 × 0 + 4 × (−1)", res("= −2")]));
        ctx.caption("The filter mixes the three channels at this pixel; neighboring pixels do not enter.");
      } else {
        ctx.equation(ask("Multiply the three channel values by the filter’s three weights and add."));
        ctx.caption("A 1 × 1 filter reads one pixel, through all three channels.");
      }
    }
    const mix = ctx.button("Mix channels", () => { st.mixed = true; render(); }, { primary: true, role: "mix" });
    const add = ctx.button("Add a filter", () => { st.mixed = true; st.f2 = true; render(); }, { role: "add" });
    render();
  });

  /* ---------- c10: VGG, Inception, ResNet ---------- */

  Deck.widget("w12-arch", (ctx) => {
    const st = { pick: null };
    const pWhat = F.el("p");
    ctx.input.append(F.el("h3", { text: "What passes on" }), pWhat);
    const WHAT = {
      vgg: "One path: each 3 × 3 layer feeds the next.",
      inception: "Parallel paths: their maps join along the channel axis.",
      resnet: "Two paths: the block’s output plus its own input.",
    };
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 960, 350, "Three block diagrams: VGG's stack of 3 by 3 layers, an Inception block's parallel branches, and a ResNet block's shortcut.");
      const on = (k) => st.pick === k;
      const off = (k) => st.pick !== null && st.pick !== k;
      // VGG
      const g1 = s("g", { opacity: off("vgg") ? 0.35 : 1 });
      g1.appendChild(T(130, 34, "VGG", FS, on("vgg") ? "accent-text" : "bold", "middle"));
      ["3×3 conv", "3×3 conv", "3×3 conv", "pool"].forEach((t, i) => {
        box(g1, 40, 56 + i * 72, 180, 50, t, { on: on("vgg"), fs: SM });
        if (i) arrow(g1, 130, 56 + i * 72 - 20, 130, 56 + i * 72 - 2, on("vgg") ? C.accent : C.rule);
      });
      svg.appendChild(g1);
      // Inception
      const g2 = s("g", { opacity: off("inception") ? 0.35 : 1 });
      const ix = 300;
      g2.appendChild(T(ix + 160, 34, "Inception", FS, on("inception") ? "accent-text" : "bold", "middle"));
      box(g2, ix + 90, 56, 140, 50, "input", { on: on("inception"), fs: SM });
      const br = ["1×1", "3×3", "5×5", "pool"];
      br.forEach((t, i) => {
        const bx = ix + i * 82;
        g2.appendChild(s("line", { x1: ix + 160, y1: 106, x2: bx + 37, y2: 160, stroke: on("inception") ? C.accent : C.rule, "stroke-width": 3 }));
        box(g2, bx, 160, 74, 50, t, { on: on("inception"), fs: SM });
        g2.appendChild(s("line", { x1: bx + 37, y1: 210, x2: ix + 160, y2: 264, stroke: on("inception") ? C.accent : C.rule, "stroke-width": 3 }));
      });
      box(g2, ix + 70, 264, 180, 50, "concatenate", { on: on("inception"), fs: SM });
      svg.appendChild(g2);
      // ResNet
      const g3 = s("g", { opacity: off("resnet") ? 0.35 : 1 });
      const rx = 690;
      g3.appendChild(T(rx + 110, 34, "ResNet", FS, on("resnet") ? "accent-text" : "bold", "middle"));
      box(g3, rx + 40, 56, 120, 50, "x", { on: on("resnet"), fs: SM });
      arrow(g3, rx + 100, 106, rx + 100, 146, on("resnet") ? C.accent : C.rule);
      box(g3, rx + 20, 148, 160, 60, "block F", { on: on("resnet"), fs: SM });
      arrow(g3, rx + 100, 208, rx + 100, 252, on("resnet") ? C.accent : C.rule);
      g3.appendChild(s("circle", { cx: rx + 100, cy: 280, r: 26, fill: on("resnet") ? C.tint : "#ffffff", stroke: on("resnet") ? C.accent : C.rule, "stroke-width": 4 }));
      g3.appendChild(T(rx + 100, 291, "+", FS, "bold", "middle"));
      g3.appendChild(s("path", { d: `M${rx + 160} 81 H${rx + 240} V280 H${rx + 130}`, fill: "none", stroke: on("resnet") ? C.accent : C.rule, "stroke-width": 4, "stroke-dasharray": "12 8" }));
      g3.appendChild(T(rx + 250, 190, "x", FS, on("resnet") ? "accent-text" : "muted-text"));
      g3.appendChild(T(rx + 100, 340, "F(x) + x", SM, on("resnet") ? "result-text" : "muted-text", "middle"));
      svg.appendChild(g3);
    }
    function render() {
      draw();
      pWhat.textContent = st.pick ? WHAT[st.pick] : "Select an architecture.";
      if (st.pick === "vgg") {
        ctx.equation(F.eq(["3×3 → 3×3 → 3×3 → pool", res("one path of small filters")]));
        ctx.caption("VGG stacks 3 × 3 layers; depth builds a larger receptive field from small filters.");
      } else if (st.pick === "inception") {
        ctx.equation(F.eq(["1×1 · 3×3 · 5×5 · pool in parallel", res("→ concatenate channels")]));
        ctx.caption("Inception looks at several scales at once and joins the maps along the channel axis.");
      } else if (st.pick === "resnet") {
        ctx.equation(F.eq(["output = F(x) + x", res("the shortcut adds the input")]));
        ctx.caption("ResNet adds the block’s input to its output, giving information and gradients a direct route.");
      } else {
        ctx.equation(ask("Select an architecture to highlight its path."));
        ctx.caption("Recognize each design by how its paths join.");
      }
    }
    F.segment(ctx, "Architecture", [
      { value: "vgg", text: "VGG", role: "vgg" },
      { value: "inception", text: "Inception", role: "inception" },
      { value: "resnet", text: "ResNet", role: "resnet" },
    ], null, (v) => { st.pick = v; render(); });
    render();
  });

  /* ---------- c11: a residual block ---------- */

  Deck.widget("w12-residual", (ctx) => {
    const st = { joined: false, three: false, proj: false };
    const pF = F.el("p");
    const pW = F.el("p");
    ctx.input.append(F.el("h3", { text: "Shapes must match" }), F.el("p", { text: "x = [2, 1]" }), pF, pW);
    function col(svg, x, y, vals, opts) {
      const o = opts || {};
      grid(svg, x, y, 56, vals.length, 1, (r) => ({
        fill: o.fill || "#ffffff", stroke: o.stroke || C.rule, sw: o.stroke ? 4 : 2, dash: o.dash || null,
        text: vals[r] === null ? "" : vals[r], cls: o.cls || null,
      }), FS);
    }
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 880, 350, "A residual block: x goes through the learned block F and also along a shortcut, and the two paths add at a plus sign.");
      const y0 = 70;
      const fx = st.three ? [-1, 3, 0] : [-1, 3];
      const mismatch = st.three && !st.proj;
      const outVals = st.three ? (st.proj ? [1, 4, 3] : null) : [1, 4];
      svg.appendChild(T(48, 50, "x", FS, "bold", "middle"));
      col(svg, 20, y0, [2, 1]);
      arrow(svg, 84, y0 + 40, 140, y0 + 40, C.ink);
      box(svg, 146, y0, 170, 80, "block F", { on: true, fs: FS });
      arrow(svg, 320, y0 + 40, 372, y0 + 40, C.ink);
      svg.appendChild(T(406, 50, "F(x)", FS, "bold", "middle"));
      col(svg, 378, y0, fx, { fill: C.tint, stroke: C.accent });
      const px = 520, py = 175;
      arrow(svg, 440, y0 + 60, px - 22, py - 18, C.ink);
      svg.appendChild(s("circle", { cx: px, cy: py, r: 28, fill: mismatch ? "#f6e8e3" : C.tint, stroke: mismatch ? C.rust : C.accent, "stroke-width": 4 }));
      svg.appendChild(T(px, py + 11, "+", FS, "bold", "middle"));
      // shortcut
      const sy = 300;
      const pathCol = st.proj ? C.accent : mismatch ? C.rust : C.accent;
      svg.appendChild(s("path", { d: `M48 ${y0 + 112} V${sy} H${px} V${py + 30}`, fill: "none", stroke: pathCol, "stroke-width": 4, "stroke-dasharray": "12 8" }));
      svg.appendChild(T(64, sy - 14, "shortcut", SM, "muted-text"));
      if (st.proj) {
        box(svg, 210, sy - 28, 90, 56, "Wₛ", { on: true, fs: FS });
        svg.appendChild(T(320, sy - 38, "Wₛx = [2, 1, 3]", SM, "accent-text"));
      }
      if (mismatch) svg.appendChild(T(px + 44, py - 40, "2 ≠ 3 channels", SM, "bad-text"));
      arrow(svg, px + 30, py, 640, py, C.ink);
      svg.appendChild(T(674, 50, "output", FS, "bold", "middle"));
      const shown = st.joined || st.proj;
      if (outVals && shown) col(svg, 646, y0 + 20, outVals, { fill: C.tint, stroke: C.accent, cls: "result-text" });
      else col(svg, 646, y0 + 20, (st.three ? [null, null, null] : [null, null]), { dash: "6 6" });
      if (mismatch && st.joined) svg.appendChild(T(674, y0 + 250, "cannot add", SM, "bad-text", "middle"));
    }
    function render() {
      draw();
      pF.textContent = st.three ? "F(x) = [−1, 3, 0]" : "F(x) = [−1, 3]";
      pW.textContent = st.proj ? "Wₛ rows: [1, 0], [0, 1], [1, 1]" : "";
      join.disabled = st.joined;
      three.disabled = st.three;
      proj.disabled = !st.three || st.proj;
      if (st.proj) {
        ctx.equation(F.eq(["Wₛx = [2, 1, 3]", "→ [−1, 3, 0] + [2, 1, 3]", res("= [1, 4, 3]")]));
        ctx.caption("A learned projection (a 1 × 1 convolution) reshapes the shortcut; then the paths add as before.");
      } else if (st.three) {
        ctx.equation(F.eq(["[−1, 3, 0] + [2, 1]", bad("shapes 3 and 2 do not match")]));
        ctx.caption("F now outputs three channels, but the shortcut still carries two: they cannot be added.");
      } else if (st.joined) {
        ctx.equation(F.eq(["[−1, 3] + [2, 1]", res("= [1, 4]")]));
        ctx.caption("Coordinate-wise addition: the block only has to learn the change from x, and gradients get a direct route back.");
      } else {
        ctx.equation(ask("The shortcut carries x around the block. Join the two paths."));
        ctx.caption("Two paths reach the plus sign: F(x) and x itself.");
      }
    }
    const join = ctx.button("Join the paths", () => { st.joined = true; render(); }, { primary: true, role: "join" });
    const three = ctx.button("F gives three channels", () => { st.three = true; render(); }, { role: "three" });
    const proj = ctx.button("Project the shortcut", () => { st.proj = true; st.joined = true; render(); }, { role: "project" });
    render();
  });

  /* ---------- c12: transfer learning for canal inspection ---------- */

  Deck.widget("w12-transfer", (ctx) => {
    const RES = [["from scratch", 13], ["frozen backbone", 15], ["fine-tuned", 17]];
    const st = { replaced: false, compared: false };
    const pPick = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "Canal task" }),
      F.el("p", { text: "Labels: inspect, clear" }),
      F.el("p", { text: "Held out: 20 images from another canal" }),
      pPick
    );
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 940, 350, "A pretrained backbone feeding a classification head, and the held-out results of three training choices.");
      box(svg, 10, 30, 270, 70, "pretrained backbone", { fs: FS });
      arrow(svg, 284, 65, 336, 65, C.ink);
      if (st.replaced) {
        box(svg, 340, 30, 260, 70, "new head: 2 scores", { on: true, fs: FS });
        arrow(svg, 604, 65, 656, 65, C.accent);
        svg.appendChild(T(664, 76, "inspect · clear", FS, "result-text"));
      } else {
        box(svg, 340, 30, 260, 70, "1,000-class head", { fs: FS });
        arrow(svg, 604, 65, 656, 65, C.ink);
        svg.appendChild(T(664, 76, "1,000 labels", FS, "muted-text"));
      }
      const by = 160;
      svg.appendChild(T(10, by - 20, "Correct on the same 20 held-out images (toy validation)", SM, "muted-text"));
      if (!st.compared) {
        svg.appendChild(s("rect", { x: 10, y: by, width: 900, height: 170, rx: 8, fill: "none", stroke: C.rule, "stroke-width": 2, "stroke-dasharray": "8 8" }));
        svg.appendChild(T(460, by + 96, "compare the choices to fill this in", SM, "muted-text", "middle"));
        return;
      }
      const sc = 24;
      RES.forEach(([t, v], i) => {
        const y = by + 12 + i * 54;
        const best = v === 17;
        svg.appendChild(T(250, y + 32, t, FS, best ? "bold" : null, "end"));
        svg.appendChild(s("rect", { x: 270, y: y + 4, width: 20 * sc, height: 38, fill: C.faint, stroke: C.rule, "stroke-width": 1 }));
        svg.appendChild(s("rect", { x: 270, y: y + 4, width: v * sc, height: 38, fill: best ? C.accent : "#b9b0da" }));
        svg.appendChild(T(270 + 20 * sc + 14, y + 32, `${v} / 20`, FS, best ? "result-text" : null));
      });
    }
    function render() {
      draw();
      pPick.innerHTML = st.compared ? "<strong>Choose: fine-tuned, 17 of 20</strong>" : "";
      replace.disabled = st.replaced;
      compare.disabled = st.compared;
      if (st.compared) {
        ctx.equation(F.eq(["Same 20 held-out images:", "scratch 13 · frozen 15", res("· fine-tuned 17")]));
        ctx.caption("On this toy validation split the fine-tuned backbone does best; a different canal would need its own check.");
      } else if (st.replaced) {
        ctx.equation(F.eq(["backbone kept", "· new head with 2 scores", res("inspect, clear")]));
        ctx.caption("Replace the head, then train on labeled canal images.");
      } else {
        ctx.equation(ask("The 1,000-class head does not match the two canal labels. Replace it."));
        ctx.caption("The backbone’s features were learned on a large, general image task.");
      }
    }
    const replace = ctx.button("Replace the head", () => { st.replaced = true; render(); }, { primary: true, role: "replace" });
    const compare = ctx.button("Compare training choices", () => { st.replaced = true; st.compared = true; render(); }, { role: "compare" });
    render();
  });
})();
