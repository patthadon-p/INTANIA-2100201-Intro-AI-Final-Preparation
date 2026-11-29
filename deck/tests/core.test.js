// Tests for the pure deck logic in src/shell/core.js (run with `node --test`).
const test = require("node:test");
const assert = require("node:assert/strict");
const Core = require("../src/shell/core.js");

const known = new Set(Core.weekIds(9));
const week10Content = [
  "w10-c01", "w10-c02", "w10-c03", "w10-c13", "w10-c14", "w10-c05", "w10-c04", "w10-c06",
  "w10-c07", "w10-c08", "w10-c09", "w10-c10", "w10-c11", "w10-c15", "w10-c12",
];

test("weekIds lists title, 12 content slides, conclusion and 7 checks in order", () => {
  const ids = Core.weekIds(9);
  assert.equal(ids.length, 21);
  assert.equal(ids[0], "w09-title");
  assert.equal(ids[1], "w09-c01");
  assert.equal(ids[12], "w09-c12");
  assert.equal(ids[13], "w09-summary");
  assert.equal(ids[14], "w09-q01");
  assert.equal(ids.at(-1), "w09-q07");
  assert.equal(Core.weekIds(12)[0], "w12-title");
});

test("parseHash maps empty and #outline to the outline", () => {
  assert.deepEqual(Core.parseHash("", known), { id: "outline", unknown: false });
  assert.deepEqual(Core.parseHash("#", known), { id: "outline", unknown: false });
  assert.deepEqual(Core.parseHash("#outline", known), { id: "outline", unknown: false });
});

test("parseHash accepts known slide IDs", () => {
  assert.deepEqual(Core.parseHash("#w09-c04", known), { id: "w09-c04", unknown: false });
});

test("ordered lessons preserve deep links and determine sequential navigation", () => {
  const order = Core.weekIds(10, week10Content);
  assert.deepEqual(order.slice(0, 17), ["w10-title", ...week10Content, "w10-summary"]);
  assert.equal(order.length, 24);
  assert.equal(order[17], "w10-q01");
  assert.deepEqual(Core.parseHash("#w10-c05", new Set(order)), { id: "w10-c05", unknown: false });
  assert.deepEqual(Core.neighbors("w10-c05", order), { prev: "w10-c14", next: "w10-c04" });
  assert.deepEqual(Core.neighbors("w10-c12", order), { prev: "w10-c15", next: "w10-summary" });
});

test("parseHash sends unknown or malformed fragments to the outline", () => {
  for (const hash of ["#w09-c13", "#w10-c01", "#foo", "#%E0%A4%A", "#w09-C04"]) {
    assert.deepEqual(Core.parseHash(hash, known), { id: "outline", unknown: true }, hash);
  }
});

test("neighbors returns null at the ends of the order", () => {
  const order = Core.weekIds(9);
  assert.deepEqual(Core.neighbors("w09-title", order), { prev: null, next: "w09-c01" });
  assert.deepEqual(Core.neighbors("w09-q07", order), { prev: "w09-q06", next: null });
  assert.deepEqual(Core.neighbors("w09-summary", order), { prev: "w09-c12", next: "w09-q01" });
  assert.deepEqual(Core.neighbors("nope", order), { prev: null, next: null });
});

test("describe labels each kind of screen", () => {
  assert.equal(Core.describe("w09-c04").label, "Week 9 · Content 4 of 12");
  assert.equal(Core.describe("w09-q02").label, "Week 9 · Check 2 of 7");
  assert.equal(Core.describe("w09-title").label, "Week 9 · Title");
  assert.equal(Core.describe("w09-summary").label, "Week 9 · Conclusion");
  assert.deepEqual(
    { week: Core.describe("w12-c10").week, kind: Core.describe("w12-c10").kind },
    { week: 12, kind: "content" }
  );
  assert.equal(Core.describe("outline").kind, "outline");
});

test("content labels use a lesson's ordinal instead of its route suffix", () => {
  assert.deepEqual(Core.describe("w10-c12", week10Content), {
    week: 10, kind: "content", index: 15, total: 15, label: "Week 10 · Content 15 of 15",
  });
  assert.equal(Core.describe("w10-c05", week10Content).label, "Week 10 · Content 6 of 15");
  assert.equal(Core.describe("w10-q05", week10Content).label, "Week 10 · Check 5 of 7");
});

