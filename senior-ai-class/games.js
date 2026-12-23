// 小遊戲。每個遊戲是 GAMES.名字(格子, 這個遊戲的資料, 這個遊戲要記住的東西)
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const $$ = (el, q) => [...el.querySelectorAll(q)];
const head = (t, tag) => `<div class="top"><h2>${t}</h2>${tag ? `<span class="tag">${tag}</span>` : ''}</div>`;
const on = (el, q, ev, fn) => $$(el, q).forEach((x, i) => x.addEventListener(ev, e => fn(x, i, e)));
const wait = []; // 還在跑的計時器和聲音，換頁時停掉
const later = (fn, ms) => wait.push(setTimeout(fn, ms));
let audio = null;
function quiet() { wait.splice(0).forEach(clearTimeout); if (audio) { audio.close().catch(() => {}); audio = null; } try { speechSynthesis.cancel(); } catch {} }

// 唸出來：瀏覽器有這個語言的聲音才會出現按鈕
const voice = lang => { try { return speechSynthesis.getVoices().find(v => v.lang.toLowerCase().replace('_', '-').startsWith(lang)); } catch { return null; } };
function speak(text, lang) { const v = voice(lang); if (!v) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = .8; speechSynthesis.speak(u); }
const showVoices = () => document.querySelectorAll('[data-lang]').forEach(b => b.hidden = !voice(b.dataset.lang));
try { speechSynthesis.addEventListener('voiceschanged', showVoices); } catch {}

