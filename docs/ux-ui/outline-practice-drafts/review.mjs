// Render and exercise the disposable prototypes with the repo's existing browser tooling.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const require = createRequire(new URL('../../../deck/package.json',import.meta.url));
const { chromium } = require('playwright-core');
const dir = new URL('previews/',import.meta.url);
const base = new URL('index.html',import.meta.url);
await mkdir(dir,{recursive:true});
const browser = await chromium.launch({channel:'chrome'});
const page = await browser.newPage();
page.setDefaultTimeout(3000);
const failures = [];
page.on('pageerror', e=>failures.push(e.message));
await page.addInitScript(()=>document.addEventListener('DOMContentLoaded',()=>document.body.classList.add('capture')));
const open = (draft,view,query='') => page.goto(`${base.href}?draft=${draft}&view=${view}${query}`);
const shot = (name) => page.screenshot({path:fileURLToPath(new URL(name+'.png',dir))});
const noOverflow = async (name) => assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Horizontal overflow in ${name}`);
let reviewed = 0;
try {
  for (const draft of ['a','b','c','d']) {
    for (const width of [1440,390,360]) {
      await page.setViewportSize({width,height:width===1440?960:844});
      for (const view of ['outline','practice','results']) {
        await open(draft,view);
        await noOverflow(`${draft}/${view}/${width}`);
        reviewed++;
        if (width===1440 || width===390 && view!=='results') await shot(`${draft}-${view}${width===390?'-phone':''}`);
      }
    }
    await page.setViewportSize({width:1440,height:960});
    await open(draft,'practice');
    const q = page.locator('#w09-q04');
    await q.locator('[data-action="language"]').click();
    assert.equal(await q.getAttribute('lang'),'en');
    await q.locator('input[value=A]').check();
    await q.locator('[data-action="check"]').click();
    const fb = page.locator('#fb-w09-q04');
    assert.match(await fb.innerText(),/About your choice · A/);
    await q.locator('input[value=D]').check();
    await q.locator('[data-action="check"]').click();
    assert.match(await fb.innerText(),/First answer still counts \(A\)/);
    await q.locator('[data-action="mark"]').click();
    assert.equal(await q.locator('[data-action="mark"]').getAttribute('aria-pressed'),'true');
    const lesson = fb.locator('[data-lesson="w09-c06"]');
    await lesson.click();
    assert.ok(await page.locator('#lesson-dialog').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await lesson.evaluate(el=>document.activeElement===el),true);
    await page.locator('.course-nav [data-action="results"]').click();
    assert.match(await page.locator('.result-metrics').innerText(),/First try correct\n2 \/ 7/);
    assert.match(await page.locator('.result-metrics').innerText(),/Answered\n4/);
    assert.match(await page.locator('.result-metrics').innerText(),/Marked\n3/);
  }
  await open('c','outline');
  await page.locator('#topic-search').fill('convolution');
  assert.ok(await page.locator('.index-row [data-lesson^="w12-c"]').count()>0);
  await page.locator('#topic-search').fill('not-a-course-term');
  assert.ok(await page.getByRole('heading',{name:'No matches'}).isVisible());
  await page.getByRole('button',{name:'Clear search'}).click();
  assert.equal(await page.locator('.index-row').count(),12);
  await page.locator('[data-type="questions"]').click();
  assert.equal(await page.locator('.index-row').count(),7);
  await page.locator('#topic-search').fill('สัญญาณเตือน');
  assert.ok(await page.locator('.index-row').count()>0);
  await open('d','practice');
  await page.locator('.queue-list [data-filter="unanswered"]').click();
  assert.equal(await page.locator('.queue-entry').count(),4);
  await page.locator('#w09-q04 input[value=A]').check();
  await page.locator('#w09-q04 [data-action="check"]').click();
  assert.ok(await page.locator('#fb-w09-q04').isVisible());
  await page.locator('[data-in-queue][data-q="5"]').click();
  assert.ok(await page.locator('#w09-q05').isVisible());
  await page.setViewportSize({width:390,height:844});
  await open('d','practice');
  assert.equal(await page.locator('#queue-content').isVisible(),false);
  await page.locator('[data-action="queue-toggle"]').click();
  assert.equal(await page.locator('#queue-content').isVisible(),true);
  await page.locator('.queue-list [data-filter="marked"]').click();
  assert.equal(await page.locator('.queue-entry').count(),2);
  await noOverflow('D/mobile queue');
  const peek = page.locator('[data-action="quick-outline"]').first();
  await peek.click();
  assert.ok(await page.getByRole('button',{name:'Open full outline'}).isVisible());
  await page.keyboard.press('Escape');
  assert.equal(await peek.evaluate(el=>el===document.activeElement),true);
  await page.setViewportSize({width:360,height:844});
  for (const week of [8,9,10,11,12,13]) {
    await open('c','practice',`&week=${week}`);
    assert.equal(await page.locator('.question-card[lang="th"]').count(),7);
    assert.equal(await page.locator('.choice').count(),28);
    await noOverflow(`all Thai questions in Week ${week}`);
  }
  await page.setViewportSize({width:1440,height:960});
  await page.goto(base.href);
  await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
  await page.locator('.comparison').screenshot({path:fileURLToPath(new URL('comparison.png',dir))});
  await page.locator('[data-screen="practice"]').click();
  assert.ok((await page.locator('.compare-card img').first().getAttribute('src')).endsWith('a-practice.png'));
  await page.evaluate(()=>Promise.all([...document.images].map(img=>img.decode())));
  await page.locator('.comparison').screenshot({path:fileURLToPath(new URL('comparison-practice.png',dir))});
  assert.deepEqual(failures,[]);
  console.log(`Verified ${reviewed} layout/viewport combinations, all 42 Thai questions at 360 px, four answer and review flows, Thai/English search, queue navigation and zero browser errors.`);
} finally {
  await browser.close();
}
