// Browser tests for the Draft B study route: full and quick outline, the problem set
// with its question map and study companion, and grouped results. Run after
// `python deck/build.py`; uses the installed Chrome through playwright-core.
import { test, before, after, describe } from "node:test";
import assert from "node:assert/strict";
import { chromium } from "playwright-core";

const DECK = new URL("../dist/deck.html", import.meta.url).href;
const WEEK9 = new URL("../dist/week-09.html", import.meta.url).href;
const WIDE = { width: 1440, height: 900 };
const PHONES = [{ width: 390, height: 844 }, { width: 360, height: 780 }];

let browser;
before(async () => { browser = await chromium.launch({ channel: "chrome" }); });
after(async () => { await browser?.close(); });

async function open(url, hash, { viewport = WIDE, offline = false } = {}) {
  const context = await browser.newContext({ viewport, offline });
  context.setDefaultTimeout(4000);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(url + hash);
  return { page, context, errors };
}
const settled = (page, id) =>
  page.waitForFunction((want) => document.querySelector("#slides > section:not([hidden])")?.id === want, id);
const hashOf = (page) => page.evaluate(() => location.hash);
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("deck-2100201-v1")));
const region = (page, qid) => page.locator(`section#${qid} [data-check-region]`);
const companion = (page, qid) => page.locator(`section#${qid} .coach`);
async function go(page, url, id) {
  await page.goto(url + "#" + id);
  await settled(page, id);
}
async function check(page, qid, letter) {
  await page.locator(`section#${qid} input[value="${letter}"]`).check();
  await page.locator(`section#${qid} [data-role="check"]`).click();
}
const keyLabel = (page, qid, n) => page.locator(`section#${qid} .question-map a.q-key`).nth(n - 1).getAttribute("aria-label");

