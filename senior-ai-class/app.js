// 換頁、記進度、問問看、圈叉、防詐、蓋章、證書
const NUM = '一二三四五六七八九十';
const KEY = 'senior-ai-class-v1';
let S = { done: [], g: {}, ox: {}, b: {}, big: false, name: '', date: '' };
const main = document.getElementById('main'), live = document.getElementById('live');
let toastTimer;
function toast(t) { live.textContent = t; clearTimeout(toastTimer); toastTimer = setTimeout(() => live.textContent = '', 3200); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} count.textContent = S.done.length; }
const count = document.getElementById('count');
async function copy(t) {
  try { await navigator.clipboard.writeText(t); toast('複製好了，貼到你常用的 AI'); }
  catch { toast('這裡不能複製，請用手指按住文字來選'); }
}

function home() {
  let k = Math.max(0, LESSONS.findIndex((_, i) => !S.done.includes(i)));
  main.innerHTML = `<section class="band sun hero"><div class="in"><div><h1>十堂 AI 課，動手玩一遍</h1><p class="lead">不用背，也不考試。每一堂玩幾個遊戲，學一句話去問 AI，再蓋一個章。</p><p class="now" aria-live="polite"></p><div class="btns" style="margin-top:.6rem"><a class="btn main" id="go"></a><button class="btn" id="swap">幫它換裝</button></div></div><button id="pal" aria-label="幫對話泡泡換裝，看下一堂課"></button></div></section>
  <section class="band deep"><div class="in"><h2>想玩哪一堂？</h2><ol class="grid">${LESSONS.map((l, i) => `<li><a href="#lesson-${i + 1}">${ART['m' + (i + 1)]}<small>第${NUM[i]}堂</small><b>${l.name}</b>${S.done.includes(i) ? '<span class="chop">完成</span>' : ''}</a></li>`).join('')}</ol></div></section>
  <section class="band paper"><div class="in"><h2>三個約定</h2><div class="three"><div><h3>按不壞</h3><p>點錯了，再點一次就好。</p></div><div><h3>問不倒</h3><p>想到什麼就問，沒有笨問題。</p></div><div><h3>不考試</h3><p>看到黃色的畫面，就是換你動。</p></div></div></div></section>
  <section class="band red"><div class="in"><h2>這三個電話，先記起來</h2><div class="tel"><p><b>165</b>覺得是詐騙</p><p><b>110</b>要找警察</p><p><b>119</b>胸口痛、火災</p></div></div></section>`;
  const pal = document.getElementById('pal'), now = main.querySelector('.now'), go = document.getElementById('go');
  const draw = () => { pal.innerHTML = ART['m' + (k + 1)]; now.innerHTML = `第${NUM[k]}堂　${LESSONS[k].name}<br><span style="color:var(--hot)">${LESSONS[k].big}</span>`; go.textContent = `去第${NUM[k]}堂`; go.href = `#lesson-${k + 1}`; };
  pal.onclick = document.getElementById('swap').onclick = () => { k = (k + 1) % 10; draw(); }; draw();
}

