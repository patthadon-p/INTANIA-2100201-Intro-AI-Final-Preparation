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

// ---------- Mock exams ----------

const T0 = 1764486000000;
const HOUR2 = 7200000;
const mockQs = [
  { id: "m1-q01", answer: "A", week: 8 },
  { id: "m1-q02", answer: "B", week: 9 },
  { id: "m1-q03", answer: "C", week: 11 },
  { id: "m1-q04", answer: "D", week: 12 },
  { id: "m1-q05", answer: "A", week: 12 },
];
const mockParts = [
  { label: "Weeks 11–12 lecturer", weeks: [11, 12], total: 3 },
  { label: "Other lecturers", weeks: [8, 9, 10, 13], total: 2 },
];
const started = (mode = "timed") => Core.mockStart(Core.mockEmpty(), "m1", mode, mode === "timed" ? HOUR2 : null, T0);
const elapsed = (s) => Core.mockAttempt(s, "m1").elapsedMs;

test("describe labels mock routes", () => {
  assert.deepEqual(Core.describe("m1-q05"), {
    week: null, mock: "m1", kind: "mock-question", index: 5, total: 50, label: "Mock exam 1 · Question 5 of 50",
  });
  assert.deepEqual(Core.describe("m2-title"), {
    week: null, mock: "m2", kind: "mock-title", index: null, total: 50, label: "Mock exam 2 · Start",
  });
  assert.equal(Core.describe("m1-results").kind, "mock-results");
  assert.equal(Core.describe("m1-results").label, "Mock exam 1 · Results");
});

test("mockIds lists title, 50 questions and results", () => {
  const ids = Core.mockIds("m1", 50);
  assert.equal(ids.length, 52);
  assert.deepEqual([ids[0], ids[1], ids[50], ids[51]], ["m1-title", "m1-q01", "m1-q50", "m1-results"]);
});

test("start, answer, clear, flag and submit; answers lock after submission", () => {
  const empty = Core.mockEmpty();
  assert.equal(Core.mockStatus(empty, "m1"), "none");
  assert.equal(Core.mockAttempt(empty, "m1"), null);
  let s = Core.mockStart(empty, "m1", "timed", HOUR2, T0);
  assert.equal(Core.mockStatus(empty, "m1"), "none", "the old state is not mutated");
  assert.equal(Core.mockStatus(s, "m1"), "active");
  s = Core.mockAnswer(s, "m1", "m1-q01", "A");
  s = Core.mockAnswer(s, "m1", "m1-q02", "C");
  s = Core.mockAnswer(s, "m1", "m1-q02", null);
  s = Core.mockFlag(s, "m1", "m1-q03");
  s = Core.mockFlag(s, "m1", "m1-q04");
  s = Core.mockFlag(s, "m1", "m1-q04");
  assert.deepEqual(Core.mockAttempt(s, "m1").answers, { "m1-q01": "A" });
  assert.deepEqual(Core.mockAttempt(s, "m1").flags, ["m1-q03"]);
  s = Core.mockSubmit(s, "m1", mockQs, mockParts, T0 + 1000);
  assert.equal(Core.mockStatus(s, "m1"), "submitted");
  assert.equal(Core.mockAttempt(s, "m1").submittedAt, T0 + 1000);
  const locked = Core.mockAnswer(Core.mockFlag(s, "m1", "m1-q05"), "m1", "m1-q02", "B");
  assert.deepEqual(Core.mockAttempt(locked, "m1").answers, { "m1-q01": "A" });
  assert.deepEqual(Core.mockAttempt(locked, "m1").flags, ["m1-q03"]);
});

test("mockScore counts by week and by part, and blanks score zero", () => {
  const attempt = { answers: { "m1-q01": "A", "m1-q02": "C", "m1-q03": "C", "m1-q05": "A" }, flags: ["m1-q02"] };
  const r = Core.mockScore(attempt, mockQs, mockParts);
  assert.equal(r.score, 3);
  assert.equal(r.total, 5);
  assert.equal(r.answered, 4);
  assert.deepEqual(r.byWeek, [
    { week: 8, correct: 1, total: 1 }, { week: 9, correct: 0, total: 1 },
    { week: 11, correct: 1, total: 1 }, { week: 12, correct: 1, total: 2 },
  ]);
  assert.deepEqual(r.byPart, [
    { label: "Weeks 11–12 lecturer", correct: 2, total: 3 }, { label: "Other lecturers", correct: 1, total: 2 },
  ]);
  assert.deepEqual(r.wrongIds, ["m1-q02"]);
  assert.deepEqual(r.unansweredIds, ["m1-q04"]);
  assert.deepEqual(r.correctIds, ["m1-q01", "m1-q03", "m1-q05"]);
  assert.deepEqual(r.flaggedIds, ["m1-q02"]);
});

