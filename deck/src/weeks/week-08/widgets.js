/* Week 8 worked examples. Each widget starts with fresh state on slide entry and Reset. */
(function () {
  "use strict";

  const F = DeckFig;
  const svg = F.svg;
  const mount = (id, widget) => Deck.widget("w08-" + id, widget);
  const classNames = ["Recheck", "Routine"];
  const classKeys = ["R", "U"];
  const vocabulary = ["pump", "leak", "filter"];
  const documents = [["pump", "leak", "pump"], ["filter", "leak"]];
  const labels = ["Pump repair", "Filter service"];
  const vector = (values) => "[" + values.join(",") + "]";
  const percent = (part, total) => F.fmt(100 * part / total, 1) + "%";

  function equation(ctx, parts, result) {
    ctx.equation(F.eq(parts) + (result ? ' <span class="t res">' + result + "</span>" : ""));
  }

  function plot(ctx, description, width = 820, height = 300) {
    ctx.figure.replaceChildren();
    return F.canvas(ctx.figure, width, height, description);
  }

  function text(x, y, label, cls, anchor = "start") {
    return svg("text", { x, y, text: label, class: cls, "text-anchor": anchor });
  }

  function box(x, y, width, height, heading, detail, active = false) {
    return svg("g", { class: active ? "node box" : "node" }, [
      svg("rect", { x, y, width, height, rx: 10 }),
      text(x + width / 2, y + (detail ? 32 : height / 2 + 10), heading, "bold", "middle"),
      detail && text(x + width / 2, y + 76, detail, active ? "result-text" : "muted-text", "middle"),
    ]);
  }

  function link(x1, y1, x2, y2) {
    return svg("g", { class: "edge" }, [svg("line", { x1, y1, x2, y2 })]);
  }

  // Match the shared table appearance while keeping row and column headings accessible.
  function table(ctx, label, columns, rows, cellClass = () => "") {
    const el = F.el;
    ctx.figure.replaceChildren(el("table", { class: "data-table", "aria-label": label }, [
      el("thead", {}, [el("tr", {}, columns.map((value, i) =>
        el("th", { scope: "col", text: value, class: cellClass(-1, i) })))]),
      el("tbody", {}, rows.map((row, r) => el("tr", {}, row.map((value, c) =>
        el(c === 0 ? "th" : "td", {
          scope: c === 0 ? "row" : null, text: value, class: cellClass(r, c),
        }))))),
    ]));
  }

  function toggle(ctx, label, role, render) {
    let selected = false;
    ctx.button(label, (button) => {
      selected = !selected;
      button.setAttribute("aria-pressed", String(selected));
      render(selected);
    }, { role, primary: true, pressed: false });
    render(false);
  }

  function choices(ctx, label, options, initial, render) {
    const group = ctx.group(label);
    const buttons = options.map(([name, role, value]) =>
      ctx.button(name, () => {
        buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(options[i][2] === value)));
        render(value);
      }, { parent: group, role, pressed: value === initial }));
    render(initial);
  }

  function classBars(ctx, description, values, labels, maximum, emphasis) {
    const fig = plot(ctx, description, 820, 240);
    classNames.forEach((name, i) => {
      const y = 44 + i * 100;
      const color = i === 0 ? "c-recheck" : "c-routine";
      fig.append(
        F.marker(classKeys[i], 22, y - 8, 12),
        text(45, y, name, "bold"),
        svg("rect", { x: 195, y: y - 29, width: 485, height: 38, rx: 4, fill: "var(--tint)" }),
        svg("rect", { x: 195, y: y - 29, width: 485 * values[i] / maximum, height: 38, rx: 4, class: color }),
        text(706, y, labels[i], i === emphasis ? "result-text" : "bold"),
      );
    });
    return fig;
  }

  mount("title", (ctx) => {
    const fig = plot(ctx, "107 flagged samples. Eight outlined triangles are rechecks and 99 circles are routine samples.", 820, 296);
    fig.append(text(68, 35, "107 flagged samples", "bold"));
    for (let i = 0; i < 107; i++) {
      const x = 76 + (i % 22) * 30;
      const y = 66 + Math.floor(i / 22) * 31;
      const mark = F.marker(i < 8 ? "R" : "U", x, y, 8);
      const sample = svg("g", { "data-sample": "", "data-recheck": i < 8 ? "" : null }, [mark]);
      if (i < 8) {
        sample.prepend(svg("circle", { cx: x, cy: y, r: 13, fill: "none", stroke: "var(--rust)", "stroke-width": 2 }));
      }
      fig.appendChild(sample);
    }
    fig.append(
      F.marker("R", 81, 250, 12), text(105, 259, "8 Recheck"),
      F.marker("U", 334, 250, 12), text(358, 259, "99 Routine"),
    );
  });

  mount("c01", (ctx) => {
    let shown = false;
    const button = ctx.button("Show prior", () => {
      shown = true;
      render();
    }, { primary: true, role: "show-prior" });
    function render() {
      const fig = plot(ctx, shown ? "Ten of 1,000 samples need rechecking. The prior is 1 percent." :
        "Ten Recheck samples and 990 Routine samples. Sensor results are hidden.", 820, 380);
      [10, 990].forEach((count, row) => {
        const x = 65 + row * 356;
        fig.append(box(x, 8, 340, 230, classNames[row], count + " samples"));
        // One mark per 10 samples, 15 to a row, with room between marks.
        for (let i = 0; i < count / 10; i++) {
          fig.append(F.marker(classKeys[row], x + 30 + 20 * (i % 15), 112 + 19 * Math.floor(i / 15), 7));
        }
      });
      fig.append(text(65, 272, "Prior probability of recheck", "bold"));
      fig.append(svg("line", { class: "axis", x1: 74, y1: 328, x2: 746, y2: 328 }),
        text(74, 368, "0%", null, "middle"), text(746, 368, "100%", null, "middle"));
      if (shown) {
        const x = 74 + 672 * 0.01;
        fig.append(svg("circle", { class: "dot", cx: x, cy: 328, r: 7 }),
          text(x + 14, 310, "1%", "result-text"));
      }
      equation(ctx, shown ? ["P(Recheck)"] : ["Find the prior among all", "1,000", "samples."],
        shown ? "= 10/1,000 = 1%" : "");
      ctx.caption(shown ? "Before a reading arrives, 1% of the samples need rechecking." :
        "The prior uses the whole batch.");
      button.disabled = shown;
    }
    render();
  });

  mount("c02", (ctx) => {
    choices(ctx, "Condition", [
      ["Within rechecks", "within-rechecks", "row"],
      ["Within flagged", "within-flagged", "column"],
    ], null, (condition) => {
      table(ctx, "Outcomes by sensor flag, including row and column totals",
        ["Outcome", "Flagged", "Unflagged", "Total"], [
          ["Recheck", 8, 2, 10],
          ["Routine", 99, 891, 990],
          ["Total", 107, 893, "1,000"],
        ], (row, column) => {
          if (row === 0 && column === 1) return "is-label";
          return (condition === "row" && row === 0) || (condition === "column" && column === 1) ? "is-input" : "";
        });
      if (condition === "row") {
        equation(ctx, ["P(Flagged | Recheck)"], "= 8/10 = 80%");
        ctx.caption("Within the 10 rechecks, 8 triggered the sensor.");
      } else if (condition === "column") {
        equation(ctx, ["P(Recheck | Flagged)"], "= 8/107 ≈ 7.5%");
        ctx.caption("Within the 107 flags, 8 samples needed a recheck.");
      } else {
        equation(ctx, ["Both the flag and the recheck"], "= 8 samples");
        ctx.caption("The condition tells you which total to divide by.");
      }
    });
  });

  mount("c03", (ctx) => {
    let opened = false;
    const button = ctx.button("Open both routes", () => {
      opened = true;
      render();
    }, { primary: true, role: "open-routes" });
    function render() {
      const fig = plot(ctx, opened ? "The recheck route gives 8 flags and the routine route gives 99, for 107 total." :
        "One thousand samples split into 10 rechecks and 990 routine samples.");
      fig.append(link(171, 148, 237, 67), link(171, 148, 237, 229));
      if (opened) {
        fig.append(link(506, 67, 615, 148), link(506, 229, 615, 148));
      }
      fig.append(
        box(2, 110, 169, 76, "1,000"),
        box(237, 25, 269, 84, "Recheck · 1%", opened ? "10 × 80% = 8" : "10 samples", opened),
        box(237, 187, 269, 84, "Routine · 99%", opened ? "990 × 10% = 99" : "990 samples", opened),
        box(615, 106, 202, 84, opened ? "107 flags" : "Flagged total", opened ? "8 + 99" : "?", opened),
      );
      equation(ctx, opened ? ["posterior = likelihood × prior / probability of a flag", "= 0.80 × 0.01 / 0.107", "≈ 0.075"] :
        ["posterior", "=", "likelihood × prior / probability of a flag"]);
      ctx.caption(opened ? "Both routes contribute to the probability of a flag." : "Open both routes to find the denominator.");
      button.disabled = opened;
    }
    render();
  });

  mount("c04", (ctx) => {
    choices(ctx, "Base rate", [
      ["1% rechecks", "prior-1", 0.01],
      ["10% rechecks", "prior-10", 0.10],
    ], 0.01, (prior) => {
      const rechecks = 1000 * prior;
      const flags = [rechecks * 0.8, (1000 - rechecks) * 0.1].map(Math.round);
      const total = flags[0] + flags[1];
      const fig = classBars(ctx, flags[0] + " recheck flags and " + flags[1] + " routine flags.",
        flags, flags, 100);
      fig.append(text(195, 215, total + " total flags", "result-text"));
      equation(ctx, ["P(Recheck | Flagged)"], "= " + flags[0] + "/" + total + " ≈ " + percent(flags[0], total));
      ctx.caption("Flag rates are fixed. A larger recheck group contributes more of the flags.");
    });
  });

  mount("c05", (ctx) => {
    let step = 0;
    const group = ctx.button("Group by class", () => {
      step = 1;
      render();
    }, { primary: true, role: "group-by-class" });
    const reveal = ctx.button("Show flag rates", () => {
      step = 2;
      render();
    }, { role: "show-flag-rates" });
    const reports = ["R", "U", "U", "R", "U", "R", "R", "U"].map((kind, i) => ({
      kind, id: String.fromCharCode(65 + i), flagged: [0, 1, 3].includes(i),
    }));
    function render() {
      const fig = plot(ctx, step === 2 ? "Two of four rechecks and one of four routine reports were flagged." :
        "Eight known outcomes, four rechecks and four routine. Flag stamps are hidden.");
      const ordered = step ? classKeys.flatMap((kind) => reports.filter((report) => report.kind === kind)) : reports;
      if (step) {
        fig.append(text(8, 88, "Recheck", "bold"), text(8, 221, "Routine", "bold"));
      }
      ordered.forEach(({ kind, id, flagged }, i) => {
        const x = 153 + (i % 4) * 164;
        const y = 19 + Math.floor(i / 4) * 133;
        const detail = step === 2 ? (flagged ? "Flagged" : "No flag") : "";
        fig.append(box(x, y, 144, 97, id, detail, step === 2 && flagged),
          F.marker(kind, x + 17, y + (detail ? 24 : 49), 9));
      });
      equation(ctx, step === 0 ? ["8 labeled reports", "→ group by outcome"] :
        step === 1 ? ["Priors:", "4/8 each"] : ["Flag likelihood:", "Recheck 2/4 · Routine 1/4"]);
      ctx.caption(step === 2 ? "Each flag rate divides by the size of its own class." :
        "Count each outcome across all eight reports to estimate its prior.");
      group.disabled = step > 0;
      reveal.disabled = step !== 1;
    }
    render();
  });

  mount("c06", (ctx) => {
    let step = 0;
    const flag = ctx.button("Apply Flag", () => {
      step = 1;
      render();
    }, { role: "apply-flag", primary: true });
    const odor = ctx.button("Apply Odor", () => {
      step = 2;
      render();
    }, { role: "apply-odor" });
    const scores = [[1/2, 1/2], [1/4, 1/8], [3/16, 1/32]];
    const fractions = [["1/2", "1/2"], ["1/4", "1/8"], ["3/16", "1/32"]];
    const calculations = [
      ["Prior:", "Recheck 1/2 · Routine 1/2"],
      ["Recheck: 1/2 × 1/2 = 1/4", "·", "Routine: 1/2 × 1/4 = 1/8"],
      ["Recheck: 1/4 × 3/4 = 3/16", "·", "Routine: 1/8 × 1/4 = 1/32"],
    ];
    function render() {
      const [r, u] = fractions[step];
      const fig = classBars(ctx, "Recheck scores " + r + " and Routine scores " + u + ".",
        scores[step], fractions[step], 1/2);
      fig.append(text(195, 219, ["Prior only", "Prior × Flag", "Prior × Flag × Odor"][step], "result-text"));
      equation(ctx, calculations[step]);
      ctx.caption(step === 2 ? "Multiplying feature likelihoods assumes conditional independence within each class." :
        "Class score = prior × each observed likelihood.");
      flag.disabled = step !== 0;
      odor.disabled = step !== 1;
    }
    render();
  });

  mount("c07", (ctx) => {
    toggle(ctx, "Normalize", "normalize", (normalized) => {
      const [r, u] = normalized ? ["6/7", "1/7"] : ["3/16", "1/32"];
      const fig = classBars(ctx, "Recheck has " + r + " and Routine has " + u + ".",
        normalized ? [6/7, 1/7] : [3/16, 1/32], [r, u], 1, 0);
      fig.append(text(195, 219, normalized ? "Total probability = 1" : "Score total = 7/32", "result-text"));
      equation(ctx, normalized ? ["Divide both by 7/32", "→", "Recheck 6/7 · Routine 1/7"] :
        ["3/16 + 1/32", "= 7/32"]);
      ctx.caption(normalized ? "The probabilities sum to one, and Recheck still wins." :
        "Recheck already has the largest score. Normalize to report a probability.");
    });
  });

  mount("c08", (ctx) => {
    toggle(ctx, "Include duplicate", "duplicate", (duplicate) => {
      const fig = plot(ctx, duplicate ? "The rain reading feeds both the rain flag and its identical runoff copy." :
        "The rain reading feeds the rain flag. Its copied runoff flag is disconnected.");
      fig.append(link(246, 151, 400, 72));
      if (duplicate) fig.append(link(246, 151, 400, 230));
      fig.append(
        box(3, 110, 243, 83, "One rain switch", "Observed: rain"),
        box(400, 31, 399, 83, "Rain flag", "Included", true),
        box(400, 188, 399, 83, "Derived runoff flag", duplicate ? "Included · same signal" : "Disconnected", duplicate),
      );
      equation(ctx, duplicate ? ["Model P(Recheck given both flags)", "= 0.64 ÷ (0.64 + 0.04)", "≈ 94.1%"] :
        ["P(Recheck given rain flag)", "= 0.8 ÷ (0.8 + 0.2)", "= 80%"]);
      ctx.caption(duplicate ? "The copied signal raises confidence by counting the same evidence twice." :
        "The rain measurement supplies one observation.");
    });
  });

  function counts(tokens) {
    return vocabulary.map((word) => tokens.filter((token) => token === word).length);
  }

  mount("c09", (ctx) => {
    let next = 0;
    const tokens = documents.flat();
    const group = ctx.group("Tokens in reading order");
    const buttons = tokens.map((token, i) => ctx.button(token, () => {
      next += 1;
      render();
      buttons[next]?.focus();
    }, { parent: group, role: "token-" + i, label: "Token " + (i + 1) + ": " + token }));
    function render() {
      const ranges = [0, documents[0].length];
      const vectors = documents.map((words, row) => counts(words.slice(0, Math.max(0, next - ranges[row]))));
      const current = next > documents[0].length ? 1 : 0;
      table(ctx, "Count vectors for the two training orders", ["Order", ...vocabulary],
        vectors.map((values, row) => [labels[row], ...values]),
        (row, column) => row === current && column > 0 ? "is-input" : "");
      equation(ctx, ["Pump repair", vector(vectors[0]), "·", "Filter service", vector(vectors[1])]);
      ctx.caption(next === tokens.length ? "New messages use these same three columns in this order." :
        "Select the next token to add one to its vocabulary column.");
      buttons.forEach((button, i) => {
        button.disabled = i !== next;
        button.classList.toggle("primary", i === next);
      });
    }
    render();
  });

  mount("c10", (ctx) => {
    let reordered = false;
    let repeated = false;
    ctx.button("Reorder", (button) => {
      reordered = !reordered;
      button.setAttribute("aria-pressed", String(reordered));
      render();
    }, { primary: true, role: "reorder", pressed: false });
    ctx.button("Repeat leak", (button) => {
      repeated = !repeated;
      button.setAttribute("aria-pressed", String(repeated));
      render();
    }, { role: "repeat-leak", pressed: false });
    function render() {
      const tokens = (reordered ? ["leak", "pump", "pump"] : documents[0]).concat(repeated ? ["leak"] : []);
      const values = counts(tokens);
      const fig = plot(ctx, tokens.join(" ") + " gives " + vector(values) + ".", 820, 285);
      tokens.forEach((token, i) => {
        fig.append(box(14 + i * 200, 14, 177, 62, token, "", repeated && i === tokens.length - 1));
      });
      vocabulary.forEach((word, i) => {
        const x = 66 + 269 * i;
        const y = 219;
        const height = 48 * values[i];
        if (height) fig.append(svg("rect", { x, y: y - height, width: 100, height, class: "bar-val", rx: 4 }));
        fig.append(text(x + 50, y - height - 9, String(values[i]), "bold", "middle"),
          text(x + 50, 263, word, "muted-text", "middle"));
      });
      fig.append(svg("line", { class: "axis", x1: 14, y1: 219, x2: 806, y2: 219 }));
      equation(ctx, [tokens.join(" "), "→"], vector(values));
      ctx.caption(repeated ? "Repeating leak adds one to its column." :
        reordered ? "Moving a word leaves its count unchanged." : "Predict what moving or repeating a word will change.");
    }
    render();
  });

  mount("c11", (ctx) => {
    const original = [3, 1, 0];
    toggle(ctx, "Add one per word", "smooth", (smoothed) => {
      const values = original.map((count) => count + (smoothed ? 1 : 0));
      const total = values.reduce((sum, count) => sum + count, 0);
      table(ctx, "Word counts and class likelihoods", ["Word", "Count", "Likelihood"], [
        ...vocabulary.map((word, i) => [word, values[i], values[i] + "/" + total]),
        ["Total", total, total + "/" + total + " = 1"],
      ], (row, column) => row === 2 && column > 0 ? "is-label" : "");
      equation(ctx, smoothed ? ["P(filter | class)", "= (0 + 1) ÷ (4 + 3)", "= 1/7"] :
        ["P(filter | class)", "= 0/4 = 0"]);
      ctx.caption(smoothed ? "Add-one extension of the lecture’s zero-count idea: (count + 1) ÷ (4 + 3)." :
        "A zero likelihood makes the class score zero.");
    });
  });

  mount("c12", (ctx) => {
    let step = 0;
    const button = ctx.button("Start with counts", () => {
      step += 1;
      render();
    }, { primary: true, role: "advance" });
    const stages = [
      ["Counts", "Fixed columns", "[0,1,1]"],
      ["TF–IDF", "Training weights", "[0,1,1.405]"],
      ["Fitted classifier", "Prediction", "Filter service"],
    ];
    function render() {
      const descriptions = stages.map(([name, start, result], i) => name + ": " + (i < step ? result : start));
      const fig = plot(ctx, descriptions.join(". "), 820, 245);
      fig.append(link(236, 115, 288, 115), link(521, 115, 573, 115));
      stages.forEach(([name, start, result], i) => {
        fig.append(box(3 + i * 285, 68, 233, 94, name, i < step ? result : start, i + 1 === step));
      });
      const equations = [
        ["Training vocabulary", "→", "pump · leak · filter"],
        ["Counts", "→", "[0,1,1]"],
        ["TF–IDF", "→", "[0,1,1.405]"],
        ["Class with the larger score", "→", "Filter service"],
      ];
      const captions = [
        "This walkthrough illustrates the lecture’s text classification demo.",
        "Count each token in the column learned during training.",
        "Leak appeared in both orders. Filter appeared in only one.",
        "Reuse training vocabulary and weights.",
      ];
      equation(ctx, equations[step]);
      ctx.caption(captions[step]);
      button.textContent = ["Start with counts", "Apply TF–IDF", "Predict class", "Prediction shown"][step];
      button.disabled = step === stages.length;
    }
    render();
  });

  mount("summary", (ctx) => {
    const panels = [
      ["Population", "10/1,000 need a recheck", "8/107 among flagged"],
      ["Model", "Prior × within-class likelihoods", "Choose the largest score", "Check for duplicated evidence."],
      ["Message", "Tokens → fixed columns", "Apply the same scoring rule"],
    ];
    const fig = plot(ctx, panels.map((panel) => panel.join(". ")).join(". "), 1410, 272);
    panels.forEach(([heading, first, second, note], i) => {
      const x = 29 + 470 * i;
      if (i) fig.append(svg("line", { x1: x - 25, y1: 42, x2: x - 25, y2: 235, stroke: "var(--rule)", "stroke-width": 3 }));
      fig.append(text(x, 86, heading, "accent-text"), text(x, 140, first), text(x, 185, second, "result-text"));
      if (note) fig.append(text(x, 230, note, "muted-text"));
    });
  });
})();
