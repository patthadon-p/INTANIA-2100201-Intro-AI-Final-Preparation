// Browser tests for the built deck (deck/dist/week-09.html), using the
// installed Chrome through playwright-core. Run `python deck/build.py` first.
import { test, before, after, describe } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";

const FILE = new URL("../dist/week-09.html", import.meta.url);
const URL_BASE = FILE.href;
const WIDE = { width: 1600, height: 900 };
const WEEK9_LESSONS = [1, 2, 3, 4, 13, 5, 6, 7, 8, 9, 10, 14, 15, 11, 12, 16, 17, 18, 19]
  .map((n) => `w09-c${String(n).padStart(2, "0")}`);

let browser;
before(async () => {
  assert.ok(existsSync(fileURLToPath(FILE)), "build the deck first: python deck/build.py");
  browser = await chromium.launch({ channel: "chrome" });
});
after(async () => {
  await browser?.close();
});

async function open(hash = "", { viewport = WIDE, blockStorage = false } = {}) {
  const context = await browser.newContext({ viewport });
  context.setDefaultTimeout(3000);
  if (blockStorage) {
    await context.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("blocked", "SecurityError");
        },
      });
    });
  }
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL_BASE + hash);
  return { page, context, errors };
}

const hashOf = (page) => page.evaluate(() => location.hash);
// Wait for a locator to become visible after an async hash change.
const shown = (locator) => locator.waitFor({ state: "visible" }).then(() => true);
// Wait until the shell has rendered the screen for `id` (hash routing is async).
const settled = (page, id) =>
  page.waitForFunction((want) => document.querySelector("#slides > section:not([hidden])")?.id === want, id);

