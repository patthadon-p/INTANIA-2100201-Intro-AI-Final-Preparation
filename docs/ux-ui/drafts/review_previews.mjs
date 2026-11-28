// Smoke/visual review for disposable mockups, not production-deck tests.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../deck/package.json', import.meta.url));
const { chromium } = require('playwright-core');
const output = new URL('./previews/', import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const context = await browser.newContext({ viewport: { width: 1600, height: 900 } });
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
const report = { pages: [], errors };
const base = new URL('./index.html', import.meta.url).href;
for (const design of ['a','b','c','d']) {
  for (const screen of ['outline','title','tree','entropy','weighting','question','recap','results']) {
    await page.goto(`${base}?design=${design}&slide=${screen}&capture=1&build=2`);
    await page.evaluate(() => document.fonts.ready);
    const metrics = await page.evaluate(() => {
      const stage = document.querySelector('.stage');
      const nav = document.querySelector('.nav').getBoundingClientRect();
      const visible = [...stage.querySelectorAll('h1:not(.sr-only),.takeaway,.controls,.answers,.quiz-actions,.result-list,.recap-grid,.formula')];
      return { width: innerWidth, overflowX: document.documentElement.scrollWidth > innerWidth,
        stageOverflowY: stage.scrollHeight > stage.clientHeight + 2,
        overlapsFooter: visible.filter(el => el.getBoundingClientRect().bottom > nav.top + 2).map(el => el.className),
        font: getComputedStyle(stage).fontFamily };
    });
    report.pages.push({ design, screen, viewport:'wide', ...metrics });
    if (['entropy','tree','weighting','question'].includes(screen)) {
      await page.screenshot({ path: fileURLToPath(new URL(`${design}-${screen}.png`, output)) });
    }
  }
  await page.setViewportSize({ width:390,height:844 });
  for (const screen of ['tree','entropy','weighting','question']) {
    await page.goto(`${base}?design=${design}&slide=${screen}&capture=1&build=2`);
    const metrics = await page.evaluate(() => ({ overflowX: document.documentElement.scrollWidth > innerWidth, width:innerWidth }));
    report.pages.push({design,screen,viewport:'phone',...metrics});
    await page.screenshot({path:fileURLToPath(new URL(`${design}-${screen}-phone.png`,output)),fullPage:true});
  }
  await page.setViewportSize({width:1600,height:900});
}
// Verify the few actual controls offered by these drafts.
await page.goto(`${base}?design=a&slide=entropy&capture=1`);
await page.click('[data-count="2"]');
if (!(await page.locator('.takeaway').innerText()).includes('0.811')) throw Error('Entropy control did not update');
await page.click('[data-action="notes"]');
if (!(await page.locator('#overlay-content').innerText()).includes('Text version')) throw Error('Missing text equivalent');
await page.keyboard.press('Escape');
await page.goto(`${base}?design=d&slide=entropy&capture=1`);
await page.click('[data-action="reveal"]');
await page.click('[data-action="reveal"]');
if (!(await page.locator('[data-action="reveal"]').isDisabled())) throw Error('Final build not reached');
await page.goto(`${base}?design=c&slide=question&capture=1`);
await page.check('input[value="A"]');
await page.click('[data-action="check"]');
await page.click('[data-action="language"]');
if (!(await page.locator('.prompt').innerText()).startsWith('A tree tests')) throw Error('Language switch failed');
if (!(await page.locator('input[value="A"]').isChecked())) throw Error('Language switch lost selection');
await page.click('[data-action="review"]');
await page.click('[data-action="back-check"]');
if (!(await page.locator('input[value="A"]').isChecked())) throw Error('Revisit lost selection');
await page.click('[data-action="feedback"]');
if (!(await page.locator('#overlay-content').innerText()).includes('strict test')) throw Error('Wrong-choice feedback missing');
await page.keyboard.press('Escape');
await page.setViewportSize({width:360,height:800});
for (const design of ['a','b','c','d']) {
  await page.goto(`${base}?design=${design}&slide=entropy&capture=1&build=2`);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw Error(`360px overflow in ${design}`);
}
await writeFile(new URL('review-results.json', output), JSON.stringify(report,null,2));
await page.setViewportSize({width:1600,height:1400});
await page.goto(base);
await page.locator('.draft-card img').first().waitFor();
await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(img=>img.decode()));});
await page.locator('.gallery').screenshot({path:fileURLToPath(new URL('comparison.png',output))});
await browser.close();
const failures = report.pages.filter(p=>p.overflowX||p.stageOverflowY||p.overlapsFooter?.length);
console.log(JSON.stringify({screensReviewed:report.pages.length,pageErrors:errors,layoutIssues:failures},null,2));
if(errors.length||failures.length)process.exitCode=1;
