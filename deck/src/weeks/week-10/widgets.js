/* Week 10 visual walkthroughs. The release bundle contains the fitted data. */
(function () {
  "use strict";

  const squared = (a, b) => a.reduce((sum, value, i) => sum + (value - b[i]) ** 2, 0);
  const sum = (values) => values.reduce((total, value) => total + value, 0);
  const dot = (a, b) => sum(a.map((value, i) => value * b[i]));
  const copyPoints = (points) => points.map((point) => [...point]);

  function assign(points, centers) {
    return points.map((point) => {
      let label = 0;
      let best = squared(point, centers[0]);
      for (let i = 1; i < centers.length; i++) {
        const distance = squared(point, centers[i]);
        if (distance < best) {
          label = i;
          best = distance;
        }
      }
      return label;
    });
  }

  function counts(labels, k) {
    const result = Array(k).fill(0);
    for (const label of labels) result[label]++;
    return result;
  }

  function means(points, labels, centers) {
    const sizes = counts(labels, centers.length);
    const totals = centers.map((center) => center.map(() => 0));
    points.forEach((point, index) => {
      const subtotal = totals[labels[index]];
      point.forEach((value, d) => { subtotal[d] += value; });
    });
    return totals.map((total, i) => sizes[i] ? total.map((value) => value / sizes[i]) : [...centers[i]]);
  }

  function inertia(points, labels, centers) {
    const subtotals = centers.map(() => 0);
    points.forEach((point, i) => { subtotals[labels[i]] += squared(point, centers[labels[i]]); });
    return subtotals;
  }

  function neighbors(points, index, n = 10) {
    return points.map((point, id) => [squared(point, points[index]), id])
      .filter((entry) => entry[1] !== index)
      .sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, n).map((entry) => entry[1]);
  }

  function overlap(a, b) {
    return a.filter((id) => b.includes(id)).length;
  }

  function cut(tree, n, height) {
    const groups = [];
    function leaves(id, group) {
      if (id < n) group.push(id);
      else {
        leaves(tree[id - n][0], group);
        leaves(tree[id - n][1], group);
      }
    }
    function visit(id) {
      if (id < n || tree[id - n][2] <= height) {
        const members = [];
        leaves(id, members);
        groups.push({ id, members });
      } else {
        visit(tree[id - n][0]);
        visit(tree[id - n][1]);
      }
    }
    visit(2 * n - 2);
    groups.sort((a, b) => Math.min(...a.members) - Math.min(...b.members));
    const labels = Array(n);
    groups.forEach((group, i) => group.members.forEach((id) => { labels[id] = i; }));
    return { labels, groups };
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { squared, assign, means, inertia, neighbors, overlap, cut };
    return;
  }

  const data = Deck.data.weeks["10"]?.dataset;
  if (!data) return;
  const F = DeckFig;
  const { el } = F;
  const raw = data.sites.map((site) => site.raw);
  const scaled = raw.map((row) => row.map((value, i) => (value - data.mean[i]) / data.sd[i]));
  const xy = scaled.map((row) => row.slice(0, 2));
  const rawXY = raw.map((row) => row.slice(0, 2));
  const pcaXY = data.pca.scores.map((row) => row.slice(0, 2));
  const palette = ["#62539d", "#006c66", "#983a21", "#345d9d", "#826314", "#704771", "#3e666a", "#646072", "#845537", "#525c34"];
  const color = (index) => index < 0 ? neutral : palette[index % palette.length];
  const ink = "#292848";
  const muted = "#5a5972";
  const rule = "#dcd8e8";
  const neutral = "#8c899c";
  const zAxes = ["Conductivity (z)", "Turbidity (z)"];
  const stressAxes = ["Feature 1 (z)", "Feature 2 (z)"];
  const pcaAxes = ["PC1 score", "PC2 score"];
  const mapAxes = ["t-SNE 1 (unitless)", "t-SNE 2 (unitless)"];
  const show = (id, mount) => Deck.widget("w10-" + id, mount);
  const number = (value, digits = 2) => Number(value.toFixed(digits)).toString();
  const percent = (value) => number(value * 100, 1) + "%";
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  const siteID = (index) => data.sites[index].id;
  const allSites = new Map(data.sites.map(({ id }, i) => [id.toUpperCase(), i]));
  const defaultSite = data.examples.stable;

  function band(ctx, parts, takeaway) {
    ctx.equation(F.eq(parts));
    ctx.caption(takeaway);
  }

  function choose(ctx, label, items, initial, change) {
    const parent = ctx.group(label);
    const buttons = items.map(([text, role, value]) => ctx.button(text, () => {
      buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(items[i][2] === value)));
      change(value);
    }, { role, parent, pressed: initial === value }));
  }

  function select(parent, label, role, values, initial, change) {
    const input = el("select", { "aria-label": label, "data-role": role }, values.map(([key, name]) =>
      el("option", { value: String(key), text: name })));
    input.value = String(initial);
    input.addEventListener("change", () => change(input.value));
    parent.append(el("label", { class: "w10-field" }, [el("span", { text: label }), input]));
    return input;
  }

  function slider(parent, label, role, min, max, initial, change) {
    const input = el("input", { type: "range", min, max, value: initial, "aria-label": label, "data-role": role });
    const value = el("output", { text: String(initial) });
    input.addEventListener("input", () => {
      value.textContent = input.value;
      change(Number(input.value));
    });
    parent.append(el("label", { class: "w10-field" }, [el("span", { text: label }), input, value]));
    return { input, value };
  }

  function sitePicker(ctx, selected, change) {
    const id = ctx.slide.id + "-site-list";
    const input = el("input", { type: "text", list: id, value: siteID(selected), "data-role": "site", "aria-label": "Site ID" });
    const list = el("datalist", { id }, data.sites.map((site) => el("option", { value: site.id })));
    const status = el("span", { class: "sr-only", "aria-live": "polite" });
    function apply() {
      const index = allSites.get(input.value.trim().toUpperCase());
      if (index !== undefined) {
        status.textContent = "";
        change(index);
      } else {
        status.textContent = "Choose a valid monitoring site ID.";
      }
    }
    input.addEventListener("change", apply);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        apply();
      }
    });
    ctx.input.append(el("label", { class: "w10-field" }, [el("span", { text: "Site ID" }), input]), list, status);
    return input;
  }

  function profile(index, other) {
    const abbreviations = ["Cond.", "Turbidity", "Temp.", "O₂", "pH", "Nitrate"];
    return el("dl", { class: "w10-profile", "data-selected-site": siteID(index) },
      data.features.map(({ name, unit }, i) => {
        const units = unit && unit !== "unitless" ? " " + unit : "";
        const title = other === undefined ? name : abbreviations[i] + (units ? " (" + unit + ")" : "");
        const value = other === undefined ? number(raw[index][i]) + units :
          number(raw[index][i], 1) + " / " + number(raw[other][i], 1);
        return el("div", {}, [el("dt", { text: title }), el("dd", { text: value })]);
      }));
  }

  function bounds(points) {
    const axes = [0, 1].map((axis) => {
      const vals = points.map((point) => point[axis]);
      const lo = Math.min(...vals);
      const hi = Math.max(...vals);
      const pad = (hi - lo) * 0.07 || 0.5;
      return [lo - pad, hi + pad];
    });
    return [axes[0][0], axes[0][1], axes[1][0], axes[1][1]];
  }

  function panel(count, ctx) {
    const root = el("div", { class: "w10-panels" + (count > 1 ? " w10-two" : "") });
    ctx.figure.replaceChildren(root);
    return range(count).map(() => {
      const holder = el("div", { class: "w10-panel" });
      const canvas = el("canvas", { role: "img" });
      holder.append(canvas);
      root.append(holder);
      return { holder, canvas };
    });
  }

  function canvasContext(view, label) {
    const { canvas } = view;
    canvas.setAttribute("aria-label", label);
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!w || !h) return null;
    const scale = window.devicePixelRatio || 1;
    const width = Math.round(w * scale);
    const height = Math.round(h * scale);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const g = canvas.getContext("2d");
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clearRect(0, 0, w, h);
    const style = getComputedStyle(canvas);
    const size = parseFloat(style.fontSize);
    g.font = size + "px " + style.fontFamily;
    g.lineCap = "round";
    return { g, w, h, size };
  }

  function label(g, x, y, text, fill = ink, align = "left") {
    g.fillStyle = fill;
    g.textAlign = align;
    g.textBaseline = "middle";
    g.fillText(text, x, y);
  }

  function segment(g, a, b, stroke = rule, width = 1, dash = []) {
    g.setLineDash(dash);
    g.lineWidth = width;
    g.strokeStyle = stroke;
    g.beginPath();
    g.moveTo(...a);
    g.lineTo(...b);
    g.stroke();
    g.setLineDash([]);
  }

  function mark(g, x, y, radius, fill, stroke) {
    g.beginPath();
    g.arc(x, y, radius, 0, 2 * Math.PI);
    if (fill) {
      g.fillStyle = fill;
      g.fill();
    }
    if (stroke) {
      g.strokeStyle = stroke;
      g.lineWidth = 2;
      g.stroke();
    }
  }

  function diamond(g, [x, y], stroke, fill) {
    g.save();
    g.translate(x, y);
    g.rotate(Math.PI / 4);
    g.fillStyle = fill;
    g.fillRect(-6, -6, 12, 12);
    g.lineWidth = 3;
    g.strokeStyle = stroke;
    g.strokeRect(-6, -6, 12, 12);
    g.restore();
  }

  function arrow(g, a, b, stroke) {
    segment(g, a, b, stroke, 2.5);
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    for (const off of [-0.5, 0.5]) {
      segment(g, b, [b[0] - 10 * Math.cos(ang + off), b[1] - 10 * Math.sin(ang + off)], stroke, 2.5);
    }
  }

  function scatter(view, points, config = {}) {
    const { title = "", axes = zAxes, labels, selected, centers, old, targets, bridge = [], links = [], ring = [], guides = [],
      names = false, limit, equal = true, tick = true, projected = [] } = config;
    view.canvas.setAttribute("data-point-count", String(points.length));
    const v = canvasContext(view, title + ". " + points.length + " points. " + axes.join(" and ") +
      (selected === undefined || !names ? "." : ". Selected site " + siteID(selected) + "."));
    if (!v) return null;
    const { g, w, h, size } = v;
    const box = { left: size * 2.75, top: size * (title ? 1.4 : 0.62), right: w - size * 0.65, bottom: h - size * 1.78 };
    const [x0, x1, y0, y1] = limit || bounds(points);
    const fitX = (box.right - box.left) / (x1 - x0);
    const fitY = (box.bottom - box.top) / (y1 - y0);
    const sx = equal ? Math.min(fitX, fitY) : fitX;
    const sy = equal ? sx : fitY;
    const midX = (box.left + box.right) / 2;
    const midY = (box.top + box.bottom) / 2;
    const xMidData = (x0 + x1) / 2;
    const yMidData = (y0 + y1) / 2;
    const project = ([x, y]) => [midX + (x - xMidData) * sx, midY - (y - yMidData) * sy];
    const unproject = ([x, y]) => [Math.min(x1, Math.max(x0, xMidData + (x - midX) / sx)),
      Math.min(y1, Math.max(y0, yMidData - (y - midY) / sy))];
    const [l, t] = project([x0, y1]);
    const [r, b] = project([x1, y0]);
    if (title) label(g, w / 2, size * 0.56, title, ink, "center");
    for (let i = 0; i <= 4; i++) {
      const fraction = i / 4;
      const x = x0 + fraction * (x1 - x0);
      const y = y0 + fraction * (y1 - y0);
      const [px, py] = project([x, y]);
      segment(g, [px, t], [px, b], rule);
      segment(g, [l, py], [r, py], rule);
      if (tick) {
        label(g, px, b + size * 0.62, number(x, 1), muted, "center");
        label(g, l - size * 0.27, py, number(y, 1), muted, "right");
      }
    }
    segment(g, [l, t], [l, b], muted);
    segment(g, [l, b], [r, b], muted);
    label(g, (l + r) / 2, h - size * 0.46, axes[0], ink, "center");
    g.save();
    g.translate(Math.max(size * 0.45, l - size * 2.35), (t + b) / 2);
    g.rotate(-Math.PI / 2);
    label(g, 0, 0, axes[1], ink, "center");
    g.restore();

    g.save();
    g.beginPath();
    g.rect(l - 2, t - 2, r - l + 4, b - t + 4);
    g.clip();
    guides.forEach(({ a, b: end, stroke, dash }) => segment(g, project(a), project(end), stroke, 1.5, dash));
    g.globalAlpha = 0.68;
    points.forEach((point, i) => {
      const [x, y] = project(point);
      const id = labels?.[i] ?? -1;
      const radius = Math.max(1.8, size * 0.105);
      if (id >= 0 && id % 4 === 1) {
        g.fillStyle = color(id);
        g.fillRect(x - radius, y - radius, radius * 2, radius * 2);
      } else if (id >= 0 && id % 4 === 2) {
        g.fillStyle = color(id);
        g.beginPath();
        g.moveTo(x, y - radius * 1.25);
        g.lineTo(x + radius, y + radius);
        g.lineTo(x - radius, y + radius);
        g.fill();
      } else if (id >= 0 && id % 4 === 3) {
        g.fillStyle = color(id);
        g.beginPath();
        g.moveTo(x, y - radius * 1.25);
        g.lineTo(x + radius, y);
        g.lineTo(x, y + radius * 1.25);
        g.lineTo(x - radius, y);
        g.fill();
      } else {
        mark(g, x, y, radius, id < 0 ? neutral : color(id));
      }
    });
    g.globalAlpha = 1;
    bridge.forEach((i) => mark(g, ...project(points[i]), size * 0.19, null, ink));
    links.forEach(({ a, b: end, stroke }) => segment(g, project(a), project(end), stroke || ink, 2.5, [5, 4]));
    if (old && centers) old.forEach((point, i) => {
      if (squared(point, centers[i]) > 1e-10) {
        diamond(g, project(point), color(i), "#fff");
        arrow(g, project(point), project(centers[i]), color(i));
      }
    });
    if (targets) targets.forEach((point, i) => {
      if (squared(point, centers[i]) > 1e-10) mark(g, ...project(point), size * 0.22, null, color(i));
    });
    if (centers) centers.forEach((point, i) => diamond(g, project(point), color(i), "#fff"));
    ring.forEach((id) => mark(g, ...project(points[id]), size * 0.23, null, palette[1]));
    projected.forEach((point) => mark(g, ...project(point), size * 0.15, "#fff", palette[0]));
    if (selected !== undefined) mark(g, ...project(points[selected]), size * 0.29, "#fff", ink);
    g.restore();
    if (selected !== undefined && names) {
      const [px, py] = project(points[selected]);
      label(g, Math.min(r - size * 1.25, Math.max(l + size * 1.25, px)), Math.max(t + size * 0.5, py - size * 0.65),
        siteID(selected), ink, "center");
    }
    return { project, unproject, w, h };
  }

  let redraw = null;
  window.addEventListener("resize", () => redraw?.());
  document.fonts?.ready.then(() => redraw?.());

  function draws(ctx, render) {
    redraw = () => {
      if (!ctx.slide.hidden) render();
    };
    ctx.onLayout(render);
    render();
  }

  function pickPoint(view, points, chart, selectPoint) {
    view.canvas.addEventListener("click", (event) => {
      const plot = chart();
      if (!plot) return;
      const rect = view.canvas.getBoundingClientRect();
      const pointer = [event.clientX - rect.left, event.clientY - rect.top];
      let best = 81;
      let selected;
      points().forEach((point, i) => {
        const distance = squared(plot.project(point), pointer);
        if (distance < best) {
          best = distance;
          selected = i;
        }
      });
      if (selected !== undefined) selectPoint(selected);
    });
  }

  function simpleChart(view, title, values, options = {}) {
    const v = canvasContext(view, title + ". " + values.map((point) => point.join(", ")).join("; ") +
      (options.second ? ". Cumulative: " + options.second.map((v) => number(v, 1)).join(", ") : ""));
    if (!v) return;
    const { g, w, h, size } = v;
    const l = size * 2.9, t = size * 1.5, r = w - size * 0.7, b = h - size * 1.75;
    const yScale = options.yMax || Math.max(...values.map((p) => p[1]), 1);
    const X = (i) => l + (r - l) * i / Math.max(values.length - 1, (options.second?.length || 0) - 1, 1);
    const Y = (value) => b - (b - t) * value / yScale;
    label(g, w / 2, size * 0.55, title, ink, "center");
    [0, 0.5, 1].forEach((f) => {
      segment(g, [l, Y(yScale * f)], [r, Y(yScale * f)], rule);
      label(g, l - size * 0.21, Y(yScale * f), number(yScale * f, 1) + (options.percent ? "%" : ""), muted, "right");
    });
    segment(g, [l, t], [l, b], muted);
    segment(g, [l, b], [r, b], muted);
    if (options.second) options.second.forEach((value, i) => {
      if (i) segment(g, [X(i - 1), Y(options.second[i - 1])], [X(i), Y(value)], palette[1], 2, [5, 4]);
      mark(g, X(i), Y(value), size * 0.11, palette[1]);
    });
    values.forEach(([text, value], i) => {
      const x = X(i);
      const selected = options.selected === i;
      if (i) segment(g, [X(i - 1), Y(values[i - 1][1])], [x, Y(value)], palette[0], 2.25);
      mark(g, x, Y(value), selected ? size * 0.26 : size * 0.13, selected ? palette[2] : palette[0]);
      if (!options.skipLabels || options.skipLabels(i)) label(g, x, b + size * 0.7, String(text), muted, "center");
    });
  }

  function bars(view, title, rows, options = {}) {
    const v = canvasContext(view, title + ". " + rows.map((row) => row[0] + " " + number(row[1], 3)).join("; "));
    if (!v) return;
    const { g, w, h, size } = v;
    const top = size * 1.5;
    const step = (h - top - size * 0.3) / rows.length;
    const left = w * (options.signed ? 0.61 : 0.34);
    const available = w * (options.signed ? 0.18 : 0.49);
    const max = options.max || Math.max(1e-9, ...rows.map((row) => Math.abs(row[1])));
    label(g, w / 2, size * 0.55, title, ink, "center");
    if (options.signed) segment(g, [left, top], [left, h - 4], rule);
    rows.forEach(([name, value, comparison], i) => {
      const y = top + step * (i + 0.5);
      label(g, size * 0.25, y, name, ink);
      const width = value / max * available;
      g.fillStyle = comparison === undefined ? palette[value < 0 ? 2 : 0] : "#b9b0da";
      g.fillRect(left + Math.min(0, width), y - step * 0.27, Math.abs(width), step * 0.54);
      if (comparison !== undefined) {
        const edge = left + comparison / max * available;
        segment(g, [edge, y - step * 0.32], [edge, y + step * 0.32], palette[1], 3);
      }
      label(g, w - size * 0.2, y, number(value, 2), muted, "right");
    });
  }

  show("title", (ctx) => {
    const [view] = panel(1, ctx);
    draws(ctx, () => scatter(view, xy, { title: "720 synthetic monitoring sites" }));
  });

  show("c01", (ctx) => {
    const [view] = panel(1, ctx);
    let mode = "measure";
    let renamed = false;
    let selected = defaultSite;
    let layout;
    const fit = data.elbow.sites[3];
    const original = el("div");
    const picker = sitePicker(ctx, selected, selectSite);
    ctx.input.append(original);
    choose(ctx, "Output", [["Original scatter", "measure-view", "measure"], ["Group", "group-view", "group"],
      ["Project", "project-view", "project"]], mode, (value) => { mode = value; render(); });
    const rename = ctx.button("Swap cluster IDs", () => { renamed = !renamed; render(); }, { role: "rename-groups", pressed: false });
    function selectSite(index) {
      selected = index;
      picker.value = siteID(index);
      render();
    }
    pickPoint(view, () => mode === "project" ? pcaXY : xy, () => layout, selectSite);

    function render() {
      original.replaceChildren(profile(selected));
      rename.disabled = mode !== "group";
      rename.setAttribute("aria-pressed", String(renamed));
      const groups = renamed ? fit.labels.map((id) => (id + 1) % fit.centers.length) : fit.labels;
      layout = scatter(view, mode === "project" ? pcaXY : xy, {
        axes: mode === "project" ? pcaAxes : zAxes, labels: mode === "group" ? groups : null,
        selected, names: true, title: mode === "project" ? "Six features projected into 2D" : "Two measured features",
      });
      if (mode === "group") {
        band(ctx, [siteID(selected), "→ cluster " + (groups[selected] + 1), "· Membership stays the same when IDs swap"],
          "Membership identifies which sites share a group. The cluster number is a label.");
      } else if (mode === "project") {
        band(ctx, [siteID(selected), "→ coordinates", "(" + pcaXY[selected].map((v) => number(v)).join(", ") + ")"],
          "Each original site gets coordinates in the projection.");
      } else {
        band(ctx, ["720 rows × 6 features", "·", "Select a site or choose an output"],
          "The original scatter shows two of the six measurements.");
      }
    }
    draws(ctx, render);
  });

  function centroidLab(ctx, lesson) {
    const compare = lesson === "c14";
    const panes = panel(compare ? 2 : 1, ctx);
    const limit = bounds(xy);
    let activeStart = 0;
    let activeCenter = 0;
    let selected = defaultSite;
    let layout;
    let liveDrag = null;

    function startingState(index) {
      const centers = data.starts[index].map((id) => [...xy[id]]);
      const labels = lesson === "c02" ? null : assign(xy, centers);
      return { centers, labels, prior: null, history: labels ? [sum(inertia(xy, labels, centers))] : [],
        trail: [copyPoints(centers)], changed: 0, steps: 0, phase: "initial", stable: false };
    }

    const runs = [startingState(0), startingState(1)];
    const state = () => runs[activeStart];
    const picker = sitePicker(ctx, selected, selectSite);
    const centroid = select(ctx.input, "Center", "center", range(4).map((i) => [i, String(i + 1)]), activeCenter,
      (value) => { activeCenter = Number(value); render(); });
    const coordinate = ["x", "y"].map((axis, i) => {
      const field = el("input", { type: "number", step: "0.1", "aria-label": "Center " + axis, "data-role": "center-" + axis });
      field.addEventListener("change", () => {
        if (!Number.isFinite(field.valueAsNumber)) return;
        const next = [...state().centers[activeCenter]];
        next[i] = field.valueAsNumber;
        trial(activeCenter, next);
      });
      field.addEventListener("keydown", (event) => {
        if (event.key === "Enter") field.blur();
      });
      return field;
    });
    ctx.input.append(el("div", { class: "w10-coordinate" }, coordinate.map((input, i) =>
      el("label", { class: "w10-field" }, [el("span", { text: i ? "y" : "x" }), input]))));
    const details = el("p", { class: "w10-readout", "data-inertia": "" });
    const countsView = el("p", { class: "w10-readout" });
    ctx.input.append(details, countsView);
    const previousPosition = el("p", { class: "w10-readout", "data-center-motion": "", hidden: "" });
    if (lesson === "c03") ctx.input.append(previousPosition);

    if (compare) {
      choose(ctx, "Starting layout", [["Start 1", "start-1", 0], ["Start 2", "start-2", 1]],
        0, (value) => { activeStart = value; render(); });
    }
    ctx.button("Assign points", () => { assignStep(state()); render(); }, { role: "assign", primary: lesson === "c02" });
    const move = lesson === "c02" ? null :
      ctx.button("Move to means", () => { moveStep(state()); render(); }, { role: "move-means", primary: !compare });
    if (lesson === "c03" || compare) {
      ctx.button("Next iteration", () => { iterate(state()); render(); }, { role: "next-iteration" });
    }
    if (lesson === "c13") {
      const examples = [["Typical point", "typical", false], ["Distant point", "distant", true]];
      for (const [label, role, distant] of examples) {
        ctx.button(label, () => {
          const run = state();
          const rank = xy.map((point, index) => [squared(point, run.centers[run.labels[index]]), index]);
          rank.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
          selectSite((distant ? rank.at(-1) : rank[Math.floor(rank.length / 2)])[1]);
        }, { role });
      }
    }
    if (compare) {
      ctx.button("Run to stability", () => {
        const run = state();
        for (let i = 0; i < 80 && !run.stable; i++) iterate(run);
        render();
      }, { role: "run", primary: true });
    }

    const handles = range(4).map((i) => {
      const handle = el("button", { type: "button", class: "w10-center", "data-center": i, "aria-label": "Move center " + (i + 1),
        "data-keys": "" });
      handle.style.setProperty("--center-color", color(i));
      handle.addEventListener("focus", () => { activeCenter = i; render(); });
      handle.addEventListener("keydown", (event) => {
        const changes = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] };
        if (!changes[event.key]) return;
        event.preventDefault();
        trial(i, state().centers[i].map((value, axis) => value + changes[event.key][axis]));
      });
      handle.addEventListener("pointerdown", (event) => {
        if (event.button !== 0) return;
        handle.setPointerCapture(event.pointerId);
        liveDrag = event.pointerId;
        activeCenter = i;
        render();
      });
      handle.addEventListener("pointermove", (event) => {
        if (!layout || liveDrag !== event.pointerId) return;
        const rect = panes[0].canvas.getBoundingClientRect();
        trial(i, layout.unproject([event.clientX - rect.left, event.clientY - rect.top]));
      });
      handle.addEventListener("lostpointercapture", () => { liveDrag = null; });
      panes[0].holder.append(handle);
      return handle;
    });

    function selectSite(index) {
      selected = index;
      picker.value = siteID(index);
      render();
    }
    pickPoint(panes[0], () => xy, () => layout, selectSite);

    function assignStep(run) {
      const current = assign(xy, run.centers);
      run.changed = run.labels ? current.filter((label, i) => label !== run.labels[i]).length : xy.length;
      run.labels = current;
      run.history.push(sum(inertia(xy, current, run.centers)));
      run.phase = "assign";
    }

    function moveStep(run) {
      run.prior = run.centers;
      run.centers = means(xy, run.labels, run.centers);
      run.trail.push(copyPoints(run.centers));
      run.history.push(sum(inertia(xy, run.labels, run.centers)));
      run.phase = "mean";
    }

    function iterate(run) {
      assignStep(run);
      moveStep(run);
      run.steps++;
      run.phase = "iterate";
      run.stable = run.changed === 0 && run.centers.every((center, i) => squared(center, run.prior[i]) < 1e-16);
    }

    function trial(i, next) {
      const run = state();
      run.centers[i] = next.map((value, axis) => Math.min(limit[axis * 2 + 1], Math.max(limit[axis * 2], value)));
      run.prior = null;
      run.history = [];
      run.trail = [copyPoints(run.centers)];
      run.steps = 0;
      run.stable = false;
      run.phase = "trial";
      render();
    }

    function render() {
      const run = state();
      const totals = run.labels ? inertia(xy, run.labels, run.centers) : null;
      const value = totals && sum(totals);
      const sizes = run.labels && counts(run.labels, run.centers.length);
      const targets = lesson === "c03" && sizes ? means(xy, run.labels, run.centers) : null;
      const nearest = run.centers.map((center, i) => [squared(xy[selected], center), i])
        .sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const inspect = lesson === "c02" ? nearest.slice(0, 2).map(([, label]) => label) :
        [run.labels ? run.labels[selected] : nearest[0][1]];
      const guides = compare ? run.trail.slice(1).flatMap((centers, step) =>
        centers.map((point, i) => ({ a: run.trail[step][i], b: point, stroke: color(i), dash: [3, 3] }))) : [];
      layout = scatter(panes[0], xy, { selected, names: true, labels: run.labels, centers: run.centers, limit, guides,
        old: run.prior, targets, links: inspect.map((label) => ({ a: xy[selected], b: run.centers[label], stroke: color(label) })),
        title: compare ? "Start " + (activeStart + 1) : lesson === "c13" ? "Trial with fixed memberships" : "" });
      if (layout) handles.forEach((handle, i) => {
        const [x, y] = layout.project(run.centers[i]);
        handle.style.left = x / layout.w * 100 + "%";
        handle.style.top = y / layout.h * 100 + "%";
        handle.classList.toggle("w10-selected-center", i === activeCenter);
        handle.textContent = String(i + 1);
      });

      centroid.value = String(activeCenter);
      coordinate.forEach((input, i) => { input.value = number(run.centers[activeCenter][i], 3); });
      details.setAttribute("data-inertia", totals ? String(value) : "");
      details.textContent = totals ? "Inertia " + number(value) + " · group " + (activeCenter + 1) + " " + number(totals[activeCenter]) :
        "Memberships are hidden.";
      const local = "d² " + inspect.map((label) => "C" + (label + 1) + " " + number(squared(xy[selected], run.centers[label]))).join(" · ");
      const countText = sizes ? sizes.map((size, i) => "C" + (i + 1) + " " + (size || "empty")).join(" · ") : "";
      countsView.textContent = lesson === "c02" ? local : countText;
      if (lesson === "c03") {
        previousPosition.hidden = !run.prior;
        if (run.prior) previousPosition.textContent = "Previous center " + (activeCenter + 1) +
          " (" + run.prior[activeCenter].map((v) => number(v, 3)).join(", ") + ")";
      }
      if (move) move.disabled = !run.labels;
      if (compare) {
        const ceiling = Math.max(1, ...runs.flatMap(({ history }) => history));
        const other = runs[1 - activeStart];
        const last = other.history.at(-1);
        simpleChart(panes[1], "Inertia by step", run.history.map((score, index) => [index, score]), {
          yMax: ceiling, selected: run.history.length - 1, second: other.history,
          skipLabels: (i) => i === 0 || i === run.history.length - 1,
        });
        const otherName = "Start " + (2 - activeStart);
        const reason = run.stable && other.stable ?
          "Both starts stabilized, at different inertia. A restart can find a better fit." :
          run.stable ? "Assignments stabilized. Run " + otherName + " to compare the final inertia." :
            run.phase === "trial" ? "Assign points after moving a center." : "Compare the two starts after they stabilize.";
        band(ctx, ["Start " + (activeStart + 1), value === null ? "· Assign points" : "· Inertia " + number(value) + (run.stable ? " (stable)" : ""),
          last === undefined ? "" : "· " + otherName + " " + number(last) + (other.stable ? " (stable)" : other.history.length > 1 ? "" : " (not run)")], reason);
      } else if (lesson === "c02") {
        band(ctx, [siteID(selected), "·", local, run.labels ? "· 720 sites assigned" : ""],
          run.phase === "trial" ? "The distances preview your move. Press Assign points to refresh the colors." :
            run.labels ? "Each point now belongs to its nearest center." : "Predict which center is nearest, then reveal the assignments.");
      } else if (lesson === "c13") {
        band(ctx, ["Site contribution " + number(squared(xy[selected], run.centers[inspect[0]])),
          "· C" + (inspect[0] + 1) + " subtotal " + number(totals[inspect[0]]), "· trial inertia " + number(value)],
          "A distant point can contribute more because its distance is squared.");
      } else {
        const previous = run.history.length > 1 ? run.history.at(-2) : null;
        const message = run.phase === "assign" ? run.changed + " memberships changed." :
          run.phase === "mean" ? "The centers move while the assigned point colors stay fixed." :
            run.phase === "iterate" ? run.changed + " memberships changed, then each center moved to its new mean." :
              "Move to the mean, then assign again to test which memberships change.";
        band(ctx, [run.phase === "assign" ? run.changed + " changed" : (run.phase === "iterate" ? run.changed + " changed · " : "") + "Groups of " + sizes.join(", "), "· Inertia",
          previous === null ? number(value) : number(previous) + " → " + number(value)], message);
      }
    }
    draws(ctx, render);
  }

  for (const id of ["c02", "c03", "c13", "c14"]) show(id, (ctx) => centroidLab(ctx, id));

  show("c05", (ctx) => {
    const panes = panel(2, ctx);
    let stress = false;
    let k = 3;
    const summary = el("p", { class: "w10-readout" });
    const count = select(ctx.input, "Centers k", "k", range(10).map((i) => [i + 1, String(i + 1)]), k, (value) => {
      k = Number(value);
      render();
    });
    ctx.input.append(summary, el("p", { class: "w10-readout", text: "Best of 12 fixed starts and a warm start when available." }));
    choose(ctx, "Data", [["Monitoring sites", "data-sites", false], ["Curved groups", "data-stress", true]],
      stress, (value) => { stress = value; render(); });

    panes[1].canvas.addEventListener("click", (event) => {
      const rect = panes[1].canvas.getBoundingClientRect();
      const font = parseFloat(getComputedStyle(panes[1].canvas).fontSize);
      const fraction = (event.clientX - rect.left - font * 2.9) / (rect.width - font * 3.6);
      k = Math.max(1, Math.min(10, Math.round(fraction * 9) + 1));
      count.value = String(k);
      render();
    });

    function render() {
      const points = stress ? data.stress : xy;
      const fits = stress ? data.elbow.stress : data.elbow.sites;
      const fit = fits[k - 1];
      scatter(panes[0], points, { labels: fit.labels, centers: fit.centers, axes: stress ? stressAxes : zAxes,
        title: "Fit with k = " + k });
      simpleChart(panes[1], "Inertia for each k", fits.map((entry, i) => [i + 1, entry.inertia]), { selected: k - 1 });
      summary.textContent = "Group sizes " + counts(fit.labels, k).join(" · ");
      const drop = k > 1 ? fits[k - 2].inertia - fit.inertia : null;
      band(ctx, [points.length + " points", "· k = " + k, "· inertia " + number(fit.inertia),
        drop === null ? "" : "· drop " + number(drop)], "Look for diminishing returns, then choose k for the sampling job.");
    }
    draws(ctx, render);
  });

  show("c04", (ctx) => {
    const [view] = panel(1, ctx);
    let standard = false;
    let layout;
    const initial = data.starts[0];
    const rawLabels = assign(rawXY, initial.map((i) => rawXY[i]));
    const scaledLabels = assign(xy, initial.map((i) => xy[i]));
    const changed = rawLabels.findIndex((label, i) => label !== scaledLabels[i]);
    let selected = Math.max(0, changed);
    const picker = sitePicker(ctx, selected, selectSite);
    const measure = el("p", { class: "w10-readout" });
    const scale = el("p", { class: "w10-readout" });
    ctx.input.append(measure, scale);
    const toggle = ctx.button("Standardize", () => { standard = !standard; render(); }, { role: "standardize", pressed: false });
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    pickPoint(view, () => standard ? xy : rawXY, () => layout, selectSite);
    function render() {
      const points = standard ? xy : rawXY;
      const labels = standard ? scaledLabels : rawLabels;
      const centers = initial.map((i) => points[i]);
      const assigned = labels[selected];
      const terms = points[selected].map((value, i) => (value - centers[assigned][i]) ** 2);
      toggle.textContent = standard ? "Use raw readings" : "Standardize";
      toggle.setAttribute("aria-pressed", String(standard));
      layout = scatter(view, points, { axes: standard ? zAxes : ["Conductivity (µS/cm)", "Turbidity (NTU)"],
        labels, centers, selected, names: true, equal: standard,
        links: [{ a: points[selected], b: centers[assigned], stroke: color(assigned) }] });
      measure.textContent = "Squared contributions " + number(terms[0], 3) + " + " + number(terms[1], 3);
      scale.textContent = "Means " + data.mean.slice(0, 2).map((v) => number(v)).join(" / ") +
        " · SDs " + data.sd.slice(0, 2).map((v) => number(v)).join(" / ");
      band(ctx, [standard ? "Standardized" : "Raw numeric scale", "· " + siteID(selected) + " → center " + (assigned + 1)],
        standard ? "The standardized axes share a scale. " + (rawLabels[selected] !== scaledLabels[selected] ?
          "This site changed groups." : "This site kept its group.") : "The raw axes use different units. Compare the squared terms.");
    }
    draws(ctx, render);
  });

  const linkageNames = ["single", "complete", "average"];
  const capital = (s) => s[0].toUpperCase() + s.slice(1);
  const stressCount = data.stress.length;

  function members(tree, id) {
    if (id < stressCount) return [id];
    const [left, right] = tree[id - stressCount];
    return [...members(tree, left), ...members(tree, right)];
  }

  function treeChart(view, tree, height, result, highlight) {
    const v = canvasContext(view, "Condensed dendrogram for 480 observations. Cut " + number(height, 5) +
      " gives " + result.groups.length + " groups, with sizes " + result.groups.map((group) => group.members.length).join(", ") + ".");
    if (!v) return;
    const { g, w, h, size } = v;
    const maxHeight = tree.at(-1)[2];
    const left = size * 2.25;
    const right = w - size * 0.45;
    const top = size * 1.45;
    const bottom = h - size * 1.4;
    const Y = (y) => bottom - y * (bottom - top) / maxHeight;
    const leaves = new Map(result.groups.map((group, i) => [group.id, { ...group, color: color(i) }]));
    let shown = 0;
    label(g, w / 2, size * 0.55, "Dendrogram height", ink, "center");
    segment(g, [left, top], [left, bottom], muted);
    label(g, left - size * 0.15, top, number(maxHeight, 2), muted, "right");
    label(g, left - size * 0.15, bottom, "0", muted, "right");
    function drawNode(id) {
      if (leaves.has(id)) {
        const { members: rows, color: fill } = leaves.get(id);
        const x = left + (right - left) * (shown++ + 0.5) / result.groups.length;
        const y = id < stressCount ? bottom : Y(tree[id - stressCount][2]);
        mark(g, x, y, 4.5, fill);
        label(g, x, h - size * 0.52, String(rows.length), fill, "center");
        if (y < bottom - 4) segment(g, [x, y], [x, bottom], fill, 1, [3, 5]);
        return [x, y];
      }
      const [a, b, distance] = tree[id - stressCount];
      const p = drawNode(a);
      const q = drawNode(b);
      const y = Y(distance);
      const stroke = id === highlight ? palette[2] : muted;
      segment(g, p, [p[0], y], stroke, 2);
      segment(g, q, [q[0], y], stroke, 2);
      segment(g, [p[0], y], [q[0], y], stroke, id === highlight ? 4 : 2);
      return [(p[0] + q[0]) / 2, y];
    }
    drawNode(stressCount * 2 - 2);
    if (height >= 0) segment(g, [left, Y(height)], [right, Y(height)], palette[2], 1.5, [6, 5]);
  }

  function cutAtCount(tree, groups) {
    const upper = tree[stressCount - groups][2];
    const lower = tree[stressCount - groups - 1][2];
    return (upper + lower) / 2;
  }

  show("c06", (ctx) => {
    const panes = panel(2, ctx);
    let ruleName = "single";
    let step = stressCount - 5;
    let history = null;
    const pair = el("p", { class: "w10-readout" });
    ctx.input.append(pair);
    choose(ctx, "Rule", linkageNames.map((name) => [capital(name), "link-" + name, name]), ruleName,
      (value) => { ruleName = value; history = null; render(); });
    ctx.button("Earlier merge", () => { step--; history = null; render(); }, { role: "merge-earlier" });
    ctx.button("Later merge", () => { step++; history = null; render(); }, { role: "merge-later" });
    const earlier = ctx.controls.querySelector('[data-role="merge-earlier"]');
    const later = ctx.controls.querySelector('[data-role="merge-later"]');
    function render() {
      const tree = data.trees[ruleName];
      const [left, right, height] = tree[step];
      const a = members(tree, left);
      const b = members(tree, right);
      if (!history) {
        let min = [Infinity, 0, 0];
        let max = [-1, 0, 0];
        let total = 0;
        for (const i of a) {
          for (const j of b) {
            const d = Math.sqrt(squared(data.stress[i], data.stress[j]));
            if (d < min[0]) min = [d, i, j];
            if (d > max[0]) max = [d, i, j];
            total += d;
          }
        }
        history = { min, max, average: total / (a.length * b.length) };
      }
      const cutHeight = height - Math.max(1e-10, height * 1e-8);
      const result = cut(tree, stressCount, cutHeight);
      const labels = Array(stressCount).fill(-1);
      [...a, ...b].forEach((i) => { labels[i] = result.labels[i]; });
      const witness = ruleName === "single" ? history.min : history.max;
      const links = ruleName === "average" ? [] : [{ a: data.stress[witness[1]], b: data.stress[witness[2]], stroke: palette[2] }];
      scatter(panes[0], data.stress, { labels, bridge: data.bridge, links, axes: stressAxes, title: "Two candidate groups" });
      treeChart(panes[1], tree, cutHeight, result, step + stressCount);
      const detail = ruleName === "single" ? "Closest cross pair" : ruleName === "complete" ? "Farthest cross pair" : "Mean of all cross pairs";
      pair.textContent = detail + " · " + a.length + " × " + b.length + " pairs";
      band(ctx, [capital(ruleName), "· merge " + (step + 1), "· height " + number(height, 4)],
        "The linkage rule decides which distance brings the groups together.");
      earlier.disabled = step <= stressCount - 8;
      later.disabled = step >= stressCount - 2;
    }
    draws(ctx, render);
  });

  show("c07", (ctx) => {
    const panes = panel(2, ctx);
    let ruleName = "single";
    let target = 3;
    let compare = false;
    const status = el("p", { class: "w10-readout" });
    ctx.input.append(status, el("p", { class: "w10-readout", text: "Ringed observations form the bridge." }));
    select(ctx.input, "Linkage", "linkage", linkageNames.map((name) => [name, capital(name)]), ruleName,
      (value) => { ruleName = value; render(); });
    choose(ctx, "Cut", [["6 groups", "cut-six", 6], ["5 groups", "cut-many", 5], ["4 groups", "cut-four", 4],
      ["3 groups", "cut-three", 3], ["2 groups", "cut-few", 2]],
    target, (value) => { target = value; render(); });
    const toggle = ctx.button("Compare K-Means", () => { compare = !compare; render(); },
      { role: "compare-kmeans", pressed: false });
    function render() {
      const tree = data.trees[ruleName];
      const height = cutAtCount(tree, target);
      const result = cut(tree, stressCount, height);
      const count = result.groups.length;
      const fit = data.elbow.stress[count - 1];
      const showFit = compare && !!fit;
      treeChart(panes[0], tree, height, result);
      scatter(panes[1], data.stress, { labels: showFit ? fit.labels : result.labels,
        centers: showFit ? fit.centers : null, axes: stressAxes, bridge: data.bridge,
        title: showFit ? "K-Means, same count" : "Groups at the cut" });
      status.textContent = "Groups from the tree " + result.groups.map((group) => group.members.length).join(" · ");
      toggle.setAttribute("aria-pressed", String(compare));
      toggle.textContent = compare ? "Show tree groups" : "Compare K-Means";
      band(ctx, ["Cut " + number(height, 5), "· " + count + " groups", showFit ? "· K-Means comparison" : ""],
        "Follow the bridge or switch linkage to see which observations join.");
    }
    draws(ctx, render);
  });

  show("c08", (ctx) => {
    const [view] = panel(1, ctx);
    const xx = sum(xy.map((p) => p[0] ** 2));
    const yy = sum(xy.map((p) => p[1] ** 2));
    const cross = sum(xy.map((p) => p[0] * p[1]));
    const best = (Math.atan2(2 * cross, xx - yy) * 90 / Math.PI + 180) % 180;
    const inspected = [0, 93, 190, 285, 385, 490, 595, 700];
    let angle = 0;
    let revealed = false;
    let layout;
    let held = null;
    const axis = slider(ctx.input, "Axis angle", "angle", 0, 179, angle, (value) => {
      angle = value;
      revealed = false;
      render();
    });
    const stats = el("p", { class: "w10-readout" });
    const scoreStrip = el("p", { class: "w10-readout", "data-score-strip": "" });
    ctx.input.append(stats, scoreStrip);
    ctx.button("Reveal PC1 and PC2", () => { angle = best; revealed = true; render(); },
      { role: "reveal-pcs", primary: true });
    view.canvas.style.touchAction = "none";
    view.canvas.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || !layout) return;
      held = event.pointerId;
      view.canvas.setPointerCapture(held);
      rotate(event);
    });
    view.canvas.addEventListener("pointermove", (event) => { if (held === event.pointerId) rotate(event); });
    view.canvas.addEventListener("lostpointercapture", () => { held = null; });
    function rotate(event) {
      const rect = view.canvas.getBoundingClientRect();
      const point = layout.unproject([event.clientX - rect.left, event.clientY - rect.top]);
      angle = (Math.atan2(point[1], point[0]) * 180 / Math.PI + 180) % 180;
      revealed = false;
      render();
    }
    function render() {
      const theta = angle * Math.PI / 180;
      const d = [Math.cos(theta), Math.sin(theta)];
      const ortho = [-d[1], d[0]];
      const scores = xy.map((point) => dot(point, d));
      const scoreMean = sum(scores) / scores.length;
      const variance = sum(scores.map((score) => (score - scoreMean) ** 2)) / (scores.length - 1);
      const vector = (direction, length) => direction.map((value) => value * length);
      const guides = [{ a: vector(d, -20), b: vector(d, 20), stroke: palette[0] }];
      const projected = inspected.map((i) => vector(d, scores[i]));
      guides.push(...inspected.map((i, index) => ({ a: xy[i], b: projected[index], stroke: palette[2], dash: [4, 4] })));
      if (revealed) guides.push({ a: vector(ortho, -20), b: vector(ortho, 20), stroke: palette[1], dash: [9, 6] });
      layout = scatter(view, xy, { guides, ring: inspected, projected, title: revealed ? "PC1 solid · PC2 dashed" : "Drag to rotate the projection axis" });
      axis.input.value = String(Math.round(angle));
      axis.value.textContent = number(angle, 1) + "°";
      stats.textContent = "720 scores; eight shown.";
      scoreStrip.textContent = "Shown scores: " + inspected.map((i) => scores[i]).sort((a, b) => a - b)
        .map((value) => number(value, 1)).join(" · ");
      band(ctx, [revealed ? "PC1 at " + number(angle, 1) + "°" : "Angle " + number(angle, 1) + "°",
        "· sample variance " + number(variance, 3)], "PC1 captures the largest projected sample variance.");
    }
    draws(ctx, render);
  });

  const shortFeatures = ["Conductivity", "Turbidity", "Temperature", "Oxygen", "pH", "Nitrate"];

  show("c09", (ctx) => {
    const panes = panel(2, ctx);
    let reverse = false;
    let selected = defaultSite;
    let layout;
    const picker = sitePicker(ctx, selected, selectSite);
    const terms = el("dl", { class: "w10-profile", "aria-label": "Standardized values and PC1 score contributions" });
    ctx.input.append(el("p", { class: "w10-readout", text: "Standardized value → PC1 term" }), terms);
    const flip = ctx.button("Reverse PC1", () => { reverse = !reverse; render(); }, { role: "reverse-axis", pressed: false });
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    const displayPoints = () => reverse ? pcaXY.map(([x, y]) => [-x, y]) : pcaXY;
    pickPoint(panes[0], displayPoints, () => layout, selectSite);
    function render() {
      const sign = reverse ? -1 : 1;
      const direction = data.pca.components[0].map((v) => v * sign);
      const contribution = direction.map((coef, i) => coef * scaled[selected][i]);
      flip.setAttribute("aria-pressed", String(reverse));
      terms.replaceChildren(...shortFeatures.map((name, i) => el("div", {}, [
        el("dt", { text: name }), el("dd", { text: number(scaled[selected][i]) + " → " + number(contribution[i], 3) }),
      ])));
      layout = scatter(panes[0], displayPoints(), { selected, names: true, axes: pcaAxes, title: "720 PCA positions" });
      bars(panes[1], "PC1 coefficients", shortFeatures.map((name, i) => [name, direction[i]]), { signed: true });
      band(ctx, [reverse ? "Reversed PC1" : "PC1", "· " + siteID(selected) + " score " + number(sum(contribution), 3)],
        "The coefficients define the direction. The score locates this observation along it.");
    }
    draws(ctx, render);
  });

  show("c10", (ctx) => {
    const panes = panel(2, ctx);
    let selected = defaultSite;
    let count = 2;
    let layout;
    const picker = sitePicker(ctx, selected, selectSite);
    const reconstructed = el("div");
    slider(ctx.input, "Keep PCs", "components", 1, 6, count, (value) => { count = value; render(); });
    ctx.input.append(reconstructed);
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    pickPoint(panes[0], () => pcaXY, () => layout, selectSite);
    const shares = data.pca.ratios.map((r) => 100 * r);
    const cumulative = shares.map((_, i) => sum(shares.slice(0, i + 1)));
    function render() {
      const inferred = scaled[selected].map((_, i) =>
        sum(data.pca.components.slice(0, count).map((component, d) => component[i] * data.pca.scores[selected][d])));
      reconstructed.replaceChildren(el("dl", { class: "w10-profile", "aria-label": "Original standardized values and reconstructed values" },
        shortFeatures.map((name, i) => el("div", {}, [el("dt", { text: name }),
          el("dd", { text: number(scaled[selected][i]) + " → " + number(inferred[i]) })]))));
      layout = scatter(panes[0], pcaXY, { axes: pcaAxes, selected, names: true, title: "PC1 + PC2 · " + number(cumulative[1], 1) + "%" });
      simpleChart(panes[1], "Variance · share and cumulative", shares.map((v, i) => [i + 1, v]), {
        yMax: 100, percent: true, selected: count - 1, second: cumulative,
      });
      band(ctx, ["Keep " + count + " PCs", "→ " + number(cumulative[count - 1], 1) + "% retained"],
        "Compare the original standardized values with this site's reconstruction.");
    }
    draws(ctx, render);
  });

  function affinities(index, perplexity) {
    // The fitted Barnes–Hut run uses up to 3 × perplexity + 1 input neighbors.
    const eligible = new Set(neighbors(scaled, index, Math.min(scaled.length - 1, 3 * perplexity + 1)));
    const distances = scaled.map((row, i) => eligible.has(i) ? squared(scaled[index], row) : Infinity);
    const lowest = Math.min(...distances);
    const target = Math.log(perplexity);
    let lower = 0;
    let upper = Infinity;
    let beta = 1;
    let weights = [];
    for (let step = 0; step < 45; step++) {
      weights = distances.map((distance) => Math.exp(-beta * (distance - lowest)));
      const total = sum(weights);
      weights = weights.map((weight) => weight / total);
      const entropy = -sum(weights.map((p) => p > 0 ? p * Math.log(p) : 0));
      if (Math.abs(entropy - target) < 1e-8) break;
      if (entropy > target) {
        lower = beta;
        beta = Number.isFinite(upper) ? (beta + upper) / 2 : beta * 2;
      } else {
        upper = beta;
        beta = (beta + lower) / 2;
      }
    }
    return weights;
  }

  function embedding(view, points, selected, title = "Computed t-SNE") {
    const nearby = neighbors(points, selected);
    return scatter(view, points, { axes: mapAxes, selected, names: true, ring: nearby, tick: false, title });
  }

  show("c11", (ctx) => {
    const panes = panel(2, ctx);
    const map = data.tsne["30-11"];
    let selected = defaultSite;
    let displayWeights = false;
    let layout;
    const picker = sitePicker(ctx, selected, selectSite);
    const readout = el("p", { class: "w10-readout" });
    ctx.input.append(readout, el("p", { class: "w10-readout", text: "Six standardized input features." }));
    const toggle = ctx.button("Show local affinities", () => { displayWeights = !displayWeights; render(); },
      { role: "affinities", pressed: false });
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    pickPoint(panes[1], () => map, () => layout, selectSite);

    function render() {
      const input = neighbors(scaled, selected);
      const mapNeighbors = neighbors(map, selected);
      const agreed = overlap(input, mapNeighbors);
      const weights = displayWeights ? affinities(selected, 30) : null;
      const values = input.slice(0, 8).map((i) =>
        [siteID(i), weights ? 100 * weights[i] : Math.sqrt(squared(scaled[i], scaled[selected]))]);
      bars(panes[0], weights ? "Conditional affinity (%)" : "Input distance", values);
      layout = embedding(panes[1], map, selected);
      readout.textContent = "Original and map share " + agreed + " of 10 nearest neighbors.";
      toggle.setAttribute("aria-pressed", String(displayWeights));
      toggle.textContent = displayWeights ? "Show input distances" : "Show local affinities";
      band(ctx, [siteID(selected), displayWeights ? "· local affinity favors nearby inputs" : "· compare input distances",
        "· overlap " + agreed + "/10"],
        displayWeights ? "These are one site's conditional affinities. Fitting combines them with affinities from other sites." :
          "The rings mark map neighbors. Check their agreement with the original measurements.");
    }
    draws(ctx, render);
  });

  show("c15", (ctx) => {
    const panes = panel(2, ctx);
    let selected = defaultSite;
    let perplexity = 30;
    let seed = 29;
    let compare = "seed";
    let layouts = [];
    let views = [];
    const picker = sitePicker(ctx, selected, selectSite);
    const readout = el("p", { class: "w10-readout" });
    let list = -1;
    const ids = el("p", { class: "w10-readout", "data-neighbor-ids": "" });
    ctx.input.append(readout);
    select(ctx.input, "Perplexity", "perplexity", [5, 30, 60].map((value) => [value, String(value)]), perplexity,
      (value) => { perplexity = Number(value); compare = "perplexity"; render(); });
    select(ctx.input, "List neighbors", "neighbor-ids", [[-1, "Hide"], [0, "Left map"], [1, "Right map"]],
      list, (value) => { list = Number(value); render(); });
    ctx.input.append(ids);
    choose(ctx, "Starting seed", [["11", "seed-11", 11], ["29", "seed-29", 29]], seed,
      (value) => { seed = value; compare = "seed"; render(); });
    ctx.button("Stable example", () => selectSite(data.examples.stable), { role: "stable-site" });
    ctx.button("Fragile example", () => selectSite(data.examples.fragile), { role: "fragile-site" });
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    panes.forEach((pane, i) => pickPoint(pane, () => views[i], () => layouts[i], selectSite));

    function render() {
      const startP = compare === "seed" ? perplexity : perplexity === 30 ? 5 : 30;
      const startSeed = compare === "seed" ? seed === 29 ? 11 : 29 : seed;
      views = [data.tsne[startP + "-" + startSeed], data.tsne[perplexity + "-" + seed]];
      layouts = views.map((points, i) => embedding(panes[i], points, selected,
        i === 0 ? "P " + startP + " · seed " + startSeed : "P " + perplexity + " · seed " + seed));
      const lists = views.map((points) => neighbors(points, selected));
      const original = neighbors(scaled, selected);
      readout.textContent = "Input overlap, left / right: " + lists.map((items) => overlap(original, items) + "/10").join(" · ");
      ids.hidden = list < 0;
      ids.textContent = list < 0 ? "" : lists[list].map(siteID).join(" · ");
      band(ctx, [siteID(selected), compare === "seed" ? "· seeds " + startSeed + " and " + seed :
        "· perplexity " + startP + " and " + perplexity, "· map overlap " + overlap(...lists) + "/10"],
        compare === "seed" ? "Only the starting seed changed. Compare neighbor IDs across the two maps." :
          "Only perplexity changed. It controls the effective scale of the input neighborhood.");
    }
    draws(ctx, render);
  });

  show("c12", (ctx) => {
    const panes = panel(2, ctx);
    const map = data.tsne["30-11"];
    const views = [pcaXY, map];
    let selected = defaultSite;
    let job = "K-Means";
    let layouts = [];
    const picker = sitePicker(ctx, selected, selectSite);
    const readings = el("div");
    const comparison = el("p", { class: "w10-readout" });
    const rowLabels = el("p", { class: "w10-readout" });
    ctx.input.append(rowLabels, readings, comparison);
    choose(ctx, "Field job", [["Sampling groups", "job-kmeans", "K-Means"], ["Nested groups", "job-tree", "Dendrogram"],
      ["Variance retained", "job-pca", "PCA"], ["Explore neighbors", "job-tsne", "t-SNE"]],
      job, (value) => { job = value; render(); });
    const jobs = {
      "K-Means": "Choose a fixed number of sampling groups.",
      Dendrogram: "Inspect nested groups at different cut heights.",
      PCA: "Summarize measurements using linear directions and a variance ratio.",
      "t-SNE": "Explore local neighbors and verify their measured profiles.",
    };
    function selectSite(i) { selected = i; picker.value = siteID(i); render(); }
    panes.forEach((pane, i) => pickPoint(pane, () => views[i], () => layouts[i], selectSite));
    function render() {
      const pcaList = neighbors(pcaXY, selected);
      const mapList = neighbors(map, selected);
      const [pcaNeighbor] = pcaList;
      const [mapNeighbor] = mapList;
      const dist = (i) => number(Math.sqrt(squared(scaled[selected], scaled[i])), 2);
      rowLabels.textContent = siteID(selected) + " / " + siteID(mapNeighbor) + " (t-SNE)";
      readings.replaceChildren(profile(selected, mapNeighbor));
      comparison.textContent = "Original distance to the PCA neighbor " + dist(pcaNeighbor) + " · to the t-SNE neighbor " + dist(mapNeighbor);
      comparison.title = "Distances to each map neighbor in standardized input space";
      layouts = [scatter(panes[0], pcaXY, { axes: pcaAxes, selected, names: true, ring: [pcaNeighbor], title: "PCA nearest " + siteID(pcaNeighbor) }),
        scatter(panes[1], map, { axes: mapAxes, selected, names: true, ring: [mapNeighbor], tick: false, title: "t-SNE nearest " + siteID(mapNeighbor) })];
      band(ctx, [job, "· " + jobs[job]], "The maps share " + overlap(pcaList, mapList) + " of 10 neighbors. Verify both against the readings.");
    }
    draws(ctx, render);
  });

  show("summary", (ctx) => {
    const index = defaultSite;
    const fit = data.elbow.sites[3];
    const map = data.tsne["30-11"];
    const closest = neighbors(map, index, 1)[0];
    const rows = [
      ["K-Means", "Fixed sampling groups", "Group " + (fit.labels[index] + 1) + " at k = 4"],
      ["Dendrogram", "Nested groups", "Group " + (data.siteCutLabels[index] + 1) + " at a four-group cut"],
      ["PCA", "Linear variance summary", "PC1 + PC2 retain " + percent(sum(data.pca.ratios.slice(0, 2)))],
      ["t-SNE", "Local neighbor map", "Nearest map site " + siteID(closest)],
    ];
    ctx.figure.append(el("p", { class: "w10-readout", text: "One site across the views · " + siteID(index) }),
      el("table", { class: "data-table", "aria-label": "Four ways to inspect site " + siteID(index) }, [
        el("tbody", {}, rows.map(([method, task, result]) =>
          el("tr", {}, [el("th", { scope: "row", text: method }), el("td", { text: task }), el("td", { text: result })]))),
      ]));
  });
})();