test("recordAnswer keeps the first answer and does not mutate the old state", () => {
  const s0 = Core.emptyState();
  const s1 = Core.recordAnswer(s0, "w09-q04", "A", false);
  const s2 = Core.recordAnswer(s1, "w09-q04", "D", true);
  assert.deepEqual(s2.checks["w09-q04"], { first: "A", correct: false, latest: "D", marked: false });
  assert.deepEqual(s0.checks, {});
  assert.equal(s1.checks["w09-q04"].latest, "A");
});

test("toggleMark flips the review mark, even before an answer", () => {
  const s1 = Core.toggleMark(Core.emptyState(), "w09-q03");
  assert.equal(s1.checks["w09-q03"].marked, true);
  assert.equal(s1.checks["w09-q03"].first, null);
  assert.equal(Core.toggleMark(s1, "w09-q03").checks["w09-q03"].marked, false);
});

test("setLast records the last visited slide", () => {
  assert.equal(Core.setLast(Core.emptyState(), "w09-c05").last, "w09-c05");
});

test("restore falls back to an empty state for missing, broken or foreign data", () => {
  const empty = Core.emptyState();
  assert.deepEqual(Core.restore(null), empty);
  assert.deepEqual(Core.restore("{bad"), empty);
  assert.deepEqual(Core.restore('{"v":99,"last":"w09-c01","checks":{}}'), empty);
  assert.deepEqual(Core.restore('"text"'), empty);
  const saved = Core.recordAnswer(Core.setLast(empty, "w09-c02"), "w09-q01", "C", true);
  assert.deepEqual(Core.restore(JSON.stringify(saved)), saved);
});

test("weekSummary counts first-try correct, answered, unanswered and marked", () => {
  const qids = Core.weekIds(9).filter((id) => id.includes("-q"));
  let s = Core.emptyState();
  s = Core.recordAnswer(s, "w09-q01", "C", true);
  s = Core.recordAnswer(s, "w09-q04", "A", false);
  s = Core.recordAnswer(s, "w09-q04", "D", true);
  s = Core.toggleMark(s, "w09-q06");
  assert.deepEqual(Core.weekSummary(s, qids), {
    correct: 1,
    answered: 2,
    unanswered: 5,
    marked: 1,
    correctIds: ["w09-q01"],
    incorrectIds: ["w09-q04"],
    unansweredIds: ["w09-q02", "w09-q03", "w09-q05", "w09-q06", "w09-q07"],
    markedIds: ["w09-q06"],
  });
});

const QIDS = Core.weekIds(9).slice(-7);
function practiced() {
  let s = Core.emptyState();
  s = Core.recordAnswer(s, "w09-q01", "C", true);
  s = Core.recordAnswer(s, "w09-q02", "A", false);
  s = Core.recordAnswer(s, "w09-q02", "B", true); // a correct retry keeps the missed first try
  s = Core.toggleMark(s, "w09-q02");
  s = Core.toggleMark(s, "w09-q05"); // marked before any answer
  return s;
}

test("questionStatus reads the first try only", () => {
  const s = practiced();
  assert.equal(Core.questionStatus(s, "w09-q01"), "correct");
  assert.equal(Core.questionStatus(s, "w09-q02"), "missed");
  assert.equal(Core.questionStatus(s, "w09-q05"), "unanswered");
  assert.equal(Core.questionStatus(Core.emptyState(), "w09-q07"), "unanswered");
});

test("weekSummary lists the ids of each study-route group", () => {
  const sum = Core.weekSummary(practiced(), QIDS);
  assert.deepEqual(sum.correctIds, ["w09-q01"]);
  assert.deepEqual(sum.incorrectIds, ["w09-q02"]);
  assert.deepEqual(sum.unansweredIds, ["w09-q03", "w09-q04", "w09-q05", "w09-q06", "w09-q07"]);
  assert.deepEqual(sum.markedIds, ["w09-q02", "w09-q05"]);
  assert.deepEqual([sum.correct, sum.answered, sum.unanswered, sum.marked], [1, 2, 5, 2]);
});

test("firstUnanswered finds where practice continues, or null when all are checked", () => {
  assert.equal(Core.firstUnanswered(practiced(), QIDS), "w09-q03");
  assert.equal(Core.firstUnanswered(Core.emptyState(), QIDS), "w09-q01");
  let all = Core.emptyState();
  QIDS.forEach((q) => { all = Core.recordAnswer(all, q, "A", false); });
  assert.equal(Core.firstUnanswered(all, QIDS), null);
});