describe("shell", () => {
  test("lands on the outline with all six weeks and Week 9 linked", async () => {
    const { page, context, errors } = await open();
    assert.ok(await page.locator("section#outline").isVisible());
    assert.equal(await page.locator("#outline .week-rail [data-week]").count(), 6);
    assert.ok(await page.locator('#outline a[href="#w09-title"]').isVisible());
    assert.match(await page.locator('#outline .week-rail [data-week="10"]').innerText(), /Not in this file/);
    assert.equal(await page.locator("#tab-outline").getAttribute("aria-current"), "page");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("Next and Previous follow the sequence and update the location", async () => {
    const { page, context, errors } = await open("#w09-title");
    await page.click("#nav-next");
    await settled(page, "w09-c01");
    assert.equal(await hashOf(page), "#w09-c01");
    assert.equal(await page.locator("#where").innerText(), "Week 9 · Content 1 of 19");
    assert.ok(await shown(page.locator("section#w09-c01")));
    assert.ok(!(await page.locator("section#w09-title").isVisible()));
    await page.click("#nav-prev");
    await settled(page, "w09-title");
    assert.equal(await hashOf(page), "#w09-title");
    assert.equal(await page.locator("#nav-prev").innerText(), "Outline");
    await page.click("#nav-prev");
    assert.ok(await shown(page.locator("section#outline")));
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("navigation moves focus to the destination heading", async () => {
    const { page, context } = await open("#w09-c01");
    await page.click("#nav-next");
    await settled(page, "w09-c02");
    assert.equal(await page.evaluate(() => document.activeElement.id), "w09-c02-h");
    await context.close();
  });

  test("an unknown fragment returns to the outline with a message", async () => {
    const { page, context, errors } = await open("#w09-c99");
    assert.ok(await page.locator("section#outline").isVisible());
    assert.match(await page.locator("#outline-message").innerText(), /doesn.t match a slide/);
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("browser Back restores the previous route", async () => {
    const { page, context } = await open("#w09-c01");
    await page.click("#nav-next");
    await page.goBack();
    assert.equal(await hashOf(page), "#w09-c01");
    assert.ok(await page.locator("section#w09-c01").isVisible());
    await context.close();
  });

  test("arrow keys navigate when focus is on the shell", async () => {
    const { page, context } = await open("#w09-c01");
    await settled(page, "w09-c01");
    await page.keyboard.press("ArrowRight");
    await settled(page, "w09-c02");
    assert.equal(await hashOf(page), "#w09-c02");
    await page.keyboard.press("ArrowLeft");
    await settled(page, "w09-c01");
    assert.equal(await hashOf(page), "#w09-c01");
    await context.close();
  });

  test("Escape closes the Sources drawer and returns focus to its trigger", async () => {
    const { page, context } = await open("#w09-c01");
    await page.click("#btn-sources");
    assert.ok(await page.locator("#dlg-sources").isVisible());
    assert.match(await page.locator("#dlg-sources").innerText(), /T 10–46/);
    await page.keyboard.press("Escape");
    assert.ok(!(await page.locator("#dlg-sources").isVisible()));
    assert.equal(await page.evaluate(() => document.activeElement.id), "btn-sources");
    await context.close();
  });

  test("the Outline button opens the quick outline of the active week", async () => {
    const { page, context } = await open("#w09-c05");
    await page.click("#btn-outline");
    const dlg = page.locator("#dlg-outline");
    assert.ok(await dlg.isVisible());
    assert.equal(await dlg.locator("ol.lesson-list a").count(), 19);
    for (const href of ["#outline", "#w09-title", "#w09-summary", "#w09-q01"]) assert.equal(await dlg.locator(`a[href="${href}"]`).count(), 1, href);
    await dlg.locator('a[href="#w09-c07"]').click();
    assert.equal(await hashOf(page), "#w09-c07");
    assert.ok(!(await dlg.isVisible()));
    await context.close();
  });

  test("the outline offers Resume last slide after a visit, and Reset clears it", async () => {
    const { page, context } = await open("#w09-c03");
    await page.goto(URL_BASE);
    const resume = page.locator("#resume-link");
    assert.ok(await resume.isVisible());
    assert.equal(await resume.getAttribute("href"), "#w09-c03");
    await page.click("#reset-progress");
    await page.click("#reset-confirm");
    assert.ok(!(await resume.isVisible()));
    await context.close();
  });

  test("blocked storage still allows navigation", async () => {
    const { page, context, errors } = await open("#w09-title", { blockStorage: true });
    await page.click("#nav-next");
    assert.equal(await hashOf(page), "#w09-c01");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("a 360 px screen has no horizontal page scroll", async () => {
    for (const hash of ["", "#w09-title", "#w09-c01"]) {
      const { page, context } = await open(hash, { viewport: { width: 360, height: 740 } });
      const [sw, cw] = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        document.documentElement.clientWidth,
      ]);
      assert.ok(sw <= cw, `${hash || "outline"}: scrollWidth ${sw} > clientWidth ${cw}`);
      await context.close();
    }
  });
});

const card = (page, qid) => page.locator(`section#${qid} [data-check-region]`);
async function answer(page, qid, letter) {
  await page.goto(URL_BASE + "#" + qid);
  await page.locator(`section#${qid} input[value="${letter}"]`).check();
  await page.locator(`section#${qid} [data-role="check"]`).click();
}
const saved = (page) => page.evaluate(() => JSON.parse(localStorage.getItem("deck-2100201-v1")));
// A checked question's feedback: the study companion beside (or, on phones, below) it.
async function explanation(page, qid) {
  const coach = page.locator(`section#${qid} .coach`);
  await coach.locator(".check-result").waitFor({ state: "visible" });
  return coach;
}

describe("checks", () => {
  test("a check opens in Thai with an English toggle and Check disabled until a choice", async () => {
    const { page, context, errors } = await open("#w09-q01");
    const region = card(page, "w09-q01");
    assert.equal(await region.getAttribute("lang"), "th");
    assert.equal(await region.locator(".lang-toggle").innerText(), "English");
    assert.match(await region.locator(".prompt").innerText(), /ต้นไม้ตัดสินใจ/);
    assert.equal(await region.locator("input[type=radio]").count(), 4);
    assert.ok(await region.locator('[data-role="check"]').isDisabled());
    assert.equal(await page.evaluate(() => document.activeElement.id), "w09-q01-h");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("switching language after checking keeps the choice and the result", async () => {
    const { page, context, errors } = await open();
    await answer(page, "w09-q01", "C");
    const region = card(page, "w09-q01");
    assert.match(await region.locator(".check-result").innerText(), /ถูกต้อง/);
    await region.locator(".lang-toggle").click();
    assert.equal(await region.getAttribute("lang"), "en");
    assert.equal(await region.locator(".lang-toggle").innerText(), "ภาษาไทย");
    assert.ok(await page.evaluate(() => document.activeElement.classList.contains("lang-toggle")));
    assert.ok(await region.locator('input[value="C"]').isChecked());
    assert.match(await region.locator(".check-result").innerText(), /Correct/);
    const dlg = await explanation(page, "w09-q01");
    assert.match(await dlg.locator(".check-why").innerText(), /5 is not greater than 5/);
    await page.keyboard.press("Escape");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("the first checked answer is the one that counts", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q04", "A");
    const region = card(page, "w09-q04");
    assert.match(await region.locator(".check-result").innerText(), /คำตอบที่ถูกคือ D/);
    let dlg = await explanation(page, "w09-q04");
    assert.match(await dlg.locator(".check-chosen").innerText(), /เฉลี่ยโหนดลูกสองโหนดเท่ากัน/);
    await page.keyboard.press("Escape");
    await region.locator('input[value="D"]').check();
    await region.locator('[data-role="check"]').click();
    dlg = await explanation(page, "w09-q04");
    assert.match(await dlg.locator(".check-first").innerText(), /A/);
    await page.keyboard.press("Escape");
    assert.deepEqual((await saved(page)).checks["w09-q04"], { first: "A", correct: false, latest: "D", marked: false });
    await context.close();
  });

  test("results after the seventh check show the counts and lead to each review group", async () => {
    const { page, context, errors } = await open();
    await answer(page, "w09-q01", "C");
    await answer(page, "w09-q04", "A");
    await page.goto(URL_BASE + "#w09-q06");
    await card(page, "w09-q06").locator('[data-role="mark"]').click();
    await page.goto(URL_BASE + "#w09-q07");
    await page.locator('section#w09-q07 [data-role="nav-results"]').click();
    const panel = page.locator("section#w09-q07 .end-panel");
    assert.ok(await shown(panel));
    assert.ok(!(await card(page, "w09-q07").isVisible()));
    const count = (k) => panel.locator(`[data-count="${k}"]`).innerText();
    assert.deepEqual(
      [await count("correct"), await count("answered"), await count("unanswered"), await count("marked")],
      ["1", "2", "5", "1"]
    );
    assert.match(await panel.locator('[data-role="review-missed"]').innerText(), /· 1$/);
    assert.match(await panel.locator('[data-role="review-marked"]').innerText(), /· 1$/);
    assert.equal(await page.locator("#tab-review").getAttribute("aria-current"), "page");
    assert.equal(await panel.locator('[data-role="after-results"]').innerText(), "Course outline");
    await panel.locator('[data-role="back-to-question"]').click();
    assert.ok(await shown(card(page, "w09-q07")));
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("Review this idea opens the revisit slide and Back to check restores the answer", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q04", "A");
    await card(page, "w09-q04").locator('[data-role="revisit"]').click();
    assert.ok(await shown(page.locator("section#w09-c06")));
    assert.equal(await page.locator("#back-to-check").innerText(), "Back to check 4");
    await page.click("#back-to-check");
    const region = card(page, "w09-q04");
    assert.ok(await shown(region));
    assert.ok(await region.locator('input[value="A"]').isChecked());
    assert.match(await region.locator(".check-result").innerText(), /คำตอบที่ถูกคือ D/);
    assert.ok(!(await page.locator("#backbar").isVisible()));
    await context.close();
  });

  test("arrow keys inside the radio group move the choice, not the slide", async () => {
    const { page, context } = await open("#w09-q02");
    await page.locator('section#w09-q02 input[value="A"]').check();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    assert.equal(await hashOf(page), "#w09-q02");
    assert.ok(await page.locator('section#w09-q02 input[value="C"]').isChecked());
    await context.close();
  });

  test("a card keeps its chosen language when revisited in the same session", async () => {
    const { page, context } = await open("#w09-q01");
    await card(page, "w09-q01").locator(".lang-toggle").click();
    await page.locator('section#w09-q01 [data-role="next-question"]').click();
    assert.equal(await card(page, "w09-q02").getAttribute("lang"), "th");
    await page.locator('section#w09-q02 [data-role="prev-question"]').click();
    assert.equal(await card(page, "w09-q01").getAttribute("lang"), "en");
    await context.close();
  });

  test("the review mark toggles and shows in the question map", async () => {
    const { page, context } = await open("#w09-q03");
    const mark = card(page, "w09-q03").locator('[data-role="mark"]');
    await mark.click();
    assert.equal(await mark.getAttribute("aria-pressed"), "true");
    assert.match(await page.locator("section#w09-q03 .question-map a.q-key").nth(2).getAttribute("aria-label"), /marked/);
    await context.close();
  });
});

const caption = (page, id) => page.locator(`section#${id} .caption`).innerText();
const role = (page, id, r) => page.locator(`section#${id} [data-role="${r}"]`);

describe("week 9 slides 1-6", () => {
  test("every week 9 screen renders without script errors and content slides start with a caption", async () => {
    const { page, context, errors } = await open("#w09-title");
    for (const id of ["w09-title", ...WEEK9_LESSONS, "w09-summary"]) {
      await page.goto(URL_BASE + "#" + id);
      await settled(page, id);
      if (id.includes("-c")) assert.notEqual((await caption(page, id)).trim(), "", `${id} has no starting caption`);
      assert.ok(await page.locator(`section#${id} .fig-body`).isVisible(), `${id} figure`);
    }
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("title links to the first lesson and the summary recaps the three decisions", async () => {
    const { page, context } = await open("#w09-title");
    assert.equal(await page.locator('section#w09-title a.btn.primary').getAttribute("href"), "#w09-c01");
    assert.ok(await page.locator("section#w09-title .fig-body svg").isVisible());
    await page.goto(URL_BASE + "#w09-summary");
    const art = await page.locator("section#w09-summary .fig-body").innerText();
    for (const s of ["choose Flag", "Recheck", "85%", "65%"]) assert.ok(art.includes(s), s);
    await context.close();
  });

  test("c01 separates the inputs from the label", async () => {
    const { page, context } = await open("#w09-c01");
    await role(page, "w09-c01", "separate").click();
    assert.match(await caption(page, "w09-c01"), /Inputs.*Label/s);
    assert.ok(await page.locator('section#w09-c01 [data-band="inputs"]').isVisible());
    await context.close();
  });

  test("c02 routes an unflagged report at 5 to Routine and at 6 to Recheck", async () => {
    const { page, context } = await open("#w09-c02");
    for (let i = 0; i < 3; i++) await role(page, "w09-c02", "step").click();
    assert.match(await caption(page, "w09-c02"), /Leaf: Routine/);
    await role(page, "w09-c02", "reading-up").click();
    await role(page, "w09-c02", "show-path").click();
    assert.match(await caption(page, "w09-c02"), /Leaf: Recheck. Path: No, then Yes/);
    await context.close();
  });

  test("c03 counts 4 tests for Tree 1 and 8 for Tree 2", async () => {
    const { page, context } = await open("#w09-c03");
    await role(page, "w09-c03", "run-all").click();
    assert.match(await caption(page, "w09-c03"), /Tree 1 used 4 tests.*Tree 2 used 8/s);
    await context.close();
  });

  test("c04 shows 0.811 bits for 2 Recheck of 8, and Reset restores 0", async () => {
    const { page, context } = await open("#w09-c04");
    await role(page, "w09-c04", "r-2").click();
    assert.match(await caption(page, "w09-c04"), /0\.811/);
    await page.locator("section#w09-c04 [data-reset]").click();
    assert.equal(await role(page, "w09-c04", "r-0").getAttribute("aria-pressed"), "true");
    assert.equal(await page.evaluate(() => document.activeElement.hasAttribute("data-reset")), true);
    await context.close();
  });

  test("c05 sorts by Flag into two pure groups and by Morning into two mixed groups", async () => {
    const { page, context } = await open("#w09-c05");
    assert.ok(await role(page, "w09-c05", "sort").isDisabled());
    await role(page, "w09-c05", "split-flag").click();
    await role(page, "w09-c05", "sort").click();
    assert.match(await caption(page, "w09-c05"), /\{A, B\} entropy 0 and \{C, D\} entropy 0/);
    await role(page, "w09-c05", "split-morning").click();
    await role(page, "w09-c05", "sort").click();
    assert.match(await caption(page, "w09-c05"), /\{A, C\} entropy 1 and \{B, D\} entropy 1/);
    await context.close();
  });

  test("c05 report cards are keyboard operable and show their destination", async () => {
    const { page, context } = await open("#w09-c05");
    await role(page, "w09-c05", "split-flag").click();
    await page.locator('section#w09-c05 [data-report="C"]').focus();
    await page.keyboard.press("Enter");
    assert.match(await caption(page, "w09-c05"), /Report C .*No/);
    await context.close();
  });

  test("c06 weights the children to 0.689 bits", async () => {
    const { page, context } = await open("#w09-c06");
    assert.match(await caption(page, "w09-c06"), /0\.459/);
    await role(page, "w09-c06", "weighted").click();
    assert.match(await caption(page, "w09-c06"), /0\.689/);
    await context.close();
  });
});

describe("week 9 slides 7-12", () => {
  test("c07 subtracts to gains of 1, 0 and 0.311 bits and chooses Flag", async () => {
    const { page, context } = await open("#w09-c07");
    assert.match(await caption(page, "w09-c07"), /hidden/i);
    await role(page, "w09-c07", "subtract").click();
    assert.match(await caption(page, "w09-c07"), /Flag gains 1 bit and Morning shift gains 0, so choose Flag.*0\.311/s);
    assert.equal(await page.locator('section#w09-c07 [data-gain="flag"]').innerText(), "1");
    await context.close();
  });

  test("c08 stops at a 4-of-6 Routine leaf or expands into two pure leaves", async () => {
    const { page, context } = await open("#w09-c08");
    await role(page, "w09-c08", "stop").click();
    assert.match(await caption(page, "w09-c08"), /Routine leaf by majority, 4 of 6/);
    await role(page, "w09-c08", "expand").click();
    assert.match(await caption(page, "w09-c08"), /two pure leaves/);
    await context.close();
  });

  test("c09 reveals gain ratios of 1 and ½ and shows ID has no branch for E", async () => {
    const { page, context } = await open("#w09-c09");
    await role(page, "w09-c09", "split-info").click();
    assert.match(await caption(page, "w09-c09"), /Gain ratio: Flag 1 ÷ 1 = 1, ID 1 ÷ 2 = ½/);
    await role(page, "w09-c09", "route-e").click();
    assert.match(await caption(page, "w09-c09"), /no branch for E/);
    await context.close();
  });

  test("c10 reads entropy 0.811 and Gini 0.375 at 25%", async () => {
    const { page, context } = await open("#w09-c10");
    await role(page, "w09-c10", "p-25").click();
    const c = await caption(page, "w09-c10");
    assert.match(c, /0\.811/);
    assert.match(c, /0\.375/);
    await role(page, "w09-c10", "p-50").click();
    assert.match(await caption(page, "w09-c10"), /Gini 0\.5/);
    await context.close();
  });

  test("c11 reveals validation scores, keeps depth 2, and contrasts the pruning styles", async () => {
    const { page, context } = await open("#w09-c11");
    await role(page, "w09-c11", "reveal").click();
    assert.match(await caption(page, "w09-c11"), /depth 2 scores 85%.*Keep depth 2/s);
    await role(page, "w09-c11", "pre").click();
    assert.match(await caption(page, "w09-c11"), /Pre-pruning/);
    await role(page, "w09-c11", "post").click();
    assert.match(await caption(page, "w09-c11"), /Post-pruning/);
    await context.close();
  });

  test("c12 steps three inputs to Recheck, Routine, Recheck", async () => {
    const { page, context } = await open("#w09-c12");
    for (let i = 0; i < 3; i++) await role(page, "w09-c12", "next-input").click();
    assert.match(await caption(page, "w09-c12"), /Outputs: Recheck, Routine, Recheck/);
    assert.ok(await role(page, "w09-c12", "next-input").isDisabled());
    await context.close();
  });
});

describe("visual review regressions", () => {
  test("the summary keeps its fixed caption after its figure mounts", async () => {
    const { page, context } = await open("#w09-summary");
    assert.match(await caption(page, "w09-summary"), /Choose splits on training reports/);
    await context.close();
  });

  test("a wrong checked choice is tinted as wrong, not as selected", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q04", "A");
    const bg = await page.locator('section#w09-q04 .choice[data-choice="A"]').evaluate((n) => getComputedStyle(n).backgroundColor);
    assert.equal(bg, "rgb(255, 240, 233)");
    await context.close();
  });

  test("a result row separates the question's topic link from its status", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q04", "A");
    await page.goto(URL_BASE + "#w09-q07");
    await page.locator('section#w09-q07 [data-role="nav-results"]').click();
    const row = page.locator('section#w09-q07 .result-group[data-group="missed"] li').first();
    assert.equal(await row.locator(".result-num").innerText(), "Q4");
    assert.equal(await row.locator("a").innerText(), await page.locator("#w09-c06-h").textContent());
    assert.equal(await row.locator(".status").innerText(), "× Missed first try");
    await context.close();
  });
});

/* ---------- Draft C worked-example layout ---------- */

const ORDER = [".headline", ".premise", ".working-area", ".equation-band", "[data-controls]", ".caption"];
async function layoutBoxes(page, id) {
  const out = [];
  for (const sel of ORDER) out.push(await page.locator(`section#${id} ${sel}`).first().boundingBox());
  return out;
}
// Smallest displayed SVG label in a section, in CSS px (font size × screen scale).
const minSvgText = (page, id) =>
  page.evaluate((sid) => {
    let min = Infinity;
    document.querySelectorAll(`section#${sid} svg text`).forEach((t) => {
      if (!t.textContent.trim() || !t.getClientRects().length) return;
      const m = t.getScreenCTM();
      min = Math.min(min, parseFloat(getComputedStyle(t).fontSize) * Math.hypot(m.a, m.b));
    });
    return min;
  }, id);
async function assertStacked(page, id) {
  const b = await layoutBoxes(page, id);
  b.forEach((x, i) => assert.ok(x, `${id}: ${ORDER[i]} missing`));
  for (let i = 1; i < b.length; i++) {
    assert.ok(b[i].y >= b[i - 1].y + b[i - 1].height - 1, `${id}: ${ORDER[i]} starts above the end of ${ORDER[i - 1]}`);
  }
  const foot = await page.locator(".navbar").boundingBox();
  const last = b.at(-1);
  assert.ok(last.y + last.height <= foot.y + 1, `${id}: takeaway ends at ${last.y + last.height}, footer starts at ${foot.y}`);
}

describe("worked-example layout", () => {
  test("c04 stacks heading, premise, working area, equation, controls and takeaway above the footer", async () => {
    const { page, context } = await open("#w09-c04");
    await assertStacked(page, "w09-c04");
    assert.equal(await page.locator("section#w09-c04 .panel").count(), 0);
    assert.equal(await page.locator("section#w09-c04 .fig-body").evaluate((n) => getComputedStyle(n).backgroundImage), "none");
    const input = await page.locator("section#w09-c04 .working-input").boundingBox();
    const fig = await page.locator("section#w09-c04 .fig-body").boundingBox();
    assert.ok(input.x + input.width <= fig.x + 1, "inputs sit left of the figure");
    await context.close();
  });

  test("c04 equation substitutes the mix and never writes log of zero", async () => {
    const { page, context } = await open("#w09-c04");
    const band = page.locator("section#w09-c04 .equation-band");
    assert.doesNotMatch(await band.innerText(), /\b0 log/);
    await role(page, "w09-c04", "r-2").click();
    assert.match(await band.innerText(), /0\.25\slog\s*2\s*0\.25.*0\.75\slog\s*2\s*0\.75.*0\.811/s);
    await role(page, "w09-c04", "r-8").click();
    assert.doesNotMatch(await band.innerText(), /\b0 log/);
    await context.close();
  });

  test("c04 diagram labels display at 32 stage px or more", async () => {
    const { page, context } = await open("#w09-c04");
    await role(page, "w09-c04", "r-2").click();
    assert.ok((await minSvgText(page, "w09-c04")) >= 31.5, `smallest label ${await minSvgText(page, "w09-c04")}`);
    await context.close();
  });

  test("a two-line heading does not push the takeaway under the footer", async () => {
    const { page, context } = await open("#w09-c04");
    await page.locator("#w09-c04-h").evaluate((h) => { h.textContent = "Entropy measures the mix of labels in a group of reports, from pure to evenly mixed"; });
    await assertStacked(page, "w09-c04");
    await context.close();
  });
});

const PHONE = { width: 390, height: 844 };

describe("footer tools, notes and equation lifecycle", () => {
  test("Notes shows the lesson's full explanation and Text version, and Escape returns focus", async () => {
    const { page, context } = await open("#w09-c04");
    await page.click("#btn-notes");
    const notes = page.locator("#dlg-notes");
    assert.ok(await notes.isVisible());
    const text = await notes.innerText();
    assert.match(text, /Why this works/);
    assert.match(text, /H = −Σ p log\s*2\s*p/);
    assert.match(text, /2 Recheck: H ≈ 0\.811/);
    await page.keyboard.press("Escape");
    assert.ok(!(await notes.isVisible()));
    assert.equal(await page.evaluate(() => document.activeElement.id), "btn-notes");
    await context.close();
  });

  test("Notes follows the current lesson and is disabled on the outline", async () => {
    const { page, context } = await open("#w09-c04");
    await page.click("#btn-notes");
    await page.keyboard.press("Escape");
    await page.goto(URL_BASE + "#w09-c06");
    await settled(page, "w09-c06");
    await page.click("#btn-notes");
    const text = await page.locator("#dlg-notes").innerText();
    assert.match(text, /0\.689/);
    assert.doesNotMatch(text, /Class mix|log\s*2\s*0\.25/);
    await page.keyboard.press("Escape");
    await page.goto(URL_BASE + "#outline");
    await settled(page, "outline");
    assert.ok(await page.locator("#btn-notes").isDisabled());
    await context.close();
  });

  test("Reset and re-entry restore the starting equation without touching saved answers", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q01", "C");
    const before = (await saved(page)).checks;
    await page.goto(URL_BASE + "#w09-c04");
    await role(page, "w09-c04", "r-2").click();
    const band = page.locator("section#w09-c04 .equation-band");
    assert.match(await band.innerText(), /0\.811/);
    await page.locator("section#w09-c04 [data-reset]").click();
    assert.doesNotMatch(await band.innerText(), /0\.811/);
    await role(page, "w09-c04", "r-2").click();
    await page.click("#nav-next");
    await settled(page, "w09-c13");
    await page.click("#nav-prev");
    await settled(page, "w09-c04");
    assert.doesNotMatch(await band.innerText(), /0\.811/);
    assert.deepEqual((await saved(page)).checks, before);
    await context.close();
  });

  test("the outline groups each week into Learn, Recap and Practice and numbers each lesson once", async () => {
    const { page, context } = await open();
    const week = page.locator("#route-chapter");
    assert.equal(await week.locator('a[href="#w09-c01"]').textContent(), "A labeled report has inputs and an outcome");
    const numbers = await week.locator(".lesson-list .lesson-number").allTextContents();
    assert.deepEqual(numbers, WEEK9_LESSONS.map((_, i) => String(i + 1)));
    assert.deepEqual(await week.locator(".lesson-list a").evaluateAll((links) => links.map((link) => link.hash)),
      WEEK9_LESSONS.map((id) => `#${id}`));
    for (const g of ["Learn the ideas", "Connect what you learned", "Practice this week"]) assert.match(await week.innerText(), new RegExp(g));
    await context.close();
  });

  test("Terms lists every entry as readable rows with all fields", async () => {
    const { page, context } = await open("#w09-c03");
    await page.click("#btn-terms");
    const terms = page.locator("#dlg-terms .term");
    assert.equal(await terms.count(), 17);
    const first = await terms.first().innerText();
    for (const s of ["decision tree", "ต้นไม้ตัดสินใจ", "โมเดลที่ถามคำถามทีละข้อ"]) assert.ok(first.includes(s), s);
    assert.equal(await terms.first().locator("a").getAttribute("href"), "#w09-c02");
    await context.close();
  });

  test("on a phone, More opens Terms and Sources, and focus returns to More", async () => {
    const { page, context } = await open("#w09-c03", { viewport: PHONE });
    assert.ok(!(await page.locator("#btn-terms").isVisible()));
    await page.click("#btn-more");
    assert.ok(await page.locator("#dlg-tools").isVisible());
    await page.click('#dlg-tools [data-tool="terms"]');
    assert.ok(await shown(page.locator("#dlg-terms")));
    assert.ok(!(await page.locator("#dlg-tools").isVisible()));
    await page.keyboard.press("Escape");
    assert.equal(await page.evaluate(() => document.activeElement.id), "btn-more");
    await context.close();
  });

  test("the phone footer fits: a short location and Next stay on screen", async () => {
    const { page, context } = await open("#w09-c04", { viewport: PHONE });
    assert.equal(await page.locator("#where").innerText(), "4 / 19");
    const next = await page.locator("#nav-next").boundingBox();
    assert.ok(next.x + next.width <= PHONE.width, `Next ends at ${next.x + next.width}`);
    await context.close();
  });
});

/* Each lesson's main action, used to reach its revealed state. */
const REVEAL = {
  "w09-c01": ["separate"], "w09-c02": ["show-path"], "w09-c03": ["run-all"], "w09-c04": ["r-4"],
  "w09-c13": ["reveal-solution"],
  "w09-c05": ["split-flag", "sort"], "w09-c06": ["weighted"], "w09-c07": ["subtract"], "w09-c08": ["expand"],
  "w09-c09": ["split-info", "route-e"], "w09-c10": ["p-25"], "w09-c14": ["reveal-solution"], "w09-c15": ["reveal-solution"],
  "w09-c11": ["reveal", "post"], "w09-c12": ["show-all"], "w09-c16": ["reveal-score"],
  "w09-c17": ["best-split", "apply-split"], "w09-c18": ["step-path", "step-path", "step-path"],
  "w09-c19": ["reveal-validation"],
};
const band = (page, id) => page.locator(`section#${id} .equation-band`).innerText();

describe("week 9 worked-example lessons", () => {
  test("every lesson fits the stage with readable labels, before and after its reveal", async () => {
    const { page, context, errors } = await open();
    for (const [id, actions] of Object.entries(REVEAL)) {
      await page.goto(URL_BASE + "#" + id);
      await settled(page, id);
      assert.equal(await page.locator(`section#${id} .panel`).count(), 0, `${id} still has a side panel`);
      await assertStacked(page, id);
      for (const r of actions) await role(page, id, r).click();
      await assertStacked(page, id);
      const min = await minSvgText(page, id);
      assert.ok(min === Infinity || min >= 31.5, `${id}: smallest diagram label ${min.toFixed(1)} px`);
      await page.click("#btn-notes");
      assert.match(await page.locator("#dlg-notes").innerText(), /Text version/, `${id} notes keep the Text version`);
      await page.keyboard.press("Escape");
    }
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("c01 band names the inputs and the label", async () => {
    const { page, context } = await open("#w09-c01");
    await role(page, "w09-c01", "separate").click();
    assert.match(await band(page, "w09-c01"), /Inputs.*Flagged.*Morning.*Label.*Outcome/s);
    await context.close();
  });

  test("c02 traces No, No to Routine at 5 and No, Yes to Recheck at 6", async () => {
    const { page, context } = await open("#w09-c02");
    await role(page, "w09-c02", "show-path").click();
    assert.match(await band(page, "w09-c02"), /No.*No.*Routine/s);
    await role(page, "w09-c02", "reading-up").click();
    await role(page, "w09-c02", "show-path").click();
    assert.match(await band(page, "w09-c02"), /No.*Yes.*Recheck/s);
    await context.close();
  });

  test("c03 sums 4 tests for Tree 1 and 8 for Tree 2", async () => {
    const { page, context } = await open("#w09-c03");
    await role(page, "w09-c03", "run-all").click();
    assert.match(await band(page, "w09-c03"), /1 \+ 1 \+ 1 \+ 1 = 4.*2 \+ 2 \+ 2 \+ 2 = 8/s);
    await context.close();
  });

  test("c04 gives 0, 0.811, 1, 0.811 and 0 bits for 0 to 8 Recheck", async () => {
    const { page, context } = await open("#w09-c04");
    const want = { 0: /= 0 bits/, 2: /≈ 0\.811 bits/, 4: /= 1 bit/, 6: /≈ 0\.811 bits/, 8: /= 0 bits/ };
    for (const [r, re] of Object.entries(want)) {
      await role(page, "w09-c04", `r-${r}`).click();
      assert.match(await band(page, "w09-c04"), re, `r=${r}`);
    }
    await context.close();
  });

  test("c05 band shows the children's entropies for each split", async () => {
    const { page, context } = await open("#w09-c05");
    await role(page, "w09-c05", "split-flag").click();
    await role(page, "w09-c05", "sort").click();
    assert.match(await band(page, "w09-c05"), /\{A, B\}.*H = 0.*\{C, D\}.*H = 0/s);
    await role(page, "w09-c05", "split-morning").click();
    await role(page, "w09-c05", "sort").click();
    assert.match(await band(page, "w09-c05"), /\{A, C\}.*H = 1.*\{B, D\}.*H = 1/s);
    await context.close();
  });

  test("c06 labels the equal average incorrect and weights to 0.689", async () => {
    const { page, context } = await open("#w09-c06");
    const b0 = await band(page, "w09-c06");
    assert.match(b0, /0\.459/);
    assert.match(b0, /incorrect/i);
    await role(page, "w09-c06", "weighted").click();
    assert.match(await band(page, "w09-c06"), /2\/8.*0.*6\/8.*0\.9183.*0\.689/s);
    await context.close();
  });

  test("c07 subtracts on each parent: 1, 0 and 0.311", async () => {
    const { page, context } = await open("#w09-c07");
    await role(page, "w09-c07", "subtract").click();
    assert.match(await band(page, "w09-c07"), /1 − 0 = 1.*1 − 1 = 0.*1 − 0\.689 ≈ 0\.311/s);
    await context.close();
  });

  test("c08 band explains the majority leaf, 4 of 6", async () => {
    const { page, context } = await open("#w09-c08");
    await role(page, "w09-c08", "stop").click();
    assert.match(await band(page, "w09-c08"), /Routine.*4 of 6/s);
    await context.close();
  });

  test("c09 band divides gain by split information", async () => {
    const { page, context } = await open("#w09-c09");
    await role(page, "w09-c09", "split-info").click();
    assert.match(await band(page, "w09-c09"), /1 ÷ 1 = 1.*1 ÷ 2 = ½/s);
    await context.close();
  });

  test("c10 band works both scores at 25%", async () => {
    const { page, context } = await open("#w09-c10");
    await role(page, "w09-c10", "p-25").click();
    const b = await band(page, "w09-c10");
    assert.match(b, /0\.375/);
    assert.match(b, /0\.811/);
    await context.close();
  });

  test("c11 band compares 70%, 85% and 65% after the reveal", async () => {
    const { page, context } = await open("#w09-c11");
    await role(page, "w09-c11", "reveal").click();
    assert.match(await band(page, "w09-c11"), /70%.*85%.*65%/s);
    await context.close();
  });

  test("c12 band traces the latest input", async () => {
    const { page, context } = await open("#w09-c12");
    await role(page, "w09-c12", "next-input").click();
    await role(page, "w09-c12", "next-input").click();
    assert.match(await band(page, "w09-c12"), /\(False, 5\).*Routine/s);
    await context.close();
  });

  test("the title and recap keep their actions and end above the footer", async () => {
    const { page, context } = await open("#w09-title");
    const foot = await page.locator(".navbar").boundingBox();
    for (const id of ["w09-title", "w09-summary"]) {
      await page.goto(URL_BASE + "#" + id);
      await settled(page, id);
      const ctl = await page.locator(`section#${id} .controls`).boundingBox();
      assert.ok(ctl.y + ctl.height <= foot.y + 1, `${id} controls overlap the footer`);
    }
    assert.equal(await page.locator('section#w09-summary a.btn.primary').getAttribute("href"), "#w09-q01");
    await context.close();
  });
});

describe("week 9 tree lab and calculation practice", () => {
  test("gain ledger links to the source examples after lesson insertion", async () => {
    const { page, context } = await open("#w09-c07");
    try {
      const examples = page.locator("#w09-c07 .fig-body a");
      assert.deepEqual(await examples.evaluateAll((links) => links.map((link) => link.hash)), ["#w09-c05", "#w09-c06"]);
      await examples.last().click();
      await settled(page, "w09-c06");
    } finally { await context.close(); }
  });

  test("new lessons keep old links and saved checks and lead into Week 10", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      await page.addInitScript(() => localStorage.setItem("deck-2100201-v1", JSON.stringify({
        v: 1, last: "w09-c10", checks: { "w09-q06": { first: "A", latest: "A", correct: true, marked: true } },
      })));
      const deck = new URL("../dist/deck.html", import.meta.url).href;
      await page.goto(deck + "#w09-c04");
      await settled(page, "w09-c04");
      for (const target of WEEK9_LESSONS.slice(4).concat("w09-summary")) {
        await page.click("#nav-next");
        await settled(page, target);
      }
      await page.evaluate(() => { location.hash = "w09-q06"; });
      await settled(page, "w09-q06");
      const question = card(page, "w09-q06");
      assert.equal(await question.getAttribute("lang"), "th");
      assert.ok(await question.locator('input[value="A"]').isChecked());
      assert.match(await page.locator("#w09-q06 .check-result").innerText(), /ถูกต้อง/);
      await page.locator("#w09-q06 .lang-toggle").click();
      assert.equal(await question.getAttribute("lang"), "en");
      await role(page, "w09-q06", "revisit").click();
      await settled(page, "w09-c10");
      await page.evaluate(() => { location.hash = "w09-q07"; });
      await settled(page, "w09-q07");
      await role(page, "w09-q07", "nav-results").click();
      const results = page.locator("#w09-q07 .end-panel");
      assert.ok(await shown(results));
      await results.locator('a[href="#w10-title"]').click();
      await settled(page, "w10-title");
    } finally { await context.close(); }
  });

  test("entropy practice accepts rounding and reveals the count-to-log steps", async () => {
    const id = "w09-c13";
    const { page, context } = await open(`#${id}`);
    try {
      const answer = role(page, id, "answer");
      await answer.fill("0.811");
      await answer.press("ArrowRight");
      assert.equal(await hashOf(page), `#${id}`);
      await role(page, id, "check-work").press("Enter");
      assert.match(await caption(page, id), /correct/i);
      await role(page, id, "steps").click();
      assert.match(await band(page, id), /proportions/i);
      await role(page, id, "steps").click();
      assert.match(await page.locator(`#${id} .fig-body`).innerText(), /−0\.25 × \(-2\) = 0\.5/);
      await role(page, id, "preset-pure").click();
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /0 bits/);
      assert.match(await page.locator(`#${id} .fig-body`).innerText(), /zero contribution/);
      await role(page, id, "preset-three").click();
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /1\.5 bits/);
      await page.locator(`#${id} [data-reset]`).click();
      assert.equal(await answer.inputValue(), "");
      assert.equal(await role(page, id, "preset-binary").getAttribute("aria-pressed"), "true");
    } finally { await context.close(); }
  });

  test("Gini practice distinguishes the squared sum from the impurity", async () => {
    const id = "w09-c14";
    const { page, context } = await open(`#${id}`);
    try {
      await role(page, id, "preset-fresh").click();
      const answer = role(page, id, "answer");
      await role(page, id, "check-work").click();
      assert.match(await caption(page, id), /enter/i);
      await answer.fill("0.53125");
      await role(page, id, "check-work").click();
      assert.match(await caption(page, id), /subtract/i);
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /0\.469/);
      await role(page, id, "preset-three").click();
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /0\.625/);
    } finally { await context.close(); }
  });

  test("split practice weights unequal children and separates practice from check scores", async () => {
    const id = "w09-c15";
    const { page, context } = await open(`#${id}`);
    try {
      const checksBefore = (await saved(page))?.checks;
      await role(page, id, "answer-a").fill("0.5");
      await role(page, id, "answer-b").fill("0.803");
      await role(page, id, "pick-a").click();
      await role(page, id, "check-work").click();
      assert.match(await caption(page, id), /size|weight/i);
      await role(page, id, "split-steps").click();
      assert.match(await band(page, id), /Parent entropy.*0\.918.*bits/);
      const remainder = page.locator(`#${id} td[data-column="Remainder"]`).first();
      assert.equal(await remainder.textContent(), "—");
      await role(page, id, "split-steps").click();
      assert.match(await band(page, id), /0\.667/);
      assert.equal(await page.locator(`#${id} td[data-column="Information gain"]`).first().textContent(), "—");
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /0\.252/);
      await role(page, id, "criterion-gini").click();
      assert.equal(await role(page, id, "answer-a").inputValue(), "");
      assert.equal(await remainder.textContent(), "—");
      await role(page, id, "answer-a").fill("0.333");
      await role(page, id, "answer-b").fill("0.370");
      await role(page, id, "pick-a").click();
      await role(page, id, "check-work").click();
      assert.match(await caption(page, id), /correct/i);
      await role(page, id, "reveal-solution").click();
      assert.match(await band(page, id), /0\.444444 − 0\.333333 ≈ 0\.111/);
      assert.deepEqual((await saved(page))?.checks, checksBefore);
    } finally { await context.close(); }
  });

  test("a legal threshold is keyboard-selectable and reroutes all 48 reports", async () => {
    const id = "w09-c16";
    const { page, context } = await open(`#${id}`);
    try {
      const plot = page.locator(`#${id} svg`);
      assert.equal(await plot.locator("[data-report]").count(), 48);
      await role(page, id, "reveal-score").click();
      assert.match(await band(page, id), /0\.147/);
      assert.match(await page.locator(`#${id} .working-input`).innerText(), /4 R.*20 U/s);
      await role(page, id, "threshold-next").press("Enter");
      assert.match(await page.locator(`#${id} .working-input`).innerText(), /6\.5/);
      await role(page, id, "reveal-score").click();
      assert.match(await band(page, id), /0\.141/);
      await role(page, id, "criterion-entropy").click();
      await role(page, id, "reveal-score").click();
      assert.match(await band(page, id), /0\.216.*bits/);
    } finally { await context.close(); }
  });

  test("tree growth scores the selected subset, preserves siblings and can undo", async () => {
    const id = "w09-c17";
    const { page, context } = await open(`#${id}`);
    try {
      await role(page, id, "split-candidate").selectOption("reading:6.5");
      await role(page, id, "apply-split").click();
      const left = role(page, id, "node-L");
      const right = role(page, id, "node-R");
      assert.match(await left.innerText(), /8 R.*24 U/s);
      assert.match(await right.innerText(), /13 R.*3 U/s);
      await left.press("Enter");
      assert.match(await left.getAttribute("aria-label"), /Depth 1, path Yes/);
      assert.match(await right.getAttribute("aria-label"), /Depth 1, path No/);
      assert.match(await page.locator(`#${id} .working-input`).innerText(), /32 training reports/);
      assert.equal(await role(page, id, "split-candidate").locator('option[value="reading:8"]').count(), 0);
      await role(page, id, "best-split").click();
      await role(page, id, "apply-split").click();
      assert.ok(await role(page, id, "node-LL").isVisible());
      assert.match(await right.innerText(), /13 R.*3 U/s);
      await role(page, id, "undo-split").click();
      assert.ok(!(await role(page, id, "node-LL").isVisible()));
      assert.equal(await left.getAttribute("aria-pressed"), "true");
      await role(page, id, "undo-split").click();
      await role(page, id, "best-split").click();
      await role(page, id, "apply-split").click();
      await left.click();
      await role(page, id, "best-split").click();
      await role(page, id, "apply-split").click();
      await role(page, id, "node-LL").click();
      assert.ok(await role(page, id, "apply-split").isDisabled());
      assert.match(await caption(page, id), /pure/i);
      await role(page, id, "node-LR").click();
      assert.ok(await role(page, id, "split-candidate").locator('option[value="flag"]').isDisabled());
      await role(page, id, "best-split").click();
      await role(page, id, "apply-split").click();
      await role(page, id, "node-LRL").click();
      assert.ok(await role(page, id, "apply-split").isDisabled());
      assert.match(await caption(page, id), /depth cap/i);
    } finally { await context.close(); }
  });

  test("the fitted tree traces equality and reveals a held-out mistake after the path", async () => {
    const id = "w09-c18";
    const { page, context } = await open(`#${id}`);
    try {
      await role(page, id, "predict-r").click();
      await role(page, id, "step-path").click();
      assert.match(await band(page, id), /5\.5 ≤ 5\.5/);
      for (let step = 0; step < 2; step++) await role(page, id, "step-path").click();
      assert.match(await band(page, id), /4 R.*2 U.*Recheck/s);
      await role(page, id, "report").selectOption("V21");
      assert.match(await page.locator(`#${id} .working-input`).innerText(), /label hidden/i);
      assert.ok(await role(page, id, "reveal-label").isDisabled());
      for (let step = 0; step < 3; step++) await role(page, id, "step-path").click();
      assert.match(await band(page, id), /1 R.*5 U.*Routine/s);
      await role(page, id, "reveal-label").click();
      assert.match(await caption(page, id), /Recheck.*misclassified/i);
    } finally { await context.close(); }
  });

  test("validation compares the same held-out reports and exposes the deeper tie", async () => {
    const id = "w09-c19";
    const { page, context } = await open(`#${id}`);
    try {
      assert.doesNotMatch(await page.locator(`#${id} .fig-body`).innerText(), /22\/24/);
      await role(page, id, "depth-3").click();
      await role(page, id, "reveal-validation").click();
      const scores = await page.locator(`#${id} table tbody tr`).allTextContents();
      for (const [index, train, valid] of [[0, 37, 20], [1, 37, 18], [2, 43, 22], [3, 45, 21]]) {
        assert.match(scores[index], new RegExp(`${train}/48.*${valid}/24`));
      }
      await role(page, id, "inspect-report").click();
      assert.match(await page.locator(`#${id} .working-input`).innerText(), /V14.*Recheck.*1 R.*1 U.*Routine/s);
    } finally { await context.close(); }
  });
});

describe("readable questions and results", () => {
  async function assertCardFits(page, qid) {
    const prompt = await page.locator(`section#${qid} .prompt`).boundingBox();
    const choices = await page.locator(`section#${qid} .choices`).boundingBox();
    const actions = await page.locator(`section#${qid} .question-actions`).boundingBox();
    const coach = await page.locator(`section#${qid} .coach`).boundingBox();
    assert.ok(prompt.width <= 900, `${qid}: prompt is ${prompt.width}px wide`);
    assert.ok(choices.y >= prompt.y + prompt.height - 1 && actions.y >= choices.y + choices.height - 1, `${qid}: prompt, choices, actions are not stacked`);
    assert.ok(coach.x >= prompt.x + prompt.width, `${qid}: the companion sits beside the question`);
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(sw <= cw, `${qid}: horizontal scroll`);
  }

  test("the longest Thai question keeps a readable column beside its companion, before and after checking", async () => {
    const { page, context } = await open("#w09-q04");
    await assertCardFits(page, "w09-q04");
    await page.locator('section#w09-q04 input[value="A"]').check();
    await page.locator('section#w09-q04 [data-role="check"]').click();
    await assertCardFits(page, "w09-q04");
    await context.close();
  });

  test("a checked question shows its localized feedback in the companion, with focus on the result", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q04", "A");
    const dlg = await explanation(page, "w09-q04");
    assert.equal(await card(page, "w09-q04").getAttribute("lang"), "th");
    for (const sel of [".check-result", ".check-chosen", ".check-why"]) assert.ok(await dlg.locator(sel).isVisible(), sel);
    assert.equal(await page.evaluate(() => document.activeElement.id), "w09-q04-result");
    await page.locator("section#w09-q04 .lang-toggle").click();
    const en = await explanation(page, "w09-q04");
    assert.match(await en.locator(".check-chosen").innerText(), /averages the two children equally/);
    await context.close();
  });

  test("with nothing answered, the results explain there is nothing to review", async () => {
    const { page, context } = await open("#w09-q07");
    await page.locator('section#w09-q07 [data-role="nav-results"]').click();
    const panel = page.locator("section#w09-q07 .end-panel");
    assert.ok(await shown(panel));
    const count = (k) => panel.locator(`[data-count="${k}"]`).innerText();
    assert.deepEqual([await count("correct"), await count("answered"), await count("unanswered"), await count("marked")], ["0", "0", "7", "0"]);
    await panel.locator('[data-role="review-marked"]').click();
    assert.match(await panel.locator(".result-note").innerText(), /Nothing is marked for review/);
    assert.equal(await panel.locator(".result-group li").count(), 7);
    await context.close();
  });

  test("a reload restores the saved answer and result", async () => {
    const { page, context } = await open();
    await answer(page, "w09-q01", "C");
    await page.reload();
    const region = card(page, "w09-q01");
    assert.ok(await shown(region));
    assert.ok(await region.locator('input[value="C"]').isChecked());
    assert.match(await region.locator(".check-result").innerText(), /ถูกต้อง/);
    assert.equal(await region.getAttribute("lang"), "th");
    await context.close();
  });
});

describe("phone reading and accessibility", () => {
  const SCREENS = ["outline", "w09-title", ...Object.keys(REVEAL), "w09-summary", "w09-q01", "w09-q04", "w09-q07"];

  async function phoneChecks(page, id, vw) {
    const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    assert.ok(sw <= cw, `${id} @${vw}: scrollWidth ${sw} > ${cw}`);
    const small = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll("#slides > section:not([hidden]) :is(.btn, .tool, .report-btn, .choice, .button), .navbar :is(.tool, .navbtn)").forEach((n) => {
        const r = n.getBoundingClientRect();
        if (r.width && r.height && getComputedStyle(n).visibility !== "hidden" && (r.width < 43.5 || r.height < 43.5)) out.push(`${n.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
      });
      return out;
    });
    assert.deepEqual(small, [], `${id} @${vw}: small touch targets`);
    const min = await minSvgText(page, id);
    assert.ok(min === Infinity || min >= 21.5, `${id} @${vw}: smallest diagram label ${min.toFixed(1)}px`);
    const clear = await page.evaluate(() => {
      if (document.getElementById("app").classList.contains("is-page")) return null; // study pages scroll without a fixed footer
      window.scrollTo(0, document.documentElement.scrollHeight);
      const sec = document.querySelector("#slides > section:not([hidden])");
      const kids = [...sec.querySelectorAll(":scope > *")].filter((n) => n.getClientRects().length);
      const last = kids.at(-1).getBoundingClientRect();
      return [last.bottom, document.querySelector(".navbar").getBoundingClientRect().top];
    });
    assert.ok(!clear || clear[0] <= clear[1] + 1, `${id} @${vw}: last content ends at ${clear && clear[0]}, nav starts at ${clear && clear[1]}`);
  }

  for (const vp of [{ width: 390, height: 844 }, { width: 360, height: 800 }]) {
    test(`every screen reflows for a ${vp.width} px phone, before and after its reveal`, async () => {
      const { page, context, errors } = await open("", { viewport: vp });
      for (const id of SCREENS) {
        await page.goto(URL_BASE + "#" + id);
        await settled(page, id);
        await phoneChecks(page, id, vp.width);
        if (REVEAL[id]) {
          for (const r of REVEAL[id]) await role(page, id, r).click();
          await phoneChecks(page, id, vp.width);
        }
        if (id === "w09-q07") {
          await page.locator('section#w09-q07 [data-role="nav-results"]').click();
          await shown(page.locator("section#w09-q07 .end-panel"));
          await phoneChecks(page, "w09-q07 results", vp.width);
        }
      }
      assert.deepEqual(errors, []);
      await context.close();
    });
  }

  test("a resize keeps each widget's state and redraws its figure", async () => {
    const { page, context } = await open("#w09-c04");
    await role(page, "w09-c04", "r-2").click();
    for (const vp of [PHONE, WIDE]) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(150);
      assert.match(await band(page, "w09-c04"), /0\.811/);
      assert.match(await caption(page, "w09-c04"), /0\.811/);
    }
    await page.goto(URL_BASE + "#w09-c02");
    await role(page, "w09-c02", "reading-up").click();
    await role(page, "w09-c02", "show-path").click();
    await page.setViewportSize(PHONE);
    await page.waitForTimeout(150);
    assert.match(await band(page, "w09-c02"), /No.*Yes.*Recheck/s);
    assert.equal(await page.locator("section#w09-c02 .node.is-current").count(), 1);
    await page.goto(URL_BASE + "#w09-c11");
    await role(page, "w09-c11", "reveal").click();
    await page.setViewportSize(WIDE);
    await page.waitForTimeout(150);
    assert.match(await band(page, "w09-c11"), /85%/);
    assert.ok(await role(page, "w09-c11", "reveal").isDisabled());
    await context.close();
  });

  test("portrait screens reflow and laptop screens keep the stage", async () => {
    for (const [vp, fixed] of [[{ width: 900, height: 1200 }, true], [{ width: 1366, height: 768 }, false]]) {
      const { page, context } = await open("#w09-c04", { viewport: vp });
      const pos = await page.locator(".navbar").evaluate((n) => getComputedStyle(n).position);
      assert.equal(pos === "fixed", fixed, `${vp.width}x${vp.height}: navbar position ${pos}`);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      assert.ok(sw <= cw);
      await context.close();
    }
  });

  test("disabled and pressed buttons keep readable colors", async () => {
    const { page, context } = await open("#w09-c07");
    const subtract = role(page, "w09-c07", "subtract");
    await subtract.click();
    await subtract.hover({ force: true });
    const [fg, bg] = await subtract.evaluate((n) => [getComputedStyle(n).color, getComputedStyle(n).backgroundColor]);
    assert.equal(fg, "rgb(255, 255, 255)");
    assert.equal(bg, "rgb(185, 176, 218)");
    await page.goto(URL_BASE + "#w09-c01");
    await role(page, "w09-c01", "separate").click();
    assert.equal(await role(page, "w09-c01", "separate").evaluate((n) => getComputedStyle(n).color), "rgb(41, 40, 72)");
    await context.close();
  });

  test("Notes and the explanation read to the bottom on a phone", async () => {
    const { page, context } = await open("#w09-c06", { viewport: PHONE });
    await page.click("#btn-notes");
    const notes = page.locator("#dlg-notes");
    await notes.locator("p").last().scrollIntoViewIfNeeded();
    assert.ok(await notes.locator("p").last().isVisible());
    const nb = await notes.boundingBox();
    assert.ok(nb.y >= 0 && nb.y + nb.height <= PHONE.height + 1, "notes sheet fits the screen");
    await page.keyboard.press("Escape");
    await answer(page, "w09-q04", "A");
    const dlg = await explanation(page, "w09-q04");
    await dlg.locator(".check-why").scrollIntoViewIfNeeded();
    assert.ok(await dlg.locator(".check-why").isVisible());
    await context.close();
  });
});

const WEEK10_LESSONS = [1, 2, 3, 13, 14, 5, 4, 6, 7, 8, 9, 10, 11, 15, 12].map((n) => "w10-c" + String(n).padStart(2, "0"));

describe("built files", () => {
  test("every week file and deck.html open offline with every route and question", async () => {
    const weekFiles = readdirSync(fileURLToPath(new URL("../dist/", import.meta.url))).filter((f) => /^week-\d\d\.html$/.test(f)).sort();
    assert.ok(weekFiles.includes("week-09.html") && weekFiles.includes("week-11.html"), weekFiles.join(", "));
    for (const name of [...weekFiles, "deck.html"]) {
      const context = await browser.newContext({ viewport: WIDE });
      const page = await context.newPage();
      const external = [];
      page.on("request", (r) => { if (!/^(file|data|about):/.test(r.url())) external.push(r.url()); });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(new URL(`../dist/${name}`, import.meta.url).href + "#outline");
      const [ids, weeks, mocks] = await page.evaluate(() => {
        const data = JSON.parse(document.getElementById("deck-data").textContent);
        return [
          [...document.querySelectorAll("#slides > section")].map((s) => s.id),
          data.course.filter((c) => c.built).map((c) => c.week),
          data.mocks.map((m) => m.id),
        ];
      });
      const pad = (n) => String(n).padStart(2, "0");
      const lessons = (w) => ({ 9: WEEK9_LESSONS, 10: WEEK10_LESSONS })[w]
        ?? Array.from({ length: 12 }, (_, i) => `w${pad(w)}-c${pad(i + 1)}`);
      const screens = (w) => [`w${pad(w)}-title`, ...lessons(w), `w${pad(w)}-summary`, ...Array.from({ length: 7 }, (_, i) => `w${pad(w)}-q${pad(i + 1)}`)];
      const mockScreens = (m) => [`${m}-title`, ...Array.from({ length: 50 }, (_, i) => `${m}-q${pad(i + 1)}`), `${m}-results`];
      assert.deepEqual(ids, ["outline", ...weeks.flatMap(screens), ...mocks.flatMap(mockScreens)], name);
      if (name === "week-09.html") assert.equal(ids.length, 29);
      if (name === "deck.html") assert.deepEqual(mocks, ["m1", "m2"], "deck.html holds both mock exams");
      if (name === "deck.html") assert.equal(ids.length, 137 + 2 * 52);
      if (name === "deck.html") assert.deepEqual(weeks.map(pad).map((w) => `week-${w}.html`), weekFiles, "deck.html holds every built week");
      const lastCheck = `w${pad(weeks.at(-1))}-q07`;
      await page.goto(new URL(`../dist/${name}`, import.meta.url).href + "#" + lastCheck);
      assert.equal(await page.locator(`section#${lastCheck} input[type=radio]`).count(), 4);
      assert.deepEqual(external, [], `${name} requested ${external.join(", ")}`);
      assert.deepEqual(errors, []);
      await context.close();
    }
  });
});

describe("week 8 worked examples", () => {
  const file = new URL("../dist/week-08.html", import.meta.url);
  const cases = [
    ["01", "1,000", [["show-prior", "10/1,000 = 1%"]]],
    ["02", "8", [["within-rechecks", "8/10 = 80%"], ["within-flagged", "8/107 ≈ 7.5%"]]],
    ["03", "likelihood × prior / probability of a flag", [["open-routes", "0.80 × 0.01 / 0.107"], ["open-routes", "0.075"]]],
    ["04", "8/107 ≈ 7.5%", [["prior-10", "80/170 ≈ 47.1%"], ["prior-1", "8/107 ≈ 7.5%"]]],
    ["05", "8 labeled reports", [["group-by-class", "4/8 each"], ["show-flag-rates", "Recheck 2/4 · Routine 1/4"]]],
    ["06", "1/2", [["apply-flag", "Recheck: 1/2 × 1/2 = 1/4 · Routine: 1/2 × 1/4 = 1/8"], ["apply-odor", "Recheck: 1/4 × 3/4 = 3/16 · Routine: 1/8 × 1/4 = 1/32"]]],
    ["07", "7/32", [["normalize", "Recheck 6/7 · Routine 1/7"], ["normalize", "7/32"]]],
    ["08", "80%", [["duplicate", "P(Recheck given both flags) = 0.64 ÷ (0.64 + 0.04) ≈ 94.1%"], ["duplicate", "80%"]]],
    ["09", "[0,0,0]", [["token-0", "[1,0,0]"], ["token-1", "[1,1,0]"], ["token-2", "[2,1,0]"], ["token-3", "[0,0,1]"], ["token-4", "[0,1,1]"]]],
    ["10", "[2,1,0]", [["reorder", "[2,1,0]"], ["repeat-leak", "[2,2,0]"]]],
    ["11", "0/4 = 0", [["smooth", "1/7"], ["smooth", "0/4 = 0"]]],
    ["12", "Training vocabulary", [["advance", "[0,1,1]"], ["advance", "[0,1,1.405]"], ["advance", "Filter service"]]],
  ];

  test("all lessons reveal the storyboard values and reset at desktop size", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto(file.href + "#w08-title");
      await settled(page, "w08-title");
      assert.equal(await page.locator("#w08-title [data-sample]").count(), 107);
      assert.equal(await page.locator("#w08-title [data-recheck]").count(), 8);
      for (const [number, initial, actions] of cases) {
        const id = "w08-c" + number;
        await page.evaluate((id) => { location.hash = id; }, id);
        await settled(page, id);
        const slide = page.locator("#" + id);
        const equation = slide.locator(".equation-band");
        const initialText = await equation.innerText();
        const initialFigure = await slide.locator(".fig-body").innerHTML();
        assert.ok(initialText.includes(initial), id + " initial equation: " + initialText);
        for (const [role, result] of actions) {
          const button = slide.locator('[data-role="' + role + '"]');
          await button.focus();
          await button.press("Enter");
          const text = await equation.innerText();
          assert.ok(text.includes(result), id + " after " + role + ": " + text);
        }
        const caption = await slide.locator(".caption").boundingBox();
        const footer = await page.locator(".navbar").boundingBox();
        assert.ok(caption.y + caption.height <= footer.y, id + " caption overlaps the footer");
        await slide.locator("[data-reset]").click();
        assert.equal(await equation.innerText(), initialText, id + " reset equation");
        assert.equal(await slide.locator(".fig-body").innerHTML(), initialFigure, id + " reset figure");
      }
      await page.evaluate(() => { location.hash = "w08-summary"; });
      await settled(page, "w08-summary");
      await page.getByRole("link", { name: "Start check" }).click();
      await settled(page, "w08-q01");
      const checks = page.locator("#w08-q01");
      assert.equal(await checks.locator("input[type=radio]").count(), 4);
      assert.match(await checks.innerText(), /ตัวอย่าง/);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });

  test("all seven checks and the glossary work from both offline files", async () => {
    for (const url of [file, new URL("../dist/deck.html", import.meta.url)]) {
      const context = await browser.newContext({ viewport: WIDE, offline: true });
      try {
        const page = await context.newPage();
        await page.goto(url.href + "#w08-summary");
        await settled(page, "w08-summary");
        await page.click("#btn-terms");
        const terms = page.locator("#dlg-terms .term");
        assert.equal(await terms.count(), 15);
        assert.equal(await terms.filter({ hasText: "posterior probability" }).locator("a").getAttribute("href"), "#w08-c02");
        await page.keyboard.press("Escape");
        for (const [index, correct] of [..."CADBADC"].entries()) {
          const id = "w08-q0" + (index + 1);
          await page.evaluate((id) => { location.hash = id; }, id);
          await settled(page, id);
          const region = card(page, id);
          assert.equal(await region.getAttribute("lang"), "th");
          assert.match(await region.locator(".prompt").innerText(), /[ก-๙]/);
          assert.equal(await region.locator("input[type=radio]").count(), 4);
          await region.locator('.lang-toggle').click();
          assert.equal(await region.getAttribute("lang"), "en");
          await region.locator('input[value="' + correct + '"]').check();
          await region.locator('[data-role="check"]').click();
          assert.match(await region.locator(".check-result").innerText(), /Correct/);
          await page.keyboard.press("Escape");
        }
        await card(page, "w08-q07").locator('[data-role="revisit"]').click();
        await settled(page, "w08-c11");
        await page.click("#back-to-check");
        await settled(page, "w08-q07");
        assert.ok(await card(page, "w08-q07").locator('input[value="C"]').isChecked());
      } finally {
        await context.close();
      }
    }
  });
});


describe("week 10 worked examples", () => {
  const file = new URL("../dist/week-10.html", import.meta.url);

  test("checks, glossary and secondary review links work from both offline files", async () => {
    for (const url of [file, new URL("../dist/deck.html", import.meta.url)]) {
      const context = await browser.newContext({ viewport: WIDE, offline: true });
      try {
        const page = await context.newPage();
        await page.goto(url.href + "#w10-summary");
        await settled(page, "w10-summary");
        await page.click("#btn-terms");
        assert.ok(await page.locator("#dlg-terms .term").filter({ hasText: "perplexity" }).count());
        await page.keyboard.press("Escape");
        await page.getByRole("link", { name: "Start check" }).click();
        for (const [index, correct] of [..."CADBCAD"].entries()) {
          const id = "w10-q0" + (index + 1);
          await page.evaluate((id) => { location.hash = id; }, id);
          await settled(page, id);
          const region = card(page, id);
          assert.equal(await region.getAttribute("lang"), "th");
          assert.equal(await region.locator("input[type=radio]").count(), 4);
          await region.locator(".lang-toggle").click();
          assert.equal(await region.getAttribute("lang"), "en");
          await region.locator('input[value="' + correct + '"]').check();
          await region.locator('[data-role="check"]').click();
          assert.match(await region.locator(".check-result").innerText(), /Correct/);
        }
        const dialog = await explanation(page, "w10-q07");
        await dialog.locator('[data-role="related-review"]').click();
        await settled(page, "w10-c12");
        await page.click("#back-to-check");
        await settled(page, "w10-q07");
        assert.ok(await card(page, "w10-q07").locator('input[value="D"]').isChecked());
      } finally {
        await context.close();
      }
    }
  });

  test("walks all 15 new lessons offline with the original deep links and reset", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto(file.href + "#w10-title");
      await settled(page, "w10-title");
      await page.getByRole("link", { name: "Start week" }).click();
      const actions = [
        [["group-view", "cluster"], ["rename-groups", "Membership"], ["project-view", "coordinates"]],
        [["assign", "720"]],
        [["move-means", "Inertia"], ["assign", "changed"], ["next-iteration", "Inertia"]],
        [["move-means", "trial"]],
        [["start-2", "Start 2"], ["next-iteration", "Inertia"], ["run", "Inertia"]],
        [["data-stress", "480"]],
        [["standardize", "Standardized"]],
        [["link-complete", "Complete"], ["link-average", "Average"], ["merge-later", "merge"]],
        [["cut-three", "3 groups"], ["compare-kmeans", "K-Means"]],
        [["reveal-pcs", "PC1"]],
        [["reverse-axis", "Reversed"]],
        [],
        [["affinities", "affinity"]],
        [["seed-29", "29"], ["fragile-site", "overlap"]],
        [["job-tree", "Dendrogram"], ["job-pca", "PCA"], ["job-tsne", "t-SNE"]],
      ];
      for (const [index, id] of WEEK10_LESSONS.entries()) {
        await settled(page, id);
        const slide = page.locator("#" + id);
        assert.match(await page.locator("#where").innerText(), new RegExp("Content " + (index + 1) + " of 15"));
        const band = slide.locator(".equation-band");
        const initial = await band.innerText();
        for (const [role, result] of actions[index]) {
          const control = slide.locator('[data-role="' + role + '"]');
          await control.focus();
          await control.press("Enter");
          assert.ok((await band.innerText()).includes(result), id + " after " + role + ": " + await band.innerText());
        }
        const caption = await slide.locator(".caption").boundingBox();
        const footer = await page.locator(".navbar").boundingBox();
        assert.ok(caption.y + caption.height <= footer.y + 1, id + " overlaps the footer");
        await slide.locator("[data-reset]").click();
        assert.equal(await band.innerText(), initial, id);
        await page.click("#nav-next");
      }
      await settled(page, "w10-summary");
      assert.equal(await page.locator("#slides > section").count(), 25);
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });

  test("centroid drag keeps the sites fixed and an ordinary mean update cannot increase inertia", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      await page.goto(file.href + "#w10-c03");
      await settled(page, "w10-c03");
      const slide = page.locator("#w10-c03");
      const readout = slide.locator("[data-inertia]");
      const before = Number(await readout.getAttribute("data-inertia"));
      await slide.locator('[data-role="move-means"]').click();
      assert.ok(Number(await readout.getAttribute("data-inertia")) <= before + 1e-9);
      const ids = await slide.locator("canvas").first().getAttribute("data-point-count");
      assert.equal(ids, "720");
      const handle = slide.locator('[data-center="0"]');
      const start = await handle.boundingBox();
      await page.mouse.move(start.x + start.width / 2, start.y + start.height / 2);
      await page.mouse.down();
      await page.mouse.move(start.x + start.width / 2 + 35, start.y + start.height / 2 - 17, { steps: 6 });
      await page.mouse.up();
      const end = await handle.boundingBox();
      assert.ok(Math.abs(end.x - start.x) > 10, "the centroid handle moved");
      assert.equal(await slide.locator("canvas").first().getAttribute("data-point-count"), ids);
      const coordinate = slide.locator('[data-role="center-x"]');
      const trial = Number(await coordinate.inputValue());
      await coordinate.focus();
      await coordinate.press("ArrowUp");
      assert.ok(Number(await coordinate.inputValue()) > trial, "keyboard adjustment changes the same center");
    } finally {
      await context.close();
    }
  });

  test("the redesign keeps the old elbow link and restores a previous Week 10 result", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      await page.addInitScript(() => {
        localStorage.setItem("deck-2100201-v1", JSON.stringify({
          v: 1, last: "w10-c05", checks: { "w10-q04": { first: "B", latest: "B", correct: true, marked: true } },
        }));
      });
      await page.goto(file.href + "#outline");
      await page.locator('#outline a[href="#w10-c05"]').first().click();
      await settled(page, "w10-c05");
      assert.match(await page.locator("#w10-c05 .headline").innerText(), /elbow/);
      assert.match(await page.locator("#where").innerText(), /Content 6 of 15/);
      await page.evaluate(() => { location.hash = "w10-q04"; });
      await settled(page, "w10-q04");
      const previous = card(page, "w10-q04");
      assert.ok(await previous.locator('input[value="B"]').isChecked());
      assert.match(await previous.locator(".check-result").innerText(), /ถูกต้อง/);
      assert.equal(await previous.locator('[data-role="mark"]').getAttribute("aria-pressed"), "true");
    } finally {
      await context.close();
    }
  });

  test("PCA and t-SNE keep the selected site tied to one original sensor row", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      await page.goto(file.href + "#w10-c12");
      await settled(page, "w10-c12");
      const slide = page.locator("#w10-c12");
      const picker = slide.locator('[data-role="site"]');
      const target = await picker.evaluate((input) => input.list.options[6].value);
      await picker.fill(target);
      await picker.press("Enter");
      assert.equal(await slide.locator("[data-selected-site]").getAttribute("data-selected-site"), target);
      const row = await slide.locator("[data-selected-site]").innerText();
      await slide.locator('[data-role="job-tsne"]').click();
      assert.equal(await slide.locator("[data-selected-site]").innerText(), row);
      assert.equal(await slide.locator('canvas[data-point-count="720"]').count(), 2);
    } finally {
      await context.close();
    }
  });
});

