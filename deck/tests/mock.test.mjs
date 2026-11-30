// Browser tests for the mock exams: start page, exam mode, clock, submission,
// results by part and week, review with lesson links, the stand-alone file and
// phone widths. Run after `python deck/build.py`; uses the installed Chrome.
import { test, before, after, describe } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const DECK = new URL("../dist/deck.html", import.meta.url).href;
const MOCK1 = new URL("../dist/mock-01.html", import.meta.url).href;
const WIDE = { width: 1440, height: 900 };
const PHONES = [{ width: 390, height: 844 }, { width: 360, height: 780 }];
const KEY = "deck-2100201-mock-v1";
// Mock 1's placeholder answers cycle A, B, C, D from question 1.
const answerOf = (n) => "ABCD"[(n - 1) % 4];

let browser;
before(async () => { browser = await chromium.launch({ channel: "chrome" }); });
after(async () => { await browser?.close(); });

async function open(url, hash, { viewport = WIDE, offline = false, clock = false } = {}) {
  const context = await browser.newContext({ viewport, offline });
  context.setDefaultTimeout(5000);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  if (clock) {
    // A paused clock moves only with runFor, so the times below are exact.
    await page.clock.install({ time: new Date("2026-12-01T09:00:00") });
    await page.clock.pauseAt(new Date("2026-12-01T09:00:01"));
  }
  await page.goto(url + hash);
  return { page, context, errors };
}
const settled = (page, id) =>
  page.waitForFunction((want) => document.querySelector("#slides > section:not([hidden])")?.id === want, id);
const saved = (page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), KEY);
const role = (page, r) => page.locator(`#slides > section:not([hidden]) [data-role="${r}"]`);
async function go(page, url, id) {
  await page.goto(url + "#" + id);
  await settled(page, id);
}
async function start(page, url = DECK, mode = "untimed") {
  await go(page, url, "m1-title");
  await role(page, "start-" + mode).click();
  await settled(page, "m1-q01");
}
async function choose(page, qid, letter) {
  await page.locator(`section#${qid} input[value="${letter}"]`).click();
  await page.locator(`section#${qid} input[value="${letter}"]:checked`).waitFor();
}
async function submit(page) {
  await role(page, "submit-mock").click();
  await page.locator('dialog[open] [data-role="confirm-submit"]').click();
  await settled(page, "m1-results");
}
const overflow = (page) => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

