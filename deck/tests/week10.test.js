const assert = require("node:assert/strict");
const test = require("node:test");
const model = require("../src/weeks/week-10/widgets.js");

test("nearest-center ties choose the first center and reassign across boundaries", () => {
  assert.deepEqual(model.assign([[1, 1], [3, 0]], [[0, 0], [2, 2]]), [0, 1]);
  assert.deepEqual(model.assign([[1, 1], [3, 0]], [[0, 0], [10, 10]]), [0, 0]);
});

test("means preserve an empty center and inertia adds per-cluster subtotals", () => {
  const points = [[0, 0], [2, 2]];
  const centers = [[0, 0], [20, 20]];
  const labels = model.assign(points, centers);
  const updated = model.means(points, labels, centers);
  assert.deepEqual(updated, [[1, 1], [20, 20]]);
  assert.deepEqual(model.inertia(points, labels, centers), [8, 0]);
  assert.deepEqual(model.inertia(points, labels, updated), [4, 0]);
  assert.deepEqual([model.squared([1, 1], [0, 0]), model.squared([1, 1], [4, 2])], [2, 10]);
});

test("linkage includes a merge at the cut and higher cuts cannot add groups", () => {
  const tree = [[0, 1, 2, 2], [2, 3, 6, 3]];
  assert.deepEqual(model.cut(tree, 3, 1).labels, [0, 1, 2]);
  assert.deepEqual(model.cut(tree, 3, 2).labels, [0, 0, 1]);
  assert.deepEqual(model.cut(tree, 3, 6).labels, [0, 0, 0]);
});

test("nearest neighbors exclude the query, use stable ties and check membership overlap", () => {
  const points = [[0, 0], [1, 0], [-1, 0], [3, 0]];
  assert.deepEqual(model.neighbors(points, 0, 2), [1, 2]);
  assert.equal(model.overlap([1, 2], [2, 3]), 1);
});

const fixture = require("../src/weeks/week-10/data.json");

test("large teaching fixtures contain every observation, fit and computed embedding", () => {
  assert.equal(fixture.sites.length, 720);
  assert.equal(fixture.stress.length, 480);
  assert.equal(new Set(fixture.sites.map(({ id }) => id)).size, 720);
  assert.ok(fixture.sites.every(({ raw }) => raw.length === 6 && raw.every(Number.isFinite)));
  assert.equal(fixture.siteCutLabels.length, 720);
  assert.equal(new Set(fixture.siteCutLabels).size, 4);
  assert.equal(Object.keys(fixture.tsne).length, 6);
  assert.ok(Object.values(fixture.tsne).every((points) =>
    points.length === 720 && points.every((point) => point.length === 2 && point.every(Number.isFinite))));
  for (const tree of Object.values(fixture.trees)) assert.equal(tree.length, 479);
});

const scaled = fixture.sites.map(({ raw }) => raw.map((value, i) => (value - fixture.mean[i]) / fixture.sd[i]));

test("elbow fits use the shown coordinates and retain the minimum from the search", () => {
  for (const [key, points] of [["sites", scaled.map((p) => p.slice(0, 2))], ["stress", fixture.stress]]) {
    const fits = fixture.elbow[key];
    assert.equal(fits.length, 10);
    for (const [index, fit] of fits.entries()) {
      assert.equal(fit.centers.length, index + 1);
      assert.deepEqual(model.assign(points, fit.centers), fit.labels);
      const total = model.inertia(points, fit.labels, fit.centers).reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(total - fit.inertia) < 1e-8);
      if (index) assert.ok(fit.inertia < fits[index - 1].inertia);
    }
    const grandMean = model.means(points, points.map(() => 0), [[0, 0]]);
    assert.ok(Math.abs(model.inertia(points, points.map(() => 0), grandMean)[0] - fits[0].inertia) < 1e-8);
  }
});

test("the PCA directions reconstruct the input and stay consistent under sign reversal", () => {
  const { components, scores, ratios } = fixture.pca;
  assert.ok(Math.abs(ratios.reduce((a, b) => a + b, 0) - 1) < 1e-8);
  const index = fixture.examples.stable;
  const query = scaled[index];
  const projected = components.map((weights) => weights.reduce((total, value, i) => total + value * query[i], 0));
  assert.ok(model.squared(projected, scores[index]) < 1e-12);
  components.forEach((left, n) => components.forEach((right, m) => {
    const product = left.reduce((total, value, i) => total + value * right[i], 0);
    assert.ok(Math.abs(product - (n === m ? 1 : 0)) < 1e-8);
  }));
  const flipped = components.map((row, i) => i === 0 ? row.map((coef) => -coef) : row);
  projected[0] *= -1;
  const restored = query.map((_, i) => flipped.reduce((total, row, j) => total + row[i] * projected[j], 0));
  assert.ok(model.squared(query, restored) < 1e-12);
});

test("the t-SNE examples retain different neighbor overlaps in actual maps", () => {
  const [a, b] = [fixture.tsne["30-11"], fixture.tsne["30-29"]];
  const stable = fixture.examples.stable;
  const fragile = fixture.examples.fragile;
  assert.equal(model.overlap(model.neighbors(a, stable), model.neighbors(b, stable)), 10);
  assert.equal(model.overlap(model.neighbors(a, fragile), model.neighbors(b, fragile)), 1);
});