describe("week 13 worked examples", () => {
  const file = new URL("../dist/week-13.html", import.meta.url);
  const steps = [
    [["mean-only", "both means = 2 mm"], ["restore-time", "3 → 2 → 1"]],
    [["advance", "1"], ["advance", "4"], ["advance", "[1,4,11]"], ["reverse", "h₀ = 0"],
      ["advance", "3"], ["advance", "8"], ["advance", "[3,8,17]"]],
    [["interval", "4 aligned outputs"], ["whole-run", "1 final output"]],
    [["factor-half", ""], ["back-step", "0.5"], ["back-step", "0.25"], ["back-step", "0.125"], ["back-step", "0.0625"],
      ["factor-large", ""], ["back-step", "1.5"], ["back-step", "2.25"], ["back-step", "3.375"], ["back-step", "5.0625"],
      ["factor-one", ""], ["back-step", "1"], ["back-step", "1"], ["back-step", "1"], ["back-step", "1"]],
    [["trace-storm", "past storm"], ["keep-memory", "f = 1"], ["output-gate", "h = 0"]],
    [["keep", "0.5 × 4 = 2"], ["add", "2 + 0.8 × 0.5 = 2.4"], ["expose", "≈ 0.984"], ["output-gate", "h = 0 · c = 2.4"]],
    [["read-event", "Rain begins"], ["read-event", "Level rises"], ["read-event", "Pump starts"],
      ["decode", "Rain"], ["decode", "Rain → Pumping"], ["decode", "END"]],
    [["training", ""], ["advance", "Rain"], ["generation", ""], ["advance", "Dry"]],
    [["decoder-self", "Q, K, V from decoder"], ["cross-attention", "K, V from encoder"]],
    [["compare", "[1.414,0]"], ["mix", "5.22"], ["swap-values", "2.78"]],
    [["show-positions", "1, 2, 3"], ["apply-mask", "[0.5,0.5,0]"], ["row-1", "[1,0,0]"]],
    [["head-b", "[0.10,0.20,0.70]"], ["combine", "Learned projection"]],
  ];

  test("lesson interactions reveal the numerical checkpoints and reset with the keyboard", async () => {
    const context = await browser.newContext({ viewport: WIDE, offline: true });
    try {
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") errors.push(message.text());
      });
      await page.goto(file.href + "#w13-title");
      await settled(page, "w13-title");
      await page.getByRole("link", { name: "Start week" }).click();
      await settled(page, "w13-c01");
      assert.match(await page.locator("#w13-c01 .equation-band").innerText(), /2 mm/);
      for (const [i, actions] of steps.entries()) {
        const id = "w13-c" + String(i + 1).padStart(2, "0");
        await page.evaluate((id) => { location.hash = id; }, id);
        await settled(page, id);
        const slide = page.locator("#" + id);
        const band = slide.locator(".equation-band");
        const initial = await band.innerText();
        const figure = slide.locator(".fig-body");
        const original = await figure.innerHTML();
        let backwardSteps = 0;
        if (id === "w13-c04") {
          assert.equal(await figure.locator('[data-gradient-edge="pending"]').count(), 4);
        }
        for (const [role, result] of actions) {
          const control = slide.locator('[data-role="' + role + '"]');
          await control.focus();
          await control.press("Enter");
          const text = await band.innerText();
          assert.ok(text.includes(result), id + " after " + role + ": " + text);
          if (id === "w13-c04") {
            backwardSteps = role === "back-step" ? backwardSteps + 1 : 0;
            assert.equal(await figure.locator('[data-gradient-edge="reached"]').count(), backwardSteps);
          }
          if (id === "w13-c08" && role === "advance") {
            const source = result === "Rain" ? "target" : "prediction";
            assert.equal(await figure.locator('[data-feedback-source="' + source + '"]').count(), 1);
          }
          if (id === "w13-c10" && role !== "compare") {
            assert.match(text, /0\.804.*0\.196/);
          }
        }
        if (id === "w13-c07") assert.ok(await slide.locator('[data-role="decode"]').isDisabled());
        const caption = await slide.locator(".caption").boundingBox();
        const footer = await page.locator(".navbar").boundingBox();
        assert.ok(caption.y + caption.height <= footer.y + 1, id + " caption overlaps footer");
        const reset = slide.locator("[data-reset]");
        await reset.focus();
        await reset.press("Enter");
        assert.equal(await band.innerText(), initial, id);
        assert.equal(await figure.innerHTML(), original, id);
      }
      assert.deepEqual(errors, []);
    } finally {
      await context.close();
    }
  });

  test("the seven bilingual checks, glossary, and revisit work in both offline files", async () => {
    for (const url of [file, new URL("../dist/deck.html", import.meta.url)]) {
      const context = await browser.newContext({ viewport: WIDE, offline: true });
      try {
        const page = await context.newPage();
        const requests = [];
        page.on("request", (request) => {
          if (!/^(file|data|about):/.test(request.url())) requests.push(request.url());
        });
        await page.goto(url.href + "#w13-summary");
        await settled(page, "w13-summary");
        if (url === file) assert.equal(await page.locator("#slides > section").count(), 22);
        await page.click("#btn-terms");
        const mask = page.locator("#dlg-terms .term").filter({ hasText: "causal mask" });
        assert.equal(await mask.locator("a").getAttribute("href"), "#w13-c11");
        await page.keyboard.press("Escape");
        await page.getByRole("link", { name: "Start check" }).click();
        for (const [i, answer] of [..."CADBCAD"].entries()) {
          const id = "w13-q0" + (i + 1);
          await page.evaluate((id) => { location.hash = id; }, id);
          await settled(page, id);
          const region = card(page, id);
          assert.equal(await region.getAttribute("lang"), "th");
          assert.match(await region.locator(".prompt").innerText(), /[ก-๙]/);
          assert.equal(await region.locator("input[type=radio]").count(), 4);
          await region.locator('input[value="' + answer + '"]').check();
          await region.locator('[data-role="check"]').click();
          assert.match(await region.locator(".check-result").innerText(), /ถูกต้อง/);
          await region.locator(".lang-toggle").click();
          assert.equal(await region.getAttribute("lang"), "en");
          assert.ok(await region.locator('input[value="' + answer + '"]').isChecked());
          assert.match(await region.locator(".check-result").innerText(), /Correct/);
        }
        await card(page, "w13-q07").locator('[data-role="revisit"]').click();
        await settled(page, "w13-c11");
        await page.click("#back-to-check");
        await settled(page, "w13-q07");
        const region = card(page, "w13-q07");
        assert.equal(await region.getAttribute("lang"), "en");
        assert.ok(await region.locator('input[value="D"]').isChecked());
        assert.deepEqual(requests, []);
      } finally {
        await context.close();
      }
    }
  });
});