describe("mock exam start and exam mode", () => {
  test("the outline lists both mocks and opens a mock panel", async () => {
    const { page, context, errors } = await open(DECK, "#outline");
    await settled(page, "outline");
    assert.equal(await page.locator("#outline .week-rail [data-week]").count(), 6);
    assert.equal(await page.locator("#outline .week-rail [data-mock]").count(), 2);
    await page.locator('#outline .week-rail [data-mock="m1"]').click();
    assert.equal(await page.locator('#outline .week-rail [data-mock="m1"]').getAttribute("aria-pressed"), "true");
    const panel = page.locator("#route-chapter .mock-panel");
    const text = await panel.innerText();
    assert.match(text, /Mock exam 1/);
    assert.match(text, /Week 8 · Naive Bayes\s+7/);
    assert.match(text, /Week 11 · Dense neural networks\s+10/);
    assert.match(text, /Weeks 11–12 lecturer 20 · Other lecturers 30/);
    assert.match(text, /Not started/);
    assert.equal(await panel.locator('[data-role="placeholder-note"]').count(), 1);
    await panel.locator('[data-role="start-untimed"]').click();
    await settled(page, "m1-q01");
    // Leaving a mock for the outline keeps the mock selected, now in progress.
    await go(page, DECK, "outline");
    assert.equal(await page.locator('#outline .week-rail [data-mock="m1"]').getAttribute("aria-pressed"), "true");
    assert.match(await page.locator("#route-chapter .mock-panel").innerText(), /In progress · 0 \/ 50 answered/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("question routes need a started attempt", async () => {
    const { page, context, errors } = await open(DECK, "#m1-q07");
    await settled(page, "m1-title");
    assert.equal(await page.evaluate(() => location.hash), "#m1-title");
    await page.goto(DECK + "#m1-results");
    await settled(page, "m1-title");
    assert.equal(await page.locator("section#m1-q07").innerText(), "");
    assert.equal(await role(page, "start-timed").innerText(), "Start timed attempt · 2:00:00");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("an untimed attempt keeps answers, flags and clears across a reload, and reveals nothing", async () => {
    const { page, context, errors } = await open(DECK, "#outline");
    await start(page);
    const q1 = page.locator("section#m1-q01");
    assert.match(await q1.innerText(), /ข้อ 1 \/ 50/);
    assert.match(await role(page, "mock-clock").innerText(), /^0:00:0\d used$/);
    assert.equal(await q1.locator(".coach, .feedback, .lesson-link, .choice-mark").count(), 0);
    await choose(page, "m1-q01", "B"); // wrong (A), and still no feedback
    assert.equal(await q1.locator(".feedback, .is-answer, .is-wrong").count(), 0);
    assert.equal(await role(page, "answered-count").innerText(), "1 / 50 answered");
    assert.equal(await q1.locator(".mock-key").nth(0).getAttribute("aria-label"), "Question 1, answered");

    await go(page, DECK, "m1-q02");
    await role(page, "flag").click();
    await choose(page, "m1-q02", "C");
    await role(page, "clear-answer").click();
    await page.locator("section#m1-q02 .lang-toggle").click();
    assert.match(await page.locator("section#m1-q02 .prompt").innerText(), /Question 2 \(placeholder\) · Week 8/);
    await page.reload();
    await settled(page, "m1-q02");
    assert.equal(await page.locator("section#m1-q02 input:checked").count(), 0);
    assert.equal(await role(page, "flag").getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("section#m1-q02 .mock-key").nth(1).getAttribute("aria-label"), "Question 2, unanswered, flagged");
    const s = await saved(page);
    assert.deepEqual(s.sets.m1.attempt.answers, { "m1-q01": "B" });
    assert.deepEqual(s.sets.m1.attempt.flags, ["m1-q02"]);
    assert.equal(s.sets.m1.attempt.submittedAt, null);
    // Weekly progress never records a mock route.
    const weekly = await page.evaluate(() => JSON.parse(localStorage.getItem("deck-2100201-v1") || "{}"));
    assert.ok(!String(weekly.last || "").startsWith("m1"));
    // Arrow keys move between questions.
    await page.locator("section#m1-q02 .prompt").focus();
    await page.keyboard.press("ArrowRight");
    await settled(page, "m1-q03");
    assert.deepEqual(errors, []);
    await context.close();
  });
});

describe("reset", () => {
  test("Reset progress in a week file also clears mock attempts", async () => {
    const WEEK9 = new URL("../dist/week-09.html", import.meta.url).href;
    const { page, context, errors } = await open(DECK, "#outline");
    await start(page);
    assert.equal((await saved(page)).sets.m1.attempt.submittedAt, null);
    await page.goto(WEEK9 + "#outline");
    await settled(page, "outline");
    assert.match(await page.locator("#outline .reset-confirm").textContent(), /mock exam attempts/);
    await page.click("#reset-progress");
    await page.click("#reset-confirm");
    assert.deepEqual(await saved(page), { v: 1, sets: {} });
    assert.deepEqual(errors, []);
    await context.close();
  });
});

describe("submission, results and review", () => {
  test("the submit dialog lists blank questions, and results match the answers by part and week", async () => {
    const { page, context, errors } = await open(DECK, "#outline");
    await start(page);
    await choose(page, "m1-q01", "A");
    await go(page, DECK, "m1-q02");
    await choose(page, "m1-q02", "B");
    // The rest go straight into storage, which every change reads first.
    await page.evaluate((k) => {
      const s = JSON.parse(localStorage.getItem(k));
      Object.assign(s.sets.m1.attempt.answers, { "m1-q03": "A", "m1-q24": "D", "m1-q34": "B", "m1-q50": "B" });
      localStorage.setItem(k, JSON.stringify(s));
    }, KEY);
    await go(page, DECK, "m1-q50");
    await role(page, "submit-end").click();
    const dialog = page.locator("dialog[open]");
    assert.equal(await dialog.locator('[data-role="submit-summary"]').innerText(), "You have answered 6 of 50 questions.");
    assert.match(await dialog.innerText(), /44 unanswered: Q4, Q5, Q6/);
    await dialog.locator('[data-role="keep-working"]').click();
    assert.equal(await page.locator("dialog[open]").count(), 0);
    await submit(page);

    const results = page.locator("section#m1-results");
    assert.equal(await results.locator("h1").innerText(), "5 / 50 · 10%");
    assert.match(await results.locator(".subtitle").innerText(), /^Untimed · used 0:00:\d\d/);
    const count = (k) => results.locator(`[data-count="${k}"]`).innerText();
    assert.equal(await count("score"), "5");
    assert.equal(await count("part-0"), "2"); // Weeks 11–12 lecturer: q24, q34
    assert.equal(await count("part-1"), "3"); // other lecturers: q01, q02, q50
    assert.equal(await count("unanswered"), "44");
    assert.equal(await count("week-8"), "2 / 7");
    assert.equal(await count("week-9"), "0 / 8");
    assert.equal(await count("week-11"), "1 / 10");
    assert.equal(await count("week-12"), "1 / 10");
    assert.equal(await count("week-13"), "1 / 7");
    assert.equal(await role(page, "review-wrong").innerText(), "Review wrong · 1");
    assert.match(await results.locator('[data-group="missed"]').innerText(), /Q3[\s\S]*You A · Answer C/);
    assert.equal(await results.locator('[data-role="practise-week"]').first().getAttribute("href"), "#w08-q01");
    const s = await saved(page);
    assert.equal(s.sets.m1.history.length, 1);
    assert.equal(s.sets.m1.history[0].score, 5);
    // Answers are locked: a question now opens as its review.
    await go(page, DECK, "m1-q01");
    assert.equal(await page.locator("section#m1-q01 fieldset.choices").getAttribute("disabled"), "");
    assert.match(await page.locator("section#m1-q01 .feedback").innerText(), /ถูกต้อง/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("review shows marks, explanation and a lesson link that returns to the mock question", async () => {
    const { page, context, errors } = await open(DECK, "#outline");
    await start(page);
    await choose(page, "m1-q01", "B");
    await submit(page);
    await role(page, "review-wrong").click();
    await settled(page, "m1-q01");
    const q = page.locator("section#m1-q01");
    assert.match(await q.locator(".review-banner").innerText(), /Wrong answers · 1 of 1/);
    assert.match(await q.locator('.choice[data-choice="A"]').getAttribute("class"), /is-answer/);
    assert.match(await q.locator('.choice[data-choice="B"]').getAttribute("class"), /is-wrong/);
    const feedback = await q.locator(".feedback").innerText();
    assert.match(feedback, /ยังไม่ถูก คำตอบที่ถูกคือ A/);
    assert.match(feedback, /คำอธิบายข้อ B \(ยังไม่ได้เขียน\)/);
    assert.match(feedback, /Week 8 · Lesson 1 · Start with all 1,000 samples/);
    await q.locator(".lang-toggle").click();
    assert.match(await q.locator(".feedback").innerText(), /Not quite\. The correct answer is A\./);
    await role(page, "mock-revisit").click();
    await settled(page, "w08-c01");
    assert.equal(await page.locator("#back-to-check").innerText(), "Back to mock question 1");
    await page.locator("#back-to-check").click();
    await settled(page, "m1-q01");
    assert.match(await page.locator("section#m1-q01 .review-banner").innerText(), /Wrong answers · 1 of 1/);
    assert.deepEqual(errors, []);
    await context.close();
  });
});

describe("the clock", () => {
  test("the timed clock counts down, passes zero without submitting, and results report time used", async () => {
    const { page, context, errors } = await open(DECK, "#outline", { clock: true });
    await start(page, DECK, "timed");
    assert.equal(await role(page, "mock-clock").innerText(), "2:00:00 left");
    await page.clock.runFor(60000);
    assert.equal(await role(page, "mock-clock").innerText(), "1:59:00 left");
    await page.clock.runFor(7260000);
    const clock = role(page, "mock-clock");
    assert.equal(await clock.innerText(), "Over by 0:02:00");
    assert.match(await clock.getAttribute("class"), /is-over/);
    assert.match(await page.locator("#mock-live").innerText(), /time is up/);
    assert.equal(await page.evaluate(() => location.hash), "#m1-q01");
    assert.equal((await saved(page)).sets.m1.attempt.submittedAt, null);
    await submit(page);
    assert.match(await page.locator("section#m1-results .subtitle").innerText(),
      /^Timed · used 2:02:00 \(0:02:00 over the 2:00:00 limit\)/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("closing the page stops the clock", async () => {
    const { page, context, errors } = await open(DECK, "#outline", { clock: true });
    await start(page, DECK, "timed");
    await page.clock.runFor(10000);
    await page.goto("about:blank");
    await page.clock.runFor(90000);
    await page.goto(DECK + "#m1-q01");
    await settled(page, "m1-q01");
    const used = (await saved(page)).sets.m1.attempt.elapsedMs;
    assert.ok(used >= 10000 && used < 12000, `counted ${used} ms`);
    assert.equal(await role(page, "mock-clock").innerText(), "1:59:50 left");
    assert.deepEqual(errors, []);
    await context.close();
  });
});

describe("the stand-alone mock file and phones", () => {
  test("the stand-alone mock file works offline and links lessons to deck.html", async () => {
    const { page, context, errors } = await open(MOCK1, "", { offline: true });
    await settled(page, "outline");
    assert.equal(await page.locator("#outline .week-rail [data-week]").count(), 6);
    assert.match(await page.locator('#outline .week-rail [data-week="8"]').innerText(), /Not in this file/);
    assert.equal(await page.locator('#outline .week-rail [data-mock="m1"]').getAttribute("aria-pressed"), "true");
    assert.equal(await page.locator("#outline .week-rail [data-mock]").count(), 1);
    await page.locator('#route-chapter [data-role="start-untimed"]').click();
    await settled(page, "m1-q01");
    await choose(page, "m1-q01", "B");
    await submit(page);
    assert.equal(await role(page, "practise-week").first().getAttribute("href"), "deck.html#w08-q01");
    await go(page, MOCK1, "m1-q01");
    const link = role(page, "mock-revisit");
    assert.equal(await link.getAttribute("href"), "deck.html#w08-c01");
    assert.equal(await link.getAttribute("target"), "_blank");
    assert.deepEqual(errors, []);
    await context.close();
  });

  for (const viewport of PHONES) {
    test(`phones at ${viewport.width} px: no overflow, the map wraps by five, Submit stays reachable`, async () => {
      const { page, context, errors } = await open(DECK, "#m1-title", { viewport });
      await settled(page, "m1-title");
      assert.ok((await overflow(page)) <= 0, "start page overflow");
      await role(page, "start-untimed").click();
      await settled(page, "m1-q01");
      assert.ok((await overflow(page)) <= 0, "question overflow");
      // The question takes the full width, with the map after it.
      const card = await page.locator("section#m1-q01 .question-card").boundingBox();
      const side = await page.locator("section#m1-q01 .mock-side").boundingBox();
      assert.ok(card.width >= viewport.width - 60, `question card is ${card.width} px wide`);
      assert.ok(side.y >= card.y + card.height, "the map comes after the question");
      const tops = await page.locator("section#m1-q01 .mock-key").evaluateAll((keys) => keys.slice(0, 6).map((k) => k.getBoundingClientRect().top));
      assert.equal(new Set(tops.slice(0, 5)).size, 1);
      assert.ok(tops[5] > tops[0]);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const box = await role(page, "submit-mock").boundingBox();
      assert.ok(box && box.y >= 0 && box.y + box.height <= viewport.height, "Submit is on screen after scrolling");
      await submit(page);
      assert.ok((await overflow(page)) <= 0, "results overflow");
      assert.deepEqual(errors, []);
      await context.close();
    });
  }
});