describe("full and quick outline", () => {
  test("the full outline shows every week in a rail and the last visited week as a study route", async () => {
    const { page, context, errors } = await open(DECK, "#w10-c04");
    await go(page, DECK, "outline");
    assert.ok(await page.locator("#app").evaluate((n) => n.classList.contains("is-page")));
    assert.ok(!(await page.locator(".navbar").isVisible()));
    assert.equal(await page.locator("#outline-h").innerText(), "Follow your study route");
    const rail = page.locator("#outline .week-rail [data-week]");
    assert.equal(await rail.count(), 6);
    assert.equal(await page.locator('#outline .week-rail [data-week="10"]').getAttribute("aria-pressed"), "true");
    const chapter = page.locator("#route-chapter");
    assert.match(await chapter.innerText(), /Week 10/);
    assert.equal(await chapter.locator(".route-stage").count(), 3);
    assert.match(await chapter.locator(".route-stage").nth(0).innerText(), /Learn the ideas[\s\S]*15 lessons/);
    // Choosing another week updates the route in place.
    await page.locator('#outline .week-rail [data-week="12"]').click();
    assert.equal(await hashOf(page), "#outline");
    assert.equal(await page.locator('#outline .week-rail [data-week="12"]').getAttribute("aria-pressed"), "true");
    assert.match(await chapter.innerText(), /Convolutional neural networks/);
    await chapter.locator("details.lesson-browse summary").click();
    const lessons = chapter.locator("ol.lesson-list a");
    assert.equal(await lessons.count(), 12);
    assert.equal(await lessons.nth(2).getAttribute("href"), "#w12-c03");
    assert.equal(await lessons.nth(2).innerText(), await page.locator("#w12-c03-h").textContent());
    assert.equal(await chapter.locator('a[href="#w12-title"]').innerText(), "Week introduction");
    assert.equal(await chapter.locator('a[href="#w12-summary"]').innerText(), "Read the recap");
    assert.match(await chapter.locator(".route-stage").nth(2).innerText(), /0 \/ 7 answered/);
    await chapter.locator('[data-role="continue-practice"]').click();
    await settled(page, "w12-q01");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("practice continues at the first unanswered question, and a finished week offers its results", async () => {
    const { page, context } = await open(WEEK9, "#w09-q01");
    await check(page, "w09-q01", "C");
    await go(page, WEEK9, "w09-q02");
    await check(page, "w09-q02", "A");
    await go(page, WEEK9, "outline");
    const practice = page.locator("#route-chapter .route-stage").nth(2);
    assert.match(await practice.innerText(), /2 \/ 7 answered/);
    assert.equal(await practice.locator('[data-role="continue-practice"]').getAttribute("href"), "#w09-q03");
    for (let q = 3; q <= 7; q++) {
      await go(page, WEEK9, "w09-q0" + q);
      await check(page, "w09-q0" + q, "A");
    }
    await go(page, WEEK9, "outline");
    assert.match(await practice.innerText(), /7 \/ 7 answered/);
    assert.equal(await practice.locator('a[href="#w09-q01"]').count(), 1);
    await practice.locator('[data-role="open-results"]').click();
    await settled(page, "w09-q07");
    assert.ok(await page.locator("section#w09-q07 .end-panel").isVisible());
    // Single-week files list the other weeks without linking them.
    await go(page, WEEK9, "outline");
    assert.equal(await page.locator('#outline .week-rail [data-week="8"]').getAttribute("aria-disabled"), "true");
    assert.match(await page.locator('#outline .week-rail [data-week="8"]').innerText(), /Not in this file/);
    assert.ok(await page.locator("#resume-link").isVisible());
    assert.ok(await page.locator("#reset-progress").isVisible());
    await context.close();
  });

  test("the quick outline opens from a lesson or a question and returns focus on Escape", async () => {
    const { page, context } = await open(DECK, "#w11-c03");
    await page.click("#btn-outline");
    const dlg = page.locator("#dlg-outline");
    assert.ok(await dlg.isVisible());
    assert.match(await dlg.innerText(), /Quick outline · Week 11/);
    assert.equal(await dlg.locator('a[href="#outline"]').innerText(), "Open full outline");
    assert.equal(await dlg.locator(".quick-group").count(), 3);
    assert.equal(await dlg.locator("ol.lesson-list a").count(), 12);
    assert.equal(await dlg.locator('a[href="#w11-summary"]').count(), 1);
    assert.equal(await dlg.locator('[data-role="continue-practice"]').getAttribute("href"), "#w11-q01");
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.activeElement.id), "btn-outline");
    // From a question, the header's Outline opens the same quick outline.
    await go(page, DECK, "w11-q03");
    await page.click("#tab-outline");
    assert.ok(await dlg.isVisible());
    await dlg.locator('a[href="#w11-c05"]').click();
    await settled(page, "w11-c05");
    assert.ok(!(await dlg.isVisible()));
    await context.close();
  });
});

