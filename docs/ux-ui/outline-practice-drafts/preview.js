const course = JSON.parse(document.querySelector('#course-data').textContent);
const app = document.querySelector('#app');
const dialog = document.querySelector('#lesson-dialog');
const letters = ['A', 'B', 'C', 'D'];
const modes = {
  a: { name: 'Week library', line: 'See all six weeks, then expand one to study.', fit: 'Best for browsing the course', paper: 'violet' },
  b: { name: 'Study route', line: 'Follow lessons, recap and practice in order.', fit: 'Best for a guided study session', paper: 'teal' },
  c: { name: 'Topic index', line: 'Find a concept fast and work across a whole set.', fit: 'Best for targeted exam prep', paper: 'blue' },
  d: { name: 'Review desk', line: 'Pick up unfinished work and revisit difficult ideas.', fit: 'Best for repeat revision', paper: 'plum' },
};
const themes = {
  8: 'Conditional probability and classification',
  9: 'Splits, predictions and validation',
  10: 'Groups, distances and lower dimensions',
  11: 'Layers, learning and regularization',
  12: 'Filters, feature maps and image models',
  13: 'Ordered inputs, memory and attention',
};
const lang = {
  en: { check:'Check answer', mark:'Mark for review', marked:'Marked for review', selected:'Your answer', correct:'Correct answer', right:'Correct', wrong:'Try reviewing this idea', why:'Why this answer works', feedback:'About your choice', lesson:'Review this lesson', related:'Related lesson', first:'First answer still counts', answer:'Answer choices', toggle:'ภาษาไทย', show:'Read explanation', status:'Question', skip:'Next question', prev:'Previous', results:'Results' },
  th: { check:'ตรวจคำตอบ', mark:'ทำเครื่องหมายไว้ทบทวน', marked:'ทำเครื่องหมายแล้ว', selected:'คำตอบที่เลือก', correct:'คำตอบที่ถูก', right:'ตอบถูก', wrong:'ลองทบทวนข้อนี้', why:'เหตุผลของคำตอบที่ถูก', feedback:'คำอธิบายคำตอบที่เลือก', lesson:'ทบทวนบทเรียน', related:'บทเรียนที่เกี่ยวข้อง', first:'นับคะแนนจากคำตอบแรก', answer:'ตัวเลือก', toggle:'English', show:'อ่านคำอธิบาย', status:'ข้อ', skip:'ข้อถัดไป', prev:'ข้อก่อนหน้า', results:'ผลการทำแบบฝึกหัด' },
};
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const plain = value => {
  const el = document.createElement('template');
  el.innerHTML = value;
  return el.content.textContent;
};
const readURL = () => new URLSearchParams(location.search);
const initial = readURL();
const initialDraft = initial.get('draft');
let mode = Object.hasOwn(modes, initialDraft) ? initialDraft : 'a';
let view = Object.hasOwn(modes, initialDraft) ? (initial.get('view') || 'outline') : 'compare';
if (!['compare','outline','practice','results'].includes(view)) view = 'outline';
let week = course.some(w => w.week === Number(initial.get('week'))) ? Number(initial.get('week')) : 9;
let current = Math.max(0, Math.min(6, Number(initial.get('q') || (mode==='c'?1:4)) - 1 || 0));
let comparisonScreen = 'outline';
let queue = 'all';
let activeQueue = null;
let indexType = 'lessons';
let search = '';
let expanded = !initial.has('overview');
let mobileQueueOpen = false;
let score = {};
let shownLanguage = {};
let picked = {};
let explained = {};
let lastLessonTrigger = null;
let fromQuickOutline = false;

function seed() {
  score = {}; shownLanguage = {}; picked = {}; explained = {};
  const sample = course.find(w => w.week === 9);
  sample.checks.slice(0, 3).forEach((q, i) => {
    const first = i === 1 ? letters.find(letter => letter !== q.answer) : q.answer;
    score[q.id] = { first, latest: first, marked: i === 1 };
  });
  score[sample.checks[4].id] = { marked: true };
}
seed();

