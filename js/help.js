/* ===== 遊玩說明：右上角「說明」按鈕＋說明視窗 =====
   放在聲音按鈕那一排的最左邊（要在 audio.js、ach.js 之後載入）。 */
(() => {
  const STEPS = ['評估', '配對', '一生', '回憶錄', '模擬評估表', '必修課'];
  const QA = [
    ['為什麼要進行 30 天體驗？',
      `<p>養一隻狗是 10–15 年的承諾。這裡把一隻狗的一生濃縮成 <b>30 頁日曆</b>：幼年、青年、中年、老年，每個階段大約一週。</p>
       <p>在真的帶牠回家之前，先用 30 天預演每天的照顧、花費和突發狀況，看看自己和家人準備好了沒有。</p>`],
    ['每天需要完成哪些事情？',
      `<ul><li>讀當天的情境，從 <b>三個選項</b> 選一種照顧方式。選項下方會標示「花時間」「花基金」或「先放著」。</li>
       <li>選完會看到結果，日曆自動翻到下一天；只有文字的頁面看完也會自己翻。</li>
       <li><b>突發事件</b> 會跳出視窗，要在 15 秒內決定，時間到就等於選了「先放著」。</li>
       <li>第 7、14、21、28 天有 <b>親子任務</b>，可以和家人一起討論後勾選完成。</li></ul>`],
    ['健康、心情和羈絆代表什麼？',
      `<dl><dt><i style="background:#7C9A68"></i>健康</dt><dd>牠的身體狀況。飲食、清潔、運動、就醫做得好會上升，拖延或省略會下降。</dd>
       <dt><i style="background:#DE7228"></i>心情</dt><dd>牠過得開不開心、有沒有安全感。耐心陪伴會上升，責罵或忽略會下降。</dd>
       <dt><i style="background:#E49BB9"></i>羈絆</dt><dd>你和牠之間的信任。選對牠長久有益的做法會加深，選「先放著」會變淡。</dd></dl>
       <p class="hp-s">三項都是 0–100。健康或心情低於 40，狗狗會看起來沒精神。旁邊的「累計花費」記錄 30 天花在牠身上的錢。</p>`],
    ['每天的選擇會影響後續結果嗎？',
      `<p><b>會。</b>每個選擇都會立刻改變數值，而且一路累積到第 30 天，不會重來。</p>
       <ul><li>不同犬種在意的事不一樣：精力旺盛的狗沒散步、怕孤單的狗被放著，扣得比較多。</li>
       <li>健康和心情的高低，會改變狗狗的模樣，也會改變最後的一生回顧。</li>
       <li>突發事件來不及決定，羈絆也會跟著下降。</li></ul>`],
    ['最後會得到什麼評估結果？',
      `<ul><li><b>回憶錄</b>：每天的選擇變成一張照片，標出做得好、普通、可以更好。</li>
       <li><b>模擬評估表</b>：好選擇的比例、六大照顧面向（飲食、清潔、運動、情感、環境與訓練、醫療）、最後的健康與心情，還有家庭支持度和成就紀錄。</li>
       <li><b>成果小卡</b>：用手機掃 QR 碼帶回家收藏。</li>
       <li><b>成為飼主的必修課</b>：補上還不熟的照顧知識。</li></ul>
       <p class="hp-s">評估是幫你看見自己的準備程度，不是考試，也不代表你適不適合養狗。</p>`]
  ];
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.3 1-1.3 1.9v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17.2" r="1.25" fill="currentColor"/></svg>';

  window.helpOpen = () => {
    if (document.querySelector('.hp-m')) return;
    const m = document.createElement('div'); m.className = 'hp-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'hpt');
    m.innerHTML = `<div class="hp-b"><button class="ach-x hp-x" aria-label="關閉">✕</button><small class="ach-e">HOW TO PLAY</small><h2 id="hpt">遊玩說明</h2>
<p class="hp-l">用 30 天，陪一隻狗走完一生。先回答幾個問題找到最合拍的狗，再一天一天做出照顧的選擇。</p>
<ol class="hp-f">${STEPS.map((s, i) => `<li><b>0${i + 1}</b>${s}</li>`).join('')}</ol>
<div class="hp-g">${QA.map(([q, a], i) => `<section class="hp-c"><h3><span>Q${i + 1}</span>${q}</h3>${a}</section>`).join('')}</div>
<p class="hp-t"><b>操作小提示</b>點上方步驟列可以回到首頁、評估或配對；在「一生」裡可以按 ⏸ 暫停，或切換 1×／2×／4× 速度。右上角是成就收藏和聲音設定。</p>
<button class="tr2 hp-ok">知道了，開始吧 →</button></div>`;
    const close = () => { m.remove(); btn.focus() };
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.hp-x,.hp-ok')) close() });
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close() });
    document.body.append(m); m.querySelector('.hp-x').focus();
  };

  const btn = document.createElement('button'); btn.id = 'hlpb'; btn.type = 'button'; btn.setAttribute('aria-label', '遊玩說明'); btn.title = '遊玩說明';
  btn.innerHTML = IC + '<span>遊玩說明</span>';
  btn.addEventListener('click', () => window.helpOpen());
  const mount = () => { const r = document.querySelector('#sndw .sndr'); if (r && !btn.isConnected) r.prepend(btn); else if (!r) setTimeout(mount, 200) };
  mount();
})();