/* ---------- Week 11 (desktop only for now: behaviour and numbers) ---------- */

const URL11 = new URL("../dist/week-11.html", import.meta.url).href;
async function open11(hash) {
  const context = await browser.newContext({ viewport: WIDE });
  context.setDefaultTimeout(3000);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL11 + hash);
  await settled(page, hash.slice(1));
  return { page, context, errors };
}
const REVEAL11 = {
  "w11-c01": ["new-days"], "w11-c02": ["show-all"], "w11-c03": ["batch-4"], "w11-c04": ["relu"],
  "w11-c05": ["convert"], "w11-c06": ["score"], "w11-c07": ["mean"], "w11-c08": ["forward"],
  "w11-c09": ["step"], "w11-c10": ["run-epoch"], "w11-c11": ["l2"], "w11-c12": ["select"],
};

describe("week 11 lessons", () => {
  test("every Week 11 lesson fits above the footer before and after its main action", async () => {
    const { page, context, errors } = await open11("#w11-title");
    for (const [id, actions] of Object.entries(REVEAL11)) {
      await page.goto(URL11 + "#" + id);
      await settled(page, id);
      await assertStacked(page, id);
      for (const r of actions) await role(page, id, r).click();
      await assertStacked(page, id);
    }
    for (const id of ["w11-summary", "w11-q01"]) {
      await page.goto(URL11 + "#" + id);
      await settled(page, id);
    }
    assert.equal(await card(page, "w11-q01").getAttribute("lang"), "th");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("c02 computes z = [5, −2] and the three activations at −2", async () => {
    const { page, context } = await open11("#w11-c02");
    await role(page, "w11-c02", "show-all").click();
    assert.match(await band(page, "w11-c02"), /\[5, −2\].*\[5, 0\]/s);
    await role(page, "w11-c02", "act-sigmoid").click();
    assert.match(await band(page, "w11-c02"), /0\.119/);
    await role(page, "w11-c02", "act-tanh").click();
    assert.match(await band(page, "w11-c02"), /−0\.964/);
    await context.close();
  });

  test("c03 keeps 8 parameters while the output grows to 2 × 4", async () => {
    const { page, context } = await open11("#w11-c03");
    assert.match(await band(page, "w11-c03"), /\(3 \+ 1\) × 2 = 8/);
    await role(page, "w11-c03", "batch-4").click();
    assert.match(await band(page, "w11-c03"), /= 8.*2 × 4/s);
    await context.close();
  });

  test("c05 converts [0, 0, ln 2] to [¼, ¼, ½], unchanged by a shift", async () => {
    const { page, context } = await open11("#w11-c05");
    await role(page, "w11-c05", "convert").click();
    assert.match(await band(page, "w11-c05"), /\[1, 1, 2\].*\[¼, ¼, ½\]/s);
    await role(page, "w11-c05", "shift").click();
    assert.match(await band(page, "w11-c05"), /\[e, e, 2e\].*\[¼, ¼, ½\]/s);
    await context.close();
  });

  test("c06 scores −ln 0.2 ≈ 1.609 and −ln 0.8 ≈ 0.223", async () => {
    const { page, context } = await open11("#w11-c06");
    await role(page, "w11-c06", "score").click();
    assert.match(await band(page, "w11-c06"), /1\.609/);
    await role(page, "w11-c06", "pred-b").click();
    assert.match(await band(page, "w11-c06"), /0\.223/);
    await context.close();
  });

  test("c07 reduces the squared errors [4, 1, 9] to 14, 4.67 and 7", async () => {
    const { page, context } = await open11("#w11-c07");
    for (const [r, re] of [["sum", /= 14/], ["mean", /≈ 4\.67/], ["half", /= 7/]]) {
      await role(page, "w11-c07", r).click();
      assert.match(await band(page, "w11-c07"), re, r);
    }
    await context.close();
  });

  test("c08 runs forward (loss 2), backward (gradient −4) and the step to 0.9", async () => {
    const { page, context } = await open11("#w11-c08");
    await role(page, "w11-c08", "forward").click();
    assert.match(await band(page, "w11-c08"), /L = ½\(1 − 3\)² = 2/);
    await role(page, "w11-c08", "backward").click();
    assert.match(await band(page, "w11-c08"), /= −4/);
    await role(page, "w11-c08", "step").click();
    assert.match(await band(page, "w11-c08"), /= 0\.9/);
    await context.close();
  });

  test("c09 steps 3 → 2.8 → 2.62 at rate 0.1 and 3 → −2 → 5.5 at rate 2.5", async () => {
    const { page, context } = await open11("#w11-c09");
    await role(page, "w11-c09", "step").click();
    assert.match(await band(page, "w11-c09"), /= 2\.8/);
    await role(page, "w11-c09", "step").click();
    assert.match(await band(page, "w11-c09"), /= 2\.62/);
    await role(page, "w11-c09", "rate-25").click();
    await role(page, "w11-c09", "step").click();
    assert.match(await band(page, "w11-c09"), /= −2/);
    await role(page, "w11-c09", "step").click();
    assert.match(await band(page, "w11-c09"), /× \(−3\).*= 5\.5/s);
    await context.close();
  });

  test("c10 counts 3 updates per epoch at batch 4 and 2 at batch 6", async () => {
    const { page, context } = await open11("#w11-c10");
    await role(page, "w11-c10", "run-epoch").click();
    assert.match(await band(page, "w11-c10"), /= 3 updates per epoch/);
    await role(page, "w11-c10", "batch-6").click();
    await role(page, "w11-c10", "run-epoch").click();
    assert.match(await band(page, "w11-c10"), /= 2 updates per epoch/);
    await context.close();
  });

  test("c11 gives L1 2 and 2 (a tie) and L2 4 and 2", async () => {
    const { page, context } = await open11("#w11-c11");
    await role(page, "w11-c11", "l1").click();
    assert.match(await band(page, "w11-c11"), /= 2.*= 2.*tie/s);
    await role(page, "w11-c11", "l2").click();
    assert.match(await band(page, "w11-c11"), /= 4.*= 2/s);
    await context.close();
  });

  test("c12 keeps epoch 2 at validation loss 0.7", async () => {
    const { page, context } = await open11("#w11-c12");
    await role(page, "w11-c12", "select").click();
    assert.match(await band(page, "w11-c12"), /epoch 2 \(0\.7\)/);
    await context.close();
  });

  test("in the combined deck, Week 10's results lead on to Week 11", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    context.setDefaultTimeout(3000);
    const page = await context.newPage();
    const DECK = new URL("../dist/deck.html", import.meta.url).href;
    await page.goto(DECK + "#w10-q07");
    await settled(page, "w10-q07");
    await page.locator('section#w10-q07 [data-role="nav-results"]').click();
    assert.ok(await shown(page.locator("section#w10-q07 .end-panel")));
    const next = page.locator('section#w10-q07 [data-role="after-results"]');
    assert.equal(await next.innerText(), "Next week");
    await next.click();
    await settled(page, "w11-title");
    await context.close();
  });
});

/* ---------- Week 12 (desktop only for now: behaviour and numbers) ---------- */

const URL12 = new URL("../dist/week-12.html", import.meta.url).href;
async function open12(hash) {
  const context = await browser.newContext({ viewport: WIDE });
  context.setDefaultTimeout(3000);
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL12 + hash);
  await settled(page, hash.slice(1));
  return { page, context, errors };
}
const REVEAL12 = {
  "w12-c01": ["move", "fill"], "w12-c02": ["sum"], "w12-c03": ["fill"], "w12-c04": ["add-b", "count", "depth-3"],
  "w12-c05": ["mean", "trace"], "w12-c06": ["stride-2", "trace", "trace"], "w12-c07": ["head"], "w12-c08": ["standardize", "affine"],
  "w12-c09": ["add"], "w12-c10": ["inception"], "w12-c11": ["three", "project"], "w12-c12": ["compare"],
};

