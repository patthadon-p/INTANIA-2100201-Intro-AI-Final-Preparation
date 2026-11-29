/* Week 13 worked examples. All state belongs to the mounted slide. */
(function () {
  "use strict";

  const F = DeckFig;
  const { svg } = F;
  const violet = "var(--accent)";
  const teal = "var(--teal)";
  const rust = "var(--rust)";
  const muted = "var(--muted)";
  const ink = "var(--ink)";
  const rain = [[1, 2, 3], [3, 2, 1]];
  const events = ["Rain begins", "Level rises", "Pump starts"];
  const outputs = ["Rain", "Pumping", "END"];
  const mount = (id, widget) => Deck.widget("w13-" + id, widget);
  const vector = (values) => "[" + values.join(",") + "]";

  function plot(ctx, label, w = 885, h = 330) {
    ctx.figure.replaceChildren();
    return F.canvas(ctx.figure, w, h, label);
  }

  function text(x, y, label, cls, anchor = "start") {
    return svg("text", { x, y, text: label, class: cls, "text-anchor": anchor });
  }

  function line(x1, y1, x2, y2, color = muted, width = 3, dashed = false) {
    return svg("line", {
      x1, y1, x2, y2, stroke: color, "stroke-width": width, "stroke-dasharray": dashed ? "8 7" : null,
    });
  }

  // The tip stops 3 units short of (x2, y2), clear of the border of a box that starts there.
  function arrow(x1, y1, x2, y2, color = muted, width = 3) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    x2 -= 3 * Math.cos(angle);
    y2 -= 3 * Math.sin(angle);
    const a = [x2 - 13 * Math.cos(angle - 0.51), y2 - 13 * Math.sin(angle - 0.51)];
    const b = [x2 - 13 * Math.cos(angle + 0.51), y2 - 13 * Math.sin(angle + 0.51)];
    return svg("g", {}, [
      line(x1, y1, x2, y2, color, width),
      svg("polygon", { fill: color, points: [[x2, y2], a, b].map((point) => point.join(",")).join(" ") }),
    ]);
  }

  function box(x, y, w, h, label, active = false) {
    return svg("g", { class: active ? "node box" : "node" }, [
      svg("rect", { x, y, width: w, height: h, rx: 8 }),
      text(x + w / 2, y + h / 2 + 9, label, active ? "result-text" : "bold", "middle"),
    ]);
  }

  function dot(x, y, color, r = 7) {
    return svg("circle", { cx: x, cy: y, r, fill: color });
  }

  function band(ctx, parts, caption) {
    ctx.equation(F.eq(parts));
    ctx.caption(caption);
  }

  function options(ctx, label, items, initial, change) {
    const parent = ctx.group(label);
    const buttons = items.map(([name, role, value]) =>
      ctx.button(name, () => {
        buttons.forEach((btn, i) => btn.setAttribute("aria-pressed", String(items[i][2] === value)));
        change(value);
      }, { parent, role, pressed: initial === value }));
    return buttons;
  }

  function toggle(ctx, label, role, change) {
    return ctx.button(label, (button) => {
      const on = button.getAttribute("aria-pressed") === "true";
      button.setAttribute("aria-pressed", String(!on));
      change(!on);
    }, { role, pressed: false });
  }

  function rainPlots(ctx, showMean, meanOnly = false) {
    const root = plot(ctx, meanOnly ? "Both station means are 2 mm." :
      "Rising station reads 1, 2, 3 mm. Falling station reads 3, 2, 1 mm." +
      (showMean ? " Both means are 2 mm." : ""), 885, 339);
    rain.forEach((series, i) => {
      const x = 8 + 446 * i;
      const color = i ? teal : violet;
      root.append(text(x + 20, 39, i ? "Falling station" : "Rising station", "bold"));
      root.append(line(x + 29, 254, x + 419, 254, ink));
      root.append(text(meanOnly ? x + 20 : x + 169, 321, meanOnly ? "Average rainfall" : "Hour",
        "muted-text", meanOnly ? "start" : "middle"));
      if (showMean) {
        root.append(line(x + 30, 154, x + 386, 154, color, 3, true),
          line(x + 365, 53, x + 365, 154, color, 2, true),
          text(x + 419, 39, "Mean = 2", "muted-text", "end"));
      }
      if (meanOnly) {
        root.append(dot(x + 195, 154, color, 10));
      } else {
        series.forEach((v, ix) => {
          const left = x + 50 + ix * 94;
          root.append(svg("rect", { x: left, y: 254 - v * 50, width: 51, height: v * 50, fill: color, opacity: 0.88 }),
            text(left + 25, 246 - v * 50, String(v), "bold", "middle"),
            text(left + 25, 278, String(ix + 1), "muted-text", "middle"));
        });
        if (!showMean) {
          root.append(line(x + 372, 65, x + 372, 254, muted, 2, true),
            text(x + 372, 278, "Next", "bold", "middle"));
        }
      }
    });
  }

  mount("title", (ctx) => rainPlots(ctx, false));

  mount("c01", (ctx) => {
    let meanOnly = false;
    options(ctx, "View", [["Show only the mean", "mean-only", true], ["Restore time", "restore-time", false]],
      meanOnly, (value) => {
        meanOnly = value;
        render();
      });
    function render() {
      rainPlots(ctx, true, meanOnly);
      band(ctx, meanOnly ? ["Total 6 mm each", "÷ 3 hours", "→ both means = 2 mm"] :
        ["1 → 2 → 3", "·", "3 → 2 → 1", "·", "Both average 2 mm"],
        meanOnly ? "The mean gives the same value for the rising and falling sequences." :
          "The most recent reading is 3 mm at one station and 1 mm at the other.");
    }
    render();
  });

  mount("c02", (ctx) => {
    let direction = 0;
    const traces = [[], []];
    const advance = ctx.button("Advance", () => {
      const trace = traces[direction];
      const previous = trace.at(-1) ?? 0;
      trace.push(2 * previous + rain[direction][trace.length]);
      render();
    }, { role: "advance", primary: true });
    const reverse = ctx.button("Reverse and replay", () => {
      direction = 1 - direction;
      traces[direction] = [];
      render();
    }, { role: "reverse" });
    function render() {
      const trace = traces[direction];
      const history = traces[1 - direction];
      const root = plot(ctx, "Inputs " + rain[direction].join(", ") + ". States so far " + (trace.join(", ") || "0") + ".", 885, 347);
      rain[direction].forEach((input, i) => {
        const x = 104 + i * 266;
        root.append(box(x, 125, 133, 61, "2h + x", i < trace.length),
          arrow(x + 67, 247, x + 67, 187, teal),
          text(x + 67, 283, "x = " + input, "muted-text", "middle"),
          text(x + 67, 103, "Step " + (i + 1), "bold", "middle"),
          arrow(x + 133, 155, x + (i === 2 ? 224 : 265), 155, i < trace.length ? violet : muted),
          text(x + 182, 139, trace[i] === undefined ? "h" : String(trace[i]), i < trace.length ? "result-text" : "muted-text", "middle"));
      });
      root.append(arrow(28, 155, 104, 155), text(27, 138, "h₀", "muted-text"));
      if (history.length) root.append(text(442, 331, "Other order so far: " + vector(history), "muted-text", "middle"));
      if (trace.length) {
        const previous = trace.at(-2) ?? 0;
        const input = rain[direction][trace.length - 1];
        const state = trace.at(-1);
        band(ctx, ["2 × " + previous + " + " + input + " = " + state, "·", "States " + vector(trace)],
          trace.length === 3 ? "This input order ends at state " + state + "." :
            "The new state is " + state + " after reading " + input + ".");
      } else {
        band(ctx, ["Inputs " + vector(rain[direction]), "·", "h₀ = 0"],
          "Advance to send the first reading through the recurrent cell.");
      }
      advance.disabled = trace.length === 3;
      reverse.textContent = direction ? "Restore rising order" : "Reverse and replay";
    }
    render();
  });

  mount("c03", (ctx) => {
    let perInterval = false;
    options(ctx, "Brief", [["Label whole run", "whole-run", false], ["Flag each interval", "interval", true]],
      perInterval, (value) => {
        perInterval = value;
        render();
      });
    function render() {
      const root = plot(ctx, "Four hidden states with " + (perInterval ? "one aligned output at each step." : "one output at the end."));
      for (let i = 0; i < 4; i++) {
        const x = 33 + i * 218;
        root.append(box(x, 155, 148, 61, "State " + (i + 1), true),
          arrow(x + 74, 257, x + 74, 216, teal), text(x + 74, 290, "Step " + (i + 1), "muted-text", "middle"));
        if (i < 3) root.append(arrow(x + 148, 185, x + 218, 185, violet));
        if (perInterval || i === 3) {
          root.append(arrow(x + 74, 155, x + 74, 108, violet),
            box(x, 49, 148, 58, perInterval ? "Flag " + (i + 1) : "Run label", true));
        }
      }
      band(ctx, ["4 input steps", "→", perInterval ? "4 aligned outputs" : "1 final output"],
        perInterval ? "Each flag uses its current state and the earlier readings carried into it." :
          "The final state supports one decision about the whole run.");
    }
    render();
  });

  mount("c04", (ctx) => {
    let factor = 1;
    let count = 0;
    options(ctx, "Factor", [["0.5", "factor-half", 0.5], ["1", "factor-one", 1], ["1.5", "factor-large", 1.5]],
      factor, (value) => {
        factor = value;
        count = 0;
        render();
      });
    const step = ctx.button("Step back", () => {
      count += 1;
      render();
    }, { role: "back-step", primary: true });
    function render() {
      const magnitudes = Array.from({ length: count + 1 }, (_, i) => factor ** i);
      const root = plot(ctx, "Backward gradients from the final state: " + magnitudes.join(", ") + ".");
      for (let i = 0; i < 5; i++) {
        const x = 28 + 172 * i;
        const back = 4 - i;
        const active = back <= count;
        root.append(box(x, 136, 139, 68, active ? String(magnitudes[back]) : "…", active),
          text(x + 69, 245, i === 4 ? "Final" : "−" + back, "muted-text", "middle"));
        if (i) {
          const reached = back < count;
          const edge = arrow(x, 169, x - 33, 169, reached ? violet : muted, reached ? 5 : 3);
          edge.setAttribute("data-gradient-edge", reached ? "reached" : "pending");
          root.append(edge, text(x - 16, 104, "× " + factor, reached ? "accent-text" : "muted-text", "middle"));
        }
      }
      const value = magnitudes.at(-1);
      band(ctx, count ? ["Backward steps: " + count, "·", "1 × " + factor + "<sup>" + count + "</sup> = " + value] :
        ["Initial gradient = 1", "·", "Factor " + factor],
        count ? "After " + count + (count === 1 ? " step" : " steps") + ", the magnitude is " + value + "." :
          "Step back to see what repeated multiplication does along this toy path.");
      step.disabled = count === 4;
    }
    render();
  });

  mount("c05", (ctx) => {
    let traced = false;
    let keep = false;
    let closed = false;
    const trace = ctx.button("Trace past storm", () => {
      traced = true;
      render();
    }, { role: "trace-storm", primary: true });
    const preset = toggle(ctx, "Keep preset", "keep-memory", (value) => {
      keep = value;
      render();
    });
    const gate = toggle(ctx, "Close output gate", "output-gate", (value) => {
      closed = value;
      render();
    });
    function render() {
      const color = traced ? teal : muted;
      const root = plot(ctx, "Cell state runs along the top track. " + (keep ? "The keep preset passes stored memory unchanged. " : "") +
        (closed ? "The hidden output is zero." : "The hidden output uses the current cell state."));
      root.append(text(18, 37, "Cell memory c", "accent-text"),
        arrow(28, 111, 156, 111, color, traced ? 5 : 3),
        box(157, 81, 194, 61, keep ? "f = 1" : "Forget gate", traced),
        arrow(352, 111, 411, 111, color, traced ? 5 : 3),
        box(412, 81, 208, 61, keep ? "No new input" : "Updated c", keep),
        arrow(621, 111, 822, 111, color, traced ? 5 : 3),
        text(802, 77, "Next c", "bold", "middle"),
        box(133, 225, 203, 56, keep ? "Input i = 0" : "Input gate", keep),
        line(336, 253, 381, 253, keep ? muted : violet),
        arrow(381, 253, 381, 111, keep ? muted : violet),
        line(586, 142, 586, 189, closed ? muted : violet, 3, closed),
        arrow(586, 189, 586, 226, closed ? muted : violet),
        box(486, 226, 200, 56, closed ? "Output o = 0" : "Output gate", closed),
        arrow(687, 254, 766, 254, closed ? muted : violet),
        text(779, 263, closed ? "h = 0" : "h", closed ? "bad-text" : "bold"),
        text(479, 316, "Exposed hidden signal", "muted-text"));
      const parts = keep ? ["f = 1, i = 0 → c unchanged"] :
        traced ? ["Trace past storm along c"] : ["Cell memory c flows forward"];
      parts.push("·", closed ? "o = 0 → h = 0" : "output gate controls h");
      band(ctx, parts, closed ? "The exposed hidden signal is zero. Cell memory still travels forward." :
        keep ? "The keep preset carries old cell memory forward unchanged." :
          traced ? "The storm’s stored state follows the cell track." : "Trace the stored storm to see how the two tracks separate.");
      trace.disabled = traced;
      preset.disabled = !traced;
      gate.disabled = !traced;
      gate.textContent = closed ? "Open output gate" : "Close output gate";
    }
    render();
  });

  mount("c06", (ctx) => {
    const old = 4;
    const f = 0.5;
    const i = 0.8;
    const g = 0.5;
    const kept = f * old;
    const candidate = i * g;
    const state = kept + candidate;
    let step = 0;
    let closed = false;
    const reveals = [["Keep", "keep"], ["Add", "add"], ["Expose", "expose"]].map(([label, role], index) =>
      ctx.button(label, () => {
        step = index + 1;
        render();
      }, { role, primary: index === 0 }));
    const gate = toggle(ctx, "Set o to 0", "output-gate", (value) => {
      closed = value;
      render();
    });
    function render() {
      const exposed = Math.tanh(state).toFixed(3);
      const root = plot(ctx, "Old cell state 4." + (step >= 2 ? " Updated cell state 2.4." : "") +
        (step === 3 ? " Hidden signal " + (closed ? "0." : exposed + ".") : ""));
      const nodes = [
        ["Old memory kept", step >= 1 ? String(kept) : "f × old c"],
        ["New contribution", step >= 2 ? candidate.toFixed(1) : "i × g"],
        ["Updated c", step >= 2 ? state.toFixed(1) : "keep + add"],
        ["Hidden h", step >= 3 ? closed ? "0" : exposed : "o × tanh(c)"],
      ];
      nodes.forEach(([label, value], index) => {
        const x = 13 + (index % 2) * 451;
        const y = 18 + (index >= 2 ? 162 : 0);
        root.append(text(x + 201, y + 40, label, "bold", "middle"),
          box(x + 60, y + 64, 282, 66, value, step >= [1, 2, 2, 3][index]));
      });
      const parts = [
        ["Old c = 4", "·", "Keep → Add → Expose"],
        ["Keep:", "0.5 × 4 = 2"],
        ["Add:", "2 + 0.8 × 0.5 = 2.4"],
        closed ? ["o = 0", "→ h = 0 · c = 2.4"] : ["h = 1 × tanh(2.4)", "≈ 0.984", "·", "c = 2.4"],
      ];
      const takeaway = ["Start from an old cell state of 4.", "The forget gate keeps 2 of the old state.",
        "The input gate adds 0.4, giving a cell state of 2.4.",
        closed ? "Closing o hides the cell content from h while c remains 2.4." : "The exposed hidden state is about 0.984."];
      band(ctx, parts[step], takeaway[step]);
      reveals.forEach((button, index) => { button.disabled = step !== index; });
      gate.disabled = step < 3;
      gate.textContent = closed ? "Set o to 1" : "Set o to 0";
    }
    render();
  });


  mount("c07", (ctx) => {
    let read = 0;
    let decoded = 0;
    const next = ctx.button("Read next event", () => {
      read += 1;
      render();
    }, { role: "read-event", primary: true });
    const decode = ctx.button("Decode next token", () => {
      decoded += 1;
      render();
    }, { role: "decode" });
    function render() {
      const root = plot(ctx, "Encoder has read " + read + " events. Decoder output " +
        (outputs.slice(0, decoded).join(", ") || "is empty") + ".");
      root.append(text(15, 40, "Recurrent encoder", "accent-text"),
        text(244, 226, "Recurrent decoder", "accent-text"));
      events.forEach((event, index) => {
        const x = 15 + 252 * index;
        root.append(box(x, 53, 216, 61, event, index < read));
        if (index < 2) root.append(arrow(x + 216, 83, x + 252, 83, index < read ? violet : muted));
      });
      const connector = read === events.length ? violet : muted;
      root.append(line(627, 114, 627, 179, connector), line(627, 179, 104, 179, connector),
        arrow(104, 179, 104, 242, connector),
        text(391, 160, "Final encoder state", read === events.length ? "result-text" : "muted-text", "middle"));
      ["START", ...outputs].forEach((label, index) => {
        const x = 15 + 222 * index;
        root.append(box(x, 242, 180, 66, index <= decoded ? label : "…", index <= decoded && read === events.length));
        if (index < outputs.length) root.append(arrow(x + 180, 275, x + 222, 275, index < decoded ? violet : muted));
      });
      band(ctx, decoded ? ["START", "→", outputs.slice(0, decoded).join(" → ")] :
        read ? ["Read", events[read - 1], "·", read + " of 3 events"] : ["Read events", "→ encode their context"],
        decoded === outputs.length ? "END stops the decoder after two label tokens." :
          decoded ? "The decoder has produced " + outputs[decoded - 1] + "." :
            read === events.length ? "The final encoder state is ready for the decoder." : "Read the pump events in time order.");
      next.disabled = read === events.length;
      decode.disabled = read < events.length || decoded === outputs.length;
    }
    render();
  });

  mount("c08", (ctx) => {
    let mode = null;
    const advanced = [false, false];
    const labels = ["Training", "Generation"];
    const inputs = ["Rain", "Dry"];
    options(ctx, "Mode", [["Training", "training", 0], ["Generation", "generation", 1]], mode, (value) => {
      mode = value;
      render();
    });
    const step = ctx.button("Advance to step 2", () => {
      advanced[mode] = true;
      render();
    }, { role: "advance", primary: true });
    function render() {
      const root = plot(ctx, "Both modes predict Dry first. Training step two " +
        (advanced[0] ? "takes true label Rain" : "is hidden") + ". Generation step two " +
        (advanced[1] ? "takes generated token Dry." : "is hidden."));
      const headings = ["Step 1 input", "Prediction", "Step 2 input"];
      const xs = [203, 427, 651];
      headings.forEach((label, index) => root.append(text(xs[index] + 91, 47, label, "bold", "middle")));
      labels.forEach((label, index) => {
        const y = 81 + index * 162;
        const active = index === mode;
        root.append(text(15, y + 43, label, active ? "accent-text" : "bold"),
          box(xs[0], y, 183, 65, "START", active),
          arrow(xs[0] + 183, y + 32, xs[1], y + 32, active ? violet : muted),
          box(xs[1], y, 183, 65, "Dry", active),
          box(xs[2], y, 183, 65, advanced[index] ? inputs[index] : "…", advanced[index]));
        if (index === 1 && advanced[index]) {
          const feed = arrow(xs[1] + 183, y + 32, xs[2], y + 32, teal, 4);
          feed.setAttribute("data-feedback-source", "prediction");
          root.append(feed);
        }
      });
      root.append(box(377, 167, 276, 54, "True target: Rain", advanced[0]));
      if (advanced[0]) {
        root.append(svg("g", { "data-feedback-source": "target" }, [
          line(653, 194, 742, 194, teal, 4), arrow(742, 194, 742, 147, teal, 4),
        ]));
      }
      if (mode === null) {
        band(ctx, ["START", "→ predicted Dry", "·", "True target Rain"], "Choose which mode supplies the next decoder input.");
      } else if (!advanced[mode]) {
        band(ctx, [labels[mode], "·", "Advance to reveal step 2 input"], "Both modes start from the same first prediction.");
      } else {
        band(ctx, [labels[mode], "→ step 2 receives " + inputs[mode]],
          mode === 0 ? "Teacher forcing feeds the true previous target, Rain." :
            "Generation feeds Dry. That error can affect the next prediction.");
      }
      step.disabled = mode === null || advanced[mode];
    }
    render();
  });

  mount("c09", (ctx) => {
    let mode = "";
    options(ctx, "Trace", [["Decoder self-attention", "decoder-self", "self"], ["Cross-attention", "cross-attention", "cross"]],
      mode, (value) => {
        mode = value;
        render();
      });
    function render() {
      const self = mode === "self";
      const cross = mode === "cross";
      const root = plot(ctx, "Encoder reads source gauges. Decoder reads shifted targets. " +
        (self ? "All three projections for decoder self-attention come from its representations." :
          cross ? "Decoder provides Q, and each encoder position provides K and V." : ""), 885, 374);
      root.append(text(14, 37, "Encoder · Source gauge readings", "bold"),
        box(15, 54, 224, 58, "Self-attention", cross),
        arrow(239, 83, 274, 83, cross ? teal : muted),
        box(275, 54, 222, 58, "Feed-forward", cross),
        arrow(497, 83, 548, 83, cross ? teal : muted));
      [0, 1, 2].forEach((index) => {
        root.append(box(552 + 104 * index, 54, 94, 58, "t" + (index + 1), cross));
        if (cross) root.append(line(599 + 104 * index, 112, 599 + 104 * index, 157, teal, 3));
      });
      root.append(text(14, 360, "Decoder · Shifted target labels", "bold"),
        box(15, 253, 234, 63, "Masked self", self),
        arrow(249, 284, 306, 284, cross ? violet : muted),
        box(306, 253, 245, 63, "Cross-attention", cross),
        arrow(551, 284, 609, 284, muted),
        box(610, 253, 235, 63, "Feed-forward"));
      if (self) {
        root.append(text(130, 183, "Q, K, V", "accent-text", "middle"), arrow(130, 191, 130, 249, violet, 4));
      }
      if (cross) {
        root.append(line(428, 157, 808, 157, teal, 4), arrow(428, 157, 428, 249, teal, 4),
          text(617, 198, "K, V by source time", "accent-text", "middle"),
          text(275, 269, "Q", "accent-text", "middle"));
      }
      band(ctx, self ? ["Decoder self-attention", "→ Q, K, V from decoder"] : cross ?
        ["Cross-attention", "→ Q from decoder", "·", "K, V from encoder"] :
        ["Encoder and decoder", "→ trace the attention inputs"],
        self ? "Decoder self-attention uses projections from the same decoder stream." :
          cross ? "A decoder step can mix information from several encoder times." : "Select an attention path to see where its inputs originate.");
    }
    render();
  });

  mount("c10", (ctx) => {
    const query = [1, 0];
    const keys = [[2, 0], [0, 2]];
    const dotProducts = keys.map((key) => key.reduce((sum, k, index) => sum + k * query[index], 0));
    const scores = dotProducts.map((d) => d / Math.sqrt(query.length));
    const exps = scores.map((score) => Math.exp(score - Math.max(...scores)));
    const total = exps.reduce((sum, exp) => sum + exp, 0);
    const weights = exps.map((exp) => exp / total);
    const displayed = weights.map((weight) => weight.toFixed(3));
    let step = 0;
    let swapped = false;
    const compare = ctx.button("Compare scores", () => {
      step = 1;
      render();
    }, { role: "compare", primary: true });
    const mix = ctx.button("Mix", () => {
      step = 2;
      render();
    }, { role: "mix" });
    const swap = toggle(ctx, "Swap values", "swap-values", (value) => {
      swapped = value;
      render();
    });
    function render() {
      const values = swapped ? [2, 6] : [6, 2];
      const output = weights.reduce((sum, weight, index) => sum + weight * values[index], 0).toFixed(2);
      const intro = "Scaled scores " + vector(scores.map((score) => F.fmt(score, 3)));
      const root = plot(ctx, "Two values " + values.join(" and ") + "." +
        (step ? " Softmax weights " + displayed.join(" and ") + "." : "") +
        (step === 2 ? " Output " + output + "." : ""), 885, 335);
      ["Rain", "Routine"].forEach((label, index) => {
        const x = 23 + index * 440;
        root.append(text(x, 42, label, "bold"),
          box(x, 63, 369, 64, "K " + vector(keys[index]) + " · V " + values[index], swapped),
          text(x, 173, step ? "Softmax weight: " + displayed[index] : "Softmax weight: hidden", "muted-text"),
          svg("rect", { x, y: 199, width: 369, height: 25, fill: "var(--tint)", rx: 4 }));
        if (step) root.append(svg("rect", { x, y: 199, width: weights[index] * 369, height: 25, fill: index ? teal : violet, rx: 4 }));
      });
      if (step === 2) root.append(text(443, 287, "Weighted output ≈ " + output, "result-text", "middle"));
      const parts = step === 2 ? [displayed[0] + " × " + values[0] + " + " + displayed[1] + " × " + values[1], "≈ " + output] :
        step === 1 ? ["Dot products " + vector(dotProducts), "÷ √2", "→ " + intro] : ["Compare Q with both keys"];
      band(ctx, parts, step === 2 ? "The output is about " + output + ". The keys and their weights stay fixed." :
        step === 1 ? "Softmax gives weights of " + displayed.join(" and ") + " across the two keys." :
          "Compare scores before mixing the values.");
      compare.disabled = step !== 0;
      mix.disabled = step !== 1;
      swap.disabled = step !== 2;
      swap.textContent = swapped ? "Restore values" : "Swap values";
    }
    render();
  });

  mount("c11", (ctx) => {
    let positions = false;
    let masked = false;
    let row = 2;
    toggle(ctx, "Show positions", "show-positions", (value) => {
      positions = value;
      render();
    });
    toggle(ctx, "Apply causal mask", "apply-mask", (value) => {
      masked = value;
      render();
    });
    options(ctx, "Query row", [1, 2, 3].map((i) => [String(i), "row-" + i, i]), row, (value) => {
      row = value;
      render();
    });
    const tokens = ["START", "Rain", "Pumping"];
    function render() {
      const allowed = tokens.map((_, index) => !masked || index < row);
      const eligible = allowed.filter(Boolean).length;
      const weights = allowed.map((on) => on ? eligible === 3 ? "⅓" : String(1 / eligible) : "0");
      const root = plot(ctx, "Query row " + row + ". " + (masked ? "Future keys are masked." : "All keys currently allowed.") +
        " Softmax weights " + weights.join(", ") + ".", 885, 340);
      root.append(text(17, 46, "Keys", "bold"), text(17, 112, "Queries", "bold"));
      tokens.forEach((token, col) => {
        const x = 225 + 200 * col;
        root.append(box(x, 10, 172, 51, token, positions));
        if (positions) root.append(text(x + 86, 100, String(col + 1), "accent-text", "middle"));
      });
      tokens.forEach((token, r) => {
        const y = 111 + r * 72;
        const active = r + 1 === row;
        root.append(text(37, y + 53, (r + 1) + " · " + token, active ? "accent-text" : "muted-text"));
        tokens.forEach((_, c) => {
          const x = 225 + 200 * c;
          const blocked = masked && c > r;
          root.append(box(x, y + 19, 172, 54, blocked ? "×" : active ? weights[c] : "·", active && !blocked));
          if (blocked) root.append(line(x + 6, y + 69, x + 166, y + 24, rust, 2, true));
        });
      });
      band(ctx, ["Row " + row, "·", masked ? "Masked Softmax " + vector(weights) : "Softmax " + vector(weights),
        ...(positions ? ["·", "Positions 1, 2, 3"] : [])],
        masked ? "Row " + row + " can read " + eligible + " of the three keys." +
          (eligible < 3 ? " Future positions get zero weight." : "") :
          positions ? "Position tags identify the order. All keys are still available." : "The selected query can currently read all three keys.");
    }
    render();
  });

  mount("c12", (ctx) => {
    let head = 0;
    let combined = false;
    const rows = [[0.75, 0.15, 0.10], [0.10, 0.20, 0.70]];
    const slots = ["Earlier storm", "Middle reading", "Latest reading"];
    options(ctx, "Head", [["Head A", "head-a", 0], ["Head B", "head-b", 1]], head, (value) => {
      head = value;
      combined = false;
      render();
    });
    const combine = ctx.button("Combine", () => {
      combined = true;
      render();
    }, { role: "combine", primary: true });
    function render() {
      const weights = rows[head];
      const greatest = weights.indexOf(Math.max(...weights));
      const headName = "Head " + (head === 0 ? "A" : "B");
      const root = plot(ctx, headName + " weights " + weights.join(", ") + "." +
        (combined ? " Concatenate both head output vectors and apply a learned projection." : ""), 885, 349);
      root.append(text(17, 44, "One decoder query → " + headName, "accent-text"));
      slots.forEach((label, index) => {
        const y = 96 + index * 60;
        root.append(text(17, y + 20, label, index === greatest ? "bold" : "muted-text"),
          svg("rect", { x: 268, y, width: 480, height: 25, rx: 4, fill: "var(--tint)" }),
          svg("rect", { x: 268, y, width: 480 * weights[index], height: 25, rx: 4, fill: index === greatest ? violet : teal }),
          text(769, y + 20, weights[index].toFixed(2), index === greatest ? "result-text" : "muted-text"));
      });
      if (combined) {
        root.append(box(43, 285, 314, 57, "Join head outputs", true),
          arrow(357, 313, 421, 313, violet), box(422, 285, 330, 57, "Learned projection", true));
      }
      band(ctx, combined ? ["Concatenate head output vectors", "→ Learned projection"] :
        [headName, "→", vector(weights.map((weight) => weight.toFixed(2)))],
        combined ? "The learned projection mixes the concatenated vectors from the heads." :
          headName + " gives the largest weight to the " + slots[greatest].toLowerCase() + ".");
      combine.disabled = combined;
    }
    render();
  });

  // Two routes from one timeline. Recurrent (violet): state h₁ → h₂ → h₃ into an LSTM whose c and h
  // both leave forward. Transformer (teal): the encoder gives K, V pairs, and one decoder Q points at
  // the whole set. Both routes enter "Next label", whose feedback returns to the decoder's input.
  mount("summary", (ctx) => {
    const root = plot(ctx, "Three monitoring inputs feed a recurrent route and a Transformer route. " +
      "The LSTM keeps cell memory and exposes a hidden signal. The decoder query reads multiple encoder positions. " +
      "Both routes lead to the next label and feedback enters the following step.", 1410, 384);
    root.append(text(10, 112, "Monitoring timeline", "bold"),
      box(10, 140, 240, 70, "t₁ → t₂ → t₃", true),
      line(250, 175, 290, 175, muted, 4),
      // Recurrent route.
      line(290, 81, 290, 175, violet, 4), arrow(290, 81, 330, 81, violet, 4),
      text(330, 34, "Recurrent state", "accent-text"),
      box(330, 52, 250, 58, "h₁ → h₂ → h₃", true),
      arrow(580, 81, 630, 81, violet), box(630, 52, 220, 58, "LSTM", true),
      line(850, 70, 1140, 70, violet, 4), text(990, 58, "h · output", "muted-text", "middle"),
      arrow(850, 96, 960, 96, teal, 4), text(972, 106, "c · memory", "muted-text"),
      line(1140, 70, 1140, 155, violet, 4), arrow(1140, 155, 1170, 155, violet, 4),
      // Transformer route.
      line(290, 175, 843, 175, teal, 3), arrow(843, 175, 843, 214, teal),
      text(330, 228, "Transformer", "accent-text"),
      box(330, 250, 200, 58, "Decoder Q", true),
      svg("rect", { x: 618, y: 214, width: 450, height: 92, rx: 12, fill: "none", stroke: "var(--rule)", "stroke-width": 3 }),
      arrow(530, 279, 618, 279, violet, 4), text(574, 262, "Q", "accent-text", "middle"));
    for (let i = 0; i < 3; i++) {
      root.append(box(638 + 145 * i, 233, 120, 54, "K" + (i + 1) + ", V" + (i + 1), true));
    }
    root.append(line(1068, 270, 1120, 270, teal, 4), line(1120, 190, 1120, 270, teal, 4),
      arrow(1120, 190, 1170, 190, teal, 4),
      box(1170, 130, 228, 86, "Next label", true),
      // Feedback: the previous target or prediction becomes the decoder's next input.
      line(1284, 216, 1284, 336, muted), line(430, 336, 1284, 336, muted), arrow(430, 336, 430, 308, muted),
      text(857, 370, "Feedback enters the next step", "muted-text", "middle"));
  });
})();