function lesson(n) {
  const L = LESSONS[n], W = L.oxWord || ['叉', '圈'];
  main.innerHTML = `<section class="band deep cover"><div class="in"><div><p>第${NUM[n]}堂　${L.name}${L.date ? `　${L.date}` : ''}</p><h1>${L.big}</h1><p class="lead">${L.sub}</p><div class="jump">${[['games', '玩遊戲'], ['build', '問問看'], ['ox', W[1] == '圈' ? '圈叉題' : '真假題'], L.scam && ['scam', n == 1 ? '假照片' : '防詐騙'], ['end', '蓋章']].filter(Boolean).map(([k, t]) => `<button class="btn ghost" data-to="${k}">${t}</button>`).join('')}</div></div><div class="art">${ART['m' + (n + 1)]}</div></div></section>
  <div data-s="games">${L.games.map(() => '<section class="band sun game"><div class="in"></div></section>').join('')}</div>
  <section class="band paper" data-s="build"><div class="in"></div></section>
  <section class="band sun" data-s="ox"><div class="in"></div></section>
  ${L.scam ? '<section class="band deep" data-s="scam"><div class="in"></div></section>' : ''}
  <section class="band red" data-s="end"><div class="in done"><div><h2>這星期的小任務</h2><p class="q" style="margin-top:.6rem">${L.task}</p></div><button id="stamp"></button></div></section>
  <section class="band deep"><div class="in nav">${n ? `<a class="btn ghost" href="#lesson-${n}">上一堂</a>` : '<a class="btn ghost" href="#home">回首頁</a>'}${n < 9 ? `<a class="btn main" href="#lesson-${n + 2}">下一堂：${LESSONS[n + 1].name}</a>` : '<a class="btn main" href="#certificate">去領證書</a>'}</div></section>`;
  const at = k => main.querySelector(`[data-s="${k}"]`), box = k => at(k).querySelector('.in');
  on(main, '[data-to]', 'click', b => at(b.dataset.to).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }));
  $$(at('games'), '.in').forEach((el, i) => GAMES[L.games[i].type](el, L.games[i], S.g[`${n}-${i}`] ??= {}));
  build(box('build'), L, n); quiz(box('ox'), L, n, W); if (L.scam) scam(box('scam'), L.scam);
  const st = document.getElementById('stamp');
  const draw = () => { const d = S.done.includes(n); st.className = d ? 'on' : ''; st.innerHTML = d ? `第${NUM[n]}堂<br>完成` : '玩完了<br>按這裡蓋章'; st.setAttribute('aria-pressed', d); };
  st.onclick = () => { const d = S.done.includes(n); S.done = d ? S.done.filter(x => x != n) : [...S.done, n]; save(); draw(); if (!d) { party(); toast(S.done.length == 10 ? '十個章都集滿了，去領證書！' : `蓋好了，已經有 ${S.done.length} 個章`); } };
  draw();
}

function build(el, L, n) {
  const B = L.build, m = S.b[n] ??= { p: B.parts.map(() => 0), own: B.parts.map(() => '') };
  el.innerHTML = `<div class="top"><h2>${B.title}</h2></div><div class="two up"><div>${B.parts.map((p, i) => `<div class="part" data-i="${i}"><h3>${p.k}</h3><div class="btns">${p.o.map(o => `<button class="btn">${o}</button>`).join('')}</div>${p.o.length > 1 ? `<input type="text" id="own${i}" maxlength="80" autocomplete="off" aria-label="${p.k}，自己寫" placeholder="或自己寫">` : ''}</div>`).join('')}</div>
    <div class="out"><p class="small">拿這段去問 AI</p><p id="sentence" aria-live="polite"></p><div class="btns"><button class="btn main" id="cp">複製</button><button class="btn" id="rd" data-lang="zh" hidden>唸給我聽</button></div><p class="small" style="margin-top:.9rem">${B.tip}</p></div></div>`;
  const text = () => B.make(B.parts.map((p, i) => m.own[i].trim() || p.o[m.p[i]]));
  const draw = () => { $$(el, '.part').forEach((d, i) => $$(d, '.btn').forEach((b, j) => b.setAttribute('aria-pressed', !m.own[i].trim() && m.p[i] == j))); el.querySelector('#sentence').textContent = text(); };
  $$(el, '.part').forEach((d, i) => { const box = d.querySelector('input'); on(d, '.btn', 'click', (b, j) => { m.p[i] = j; m.own[i] = ''; if (box) box.value = ''; save(); draw(); }); if (box) { box.value = m.own[i]; box.oninput = () => { m.own[i] = box.value; save(); draw(); }; } });
  el.querySelector('#cp').onclick = () => copy(text()); el.querySelector('#rd').onclick = () => speak(text(), 'zh'); showVoices(); draw();
}

function quiz(el, L, n, W) {
  const m = S.ox[n] ??= [];
  const draw = () => {
    const c = L.ox.filter((q, i) => m[i] === q[1]).length, all = L.ox.every((_, i) => m[i] != null);
    el.innerHTML = head(L.oxTitle || '這樣做，可以嗎？', W[1] == '圈' ? '雙手比圈或叉' : '真的站起來') + `<div class="ox">${L.ox.map((q, i) => `<div class="box"><p>${q[0]}</p><div class="btns">${[1, 0].map(v => `<button class="btn" data-i="${i}" data-v="${v}" ${m[i] != null ? 'disabled' : ''} ${m[i] != null && q[1] == v ? 'data-right' : m[i] === v ? 'data-wrong' : ''}>${W[v]}</button>`).join('')}</div>${m[i] != null ? `<p class="why">${m[i] === q[1] ? '答對了！' : `答案是「${W[q[1]]}」。`}${q[2]}</p>` : ''}</div>`).join('')}</div><div aria-live="polite">${all ? `<div class="btns" style="align-items:center"><p class="q">${c == 4 ? '四題全對！' : `答對 ${c} 題，沒關係，記起來就好。`}</p><button class="btn" id="again">再做一次</button></div>` : ''}</div>`;
    on(el, '[data-v]', 'click', b => { m[+b.dataset.i] = +b.dataset.v; save(); draw(); el.querySelector('[data-v]:not(:disabled),#again')?.focus({ preventScroll: true }); });
    const a = el.querySelector('#again'); if (a) a.onclick = () => { m.length = 0; save(); draw(); };
  };
  draw();
}