describe("week 12 lessons", () => {
  test("every Week 12 lesson fits above the footer before and after its main actions", async () => {
    const { page, context, errors } = await open12("#w12-title");
    for (const [id, actions] of Object.entries(REVEAL12)) {
      await page.goto(URL12 + "#" + id);
      await settled(page, id);
      await assertStacked(page, id);
      for (const r of actions) await role(page, id, r).click();
      await assertStacked(page, id);
    }
    for (const id of ["w12-summary", "w12-q01"]) {
      await page.goto(URL12 + "#" + id);
      await settled(page, id);
    }
    assert.equal(await card(page, "w12-q01").getAttribute("lang"), "th");
    assert.deepEqual(errors, []);
    await context.close();
  });

  test("c01 scores 3 on both identical patches and fills the map", async () => {
    const { page, context } = await open12("#w12-c01");
    assert.match(await band(page, "w12-c01"), /score 3/);
    await role(page, "w12-c01", "move").click();
    assert.match(await band(page, "w12-c01"), /Start 6.*score 3/s);
    await role(page, "w12-c01", "fill").click();
    assert.match(await band(page, "w12-c01"), /\[0, 0, 3, 0, −3, 0, 3, 0\]/);
    await context.close();
  });

  test("c02 sums the patch to 1", async () => {
    const { page, context } = await open12("#w12-c02");
    await role(page, "w12-c02", "sum").click();
    assert.match(await band(page, "w12-c02"), /\(−1 × 0\) \+ \(1 × 1\) \+ 0.*= 1/s);
    await context.close();
  });

  test("c03 fits 3 × 3 windows with padding 1 and 2 × 2 without", async () => {
    const { page, context } = await open12("#w12-c03");
    for (let i = 0; i < 3; i++) await role(page, "w12-c03", "step").click();
    assert.match(await band(page, "w12-c03"), /Starts 0, 2, 4.*3 positions per row/s);
    await role(page, "w12-c03", "fill").click();
    assert.match(await band(page, "w12-c03"), /= 3.*3 × 3 output/s);
    await role(page, "w12-c03", "pad-0").click();
    await role(page, "w12-c03", "fill").click();
    assert.match(await band(page, "w12-c03"), /= 2.*2 × 2 output/s);
    await context.close();
  });

  test("c04 counts 20 parameters for two filters, 56 with three input channels", async () => {
    const { page, context } = await open12("#w12-c04");
    await role(page, "w12-c04", "add-b").click();
    assert.match(await band(page, "w12-c04"), /3 × 3 × 2/);
    await role(page, "w12-c04", "count").click();
    assert.match(await band(page, "w12-c04"), /2 × \(3 × 3 × 1 \+ 1\).*= 20/s);
    await role(page, "w12-c04", "depth-3").click();
    assert.match(await band(page, "w12-c04"), /= 56.*3 × 3 × 2/s);
    await context.close();
  });

  test("c05 pools the window to 8 (max) or 2 (mean) and both maps to 2 × 2 × 2", async () => {
    const { page, context } = await open12("#w12-c05");
    assert.match(await band(page, "w12-c05"), /max\(0, 0, 0, 8\).*= 8/s);
    await role(page, "w12-c05", "mean").click();
    assert.match(await band(page, "w12-c05"), /= 2/);
    await role(page, "w12-c05", "trace").click();
    assert.match(await band(page, "w12-c05"), /2 × 2 × 2.*0 weights/s);
    await context.close();
  });

  test("c06 traces a 5 × 5 receptive field, 7 × 7 with first stride 2", async () => {
    const { page, context } = await open12("#w12-c06");
    await role(page, "w12-c06", "trace").click();
    await role(page, "w12-c06", "trace").click();
    assert.match(await band(page, "w12-c06"), /3 \+ 1 \+ 1.*5 × 5/s);
    await role(page, "w12-c06", "stride-2").click();
    assert.match(await band(page, "w12-c06"), /3 \+ 2 \+ 2.*7 × 7/s);
    await context.close();
  });

  test("c07 maps −2 to 0 and counts 18 dense-head parameters", async () => {
    const { page, context } = await open12("#w12-c07");
    await role(page, "w12-c07", "relu").click();
    assert.match(await band(page, "w12-c07"), /max\(0, −2\).*= 0/s);
    await role(page, "w12-c07", "head").click();
    assert.match(await band(page, "w12-c07"), /8 features.*8 × 2 \+ 2 = 18 parameters/s);
    await context.close();
  });

  test("c08 standardizes [2, 2, 6, 6] to [−1, −1, 1, 1], then [−1, −1, 3, 3]", async () => {
    const { page, context } = await open12("#w12-c08");
    await role(page, "w12-c08", "standardize").click();
    assert.match(await band(page, "w12-c08"), /= \[−1, −1, 1, 1\]/);
    await role(page, "w12-c08", "affine").click();
    assert.match(await band(page, "w12-c08"), /= \[−1, −1, 3, 3\]/);
    await context.close();
  });

  test("c09 mixes [2, 1, 4] to −2 and 1", async () => {
    const { page, context } = await open12("#w12-c09");
    await role(page, "w12-c09", "mix").click();
    assert.match(await band(page, "w12-c09"), /4 × \(−1\).*= −2/s);
    await role(page, "w12-c09", "add").click();
    assert.match(await band(page, "w12-c09"), /= 1.*4 × 4 × 2/s);
    await context.close();
  });

  test("c10 names each architecture's junction", async () => {
    const { page, context } = await open12("#w12-c10");
    for (const [r, re] of [["vgg", /3×3 → 3×3/], ["inception", /concatenate/], ["resnet", /F\(x\) \+ x/]]) {
      await role(page, "w12-c10", r).click();
      assert.match(await band(page, "w12-c10"), re, r);
    }
    await context.close();
  });

  test("c11 adds [−1, 3] + [2, 1] = [1, 4] and needs a projection for three channels", async () => {
    const { page, context } = await open12("#w12-c11");
    await role(page, "w12-c11", "join").click();
    assert.match(await band(page, "w12-c11"), /= \[1, 4\]/);
    await role(page, "w12-c11", "three").click();
    assert.match(await band(page, "w12-c11"), /do not match/);
    await role(page, "w12-c11", "project").click();
    assert.match(await band(page, "w12-c11"), /= \[1, 4, 3\]/);
    await context.close();
  });

  test("c12 compares 13, 15 and 17 of 20 held-out images", async () => {
    const { page, context } = await open12("#w12-c12");
    await role(page, "w12-c12", "replace").click();
    assert.match(await band(page, "w12-c12"), /2 scores/);
    await role(page, "w12-c12", "compare").click();
    assert.match(await band(page, "w12-c12"), /scratch 13.*frozen 15.*fine-tuned 17/s);
    await context.close();
  });

  test("in the combined deck, Week 11's results lead on to Week 12", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    context.setDefaultTimeout(3000);
    const page = await context.newPage();
    const DECK = new URL("../dist/deck.html", import.meta.url).href;
    await page.goto(DECK + "#w11-q07");
    await settled(page, "w11-q07");
    await page.locator('section#w11-q07 [data-role="nav-results"]').click();
    assert.ok(await shown(page.locator("section#w11-q07 .end-panel")));
    const next = page.locator('section#w11-q07 [data-role="after-results"]');
    assert.equal(await next.innerText(), "Next week");
    await next.click();
    await settled(page, "w12-title");
    await context.close();
  });
});

