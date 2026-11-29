/* ===== 遊玩說明：右上角按鈕＋圖文說明視窗 =====
   內容：為什麼要體驗 30 天、流程、每天要做的事、三個數值、選擇的影響、最後的結果。
   按鈕放在成就按鈕左邊（#sndw .sndr 裡），掃描模式（手機看小卡）時會跟著聲音按鈕一起隱藏。 */
(() => {
  const img = k => (typeof A != 'undefined' && A[k]) || '';
  const ic = {
    q: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2.9-1.2 1.8v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.25" fill="currentColor"/></svg>'
  };
  /* 流程六站，跟上方導覽列一致；每站配一張小插圖 */
  const FLOW = [['01', '評估', '回答 5 題，了解你的生活', 'cgB'], ['02', '配對', '推薦犬種、家庭分工、取名', 'ic_shiba'], ['03', '一生', '30 天陪牠長大變老', 'cvCal'], ['04', '回憶錄', '回顧一起經歷的事', 'golden_play'], ['05', '模擬評估表', '看見你的照顧方式', 'cvDog'], ['06', '必修課', '補上飼主該懂的事', 'cvBag']];
  const STAT = [['#7C9A68', '健康', '身體狀況。飲食、運動、看醫生、清潔都會影響它。', 'cvBowl'], ['#DE7228', '心情', '有沒有被陪伴、玩耍、不無聊。常被晾著，牠會悶悶不樂。', 'golden_play'], ['#E49BB9', '羈絆', '牠有多信任你。用心處理會慢慢累積，一直「先放著」會下降。', 'cgH']];
  /* 一張插圖＋文字的卡片；rev 讓插圖換到右邊，版面有變化 */
  const card = (n, title, pic, body, rev) => `<section class="gd-c gd-pg${rev ? ' rev' : ''}"><div class="gd-pic" aria-hidden="true">${pic}</div><div class="gd-tx"><span class="gd-n">${n}</span><h3>${title}</h3>${body}</div></section>`;

  const html = () => `<div class="gd-b"><button class="ach-x gd-x" aria-label="關閉">✕</button>
<small class="ach-e">HOW TO PLAY</small><h2 id="gdt">遊玩說明</h2>
<p class="gd-lead">在帶狗狗回家之前，先陪牠走完一生。一頁一件事，往後翻就能看完。</p>
<div class="gd-book"><div class="gd-pages">
${card('01', '為什麼要體驗 30 天？',
    `<div class="gd-p1"><img class="a" src="${img('cvCal')}" alt=""><img class="b" src="${img('golden_sit')}" alt=""></div><ol class="gd-age"><li>幼年</li><li>青年</li><li>中年</li><li>老年</li></ol>`,
    `<p>養一隻狗，是十幾年的承諾。這裡把狗狗的<b>一生濃縮成 30 天</b>：從幼年、青年、中年到老年，每一天都是牠生命裡的一段時光。</p>
<p>在真的帶狗回家之前，先體驗一次照顧需要的<b>時間、金錢和耐心</b>，看看自己準備好了沒有。</p>`)}

<section class="gd-c gd-pg gd-fl"><div class="gd-tx"><span class="gd-n">流程</span><h3>六個步驟，從認識自己到成為飼主</h3></div>
<ol class="gd-flow">${FLOW.map(([n, t, d, k]) => `<li><i class="gd-fi"><img src="${img(k)}" alt=""></i><b>${n}</b><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol></section>

${card('02', '每天要做什麼？',
    `<div class="gd-leaf"><small>DAY 05 · 散步</small><b>雨天的散步時間</b><i class="gd-op"><em>A</em>穿雨衣出門走一圈</i><i class="gd-op on"><em>B</em>在家玩嗅聞遊戲</i><i class="gd-op"><em>C</em>今天先放著</i></div><img class="gd-p2" src="${img('cvBowl')}" alt="">`,
    `<ul class="gd-list"><li><b>1</b><span><strong>讀情境，做選擇。</strong>每天的日曆上有一件生活小事，從 A、B、C 裡選一個。選項下方會標示要「花時間」「花基金」，還是「先放著」。</span></li>
<li><b>2</b><span><strong>看小知識，再撕下日曆。</strong>選完會出現說明：你的選擇造成什麼結果、為什麼、正確觀念，以及下次怎麼做。看完按「我懂了」翻到下一天。</span></li>
<li><b class="im"><img src="${img('cgA')}" alt=""></b><span><strong>突發事件要 15 秒內決定。</strong>時間到沒選，就會當作「先放著」。</span></li>
<li><b class="im"><img src="${img('cvHouse')}" alt=""></b><span><strong>第 7、14、21、28 天有親子任務。</strong>和家人聊一聊照顧、花費、看醫生和未來的安排。</span></li></ul>`, 1)}

<section class="gd-c gd-pg gd-st"><div class="gd-tx"><span class="gd-n">03</span><h3>健康、心情和羈絆代表什麼？</h3></div>
<div class="gd-stat">${STAT.map(([c, t, d, k]) => `<div style="--c:${c}"><i class="gd-si"><img src="${img(k)}" alt=""></i><b>${t}</b><span class="gd-bar"><i></i></span><p>${d}</p></div>`).join('')}</div>
<p class="gd-note">三個數值都是 0–100。健康或心情掉到 40 以下，狗狗會顯得沒精神；畫面上也會記下累計花費。</p></section>

${card('04', '每天的選擇會影響後面嗎？',
    `<div class="gd-vs"><figure><img src="${img('golden_play')}" alt=""><figcaption class="up">用心照顧<em>數值一起上升 ↑</em></figcaption></figure><figure><img src="${img('golden_sad')}" alt=""><figcaption class="dn">一直先放著<em>心情、羈絆下降 ↓</em></figcaption></figure></div>`,
    `<p><b>會。</b>每個選擇都會改變數值，而且會一路累積到最後，不會每天重來。</p>
<ul class="gd-dots"><li>不同犬種在意的事不一樣，例如活潑的狗被拖延散步，心情掉得更多。</li><li>花掉的錢會累積成總花費。</li><li>家人分工做得好，有些照顧可以少花一點時間。</li></ul>`)}

${card('05', '最後會得到什麼？',
    `<div class="gd-out"><div class="o1"><span><img src="${img('golden_sleep')}" alt=""></span><b>DAY 12</b></div><div class="o2"><i>78<small>%</small></i><b>模擬評估表</b><s></s><s></s></div><div class="o3"><i></i><b>成果小卡</b></div></div>`,
    `<ul class="gd-dots"><li><b>回憶錄</b>：30 天裡的照片和故事。</li><li><b>模擬評估表</b>：照顧分數、四個生命階段的表現、健康與心情、總花費、家庭支持度和成就。</li><li><b>成果小卡</b>：掃 QR 碼就能存到手機。</li></ul>
<p class="gd-note">評估表是學習參考，不是「能不能養狗」的判決。</p>`, 1)}

</div></div>
<nav class="gd-nav" aria-label="翻頁"><button class="gd-pv" type="button" aria-label="上一頁">‹ 上一頁</button><span class="gd-dots2"></span><button class="gd-nx" type="button" aria-label="下一頁">下一頁 ›</button><button class="tr2 gd-go" type="button">我知道了，開始吧 →</button></nav></div>`;

  window.guideOpen = () => {
    if (document.querySelector('.gd-m')) return;
    const m = document.createElement('div'); m.className = 'ach-m gd-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'gdt');
    m.innerHTML = html();
    /* 看說明時暫停 30 天的日曆，關掉再恢復原本的速度 */
    const sp0 = typeof S != 'undefined' ? S.sp : null; if (sp0) S.sp = 0;
    const close = () => { m.remove(); if (sp0 && typeof S != 'undefined' && S.sp === 0) S.sp = sp0; btn.focus() };
    /* 一張卡片一頁，像翻說明書：上一頁／下一頁、圓點、左右方向鍵、左右滑動 */
    const pgs = [...m.querySelectorAll('.gd-pg')], N = pgs.length, dots = m.querySelector('.gd-dots2');
    pgs.forEach((p, i) => p.insertAdjacentHTML('beforeend', `<span class="gd-folio">${i + 1} / ${N}</span>`));
    dots.innerHTML = pgs.map((_, i) => `<button type="button" aria-label="第 ${i + 1} 頁"></button>`).join('');
    let cur = 0;
    const go = (i, anim) => {
      if (i < 0 || i >= N) return;
      const dir = i > cur ? 'nx' : 'pv', old = pgs[cur];
      pgs.forEach(p => p.classList.remove('on', 'in-nx', 'in-pv', 'out-nx', 'out-pv'));
      if (anim && old !== pgs[i]) { old.classList.add('out-' + dir); pgs[i].classList.add('in-' + dir) }
      pgs[i].classList.add('on'); cur = i;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k == i));
      m.querySelector('.gd-pv').disabled = i == 0;
      m.querySelector('.gd-nx').hidden = i == N - 1; m.querySelector('.gd-go').hidden = i != N - 1;
      m.querySelector('.gd-b').scrollTop = 0;
    };
    go(0);
    m.addEventListener('click', e => {
      if (e.target === m || e.target.closest('.gd-x,.gd-go')) return close();
      if (e.target.closest('.gd-nx')) go(cur + 1, 1); else if (e.target.closest('.gd-pv')) go(cur - 1, 1);
      else { const d = e.target.closest('.gd-dots2 button'); if (d) go([...dots.children].indexOf(d), 1) }
    });
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close(); else if (e.key == 'ArrowRight') go(cur + 1, 1); else if (e.key == 'ArrowLeft') go(cur - 1, 1) });
    let sx = null, sy = 0;
    const book = m.querySelector('.gd-book');
    book.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY });
    book.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1), 1) });
    document.body.append(m); m.querySelector('.gd-x').focus();
  };

  const btn = document.createElement('button'); btn.id = 'gdb'; btn.type = 'button'; btn.setAttribute('aria-label', '遊玩說明');
  btn.innerHTML = ic.q + '<span>遊玩說明</span>';
  btn.addEventListener('click', () => window.guideOpen());
  /* 等聲音按鈕列和成就按鈕都放好，再插到最左邊 */
  const mount = () => { const r = document.querySelector('#sndw .sndr'); if (r && document.getElementById('achb')) r.prepend(btn); else setTimeout(mount, 200) };
  mount();
})();
