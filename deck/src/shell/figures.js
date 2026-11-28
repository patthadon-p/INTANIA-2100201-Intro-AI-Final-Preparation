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

  window.DeckFig = { el: el, svg: svg, entropy: entropy, gini: gini, fmt: fmt };
})();