const info = () => course.find(entry => entry.week === week);
const entry = q => score[q.id] || {};
const prefix = w => 'w' + String(w).padStart(2, '0');
const topic = (q, data=info()) => data.lessons.find(s => s.id === q.revisit)?.title || 'Related lesson';
const number = q => Number(q.id.slice(-2));
const status = q => !entry(q).first ? 'unanswered' : entry(q).first === q.answer ? 'correct' : 'missed';
const states = { unanswered:'Unanswered', correct:'Correct first try', missed:'Missed first try', marked:'Marked' };
const symbols = { unanswered:'○', correct:'✓', missed:'×', marked:'⚑' };
const matches = (q, filter) => filter === 'all' || (filter === 'marked' ? !!entry(q).marked : status(q) === filter);
const questions = () => info().checks.filter(q => activeQueue ? activeQueue.includes(q.id) : matches(q, queue));
function setQueue(filter, lock=false) {
  queue = filter;
  activeQueue = lock && filter !== 'all' ? info().checks.filter(q=>matches(q,filter)).map(q=>q.id) : null;
}
const currentQuestion = () => info().checks[current];
const progress = w => {
  const answered = w.checks.filter(q => entry(q).first).length;
  return { answered, correct:w.checks.filter(q => status(q)==='correct').length, marked:w.checks.filter(q => entry(q).marked).length, total:w.checks.length, left:w.checks.length-answered };
};
const demoURL = (d, screen = 'outline') => `?draft=${d}&amp;view=${screen}`;
const hrefLesson = id => `../../../deck/dist/deck.html#${id}`;
const btn = (label, action, cls='', props='') => `<button type="button" class="button ${cls}" data-action="${action}" ${props}>${label}</button>`;
const indicator = (q, full=true) => `<span class="status ${status(q)}"><span aria-hidden="true">${symbols[status(q)]}</span>${full? ' '+states[status(q)] : ''}</span>${entry(q).marked && full ? '<span class="status marked">⚑ Marked</span>' : ''}`;
const shortCount = (w=info()) => { const p=progress(w); return `${p.answered} / ${p.total} answered`; };
const meter = (w=info()) => { const p=progress(w); return `<progress max="${p.total}" value="${p.answered}" aria-label="${p.answered} of ${p.total} answered"></progress>`; };
const sectionTitle = (label,title,description) => `<header class="intro"><p class="kicker">${label}</p><h1 id="view-title" tabindex="-1">${title}</h1><p class="subtitle">${description}</p></header>`;

function frame(content) {
  return `<div class="prototype theme-${modes[mode].paper} mode-${mode} view-${view}">
    <header class="course-header"><div class="wrap course-nav">
      <a class="course-name" href="${demoURL(mode)}" data-action="outline"><span class="course-icon" aria-hidden="true">AI</span><span>Introduction to AI<small>2100201 · Final review</small></span></a>
      <nav aria-label="Course screens">
        ${['outline','practice','results'].map((s,i)=>btn(['Outline','Practice','Review'][i],s==='outline'&&view!=='outline'?'quick-outline':s,'nav-link',view===s?'aria-current="page"':s==='outline'?'aria-haspopup="dialog"':'')).join('')}
      </nav>
    </div></header>
    <main class="wrap screen">${content}</main>
    <footer class="wrap footer"><span>Teaching weeks 8–13</span><span>Design draft ${mode.toUpperCase()} · ${modes[mode].name}</span></footer>
  </div>`;
}

function comparison() {
  const screens = {outline:'Course outline',practice:'Problem set',results:'Results'};
  return `<main class="wrap comparison"><header class="comparison-heading"><p class="kicker">2100201 design exploration</p><h1 id="view-title" tabindex="-1">Course outline and problem set</h1><p class="subtitle">Four ways to browse the course, practice, and decide what to review.</p></header>
  <div class="segmented compare-tabs" aria-label="Compare screen layouts">${Object.entries(screens).map(([id,label])=>btn(label,'compare-screen','',`data-screen="${id}" aria-pressed="${comparisonScreen===id}"`)).join('')}</div>
  <div class="compare-grid">${Object.entries(modes).map(([id,m])=>`<article class="compare-card theme-${m.paper}">
    <a href="${demoURL(id,comparisonScreen)}"><img alt="Draft ${id.toUpperCase()} ${screens[comparisonScreen].toLowerCase()}" src="previews/${id}-${comparisonScreen}.png" width="1440" height="960"></a>
    <div class="compare-copy"><p class="kicker">Draft ${id.toUpperCase()} · ${m.fit}</p><h2><a href="${demoURL(id,comparisonScreen)}">${m.name}</a></h2><p>${m.line}</p><div class="compare-actions"><a class="button primary" href="${demoURL(id,comparisonScreen)}">Try ${screens[comparisonScreen].toLowerCase()}</a></div></div>
  </article>`).join('')}</div>
  <p class="comparison-note">All drafts use the real lessons and questions. Demo progress starts with a few answered and marked items. Try checking an answer, changing languages, or reviewing a lesson.</p>
  </main>`;
}