test("a tick adds the time since the last tick once, even from two tabs", () => {
  let s = started();
  s = Core.mockTick(s, "m1", T0 + 1000);
  s = Core.mockTick(s, "m1", T0 + 1000); // a second tab ticking at the same moment
  s = Core.mockTick(s, "m1", T0 + 3000);
  assert.equal(elapsed(s), 3000);
});

test("a gap over two minutes is not counted", () => {
  let s = started();
  s = Core.mockTick(s, "m1", T0 + 120000);
  s = Core.mockTick(s, "m1", T0 + 240001);
  s = Core.mockTick(s, "m1", T0 + 240501);
  assert.equal(elapsed(s), 120500);
});

test("a stopped clock resumes without counting the closed time", () => {
  let s = Core.mockTick(started(), "m1", T0 + 5000);
  s = Core.mockStop(s, "m1", T0 + 6000);
  assert.equal(elapsed(s), 6000);
  assert.equal(Core.mockAttempt(s, "m1").tickAt, null);
  s = Core.mockTick(s, "m1", T0 + 60000); // reopened later: restarts the clock
  s = Core.mockTick(s, "m1", T0 + 61000);
  assert.equal(elapsed(s), 7000);
});

test("the timed clock passes zero without submitting", () => {
  let s = started();
  for (let t = 60000; t <= HOUR2 + 300000; t += 60000) s = Core.mockTick(s, "m1", T0 + t);
  assert.deepEqual(Core.mockClock(Core.mockAttempt(s, "m1")), { usedMs: 7500000, leftMs: -300000, over: true });
  assert.equal(Core.mockStatus(s, "m1"), "active");
  assert.deepEqual(Core.mockClock(Core.mockAttempt(started("untimed"), "m1")), { usedMs: 0, leftMs: null, over: false });
  assert.equal(Core.clockText(HOUR2), "2:00:00");
  assert.equal(Core.clockText(-300000), "0:05:00");
  assert.equal(Core.clockText(3725999), "1:02:05");
});

test("submitting stops the clock and keeps the last 10 summaries", () => {
  let s = Core.mockEmpty();
  for (let i = 0; i < 12; i++) {
    s = Core.mockStart(s, "m1", "untimed", null, T0 + i * 100);
    s = Core.mockAnswer(s, "m1", "m1-q01", "A");
    s = Core.mockSubmit(s, "m1", mockQs, mockParts, T0 + i * 100 + 10);
  }
  const history = s.sets.m1.history;
  assert.equal(history.length, 10);
  assert.deepEqual(history.at(-1), {
    mode: "untimed", limitMs: null, startedAt: T0 + 1100, submittedAt: T0 + 1110, usedMs: 10, score: 1, total: 5,
  });
  assert.equal(history[0].startedAt, T0 + 200);
  assert.equal(elapsed(Core.mockTick(s, "m1", T0 + 1200)), 10);
});

test("mockRestore rejects malformed data and round-trips good data", () => {
  assert.deepEqual(Core.mockRestore(null), Core.mockEmpty());
  assert.deepEqual(Core.mockRestore("{"), Core.mockEmpty());
  assert.deepEqual(Core.mockRestore(JSON.stringify({ v: 2, sets: {} })), Core.mockEmpty());
  const bad = { v: 1, sets: { m1: { attempt: { mode: "timed", answers: "x" }, history: "no" } } };
  assert.deepEqual(Core.mockRestore(JSON.stringify(bad)), { v: 1, sets: { m1: { attempt: null, history: [] } } });
  const good = Core.mockFlag(Core.mockAnswer(started(), "m1", "m1-q01", "B"), "m1", "m1-q02");
  assert.deepEqual(Core.mockRestore(JSON.stringify(good)), good);
});