/* ---------- Drawings: nothing clipped, crossed or painted over (Weeks 8 and 13) ---------- */

// Runs in the page. Lists problems in the visible section's SVG drawings.
function drawingProblems() {
  const sec = document.querySelector("#slides > section:not([hidden])");
  const U = document.querySelector(".stage").getBoundingClientRect().width / 1600;
  const out = [];
  const name = (el) => el.tagName + (el.textContent.trim() ? ` "${el.textContent.trim().slice(0, 28)}"` : "");
  const visible = (el) => {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity !== 0;
  };
  const halfStroke = (el) => {
    const cs = getComputedStyle(el);
    return cs.stroke && cs.stroke !== "none" ? (parseFloat(cs.strokeWidth) || 0) / 2 : 0;
  };
  const overlap = (a, b) =>
    Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5;
  const crosses = (r, a, b) => { // Liang–Barsky: does segment a→b enter rectangle r?
    let t0 = 0, t1 = 1;
    const dx = b.x - a.x, dy = b.y - a.y;
    for (const [p, q] of [[-dx, a.x - r.left], [dx, r.right - a.x], [-dy, a.y - r.top], [dy, r.bottom - a.y]]) {
      if (p === 0) { if (q < 0) return false; continue; }
      const t = q / p;
      if (p < 0) { if (t > t1) return false; t0 = Math.max(t0, t); } else { if (t < t0) return false; t1 = Math.min(t1, t); }
    }
    return true;
  };
  sec.querySelectorAll(".fig-body svg, .working-input svg").forEach((s) => {
    if (s.parentElement.closest("svg") || !s.viewBox.baseVal || !s.viewBox.baseVal.width) return;
    const box = s.getBoundingClientRect();
    const scale = box.width / s.viewBox.baseVal.width;
    if (scale / U < 0.95) out.push(`drawing shrunk to ${Math.round((scale / U) * 100)}% of its size`);
    const pt = s.createSVGPoint();
    const at = (el, x, y) => { pt.x = x; pt.y = y; return pt.matrixTransform(el.getScreenCTM()); };
    const grown = (el) => {
      const r = el.getBoundingClientRect(), h = halfStroke(el) * scale;
      return { left: r.left - h, right: r.right + h, top: r.top - h, bottom: r.bottom + h };
    };
    const shapes = [...s.querySelectorAll("text, rect, circle, line, path, polygon")].filter(visible);
    const texts = shapes.filter((el) => el.tagName === "text" && el.textContent.trim());

    for (const el of shapes) {
      const r = grown(el);
      if (r.left < box.left - 0.75 || r.right > box.right + 0.75 || r.top < box.top - 0.75 || r.bottom > box.bottom + 0.75) {
        out.push(`${name(el)} is cut off at the drawing's edge`);
      }
    }
    // A line drawn through a label (a masked cell's × sits on its strike-through on purpose).
    const lines = shapes.filter((el) => el.tagName === "line" && !el.closest("g.node"));
    for (const t of texts) {
      if (t.textContent.trim() === "×") continue;
      const r = t.getBoundingClientRect();
      const core = { left: r.left + 3, right: r.right - 3, top: r.top + r.height * 0.3, bottom: r.bottom - r.height * 0.25 };
      for (const l of lines) {
        const a = at(l, l.x1.baseVal.value, l.y1.baseVal.value), b = at(l, l.x2.baseVal.value, l.y2.baseVal.value);
        if (crosses(core, a, b)) out.push(`a line runs through ${name(t)}`);
      }
    }
    // A free label resting on the edge of a box.
    for (const t of texts) {
      if (t.closest("g.node")) continue;
      const r0 = t.getBoundingClientRect();
      const r = { left: r0.left, right: r0.right, top: r0.top + r0.height * 0.22, bottom: r0.bottom - r0.height * 0.18 };
      for (const q of s.querySelectorAll("rect")) {
        const b = q.getBoundingClientRect();
        if (!visible(q) || b.width < 20 * scale || b.height < 20 * scale) continue;
        const inside = r.left >= b.left && r.right <= b.right && r.top >= b.top && r.bottom <= b.bottom;
        const gapX = Math.max(b.left - r.right, r.left - b.right), gapY = Math.max(b.top - r.bottom, r.top - b.bottom);
        if (!inside && gapX < 0 && gapY < 4 * scale) out.push(`${name(t)} touches the edge of a box`);
      }
    }
    // Arrowheads, labels and class marks painted over by a filled shape drawn later.
    shapes.forEach((el, i) => {
      if (!(el.tagName === "polygon" || el.tagName === "text" || el.classList.contains("mark"))) return;
      const r = el.getBoundingClientRect();
      for (const later of shapes.slice(i + 1)) {
        if (later.tagName === "text" || later.tagName === "line") continue;
        const g = el.closest("g.node");
        if (g && g === later.closest("g.node")) continue;
        const fill = getComputedStyle(later).fill;
        if (!fill || fill === "none") continue;
        if (overlap(r, grown(later))) out.push(`${name(el)} is partly covered by a later ${later.tagName}`);
      }
    });
    // Class marks must be readable and separate.
    const marks = shapes.filter((el) => el.classList.contains("mark"));
    marks.forEach((m, i) => {
      const r = m.getBoundingClientRect();
      if (r.height < 10 * scale) out.push(`a class mark is only ${Math.round(r.height / scale)} px tall`);
      if (marks.slice(i + 1).some((n) => overlap(r, n.getBoundingClientRect()))) out.push("class marks overlap");
    });
  });
  return out;
}