function weekSelector(w, cls='') {
  return btn(`<span class="week-number">${w.week}</span><span class="week-detail"><strong>${esc(w.title)}</strong><small>${esc(themes[w.week])}</small></span>${cls==='tile'? '<span class="chev" aria-hidden="true">›</span>':''}`, 'week',cls,`data-week="${w.week}" aria-pressed="${w.week===week}"`);
}
function weekDrop() {
  return `<label class="week-drop"><span>Week</span><select id="week-picker" aria-label="Teaching week">${course.map(w=>`<option value="${w.week}" ${w.week===week?'selected':''}>${w.week} · ${esc(w.title)}</option>`).join('')}</select></label>`;
}
function lessonButton(s, label) {
  return btn(label || esc(s.title),'lesson','lesson-link',`data-lesson="${s.id}"`);
}
function lessonList(list=info().lessons.filter(s=>s.id.includes('-c'))) {
  return `<ol class="lesson-list">${list.map(s=>`<li><span class="lesson-number">${s.id.slice(-2)}</span>${lessonButton(s)}</li>`).join('')}</ol>`;
}
function launch(label='Start practice', pick='next', cls='primary') {
  return btn(label,'launch',cls,`data-filter="${pick}"`);
}
function chapter() {
  const w = info();
  const title = w.lessons.find(s=>s.id.endsWith('-title'));
  const recap = w.lessons.find(s=>s.id.endsWith('-summary'));
  return `<section id="chapter" class="chapter" aria-label="Selected week">
    <div class="chapter-head"><div><p class="kicker">Week ${week}</p><h2>${esc(w.title)}</h2><p class="muted">12 lessons · 1 recap · 7 questions</p></div><div class="actions">${lessonButton(title,'Week introduction')}${launch('Open problem set')}</div></div>
    ${lessonList()}
    <div class="chapter-end">${lessonButton(recap,'Open week recap')}<span class="muted">${shortCount(w)}</span></div>
  </section>`;
}
function library() {
  return sectionTitle('Course outline','Choose a week','Open a chapter to find its lessons, recap and practice set.') +
    `<div class="library-grid" aria-label="Teaching weeks">${course.map(w=>weekSelector(w,'tile')).join('')}</div>` +
    (expanded?chapter():'');
}
function routeOutline() {
  const w = info();
  const title = w.lessons.find(s=>s.id.endsWith('-title'));
  const recap = w.lessons.find(s=>s.id.endsWith('-summary'));
  return sectionTitle('Course outline','Follow your study route','Work through a chapter at your own pace, or jump straight to the part you need.') +
    `<div class="route-layout"><aside class="week-rail" aria-label="Teaching weeks"><h2>Teaching weeks</h2>${course.map(w=>weekSelector(w,'rail-week')).join('')}</aside>
      <section id="chapter" class="route-chapter"><header><p class="kicker">Week ${week}</p><h2>${esc(w.title)}</h2><p class="muted">${esc(themes[week])}</p></header>
      <div class="route-stage"><span class="step-number">1</span><div><h3>Learn the ideas</h3><p>${lessonButton(title,'Week introduction')} · 12 lessons</p><details><summary>Browse lessons</summary>${lessonList()}</details></div></div>
      <div class="route-stage"><span class="step-number">2</span><div><h3>Connect what you learned</h3><p>${lessonButton(recap,'Read the recap')}</p></div></div>
      <div class="route-stage"><span class="step-number">3</span><div><h3>Practice this week</h3><p>${shortCount()} · Work at your own pace</p>${launch('Continue practice')}</div></div></section></div>`;
}
function indexResults() {
  const term = search.trim().toLocaleLowerCase();
  let rows = [];
  for (const w of course) {
    if (!term && w.week!==week) continue;
    if (indexType==='lessons') {
      for (const s of w.lessons.filter(s=>s.id.includes('-c'))) {
        const tags = w.terms.filter(t=>t.slide===s.id).map(t=>plain(t.en)+' '+plain(t.th)+' '+plain(t.heard)).join(' ');
        if (!term || `${s.title} ${s.summary} ${tags} ${w.title}`.toLocaleLowerCase().includes(term)) rows.push({w,s});
      }
    } else {
      for (const q of w.checks) {
        if (!term || `${topic(q,w)} ${plain(q.en.prompt)} ${plain(q.th.prompt)} ${w.title}`.toLocaleLowerCase().includes(term)) rows.push({w,q});
      }
    }
  }
  return `<p class="index-count" role="status">${rows.length} ${indexType==='lessons'?'lessons':'questions'} ${term?'across all six weeks':`in Week ${week}`}</p>
    ${rows.length ? `<div class="index-table">${rows.map(({w,s,q})=>`<div class="index-row"><span class="index-meta">W${w.week} · ${s?'L'+s.id.slice(-2):'Q'+String(number(q)).padStart(2,'0')}</span>
    ${s?lessonButton(s):btn(esc(topic(q,w)),'question','lesson-link',`data-week="${w.week}" data-q="${number(q)}"`)}
    <span class="index-end">${q?indicator(q):'<span aria-hidden="true">↗</span>'}</span></div>`).join('')}</div>` :
    `<div class="empty"><h3>No matches</h3><p>Try a shorter phrase or a related term.</p>${btn('Clear search','clear-search','secondary')}</div>`}`;
}
function topicIndex() {
  return sectionTitle('Course outline','Find a concept','Search lessons and problem prompts across all six weeks. Use English or a Thai term.') +
    `<div class="index-tools"><label class="search"><span>Search the course</span><input id="topic-search" type="search" value="${esc(search)}" placeholder="Try entropy, convolution, or ค่าความน่าจะเป็น"></label>${weekDrop()}</div>
    <div class="index-bar"><div class="segmented" aria-label="Result type">${btn('Lessons','index-type','',`data-type="lessons" aria-pressed="${indexType==='lessons'}"`)}${btn('Questions','index-type','',`data-type="questions" aria-pressed="${indexType==='questions'}"`)}</div><div class="actions">${lessonButton(info().lessons.find(s=>s.id.endsWith('-title')),'Week introduction')}${lessonButton(info().lessons.find(s=>s.id.endsWith('-summary')),'Week recap')}${launch('Open worksheet')}</div></div>
    <section id="index-results" aria-label="Search results">${indexResults()}</section>`;
}
function reviewDesk() {
  const w = info(), p = progress(w);
  return sectionTitle('Course outline','Pick up where you left off','Choose a week and go directly to what needs your attention.') +
    `<section class="focus-banner"><div><p class="kicker">Week ${week}</p><h2>${esc(w.title)}</h2><p>${p.left} unanswered · ${p.marked} marked for review</p>${meter(w)}</div><div class="actions">${launch(p.left?'Continue unanswered':'Open practice',p.left?'unanswered':'all')}${btn('See review list','results','secondary')}</div></section>
    <section class="desk-weeks"><div class="section-head"><h2>All weeks</h2><span>Practice progress</span></div>${course.map(w=>`<div class="desk-row">${weekSelector(w,'desk-week')}<div class="desk-progress">${meter(w)}<span>${shortCount(w)}</span></div></div>`).join('')}</section>
    ${chapter()}`;
}

