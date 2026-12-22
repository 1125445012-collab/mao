/* ===== 家長參與與家庭支持 =====
   1. 家長支持度調查：評估第 5 題（預算）答完、進入配對前出現一次（之後回來會帶入上次的回答）
   2. 和家人一起聊的任務：DAY 07／14／21／28 各一個
      ・真實遊玩（30 天日曆）：走到那一天才開放，第一次到達時自動跳出；左側「親子任務」按鈕可隨時回來完成
      ・快速瀏覽（必修課「家庭分工」分頁）：四個任務全部可以查看、勾選
   3. 模擬評估表的「家人的支持」區塊：依調查回答與任務完成紀錄產生，不影響分數，也不判定適不適合養狗
   紀錄存在這台裝置的瀏覽器（localStorage 'mpsFam'），重新整理或重新進入網站都會保留。
   v131 拿掉第 2 項「親子任務」：「一生」不再有左側按鈕，必修課也不再列出任務（程式留著但不顯示）。
   必修課學習地圖的「06 家庭分工」改看配對後「家庭分工」排好幾項工作（存在 F.fa）。                    */
(() => {
  const KEY = 'mpsFam';
  const load = () => { let v = {}; try { v = JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) {} return { q1: v.q1 || '', q2: Array.isArray(v.q2) ? v.q2 : [], sAt: v.sAt || 0, t: v.t && typeof v.t == 'object' ? v.t : {}, tq: v.tq && typeof v.tq == 'object' ? v.tq : {}, ts: v.ts && typeof v.ts == 'object' ? v.ts : {}, tn: v.tn && typeof v.tn == 'object' ? v.tn : {}, fa: +v.fa || 0 } };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(F)) } catch (e) {} };
  let F = load();
  const run = { ps: 0 };

  /* ---------- 調查題目 ---------- */
  const Q1 = [['A', '家人支持，也願意一起照顧'], ['B', '家人支持，但主要由我負責'], ['C', '還沒有和家人討論過'], ['D', '家人目前不同意養狗']];
  const Q2 = [['pay', '幫忙出養狗和看醫生的錢'], ['vet', '陪狗狗去看醫生'], ['daily', '幫忙每天的照顧'], ['away', '在我上學或外出時幫忙照顧'], ['buy', '幫忙買狗狗用品'], ['unsure', '目前還不確定']];
  /* 小朋友版的顯示文字（表情＋一句話） */
  const Q1K = { A: ['😄', '「好啊！我們一起照顧牠！」'], B: ['🙂', '「可以，但要你自己照顧喔。」'], C: ['🤔', '「這件事我們還沒聊過耶。」'], D: ['😟', '「現在先不要養狗吧。」'] };
  const Q2K = { pay: ['💰', '幫忙出錢'], vet: ['🏥', '陪牠看醫生'], daily: ['🍚', '幫忙餵飯散步'], away: ['🏠', '我不在家時照顧'], buy: ['🛒', '幫忙買用品'], unsure: ['❓', '還不知道'] };
  const q2n = k => (Q2.find(x => x[0] == k) || [, ''])[1];
  const has = k => F.q2.includes(k);

  /* ---------- 圖示（幾何色塊：房子、愛心、對話框、狗狗） ---------- */
  const IC = {
    fam: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,6 58,28 6,28" fill="#D9822B"/><polygon points="32,6 58,28 32,28" fill="#C2661E"/><polygon points="12,28 52,28 52,56 12,56" fill="#F6EADA"/><polygon points="32,28 52,28 52,56 32,56" fill="#EBD9B8"/><path d="M32 50C22 43 24 34 29 35C31 35.5 32 37 32 38C32 37 33 35.5 35 35C40 34 42 43 32 50Z" fill="#E58A7A"/></svg>',
    care: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 60,18 60,46 32,60 4,46 4,18" fill="#E9A04A"/><circle cx="23" cy="25" r="7" fill="#FFF7EC"/><circle cx="41" cy="25" r="7" fill="#FFF7EC"/><polygon points="12,48 34,48 30,36 16,36" fill="#8A5A2E"/><polygon points="30,48 52,48 48,36 34,36" fill="#B57A44"/><circle cx="32" cy="40" r="5" fill="#F6EADA"/></svg>',
    cost: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 60,18 60,46 32,60 4,46 4,18" fill="#9FA34F"/><circle cx="32" cy="34" r="16" fill="#F2C46D"/><polygon points="32,18 48,34 32,34" fill="#D9A03B"/><text x="32" y="41" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="600" font-size="18" fill="#7A5A2E">$</text></svg>',
    vet: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 60,18 60,46 32,60 4,46 4,18" fill="#7FA7A0"/><polygon points="32,12 48,18 46,36 32,50 18,36 16,18" fill="#F6EADA"/><polygon points="29,22 35,22 35,28 41,28 41,34 35,34 35,40 29,40 29,34 23,34 23,28 29,28" fill="#C2473B"/></svg>',
    future: '<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 60,18 60,46 32,60 4,46 4,18" fill="#B58BC0"/><polygon points="14,46 28,24 42,46" fill="#F6EADA"/><polygon points="30,46 42,30 54,46" fill="#E4D3B2"/><circle cx="44" cy="20" r="6" fill="#F2C46D"/><polygon points="10,46 54,46 54,50 10,50" fill="#7A5A2E"/></svg>',
    talk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h12v8H8l-4 3v-3H3z" fill="currentColor"/><path d="M17 9h4v8h-1v3l-4-3h-5v-2h6z" fill="currentColor" opacity=".55"/></svg>'
  };

  /* ---------- 四個親子任務 ---------- */
  const PT = [
    { d: 7, id: 'care', tag: '家庭照顧分工', t: '家庭照顧分工',
      sc: '養狗不是一個人的事。和家人一起想想：誰餵飯、誰散步、誰帶牠看醫生？',
      qs: ['我們家平常誰來餵狗狗？', '誰可以每天帶牠去散步、陪牠玩？', '狗狗生病時，誰可以帶牠去看醫生？', '全家出門玩的時候，狗狗要交給誰？'],
      ok: '我們聊完照顧分工了！',
      tip: '把聊好的分工寫下來，貼在冰箱上。每個人都知道自己要做什麼，狗狗才不會今天吃兩餐、明天沒人餵。' },
    { d: 14, id: 'cost', tag: '飼養費用', t: '養狗需要多少錢？',
      sc: '飼料、打預防針、美容、看醫生……每一樣都要花錢。和家人一起看看，養狗要準備多少錢。',
      qs: ['養一隻狗，每個月大概要花多少錢？', '我們家每個月可以準備多少錢給狗狗？', '如果狗狗突然要開刀，錢要從哪裡來？'],
      ok: '我們聊完養狗的花費了！',
      tip: '舉例：中型犬每個月平常大約要 3,000–5,000 元；突然要開刀，可能要好幾萬元。很多家庭會另外存一筆「看醫生的錢」，需要時才不會手忙腳亂。必修課的「一生花費」可以算算看。' },
    { d: 21, id: 'vet', tag: '醫療安排', t: '如果狗狗生病了',
      sc: '狗狗沒精神、不想吃飯，可能是生病了。看醫生、付錢、決定要不要治療，都需要大人一起幫忙。',
      qs: ['狗狗生病時，誰可以帶牠去動物醫院？', '誰來記住獸醫交代的事，像是什麼時候要吃藥？', '如果要花很多錢看醫生，我們要怎麼準備？', '要決定怎麼治療時，你們會和我一起討論嗎？'],
      ok: '我們聊完生病時怎麼辦了！',
      tip: '小朋友帶狗狗看醫生，要有大人陪；開刀、住院這些決定，也要大人簽名同意。可以先把常去的動物醫院和晚上的急診電話記下來。' },
    { d: 28, id: 'future', tag: '未來生活', t: '未來生活的改變',
      sc: '狗狗可能陪你 10 到 15 年。這段時間，家裡可能會出去玩、搬家，你也會長大、上國中，變得更忙。',
      qs: ['全家出去玩的時候，狗狗怎麼辦？', '如果我們搬家，要怎麼照顧牠？', '我上國中、功課變多以後，誰可以一起陪狗狗？'],
      ok: '我們聊完以後的生活了！',
      tip: '先想好「如果我不在家」怎麼辦：可以請誰幫忙、附近有沒有可靠的寄宿地方。先替牠準備好，就是對牠一輩子的承諾。' }
  ];
  /* 討論結果：四種狀態＋一段文字紀錄（存在 F.ts／F.tn）。「已經討論」不等於家庭已經準備好，評估表會分開看 */
  const TS = [['none', '還沒討論', '💤'], ['talk', '已經討論', '💬'], ['owner', '已經安排負責人', '🙋'], ['more', '還需要更多準備', '🧰']];
  PT.forEach(t => { if (F.t[t.id] && !F.ts[t.id]) F.ts[t.id] = 'talk' });   /* 舊紀錄：以前按過「完成」的當作「已經討論」 */
  const tst = id => F.ts[id] || 'none';
  const tsl = id => TS.find(x => x[0] == tst(id));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const DAYS = PT.map(t => t.d);
  const done = id => !!F.t[id];
  const qOn = (id, i) => (F.tq[id] || []).includes(i);
  const nDone = () => PT.filter(t => done(t.id)).length;
  const inPlay = () => !!document.querySelector('.lf');
  const curDay = () => (typeof S != 'undefined' && S.day) || 0;
  const open = t => !inPlay() || t.d <= curDay() || done(t.id);   // 30 天中：到那天才開放；其他地方（必修課）全部開放
  const dd = d => String(d).padStart(2, '0');

  /* 依調查回答給每個任務一句個別提醒 */
  const pnote = t => {
    if (!F.q1) return '';
    if (F.q1 == 'D') return '你說家人目前不同意養狗。可以先聽聽家人擔心什麼，把這個任務當成一次溝通的機會。';
    if (F.q1 == 'C') return '你還沒和家人討論過養狗。這個任務就是一個很好的開始！';
    const m = {
      care: has('daily') || has('away') ? `家長願意${[has('daily') && '幫忙每天的照顧', has('away') && '在你外出時幫忙'].filter(Boolean).join('、')}，可以一起把每一項排清楚。` : F.q1 == 'B' ? '你說主要由你負責，也想想你不在家的時候誰能幫忙。' : '',
      cost: has('pay') || has('buy') ? `家長願意${[has('pay') && '幫忙出錢', has('buy') && '幫忙買用品'].filter(Boolean).join('、')}，可以一起說好每個月最多花多少錢。` : '你還不確定家人能不能幫忙出錢，這次可以好好問問。',
      vet: has('vet') ? '家長願意陪狗狗看醫生，可以先一起找好附近的動物醫院。' : '看醫生通常要有大人陪，問問家長生病時能不能一起去。',
      future: has('away') ? '家長願意在你外出時幫忙，也想想全家一起出門時怎麼辦。' : '想想你上學、全家出遊時，牠可以交給誰。'
    };
    return m[t.id] || '';
  };

  /* ---------- 1. 家長支持度調查（評估最後一題後、配對前） ---------- */
  window.famSurvey = next => {
    if (document.querySelector('.fsv')) return;
    const m = document.createElement('div'); m.className = 'rgm fsv'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'fsvt');
    /* 給小朋友的版本：家人的回答做成「對話泡泡」，可以幫的忙做成「貼紙」；仍然存成 q1／q2，評估表照常使用 */
    m.innerHTML = `<form class="rgb fsb kid" novalidate><i class="fsi">${EI('users-three')}</i><h2 id="fsvt">家人怎麼說？</h2><p class="rgs">養狗是全家人的事。想一想，家人聽到你想養狗會怎麼說？</p>
<section class="kq"><h3><i>💬</i>家人最可能說哪一句？</h3><div class="ksay">${Q1.map(([k]) => `<label class="kbub${F.q1 == k ? ' on' : ''}"><input type="radio" name="q1" value="${k}"${F.q1 == k ? ' checked' : ''}><i>${Q1K[k][0]}</i><span>${Q1K[k][1]}</span></label>`).join('')}</div></section>
<section class="kq"><h3><i>🤝</i>家人可以幫什麼忙？<small>點一下貼上貼紙，可以貼很多張</small></h3><div class="kstk">${Q2.map(([k]) => `<label class="kst2${has(k) ? ' on' : ''}"><input type="checkbox" name="q2" value="${k}"${has(k) ? ' checked' : ''}><i>${Q2K[k][0]}</i><span>${Q2K[k][1]}</span></label>`).join('')}</div></section>
<p class="fsn">家人還沒答應也沒關係！這不代表你不適合養狗，只是幫你想想要怎麼和家人聊。</p><em class="rge" id="fse"></em>
<button type="submit" class="rgo">好了！看看適合我的狗狗 →</button><button type="button" class="rgh">← 回上一題</button></form>`;
    const f = m.querySelector('form'), er = m.querySelector('#fse');
    f.addEventListener('change', e => {
      const x = e.target; er.textContent = '';
      if (x.name == 'q2') { const un = f.querySelector('[value=unsure]'); if (x.value == 'unsure' && x.checked) f.querySelectorAll('[name=q2]').forEach(c => { if (c != un) c.checked = false }); else if (x.checked) un.checked = false }
      f.querySelectorAll('.kbub,.kst2').forEach(l => l.classList.toggle('on', l.querySelector('input').checked));
      if (x.checked) { const l = x.closest('label'); l.classList.remove('kpop'); void l.offsetWidth; l.classList.add('kpop') }
    });
    f.addEventListener('submit', ev => {
      ev.preventDefault(); const a = f.querySelector('[name=q1]:checked'), b = [...f.querySelectorAll('[name=q2]:checked')].map(x => x.value);
      if (!a) { er.textContent = '先點一個家人可能會說的話吧！'; f.querySelector('[name=q1]').focus(); return }
      if (!b.length) { er.textContent = '貼上至少一張貼紙喔（不知道的話，就貼「還不知道」）'; return }
      F.q1 = a.value; F.q2 = b; F.sAt = Date.now(); save();
      m.classList.add('out'); setTimeout(() => m.remove(), 300);
      const r = f.querySelector('.rgo').getBoundingClientRect(); if (typeof burst == 'function') burst(r.left + r.width / 2, r.top + r.height / 2);
      next && next();
    });
    m.querySelector('.rgh').addEventListener('click', () => { m.remove(); if (typeof setup == 'function') setup() });
    document.body.append(m);
  };

  /* ---------- 2. 親子任務 ---------- */
  const card = t => {
    const ok = done(t.id), op = open(t);
    return `<li class="ptc${ok ? ' ok' : ''}${op ? '' : ' lock'}"><button type="button" data-pt="${op ? 'open' : 'lock'}" data-id="${t.id}"${op ? '' : ' aria-disabled="true"'}><i class="pti">${IC[t.id]}</i><span><small>親子任務・DAY ${dd(t.d)}</small><b>${t.t}</b><em>${op ? `${tsl(t.id)[2]} ${tsl(t.id)[1]}${F.tn[t.id] ? '・有紀錄' : ''}` : `DAY ${dd(t.d)} 開放`}</em></span></button></li>`;
  };
  const listHTML = () => `<ul class="ptl">${PT.map(card).join('')}</ul>`;

  /* 30 天中開視窗時先暫停翻頁，關掉後恢復原本的速度 */
  const pause = () => { if (inPlay() && S.sp && !run.ps) { run.ps = S.sp; S.sp = 0 } };
  const resume = () => { if (document.querySelector('.ptm')) return; if (run.ps) { S.sp = run.ps; run.ps = 0; if (typeof sched == 'function') sched() } };

  const taskModal = (t, auto) => {
    document.querySelectorAll('.ptm').forEach(x => x.remove());
    pause();
    const m = document.createElement('div'); m.className = 'ptm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.dataset.id = t.id;
    const pn = pnote(t), ok = done(t.id);
    m.innerHTML = `<div class="ptb${ok ? ' ok' : ''}"><button class="ach-x" data-pt="x" aria-label="關閉">✕</button>
<div class="pth"><i class="pti">${IC[t.id]}</i><div><span class="ptg">${EI('chat-circle-dots')}親子任務・DAY ${dd(t.d)}</span><h2>${t.t}</h2></div></div>
<p class="pts">${t.sc}</p>
<p class="ptw">⚠️ 養狗要全家一起決定、一起幫忙喔！</p>
<div class="pqs"><small>💬 ① 拿這些問題問問家人</small>${t.qs.map((q, i) => { const on = qOn(t.id, i); return `<button type="button" class="pqb${on ? ' on' : ''}" data-pt="q" data-q="${i}" aria-pressed="${on}"><span>「${q}」</span><em>${on ? '✓ 聊過了' : '聊過就點一下'}</em></button>` }).join('')}</div>
${pn ? `<p class="ptn">${pn}</p>` : ''}
<div class="pst"><small>📝 ② 聊得怎麼樣？點一個</small><div class="psc" role="radiogroup" aria-label="討論狀態">${TS.map(([k, n, ic]) => `<button type="button" class="psb ${k}${tst(t.id) == k ? ' on' : ''}" data-pt="st" data-v="${k}" role="radio" aria-checked="${tst(t.id) == k}"><i>${ic}</i>${n}</button>`).join('')}</div>
<label class="pnt"><span>✏️ ③ 記下結果（可以不寫）</span><textarea data-pn="1" rows="3" maxlength="200" placeholder="例：媽媽負責早上餵飯，我負責傍晚散步">${esc(F.tn[t.id] || '')}</textarea></label></div>
<div class="ptt"${ok ? '' : ' hidden'}><small>💡 小知識</small><p>${t.tip}</p></div>
<div class="ptf"><button class="tr2 ol" data-pt="x">${ok ? '關閉' : auto ? '之後再和家人聊' : '先關掉，之後再聊'}</button>${inPlay() ? `<button class="tr2" data-pt="x">繼續 30 天 →</button>` : ''}</div>
</div>`;
    document.body.append(m);
    const k = m.querySelector('.pqb'); setTimeout(() => k && k.focus(), 50);
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close(m) });
    m.addEventListener('click', e => { if (e.target === m) close(m) });
  };
  const close = m => { m.remove(); refresh(); resume() };
  const toggle = (m, on) => {
    const id = m.dataset.id, t = PT.find(x => x.id == id);
    if (on) F.t[id] = { at: Date.now() }; else delete F.t[id]; save();
    const b = m.querySelector('.ptb'); b.classList.toggle('ok', on); m.querySelector('.ptt').hidden = !on;
    const pd = m.querySelector('.pdone'); if (pd) { pd.classList.toggle('on', on); pd.innerHTML = on ? `✓ ${t.ok}<small>${new Date().toLocaleDateString('zh-TW')} 完成・再點一下可以取消</small>` : `🎉 ${t.ok.replace('！', '')}，完成任務！` }
    if (on && !F.ts[id]) F.ts[id] = 'talk'; if (!on) delete F.ts[id]; save();
    if (on) { const s = m.querySelector('.psb.on'); if (s) { const r = s.getBoundingClientRect(); if (typeof burst == 'function') burst(r.left + r.width / 2, r.top + r.height / 2) } }
    const x = m.querySelector('.ptf .ol'); if (x) x.textContent = on ? '關閉' : '先關掉，之後再聊';

    refresh();
  };

  /* 30 天裡的清單視窗 */
  const listModal = () => {
    document.querySelectorAll('.ptm').forEach(x => x.remove()); pause();
    const m = document.createElement('div'); m.className = 'ptm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    m.innerHTML = `<div class="ptb"><button class="ach-x" data-pt="x" aria-label="關閉">✕</button><div class="pth"><i class="pti">${EI('users-three')}</i><div><span class="ptg">${EI('chat-circle-dots')}FAMILY · TALK</span><h2>和家人一起聊的任務</h2></div></div>
<p class="pts">每到第 7、14、21、28 天，會開放一個要和家長一起討論的任務。還沒聊的可以先保留，之後再回來記錄。</p><p class="ptp">已經聊過 <b>${nDone()} / ${PT.length}</b></p>${listHTML()}</div>`;
    document.body.append(m);
    m.addEventListener('click', e => { if (e.target === m) close(m) });
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close(m) });
  };

  /* 左側的「親子任務」按鈕（只在 30 天日曆裡） */
  const pillHTML = () => { const pend = PT.some(t => open(t) && !done(t.id)); return `${EI('chat-circle-dots')}<span>親子任務</span><b>${nDone()}/${PT.length}</b>${pend ? '<i class="ptd" aria-label="有任務還沒完成"></i>' : ''}` };
  window.ptStart = () => {
    return; /* v131 「一生」不再顯示「親子任務」按鈕 */
    const h = document.querySelector('#hud'); if (!h || document.querySelector('#ptp')) return;
    const b = document.createElement('button'); b.id = 'ptp'; b.type = 'button'; b.dataset.pt = 'list'; b.innerHTML = pillHTML();
    h.append(b);
  };
  window.ptDay = d => {
    refresh();
    const t = PT.find(x => x.d == d);
    /* v92：30 天裡不再自動跳出親子任務視窗；任務仍可從左側「親子任務」按鈕和必修課打開 */
  };

  /* 必修課「家庭分工」分頁裡的親子任務清單（快速瀏覽：四個都能看） */
  window.ptLab = () => ''; /* v131 必修課不再列出親子任務 */
  const ptLabOld = () => `<div class="ptlab"><div class="ftop"><h3>${EI('chat-circle-dots')}和家人一起聊的任務</h3><span class="sc3">已經聊過 ${nDone()} / ${PT.length}</span></div><p class="lx">排好分工之後，和家長真的坐下來聊一聊。點任務看討論問題，聊完記下結果。</p>${listHTML()}</div>`;

  const refresh = () => {
    const p = document.querySelector('#ptp'); if (p) p.innerHTML = pillHTML();
    document.querySelectorAll('.ptlab').forEach(s => { s.outerHTML = window.ptLab() });
    document.querySelectorAll('.ptm .ptl').forEach(l => { l.outerHTML = listHTML() });
    document.querySelectorAll('.ptm .ptp b').forEach(b => { b.textContent = `${nDone()} / ${PT.length}` });
    document.querySelectorAll('.fam-rp').forEach(s => { s.outerHTML = window.famReport() });
    if (window.lmapRefresh) lmapRefresh(); /* 必修課的學習地圖：家庭分工的完成度跟著更新 */
  };

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pt]'); if (!b) return; const a = b.dataset.pt;
    if (a == 'list') listModal();
    else if (a == 'open') { const t = PT.find(x => x.id == b.dataset.id); if (t) taskModal(t) }
    else if (a == 'lock') { const t = PT.find(x => x.id == b.dataset.id); const em = b.querySelector('em'); if (em && t) { em.textContent = `走到 DAY ${dd(t.d)} 就會開放`; b.classList.add('shk'); setTimeout(() => b.classList.remove('shk'), 400) } }
    else if (a == 'x') { const m = b.closest('.ptm'); if (m) close(m) }
    else if (a == 'done') { const m = b.closest('.ptm'); if (m) toggle(m, !done(m.dataset.id)) }
    else if (a == 'st') { /* 選討論狀態：選「還沒討論」以外的，就算這個任務聊過了 */
      const m = b.closest('.ptm'), id = m.dataset.id, v = b.dataset.v, was = done(id);
      if (v == 'none') delete F.ts[id]; else F.ts[id] = v;
      m.querySelectorAll('.psb').forEach(x => { const on = x.dataset.v == v; x.classList.toggle('on', on); x.setAttribute('aria-checked', on) });
      if ((v != 'none') != was) toggle(m, v != 'none'); else { save(); refresh() }
    }
    else if (a == 'q') { /* 每一個問題聊過就點一下（簡單紀錄，存在這台裝置） */
      const m = b.closest('.ptm'), id = m.dataset.id, i = +b.dataset.q, L = F.tq[id] = F.tq[id] || [], on = !L.includes(i);
      F.tq[id] = on ? [...L, i] : L.filter(x => x != i); save();
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.querySelector('em').textContent = on ? '✓ 聊過了' : '聊過就點一下';
    }
  });
  document.addEventListener('change', e => { const c = e.target.closest('[data-pt=ck]'); if (c) toggle(c.closest('.ptm'), c.checked) });
  document.addEventListener('input', e => { const n = e.target.closest('[data-pn]'); if (!n) return; const id = n.closest('.ptm').dataset.id, v = n.value.trim(); if (v) F.tn[id] = n.value.slice(0, 200); else delete F.tn[id]; save() });

  /* ---------- 3. 模擬評估表：家人的支持 ---------- */
  const STA = { good: ['家人已經支持', 'good'], talk: ['已經聊過一點', 'talk'], todo: ['還沒聊', 'todo'], prep: ['還要多準備', 'prep'] };
  const rows = () => {
    const unsure = has('unsure'), weak = F.q1 == 'C' || F.q1 == 'D' || !F.q1;
    /* 看討論狀態，不只看有沒有聊過：安排好負責人＋家長願意幫忙才算「已具備支持」；還需要更多準備就顯示需要準備 */
    const st = (help, id) => { const s = tst(id); return s == 'owner' ? (help ? 'good' : 'talk') : s == 'talk' ? 'talk' : s == 'more' ? 'prep' : help ? 'todo' : (weak || unsure) ? 'prep' : 'todo' };
    const q1s = F.q1 == 'A' ? 'good' : F.q1 == 'B' ? 'talk' : F.q1 == 'C' ? (nDone() ? 'talk' : 'todo') : F.q1 == 'D' ? (nDone() >= 2 ? 'talk' : 'prep') : 'todo';
    const q1d = { A: '家人支持，也願意一起照顧。', B: '家人支持，不過主要由你負責。', C: nDone() ? '一開始還沒聊過，這 30 天裡已經和家人聊過了。' : '還沒有和家人討論過想養狗這件事。', D: '家人目前不同意養狗，還需要多一些溝通。' }[F.q1] || '還沒有回答「家人怎麼說」的問題。';
    const tx = (help, id, h) => `${h ? '家長願意' + h + '。' : '家人能幫什麼忙，還不確定。'}親子討論：${tsl(id)[1]}。${F.tn[id] ? `討論結果：「${esc(F.tn[id])}」` : ''}`;
    const hs = ks => ks.filter(has).map(q2n).join('、');
    return [
      { n: '家人願不願意幫忙', s: q1s, d: q1d },
      { n: '日常照顧分工', k: '日常照顧的分工', s: st(has('daily'), 'care'), d: tx(has('daily'), 'care', hs(['daily'])) },
      { n: '養狗的錢怎麼安排', k: '每月的飼養預算', s: st(has('pay') || has('buy'), 'cost'), d: tx(0, 'cost', hs(['pay', 'buy'])) },
      { n: '生病和突然發生的事', k: '生病時怎麼帶牠看醫生', s: st(has('vet') || has('pay'), 'vet'), d: tx(0, 'vet', hs(['vet', 'pay'])) },
      { n: '外出及未來生活', k: '外出時的照顧安排', s: st(has('away'), 'future'), d: tx(0, 'future', hs(['away'])) }
    ];
  };
  const advice = R => {
    const need = R.slice(1).filter(r => r.s == 'todo' || r.s == 'prep').map(r => r.k);
    const j = a => a.length > 1 ? a.slice(0, -1).join('、') + '和' + a[a.length - 1] : a[0];
    let s = '';
    if (!F.q1) s = '你還沒有回答「家人怎麼說」的問題。回到「評估」重新走一次，就能知道家人可以怎麼幫你。';
    else if (F.q1 == 'D') s = '家人目前還不同意養狗，這不代表你不適合，只是還需要更多溝通。可以先聽聽家人擔心的是什麼，例如費用、時間或誰來照顧，再一起想辦法。';
    else if (F.q1 == 'C') s = nDone() ? '你已經開始和家人聊養狗這件事了，這是很重要的一步。' : '你還沒和家人討論過養狗。先找一個大家都有空的時間，說說你為什麼想養狗吧。';
    else s = nDone() == PT.length ? '你和家人已經把照顧、花費、看醫生和以後的安排都討論過了，大家都清楚自己的責任。' : '你已經開始了解養狗需要哪些家庭支持。';
    if (F.q1 && need.length) s += `接下來可以和家人一起討論${j(need)}，讓每個人都清楚自己的責任。`;
    if (F.q1 == 'B') s += '你說主要由你負責，也記得替自己準備「我忙不過來時」的幫手。';
    if (has('unsure')) s += '家人能幫哪些忙還不確定，可以直接問問看，這樣準備起來更放心。';
    return s;
  };
  window.famReport = () => {
    const R = rows();
    /* 評估表裡只放精簡版：五個項目＋狀態；個別提醒與說明收在「看提醒」裡 */
    return `<section class="fam-rp mini"><div class="mrh"><small>FAMILY · SUPPORT · 家人的支持</small><b>${nDone()}<em> / ${PT.length} 親子任務聊過</em></b></div>
<ul class="fmr">${R.map(r => `<li class="${STA[r.s][1]}" title="${r.d.replace(/<[^>]+>/g, '')}"><b>${r.n}</b><span class="fms">${STA[r.s][0]}</span></li>`).join('')}</ul>
<details class="fmd"><summary>看個別提醒</summary><p class="fma">${EI('chat-circle-dots')}<span>${advice(R)}</span></p><ul class="fmx">${R.map(r => `<li><b>${r.n}</b>${r.d}</li>`).join('')}</ul></details>
<p class="mrs">不會影響評估分數，也不代表你適不適合養狗</p>
<button class="mrb" data-pt="list">親子任務 →</button></section>`;
  };
  /* ---------- 4. 家庭分工（配對按「就是牠了！」之後、取名與一生之前） ----------
     原本在必修課第 06 堂，移到這裡。每格最多 2 張卡；「我」不限次數，其他家人最多 2 項。
     分工內容在這次瀏覽中保留（回配對再進來還在），按「完成分工」時把已分配的任務數交給成就系統。 */
  const FTa = [['feed', '每日餵食'], ['water', '更換飲水'], ['walk', '每天散步'], ['play', '陪伴與遊戲'], ['groom', '梳毛與清潔'], ['env', '環境整理'], ['vet', '安排看醫生']], FCc = ['#F09A55', '#6FA0C0', '#8FB59A', '#C99A3B', '#B58BC0', '#D9564A'];
  const FD = { mem: [{ id: 'm0', n: '我' }, { id: 'm1', n: '爸爸' }, { id: 'm2', n: '媽媽' }, { id: 'm3', n: '其他家人' }], nx: 4, as: {}, sel: null, warn: null, cp: 0 };
  /* 小朋友版：每項工作配一個圖示、每位家人配一個頭像 */
  const /* v146 每項工作寫清楚：小朋友可以幫什麼、哪裡要大人負責 */ FTH = { feed: '你可以幫忙裝飯，種類和份量請大人確認', water: '你可以每天洗碗、換乾淨的水', walk: '你可以一起走，牽繩和安全由大人負責', play: '你可以陪牠玩，也要讓牠休息', groom: '你可以幫忙梳毛，洗澡、剪指甲找大人', env: '你可以收玩具，清潔劑由大人使用', vet: '由大人帶牠去，你可以幫忙記錄' }, FTB = ['feed', 'walk', 'groom', 'vet'], FTE = { feed: '🍚', water: '💧', walk: '🦮', play: '🎾', groom: '🛁', env: '🧹', vet: '🏥' }, FME = { m0: '🧒', m1: '👨', m2: '👩', m3: '👵' }, famE = id => FME[id] || '🙂';
  const FSL = 2, famMax = id => id == 'm0' ? Infinity : 2, famAt = t => FD.as[t] || [], famCnt = id => FTa.filter(t => famAt(t[0]).includes(id)).length,
    famN = id => (FD.mem.find(m => m.id == id) || { n: '?' }).n, famC = id => FCc[Math.max(0, FD.mem.findIndex(m => m.id == id)) % FCc.length],
    famDone = () => FTa.filter(t => famAt(t[0]).length).length;
  const famPut = (t, id) => {
    const a = famAt(t);
    if (a.includes(id)) { FD.warn = famN(id) + '已經在這一格囉！'; return false }
    if (a.length >= FSL) { FD.warn = '這一格已經有 2 個人了，先拿掉一個再放。'; return false }
    if (famCnt(id) >= famMax(id)) { FD.warn = famN(id) + '已經負責 2 項了，換別的家人試試看！'; return false }
    FD.as[t] = [...a, id]; FD.warn = null; return true;
  };
  const famBody = () => {
    const n = famDone(), cnt = {}; FTa.forEach(t => famAt(t[0]).forEach(a => { cnt[a] = (cnt[a] || 0) + 1 }));
    const mx = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
    const note = n == 0 ? '👉 把家人卡片拖到工作格子裡（也可以先點卡片，再點格子）。' : n < 7 ? `加油！還有 ${7 - n} 項工作沒有人負責。` : (mx && mx[1] >= 4 ? `${famN(mx[0])}負責了 ${mx[1]} 項，好辛苦！找家人分擔一下吧。` : FTB.some(t => famAt(t).every(x => x == 'm0')) ? `「${FTa.filter(t => FTB.includes(t[0]) && famAt(t[0]).every(x => x == 'm0')).map(t => t[1]).join('、')}」只有你一個人，記得再加一位大人喔！` : '🎉 7 項工作都有人負責了！記得和家人一起確認喔。');
    return `<div class="ftop"><p class="lx">照顧狗狗是全家人的事！你可以幫忙，花錢和看醫生由大人負責。</p><span class="sc3">完成 ${n} / 7</span></div><div class="kprog" aria-hidden="true"><i style="width:${n / 7 * 100}%"></i></div>
<div class="fadd"><input id="fadd" maxlength="4" placeholder="還有誰？例如：姊姊"><button class="tr2 sm" data-fa="add">加入</button></div>
<div class="ftray">${FD.mem.map(m => `<div class="fcd ${FD.sel == m.id ? 'sel' : ''} ${famCnt(m.id) >= famMax(m.id) ? 'full' : ''}" data-mid="${m.id}" style="--c:${famC(m.id)}"><i class="fce">${famE(m.id)}</i><b>${m.n}</b><em class="fct">${m.id == 'm0' ? famCnt(m.id) + ' 項' : famCnt(m.id) + '/2'}</em>${m.id == 'm0' ? '' : `<button class="fx" data-fa="rm" data-id="${m.id}" aria-label="移除${m.n}">×</button>`}</div>`).join('')}</div>
<div class="fgrid">${FTa.map((t, i) => { const a = famAt(t[0]); return `<div class="fsl ${a.length ? 'ok' : ''}" data-t="${t[0]}"><i class="fte">${FTE[t[0]]}</i><b>${t[1]}</b><small class="fth">${FTH[t[0]]}</small><div class="fdp">${a.map(x => `<span class="fas" style="--c:${famC(x)}">${famE(x)} ${famN(x)}<button data-fa="clr" data-t="${t[0]}" data-id="${x}" aria-label="取消${famN(x)}">×</button></span>`).join('')}${a.length ? a.length < FSL ? '<em>還能再放 1 人</em>' : '' : '<em>誰來負責？</em>'}</div></div>` }).join('')}</div>
<p class="fnote ${FD.warn ? 'w' : ''}">${FD.warn || note}</p><div class="fbt"><button class="lk" data-fa="reset">重新分配</button><button class="lk" data-fa="copy">${FD.cp ? '已複製 ✓' : '複製分工表'}</button></div>`;
  };
  window.famStep = next => {
    if (document.querySelector('.fdm')) return;
    const m = document.createElement('div'); m.className = 'fdm'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'fdt');
    m.innerHTML = `<div class="fdb"><div class="pth"><i class="pti">${EI('users-three')}</i><div><span class="ptg">${EI('chat-circle-dots')}FAMILY · TEAM</span><h2 id="fdt">家庭分工</h2></div></div><div class="fdw"></div>
<div class="ptf"><button class="tr2 ol" data-fd="back">← 回配對</button><button class="tr2" data-fd="go">完成分工，替牠取名字 →</button></div></div>`;
    const W = m.querySelector('.fdw'), draw = () => { W.innerHTML = famBody() };
    draw();
    m.addEventListener('click', e => {
      const fd = e.target.closest('[data-fd]');
      if (fd) { if (fd.dataset.fd == 'go') { window.achLab && achLab('fam', famDone()); F.fa = famDone(); save(); m.remove(); next && next() } else m.remove(); return }
      const sl = e.target.closest('.fsl'); if (sl && FD.sel && !e.target.closest('button')) { famPut(sl.dataset.t, FD.sel); FD.sel = null; draw(); return }
      const fb = e.target.closest('[data-fa]'); if (!fb) return; const o = fb.dataset.fa;
      if (o == 'add') { const v = (m.querySelector('#fadd').value || '').trim().slice(0, 4); if (v && FD.mem.length < 6) FD.mem.push({ id: 'm' + FD.nx++, n: v }) }
      else if (o == 'rm') { FD.mem = FD.mem.filter(x => x.id != fb.dataset.id); for (const k in FD.as) FD.as[k] = FD.as[k].filter(x => x != fb.dataset.id); if (FD.sel == fb.dataset.id) FD.sel = null; FD.warn = null }
      else if (o == 'clr') { const k = fb.dataset.t; FD.as[k] = famAt(k).filter(x => x != fb.dataset.id); FD.warn = null }
      else if (o == 'reset') { FD.as = {}; FD.sel = null; FD.warn = null }
      else if (o == 'copy') { const t = '我的家庭照護分工表\n' + FTa.map(x => x[1] + '：' + (famAt(x[0]).map(famN).join('、') || '（未安排）')).join('\n'); try { navigator.clipboard.writeText(t) } catch (_) {} FD.cp = 1 }
      draw(); if (o == 'add') { const i = m.querySelector('#fadd'); i && i.focus() }
    });
    m.addEventListener('keydown', e => {
      if (e.key == 'Enter' && e.target.id == 'fadd') { const v = e.target.value.trim().slice(0, 4); if (v && FD.mem.length < 6) FD.mem.push({ id: 'm' + FD.nx++, n: v }); draw(); const i = m.querySelector('#fadd'); i && i.focus() }
      else if (e.key == 'Escape') m.remove();
    });
    /* 拖曳家人卡片到任務格；沒有拖動就當成「點選」 */
    m.addEventListener('pointerdown', e => {
      const c = e.target.closest('.fcd'); if (!c || e.target.closest('button')) return;
      const sx = e.clientX, sy = e.clientY, id = c.dataset.mid; let gh = null;
      const mv = ev => {
        if (!gh && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 6) { gh = c.cloneNode(true); gh.className = 'fcd fgh'; gh.style.cssText = c.style.cssText; document.body.append(gh) }
        if (gh) { gh.style.left = ev.clientX + 'px'; gh.style.top = ev.clientY + 'px'; m.querySelectorAll('.fsl.ov').forEach(x => x.classList.remove('ov')); const el = document.elementFromPoint(ev.clientX, ev.clientY), s2 = el && el.closest('.fsl'); if (s2 && m.contains(s2)) s2.classList.add('ov') }
      };
      const up = ev => {
        removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
        if (gh) { const el = document.elementFromPoint(ev.clientX, ev.clientY), s2 = el && el.closest('.fsl'); gh.remove(); if (s2 && m.contains(s2) && ev.type == 'pointerup') { famPut(s2.dataset.t, id); FD.sel = null } }
        else FD.sel = FD.sel == id ? null : id;
        draw();
      };
      addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up); e.preventDefault();
    });
    document.body.append(m);
    const r = m.querySelector('.fdb').getBoundingClientRect(); if (typeof burst == 'function') burst(r.left + r.width / 2, r.top + 60);
  };

  window.famData = () => JSON.parse(JSON.stringify(F));
})();
