/* ===== 遊玩說明：右上角按鈕＋圖文說明視窗 =====
   內容：為什麼要體驗 30 天、流程、每天要做的事、三個數值、選擇的影響、最後的結果。
   按鈕放在成就按鈕左邊（#sndw .sndr 裡），掃描模式（手機看小卡）時會跟著聲音按鈕一起隱藏。 */
(() => {
  const img = k => (typeof A != 'undefined' && A[k]) || '';
  const ic = {
    q: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2.9-1.2 1.8v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.25" fill="currentColor"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8.5 15.2l2.3 2.2 4.7-4.7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" fill="currentColor"/></svg>',
    fam: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="7.5" r="3" fill="currentColor"/><circle cx="16.5" cy="9" r="2.4" fill="currentColor"/><path d="M2.5 20c.4-4 2.6-6.5 5.5-6.5s5.1 2.5 5.5 6.5zM13.8 20c.2-2.4 1-4.4 2.7-5.3 2.4.2 4.3 2 4.8 5.3z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    path: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="18" r="2.4" fill="currentColor"/><circle cx="19" cy="6" r="2.4" fill="currentColor"/><path d="M7 17c6 0 2-9 10-10" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2.5 3" stroke-linecap="round"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8.5L19 7.5V21H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 12h7M9 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  /* 流程六站，跟上方導覽列一致 */
  const FLOW = [['01', '評估', '回答 5 題，了解你的生活'], ['02', '配對', '推薦犬種、家庭分工、取名'], ['03', '一生', '30 天陪牠長大變老'], ['04', '回憶錄', '回顧一起經歷的事'], ['05', '模擬評估表', '看見你的照顧方式'], ['06', '必修課', '補上飼主該懂的事']];
  const STAT = [['#7C9A68', '健康', '身體狀況。飲食、運動、看醫生、清潔都會影響它。'], ['#DE7228', '心情', '有沒有被陪伴、玩耍、不無聊。常被晾著，牠會悶悶不樂。'], ['#E49BB9', '羈絆', '牠有多信任你。用心處理會慢慢累積，一直「先放著」會下降。']];

  const html = () => `<div class="gd-b"><button class="ach-x gd-x" aria-label="關閉">✕</button>
<small class="ach-e">HOW TO PLAY</small><h2 id="gdt">遊玩說明</h2>

<section class="gd-hero"><div class="gd-ht"><span class="gd-k">${ic.q}為什麼要體驗 30 天？</span>
<p>養一隻狗，是十幾年的承諾。這裡把狗狗的<b>一生濃縮成 30 天</b>：從幼年、青年、中年到老年，每一天都是牠生命裡的一段時光。</p>
<p>在真的帶狗回家之前，先體驗一次照顧需要的<b>時間、金錢和耐心</b>，看看自己準備好了沒有。</p></div>
<div class="gd-hi"><img src="${img('golden_sit')}" alt=""><ol class="gd-age"><li>幼年</li><li>青年</li><li>中年</li><li>老年</li></ol></div></section>

<section><h3 class="gd-h">${ic.path}體驗流程</h3>
<ol class="gd-flow">${FLOW.map(([n, t, d]) => `<li><b>${n}</b><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol></section>

<section><h3 class="gd-h">${ic.cal}每天要做什麼？</h3>
<div class="gd-day"><div class="gd-leaf" aria-hidden="true"><small>DAY 05 · 散步</small><b>雨天的散步時間</b><i class="gd-op"><em>A</em>穿雨衣出門走一圈</i><i class="gd-op on"><em>B</em>在家玩嗅聞遊戲</i><i class="gd-op"><em>C</em>今天先放著</i></div>
<ul class="gd-list"><li><b>1</b><span><strong>讀情境，做選擇。</strong>每天的日曆上有一件生活小事，從 A、B、C 裡選一個。選項下方會標示要「花時間」「花基金」，還是「先放著」。</span></li>
<li><b>2</b><span><strong>撕下日曆，進入下一天。</strong>選完後日曆會自己翻頁。畫面上方的速度鈕可以暫停，或切換 1×、2×、4×。</span></li>
<li><b>${ic.bolt}</b><span><strong>突發事件要 15 秒內決定。</strong>時間到沒選，就會當作「先放著」。</span></li>
<li><b>${ic.fam}</b><span><strong>第 7、14、21、28 天有親子任務。</strong>和家人聊一聊照顧、花費、看醫生和未來的安排。</span></li></ul></div></section>

<section><h3 class="gd-h">${ic.play}健康、心情和羈絆代表什麼？</h3>
<div class="gd-stat">${STAT.map(([c, t, d]) => `<div style="--c:${c}"><span class="gd-bar"><i></i></span><b>${t}</b><p>${d}</p></div>`).join('')}</div>
<p class="gd-note">三個數值都是 0–100。健康或心情掉到 40 以下，狗狗會顯得沒精神；畫面上也會記下累計花費。</p></section>

<section class="gd-two"><div><h3 class="gd-h">${ic.path}每天的選擇會影響後面嗎？</h3>
<p><b>會。</b>每個選擇都會改變數值，而且會一路累積到最後，不會每天重來。</p>
<ul class="gd-dots"><li>不同犬種在意的事不一樣，例如活潑的狗被拖延散步，心情掉得更多。</li><li>花掉的錢會累積成總花費。</li><li>家人分工做得好，有些照顧可以少花一點時間。</li></ul></div>
<div><h3 class="gd-h">${ic.doc}最後會得到什麼？</h3>
<ul class="gd-dots"><li><b>回憶錄</b>：30 天裡的照片和故事。</li><li><b>模擬評估表</b>：照顧分數、四個生命階段的表現、健康與心情、總花費、家庭支持度和成就。</li><li><b>成果小卡</b>：掃 QR 碼就能存到手機。</li></ul>
<p class="gd-note">評估表是學習參考，不是「能不能養狗」的判決。</p></div></section>

<button class="tr2 gd-go">我知道了，開始吧 →</button></div>`;

  window.guideOpen = () => {
    if (document.querySelector('.gd-m')) return;
    const m = document.createElement('div'); m.className = 'ach-m gd-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'gdt');
    m.innerHTML = html();
    /* 看說明時暫停 30 天的日曆，關掉再恢復原本的速度 */
    const sp0 = typeof S != 'undefined' ? S.sp : null; if (sp0) S.sp = 0;
    const close = () => { m.remove(); if (sp0 && typeof S != 'undefined' && S.sp === 0) S.sp = sp0; btn.focus() };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.gd-x,.gd-go')) close() });
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close() });
    document.body.append(m); m.querySelector('.gd-x').focus();
  };

  const btn = document.createElement('button'); btn.id = 'gdb'; btn.type = 'button'; btn.setAttribute('aria-label', '遊玩說明');
  btn.innerHTML = ic.q + '<span>遊玩說明</span>';
  btn.addEventListener('click', () => window.guideOpen());
  /* 等聲音按鈕列和成就按鈕都放好，再插到最左邊 */
  const mount = () => { const r = document.querySelector('#sndw .sndr'); if (r && document.getElementById('achb')) r.prepend(btn); else setTimeout(mount, 200) };
  mount();
})();
