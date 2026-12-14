/* ===== 遊玩說明：右上角按鈕＋圖文說明視窗（翻頁式，一頁一件事） =====
   寫給 9–12 歲也看得懂：每頁只講一件事、句子短、少用專有名詞。
   內容跟著目前的操作流程：評估 → 配對 → 30 天一生（選擇 → 小知識視窗 → 翻頁）→ 親子任務 → 離別 → 回憶錄、評估表、必修課。
   按鈕放在成就按鈕左邊（#sndw .sndr 裡），掃描模式（手機看小卡）時會跟著聲音按鈕一起隱藏。
   v129 不再自動跳出（開始體驗後不會馬上出現），只有點右上角「說明」按鈕才打開；右上叉叉、Esc、點視窗外都能關。 */
(() => {
  const img = k => (typeof A != 'undefined' && A[k]) || '';
  const ic = {
    q: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.4 9.3a2.7 2.7 0 1 1 3.8 2.5c-.8.4-1.2.9-1.2 1.8v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.25" fill="currentColor"/></svg>'
  };
  /* 流程六站，跟上方導覽列一致；每站配一張小插圖 */
  const FLOW = [['01', '評估', '領小飼主證，回答 5 個問題', 'cgB'], ['02', '配對', '認識最合拍的狗狗，幫牠取名', 'ic_shiba'], ['03', '一生', '陪牠過 30 天', 'cvCal'], ['04', '回憶錄', '看看你們的回憶', 'golden_play'], ['05', '我的照顧準備報告', '看看你照顧得怎麼樣', 'cvDog'], ['06', '必修課', '學會養狗要知道的事', 'cvBag']];
  const STAT = [['#7C9A68', '健康', '身體好不好。吃飯、運動、看醫生都會影響。', 'cvBowl'], ['#DE7228', '心情', '開不開心。常陪牠玩，牠就會很開心。', 'golden_play'], ['#E49BB9', '信任感', '狗狗有多信任你。用心照顧，信任感會越來越高。', 'cgH']];
  /* 第 7、14、21、28 天的親子任務（同 js/family.js） */
  const FAM = [['07', '家庭照顧分工', 'cvHouse'], ['14', '養狗需要多少錢？', 'cvBag'], ['21', '如果狗狗生病了', 'cgA'], ['28', '未來生活的改變', 'cvCal']];
  /* v105 四種狗狗類型（同 js/data.js 的 D.C4）：每種類型的 30 天任務和場景都不一樣 */
  const TYPE = [['活動與運動需求型', '散步、聞一聞、動腦遊戲', ['ic_husky', 'ic_golden'], '哈士奇・黃金獵犬'], ['行為訓練與生活規律型', '練習規矩、規律的生活', ['ic_shiba', 'ic_corgi'], '柴犬・柯基犬'], ['毛髮與日常清潔型', '梳毛、洗澡、照顧皮膚', ['ic_poodle', 'ic_maltese'], '貴賓犬・馬爾濟斯'], ['個別觀察與日常照護型', '吃飯、健康、每天記錄', ['ic_pom', 'ic_mutt'], '博美犬・米克斯']];
  /* 一張插圖＋文字的卡片；rev 讓插圖換到右邊，版面有變化 */
  const card = (n, title, pic, body, rev) => `<section class="gd-c gd-pg${rev ? ' rev' : ''}"><div class="gd-pic" aria-hidden="true">${pic}</div><div class="gd-tx"><span class="gd-n">${n}</span><h3>${title}</h3>${body}</div></section>`;

  const html = () => `<div class="gd-b"><button class="ach-x gd-x" aria-label="關閉">✕</button>
<small class="ach-e">HOW TO PLAY</small><h2 id="gdt">遊玩說明</h2>
<p class="gd-lead">不用全部看完也能直接玩！有問題時，隨時按右上角的「說明」再打開。</p>
<div class="gd-book"><div class="gd-pages">
${card('01', '為什麼要玩 30 天？',
    `<div class="gd-p1"><img class="a" src="${img('cvCal')}" alt=""><img class="b" src="${img('golden_sit')}" alt=""></div><ol class="gd-age"><li>幼犬</li><li>青年</li><li>成犬</li><li>高齡</li></ol>`,
    `<p>養一隻狗，要照顧牠<b>十幾年</b>。這裡把狗狗的一生變成 <b>30 天</b>。</p>
<p>狗狗會慢慢長大，樣子、家裡的東西和光線都會跟著變：</p>
<ul class="gd-dots"><li><b>幼犬期</b>：剛到家，還在認識環境</li><li><b>青年期</b>：開始建立生活習慣</li><li><b>成犬期</b>：一起學習照顧與健康管理</li><li><b>高齡期</b>：照顧方式也跟著改變</li></ul>`)}

<section class="gd-c gd-pg gd-fl"><div class="gd-tx"><span class="gd-n">02</span><h3>一共有 6 個步驟</h3></div>
<ol class="gd-flow">${FLOW.map(([n, t, d, k]) => `<li><i class="gd-fi"><img src="${img(k)}" alt=""></i><b>${n}</b><strong>${t}</strong><span>${d}</span></li>`).join('')}</ol>
<p class="gd-note">開始評估前，先填好<b>「我的第一張小飼主證」</b>：名字、年齡、想一起做的事、想養的狗。<br>玩到一半可以先離開，<b>進度會自動保存</b>；下次打開網站，就能從上次的地方接著玩，漏掉幾天也不會重來。</p></section>

<section class="gd-c gd-pg gd-fm gd-ty"><div class="gd-tx"><span class="gd-n">03</span><h3>四種狗狗，四種 30 天</h3><p>每隻狗狗都屬於一種類型，<b>每天的任務和場景</b>會跟著不一樣：</p></div>
<ol class="gd-fam">${TYPE.map(([t, d, ks, dogs]) => `<li><i>${ks.map(k => `<img src="${img(k)}" alt="">`).join('')}</i><span>${t}</span><em>${dogs}</em><b>${d}</b></li>`).join('')}</ol>
<p class="gd-note">換一隻狗狗再玩一次，就會遇到不一樣的事喔！</p></section>

${card('04', '每天怎麼玩？',
    `<div class="gd-leaf"><small>DAY 01 · 幼犬期</small><b>新家第一天</b><i class="gd-op on"><em>A</em>在安靜角落放好睡墊</i><i class="gd-op"><em>B</em>每天換地方給牠睡</i><i class="gd-op"><em>C</em>一直抱著牠不放</i></div><img class="gd-p2" src="${img('cvBed')}" alt="">`,
    `<ul class="gd-list"><li><b>1</b><span>讀一讀，<strong>今天發生了什麼事</strong>。</span></li>
<li><b>2</b><span>看<strong>🎯 今天的任務</strong>，從 <strong>A、B、C</strong> 選一個。</span></li>
<li><b>3</b><span>畫面角落會跳出<strong>💡 小知識</strong>，看完就會<strong>翻到下一天</strong>。</span></li></ul>
<p class="gd-note">30 天裡有 22 天要選擇，另外 8 天是一小段故事，會自己翻頁。可以用上方的 ⏸、1×、2×、4× 暫停或加快。</p>`, 1)}

${card('05', '選完看看狗狗的變化',
    `<div class="gd-kn"><span class="gd-kv">🌟 做得很好！</span><ol><li>❤️ 健康 +4</li><li>😊 心情 +4</li><li>🤝 信任感 +2</li></ol><i>自動翻到下一天 →</i></div>`,
    `<p>選完後，<b>健康、心情、信任感</b>的數字會跟著變，狗狗的樣子也會不一樣。</p>
<p class="gd-note">選錯也沒關係！小知識會告訴你為什麼，最後的照顧準備報告也會告訴你哪裡可以做得更好。</p>`)}

<section class="gd-c gd-pg gd-st"><div class="gd-tx"><span class="gd-n">06</span><h3>健康、心情、信任感是什麼？</h3></div>
<div class="gd-stat">${STAT.map(([c, t, d, k]) => `<div style="--c:${c}"><i class="gd-si"><img src="${img(k)}" alt=""></i><b>${t}</b><span class="gd-bar"><i></i></span><p>${d}</p></div>`).join('')}</div>
<p class="gd-note">數字掉到 40 以下，狗狗會沒精神喔。左邊的<b>「累計花費」</b>會記下你一共花了多少錢。</p></section>

${card('07', '選擇會影響後面嗎？',
    `<div class="gd-vs"><figure><img src="${img('golden_play')}" alt=""><figcaption class="up">用心照顧<em>數字一起變高 ↑</em></figcaption></figure><figure><img src="${img('golden_sad')}" alt=""><figcaption class="dn">一直「晚點再說」<em>牠會越來越不開心 ↓</em></figcaption></figure></div>`,
    `<p><b>會！</b>每次的選擇都會一直累積到最後。</p>
<p>選項下面會寫要<b>「花時間」</b>、<b>「花照顧狗狗的錢」</b>，還是<b>「晚點再說」</b>。想一想，哪個對狗狗最好？</p>`, 1)}

<section class="gd-c gd-pg gd-fm"><div class="gd-tx"><span class="gd-n">08</span><h3>和家人一起完成任務</h3><p>每到這幾天，點左邊的<b>「親子任務」</b>按鈕，和家人聊一聊：</p></div>
<ol class="gd-fam">${FAM.map(([d, t, k]) => `<li><i><img src="${img(k)}" alt=""></i><b>DAY ${d}</b><span>${t}</span></li>`).join('')}</ol>
<p class="gd-note">① 拿問題問家人　② 點選「聊得怎麼樣」　③ 記下結果（可以不寫）。還沒聊的可以先保留，之後再回來。</p></section>

${card('09', '最後會得到什麼？',
    `<div class="gd-out"><div class="o1"><span><img src="${img('golden_sleep')}" alt=""></span><b>回憶錄</b></div><div class="o2"><i>78<small>%</small></i><b>我的照顧準備報告</b><s></s><s></s></div><div class="o3"><i></i><b>成果小卡</b></div></div>`,
    `<p>第 30 天，你可以<b>謝謝狗狗陪你走過這段時光</b>，選一句感謝、祝福或回憶的話送給牠。之後可以看到：</p>
<ul class="gd-dots"><li><b>回憶錄</b>：你們一起經歷的事</li><li><b>我的照顧準備報告</b>：點開「五個學習面向」，看學會了什麼</li><li><b>成果小卡</b>：用手機掃 QR 碼帶回家</li><li><b>必修課</b>：學會養狗要知道的事，最後還有和家長一起完成的準備清單</li></ul>
<p class="gd-note">照顧準備報告不是考試，是幫你知道還可以學什麼。右上角的<b>「成就收藏」</b>可以看看你解鎖了哪些成就。</p>`)}

</div></div>
<nav class="gd-nav" aria-label="翻頁"><button class="gd-pv" type="button" aria-label="上一頁">‹ 上一頁</button><span class="gd-dots2"></span><button class="gd-nx" type="button" aria-label="下一頁">下一頁 ›</button><button class="tr2 gd-go" type="button">我知道了 ✓</button></nav></div>`;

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
    let cur = 0, busy = 0;
    /* 翻頁：先讓目前這一頁完整翻過去（或淡出），翻完才顯示下一頁，不會先看到下一頁 */
    const show = (i, dir) => { pgs[i].classList.add('on'); if (dir) pgs[i].classList.add(dir == 'nx' ? 'in-fd' : 'in-pv') };
    const go = (i, anim) => {
      if (i < 0 || i >= N || busy) return;
      const dir = i > cur ? 'nx' : 'pv', old = pgs[cur];
      pgs.forEach(p => p.classList.remove('on', 'in-nx', 'in-pv', 'in-fd', 'out-nx', 'out-pv'));
      if (anim && old !== pgs[i] && !(typeof RM != 'undefined' && RM)) { busy = 1; old.classList.add('out-' + dir); setTimeout(() => { old.classList.remove('out-' + dir); show(i, dir); busy = 0 }, dir == 'nx' ? 620 : 380) }
      else show(i);
      cur = i;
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