describe("problem set", () => {
  test("one question at a time with answered progress, a seven-question map and a study companion", async () => {
    const { page, context, errors } = await open(WEEK9, "#w09-q04");
    await settled(page, "w09-q04");
    assert.equal(await page.evaluate(() => document.activeElement.id), "w09-q04-h");
    assert.match(await page.locator("section#w09-q04 .practice-progress").innerText(), /0 \/ 7 answered/);
    const keys = page.locator("section#w09-q04 .question-map a.q-key");
    assert.equal(await keys.count(), 7);
    assert.equal(await keys.nth(3).getAttribute("aria-current"), "step");
    assert.equal(await keyLabel(page, "w09-q04", 4), "Question 4, unanswered");
    assert.equal(await region(page, "w09-q04").getAttribute("lang"), "th");
    // Before checking, the companion offers the lesson; there is no feedback yet.
    const coach = companion(page, "w09-q04");
    assert.equal(await coach.locator('[data-role="revisit"]').getAttribute("href"), "#w09-c06");
    assert.equal(await coach.locator(".check-result").count(), 0);
    // A long Thai prompt keeps a readable measure.
    const prompt = await page.locator("#w09-q04-h").boundingBox();
    assert.ok(prompt.width <= 900, `prompt is ${prompt.width}px wide`);
    // The map jumps without checking.
    await keys.nth(4).click();
    await settled(page, "w09-q05");
    assert.equal(await hashOf(page), "#w09-q05");
    assert.equal(await page.locator("section#w09-q05 .question-map a.q-key").nth(4).getAttribute("aria-current"), "step");
    assert.equal(await saved(page).then((s) => Object.keys(s.checks).length), 0);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("a wrong answer, a language switch, a lesson review and a correct retry keep the first score", async () => {
    const { page, context, errors } = await open(WEEK9, "#w09-q04");
    await settled(page, "w09-q04");
    await check(page, "w09-q04", "A");
    const coach = companion(page, "w09-q04");
    assert.match(await coach.locator(".check-result").innerText(), /คำตอบที่ถูกคือ D/);
    assert.match(await coach.locator(".check-chosen").innerText(), /เฉลี่ยโหนดลูกสองโหนดเท่ากัน/);
    assert.ok(await coach.locator(".check-why").isVisible());
    assert.match(await page.locator('section#w09-q04 [data-choice="D"] .choice-mark').innerText(), /คำตอบที่ถูก/);
    assert.match(await page.locator('section#w09-q04 [data-choice="A"] .choice-mark').innerText(), /คำตอบที่เลือก/);
    assert.equal(await keyLabel(page, "w09-q04", 4), "Question 4, missed first try");
    assert.match(await page.locator("section#w09-q04 .practice-progress").innerText(), /1 \/ 7 answered/);
    await page.locator('section#w09-q04 [data-role="mark"]').click();
    await page.locator("section#w09-q04 .lang-toggle").click();
    assert.equal(await region(page, "w09-q04").getAttribute("lang"), "en");
    assert.match(await coach.locator(".check-chosen").innerText(), /averages the two children equally/);
    // Review the lesson, then come back to the same state.
    await coach.locator('[data-role="revisit"]').click();
    await settled(page, "w09-c06");
    assert.equal(await page.locator("#back-to-check").innerText(), "Back to check 4");
    await page.click("#back-to-check");
    await settled(page, "w09-q04");
    assert.ok(await page.locator('section#w09-q04 input[value="A"]').isChecked());
    assert.equal(await region(page, "w09-q04").getAttribute("lang"), "en");
    assert.equal(await page.locator('section#w09-q04 [data-role="mark"]').getAttribute("aria-pressed"), "true");
    assert.match(await coach.locator(".check-result").innerText(), /correct answer is D/);
    // Retry: the feedback follows the latest answer and the first score stays.
    await check(page, "w09-q04", "D");
    assert.match(await coach.locator(".check-result").innerText(), /Correct/);
    assert.match(await coach.locator(".check-first").innerText(), /first answer, A, is the one that counts/);
    assert.equal(await keyLabel(page, "w09-q04", 4), "Question 4, missed first try, marked");
    assert.deepEqual((await saved(page)).checks["w09-q04"], { first: "A", correct: false, latest: "D", marked: true });
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("a question with a second linked lesson returns from either lesson", async () => {
    const { page, context } = await open(DECK, "#outline");
    const q = await page.evaluate(() => {
      const data = JSON.parse(document.getElementById("deck-data").textContent);
      for (const w of Object.values(data.weeks)) for (const c of w.checks) if (c.related) return c;
      return null;
    });
    assert.ok(q, "some check links a second lesson");
    await go(page, DECK, q.id);
    await check(page, q.id, q.answer);
    for (const [selector, lesson] of [['[data-role="related-review"]', q.related], ['[data-role="revisit"]', q.revisit]]) {
      await companion(page, q.id).locator(selector).click();
      await settled(page, lesson);
      await page.click("#back-to-check");
      await settled(page, q.id);
      assert.ok(await page.locator(`section#${q.id} input[value="${q.answer}"]`).isChecked());
      assert.ok(await companion(page, q.id).locator(".check-result").isVisible());
    }
    await context.close();
  });

  test("Previous and Next move through the set and the seventh question leads to results", async () => {
    const { page, context } = await open(WEEK9, "#w09-q01");
    await settled(page, "w09-q01");
    assert.equal(await page.locator('section#w09-q01 [data-role="prev-question"]').getAttribute("href"), "#w09-summary");
    await page.locator('section#w09-q01 [data-role="next-question"]').click();
    await settled(page, "w09-q02");
    await go(page, WEEK9, "w09-q07");
    await page.locator('section#w09-q07 [data-role="nav-results"]').click();
    assert.ok(await page.locator("section#w09-q07 .end-panel").isVisible());
    await context.close();
  });
});

describe("results and review", () => {
  test("with nothing answered, every question is unanswered and empty groups explain what is available", async () => {
    const { page, context } = await open(WEEK9, "#w09-q02");
    await settled(page, "w09-q02");
    await page.locator('section#w09-q02 [data-role="see-results"]').click();
    await settled(page, "w09-q07");
    const panel = page.locator("section#w09-q07 .end-panel");
    assert.ok(await panel.isVisible());
    assert.equal(await page.locator("#w09-q07-end-h").innerText(), "See what to review");
    const count = (k) => panel.locator(`[data-count="${k}"]`).innerText();
    assert.deepEqual([await count("correct"), await count("answered"), await count("unanswered"), await count("marked")], ["0", "0", "7", "0"]);
    assert.deepEqual(await panel.locator(".result-group").evaluateAll((g) => g.map((n) => n.dataset.group)), ["unanswered"]);
    assert.equal(await panel.locator('.result-group[data-group="unanswered"] li').count(), 7);
    await panel.locator('[data-role="review-missed"]').click();
    assert.match(await panel.locator('.result-actions [role="status"]').innerText(), /No missed questions.*7 unanswered/s);
    await panel.locator('[data-role="review-unanswered"]').click();
    await settled(page, "w09-q01");
    assert.match(await page.locator("section#w09-q01 .review-banner").innerText(), /Unanswered · 1 of 7/);
    await context.close();
  });

  test("grouped results follow the saved answers and review sessions move within their group", async () => {
    const { page, context, errors } = await open(WEEK9, "#w09-q01");
    await settled(page, "w09-q01");
    await check(page, "w09-q01", "C");
    await go(page, WEEK9, "w09-q04");
    await check(page, "w09-q04", "A");
    await go(page, WEEK9, "w09-q05");
    await check(page, "w09-q05", "A");
    await go(page, WEEK9, "w09-q06");
    await page.locator('section#w09-q06 [data-role="mark"]').click();
    await page.click("#tab-review");
    await settled(page, "w09-q07");
    const panel = page.locator("section#w09-q07 .end-panel");
    await panel.waitFor();
    const s = await saved(page);
    const missed = Object.entries(s.checks).filter(([, e]) => e.first && !e.correct).map(([q]) => q).sort();
    const rows = (g) => panel.locator(`.result-group[data-group="${g}"] li a`).evaluateAll((a) => a.map((n) => n.getAttribute("href").slice(1)));
    assert.deepEqual(await rows("missed"), missed);
    assert.deepEqual(await rows("correct"), ["w09-q01"]);
    assert.deepEqual(await rows("unanswered"), ["w09-q02", "w09-q03", "w09-q06", "w09-q07"]);
    assert.equal(await panel.locator('.result-group a[href="#w09-q01"]').innerText(), await page.locator("#w09-c02-h").textContent());
    assert.match(await panel.locator('.result-group li:has(a[href="#w09-q06"])').innerText(), /Marked/);
    // Review the missed questions: Next and Previous stay in the group, with a way back to results.
    await panel.locator('[data-role="review-missed"]').click();
    await settled(page, missed[0]);
    assert.match(await page.locator(`section#${missed[0]} .review-banner`).innerText(), new RegExp(`Missed first try · 1 of ${missed.length}`));
    await page.locator(`section#${missed[0]} [data-role="next-question"]`).click();
    await settled(page, missed[1]);
    assert.ok(await page.locator(`section#${missed[1]} [data-role="back-to-results"]`).first().isVisible());
    await page.locator(`section#${missed[1]} [data-role="prev-question"]`).click();
    await settled(page, missed[0]);
    await page.locator(`section#${missed[0]} [data-role="back-to-results"]`).first().click();
    await settled(page, "w09-q07");
    assert.ok(await panel.isVisible());
    // Marked: one question, kept in view after checking.
    await panel.locator('[data-role="review-marked"]').click();
    await settled(page, "w09-q06");
    await check(page, "w09-q06", "B");
    assert.ok(await companion(page, "w09-q06").locator(".check-result").isVisible());
    assert.match(await page.locator("section#w09-q06 .review-banner").innerText(), /Marked · 1 of 1/);
    assert.equal(await page.locator('section#w09-q06 [data-role="next-question"]').count(), 0);
    assert.equal(await panel.locator('[data-role="after-results"]').count(), 1);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("results end with Next week in the combined deck and the course outline on the last week", async () => {
    const { page, context } = await open(DECK, "#w11-q07");
    await settled(page, "w11-q07");
    await page.locator('section#w11-q07 [data-role="nav-results"]').click();
    const next = page.locator('section#w11-q07 [data-role="after-results"]');
    assert.equal(await next.innerText(), "Next week");
    await next.click();
    await settled(page, "w12-title");
    await go(page, DECK, "w13-q07");
    await page.locator('section#w13-q07 [data-role="nav-results"]').click();
    assert.equal(await page.locator('section#w13-q07 [data-role="after-results"]').innerText(), "Course outline");
    await context.close();
  });
});

describe("study route on phones", () => {
  async function phoneProblems(page, label) {
    return page.evaluate((label) => {
      const out = [];
      const de = document.documentElement;
      if (de.scrollWidth > de.clientWidth) out.push(`${label}: scrollWidth ${de.scrollWidth} > ${de.clientWidth}`);
      const scope = document.querySelector("dialog[open]") || document.querySelector("#app");
      scope.querySelectorAll("a, button, select, summary, label.choice").forEach((n) => {
        if (n.closest("[hidden], .sr-only") || !n.getClientRects().length) return;
        if (n.closest(".route-stage p, .result-group li, .lesson-list") && n.tagName === "A") return; // inline text links
        const r = n.getBoundingClientRect();
        if (r.width < 43.5 || r.height < 43.5) out.push(`${label}: ${n.tagName.toLowerCase()} "${n.textContent.trim().slice(0, 24)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
      });
      return out;
    }, label);
  }

  for (const vp of PHONES) {
    test(`outline, quick outline, questions and results fit a ${vp.width} px phone`, async () => {
      const { page, context, errors } = await open(WEEK9, "#outline", { viewport: vp });
      const problems = [];
      await settled(page, "outline");
      problems.push(...await phoneProblems(page, "outline"));
      await go(page, WEEK9, "w09-q04");
      problems.push(...await phoneProblems(page, "q04"));
      await check(page, "w09-q04", "A");
      problems.push(...await phoneProblems(page, "q04 checked"));
      const actions = await page.locator("section#w09-q04 .question-actions").boundingBox();
      const coach = await companion(page, "w09-q04").boundingBox();
      assert.ok(coach.y >= actions.y + actions.height - 1, "the companion sits below the answering controls");
      await page.click("#tab-outline");
      problems.push(...await phoneProblems(page, "quick outline"));
      await page.keyboard.press("Escape");
      await page.locator('section#w09-q04 [data-role="see-results"]').click();
      await settled(page, "w09-q07");
      await page.locator("section#w09-q07 .end-panel").waitFor();
      problems.push(...await phoneProblems(page, "results"));
      assert.deepEqual(problems, []);
      assert.deepEqual(errors, []);
      await context.close();
    });
  }
});
