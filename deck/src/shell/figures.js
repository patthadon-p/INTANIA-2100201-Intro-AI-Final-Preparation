/* Deck shell: figures. DOM/SVG builders and the impurity arithmetic used by
   the weekly widgets. Exposes window.DeckFig. */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";

  function attrs(node, a) {
    Object.keys(a || {}).forEach(function (k) {
      var v = a[k];
      if (v === null || v === undefined || v === false) return;
      if (k === "text") node.textContent = v;
      else if (k === "html") node.innerHTML = v;
      else if (k === "class") node.setAttribute("class", v);
      else node.setAttribute(k, v);
    });
    return node;
  }

  function append(node, children) {
    (children || []).forEach(function (c) {
      if (c !== null && c !== undefined && c !== false) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }

  function el(tag, a, children) {
    return append(attrs(document.createElement(tag), a), children);
  }

  function svg(tag, a, children) {
    return append(attrs(document.createElementNS(SVG_NS, tag), a), children);
  }

  /* Entropy in bits of a list of counts; empty classes contribute 0. */
  function entropy(counts) {
    var n = counts.reduce(function (s, c) { return s + c; }, 0);
    if (!n) return 0;
    return counts.reduce(function (h, c) {
      if (!c) return h;
      var p = c / n;
      return h - p * Math.log2(p);
    }, 0);
  }

  /* Gini impurity of a list of counts. */
  function gini(counts) {
    var n = counts.reduce(function (s, c) { return s + c; }, 0);
    if (!n) return 0;
    return 1 - counts.reduce(function (s, c) { return s + (c / n) * (c / n); }, 0);
  }

  /* Format to `digits` decimals, trimming trailing zeros: 1 → "1", 0.8113 → "0.811". */
  function fmt(x, digits) {
    var d = digits === undefined ? 3 : digits;
    var s = (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
    s = s.replace(/\.?0+$/, "");
    return s === "-0" ? "0" : s;
  }

  /* Two-class vocabulary: color is always paired with a shape and a word. */
  var CLASSES = {
    R: { name: "Recheck", cls: "c-recheck" },
    U: { name: "Routine", cls: "c-routine" },
  };

  /* A class marker centred on (cx, cy): a triangle for Recheck, a dot for Routine. */
  function marker(k, cx, cy, r) {
    if (k === "R") {
      return svg("path", { class: "mark c-recheck", d: "M" + cx + " " + (cy - r) + " L" + (cx + r * 0.95) + " " + (cy + r * 0.75) + " L" + (cx - r * 0.95) + " " + (cy + r * 0.75) + " Z" });
    }
    if (k === "U") return svg("circle", { class: "mark c-routine", cx: cx, cy: cy, r: r * 0.85 });
    return svg("text", { class: "mark-unknown", x: cx, y: cy + r * 0.45, "text-anchor": "middle", text: "?" });
  }

  /* A labelled class tile (square with marker and word) at (x, y). */
  function tile(k, x, y, size) {
    var s = size || 64;
    return svg("g", { class: "tile " + (CLASSES[k] ? CLASSES[k].cls : "c-unknown"), transform: "translate(" + x + " " + y + ")" }, [
      svg("rect", { x: 0, y: 0, width: s, height: s, rx: 6 }),
      marker(k, s / 2, s * 0.42, s * 0.24),
      svg("text", { x: s / 2, y: s * 0.88, "text-anchor": "middle", class: "tile-word", text: k === "R" ? "R" : k === "U" ? "U" : "?" }),
    ]);
  }

  /* A sample-report tag. r = {id, flagged, morning, outcome:'R'|'U'|null}. */
  function reportTag(r, x, y, opts) {
    var o = opts || {};
    var w = o.w || 160;
    var h = o.h || 250;
    var g = svg("g", { class: "tag", transform: "translate(" + x + " " + y + ")", "data-report": r.id });
    var notch = 22;
    g.appendChild(svg("path", { class: "tag-shape", d: "M" + notch + " 0 H" + w + " V" + h + " H0 V" + notch + " Z" }));
    g.appendChild(svg("circle", { class: "tag-hole", cx: notch + 4, cy: notch + 4, r: 6 }));
    g.appendChild(svg("text", { class: "tag-id", x: w / 2 + 10, y: 50, "text-anchor": "middle", text: r.id }));
    if (!o.compact) {
      var yes = function (v) { return v ? "yes" : "no"; };
      g.appendChild(svg("text", { class: "tag-row", x: 16, y: 104, text: "Flagged: " + yes(r.flagged) }));
      g.appendChild(svg("text", { class: "tag-row", x: 16, y: 148, text: "Morning: " + yes(r.morning) }));
      g.appendChild(svg("line", { class: "tag-rule", x1: 12, x2: w - 12, y1: 176, y2: 176 }));
    }
    var oy = o.compact ? h - 22 : 216;
    var name = r.outcome ? CLASSES[r.outcome].name : "?";
    var mx = o.compact ? 22 : 30;
    g.appendChild(marker(r.outcome, mx, oy - 9, o.compact ? 11 : 14));
    g.appendChild(svg("text", { class: "tag-outcome " + (r.outcome ? CLASSES[r.outcome].cls : "c-unknown") + (o.compact ? " is-compact" : ""), x: mx + 18, y: oy, text: name }));
    return g;
  }

  /* An SVG drawn at its natural size: one user unit = one stage pixel on
     desktop (so a 32 px label really displays at 32 px). Phones override the
     size in CSS and scale the drawing to the column width. */
  function canvas(host, w, h, label) {
    var root = svg("svg", { viewBox: "0 0 " + w + " " + h, role: "img", "aria-label": label, preserveAspectRatio: "xMidYMid meet" });
    root.style.width = "calc(" + w + " * var(--u))";
    root.style.height = "calc(" + h + " * var(--u))";
    host.appendChild(root);
    return root;
  }

  /* Inline HTML class mark: a rust triangle (Recheck), a teal dot (Routine) or a dashed box (unknown). */
  function cm(k) {
    return '<span class="cm cm-' + (k === "R" || k === "U" ? k : "Q") + '" aria-hidden="true"></span>';
  }

  /* A row of class marks with an accessible summary. */
  function markStrip(kinds) {
    var r = kinds.filter(function (k) { return k === "R"; }).length;
    var u = kinds.length - r;
    return el("div", { class: "mark-strip", role: "img", "aria-label": r + " Recheck and " + u + " Routine", html: kinds.map(cm).join("") });
  }

  /* An equation from parts. Line breaks fall only between parts, never
     inside a number or a logarithm. */
  function eq(parts) {
    return parts.map(function (p) { return '<span class="t">' + p + "</span>"; }).join(" ");
  }

  /* SVG text at an explicit size in user units (stage px on desktop). */
  function text(x, y, str, fs, cls, anchor) {
    return svg("text", { x: x, y: y, class: cls || null, "text-anchor": anchor || "start", style: "font-size:" + fs + "px", text: str });
  }

  /* A row of mutually exclusive buttons with aria-pressed (shared by all weeks). */
  function segment(ctx, label, options, initial, onChange) {
    var g = ctx.group(label);
    var buttons = options.map(function (o) {
      return ctx.button(o.text, function () { set(o.value, true); }, { parent: g, pressed: o.value === initial, role: o.role, label: o.label });
    });
    function set(v, fire) {
      buttons.forEach(function (b, i) { b.setAttribute("aria-pressed", String(options[i].value === v)); });
      if (fire) onChange(v);
    }
    return { set: set, buttons: buttons };
  }

  /* A test node (rectangle), a leaf (pill with a class mark) or a plain box. */
  function node(x, y, w, h, label, kind, k, fs) {
    var g = svg("g", { class: "node " + kind + (k ? " c-" + k : "") });
    g.appendChild(svg("rect", { x: x, y: y, width: w, height: h, rx: kind === "leaf" ? h / 2 : 8 }));
    var cy = y + h / 2;
    if (kind === "leaf" && k) {
      var mr = fs * 0.36;
      var tw = label ? label.length * fs * 0.37 : 0;
      var start = x + (w - (mr * 2 + (label ? 10 + tw : 0))) / 2;
      g.appendChild(marker(k, start + mr, cy, mr));
      if (label) g.appendChild(text(start + mr * 2 + 10, cy + fs * 0.34, label, fs, k === "R" ? "c-recheck bold" : "c-routine bold"));
    } else {
      g.appendChild(text(x + w / 2, cy + fs * 0.34, label, fs, kind === "test" ? "bold" : null, "middle"));
    }
    g.box = { x: x, y: y, w: w, h: h, top: [x + w / 2, y], bottom: [x + w / 2, y + h], left: [x, cy], right: [x + w, cy] };
    return g;
  }

  /* A line between two points, with an optional label beside it. */
  function edge(from, to, label, side, fs) {
    var g = svg("g", { class: "edge" });
    g.appendChild(svg("line", { x1: from[0], y1: from[1], x2: to[0], y2: to[1] }));
    if (label) {
      var dx = to[0] - from[0];
      var dy = to[1] - from[1];
      var len = Math.hypot(dx, dy) || 1;
      var n = side === "left" ? [-dy / len, dx / len] : [dy / len, -dx / len];
      var off = fs * 0.55;
      g.appendChild(text((from[0] + to[0]) / 2 + n[0] * off, (from[1] + to[1]) / 2 + n[1] * off + fs * 0.3, label, fs, "edge-label", side === "left" ? "end" : "start"));
    }
    return g;
  }

  /* Band fragments: a prompt that wraps normally, and an emphasised result term. */
  function ask(str) { return '<span class="ask">' + str + "</span>"; }
  function res(str) { return '<span class="t res">' + str + "</span>"; }

  window.DeckFig = { el: el, svg: svg, entropy: entropy, gini: gini, fmt: fmt, CLASSES: CLASSES, marker: marker, tile: tile, reportTag: reportTag, canvas: canvas, cm: cm, markStrip: markStrip, eq: eq, text: text, segment: segment, node: node, edge: edge, ask: ask, res: res };
})();