// Visit a lesson's start and each state its buttons reach: every role once, then repeatable steps.
async function eachState(page, id, visit) {
  await visit("start");
  const clicks = new Map();
  for (let n = 0; n < 16; n++) {
    const buttons = await page.$$eval(`section#${id} [data-controls] button[data-role]`, (bs) =>
      bs.map((b) => ({ role: b.dataset.role, disabled: b.disabled, pressed: b.getAttribute("aria-pressed") })));
    const usable = buttons.filter((b) => !b.disabled && b.pressed !== "true" && (clicks.get(b.role) || 0) < 4);
    const pick = usable.find((b) => !clicks.has(b.role)) || usable.find((b) => b.pressed === null);
    if (!pick) break;
    clicks.set(pick.role, (clicks.get(pick.role) || 0) + 1);
    await role(page, id, pick.role).click();
    await visit(pick.role);
  }
}

describe("drawings stay clear of edges and of each other", () => {
  for (const week of ["08", "10", "13"]) {
    test(`week ${week}: every lesson state draws without clipped, crossed or covered parts`, async () => {
      const context = await browser.newContext({ viewport: WIDE });
      context.setDefaultTimeout(3000);
      const page = await context.newPage();
      const url = new URL(`../dist/week-${week}.html`, import.meta.url).href;
      const ids = [`w${week}-title`, ...Array.from({ length: 12 }, (_, i) => `w${week}-c${String(i + 1).padStart(2, "0")}`), `w${week}-summary`];
      const problems = new Set();
      for (const id of ids) {
        await page.goto(url + "#" + id);
        await settled(page, id);
        await eachState(page, id, async (state) => {
          for (const p of await page.evaluate(drawingProblems)) problems.add(`${id} (${state}): ${p}`);
        });
      }
      assert.deepEqual([...problems], []);
      await context.close();
    });
  }
});