function questionMap(layout='map') {
  return `<nav aria-label="Questions" class="question-map ${layout}">${info().checks.map((q,i)=>btn(`<span class="map-number">${i+1}</span><span class="map-state ${status(q)}" aria-hidden="true">${symbols[status(q)]}${entry(q).marked?' ⚑':''}</span>`,'question','q-key',`data-q="${i+1}" aria-label="Question ${i+1}, ${states[status(q)]}${entry(q).marked?', marked':''}" ${current===i?'aria-current="step"':''}`)).join('')}</nav>`;
}
function feedback(q, l) {
  const t = lang[l], copy = q[l], state = entry(q);
  if (!state.latest) return '';
  const ok = state.latest === q.answer;
  const details = `<div class="feedback-copy">
    ${!ok ? `<h4>${t.feedback} · ${state.latest}</h4><p>${copy.feedback[state.latest]}</p>` : ''}
    <h4>${t.why} · ${q.answer}</h4><p>${copy.why}</p>
    ${state.first!==state.latest?`<p class="first-note">${t.first} (${state.first})</p>`:''}
    <div class="actions">${lessonButton({id:q.revisit},t.lesson)}${q.related?lessonButton({id:q.related},t.related):''}</div>
  </div>`;
  return `<section id="fb-${q.id}" class="feedback ${ok?'positive':'negative'}" tabindex="-1">
    <h3><span aria-hidden="true">${ok?'✓':'×'}</span> ${ok?t.right:t.wrong}</h3>
    ${mode==='d'?`<details ${explained[q.id]?'open':''}><summary>${t.show}</summary>${details}</details>`:details}
  </section>`;
}
function nextControls(q,l) {
  const group = questions();
  const i = group.findIndex(item=>item.id===q.id);
  const t = lang[l];
  return `<div class="question-nav">${i>0?btn(t.prev,'question','secondary',`data-q="${number(group[i-1])}" data-in-queue`):''}
    ${i>=0&&i<group.length-1?btn(t.skip,'question','secondary',`data-q="${number(group[i+1])}" data-in-queue`):btn(t.results,'results','secondary')}</div>`;
}
function questionCard(q, inline=true) {
  const l = shownLanguage[q.id] || 'th', t = lang[l], state=entry(q);
  const copy=q[l], selection=picked[q.id] || state.latest;
  return `<article class="question-card" id="${q.id}" lang="${l}" aria-labelledby="h-${q.id}">
    <header class="question-head"><span>${t.status} ${number(q)} / ${info().checks.length}</span>${btn(t.toggle,'language','text',`data-id="${q.id}" lang="${l==='th'?'en':'th'}" aria-label="${l==='th'?'Show this question in English':'แสดงคำถามข้อนี้เป็นภาษาไทย'}"`)}</header>
    <h2 id="h-${q.id}" class="prompt" tabindex="-1">${copy.prompt}</h2>
    <fieldset class="choices"><legend class="sr-only">${t.answer}</legend>${letters.map(k=>{
      const right = state.latest && k===q.answer;
      const wrong = state.latest===k && k!==q.answer;
      return `<label class="choice ${right?'right':''} ${wrong?'wrong':''}"><input type="radio" name="answer-${q.id}" value="${k}" data-id="${q.id}" ${selection===k?'checked':''}><span class="letter">${k}</span><span class="choice-copy">${copy.choices[k]}${right||wrong?`<small>${right?t.correct:t.selected}</small>`:''}</span></label>`;
    }).join('')}</fieldset>
    <div class="question-actions">${btn(t.check,'check','primary',`data-id="${q.id}" ${selection?'':'disabled'}`)}
     ${btn((state.marked?'⚑ ':'')+(state.marked?t.marked:t.mark),'mark','text',`data-id="${q.id}" aria-pressed="${!!state.marked}"`)}</div>
    ${inline?feedback(q,l):''}
    ${mode==='c'||mode==='b'?'':nextControls(q,l)}</article>`;
}
function worksheet() {
  return `<div class="worksheet-layout"><aside class="worksheet-rail"><h2>Jump to a question</h2>${questionMap('worksheet-map')}<p class="muted">${shortCount()}</p>${btn('See results','results','secondary')}</aside><div class="worksheet">${info().checks.map(q=>questionCard(q)).join('')}${btn('See results','results','primary')}</div></div>`;
}
function mapLegend() {
  return `<div class="map-legend">${['correct','missed','unanswered','marked'].map(s=>`<span class="status ${s}">${symbols[s]} ${states[s]}</span>`).join('')}</div>`;
}
function queueButtons() {
  return `<div class="segmented filters" aria-label="Question filter">${['all','missed','marked','unanswered'].map(f=>btn(f==='all'?'All':states[f],'filter','',`data-filter="${f}" aria-pressed="${queue===f}"`)).join('')}</div>`;
}
function practice() {
  const w = info(), q = currentQuestion();
  const head = `<div class="view-header">${sectionTitle(`Week ${week} · Problem set`,esc(w.title),mode==='c'?'Work through the questions in any order. Check each answer as you go.':'Check your reasoning. Your first checked answer counts.')}${weekDrop()}</div>`;
  if (mode==='c') return head + worksheet();
  if (mode==='d') return head + `<div class="desk-practice">
    <aside class="queue-list ${mobileQueueOpen?'open':''}"><h2>Question queue</h2>${btn((mobileQueueOpen?'Hide':'Show')+' question queue · '+questions().length,'queue-toggle','secondary queue-toggle',`aria-expanded="${mobileQueueOpen}" aria-controls="queue-content"`)}<div id="queue-content">${queueButtons()}<p class="muted" role="status">${questions().length} of ${w.checks.length} shown</p>
    ${questions().map(item=>btn(`<strong>Q${number(item)} · ${esc(topic(item))}</strong><span class="status ${status(item)}">${states[status(item)]}${entry(item).marked?' · ⚑':''}</span>`,'question','queue-entry',`data-q="${number(item)}" ${q.id===item.id?'aria-current="step"':''}`)).join('')}
    ${questions().length?'':'<p class="muted">No questions match this filter.</p>'}${btn('See results','results','text')}</div></aside>
    <div>${questions().length?questionCard(q):'<div class="empty"><h2>Nothing to review here</h2><p>Choose another filter to keep practicing.</p></div>'}</div></div>`;
  if (mode==='b') {
    const l = shownLanguage[q.id] || 'th';
    return head + `<div class="practice-progress"><div><strong>${shortCount()}</strong>${meter()}</div>${questionMap()}${btn('See results','results','text')}</div>${mapLegend()}<div class="coach-layout">${questionCard(q,false)}<aside class="coach" lang="${l}">${entry(q).latest?feedback(q,l):`<p class="kicker" lang="en">Study companion</p><h2>${l==='th'?'ทบทวนแนวคิด':'Review the idea'}</h2><p>${l==='th'?'เปิดบทเรียนได้ทุกเมื่อ คำอธิบายคำตอบจะแสดงเมื่อตรวจคำตอบ':'Open the lesson any time. Answer feedback appears after you check your choice.'}</p>${lessonButton({id:q.revisit},lang[l].lesson)}`}</aside></div><div class="coach-next" lang="${l}">${nextControls(q,l)}</div>`;
  }
  return head + `<div class="practice-progress"><div><strong>${shortCount()}</strong>${meter()}</div>${questionMap()}${btn('See results','results','text')}</div>${mapLegend()}<div class="focus-question">${questionCard(q)}</div>`;
}
function summaryCounts() {
  const p = progress(info());
  return `<dl class="result-metrics"><div><dt>First try correct</dt><dd>${p.correct} <small>/ ${p.total}</small></dd></div><div><dt>Answered</dt><dd>${p.answered}</dd></div><div><dt>Unanswered</dt><dd>${p.left}</dd></div><div><dt>Marked</dt><dd>${p.marked}</dd></div></dl>`;
}
function resultRow(q) {
  return `<li><span class="result-num">Q${number(q)}</span>${btn(esc(topic(q)),'question','lesson-link',`data-q="${number(q)}"`)}<div class="result-state">${indicator(q)}</div></li>`;
}
function results() {
  const groups = mode==='b'?['missed','unanswered','correct']:['all'];
  return `<div class="view-header">${sectionTitle(`Week ${week} · Practice review`,mode==='d'?'Your review queue':'See what to review',`${esc(info().title)} · Your score uses your first checked answer for each question.`)}${weekDrop()}</div>
    ${summaryCounts()}
    <div class="result-actions">${launch('Review missed','missed','secondary')}${launch('Continue unanswered','unanswered')}${launch('Open marked','marked','secondary')}</div>
    ${mode==='d'||mode==='c'?queueButtons():''}
    <section class="results-list" aria-label="Question results">${groups.map(f=>{
      const group=info().checks.filter(q=>matches(q,f==='all'?queue:f));
      if (!group.length && f!=='all') return '';
      return `<div class="result-group"><h2>${f==='all'?'Questions':states[f]}</h2>${group.length?`<ol>${group.map(resultRow).join('')}</ol>`:'<p class="empty">No questions match this filter.</p>'}</div>`;
    }).join('')}</section>`;
}
function show(target, updateURL=true) {
  view = target;
  document.querySelector('#draft-picker').value = mode;
  document.querySelector('#screen-picker').value = view==='compare'?'outline':view;
  document.body.dataset.view = view;
  document.body.dataset.mode = mode;
  if (updateURL && view!=='compare') {
    history.replaceState(null,'',`?draft=${mode}&view=${view}&week=${week}&q=${current+1}`);
  }
  if (view==='compare') app.innerHTML = comparison();
  else if (view==='practice') app.innerHTML=frame(practice());
  else if (view==='results') app.innerHTML=frame(results());
  else app.innerHTML=frame(({a:library,b:routeOutline,c:topicIndex,d:reviewDesk})[mode]());
}
function focusTo(selector, scroll=false) {
  const node = document.querySelector(selector);
  if (!node) return;
  node.focus({preventScroll:true});
  if (scroll) node.scrollIntoView({block:'start'});
}
function go(target, focus='#view-title') {
  show(target);
  window.scrollTo(0,0);
  focusTo(focus, focus!=='#view-title');
}
function pickQuestion(index, retainQueue=false) {
  current = index;
  if (!retainQueue || !questions().includes(currentQuestion())) setQueue('all');
  const id=currentQuestion().id;
  if (view==='practice' && mode==='c' && document.getElementById(id)) {
    history.replaceState(null,'',`?draft=${mode}&view=practice&week=${week}&q=${current+1}`);
    document.querySelectorAll('.q-key').forEach(key=>{
      if (Number(key.dataset.q)===current+1) key.setAttribute('aria-current','step');
      else key.removeAttribute('aria-current');
    });
    focusTo('#h-'+id,true);
  } else go('practice','#h-'+id);
}
function openLesson(id, trigger) {
  const w=course.find(w=>w.week===Number(id.slice(1,3)));
  const s=w.lessons.find(s=>s.id===id);
  fromQuickOutline=dialog.open;
  if (!fromQuickOutline) lastLessonTrigger=trigger;
  const label=id.endsWith('title')?'Week introduction':id.endsWith('summary')?'Recap':`Lesson ${Number(id.slice(-2))}`;
  document.querySelector('#lesson-body').innerHTML=`<button class="button text close" data-action="close">Close</button><p class="kicker">Week ${w.week} · ${label}</p><h2 id="lesson-heading" tabindex="-1">${esc(s.title)}</h2>${s.summary?`<p>${esc(s.summary)}</p>`:''}<div class="actions"><a class="button primary" href="${hrefLesson(id)}" target="_blank" rel="noopener">Open original slide ↗</a>${btn(fromQuickOutline?'Back to quick outline':view==='practice'?'Back to question':'Back to outline',fromQuickOutline?'quick-outline':'close','secondary')}</div>`;
  if (!dialog.open) dialog.showModal();
  focusTo('#lesson-heading');
}
function quickOutline(trigger) {
  if (!dialog.open) lastLessonTrigger=trigger;
  const w=info();
  const unt = w.lessons.find(s=>s.id.endsWith('-title'));
  const rec = w.lessons.find(s=>s.id.endsWith('-summary'));
  const note = {a:'See every week in the full outline.',b:'Use the full outline to switch study routes.',c:'Search across all weeks in the full outline.',d:'See progress for every week in the full outline.'};
  document.querySelector('#lesson-body').innerHTML=`<button class="button text close" data-action="close">Close</button><p class="kicker">Quick outline · Week ${week}</p><h2 id="lesson-heading" tabindex="-1">${esc(w.title)}</h2><p>${note[mode]}</p><div class="actions">${btn('Open full outline','full-outline','primary')}${lessonButton(unt,'Introduction')}${lessonButton(rec,'Recap')}</div><div class="peek-lessons">${lessonList()}</div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  focusTo('#lesson-heading');
}
dialog.addEventListener('close',()=>lastLessonTrigger?.focus());

document.addEventListener('click', event=>{
  const control=event.target.closest('[data-action]');
  if (!control) return;
  if (control.tagName==='A') event.preventDefault();
  const {action,id,filter,type}=control.dataset;
  if (action==='compare-screen') {
    comparisonScreen=control.dataset.screen;
    show('compare');
    focusTo(`[data-screen="${comparisonScreen}"]`);
    return;
  }
  if (action==='close') { dialog.close(); return; }
  if (action==='quick-outline') { quickOutline(control); return; }
  if (action==='full-outline') { lastLessonTrigger=null; dialog.close(); setQueue('all'); go('outline'); return; }
  if (action==='queue-toggle') {
    mobileQueueOpen=!mobileQueueOpen;
    document.querySelector('.queue-list').classList.toggle('open',mobileQueueOpen);
    control.setAttribute('aria-expanded',mobileQueueOpen);
    control.textContent=(mobileQueueOpen?'Hide':'Show')+' question queue · '+questions().length;
    return;
  }
  if (action==='lesson') { openLesson(control.dataset.lesson,control); return; }
  if (action==='reset') { seed(); setQueue('all'); current=3; show(view); return; }
  if (action==='outline'||action==='practice'||action==='results') { setQueue('all'); go(action); return; }
  if (action==='week') {
    week=Number(control.dataset.week); current=0; setQueue('all'); expanded=true;
    show('outline'); focusTo(`[data-action="week"][data-week="${week}"]`); return;
  }
  if (action==='launch') {
    setQueue(filter==='next'?'all':filter,true);
    const next=info().checks.find(q=>matches(q,filter==='next'?'unanswered':queue));
    if (!next && filter!=='next' && mode!=='d') {
      const result=control.closest('.result-actions');
      if (result) {
        result.querySelector('[role="status"]')?.remove();
        const message=document.createElement('p');
        message.setAttribute('role','status');
        message.textContent='No questions match that review group.';
        result.appendChild(message);
      }
      return;
    }
    if (mode==='c') setQueue('all');
    current=next?number(next)-1:0;
    go('practice','#h-'+currentQuestion().id); return;
  }
  if (action==='question') {
    const nextWeek=control.dataset.week?Number(control.dataset.week):week;
    if (nextWeek!==week) {week=nextWeek; setQueue('all');}
    pickQuestion(Number(control.dataset.q)-1,mode==='d'||control.hasAttribute('data-in-queue')); return;
  }
  if (action==='filter') {
    setQueue(filter,view==='practice');
    if(view==='practice' && !matches(currentQuestion(),queue) && questions().length) current=number(questions()[0])-1;
    show(view); focusTo(`[data-action="filter"][data-filter="${queue}"]`); return;
  }
  if (action==='clear-search') {
    search=''; show(view); focusTo('#topic-search'); return;
  }
  if (action==='index-type') {
    indexType=type; show(view); focusTo(`[data-action="index-type"][data-type="${type}"]`); return;
  }
  const q=info().checks.find(q=>q.id===id);
  if (!q) return;
  const prior=window.scrollY;
  if(action==='language') shownLanguage[id]=(shownLanguage[id]||'th')==='th'?'en':'th';
  if(action==='mark') score[id]={...entry(q),marked:!entry(q).marked};
  if(action==='check' && (picked[id]||entry(q).latest)) {
    const latest=picked[id]||entry(q).latest;
    score[id]={...entry(q),latest,first:entry(q).first||latest};
    explained[id]=true;
  }
  show(view);
  window.scrollTo(0,prior);
  if(action==='check') focusTo('#fb-'+id,true);
  else focusTo(`[data-action="${action}"][data-id="${id}"]`);
});
document.addEventListener('change',event=>{
  const node=event.target;
  if (node.matches('input[type=radio][data-id]')) {
    picked[node.dataset.id]=node.value;
    document.querySelector(`[data-action="check"][data-id="${node.dataset.id}"]`).disabled=false;
  }
  if (node.id==='week-picker') {
    week=Number(node.value); current=0; setQueue('all');
    show(view); focusTo('#week-picker');
  }
  if (node.id==='draft-picker') {
    mode=node.value; setQueue('all'); go(view==='compare'?'outline':view);
  }
  if (node.id==='screen-picker') { setQueue('all'); go(node.value); }
});
document.addEventListener('input',event=>{
  if(event.target.id!=='topic-search') return;
  search=event.target.value;
  document.querySelector('#index-results').innerHTML=indexResults();
});
show(view,false);