function scam(el, c) {
  el.innerHTML = `${c.pic ? `<div class="two"><div class="pic" style="max-width:420px">${ART[c.pic]}</div><div>` : '<div><div>'}<h2>${c.a}</h2><p class="lead">${c.b}</p></div></div><div class="steps">${c.s.map((_, i) => `<button>想好了，看第 ${i + 1} 個</button>`).join('')}</div>`;
  on(el, '.steps button', 'click', (b, i) => { b.textContent = c.s[i]; b.className = 'on'; });
}

function party() {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const r = document.getElementById('stamp').getBoundingClientRect();
  for (let i = 0; i < 26; i++) { const b = document.createElement('i'); b.className = 'bit'; b.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top + r.height / 3}px;background:${['#FFCB3D', '#F28C5A', '#fff', '#3C8A6B'][i % 4]};--x:${Math.random() * 500 - 250}px;animation-delay:${Math.random() * .25}s`; document.body.append(b); setTimeout(() => b.remove(), 2000); }
}

function certificate() {
  const full = S.done.length == 10;
  main.innerHTML = `<section class="band deep"><div class="in"><h1>${full ? '恭喜結業！' : S.done.length ? `已經有 ${S.done.length} 個章，還差 ${10 - S.done.length} 個` : '集滿十個章，就能結業'}</h1><div class="row10">${LESSONS.map((l, i) => `<a href="#lesson-${i + 1}" class="${S.done.includes(i) ? 'on' : ''}" aria-label="第${NUM[i]}堂，${S.done.includes(i) ? '已蓋章' : '還沒蓋章'}">${NUM[i]}</a>`).join('')}</div></div></section>
  <section class="band sun"><div class="in"><div class="cert"><div><h2>結業證書</h2><p class="who"></p><p style="font-size:1.15rem;font-weight:700">完成樂齡大學十堂 AI 課，<br>會問、會改、會查證。</p><p style="margin-top:1rem">講師　沈祐成博士</p><p class="day"></p></div><div class="art">${ART.m10}</div>${full ? '<span class="seal">十堂<br>完成</span>' : ''}</div>
  <div class="two up" style="margin-top:1.4rem"><label for="cn">你的名字<input type="text" id="cn" maxlength="20" autocomplete="off"></label><label for="cd">結業日期<input type="text" id="cd" maxlength="20" autocomplete="off" placeholder="例：2027 年 3 月 4 日"></label></div><p class="say">${full ? '寫好名字，截圖存起來，傳給家人看。' : '名字可以先寫。十個章蓋滿，證書上會多一個紅色的印。'}</p></div></section>`;
  const draw = () => { main.querySelector('.who').textContent = `${S.name || '　　　　'} 同學`; main.querySelector('.day').textContent = S.date ? `結業日期　${S.date}` : ''; };
  [['cn', 'name'], ['cd', 'date']].forEach(([id, k]) => { const b = document.getElementById(id); b.value = S[k]; b.oninput = () => { S[k] = b.value; save(); draw(); }; }); draw();
}

function route(first) {
  quiet();
  const h = location.hash.slice(1), m = h.match(/^lesson-(10|[1-9])$/);
  if (m) lesson(m[1] - 1); else if (h == 'certificate') certificate(); else home();
  if (first !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
const size = document.getElementById('size');
const sized = () => { document.documentElement.classList.toggle('big', S.big); size.textContent = S.big ? '字縮小' : '字放大'; };
size.onclick = () => { S.big = !S.big; save(); sized(); };

function start(d) {
  try { Object.assign(S, JSON.parse(localStorage.getItem(KEY)) || {}); } catch {}
  if (d?.S) Object.assign(S, d.S);
  sized(); save(); route(true); addEventListener('hashchange', route);
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S }));
hot?.ready ? hot.ready(start) : start(hot?.data);
