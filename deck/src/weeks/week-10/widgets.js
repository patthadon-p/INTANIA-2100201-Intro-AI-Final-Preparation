/* Week 10 monitoring-site examples. Each widget owns its state until Reset. */
(function () {
  "use strict";

  const F = DeckFig;
  const { svg, el } = F;
  const mount = (id, widget) => Deck.widget("w10-" + id, widget);
  const sites = [
    { id: "A", value: 0, conductivity: 410, oxygen: 8.4 },
    { id: "B", value: 2, conductivity: 420, oxygen: 8.3 },
    { id: "C", value: 8, conductivity: 450, oxygen: 8.0 },
    { id: "D", value: 10, conductivity: 460, oxygen: 7.9 },
  ];
  const colors = ["var(--accent)", "var(--teal)", "var(--rust)", "var(--muted)"];
  const numberX = (value) => 130 + 56 * value;

  function plot(ctx, description, width = 820, height = 310) {
    ctx.figure.replaceChildren();
    return F.canvas(ctx.figure, width, height, description);
  }

  function text(x, y, label, cls, anchor = "start") {
    return svg("text", { x, y, text: label, class: cls, "text-anchor": anchor });
  }

  function line(x1, y1, x2, y2, stroke = "var(--ink)", width = 3, dash) {
    return svg("line", { x1, y1, x2, y2, stroke, "stroke-width": width, "stroke-dasharray": dash });
  }

  function point(x, y, color = "var(--ink)", r = 8) {
    return svg("circle", { cx: x, cy: y, r, fill: color });
  }

  function center(x, y, color, attrs = {}) {
    return svg("polygon", {
      points: [[x, y - 15], [x + 15, y], [x, y + 15], [x - 15, y]].map((p) => p.join(",")).join(" "),
      fill: "var(--canvas)", stroke: color, "stroke-width": 4, ...attrs,
    });
  }

  function band(ctx, parts, caption) {
    ctx.equation(F.eq(parts));
    ctx.caption(caption);
  }

  function options(ctx, label, values, initial, render) {
    const group = ctx.group(label);
    const buttons = values.map(([name, role, value]) => ctx.button(name, () => {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(values[i][2] === value)));
      render(value);
    }, { parent: group, role, pressed: initial === value }));
  }

  function siteLine(root, subset = sites, y = 125, selected) {
    root.append(line(numberX(0) - 27, y, numberX(10) + 27, y));
    subset.forEach(({ id, value }) => {
      const x = numberX(value);
      if (selected === id) root.append(svg("circle", { cx: x, cy: y, r: 16, fill: "none", stroke: colors[0], "stroke-width": 3 }));
      root.append(point(x, y, selected === id ? colors[0] : "var(--ink)"),
        text(x, y - 24, id, selected === id ? "accent-text" : "bold", "middle"),
        text(x, y + 49, String(value), "muted-text", "middle"));
    });
  }

  function table(label, headings, rows, highlighted) {
    return el("table", { class: "data-table", "aria-label": label }, [
      el("thead", {}, [el("tr", {}, headings.map((name) => el("th", { scope: "col", text: name })))]),
      el("tbody", {}, rows.map((row) => el("tr", { class: row[0] === highlighted ? "is-chosen" : null },
        row.map((value, i) => el(i === 0 ? "th" : "td", { text: value, scope: i === 0 ? "row" : null }))))),
    ]);
  }

  function readingRows() {
    return sites.map(({ id, conductivity, oxygen }) => [id, conductivity, oxygen.toFixed(1)]);
  }

  function projectedSites(root, x, y, width, height) {
    root.append(line(x, y, x, y + height), line(x, y + height, x + width, y + height));
    [[0.14, 0.32], [0.32, 0.21], [0.66, 0.63], [0.85, 0.80]].forEach(([u, v], i) => {
      const px = x + width * u;
      const py = y + height * v;
      root.append(point(px, py, i === 1 ? colors[0] : "var(--ink)", i === 1 ? 10 : 7),
        text(px + 14, py + 8, sites[i].id, i === 1 ? "accent-text" : "muted-text"));
    });
  }

  mount("title", (ctx) => {
    const root = plot(ctx, "Four sites on a reading strip. Site B is highlighted in both its group and a representation.", 820, 320);
    siteLine(root, sites, 66, "B");
    root.append(
      text(128, 164, "Group", "accent-text"),
      line(125, 272, 291, 272, colors[0], 4),
      line(125, 255, 125, 272, colors[0], 4),
      line(291, 255, 291, 272, colors[0], 4),
      point(160, 241), point(256, 241, colors[0], 11),
      text(160, 218, "A", null, "middle"), text(256, 218, "B", "accent-text", "middle"),
      text(462, 171, "Represent", "accent-text"),
    );
    projectedSites(root, 464, 187, 236, 110);
  });

  mount("c01", (ctx) => {
    let mode = "";
    let swapped = false;
    ctx.input.replaceChildren(el("h3", { text: "Conductivity and dissolved oxygen" }),
      table("Unlabelled site readings", ["Site", "µS/cm", "O₂ mg/L"], readingRows(), "B"));
    options(ctx, "Output", [["Group", "group", "group"], ["Project", "project", "project"]], mode, (value) => {
      mode = value;
      render();
    });
    const swap = ctx.button("Swap group IDs", () => {
      swapped = !swapped;
      swap.setAttribute("aria-pressed", String(swapped));
      render();
    }, { role: "swap-ids", pressed: false });
    function render() {
      swap.disabled = mode !== "group";
      if (mode === "group") {
        const ids = swapped ? [2, 1] : [1, 2];
        ctx.figure.replaceChildren(table("Sites and cluster IDs", ["Site", "Cluster ID"],
          sites.map(({ id }, i) => [id, ids[i < 2 ? 0 : 1]]), "B"));
        band(ctx, ["A/B → group " + ids[0], "·", "C/D → group " + ids[1]], "A/B share group " + ids[0] + ", and C/D share group " + ids[1] + ". Renaming leaves membership intact.");
      } else if (mode === "project") {
        const root = plot(ctx, "Schematic projection with one point per original site; B is highlighted.");
        projectedSites(root, 156, 22, 488, 228);
        root.append(text(409, 295, "Axis 1", "muted-text", "middle"), text(55, 69, "Axis 2", "muted-text"));
        band(ctx, ["Each reading row", "→ one coordinate pair"], "The view assigns a position to each site.");
      } else {
        const root = plot(ctx, "Site B will be shown in a group or as a point.");
        root.append(text(410, 88, "Site B", "accent-text", "middle"),
          line(410, 103, 410, 139, colors[0]), line(242, 139, 578, 139, colors[0]),
          line(242, 139, 242, 175, colors[0]), line(578, 139, 578, 175, colors[0]),
          text(242, 218, "Group ID", "bold", "middle"), text(578, 218, "Coordinates", "bold", "middle"));
        band(ctx, ["One measurement row", "→ choose an output"], "The original readings are the input for both tasks.");
      }
    }
    render();
  });

  mount("c02", (ctx) => {
    let squared = false;
    let inspected = null;
    let assigned = false;
    const starts = [0, 8];
    const distances = starts.map((c) => Math.abs(2 - c));
    options(ctx, "Compare", [["Distance", "distance", false], ["Squared", "squared", true]], squared, (value) => {
      squared = value;
      render();
    });
    options(ctx, "Inspect center", [["0", "inspect-left", 0], ["8", "inspect-right", 1]], inspected, (value) => {
      inspected = value;
      render();
    });
    const reveal = ctx.button("Reveal assignments", () => {
      assigned = true;
      render();
    }, { role: "assign", primary: true });
    function render() {
      const values = distances.map((d) => squared ? d * d : d);
      const root = plot(ctx, "Site B distances to centers 0 and 8: " + values.join(" and ") +
        (squared ? " squared units." : " units."));
      siteLine(root, sites, 125, "B");
      starts.forEach((value, i) => {
        const x = numberX(value);
        const y = 211 + i * 61;
        const active = inspected === i;
        root.append(center(x, 42, colors[i]), line(x, 59, x, 95, colors[i], 3, "6 6"),
          line(x, y, numberX(2), y, colors[i], active ? 7 : 3),
          line(x, y - 9, x, y + 9, colors[i], 3),
          line(numberX(2), y - 9, numberX(2), y + 9, colors[i], 3),
          text((x + numberX(2)) / 2, y - 11, String(values[i]), active ? "result-text" : "muted-text", "middle"));
      });
      if (assigned) {
        [[0, 2], [8, 10]].forEach(([a, b], i) =>
          root.append(line(numberX(a), 76, numberX(b), 76, colors[i], 5)));
      }
      const calc = squared ? ["(2 − 0)² = 4", "·", "(2 − 8)² = 36"] : ["|2 − 0| = 2", "·", "|2 − 8| = 6"];
      band(ctx, assigned ? [...calc, "·", "A/B → 0 · C/D → 8"] : calc,
        assigned ? "A/B go to 0 and C/D go to 8 under either comparison." :
          inspected === null ? "B’s " + (squared ? "squared distances" : "distances") + " are " + values.join(" and ") + "." :
            "B’s " + (squared ? "squared distance" : "distance") + " to center " + starts[inspected] + " is " + values[inspected] + ".");
      reveal.disabled = assigned;
    }
    render();
  });

  mount("c03", (ctx) => {
    const centers = [0, 8];
    const means = [1, 9];
    let dragged = null;
    let reassigned = false;
    const root = plot(ctx, "", 820, 340);
    root.style.touchAction = "none";
    const buttons = means.map((mean, i) => ctx.button("Move " + (i === 0 ? "left" : "right") + " to mean", () => {
      move(i, mean);
    }, { role: i === 0 ? "mean-left" : "mean-right", primary: true }));
    const stops = means.map((mean, i) => {
      const label = i === 0 ? "Left center" : "Right center";
      const select = el("select", { class: "btn", "aria-label": label },
        [mean - 1, mean, mean + 1].map((value) => el("option", { value, text: String(value) })));
      select.addEventListener("change", () => { move(i, Number(select.value)); });
      return select;
    });
    ctx.input.append(el("p", {}, [
      el("label", {}, ["Left ", stops[0]]), " · ", el("label", {}, ["Right ", stops[1]]),
    ]));
    const assign = ctx.button("Assign again", () => {
      reassigned = true;
      render();
    }, { role: "reassign" });

    function move(i, value) {
      if (centers[i] === value) return;
      centers[i] = value;
      reassigned = false;
      render();
    }

    root.addEventListener("pointerdown", (event) => {
      const marker = event.target.closest("[data-center]");
      if (!marker || event.button !== 0) return;
      dragged = Number(marker.getAttribute("data-center"));
      root.setPointerCapture(event.pointerId);
    });
    root.addEventListener("pointermove", (event) => {
      if (dragged === null) return;
      const { x } = new DOMPoint(event.clientX, event.clientY).matrixTransform(root.getScreenCTM().inverse());
      const delta = Math.round((x - numberX(means[dragged])) / 56);
      move(dragged, means[dragged] + Math.max(-1, Math.min(1, delta)));
    });
    root.addEventListener("lostpointercapture", () => { dragged = null; });

    function render() {
      root.replaceChildren();
      siteLine(root, sites, 100);
      const distances = sites.map(({ value }, i) => Math.abs(value - centers[i < 2 ? 0 : 1]));
      const inertia = distances.reduce((sum, distance) => sum + distance ** 2, 0);
      const groups = [[], []];
      sites.forEach(({ id, value }) => groups[Math.abs(value - centers[0]) <= Math.abs(value - centers[1]) ? 0 : 1].push(id));
      centers.forEach((value, i) => {
        const cx = numberX(value);
        const y = 272;
        root.append(line(cx, 176, cx, y - 15, colors[i], 2, "5 6"));
        sites.slice(2 * i, 2 * i + 2).forEach((site, k) => {
          const sx = numberX(site.value);
          const level = 195 + 45 * k;
          const d = distances[2 * i + k];
          root.append(line(sx, 159, sx, level, colors[i], 2, "5 6"));
          root.append(d ? line(sx, level, cx, level, colors[i], 5) : point(cx, level, colors[i], 5));
          root.append(text(d ? (sx + cx) / 2 : cx + (k === 0 ? -21 : 21), level - 9, String(d),
            "muted-text", "middle"));
        });
        root.append(center(cx, y, colors[i], { "data-center": String(i), style: "cursor: ew-resize" }),
          text(cx, 321, "Center " + value, "bold", "middle"));
      });
      root.setAttribute("aria-label", "Centers at " + centers.join(" and ") + ". Squared distances sum to " + inertia + ".");
      band(ctx, ["Centers: " + centers.join(", "), "·", distances.map((d) => d + "²").join(" + "), "→ Inertia = " + inertia],
        reassigned ? groups.map((ids) => ids.join("/")).join(" and ") + " still share their respective centers." :
          "Inertia is " + inertia + " at centers " + centers.join(" and ") + ". Each mean minimizes its group’s contribution.");
      buttons.forEach((button, i) => {
        button.disabled = centers[i] === means[i];
        stops[i].value = centers[i];
      });
      assign.disabled = reassigned;
    }
    render();
  });

  mount("c04", (ctx) => {
    const differences = [[20, 0], [0, 2]];
    const sd = [40, 1];
    let standardized = false;
    ctx.button("Standardized", (button) => {
      standardized = !standardized;
      button.setAttribute("aria-pressed", String(standardized));
      render();
    }, { role: "standardize", primary: true, pressed: false });
    function render() {
      const contributions = differences.map((row) => row.map((d, i) => (d / (standardized ? sd[i] : 1)) ** 2));
      const totals = contributions.map(([a, b]) => a + b);
      const nearest = totals[0] < totals[1] ? "A" : "B";
      ctx.figure.replaceChildren(table("Squared distance contributions and totals",
        ["Candidate", "Conductivity", "Temperature", "Total"], contributions.map((row, i) =>
          ["AB"[i], ...row, totals[i]]), nearest));
      const terms = standardized ? ["A: (20/40)² + 0² = 0.25", "·", "B: 0² + (2/1)² = 4"] :
        ["A: 20² + 0² = 400", "·", "B: 0² + 2² = 4"];
      band(ctx, [...terms, "→ nearer: " + nearest],
        standardized ? "A is closer after scaling each difference by its own SD." : "B is closer on the raw scale, where conductivity has more influence.");
    }
    render();
  });

  mount("c05", (ctx) => {
    const best = [68, 4, 2, 0];
    const groups = ["A/B/C/D", "A/B · C/D", "A/B · C · D", "A · B · C · D"];
    let shown = 0;
    let metric = "";
    const next = ctx.button("Next k", () => {
      shown += 1;
      metric = "";
      render();
    }, { role: "next-k", primary: true });
    ctx.button("Silhouette", () => { metric = "silhouette"; render(); }, { role: "silhouette" });
    ctx.button("ARI", () => { metric = "ari"; render(); }, { role: "ari" });
    function render() {
      const root = plot(ctx, "Elbow chart. " + best.slice(0, shown).map((v, i) => "k " + (i + 1) + ": " + v).join(", "), 820, 317);
      const x = (i) => 181 + i * 166;
      const y = (v) => 244 - v * 2.22;
      root.append(line(125, 63, 125, 245), line(125, 245, 753, 245), text(6, 44, "Inertia", "muted-text"));
      root.append(text(96, 97, "68", "muted-text", "end"), text(96, 252, "0", "muted-text", "end"));
      best.forEach((_, i) => root.append(text(x(i), 291, "k = " + (i + 1), "muted-text", "middle")));
      if (shown) root.append(text(405, 44, groups[shown - 1], "bold", "middle"));
      best.slice(0, shown).forEach((v, i) => {
        if (i) root.append(line(x(i - 1), y(best[i - 1]), x(i), y(v), i === 1 ? colors[0] : "var(--muted)", i === 1 ? 6 : 3));
        root.append(point(x(i), y(v), colors[0]), text(x(i), y(v) - 14, String(v), "result-text", "middle"));
      });
      const detail = metric === "silhouette" ? ["Silhouette", "→ cohesion and separation (−1 to 1)"] :
        metric === "ari" ? ["ARI", "→ agreement with independent labels"] :
          shown ? ["k = " + shown, "→ best inertia = " + best[shown - 1]] : ["Best inertia", "→ compare k = 1, 2, 3, 4"];
      const takeaway = metric === "silhouette" ? "Silhouette probes cohesion and separation within the data." :
        metric === "ari" ? "ARI compares the groups with a second set of assignments, adjusting for chance." :
          shown ? "At k = " + shown + ", the best inertia is " + best[shown - 1] + "." +
            (shown >= 2 ? " The largest drop came at k = 2." : "") : "Plot the best fit for each number of centers.";
      band(ctx, detail, takeaway);
      next.disabled = shown === best.length;
    }
    render();
  });

  mount("c06", (ctx) => {
    let merged = false;
    let rule = "";
    const definitions = { single: [6, "min(8, 6)"], complete: [8, "max(8, 6)"], average: [7, "(8 + 6) ÷ 2"] };
    const first = ctx.button("Merge A and B", () => {
      merged = true;
      render();
    }, { role: "first-merge", primary: true });
    const names = [["Single", "single"], ["Complete", "complete"], ["Average", "average"]];
    options(ctx, "Linkage", names.map(([name, key]) => [name, key, key]), rule, (value) => {
      rule = value;
      render();
    });
    function render() {
      const root = plot(ctx, merged ? "A and B merge at height 2. The gaps to C are 8 and 6." : "Sites A, B and C are singletons.");
      siteLine(root, sites.slice(0, 3), 146);
      if (merged) {
        const a = numberX(0), b = numberX(2), c = numberX(8);
        root.append(line(a, 110, a, 77, colors[0]), line(b, 110, b, 77, colors[0]),
          line(a, 77, b, 77, colors[0], 5), text((a + b) / 2, 56, "Merge at 2", "accent-text", "middle"));
        [[a, 8, "complete"], [b, 6, "single"]].forEach(([start, distance, uses], i) => {
          const active = rule === uses || rule === "average";
          const y = 225 + i * 61;
          root.append(line(start, y, c, y, active ? colors[0] : "var(--muted)", active ? 6 : 3),
            text((start + c) / 2, y - 9, String(distance), active ? "result-text" : "muted-text", "middle"));
        });
      }
      const pair = definitions[rule];
      band(ctx, pair ? [rule[0].toUpperCase() + rule.slice(1), "→ next height = " + pair[1] + " = " + pair[0]] :
        merged ? ["A/B join at height 2", "·", "cross-pair distances: 8 and 6"] : ["A, B, C", "→ start with three singletons"],
        pair ? "The " + rule + " rule joins the last site at height " + pair[0] + "." :
          merged ? "A and B joined at 2. The gaps from C to A and B are 8 and 6." : "A and B have the smallest separation.");
      first.disabled = merged;
      names.forEach(([, role]) => { ctx.controls.querySelector('[data-role="' + role + '"]').disabled = !merged; });
    }
    render();
  });


  mount("c07", (ctx) => {
    let cut = 4;
    let flipped = false;
    let phase = 3;
    options(ctx, "Cut height", [["1", "cut-1", 1], ["4", "cut-4", 4], ["7", "cut-7", 7]], cut, (value) => {
      cut = value;
      phase = 3;
      render();
    });
    ctx.button("Flip branch", (button) => {
      flipped = !flipped;
      button.setAttribute("aria-pressed", String(flipped));
      render();
    }, { role: "flip", pressed: false });
    const replay = ctx.button("Replay merges", () => {
      phase = phase % 3 + 1;
      render();
    }, { role: "replay" });
    function render() {
      const leafOrder = flipped ? ["B", "A", "C", "D"] : ["A", "B", "C", "D"];
      const xs = [184, 338, 512, 666];
      const mids = [(xs[0] + xs[1]) / 2, (xs[2] + xs[3]) / 2];
      const y = (height) => 253 - 30 * height;
      const groups = cut === 1 ? 4 : cut === 4 ? 2 : 1;
      const color = (i) => phase !== 3 ? colors[0] :
        groups === 1 ? colors[0] : groups === 2 ? colors[i < 2 ? 0 : 1] : colors["ABCD".indexOf(leafOrder[i])];
      const root = plot(ctx, phase === 3 ?
        "Single-linkage tree at cut " + cut + " gives " + groups + " groups. Leaf order " + leafOrder.join(", ") + "." :
        "Merge replay: " + (phase === 1 ? "A and B have merged." : "A/B and C/D have merged."));
      root.append(line(108, 32, 108, y(0)), text(8, 46, "Height", "muted-text"));
      [0, 2, 6].forEach((h) => {
        root.append(line(97, y(h), 108, y(h)), text(88, y(h) + 10, String(h), "muted-text", "end"));
      });
      xs.forEach((x, i) => {
        const active = phase >= (i < 2 ? 1 : 2);
        if (active) root.append(line(x, y(0), x, y(2),
          phase === 3 && cut === 1 ? "var(--muted)" : color(i), 4));
        root.append(point(x, y(0), color(i)), text(x, 294, leafOrder[i], "bold", "middle"));
      });
      mids.forEach((mid, i) => {
        if (phase < i + 1) return;
        const joined = phase === 3 && cut >= 4;
        root.append(line(xs[i * 2], y(2), xs[i * 2 + 1], y(2), joined ? color(i * 2) : "var(--muted)", 4));
        if (phase === 3) root.append(line(mid, y(2), mid, y(6), cut === 7 ? colors[0] : "var(--muted)", 4));
      });
      if (phase === 3) {
        root.append(line(mids[0], y(6), mids[1], y(6), cut === 7 ? colors[0] : "var(--muted)", 4),
          line(120, y(cut), 699, y(cut), "var(--rust)", 3, "10 7"),
          text(714, y(cut) + 9, "Cut " + cut, "bad-text"));
      }
      replay.textContent = phase < 3 ? "Next merge" : "Replay merges";
      const grouping = cut === 1 ? "A · B · C · D" : cut === 4 ? "A/B · C/D" : "A/B/C/D";
      band(ctx, phase === 3 ? ["Cut at " + cut, "→ " + (groups === 1 ? "1 group" : groups + " groups"), "·", grouping] :
        [phase === 1 ? "A/B merge first at height 2" : "C/D also merge at height 2"],
        phase === 3 ? "Cut at " + cut + " for " + groups + (groups === 1 ? " group. " : " groups. ") +
          "Leaf order: " + leafOrder.join(", ") + "." :
          phase === 1 ? "A/B merge first at height 2." : "C/D merge next at the same height.");
    }
    render();
  });

  // The three centered PCA sites all lie at (t,t), t = -1, 0, 1.
  function pcaPlot(root, angle, selected, reversed = false, showComponents = false) {
    const origin = { x: 438, y: 157 };
    const rad = angle * Math.PI / 180;
    const dx = Math.cos(rad), dy = Math.sin(rad);
    const at = (x, y) => [origin.x + x, origin.y - y];
    const axis = (a, b, length, color, width, dash) =>
      line(...at(-a * length, -b * length), ...at(a * length, b * length), color, width, dash);
    root.append(axis(1, 0, 245, "var(--rule)", 3), axis(0, 1, 129, "var(--rule)", 3),
      text(13, 40, "Dissolved solids", "muted-text"), text(603, 299, "Conductivity", "muted-text"));
    if (showComponents) {
      const [px, py] = at(-dy * 152, dx * 152);
      root.append(axis(-dy, dx, 145, "var(--muted)", 3, "7 6"), text(px - 65, py + 5, "PC2", "muted-text"));
    }
    root.append(axis(dx, dy, 156, colors[0], 5));
    if (showComponents) {
      const direction = reversed ? -1 : 1;
      const [tipX, tipY] = at(dx * 156 * direction, dy * 156 * direction);
      const tangentX = dx * direction, tangentY = -dy * direction;
      root.append(line(tipX, tipY, tipX - 20 * tangentX - 9 * tangentY, tipY - 20 * tangentY + 9 * tangentX, colors[0], 4),
        line(tipX, tipY, tipX - 20 * tangentX + 9 * tangentY, tipY - 20 * tangentY - 9 * tangentX, colors[0], 4),
        text(tipX + (reversed ? -55 : 24), tipY + (reversed ? 24 : 2), "PC1", "accent-text"));
    }
    [-1, 0, 1].forEach((t, i) => {
      const [x, y] = at(t * 83, t * 83);
      const score = t * 83 * (dx + dy);
      const [sx, sy] = at(dx * score, dy * score);
      if (Math.hypot(x - sx, y - sy) > 2) {
        root.append(line(x, y, sx, sy, "var(--teal)", 3, "7 5"), point(sx, sy, "var(--teal)", 5));
      }
      root.append(point(x, y, selected && i === 2 ? "var(--rust)" : "var(--ink)", selected && i === 2 ? 12 : 8),
        text(x + 15, y + 6, "ABC"[i], selected && i === 2 ? "bad-text" : "bold"));
    });
  }

  mount("c08", (ctx) => {
    let angle = 0;
    const variances = { 0: [1, "−1, 0, 1"], 45: [2, "−√2, 0, √2"], 135: [0, "0, 0, 0"] };
    options(ctx, "Projection axis", [0, 45, 135].map((value) => [value + "°", "rotate-" + value, value]), angle, (value) => {
      angle = value;
      render();
    });
    function render() {
      const [variance, scores] = variances[angle];
      const root = plot(ctx, "Projection at " + angle + " degrees. Scores " + scores + ". Sample variance " + variance + ".");
      pcaPlot(root, angle, false, false, angle === 45);
      band(ctx, [angle + "°", "·", "Scores: " + scores, "→ sample variance = " + variance],
        angle === 45 ? "PC1 captures the most variance (2). PC2 is perpendicular." :
          angle === 135 ? "All three sites project to the origin, giving variance 0." :
            "On the horizontal axis the projected scores have variance 1.");
    }
    render();
  });

  mount("c09", (ctx) => {
    let selected = false;
    let reversed = false;
    const select = ctx.button("Select site C", () => {
      selected = true;
      render();
    }, { role: "select-site", primary: true });
    ctx.button("Reverse axis", (button) => {
      reversed = !reversed;
      button.setAttribute("aria-pressed", String(reversed));
      render();
    }, { role: "reverse", pressed: false });
    function render() {
      const sign = reversed ? "−" : "";
      const direction = "(" + sign + "1/√2, " + sign + "1/√2)";
      ctx.input.querySelector("[data-pca-direction]").textContent = "PC1 direction: " + direction;
      const root = plot(ctx, "PC1 with " + (reversed ? "reversed" : "positive") + " direction. The projected site positions stay fixed.", 820, 355);
      pcaPlot(root, 45, selected, reversed, true);
      root.append(line(211, 304, 608, 304, "var(--muted)"),
        text(16, 313, "PC1 scores", "muted-text"));
      [250, 409, 568].forEach((x, i) => {
        root.append(line(x, 296, x, 312), text(x, 345,
          i === 1 ? "0" : selected ? (i === (reversed ? 2 : 0) ? "−√2" : "√2") : "—",
          selected && i === 2 ? "bad-text" : "muted-text", "middle"));
      });
      band(ctx, selected ? ["C · PC1 = (1 × " + sign + "1/√2) + (1 × " + sign + "1/√2)", "= " + sign + "√2"] :
        ["PC1 direction", "= " + direction],
        reversed ? (selected ? "C’s score is now −√2. " : "") + "Reversing the direction keeps the projected sites in place." :
          selected ? "C scores √2 along the component’s current direction." : "Select a site to read its signed coordinate.");
      select.disabled = selected;
    }
    render();
  });

  mount("c10", (ctx) => {
    let study = false;
    let selected = false;
    const select = ctx.button("Select PC1", () => {
      selected = !selected;
      select.setAttribute("aria-pressed", String(selected));
      render();
    }, { primary: true, role: "select-variance", pressed: false });
    const next = ctx.button("Study example", () => {
      study = !study;
      selected = false;
      select.setAttribute("aria-pressed", "false");
      render();
    }, { role: "switch-example" });
    function render() {
      const values = study ? [72, 18, 10] : [15, 3];
      const total = values.reduce((sum, v) => sum + v, 0);
      const count = study ? 2 : 1;
      const root = plot(ctx, "Component variances " + values.join(", ") + ". " + (selected ? "Selection applied." : "All components shown."), 820, 320);
      root.append(line(133, 35, 133, 187), line(133, 187, 717, 187), text(9, 43, study ? "Share" : "Variance", "muted-text"));
      values.forEach((v, i) => {
        const x = 237 + 182 * i;
        const height = v * 128 / values[0];
        root.append(svg("rect", {
          x: x - 42, y: 187 - height, width: 84, height, rx: 4,
          fill: selected && i < count ? colors[0] : "var(--tint)", stroke: colors[0], "stroke-width": 2,
        }), text(x, 177 - height, v + (study ? "%" : ""), "result-text", "middle"),
        text(x, 226, "PC" + (i + 1), "muted-text", "middle"));
      });
      let x = 134;
      values.forEach((value, i) => {
        const width = value * 580 / total;
        root.append(svg("rect", {
          x, y: 260, width, height: 35, fill: selected && i < count ? colors[0] : "var(--tint)",
          stroke: "var(--accent)", "stroke-width": 2,
        }));
        x += width;
      });
      root.append(text(47, 286, "Total", "muted-text"), text(729, 286, total + (study ? "%" : ""), "bold"));
      select.textContent = study ? "Select PC1 and PC2" : "Select PC1";
      next.textContent = study ? "Lecture example" : "Study example";
      const parts = study ? selected ? ["72% + 18% = 90%", "·", "10% omitted"] : ["72% + 18% + 10% = 100%"] :
        selected ? ["PC1:", "15/18 ≈ 83%"] : ["Total variance:", "15 + 3 = 18"];
      const takeaway = selected ? study ? "Two axes retain 90%. The omitted axis accounts for the remaining 10%." :
        "The first axis retains about 83% of the total." : study ? "Choose components from shares of 72%, 18%, and 10%." :
          "Choose from two components with total variance 18.";
      band(ctx, parts, takeaway);
    }
    render();
  });


  // Four fixed schematic maps. A/C/D stay near B in both starts at 5.
  const maps = {
    5: [
      ["AB.EFG.", "CD.HIJ.", "...MNO.", "KL.RST.", "PQUV.WX"],
      ["EFG.HIJ", "KLM.NOP", "QRS....", "TU...AB", "VWX..CD"],
    ],
    12: [
      ["AE.BFG.", "KC.DIJ.", "...MNO.", "HL.RST.", "PQUV.WX"],
      ["EFA.DIJ", "KBM.NOP", "QRS....", "TU...GH", "VWX..CL"],
    ],
  };

  mount("c11", (ctx) => {
    let start = 1;
    let perplexity = 5;
    let focused = false;
    ctx.button("Focus B", (button) => {
      focused = !focused;
      button.setAttribute("aria-pressed", String(focused));
      render();
    }, { primary: true, role: "focus-b", pressed: false });
    options(ctx, "Initialization", [["Start 1", "start-1", 1], ["Start 2", "start-2", 2]], start, (value) => {
      start = value;
      render();
    });
    options(ctx, "Perplexity", [["5", "perplexity-5", 5], ["12", "perplexity-12", 12]], perplexity, (value) => {
      perplexity = value;
      render();
    });

    function drawMap(root, rows, x, index) {
      const active = start === index + 1;
      root.append(text(x + 24, 40, "Start " + (index + 1) + (active ? " · selected" : ""), active ? "accent-text" : "muted-text"));
      root.append(line(x + 22, 64, x + 22, 292, "var(--muted)", active ? 4 : 2),
        line(x + 22, 292, x + 400, 292, "var(--muted)", active ? 4 : 2));
      rows.forEach((row, y) => [...row].forEach((letter, i) => {
        if (letter === ".") return;
        // Offset within each cell while preserving the fixed neighborhood.
        const code = letter.charCodeAt(0) - 65;
        const px = x + 48 + i * 51 + (code * 3 % 11) - 5;
        const py = 84 + y * 47 + (code * 7 % 5) - 2;
        const selected = letter === "B";
        const neighbour = focused && perplexity === 5 && "ACD".includes(letter);
        if (focused && selected) {
          root.append(svg("circle", { cx: px, cy: py - 7, r: 13, fill: "none", stroke: "var(--rust)", "stroke-width": 2 }));
        }
        root.append(point(px, py - 7, selected ? "var(--rust)" : neighbour ? colors[0] : "var(--muted)", selected ? 8 : 4),
          text(px + 9, py + 1, letter, selected ? "bad-text" : neighbour ? "accent-text" : "muted-text"));
      }));
    }

    function render() {
      const weights = perplexity === 5 ? [31, 25, 19, 4, 3, 2] : [17, 15, 13, 10, 9, 8];
      ctx.input.replaceChildren(el("h3", { text: "Original features near B" }),
        el("p", { text: "Closest sites: A, C, D" }),
        table("Illustrative input neighbor weights for B, six sites shown", ["Sites", "Weight (%)"], [
          ["A/C/D", weights.slice(0, 3).join(" · ")],
          ["E/F/G", weights.slice(3).join(" · ")],
        ]), el("p", { text: "Perplexity sets the effective neighborhood size." }));
      const root = plot(ctx,
        "Two unitless schematic t-SNE views at perplexity " + perplexity + ". Start " + start + " is selected." +
          (focused ? " Site B is focused." : ""),
        880, 337);
      maps[perplexity].forEach((map, i) => drawMap(root, map, i * 441, i));
      root.append(text(448, 329, "Both maps have unitless axes", "muted-text", "middle"));
      band(ctx, perplexity === 12 ? ["Perplexity 12", "→ input weights spread over more neighbors"] : focused ?
        ["Focus B", "→ A, C, D recur as neighbors", "·", "Start " + start] :
        ["Perplexity 5", "·", "Compare B across both starts"],
        perplexity === 12 ? (focused ? "B is focused. " : "") + "At perplexity 12, E, F, and G receive higher input weights." :
          focused ? "In start " + start + ", A, C, and D remain near B. Check their original readings." :
            "Compare recurring neighbors, then verify them in the original readings.");
    }
    render();
  });

  const jobs = [
    { button: "Sampling groups", role: "job-k", method: "K-Means", output: "A/B · C/D" },
    { button: "Nested groups", role: "job-tree", method: "Hierarchical clustering", output: "A/B and C/D merge at height 2" },
    { button: "Compact summary", role: "job-pca", method: "PCA", output: "Two axes retain 90% in the study example" },
    { button: "Similar readings", role: "job-tsne", method: "t-SNE", output: "B’s recurring neighbors: A, C, D" },
  ];

  function thumbnail(root, i, x, y, active) {
    const color = active ? colors[0] : "var(--muted)";
    const segment = (x1, y1, x2, y2) => line(x + x1, y + y1, x + x2, y + y2, color);
    const dot = (u, v) => point(x + u, y + v, color, 5);
    if (i === 0) {
      root.append(segment(0, 35, 118, 35), dot(7, 35), dot(31, 35), dot(83, 35), dot(108, 35),
        center(x + 18, y + 10, color), center(x + 96, y + 10, color));
    } else if (i === 1) {
      root.append(segment(8, 52, 8, 34), segment(36, 52, 36, 34), segment(8, 34, 36, 34), segment(22, 34, 22, 9),
        segment(80, 52, 80, 34), segment(108, 52, 108, 34), segment(80, 34, 108, 34),
        segment(94, 34, 94, 9), segment(22, 9, 94, 9));
    } else if (i === 2) {
      root.append(segment(2, 50, 118, 50), segment(2, 50, 2, 5), segment(5, 45, 108, 5), dot(22, 39), dot(56, 26), dot(88, 13));
    } else {
      [[8, 19], [24, 9], [29, 34], [40, 20], [80, 35], [92, 25], [109, 47], [110, 30]].forEach(([u, v]) => root.append(dot(u, v)));
    }
  }

  mount("c12", (ctx) => {
    let selected = 0;
    options(ctx, "Field job", jobs.map(({ button, role }, i) => [button, role, i]), selected, (value) => {
      selected = value;
      render();
    });
    function render() {
      const job = jobs[selected];
      const root = plot(ctx, "Selected job: " + job.button + ". " + job.method + ". " + job.output + ".", 820, 306);
      jobs.forEach(({ method }, i) => {
        const x = 12 + i % 2 * 411;
        const y = 8 + Math.floor(i / 2) * 148;
        const active = selected === i;
        root.append(svg("rect", {
          x, y, width: 380, height: 124, rx: 10,
          fill: active ? "var(--tint)" : "var(--canvas)",
          stroke: active ? colors[0] : "var(--rule)", "stroke-width": active ? 4 : 2,
        }), text(x + 190, y + 41, method, active ? "accent-text" : "muted-text", "middle"));
        thumbnail(root, i, x + 131, y + 57, active);
      });
      const site = sites[1];
      band(ctx, [job.method, "→", job.output],
        selected === 3 ? "B’s original readings are " + site.conductivity + " µS/cm and " + site.oxygen.toFixed(1) + " mg/L dissolved oxygen." :
          ["K-Means gives shared groups for routine sampling.", "A tree cut exposes how nested groups merge.",
            "PCA uses linear axes to summarize the measurements."][selected]);
    }
    render();
  });

  mount("summary", (ctx) => {
    const root = plot(ctx, "Original readings branch into Group (K-Means and dendrogram) and Represent (PCA and t-SNE), then the comparison returns to the readings.", 1410, 352);
    root.append(text(33, 51, "Four original site readings", "accent-text"), text(33, 98, "Site", "muted-text"),
      text(159, 98, "µS/cm", "muted-text"), text(293, 98, "O₂ mg/L", "muted-text"));
    sites.forEach(({ id, conductivity, oxygen }, i) => {
      const y = 143 + i * 48;
      if (id === "B") root.append(svg("rect", { x: 17, y: y - 29, width: 390, height: 38, rx: 4, fill: "var(--tint)" }));
      root.append(text(33, y, id, id === "B" ? "accent-text" : "bold"),
        text(159, y, String(conductivity)), text(293, y, oxygen.toFixed(1)), line(17, y + 10, 408, y + 10, "var(--rule)", 2));
    });
    root.append(line(428, 164, 492, 164, colors[0], 4),
      line(492, 85, 492, 238, colors[0], 4), line(492, 85, 546, 85, colors[0], 4),
      line(492, 238, 546, 238, colors[0], 4),
      text(561, 92, "Group", "accent-text"), text(561, 245, "Represent", "accent-text"));
    jobs.forEach(({ method }, i) => {
      const x = i % 2 === 0 ? 770 : 1055;
      const y = i < 2 ? 28 : 184;
      root.append(text(x, y + 38, i === 1 ? "Dendrogram" : method, "bold"));
      if (i === 2) {
        root.append(svg("rect", { x: x + 8, y: y + 80, width: 108, height: 27, fill: colors[0] }),
          svg("rect", { x: x + 116, y: y + 80, width: 12, height: 27, fill: "var(--tint)", stroke: colors[0] }));
      } else {
        thumbnail(root, i, x + 8, y + 60, true);
      }
      root.append(text(x + 145, y + 102, ["A/B · C/D", "Cut at 4", "90% retained", "B near A/C/D"][i], "muted-text"));
    });
    root.append(line(1357, 324, 99, 324, "var(--muted)", 2), line(99, 324, 99, 301, "var(--muted)", 2),
      line(99, 301, 91, 312, "var(--muted)", 2), line(99, 301, 107, 312, "var(--muted)", 2));
  });
})();