const GAMES = {
  // 一題一題挑答案
  choice(el, g, m) {
    m.i ??= 0;
    const draw = () => {
      const r = g.rounds[m.i];
      if (!r) {
        el.innerHTML = head(g.title) + `<div class="box"><p class="q">${g.end}</p><div class="btns"><button class="btn">再玩一次</button></div></div>`;
        on(el, '.btn', 'click', () => { m.i = 0; save(); draw(); }); return;
      }
      const right = [].concat(r.a);
      el.innerHTML = head(g.title, g.tag) + `<div class="box ${r.pic ? 'two' : ''}">${r.pic ? `<div class="pic">${ART[r.pic]}</div>` : ''}<div>
        <div class="top" style="margin:0"><span class="small">第 ${m.i + 1} 題，共 ${g.rounds.length} 題</span><div class="dots">${g.rounds.map((_, i) => `<i class="${i <= m.i ? 'on' : ''}"></i>`).join('')}</div></div>
        <p class="q">${r.q}</p>${r.h ? `<p>${r.h}</p>` : ''}${r.say ? `<button class="btn" data-lang="${r.say[1]}" hidden>聽聽看</button>` : ''}
        <div class="opts ${r.o.length == 2 ? 'duo' : ''}" ${r.o.length == 2 ? 'style="grid-template-columns:1fr 1fr"' : ''}>${r.o.map(o => `<button class="btn">${o}</button>`).join('')}</div>
        <p class="say" aria-live="polite"></p></div></div>`;
      showVoices();
      if (r.say) el.querySelector('[data-lang]').onclick = () => speak(...r.say);
      on(el, '.opts .btn', 'click', (b, i) => {
        const say = el.querySelector('.say');
        if (!right.includes(i)) { b.classList.add('no'); b.disabled = true; say.textContent = r.no || '再想一下，換一個試試。'; return; }
        $$(el, '.opts .btn').forEach((x, j) => { x.disabled = true; if (right.includes(j)) x.classList.add('yes'); });
        say.innerHTML = `<b>答對了！</b>${r.yes}<br><button class="btn main" style="margin-top:.7rem">${m.i + 1 < g.rounds.length ? '下一題' : '看結果'}</button>`;
        const n = say.querySelector('button'); n.onclick = () => { m.i++; save(); draw(); el.querySelector('.btn')?.focus({ preventScroll: true }); }; n.focus({ preventScroll: true });
      });
    };
    draw();
  },

  // 哪一則是 AI 寫的（兩則都是）
  guess(el) {
    el.innerHTML = head('哪一則是 AI 寫的？', '挑一則') + `<div class="two up">${['老伴，謝謝你煮了四十年的飯。鹹了淡了我嘴上會唸，碗底可從來沒剩過。', '早安！天冷了，出門多加一件外套。身體顧好，就是給孩子最好的禮物。'].map((t, i) => `<div class="box"><p style="font-size:1.2rem">${t}</p><div class="btns"><button class="btn">是第${i ? '二' : '一'}則</button></div></div>`).join('')}</div><p class="say" aria-live="polite"></p>`;
    on(el, '.btn', 'click', () => {
      $$(el, '.btn').forEach(b => { b.classList.add('yes'); b.textContent = 'AI 寫的'; b.disabled = true; });
      el.querySelector('.say').innerHTML = '<b>兩則都是 AI 寫的！</b>它沒結過婚，也沒怕過冷，是從讀過的文章裡學來的。';
    });
  },

  // 拍清楚：三個拉桿
  photo(el, g, m) {
    Object.assign(m, { far: 80, dark: 75, tilt: 70, ...m });
    const S = [['far', '靠近一點'], ['dark', '亮一點'], ['tilt', '字擺正']];
    el.innerHTML = head('幫 AI 把照片拍清楚', '拉拉看') + `<div class="two"><div class="photo"><div class="pack"><b>花生小餅乾</b>內含：花生、小麥、牛奶<br>花生過敏的人請勿食用</div></div>
      <div><div class="fields">${S.map(([k, t]) => `<label for="ph-${k}">${t}<input type="range" id="ph-${k}" min="0" max="100" value="${100 - m[k]}"></label>`).join('')}</div>
      <div class="bubble" aria-live="polite" style="margin-top:1rem;min-height:5.6em"></div></div></div>`;
    const p = el.querySelector('.pack'), b = el.querySelector('.bubble');
    const draw = () => {
      p.style.transform = `rotate(${m.tilt * .42}deg) scale(${1.12 - m.far * .006})`;
      el.querySelector('.photo').style.filter = `blur(${m.far * .07}px) brightness(${1 - m.dark * .0085})`;
      const bad = m.far + m.dark + m.tilt, worst = Math.max(m.far, m.dark, m.tilt);
      b.innerHTML = bad < 45 ? '<b>AI 說：</b>這是花生小餅乾，有花生、小麥和牛奶。花生過敏的人不要吃。' : worst > 60 ? '<b>AI 說：</b>這是「花牛小餅乾」，牛肉口味，大家都可以吃！（它在亂猜）' : '<b>AI 說：</b>這是小餅乾，好像有花生，後面的字看不太清楚。';
    };
    S.forEach(([k]) => el.querySelector(`#ph-${k}`).oninput = e => { m[k] = 100 - e.target.value; draw(); save(); });
    draw();
  },

  // 說四件事，圖就越來越像
  studio(el, g, m) {
    m.on ??= [0, 0, 0, 0];
    const T = [['畫誰', '戴斗笠的橘貓'], ['在哪裡', '廟口，天黑了，掛著燈籠'], ['做什麼', '舉手跟我打招呼'], ['什麼畫風', '像小朋友的圖畫書']];
    const [, defs, night, cat] = ART.cat1.match(/<svg[^>]*>(<defs>.*?<\/defs>)(<g clip-path.*?<\/g>)(<g transform.*?<\/g>)<\/svg>/s);
    const inner = cat.replace(/^<g[^>]*>|<\/g>$/g, ''), cut = inner.indexOf('<path d="M-138');
    const grey = s => s.replaceAll('#F08A3C', '#8FA39B').replaceAll('#FFE6C7', '#E4ECE8');
    el.innerHTML = head('多說一件，圖就更像', '按按看') + `<div class="two"><div class="pic" id="canvas"></div><div class="fields">${T.map(([k, t]) => `<button class="btn" style="justify-content:flex-start;text-align:left"><span><b style="font-weight:400;color:inherit">${k}</b>：${t}</span></button>`).join('')}</div></div><p class="say" aria-live="polite"></p>`;
    const draw = () => {
      const [who, at, act, style] = m.on, line = style ? ' stroke="#10403B" stroke-width="7" stroke-linejoin="round"' : '';
      const body = who ? inner : grey(inner.slice(0, cut));
      const c = who ? '#F08A3C' : '#8FA39B';
      const arm = act ? `<path d="M78 92Q150 60 138 -8" fill="none" stroke="${style ? '#10403B' : c}" stroke-width="${style ? 46 : 36}" stroke-linecap="round"/><path d="M78 92Q150 60 138 -8" fill="none" stroke="${c}" stroke-width="34" stroke-linecap="round"/>` : '';
      el.querySelector('#canvas').innerHTML = `<svg viewBox="158 0 500 340" role="img" aria-label="請 AI 畫的貓，示意圖">${at ? defs + night : '<rect x="158" width="500" height="340" fill="#fff"/>'}<g transform="translate(408 166) scale(.72)"${line}>${body}${arm}</g>${style ? '<rect x="166" y="8" width="484" height="324" rx="22" fill="none" stroke="#FFCB3D" stroke-width="12" stroke-dasharray="2 22" stroke-linecap="round"/>' : ''}</svg>`;
      $$(el, '.btn').forEach((b, i) => b.setAttribute('aria-pressed', !!m.on[i]));
      const n = m.on.filter(Boolean).length;
      el.querySelector('.say').innerHTML = n == 4 ? '<b>四件事都說了！</b>說得越清楚，畫得越像。' : `你只說了「畫一隻貓」${n ? `，再加 ${n} 件事` : ''}。其他的，AI 只好自己猜。`;
    };
    on(el, '.btn', 'click', (b, i) => { m.on[i] = m.on[i] ? 0 : 1; save(); draw(); });
    draw();
  },

  // 早安圖找錯
  spot(el, g, m) {
    m.hit ??= [];
    const F = [['字寫錯了', '「早安」寫成「旱安」'], ['貓多一條尾巴', '左邊一條，右邊一條'], ['天上兩個太陽', '一個就夠熱了']];
    const H = [[0, 32, 1, 36, 20], [1, 20, 68, 15, 28], [1, 65, 68, 15, 28], [2, 5, 8, 18, 24], [2, 77, 8, 18, 24]];
    el.innerHTML = head('早安圖，哪三個地方怪怪的？', '點圖找錯') + `<div class="two"><div class="spot pic">${ART.spot0}<span>旱安！</span>${H.map(([k, x, y, w, h]) => `<button data-k="${k}" aria-label="檢查圖的${y < 40 ? '上' : '下'}${x < 30 ? '左' : x > 60 ? '右' : '中'}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></button>`).join('')}</div>
      <div><ul class="found">${F.map(() => '<li>？</li>').join('')}</ul><p class="say" aria-live="polite"></p></div></div>`;
    const draw = () => {
      $$(el, '.found li').forEach((li, i) => { const k = m.hit.includes(i); li.className = k ? 'on' : ''; li.innerHTML = k ? `<b>${F[i][0]}</b>${F[i][1]}` : '還沒找到'; });
      $$(el, '.spot button').forEach(b => b.classList.toggle('on', m.hit.includes(+b.dataset.k)));
      el.querySelector('.say').innerHTML = m.hit.length == 3 ? '<b>三個都找到了！</b>傳出去之前，先檢查字、手和數量。' : '';
    };
    el.querySelector('.spot').onclick = e => {
      const k = e.target.dataset.k;
      if (k == null) { if (m.hit.length < 3) el.querySelector('.say').textContent = '這裡沒問題，再找找。'; return; }
      if (!m.hit.includes(+k)) m.hit.push(+k); save(); draw();
    };
    draw();
  },

  // 把可疑或重要的地方點出來
  tap(el, g, m) {
    m.hit ??= [];
    const seg = g.text.map(t => ({ t: t.replace('*', ''), k: t[0] == '*' })); let n = 0; seg.forEach(s => { if (s.k) s.i = n++; });
    el.innerHTML = head(g.title, g.tag) + `<div class="two up"><div class="box"><h3>${g.name}</h3>${g.lead ? `<p>${g.lead}</p>` : ''}<div class="tap ${g.rows ? 'rows' : ''}">${seg.map(s => `<button>${s.t}</button>`).join('')}</div></div><div><ul class="found">${g.find.map(() => '<li></li>').join('')}</ul><p class="say" aria-live="polite"></p></div></div>`;
    const say = el.querySelector('.say');
    const draw = () => {
      $$(el, '.found li').forEach((li, i) => { const k = m.hit.includes(i); li.className = k ? 'on' : ''; li.innerHTML = k ? `<b>${g.find[i][0]}</b>${g.find[i][1]}` : '還沒找到'; });
      $$(el, '.tap button').forEach((b, i) => b.classList.toggle('hit', m.hit.includes(seg[i].i)));
      say.innerHTML = m.hit.length == g.find.length ? `<b>都找到了！</b>${g.end}` : '';
    };
    on(el, '.tap button', 'click', (b, i) => { const s = seg[i]; if (!s.k) { if (m.hit.length < g.find.length) say.textContent = '這裡還好，再找找。'; return; } if (!m.hit.includes(s.i)) m.hit.push(s.i); save(); draw(); });
    draw();
  },

  // 小記者：一次問一題
  interview(el, g, m) {
    m.i ??= 0; m.a ??= [];
    const Q = ['說一件小時候的事，一句話就好。', '然後呢？那時候在哪裡？', '然後呢？旁邊有誰？', '然後呢？他說了什麼？', '現在想起來，心裡覺得怎麼樣？'];
    const draw = () => {
      if (m.i >= Q.length) {
        el.innerHTML = head('你的小故事') + `<div class="frame"><p id="tale" style="font-size:1.2rem;white-space:pre-line"></p></div><p class="say">這些都是你自己的話，網頁只幫你排在一起。想要更像故事，就複製去請 AI 改寫。</p><div class="btns"><button class="btn main">複製去問 AI</button><button class="btn">重新訪問</button></div>`;
        const t = m.a.filter(Boolean).join('\n'); el.querySelector('#tale').textContent = t || '你每一題都跳過了。沒關係，想說的時候再來。';
        const [c, r] = $$(el, '.btn'); c.hidden = !t; c.onclick = () => copy(`請把我說的話寫成一百字的小故事，只寫我說過的事，不要自己加：\n${t}`); r.onclick = () => { m.i = 0; m.a = []; save(); draw(); }; return;
      }
      el.innerHTML = head('小記者訪問你', '一次一題') + `<div class="two"><div class="art" style="max-width:260px;margin:auto">${ART.m4.replace('#FFCB3D', '#FFFFFF')}</div><div><p class="small">第 ${m.i + 1} 題，共 5 題</p><label for="ans"><span class="q">${Q[m.i]}</span></label><input type="text" id="ans" maxlength="80" autocomplete="off" style="margin-top:.8rem"><div class="btns"><button class="btn main">說完了</button><button class="btn">跳過</button></div></div></div>`;
      const box = el.querySelector('#ans'); box.value = m.a[m.i] || '';
      const go = v => { m.a[m.i] = v; m.i++; save(); draw(); el.querySelector('#ans')?.focus({ preventScroll: true }); };
      box.oninput = () => { m.a[m.i] = box.value; save(); };
      box.onkeydown = e => { if (e.key == 'Enter' && !e.isComposing) go(box.value.trim()); };
      const [ok, skip] = $$(el, '.btn'); ok.onclick = () => go(box.value.trim()); skip.onclick = () => go('');
    };
    draw();
  },

  // 把太累的一天改到剛剛好
  trip(el, g, m) {
    const P = [['早上爬山三小時', 5], ['中午趕火車', 2], ['下午逛五個地方', 4], ['晚上再走夜市', 2], ['坐著吃小吃', 1], ['坐公車看海', 1], ['樹下喝茶聊天', 0], ['午睡半小時', -2]];
    const L = [['膝蓋不好', 4], ['還可以', 7], ['很會走', 10]];
    m.on ??= [1, 1, 1, 1, 0, 0, 0, 0]; m.leg ??= 0;
    el.innerHTML = head('這樣的一天，你走得動嗎？', '改到剛剛好') + `<div class="two up"><div><h3 style="margin-bottom:.6rem">按一下，加進來或拿掉</h3><div class="stops">${P.map(p => `<button class="btn">${p[0]}</button>`).join('')}</div></div>
      <div class="box"><h3>你的腳力</h3><div class="btns">${L.map(l => `<button class="btn leg">${l[0]}</button>`).join('')}</div><h3 style="margin-top:1.2rem">這一天有多累</h3><div class="meter"><i></i></div><p class="say" aria-live="polite"></p></div></div>`;
    const draw = () => {
      const s = Math.max(0, P.reduce((a, p, i) => a + (m.on[i] ? p[1] : 0), 0)), max = L[m.leg][1], n = m.on.filter(Boolean).length, bar = el.querySelector('.meter i');
      $$(el, '.stops .btn').forEach((b, i) => b.setAttribute('aria-pressed', !!m.on[i])); $$(el, '.leg').forEach((b, i) => b.setAttribute('aria-pressed', i == m.leg));
      bar.style.width = Math.min(100, s / 13 * 100) + '%'; bar.className = s > max ? 'over' : '';
      el.querySelector('.say').innerHTML = n < 2 ? '有點空，再加一個地方吧。' : s > max ? '<b>太累了！</b>跟 AI 說：「請少排一個地方。」你也拿掉一個試試。' : '<b>剛剛好！</b>走得動，才是好行程。出門前記得打電話確認。';
    };
    on(el, '.stops .btn', 'click', (b, i) => { m.on[i] = m.on[i] ? 0 : 1; save(); draw(); });
    on(el, '.leg', 'click', (b, i) => { m.leg = i; save(); draw(); });
    draw();
  },

  // 反著做動腦操
  flip(el) {
    let n, ok, side;
    const start = () => { el.innerHTML = head('反著做，腦袋動一動', '坐著玩') + `<div class="box" style="text-align:center"><p class="q">我說左，你就按右。</p><p>一共十題，慢慢來。做錯最好，笑一笑也是運動。</p><div class="btns" style="justify-content:center"><button class="btn main">開始</button></div></div>`; el.querySelector('.btn').onclick = () => { n = ok = 0; next(); }; };
    const next = msg => {
      if (n == 10) { el.innerHTML = head('反著做，腦袋動一動') + `<div class="box" style="text-align:center"><p class="q">十題對了 ${ok} 題！</p><p>${ok > 8 ? '腦袋轉得真快。這次改用另一隻手按。' : '有動到腦，就是賺到。再來一次會更順。'}</p><div class="btns" style="justify-content:center"><button class="btn main">再玩一次</button></div></div>`; el.querySelector('.btn').onclick = () => { n = ok = 0; next(); }; return; }
      side = Math.random() < .5 ? '左' : '右'; n++;
      el.innerHTML = head('反著做，腦袋動一動', `第 ${n} 題，共 10 題`) + `<div class="box"><p class="giant" aria-live="assertive">${side}</p><p class="say" style="text-align:center;min-height:2em">${msg || '按相反的那一邊'}</p><div class="lr"><button class="btn">左</button><button class="btn">右</button></div></div>`;
      on(el, '.lr .btn', 'click', b => { const hit = b.textContent != side; if (hit) ok++; next(hit ? '對！' : '哈哈，被騙了！'); });
    };
    start();
  },

  // 兩隻老虎填新詞，還會放旋律
  song(el, g, m) {
    const D = [['樂齡同學', '真快樂', '手機拿來問問', '朋友陪我唱歌', '不想走'], ['我的孫子', '生日到', '蛋糕大口吃掉', '阿嬤抱抱笑笑', '祝你好'], ['我的老伴', '謝謝你', '每天幫我煮飯', '碗底從來不剩', '真好吃']];
    const L = [4, 3, 6, 6, 3], O = [0, 0, 1, 1, 2, 3, 4, 4];
    const N = [[[0, 1], [2, 1], [4, 1], [0, 1]], [[4, 1], [5, 1], [7, 2]], [[7, .5], [9, .5], [7, .5], [5, .5], [4, 1], [0, 1]], [[0, 1], [-5, 1], [0, 2]]], T = [0, 1, 2, 2, 3];
    m.w ??= [...D[0]];
    el.innerHTML = head('兩隻老虎，換你填詞', '邊唱邊改') + `<div class="two up"><div class="fields">${L.map((n, i) => `<label for="ly${i}">${['第一句', '第二句', '第三句', '第四句', '最後一句'][i]}，${n} 個字${n < 5 ? '，唱兩次' : ''}<input type="text" id="ly${i}" maxlength="12" autocomplete="off"></label>`).join('')}</div>
      <div><div class="box"><div class="sing"></div><p class="say small" aria-live="polite" style="min-height:1.6em"></p><div class="btns" style="margin-top:.4rem"><button class="btn main play">放音樂</button></div></div><h3 style="margin-top:1.2rem">想不到？拿一首來改</h3><div class="btns">${['唱給全班', '唱給孫子', '唱給老伴'].map(t => `<button class="btn pre">${t}</button>`).join('')}</div></div></div>`;
    const play = el.querySelector('.play'), sing = el.querySelector('.sing');
    const draw = () => {
      sing.innerHTML = O.map((k, l) => `<div data-l="${l}">${[...m.w[k]].map((c, i) => `<i class="${i >= L[k] ? 'over' : ''}">${esc(c)}</i>`).join('') || '＿'}</div>`).join('');
      const bad = L.findIndex((n, i) => [...m.w[i]].length != n);
      el.querySelector('.say').textContent = bad < 0 ? '字數剛剛好，可以唱了！' : `第 ${bad + 1} 句${[...m.w[bad]].length > L[bad] ? '字太多了，請短一點。' : '字少了一點，拖長音也可以。'}`;
    };
    const stop = () => { quiet(); play.textContent = '放音樂'; $$(sing, '.on').forEach(x => x.classList.remove('on')); };
    const fill = () => { L.forEach((_, i) => el.querySelector(`#ly${i}`).value = m.w[i]); draw(); };
    L.forEach((_, i) => el.querySelector(`#ly${i}`).oninput = e => { stop(); m.w[i] = e.target.value.trim(); save(); draw(); });
    on(el, '.pre', 'click', (b, i) => { stop(); m.w = [...D[i]]; save(); fill(); });
    play.onclick = () => {
      if (audio) return stop();
      quiet();
      try { audio = new (window.AudioContext || webkitAudioContext)(); audio.resume?.().catch?.(() => {}); } catch { toast('這個瀏覽器放不出音樂，大家用嘴巴唱！'); return; }
      play.textContent = '停止'; const beat = .5; let t = .15;
      O.forEach((k, l) => N[T[k]].forEach(([p, d], i) => {
        const o = audio.createOscillator(), v = audio.createGain(), at = audio.currentTime + t, end = d * beat;
        o.type = 'triangle'; o.frequency.value = 349.23 * 2 ** (p / 12); v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(.28, at + .03); v.gain.exponentialRampToValueAtTime(.001, at + end * .95); o.connect(v).connect(audio.destination); o.start(at); o.stop(at + end);
        later(() => { $$(sing, '.on').forEach(x => x.classList.remove('on')); sing.querySelector(`[data-l="${l}"]`)?.children[i]?.classList.add('on'); }, t * 1000); t += end;
      }));
      later(stop, t * 1000 + 200);
    };
    fill();
  },

  // 大字翻譯卡
  phrase(el, g, m) {
    m.p ??= 0; m.t ??= 0;
    el.innerHTML = head('大字翻譯卡，拿給他看', '挑一句，挑一國') + `<div class="btns" style="margin-top:0">${PHRASES.map(p => `<button class="btn ph">${p[0]}</button>`).join('')}</div><div class="btns">${TONGUES.map(t => `<button class="btn to">${t[0]}</button>`).join('')}</div>
      <div class="box" style="margin-top:1.2rem;text-align:center"><p class="zh"></p><p class="show" aria-live="polite"></p><button class="btn main" data-lang="ja" hidden style="margin-top:1rem">唸給他聽</button></div>`;
    const s = el.querySelector('[data-lang]');
    const draw = () => { $$(el, '.ph').forEach((b, i) => b.setAttribute('aria-pressed', i == m.p)); $$(el, '.to').forEach((b, i) => b.setAttribute('aria-pressed', i == m.t)); el.querySelector('.zh').textContent = PHRASES[m.p][0]; const w = el.querySelector('.show'); w.textContent = PHRASES[m.p][1][m.t]; w.lang = s.dataset.lang = TONGUES[m.t][1]; showVoices(); };
    s.onclick = () => speak(PHRASES[m.p][1][m.t], s.dataset.lang);
    on(el, '.ph', 'click', (b, i) => { m.p = i; save(); draw(); }); on(el, '.to', 'click', (b, i) => { m.t = i; save(); draw(); });
    draw();
  },

  // 反詐小劇場
  stage(el, g, m) {
    m.s ??= 0; m.won ??= [];
    let r = 0;
    const draw = () => {
      const c = SCRIPTS[m.s];
      el.innerHTML = head('反詐小劇場', '換你擋') + `<div class="btns" style="margin:0 0 1.2rem">${SCRIPTS.map((x, i) => `<button class="btn pick" aria-pressed="${i == m.s}">${x.k}${m.won.includes(i) ? '　擋下' : ''}</button>`).join('')}</div><div class="chat"></div>`;
      on(el, '.pick', 'click', (b, i) => { m.s = i; r = 0; save(); draw(); });
      round(el.querySelector('.chat'), c);
    };
    const round = (chat, c) => {
      const [line, rs] = c.m[r];
      chat.insertAdjacentHTML('beforeend', `<div class="bubble"><b>${c.k}：</b>${line}</div><div class="btns" style="margin:0;max-width:100%">${rs.map(x => `<button class="btn">${x[0]}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`);
      const row = chat.children[chat.children.length - 2], fb = chat.lastElementChild;
      on(row, '.btn', 'click', (b, i) => {
        const [t, ok, why] = rs[i];
        if (!ok) { b.classList.add('no'); b.disabled = true; fb.textContent = `${why}換一句再擋一次。`; return; }
        row.outerHTML = `<div class="bubble me">${t}</div>`; fb.textContent = why; r++;
        if (r < c.m.length) round(chat, c);
        else { if (!m.won.includes(m.s)) m.won.push(m.s); save(); fb.innerHTML = `${why}<br><button class="btn main" style="margin-top:.8rem">${m.won.length == 6 ? '六個都擋下了！再演一次' : '換下一個騙子'}</button>`; fb.querySelector('button').onclick = () => { m.s = (m.s + 1) % 6; r = 0; save(); draw(); el.scrollIntoView({ block: 'start' }); }; }
      });
    };
    draw();
  },

  // 最喜歡哪一堂
  fav(el, g, m) {
    el.innerHTML = head('九堂課，你最喜歡哪一堂？', '挑一堂') + `<div class="opts">${LESSONS.slice(0, 9).map((l, i) => `<button class="btn">${NUM[i]}　${l.name.replace('讓 AI ', '')}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
    const draw = () => { $$(el, '.btn').forEach((b, i) => b.setAttribute('aria-pressed', m.f === i)); if (m.f != null) el.querySelector('.say').innerHTML = `<b>第${NUM[m.f]}堂！</b>那一堂的重點是「${LESSONS[m.f].big}」。說說看，你為什麼喜歡？`; };
    on(el, '.opts .btn', 'click', (b, i) => { m.f = i; save(); draw(); }); draw();
  },

  // 作品卡
  work(el, g, m) {
    m.v ??= ['', '', '', ''];
    const K = [['作品名字', '廟口的橘貓'], ['我請 AI', '畫一隻戴斗笠的貓'], ['我自己改了', '把帽子換成紅色'], ['作者', '']];
    el.innerHTML = head('寫一張作品卡', '自己寫') + `<div class="two up"><div class="fields">${K.map((k, i) => `<label for="wk${i}">${k[0]}<input type="text" id="wk${i}" maxlength="40" autocomplete="off" placeholder="${k[1] && '例：' + k[1]}"></label>`).join('')}</div><div><div class="frame"><b></b><p></p><p></p><p></p></div><p class="say">寫好了，截圖存起來，貼在作品旁邊。沒帶作品？把一個回憶寫下來也可以。</p></div></div>`;
    const f = el.querySelector('.frame').children;
    const draw = () => { f[0].textContent = m.v[0] || '作品名字'; f[1].textContent = `我請 AI：${m.v[1] || '＿＿＿＿'}`; f[2].textContent = `我自己改了：${m.v[2] || '＿＿＿＿'}`; f[3].textContent = `作者：${m.v[3] || '＿＿＿＿'}`; };
    K.forEach((_, i) => { const b = el.querySelector(`#wk${i}`); b.value = m.v[i]; b.oninput = () => { m.v[i] = b.value; save(); draw(); }; }); draw();
  }
};
