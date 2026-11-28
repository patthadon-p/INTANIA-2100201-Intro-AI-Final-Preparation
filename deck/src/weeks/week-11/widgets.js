/* Week 11 widgets: dense neural networks, laid out as worked examples
   (docs/ux-ui/selected-design.md). Content: docs/html-slide-spec/week-11.md.
   Desktop geometry only for now (1 SVG unit = 1 stage px, labels 32 px);
   phones scale these drawings down until the later phone phase.
   All readings, weights and losses are synthetic teaching data. */
(function () {
  "use strict";

  const F = window.DeckFig;
  const s = F.svg;
  const T = F.text;
  const Deck = window.Deck;
  const FS = 32;
  const ask = F.ask;
  const res = F.res;
  const fmt = F.fmt;

  /* A simple HTML table: header cells, then rows of cell contents (HTML). */
  function table(head, rows, cls) {
    const t = F.el("table", { class: "data-table " + (cls || "") });
    t.appendChild(F.el("thead", {}, [F.el("tr", {}, head.map((h) => F.el("th", { scope: "col", html: h })))]));
    const body = F.el("tbody");
    const cells = rows.map((r) => {
      const tds = r.map((c, i) => F.el(i ? "td" : "th", i ? { html: c } : { scope: "row", html: c }));
      body.appendChild(F.el("tr", {}, tds));
      return tds;
    });
    t.appendChild(body);
    t.cells = cells;
    return t;
  }

  function arrowHead(x, y, dir) {
    const d = dir === "left" ? `M${x + 14} ${y - 9} L${x} ${y} L${x + 14} ${y + 9}` : `M${x - 14} ${y - 9} L${x} ${y} L${x - 14} ${y + 9}`;
    return s("path", { d, fill: "none", stroke: "#292848", "stroke-width": 3 });
  }

  /* ---------- title ---------- */

  Deck.widget("w11-title-art", (ctx) => {
    const svg = F.canvas(ctx.figure, 800, 300, "Wind, humidity and a satellite feature feed two neurons, which produce a prediction compared with the station reading.");
    const ins = [["wind", 50], ["humidity", 150], ["satellite", 250]];
    const neurons = [100, 200];
    ins.forEach(([, y]) => neurons.forEach((ny) => svg.appendChild(s("line", { class: "axis", x1: 196, y1: y, x2: 404, y2: ny, "stroke-width": 2, stroke: "#a9a3c6" }))));
    neurons.forEach((ny) => svg.appendChild(s("line", { class: "axis", x1: 476, y1: ny, x2: 560, y2: 150, "stroke-width": 2, stroke: "#a9a3c6" })));
    ins.forEach(([label, y]) => {
      svg.appendChild(s("circle", { cx: 170, cy: y, r: 26, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 3 }));
      svg.appendChild(T(130, y + 11, label, FS, null, "end"));
    });
    neurons.forEach((ny) => svg.appendChild(s("circle", { cx: 440, cy: ny, r: 36, fill: "#ffffff", stroke: "#a9a3c6", "stroke-width": 4 })));
    svg.append(
      s("rect", { x: 560, y: 110, width: 236, height: 80, rx: 8, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 3 }),
      T(678, 162, "prediction", FS, "bold", "middle"),
      s("rect", { x: 560, y: 212, width: 236, height: 80, rx: 8, fill: "#ffffff", stroke: "#a9a3c6", "stroke-width": 3, "stroke-dasharray": "10 8" }),
      T(678, 264, "station reading", FS, "muted-text", "middle")
    );
  });

  /* ---------- c01: a boundary that generalizes ---------- */

  Deck.widget("w11-boundary", (ctx) => {
    const TRAIN = [
      { w: 2, h: 8, k: "R" }, { w: 3, h: 6, k: "R" }, { w: 1, h: 5, k: "R" }, { w: 7.5, h: 4.5, k: "R", odd: true },
      { w: 6.5, h: 1.5, k: "U" }, { w: 6, h: 2, k: "U" }, { w: 8.5, h: 7.5, k: "U" }, { w: 9, h: 8, k: "U" },
    ];
    const NEW = [{ w: 7, h: 5.5, k: "U" }, { w: 8.3, h: 4, k: "U" }];
    let showNew = false;
    const pErr = F.el("p");
    const pNew = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "Two candidate boundaries" }),
      F.el("p", { class: "legend", html: `${F.cm("R")}Poor air ${F.cm("U")}Good air` }),
      F.el("p", { html: "<strong>Straight:</strong> wind = 5" }),
      F.el("p", { html: "<strong>Winding:</strong> wind = 5, plus a loop around one unusual Poor day" }),
      pErr,
      pNew
    );
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 860, 310, "Training days on wind and humidity axes with a straight and a winding boundary.");
      const px = (w) => 90 + w * 72;
      const py = (h) => 270 - h * 25;
      svg.append(
        s("line", { class: "axis", x1: px(0), y1: py(0), x2: px(10), y2: py(0) }),
        s("line", { class: "axis", x1: px(0), y1: py(0), x2: px(0), y2: py(10) }),
        T(px(10), 306, "wind", FS, "muted-text", "end"),
        T(px(0) + 14, py(10) + 12, "humidity", FS, "muted-text"),
        s("line", { x1: px(5), y1: py(0), x2: px(5), y2: py(10), stroke: "#62539d", "stroke-width": 5 }),
        T(px(5) - 12, py(10) + 6, "straight", FS, "accent-text", "end"),
        s("ellipse", { cx: px(7.5), cy: py(4.5), rx: 1.2 * 72, ry: 1.3 * 25 + 6, fill: "none", stroke: "#292848", "stroke-width": 4, "stroke-dasharray": "12 8" }),
        T(px(7.5) + 100, py(4.5) - 30, "winding", FS, "bold")
      );
      TRAIN.forEach((d) => svg.appendChild(F.marker(d.k, px(d.w), py(d.h), 14)));
      if (showNew) {
        NEW.forEach((d) => svg.appendChild(s("circle", { cx: px(d.w), cy: py(d.h), r: 15, fill: "none", stroke: "#006c66", "stroke-width": 5 })));
        svg.appendChild(T(px(9.6), py(2.6), "new days", FS, "muted-text", "end"));
      }
    }
    function render() {
      draw();
      pErr.innerHTML = "Training errors: straight <strong>1</strong>, winding <strong>0</strong>";
      pNew.innerHTML = showNew ? "New days right: straight <strong>2/2</strong>, winding <strong>0/2</strong>" : "";
      if (showNew) {
        ctx.equation(F.eq(["New days near the bend:", "straight 2 of 2 right", "·", res("winding 0 of 2 right")]));
        ctx.caption("Both new days near the bend are Good air: the straight boundary gets them right, the winding one gets both wrong.");
      } else {
        ctx.equation(F.eq(["Training errors:", "straight boundary 1", "·", "winding boundary 0"]));
        ctx.caption("The winding boundary fits every training day, including one unusual Poor day. Which one will hold up?");
      }
    }
    const btn = ctx.button("New days", () => {
      showNew = !showNew;
      btn.setAttribute("aria-pressed", String(showNew));
      render();
    }, { primary: true, pressed: false, role: "new-days" });
    render();
  });

  /* ---------- c02: one dense layer by hand ---------- */

  Deck.widget("w11-dense", (ctx) => {
    const X = [2, 1, 3];
    const N = [{ w: [1, -1, 1], b: 1 }, { w: [-1, 2, 0], b: -2 }];
    const sign = (v) => (v < 0 ? "−" + Math.abs(v) : String(v));
    const st = { k: 0, act: "relu" };
    // Small network diagram in the input area.
    const net = F.el("div");
    ctx.input.append(F.el("h3", { text: "Inputs x = [2, 1, 3]" }), net);
    function drawNet() {
      net.innerHTML = "";
      const svg = F.canvas(net, 440, 270, "Three inputs connected to two neurons.");
      const ins = [["wind", 40], ["humidity", 135], ["satellite", 230]];
      const ns = [85, 185];
      ins.forEach(([, y], i) => ns.forEach((ny, j) => {
        const term = j * 4 + i; // order of terms: n1 w1..w3, b1, n2 w1..w3, b2
        svg.appendChild(s("line", { x1: 196, y1: y, x2: 336, y2: ny, stroke: st.k > term ? "#62539d" : "#c9c4dc", "stroke-width": st.k > term ? 5 : 3 }));
      }));
      ins.forEach(([label, y], i) => {
        svg.appendChild(s("circle", { cx: 170, cy: y, r: 24, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 3 }));
        svg.appendChild(T(170, y + 11, String(X[i]), FS, "bold", "middle"));
        svg.appendChild(T(136, y + 11, label, FS, null, "end"));
      });
      ns.forEach((ny, j) => {
        svg.appendChild(s("circle", { cx: 370, cy: ny, r: 34, fill: "#ffffff", stroke: "#62539d", "stroke-width": 4 }));
        svg.appendChild(T(370, ny + 11, `n${j + 1}`, FS, "bold", "middle"));
      });
    }
    // The worked calculation as an aligned table.
    const head = ["", "wind", "humidity", "satellite", "bias", "z", "a"];
    const rows = [];
    N.forEach((n, j) => {
      rows.push([`neuron ${j + 1}: w`, ...n.w.map(sign), (n.b < 0 ? "−" : "+") + Math.abs(n.b), "", ""]);
      rows.push(["product", "", "", "", "", "", ""]);
    });
    const tbl = table(head, rows, "compact");
    ctx.figure.appendChild(tbl);
    const ACT = {
      relu: (z) => Math.max(0, z),
      sigmoid: (z) => 1 / (1 + Math.exp(-z)),
      tanh: (z) => Math.tanh(z),
    };
    function render() {
      drawNet();
      const z = N.map((n) => n.w.reduce((acc, w, i) => acc + w * X[i], 0) + n.b);
      N.forEach((n, j) => {
        const r = tbl.cells[j * 2 + 1];
        for (let i = 0; i < 4; i++) {
          const term = j * 4 + i;
          r[i + 1].textContent = st.k > term ? sign(i < 3 ? n.w[i] * X[i] : n.b) : "";
        }
        const done = st.k >= (j + 1) * 4;
        r[5].textContent = done ? sign(z[j]) : "";
        r[6].textContent = st.k >= 8 ? fmt(ACT[st.act](z[j]), 3).replace("-", "−") : "";
      });
      nextBtn.disabled = st.k >= 8;
      if (st.k < 4) {
        ctx.equation(st.k === 0 ? ask("Add the terms one at a time: input × weight, then the bias.") : F.eq([`z₁ so far = ${tbl.cells[1].slice(1, st.k + 1).map((c) => c.textContent).join(" + ").replace(/\+ −/g, "− ")}`]));
        ctx.caption(st.k === 0 ? "Each neuron multiplies every input by its weight, adds a bias, then applies an activation." : `Neuron 1: ${st.k} of 4 terms added.`);
      } else if (st.k < 8) {
        ctx.equation(F.eq(["z₁ = 2·1 + 1·(−1) + 3·1 + 1 = 5", "·", `neuron 2: ${st.k - 4} of 4 terms`]));
        ctx.caption(`Neuron 1 gives z₁ = 5. Neuron 2: ${st.k - 4} of 4 terms added.`);
      } else if (st.act === "relu") {
        ctx.equation(F.eq(["z = [5, −2]", "→ ReLU → a = [5, 0]"]));
        ctx.caption("z = [5, −2]; ReLU keeps 5 and maps −2 to 0, so the outputs are [5, 0].");
      } else if (st.act === "sigmoid") {
        ctx.equation(F.eq(["z₂ = −2", res("→ sigmoid(−2) ≈ 0.119")]));
        ctx.caption("At z = −2, sigmoid gives ≈ 0.119 instead of 0.");
      } else {
        ctx.equation(F.eq(["z₂ = −2", res("→ tanh(−2) ≈ −0.964")]));
        ctx.caption("At z = −2, tanh gives ≈ −0.964: tanh keeps the sign.");
      }
    }
    const nextBtn = ctx.button("Add next term", () => { st.k = Math.min(8, st.k + 1); render(); }, { primary: true, role: "next-term" });
    ctx.button("Show all", () => { st.k = 8; render(); }, { role: "show-all" });
    F.segment(ctx, "Activation", [
      { value: "relu", text: "ReLU", role: "act-relu" },
      { value: "sigmoid", text: "sigmoid", role: "act-sigmoid" },
      { value: "tanh", text: "tanh", role: "act-tanh" },
    ], "relu", (v) => { st.act = v; if (st.k < 8) st.k = 8; render(); });
    render();
  });

  /* ---------- c03: parameters do not grow with the batch ---------- */

  Deck.widget("w11-count", (ctx) => {
    let n = 1;
    ctx.input.append(
      F.el("h3", { text: "Count the parameters" }),
      F.el("p", { text: "Weights: 3 inputs × 2 neurons = 6" }),
      F.el("p", { text: "Biases: one per neuron = 2" }),
      F.el("p", { html: "<strong>Total: 8</strong>, for any batch size" })
    );
    function grid(svg, x, y, rows, cols, cell, label, fill) {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        svg.appendChild(s("rect", { x: x + c * cell, y: y + r * cell, width: cell - 4, height: cell - 4, rx: 4, fill, stroke: "#62539d", "stroke-width": 2 }));
      }
      svg.appendChild(T(x + (cols * cell) / 2, y + rows * cell + 40, label, FS, "bold", "middle"));
      return x + cols * cell;
    }
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 860, 260, "Matrix shapes for one dense layer: Z equals W transpose times X plus b.");
      const cell = 44;
      let x = 0;
      x = grid(svg, x, 40, 2, n, cell, `Z ${"2×" + n}`, "#f0edf8") + 20;
      svg.appendChild(T(x, 115, "=", FS, "bold"));
      x += 40;
      x = grid(svg, x, 40, 2, 3, cell, "Wᵀ 2×3", "#ffffff") + 16;
      x = grid(svg, x, 18, 3, n, cell, `X ${"3×" + n}`, "#ffffff") + 20;
      svg.appendChild(T(x, 115, "+", FS, "bold"));
      x += 40;
      grid(svg, x, 40, 2, 1, cell, n > 1 ? "b, repeated" : "b 2×1", "#ffffff");
    }
    function render() {
      draw();
      if (n === 1) {
        ctx.equation(F.eq(["Parameters = (3 + 1) × 2 = 8", "·", "one sample → output 2 × 1"]));
        ctx.caption("One sample: two outputs from 6 weights and 2 biases.");
      } else {
        ctx.equation(F.eq(["Parameters = (3 + 1) × 2 = 8", "·", "X 3 × 4, W 3 × 2", res("→ Z = WᵀX + b is 2 × 4")]));
        ctx.caption("Four samples give a 2 × 4 output, and the same 8 parameters serve every sample.");
      }
    }
    F.segment(ctx, "Batch size", [
      { value: 1, text: "1 sample", role: "batch-1" },
      { value: 4, text: "4 samples", role: "batch-4" },
    ], 1, (v) => { n = v; render(); });
    render();
  });

  /* ---------- c04: a hidden ReLU bends the boundary ---------- */

  Deck.widget("w11-bend", (ctx) => {
    const C = [{ x: [0, 0], k: "U" }, { x: [1, 1], k: "U" }, { x: [1, 0], k: "R" }, { x: [0, 1], k: "R" }];
    let mode = "affine";
    const relu = (v) => Math.max(0, v);
    const tbl = table(["x₁, x₂", "band", "h₁", "h₂", "h₁ + h₂"], C.map((c) => [`(${c.x[0]}, ${c.x[1]})`, `${F.cm(c.k)}${c.k === "R" ? "Poor" : "Good"}`, "", "", ""]), "compact");
    ctx.input.append(F.el("h3", { text: "Four corners" }), tbl);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 700, 320, "The unit square with its four corners and the boundary of the chosen model.");
      const px = (v) => 180 + v * 260;
      const py = (v) => 290 - v * 260;
      if (mode === "relu") {
        svg.append(
          s("path", { d: `M${px(0)} ${py(0.5)} L${px(0)} ${py(1)} L${px(0.5)} ${py(1)} Z`, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 4 }),
          s("path", { d: `M${px(0.5)} ${py(0)} L${px(1)} ${py(0)} L${px(1)} ${py(0.5)} Z`, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 4 }),
          T(px(1) + 24, py(0.75), "h₁ + h₂ > 0.5", FS, "accent-text")
        );
      } else {
        svg.append(
          s("line", { x1: px(-0.1), y1: py(0.6), x2: px(0.6), y2: py(-0.1), stroke: "#62539d", "stroke-width": 5 }),
          T(px(1) + 24, py(0.75), "a straight line:", FS, "accent-text"),
          T(px(1) + 24, py(0.75) + 42, "(1, 1) is on", FS),
          T(px(1) + 24, py(0.75) + 84, "the wrong side", FS)
        );
      }
      svg.append(
        s("rect", { x: px(0), y: py(1), width: 260, height: 260, fill: "none", stroke: "#a9a3c6", "stroke-width": 2 }),
        T(px(0.5), 318, "x₁", FS, "muted-text", "middle"),
        T(px(0) - 24, py(0.5) + 10, "x₂", FS, "muted-text", "end")
      );
      C.forEach((c) => svg.appendChild(F.marker(c.k, px(c.x[0]), py(c.x[1]), 18)));
    }
    function render() {
      draw();
      C.forEach((c, i) => {
        const h1 = relu(c.x[0] - c.x[1]);
        const h2 = relu(c.x[1] - c.x[0]);
        const cells = tbl.cells[i];
        cells[2].textContent = mode === "relu" ? String(h1) : "";
        cells[3].textContent = mode === "relu" ? String(h2) : "";
        cells[4].textContent = mode === "relu" ? String(h1 + h2) : "";
      });
      if (mode === "relu") {
        ctx.equation(F.eq(["h₁ = ReLU(x₁ − x₂), h₂ = ReLU(x₂ − x₁)", "→ h₁ + h₂ = 1 at (1, 0) and (0, 1)", "· 0 at (0, 0) and (1, 1)"]));
        ctx.caption("With a hidden ReLU, h₁ + h₂ > 0.5 picks out exactly (1, 0) and (0, 1): the boundary bends.");
      } else {
        ctx.equation(F.eq(["Stacked weighted sums = one affine map", "→ one straight line, at least one corner wrong"]));
        ctx.caption("Without an activation, any straight line leaves at least one corner on the wrong side.");
      }
    }
    F.segment(ctx, "Model", [
      { value: "affine", text: "Affine only", role: "affine" },
      { value: "relu", text: "Hidden ReLU", role: "relu" },
    ], "affine", (v) => { mode = v; render(); });
    render();
  });

  /* ---------- c05: softmax ---------- */

  Deck.widget("w11-softmax", (ctx) => {
    const BANDS = ["Low", "Medium", "High"];
    const st = { converted: false, shifted: false };
    const pLog = F.el("p");
    const pExp = F.el("p");
    const pP = F.el("p");
    ctx.input.append(F.el("h3", { text: "Bands: Low, Medium, High" }), pLog, pExp, pP);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 860, 300, "Bar charts of the logits and the softmax probabilities for three bands.");
      const logits = st.shifted ? [1, 1, 1 + Math.LN2] : [0, 0, Math.LN2];
      const logitText = st.shifted ? ["1", "1", "1 + ln 2"] : ["0", "0", "ln 2"];
      const probs = [0.25, 0.25, 0.5];
      function chart(x0, title, vals, labels, max, show) {
        svg.appendChild(T(x0, 30, title, FS, "muted-text bold"));
        svg.appendChild(s("line", { class: "axis", x1: x0, y1: 240, x2: x0 + 380, y2: 240 }));
        vals.forEach((v, i) => {
          const x = x0 + 20 + i * 125;
          const h = (v / max) * 160;
          if (show) {
            svg.appendChild(s("rect", { x, y: 240 - h, width: 90, height: Math.max(h, 2), fill: i === 2 ? "#62539d" : "#b9b0da" }));
            svg.appendChild(T(x + 45, 240 - h - 10, labels[i], FS, null, "middle"));
          } else {
            svg.appendChild(s("rect", { class: "bar-cover", x, y: 120, width: 90, height: 120 }));
            svg.appendChild(T(x + 45, 196, "?", FS, "mark-unknown", "middle"));
          }
          svg.appendChild(T(x + 45, 284, BANDS[i], FS, "muted-text", "middle"));
        });
      }
      chart(0, "Logits", logits, logitText, 2, true);
      chart(450, "Probabilities", probs, ["¼", "¼", "½"], 0.6, st.converted);
    }
    function render() {
      draw();
      pLog.textContent = st.shifted ? "Logits: [1, 1, 1 + ln 2]" : "Logits: [0, 0, ln 2]";
      pExp.textContent = st.converted ? (st.shifted ? "exp: [e, e, 2e], sum 4e" : "exp: [1, 1, 2], sum 4") : "";
      pP.innerHTML = st.converted ? "<strong>p = [¼, ¼, ½]</strong>" : "";
      if (!st.converted) {
        ctx.equation(ask("Softmax: take exp of each logit, then divide by the sum."));
        ctx.caption(st.shifted ? "Every logit is 1 higher. Predict the probabilities, then convert." : "Predict the probabilities, then convert the scores.");
      } else if (st.shifted) {
        ctx.equation(F.eq(["exp [1, 1, 1 + ln 2] = [e, e, 2e]", "÷ sum 4e", res("→ p = [¼, ¼, ½]")]));
        ctx.caption("Adding 1 to every logit multiplies every exponential by e, which cancels: p stays [¼, ¼, ½].");
      } else {
        ctx.equation(F.eq(["exp [0, 0, ln 2] = [1, 1, 2]", "÷ sum 4", res("→ p = [¼, ¼, ½]")]));
        ctx.caption("Probabilities [¼, ¼, ½]: they add to 1, and High keeps the highest score’s rank.");
      }
    }
    const conv = ctx.button("Convert", () => { st.converted = true; conv.disabled = true; render(); }, { primary: true, role: "convert" });
    const shift = ctx.button("Shift all logits +1", () => {
      st.shifted = !st.shifted;
      shift.setAttribute("aria-pressed", String(st.shifted));
      render();
    }, { pressed: false, role: "shift" });
    render();
  });

  /* ---------- c06: cross-entropy ---------- */

  Deck.widget("w11-xent", (ctx) => {
    const PRED = { a: [0.3, 0.2, 0.5], b: [0.1, 0.8, 0.1] };
    const st = { pred: "a", scored: false };
    const list = F.el("div", { class: "report-list" });
    ctx.input.append(F.el("h3", { text: "Observed band: class 2" }), list);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 800, 300, "The curve L = −ln p with a marker at the probability given to the true class.");
      const px = (p) => 90 + p * 660;
      const py = (L) => 250 - (Math.min(L, 3) / 3) * 210;
      svg.append(
        s("line", { class: "axis", x1: px(0), y1: py(0), x2: px(1), y2: py(0) }),
        s("line", { class: "axis", x1: px(0), y1: py(0), x2: px(0), y2: py(3) - 6 }),
        T(px(0) + 12, 26, "L = −ln(p_true)", FS, "muted-text"),
        T(px(0) - 10, py(3) + 10, "3", FS, "muted-text", "end"),
        T(px(0) - 10, py(0) + 10, "0", FS, "muted-text", "end"),
        T(px(0), 290, "0", FS, "muted-text", "middle"),
        T(px(0.5), 290, "0.5", FS, "muted-text", "middle"),
        T(px(1), 290, "1", FS, "muted-text", "middle"),
        T(px(0.75), 290, "p_true", FS, "muted-text", "middle")
      );
      let d = "";
      for (let i = 5; i <= 100; i++) d += `${i > 5 ? "L" : "M"}${px(i / 100).toFixed(1)} ${py(-Math.log(i / 100)).toFixed(1)} `;
      svg.appendChild(s("path", { class: "curve", d }));
      if (st.scored) {
        const p = PRED[st.pred][1];
        const L = -Math.log(p);
        svg.append(
          s("line", { class: "guide", x1: px(p), y1: py(0), x2: px(p), y2: py(L) }),
          s("circle", { class: "dot", cx: px(p), cy: py(L), r: 10 }),
          T(px(p) + 18, py(L) - 12, `L ≈ ${fmt(L)}`, FS, "result-text")
        );
      }
    }
    function render() {
      const probs = PRED[st.pred];
      list.innerHTML = "";
      probs.forEach((p, i) => list.appendChild(F.el("div", { class: "report-row" + (i === 1 ? " is-current" : ""), html: `<span>${i + 1}</span><span class="rid">p = ${p}</span><span>${i === 1 ? "true class" : ""}</span>` })));
      draw();
      const p = probs[1];
      if (!st.scored) {
        ctx.equation(ask("Only the probability of the true class enters the loss. Score it."));
        ctx.caption("The model gives the observed band, class 2, probability " + p + ".");
      } else {
        ctx.equation(F.eq([`L = −ln(p_true) = −ln ${p}`, res(`≈ ${fmt(-Math.log(p))}`)]));
        ctx.caption(st.pred === "a" ? "The true band gets 0.2, so the loss is ≈ 1.609." : "The true band now gets 0.8, so the loss falls to ≈ 0.223.");
      }
    }
    F.segment(ctx, "Prediction", [
      { value: "a", text: "[0.3, 0.2, 0.5]", role: "pred-a" },
      { value: "b", text: "[0.1, 0.8, 0.1]", role: "pred-b" },
    ], "a", (v) => { st.pred = v; render(); });
    const score = ctx.button("Score the true class", () => { st.scored = true; score.disabled = true; render(); }, { primary: true, role: "score" });
    render();
  });

  /* ---------- c07: squared error, summed or averaged ---------- */

  Deck.widget("w11-sse", (ctx) => {
    const M = [20, 30, 40];
    const P = [22, 29, 37];
    const st = { squared: false, red: null };
    ctx.input.append(
      F.el("h3", { text: "Regression error" }),
      F.el("p", { text: "error = predicted − measured" }),
      F.el("p", { text: "Square each error, then reduce." })
    );
    const err = P.map((p, i) => p - M[i]);
    const tbl = table(["Day", "Measured", "Predicted", "Error", "Squared"], M.map((m, i) => [`Day ${i + 1}`, String(m), String(P[i]), (err[i] > 0 ? "+" : "−") + Math.abs(err[i]), ""]));
    ctx.figure.appendChild(tbl);
    const BAND = {
      sum: [["SSE = 4 + 1 + 9", res("= 14")], "Sum of squared errors: 4 + 1 + 9 = 14."],
      mean: [["MSE = (4 + 1 + 9) ÷ 3", res("≈ 4.67")], "Mean squared error: 14 ÷ 3 ≈ 4.67."],
      half: [["½ × (4 + 1 + 9)", res("= 7"), "(page 34: one sample, three outputs)"], "Page 34’s half-sum over one sample’s three outputs: ½ × 14 = 7."],
    };
    function render() {
      tbl.cells.forEach((c, i) => { c[4].textContent = st.squared ? String(err[i] * err[i]) : ""; });
      if (st.red) {
        ctx.equation(F.eq(BAND[st.red][0]));
        ctx.caption(BAND[st.red][1]);
      } else if (st.squared) {
        ctx.equation(F.eq(["Squared errors: [4, 1, 9]", "→ choose a reduction"]));
        ctx.caption("Squared errors [4, 1, 9]. Sum them, average them, or halve the sum.");
      } else {
        ctx.equation(ask("Square each error, then choose how to reduce the squares."));
        ctx.caption("Signed errors [+2, −1, −3]: square them first so that they cannot cancel.");
      }
    }
    const sq = ctx.button("Square errors", () => { st.squared = true; sq.disabled = true; render(); }, { primary: true, role: "square" });
    F.segment(ctx, "Reduce by", [
      { value: "sum", text: "Sum (SSE)", role: "sum" },
      { value: "mean", text: "Mean (MSE)", role: "mean" },
      { value: "half", text: "Half-sum (page 34)", role: "half" },
    ], null, (v) => { st.squared = true; sq.disabled = true; st.red = v; render(); });
    render();
  });

  /* ---------- c08: forward, backward, optimizer step ---------- */

  Deck.widget("w11-backprop", (ctx) => {
    const st = { stage: 0 };
    const pW = F.el("p");
    ctx.input.append(
      F.el("h3", { text: "One weight" }),
      F.el("p", { text: "x = 2, target = 3" }),
      pW,
      F.el("p", { text: "learning rate = 0.1" }),
      F.el("p", { class: "muted", text: "L = ½(prediction − target)²" })
    );
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 920, 300, "A chain from input through the weight to the prediction and the loss, with backward gradients.");
      const box = (x, w, label, val, hot) => {
        svg.appendChild(s("rect", { x, y: 30, width: w, height: 80, rx: 8, fill: hot ? "#f0edf8" : "#ffffff", stroke: hot ? "#62539d" : "#a9a3c6", "stroke-width": hot ? 4 : 3 }));
        svg.appendChild(T(x + w / 2, 80, label, FS, "bold", "middle"));
        if (val) svg.appendChild(T(x + w / 2, 152, val, FS, "result-text", "middle"));
      };
      const w = st.stage >= 3 ? 0.9 : 0.5;
      box(0, 150, "x = 2", "", false);
      box(220, 190, `× w = ${w}`, "", st.stage >= 3);
      box(480, 180, "prediction", st.stage >= 1 ? "1" : "", st.stage === 1);
      box(730, 190, "loss", st.stage >= 1 ? "2" : "", st.stage === 1);
      [[150, 220], [410, 480], [660, 730]].forEach(([a, b]) => svg.append(s("line", { class: "axis", x1: a, y1: 70, x2: b - 4, y2: 70 }), arrowHead(b - 2, 70, "right")));
      if (st.stage >= 2) {
        const back = (a, b, label, x) => {
          svg.append(s("line", { x1: a, y1: 200, x2: b + 4, y2: 200, stroke: "#62539d", "stroke-width": 4, "stroke-dasharray": "10 8" }), arrowHead(b + 2, 200, "left"));
          svg.appendChild(T(x, 244, label, FS, "accent-text", "middle"));
        };
        back(825, 570, "∂L/∂p = −2", 700);
        back(570, 315, "∂p/∂w = x = 2", 440);
        svg.appendChild(T(315, 290, "∂L/∂w = −4", FS, "result-text", "middle"));
      }
    }
    function render() {
      pW.innerHTML = st.stage >= 3 ? "w = <strong>0.9</strong> (was 0.5)" : "w = 0.5";
      draw();
      fwd.disabled = st.stage !== 0;
      bwd.disabled = st.stage !== 1;
      opt.disabled = st.stage !== 2;
      const B = [
        [ask("Press Forward to compute the prediction and the loss."), "Press Forward to compute the prediction and loss with w = 0.5."],
        [F.eq(["prediction = 0.5 × 2 = 1", "·", res("L = ½(1 − 3)² = 2")]), "Forward pass: prediction 1, loss 2. The weight has not changed."],
        [F.eq(["∂L/∂w = (1 − 3) × 2", res("= −4")]), "Backpropagation: gradient −4. The weight is still 0.5 until the optimizer step."],
        [F.eq(["w ← 0.5 − 0.1 × (−4)", res("= 0.9")]), "Optimizer step with rate 0.1: w moves from 0.5 to 0.9."],
      ][st.stage];
      ctx.equation(B[0]);
      ctx.caption(B[1]);
    }
    const fwd = ctx.button("Forward", () => { st.stage = 1; render(); }, { primary: true, role: "forward" });
    const bwd = ctx.button("Backward", () => { st.stage = 2; render(); }, { role: "backward" });
    const opt = ctx.button("Optimizer step", () => { st.stage = 3; render(); }, { role: "step" });
    render();
  });

  /* ---------- c09: learning rate ---------- */

  Deck.widget("w11-lr", (ctx) => {
    const L = (w) => 0.5 * (w - 1) * (w - 1);
    const st = { rate: 0.1, path: [3] };
    const pRate = F.el("p");
    const pPath = F.el("p");
    ctx.input.append(F.el("h3", { text: "Gradient descent" }), F.el("p", { text: "gradient = w − 1" }), pRate, pPath);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 880, 300, "The loss curve L = half of (w − 1) squared with the steps taken.");
      const px = (w) => 60 + (w + 3) * 88;
      const py = (l) => 250 - (Math.min(l, 11) / 11) * 220;
      svg.append(
        s("line", { class: "axis", x1: px(-3), y1: py(0), x2: px(6.5), y2: py(0) }),
        T(px(6.5), 292, "w", FS, "muted-text", "end"),
        T(px(-3) + 6, 26, "L(w)", FS, "muted-text")
      );
      [-2, 1, 3, 5.5].forEach((t) => svg.appendChild(T(px(t), 290, String(t).replace("-", "−"), FS, "muted-text", "middle")));
      let d = "";
      const wMax = 1 + Math.sqrt(22); // L(w) = 11 at the top of the axis
      for (let i = 0; i <= 100; i++) {
        const w = -3 + ((wMax + 3) * i) / 100;
        d += `${i ? "L" : "M"}${px(w).toFixed(1)} ${py(L(w)).toFixed(1)} `;
      }
      svg.appendChild(s("path", { class: "curve", d }));
      st.path.forEach((w, i) => {
        if (i) svg.appendChild(s("line", { x1: px(st.path[i - 1]), y1: py(L(st.path[i - 1])), x2: px(w), y2: py(L(w)), stroke: "#983a21", "stroke-width": 4, "stroke-dasharray": "10 6" }));
      });
      st.path.forEach((w, i) => svg.appendChild(s("circle", { class: "dot", cx: px(w), cy: py(L(w)), r: i === st.path.length - 1 ? 11 : 8 })));
    }
    const R = (v) => String(+v.toFixed(4)).replace("-", "−");
    const P = (v) => (v < 0 ? `(${R(v)})` : R(v));
    function render() {
      pRate.textContent = `rate = ${st.rate}`;
      pPath.innerHTML = `w: ${st.path.map(R).join(" → ")}`;
      draw();
      stepBtn.disabled = st.path.length >= 3;
      const n = st.path.length - 1;
      if (n === 0) {
        ctx.equation(ask("Choose a rate, then step from w = 3 (gradient +2)."));
        ctx.caption(`Rate ${st.rate}. Predict where the first step lands.`);
        return;
      }
      const prev = st.path[n - 1];
      const g = prev - 1;
      ctx.equation(F.eq([`w<sub>${n}</sub> = ${R(prev)} − ${st.rate} × ${P(g)}`, res(`= ${R(st.path[n])}`)]));
      if (n === 1) ctx.caption(`Rate ${st.rate}: the first step lands at ${R(st.path[1])}.`);
      else ctx.caption({
        0.1: "Rate 0.1: 3 → 2.8 → 2.62, slow but steady.",
        1: "Rate 1: 3 → 1, the minimum, and it stays there.",
        2.5: "Rate 2.5: 3 → −2 → 5.5; the loss grows from 2 to 4.5 to 10.125.",
      }[st.rate]);
    }
    F.segment(ctx, "Learning rate", [
      { value: 0.1, text: "0.1", role: "rate-01" },
      { value: 1, text: "1", role: "rate-1" },
      { value: 2.5, text: "2.5", role: "rate-25" },
    ], 0.1, (v) => { st.rate = v; st.path = [3]; render(); });
    const stepBtn = ctx.button("Step", () => {
      const w = st.path.at(-1);
      st.path.push(w - st.rate * (w - 1));
      render();
    }, { primary: true, role: "step" });
    render();
  });

  /* ---------- c10: mini-batches and epochs ---------- */

  Deck.widget("w11-epoch", (ctx) => {
    const ORDER = [7, 2, 11, 4, 9, 1, 12, 5, 3, 10, 6, 8];
    const st = { batch: 4, done: 0 };
    const pBatch = F.el("p");
    const pCount = F.el("p");
    ctx.input.append(F.el("h3", { text: "12 training days" }), pBatch, pCount);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 940, 270, "Twelve training-day cards grouped into mini-batch trays.");
      const trays = 12 / st.batch;
      const cols = st.batch === 4 ? 2 : 3;
      const trayW = st.batch === 4 ? 290 : 440;
      for (let t = 0; t < trays; t++) {
        const x = t * (trayW + 30);
        const done = t < st.done;
        const current = t === st.done - 1;
        svg.appendChild(s("rect", { x, y: 30, width: trayW, height: 200, rx: 10, fill: done ? "#f0edf8" : "#ffffff", stroke: current ? "#62539d" : "#a9a3c6", "stroke-width": current ? 6 : 3 }));
        svg.appendChild(T(x + 16, 264, `tray ${t + 1}${done ? " · update " + (t + 1) : ""}`, FS, done ? "accent-text" : "muted-text"));
        ORDER.slice(t * st.batch, (t + 1) * st.batch).forEach((day, j) => {
          const cx = x + 20 + (j % cols) * 138;
          const cy = 50 + Math.floor(j / cols) * 90;
          svg.appendChild(s("rect", { x: cx, y: cy, width: 118, height: 70, rx: 8, fill: "#ffffff", stroke: "#292848", "stroke-width": 2 }));
          svg.appendChild(T(cx + 59, cy + 46, `day ${day}`, FS, null, "middle"));
        });
      }
    }
    function render() {
      const trays = 12 / st.batch;
      pBatch.textContent = `batch size ${st.batch} → ${trays} mini-batches`;
      pCount.innerHTML = `<strong>${st.done} update${st.done === 1 ? "" : "s"}</strong>${st.done === trays ? " · 1 epoch" : ""}`;
      draw();
      nextBtn.disabled = allBtn.disabled = st.done >= trays;
      if (st.done === 0) {
        ctx.equation(ask(`Each mini-batch of ${st.batch} gives one gradient estimate and one update.`));
        ctx.caption(`Batch size ${st.batch}: predict how many updates one epoch takes.`);
      } else if (st.done < trays) {
        ctx.equation(F.eq([`Tray ${st.done} of ${trays}`, "→ one gradient estimate", `→ update ${st.done}`]));
        ctx.caption(`${st.done} update${st.done === 1 ? "" : "s"} so far; the epoch is not finished.`);
      } else {
        ctx.equation(F.eq([`12 examples ÷ batch ${st.batch}`, res(`= ${trays} updates per epoch`)]));
        ctx.caption(`${trays} updates · 1 epoch: every training day was used once.`);
      }
    }
    F.segment(ctx, "Batch size", [
      { value: 4, text: "4", role: "batch-4" },
      { value: 6, text: "6", role: "batch-6" },
    ], 4, (v) => { st.batch = v; st.done = 0; render(); });
    const nextBtn = ctx.button("Next mini-batch", () => { st.done += 1; render(); }, { primary: true, role: "next-batch" });
    const allBtn = ctx.button("Run epoch", () => { st.done = 12 / st.batch; render(); }, { role: "run-epoch" });
    render();
  });

  /* ---------- c11: L1, L2 and dropout ---------- */

  Deck.widget("w11-reg", (ctx) => {
    const st = { penalty: null, mode: "evaluate", last: null };
    const tbl = table(["Weights", "Prediction", "L1", "L2"], [["[2, 0]", "2", "", ""], ["[1, 1]", "2", "", ""]]);
    ctx.input.append(F.el("h3", { text: "x = [1, 1]: same prediction" }), tbl);
    const MASKS = { mask1: [1, 3], mask2: [0, 2], evaluate: [] };
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 720, 300, "A small network with four hidden units; dropped units are dashed.");
      const hy = [50, 120, 190, 260];
      const off = MASKS[st.mode];
      [105, 205].forEach((iy) => hy.forEach((y, j) => svg.appendChild(s("line", { x1: 130, y1: iy, x2: 316, y2: y, stroke: off.includes(j) ? "#dcd8e8" : "#a9a3c6", "stroke-width": 3, "stroke-dasharray": off.includes(j) ? "8 8" : null }))));
      hy.forEach((y, j) => svg.appendChild(s("line", { x1: 384, y1: y, x2: 560, y2: 155, stroke: off.includes(j) ? "#dcd8e8" : "#a9a3c6", "stroke-width": 3, "stroke-dasharray": off.includes(j) ? "8 8" : null })));
      [105, 205].forEach((iy, i) => {
        svg.appendChild(s("circle", { cx: 100, cy: iy, r: 28, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 3 }));
        svg.appendChild(T(100, iy + 11, `x${i + 1}`, FS, "bold", "middle"));
      });
      hy.forEach((y, j) => {
        const dropped = off.includes(j);
        svg.appendChild(s("circle", { cx: 350, cy: y, r: 30, fill: "#ffffff", stroke: dropped ? "#c9c4dc" : "#62539d", "stroke-width": 4, "stroke-dasharray": dropped ? "6 6" : null }));
        svg.appendChild(T(350, y + 11, dropped ? "off" : `h${j + 1}`, FS, dropped ? "muted-text" : "bold", "middle"));
      });
      svg.appendChild(s("circle", { cx: 590, cy: 155, r: 30, fill: "#f0edf8", stroke: "#62539d", "stroke-width": 3 }));
      svg.appendChild(T(590, 166, "ŷ", FS, "bold", "middle"));
      svg.appendChild(T(720, 30, st.mode === "evaluate" ? "Evaluate: all units" : `Train: ${st.mode === "mask1" ? "mask 1" : "mask 2"}`, FS, "accent-text", "end"));
    }
    function render() {
      tbl.cells.forEach((c, i) => {
        c[2].textContent = st.penalty === "l1" ? "2" : "";
        c[3].textContent = st.penalty === "l2" ? (i ? "2" : "4") : "";
      });
      draw();
      if (st.last === "dropout") {
        if (st.mode === "evaluate") {
          ctx.equation(F.eq(["Evaluate: dropout off", res("→ all four units used")]));
          ctx.caption("Evaluate: dropout is off and all four hidden units are used.");
        } else {
          const units = st.mode === "mask1" ? "units 2 and 4" : "units 1 and 3";
          ctx.equation(F.eq([`Train, ${st.mode === "mask1" ? "mask 1" : "mask 2"}:`, `${units} output 0 for this step`, "· their weights stay"]));
          ctx.caption(`Train, ${st.mode === "mask1" ? "mask 1" : "mask 2"}: ${units} are switched off for this step; their weights stay in the model.`);
        }
      } else if (st.penalty === "l1") {
        ctx.equation(F.eq(["L1: |2| + |0| = 2", "·", "|1| + |1| = 2", "→ a tie"]));
        ctx.caption("L1 gives 2 for both settings: no preference between them here.");
      } else if (st.penalty === "l2") {
        ctx.equation(F.eq(["L2: 2² + 0² = 4", "·", "1² + 1² = 2", res("→ prefers [1, 1]")]));
        ctx.caption("L2 gives 4 for [2, 0] and 2 for [1, 1], so it prefers spreading the weight.");
      } else {
        ctx.equation(ask("Both settings fit equally well. Choose a penalty to add to the fitting loss."));
        ctx.caption("Both weight settings predict 2. A penalty decides which one training prefers.");
      }
    }
    F.segment(ctx, "Penalty", [
      { value: "l1", text: "L1", role: "l1" },
      { value: "l2", text: "L2", role: "l2" },
    ], null, (v) => { st.penalty = v; st.last = "penalty"; render(); });
    F.segment(ctx, "Dropout", [
      { value: "mask1", text: "Train mask 1", role: "mask-1" },
      { value: "mask2", text: "Train mask 2", role: "mask-2" },
      { value: "evaluate", text: "Evaluate", role: "evaluate" },
    ], "evaluate", (v) => { st.mode = v; st.last = "dropout"; render(); });
    render();
  });

  /* ---------- c12: pick the checkpoint with validation ---------- */

  Deck.widget("w11-checkpoint", (ctx) => {
    const TR = [0.8, 0.6, 0.4];
    const VA = [0.9, 0.7, 0.85];
    const st = { epoch: null, selected: false, uncovered: false };
    const tbl = table(["Epoch", "Training", "Validation"], [0, 1, 2].map((i) => [String(i + 1), String(TR[i]), String(VA[i])]), "compact");
    ctx.input.append(F.el("h3", { text: "Losses by epoch" }), tbl);
    function draw() {
      ctx.figure.innerHTML = "";
      const svg = F.canvas(ctx.figure, 900, 300, "Training loss falls over three epochs while validation loss is lowest at epoch 2; a later test period is covered.");
      const px = (e) => 100 + (e - 1) * 220;
      const py = (l) => 250 - l * 220;
      svg.append(
        s("line", { class: "axis", x1: 60, y1: py(0), x2: 600, y2: py(0) }),
        s("line", { class: "axis", x1: 60, y1: py(0), x2: 60, y2: py(1) }),
        T(48, py(1) + 10, "1", FS, "muted-text", "end"),
        T(48, py(0) + 10, "0", FS, "muted-text", "end")
      );
      [1, 2, 3].forEach((e) => svg.appendChild(T(px(e), 290, `epoch ${e}`, FS, st.epoch === e ? "accent-text" : "muted-text", "middle")));
      const line = (vals, dash, cls) => {
        svg.appendChild(s("polyline", { points: vals.map((v, i) => `${px(i + 1)},${py(v)}`).join(" "), fill: "none", stroke: cls, "stroke-width": 5, "stroke-dasharray": dash }));
        vals.forEach((v, i) => svg.appendChild(s("circle", { cx: px(i + 1), cy: py(v), r: 8, fill: cls })));
      };
      line(TR, null, "#b9b0da");
      line(VA, "12 8", "#62539d");
      svg.append(T(px(3) + 20, py(TR[2]) + 10, "training", FS, "muted-text"), T(px(3) + 20, py(VA[2]) + 10, "validation", FS, "accent-text"));
      if (st.selected) svg.appendChild(s("circle", { cx: px(2), cy: py(VA[1]), r: 20, fill: "none", stroke: "#983a21", "stroke-width": 5 }));
      svg.appendChild(s("rect", { x: 700, y: 40, width: 196, height: 210, rx: 10, fill: st.uncovered ? "#f0edf8" : "none", stroke: "#a9a3c6", "stroke-width": 3, "stroke-dasharray": st.uncovered ? null : "10 8" }));
      svg.appendChild(T(798, 100, "test period", FS, "bold", "middle"));
      svg.appendChild(T(798, 160, st.uncovered ? "evaluate once" : "covered", FS, st.uncovered ? "accent-text" : "muted-text", "middle"));
    }
    function render() {
      tbl.cells.forEach((c, i) => c.forEach((td) => { td.parentElement.classList.toggle("is-current", st.selected ? i === 1 : st.epoch === i + 1); }));
      draw();
      uncover.disabled = !st.selected || st.uncovered;
      if (st.uncovered) {
        ctx.equation(F.eq(["Rainfall lab: train June–August", "· validate September", "· test October"]));
        ctx.caption("Only now use the test period, once, to evaluate the chosen checkpoint.");
      } else if (st.selected) {
        ctx.equation(F.eq(["Lowest validation loss: epoch 2 (0.7)", res("→ keep this checkpoint")]));
        ctx.caption("Keep epoch 2: its validation loss, 0.7, is the lowest, even though training loss keeps falling.");
      } else if (st.epoch) {
        const i = st.epoch - 1;
        ctx.equation(F.eq([`Epoch ${st.epoch}:`, `training ${TR[i]}`, "·", `validation ${VA[i]}`]));
        ctx.caption(`Epoch ${st.epoch}: training loss ${TR[i]}, validation loss ${VA[i]}.`);
      } else {
        ctx.equation(ask("Read each epoch’s two losses, then choose the checkpoint to keep."));
        ctx.caption("Training loss falls every epoch. Which checkpoint should you keep?");
      }
    }
    F.segment(ctx, "Epoch", [1, 2, 3].map((e) => ({ value: e, text: String(e), role: `epoch-${e}` })), null, (v) => { st.epoch = v; render(); });
    ctx.button("Show selected checkpoint", () => { st.selected = true; render(); }, { primary: true, role: "select" });
    const uncover = ctx.button("Uncover test period", () => { st.uncovered = true; render(); }, { role: "uncover" });
    render();
  });
})();