/* ---------- Sources key ---------- */

async function sourcesText(page, file, id) {
  await page.goto(new URL(`../dist/${file}`, import.meta.url).href + "#" + id);
  await settled(page, id);
  await page.click("#btn-sources");
  const text = await page.locator("#dlg-sources").innerText();
  await page.keyboard.press("Escape");
  return text;
}

describe("sources key", () => {
  test("Sources explains P only where a slide PDF exists and states a missing PDF once", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    context.setDefaultTimeout(3000);
    const page = await context.newPage();
    assert.match(await sourcesText(page, "week-12.html", "w12-c01"), /P = /);
    assert.match(await sourcesText(page, "week-13.html", "w13-c05"), /P = /);
    const w08 = await sourcesText(page, "week-08.html", "w08-c01");
    assert.doesNotMatch(w08, /P = /);
    assert.equal(w08.match(/No (local )?lecture( slide)? PDF/g)?.length, 1, w08);
    await context.close();
  });
});

/* ---------- Symbol glyphs ---------- */

describe("symbol glyphs", () => {
  test("characters TH SarabunPSK lacks come from the local symbol face", { skip: process.platform !== "win32" && "Segoe UI is a Windows font" }, async () => {
    const context = await browser.newContext({ viewport: WIDE });
    const page = await context.newPage();
    await page.goto(new URL("../dist/week-13.html", import.meta.url).href + "#w13-c02");
    await settled(page, "w13-c02");
    const status = await page.evaluate(async () => {
      await document.fonts.load('32px "Deck Symbols"', "→ₜ");
      await document.fonts.load('bold 32px "Deck Symbols"', "→ₜ");
      return [...document.fonts].filter((f) => f.family.replace(/"/g, "") === "Deck Symbols").map((f) => f.status);
    });
    assert.ok(status.length > 0 && status.every((s) => s === "loaded"), JSON.stringify(status));
    await context.close();
  });
});

/* ---------- Week 10: honest start comparison and readable plot labels ---------- */

describe("week 10 review fixes", () => {
  const W10 = new URL("../dist/week-10.html", import.meta.url).href;

  test("c14 says whether the other start has run and compares the two stable fits", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    context.setDefaultTimeout(4000);
    const page = await context.newPage();
    await page.goto(W10 + "#w10-c14");
    await settled(page, "w10-c14");
    const band = () => page.locator("section#w10-c14 .equation-band").innerText();
    await page.locator('section#w10-c14 [data-role="run"]').click();
    assert.match(await band(), /Start 1 · Inertia 348\.08 \(stable\) · Start 2 641\.35 \(not run\)/);
    await page.locator('section#w10-c14 [data-role="start-2"]').click();
    await page.locator('section#w10-c14 [data-role="run"]').click();
    assert.match(await band(), /Start 2 · Inertia 280\.25 \(stable\) · Start 1 348\.08 \(stable\)/);
    assert.match(await page.locator("section#w10-c14 .caption").innerText(), /Both starts stabilized/);
    await context.close();
  });

  test("plot labels use the diagram label size", async () => {
    const context = await browser.newContext({ viewport: WIDE });
    const page = await context.newPage();
    await page.goto(W10 + "#w10-c05");
    await settled(page, "w10-c05");
    const [font, u] = await page.evaluate(() => [
      parseFloat(getComputedStyle(document.querySelector("section#w10-c05 canvas")).fontSize),
      document.querySelector(".stage").getBoundingClientRect().width / 1600,
    ]);
    assert.ok(font / u >= 31.5, `canvas labels are ${(font / u).toFixed(1)} stage px`);
    await context.close();
  });
});
