/* ===== 成就系統 =====
   依使用者的實際選擇（S.hist）、登記與評估、必修課紀錄和走過的天數判斷，不隨機發放。
   解鎖紀錄存在這台裝置的瀏覽器（localStorage），重新進入網站仍會保留；同一成就只會解鎖一次。
   成就只是學習歷程紀錄，不用來判斷適不適合養狗。

   v120 分成三個層次：
   1. 主要成就（6 枚，照體驗順序：入門 → 知識 → 照顧 → 健康 → 責任 → 最終）
   2. 階段收藏（每完成 7 天得到一個：小爪印、骨頭徽章、狗狗領巾、金色名牌）
   3. 特別徽章（做得特別好時才拿得到，部分是神秘徽章）

   判斷用到的資料：
   ・S.reg、S.pf：登記資料與五題基本評估（進入配對時由 match() 呼叫 achCheck()）
   ・S.qz：必修課六堂的練習／測驗紀錄（qrec() 呼叫 achCheck()；qstat() 判斷每堂狀態）
   ・S.hist：每一題的 {d 天數, e 事件, o 選擇}；選項 fx.health >= 4 視為「理想做法」（和回憶錄、評估表同一個標準）
   ・翻到下一天時由 tear() 呼叫 achDay(天數)；30 天走完時由 farewell() 呼叫 achCheck('end')
   ・必修課身體語言作答、家庭分工時由 app.js 呼叫 achLab()                                          */
(() => {
  const KEY = 'mpsAch';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {} } catch (e) { return {} } };
  const save = v => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch (e) {} };
  let got = load();
  if (got.witness && !got.final) { got.final = got.witness; save(got) }   // 舊版「30天陪伴見證者」併入最終成就
  const run = { start: Date.now(), ids: [], bq: [], fam: 0, done: false, day: 0 };

  /* 小工具 */
  const H = () => S.hist || [];
  const ideal = h => ((h.o.fx || {}).health || 0) >= 4;
  const pickOf = id => H().find(h => h.e.id == id);
  const okOf = id => { const h = pickOf(id); return !!h && ideal(h) };
  const okCount = ids => ids.filter(okOf).length;
  const okAbility = ls => H().filter(h => ideal(h) && ls.includes(h.o.ability)).length;
  const okArea = a => H().filter(h => ideal(h) && ((D.k || {})[h.e.id] || {}).a == a).length;
  const okAny = ids => ids.some(okOf);
  /* 照顧情境：飲食、清潔、活動、陪伴、居家安全（照顧能力 A–E） */
  const careKinds = () => [...new Set(H().filter(h => ideal(h) && 'ABCDE'.includes(h.o.ability || '-')).map(h => h.o.ability))];
  const careTotal = () => H().filter(h => ideal(h) && 'ABCDE'.includes(h.o.ability || '-')).length;
  /* 必修課：六堂都完成（動手練習、測驗做滿 5 題、家庭分工排好 4 項以上） */
  const lessonDone = c => { try { if (qstat(c).g) return true } catch (e) { return false } const q = (S.qz || {})[c] || {}; return (q.n || 0) >= 5 };
  const lessonsDone = () => [0, 1, 2, 3, 4, 5].filter(lessonDone).length;
  const ASSESS = ['home', 'athome', 'members', 'outing', 'budget'];

  /* 圖示（低飽和幾何色塊，64×64） */
  const P = (pts, c) => `<polygon points="${pts}" fill="${c}"/>`;
  const svg = (bg, body) => `<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,2 58,16 58,48 32,62 6,48 6,16" fill="${bg}"/><polygon points="32,2 58,16 32,32 6,16" fill="#fff" opacity=".18"/>${body}</svg>`;
  const round = (bg, body) => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="${bg}"/><circle cx="32" cy="32" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".45" stroke-dasharray="3 4"/>${body}</svg>`;
  const heart = (x, y, s, c) => `<path d="M${x} ${y + s * .9}C${x - s * 1.4} ${y - s * .1} ${x - s * .6} ${y - s * 1.1} ${x} ${y - s * .3}C${x + s * .6} ${y - s * 1.1} ${x + s * 1.4} ${y - s * .1} ${x} ${y + s * .9}Z" fill="${c}"/>`;
  const paw = (x, y, s, c) => `<ellipse cx="${x}" cy="${y + s * .35}" rx="${s * .55}" ry="${s * .45}" fill="${c}"/>${[[-.62, -.2], [-.24, -.62], [.24, -.62], [.62, -.2]].map(([dx, dy]) => `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${s * .2}" ry="${s * .26}" fill="${c}"/>`).join('')}`;
  const IC = {
    start: svg('#8BA7C4', P('12,18 52,18 52,48 12,48', '#FFF7EC') + P('12,18 52,18 52,25 12,25', '#D9822B') + `<circle cx="23" cy="36" r="6" fill="#E4D3B2"/>` + paw(23, 36, 4, '#8A5A2E') + P('33,32 46,32 46,35 33,35', '#B9A88C') + P('33,39 43,39 43,42 33,42', '#B9A88C')),
    know: svg('#B58BC0', P('12,18 31,22 31,50 12,46', '#FFF7EC') + P('52,18 33,22 33,50 52,46', '#F6EADA') + P('31,22 33,22 33,50 31,50', '#8A5A2E') + P('42,8 45,14 52,15 47,20 48,27 42,24 36,27 37,20 32,15 39,14', '#F2C46D')),
    care: svg('#E9A04A', P('16,36 48,36 44,48 20,48', '#8A5A2E') + P('16,36 48,36 46,40 18,40', '#B57A44') + heart(32, 22, 7, '#FFF7EC')),
    health: svg('#7FA7A0', P('32,12 48,18 46,36 32,50 18,36 16,18', '#F6EADA') + P('32,12 48,18 46,36 32,50', '#E4D3B2') + P('29,22 35,22 35,28 41,28 41,34 35,34 35,40 29,40 29,34 23,34 23,28 29,28', '#C2473B')),
    family: svg('#D9822B', P('32,12 52,30 12,30', '#8A4F36') + P('16,30 48,30 48,50 16,50', '#F6EADA') + P('32,30 48,30 48,50 32,50', '#E4D3B2') + heart(32, 40, 5.5, '#C2473B')),
    final: svg('#C2473B', P('14,16 50,16 50,50 14,50', '#FFF7EC') + P('14,16 50,16 50,24 14,24', '#8A4F36') + `<circle cx="22" cy="16" r="2.4" fill="#5a3a20"/><circle cx="42" cy="16" r="2.4" fill="#5a3a20"/>` + `<text x="32" y="45" text-anchor="middle" font-family="Outfit,Arial,sans-serif" font-weight="600" font-size="18" fill="#C2473B">30</text>` + P('46,40 58,46 50,58 44,50', '#F2C46D')),
    play: svg('#9FA34F', paw(26, 30, 11, '#FFF7EC') + `<circle cx="44" cy="42" r="7" fill="#E58A7A"/>` + P('44,35 51,42 44,42', '#C9604F')),
    train: svg('#8BA7C4', P('25,8 39,8 36,24 28,24', '#C2473B') + `<circle cx="32" cy="38" r="15" fill="#F2C46D"/>` + P('32,23 47,38 32,38', '#D9A03B') + paw(32, 39, 7, '#7A5A2E')),
    life: svg('#B58BC0', P('32,8 38,18 50,18 41,26 45,38 32,31 19,38 23,26 14,18 26,18', '#F2C46D') + heart(32, 44, 8, '#FFF7EC') + paw(32, 45, 3.6, '#B58BC0')),
    observe: svg('#7FA7A0', `<circle cx="28" cy="28" r="13" fill="#F6EADA"/><circle cx="28" cy="28" r="9" fill="#BFE0F1"/>` + P('36,37 40,33 52,45 48,49', '#8A5A2E') + paw(28, 28, 5, '#7FA7A0')),
    snack: svg('#E9A04A', `<circle cx="19" cy="25" r="5" fill="#FFF7EC"/><circle cx="23" cy="20" r="5" fill="#FFF7EC"/><circle cx="41" cy="44" r="5" fill="#FFF7EC"/><circle cx="45" cy="39" r="5" fill="#FFF7EC"/>` + P('22,26 26,22 44,38 40,42', '#FFF7EC') + `<circle cx="44" cy="20" r="9" fill="#9FA34F"/>` + P('39,20 42,23 49,16 50,18 42,26 38,22', '#fff')),
    safe: svg('#9FA34F', P('32,10 50,26 14,26', '#8A4F36') + P('18,26 46,26 46,48 18,48', '#F6EADA') + P('32,30 42,34 41,42 32,48 23,42 22,34', '#7FA7A0') + P('28,38 31,41 37,34 38,36 31,44 27,40', '#fff')),
    mind: svg('#E58A7A', P('14,20 22,10 26,22', '#8A5A2E') + P('50,20 42,10 38,22', '#8A5A2E') + `<ellipse cx="32" cy="32" rx="16" ry="14" fill="#F6EADA"/>` + `<circle cx="26" cy="30" r="2.2" fill="#1E3440"/><circle cx="38" cy="30" r="2.2" fill="#1E3440"/>` + P('29,36 35,36 32,39', '#1E3440') + heart(46, 46, 6, '#C2473B')),
    /* 階段收藏 */
    w1: round('#E9A04A', paw(32, 33, 14, '#FFF7EC')),
    w2: round('#7FA7A0', `<circle cx="20" cy="26" r="6" fill="#FFF7EC"/><circle cx="20" cy="38" r="6" fill="#FFF7EC"/><circle cx="44" cy="26" r="6" fill="#FFF7EC"/><circle cx="44" cy="38" r="6" fill="#FFF7EC"/>` + P('20,28 44,28 44,36 20,36', '#FFF7EC')),
    w3: round('#C2473B', P('12,22 52,22 32,50', '#F2C46D') + P('12,22 52,22 48,28 16,28', '#E9A04A') + `<circle cx="24" cy="34" r="2.2" fill="#FFF7EC"/><circle cx="36" cy="30" r="2.2" fill="#FFF7EC"/><circle cx="32" cy="42" r="2.2" fill="#FFF7EC"/>`),
    w4: round('#8A5A2E', P('32,12 50,22 50,42 32,52 14,42 14,22', '#F2C46D') + P('32,12 50,22 32,32 14,22', '#FFE29A') + `<circle cx="32" cy="15" r="3" fill="#8A5A2E"/>` + paw(32, 35, 8, '#B57A2E'))
  };

  /* 第一層：主要成就（照體驗順序） */
  const AC = [
    { id: 'start', tier: 1, cat: '入門成就', n: '新手小飼主', k: '完成', how: '在首頁完成「小飼主登記」，再回答完五題基本評估（住家、在家時間、家人、外出、預算）。',
      test: () => !!S.reg && ASSESS.every(k => S.pf && S.pf[k]), why: () => '你完成了小飼主登記，也誠實回答了基本評估，認識了自己的生活。' },
    { id: 'know', tier: 1, cat: '知識成就', n: '狗狗知識小博士', k: '完成', how: '把「成為飼主的必修課」6 堂都上完：牠幾歲、一生花費要動手練習；能不能吃、身體語言、迷思翻翻卡各做 5 題；配對後的家庭分工排好 4 項以上。',
      prog: () => `${lessonsDone()} / 6 堂`,
      test: () => lessonsDone() >= 6, why: () => '你把 6 堂必修課都上完了，學會了照顧狗狗需要知道的事。' },
    { id: 'care', tier: 1, cat: '照顧成就', n: '貼心照護小達人', k: '累積', how: '在 30 天裡，在至少 3 種不同的照顧情境（像吃飯喝水、清潔、散步活動、陪伴、居家安全）做出適當的選擇，總共 5 次以上。',
      prog: () => `${careKinds().length} / 3 種情境・${careTotal()} / 5 次`,
      test: () => careKinds().length >= 3 && careTotal() >= 5, why: () => `你在 ${careKinds().length} 種不同的照顧情境裡，做了 ${careTotal()} 次適當的選擇。` },
    { id: 'health', tier: 1, cat: '健康成就', n: '醫療安全守護者', k: '累積', how: '遇到健康觀察和看醫生的事件時（像身體出現小變化、吃喝和精神改變、定期健康檢查），有 2 次以上做出適當的選擇：記錄下來、告訴大人、帶去看獸醫。',
      prog: () => `${okAbility(['F'])} / 2 次`,
      test: () => ((okOf('e_itch') || okOf('e_abnormal')) && (okOf('r_checkup') || okOf('e_medical'))) || okAbility(['F']) >= 2, why: () => '牠身體有變化時你沒有拖延，會記錄、告訴大人，也願意帶牠做檢查。' },
    { id: 'family', tier: 1, cat: '責任成就', n: '最佳照顧夥伴', k: '累積', how: '和家人一起安排照顧：在「家庭分工」把 7 項工作分好，或在 30 天裡完成 2 次家庭分工、作息安排的任務（像全家訂規則、排照顧表）。',
      prog: () => `${okArea(4)} / 2 次`,
      test: () => ((okOf('r_family') || run.fam >= 7) && (okOf('r_budget') || okOf('e_medical') || okOf('r_longplan'))) || okArea(4) >= 2, why: () => '你讓家人一起分擔照顧，也把狗狗的生活安排得好好的。' },
    { id: 'final', tier: 1, cat: '最終成就', n: '毛²生活守護員', k: '完成', how: '陪狗狗走完 30 天的一生體驗。',
      prog: () => `${Math.min(30, run.done ? 30 : Math.max(0, run.day - 1))} / 30 天`,
      test: () => run.done, why: () => '你陪牠走完了 30 天，從小狗到老狗，一直守護著牠的生活。' },
    /* 第三層：特別徽章 */
    { id: 'play', tier: 3, cat: '特別徽章', n: '快樂陪玩高手', k: '累積', how: '在散步、玩耍和陪伴的任務裡，選對 3 次。',
      test: () => okCount(['r_activity', 'r_pace', 'r_social', 'r_overtime']) >= 3 || okAbility(['C']) >= 3, why: () => '你替牠安排散步和陪伴，也注意到牠不同時期的活動需求。' },
    { id: 'train', tier: 3, cat: '特別徽章', n: '耐心訓練師', k: '累積', how: '狗狗亂上廁所、亂咬東西時，有 3 次用溫和的方法教牠。',
      test: () => okCount(['r_safezone', 'r_potty', 'e_pee', 'e_chew']) >= 3 || okAbility(['E']) >= 3, why: () => '牠犯錯時你沒有責罵，而是耐心引導，讓牠知道怎麼做才對。' },
    { id: 'life', tier: 3, cat: '特別徽章', n: '一生相伴守護者', k: '完成', how: '陪牠走完 30 天，而且在小時候、年輕、中年、老年，每個時期都至少選對 1 次。',
      test: () => run.done && [0, 1, 2, 3].every(s => H().some(h => ideal(h) && sg(h.d) == s)), why: () => '從幼犬到老年，你在每個生命階段都用心照顧牠，也陪牠面對老去。' },
    { id: 'observe', tier: 3, hid: 1, cat: '特別徽章', n: '細心觀察家', k: '單次', how: '狗狗喝水變多、吃得變少時，記下來帶給獸醫看。', hint: '牠老了以後，留意牠吃喝的小變化。',
      test: () => okOf('r_appetite') || okAny(['o10', 'o23', 'o24', 'g14', 'a20']), why: () => '你注意到牠吃喝的小變化，還記錄下來給獸醫參考。' },
    { id: 'snack', tier: 3, hid: 1, cat: '特別徽章', n: '零食控制高手', k: '累積', how: '在「第一頓晚餐」和「聞一聞就走開」，都沒有用零食解決問題。', hint: '牠小時候，忍住用零食哄牠。',
      test: () => ['r_dinner', 'e_noeat'].every(id => { const h = pickOf(id); return h && !/零食/.test(h.o.label) }) || (['o02', 'o19'].some(pickOf) && ['o02', 'o19'].every(id => { const h = pickOf(id); return !h || !/零食|炸雞/.test(h.o.label) })), why: () => '牠不吃飯的時候，你沒有拿零食哄牠，幫牠養成好的飲食習慣。' },
    { id: 'safe', tier: 3, hid: 1, cat: '特別徽章', n: '居家安全專家', k: '單次', how: '狗狗到處亂咬時，先收好電線和小東西，再給牠能咬的玩具。', hint: '牠剛到家時，想想家裡哪裡危險。',
      test: () => okOf('r_safezone') || okAny(['a02', 'g07', 't01', 'o05']), why: () => '你先把家裡的危險東西收好，替牠準備了一個安全的家。' },
    { id: 'mind', tier: 3, hid: 1, cat: '特別徽章', n: '情緒讀心師', k: '完成', how: '在必修課「身體語言」裡，6 題答對 5 題以上。', hint: '必修課裡有一堂課，教你看懂狗狗的心情。',
      test: () => run.bq.length >= 6 && run.bq.slice(-6).filter(Boolean).length >= 5, why: () => `你在「身體語言」答對 ${run.bq.slice(-6).filter(Boolean).length} / 6 題，看得懂牠的心情。` }
  ];
  const TOTAL = AC.length;

  /* 第二層：階段收藏（每完成 7 天得到一個） */
  const WK = [
    { id: 'w1', at: 7, n: '小爪印', how: '完成第 1～7 天', why: '你陪牠走完了第一週，留下第一個小爪印！' },
    { id: 'w2', at: 14, n: '骨頭徽章', how: '完成第 8～14 天', why: '兩週了！你一天一天學著照顧牠。' },
    { id: 'w3', at: 21, n: '狗狗領巾', how: '完成第 15～21 天', why: '三週了！送牠一條領巾，謝謝你一路陪伴。' },
    { id: 'w4', at: 28, n: '金色名牌', how: '完成第 22～28 天', why: '四週了！再陪牠走完最後幾天，就能成為毛²生活守護員。' }
  ];
  const nextWk = d => WK.find(w => w.at > d);

  /* 解鎖通知（排隊一個一個顯示） */
  const Q = []; let busy = false;
  const toastNext = () => {
    if (busy || !Q.length) return; busy = true; const a = Q.shift(), w = a.at != null;
    const t = document.createElement('div'); t.className = 'ach-toast' + (w ? ' wk' : ''); t.setAttribute('role', 'status');
    const head = w ? `🐾 階段收藏・第 ${a.at / 7} 週` : `🎉 拿到新徽章！${a.cat ? '・' + a.cat : ''}`;
    t.innerHTML = `<i class="ach-ic">${IC[a.id]}</i><div><small>${head}</small><b>${a.n}</b><p>${got[a.id].why}</p></div>`;
    document.body.append(t);
    const done = () => { if (t._d) return; t._d = 1; t.classList.add('out'); setTimeout(() => { t.remove(); busy = false; toastNext() }, 350) };
    t.addEventListener('click', done); setTimeout(done, 4600);
  };
  const unlock = a => {
    if (got[a.id]) return; let why = ''; try { why = typeof a.why == 'function' ? a.why() : a.why } catch (e) {}
    got[a.id] = { at: Date.now(), why }; save(got); run.ids.push(a.id); Q.push(a); toastNext(); badge();
    if (typeof burst == 'function') burst(innerWidth / 2, 90);
  };
  const check = () => {
    AC.forEach(a => { if (!got[a.id]) { let ok = false; try { ok = a.test() } catch (e) {} if (ok) unlock(a) } });
    const d = run.done ? 30 : run.day - 1; WK.forEach(w => { if (d >= w.at) unlock(w) });
  };

  /* 給 app.js 呼叫 */
  window.achCheck = w => { if (w == 'end') run.done = true; if (w == 'start') { run.start = Date.now(); run.ids = []; run.done = false; run.day = 1 } check() };   // 家庭分工在一生之前完成，開始 30 天時不清掉
  window.achDay = d => { if (run.day && d > run.day) { run.day = d; check() } };   // 翻到第 d 天＝前 d-1 天已完成
  window.achNext = d => { const w = nextWk(d); return w ? { left: w.at - d, n: w.n } : null };   // 完成第 d 天後，離下一個收藏還有幾天
  window.achLab = (type, v) => {
    if (type == 'fam') run.fam = +v || 0;   // 配對後的「家庭分工」：已分配的任務數
    if (type == 'bq') run.bq.push(!!v);
    check();
  };

  /* 收藏簿 */
  const n = () => AC.filter(a => got[a.id]).length;
  const nw = () => WK.filter(w => got[w.id]).length;
  const tile = (a, mine) => {
    const g = got[a.id], hide = a.hid && !g, w = a.at != null;
    return `<li class="ach-t kid${g ? ' on' : ''}${mine ? ' new' : ''}${w ? ' wk' : ''}"><button type="button" class="ach-tb" data-ai="${a.id}" aria-expanded="false">${a.tier == 1 ? `<em class="ach-ty">${a.cat.replace('成就', '')}</em>` : w ? `<em class="ach-ty">第 ${a.at / 7} 週</em>` : ''}<i class="ach-ic">${IC[a.id]}</i>${g ? '' : '<s class="ach-lk">🔒</s>'}${mine ? '<s class="ach-nw">NEW</s>' : ''}<b>${hide ? '神秘徽章' : a.n.replace(/(小博士|小達人|守護者)$/, '<wbr>$1')}</b></button></li>`;
  };
  const detail = a => {
    const g = got[a.id], hide = a.hid && !g, w = a.at != null;
    let p = ''; if (!g && a.prog) { try { p = `<em class="ach-pg">目前進度：${a.prog()}</em>` } catch (e) {} }
    const label = w ? `階段收藏・第 ${a.at / 7} 週` : a.cat;
    return `<div class="ach-dt${g ? ' on' : ''}"><i class="ach-ic">${IC[a.id]}</i><div><small class="ach-dc">${label}</small><b>${hide ? '神秘徽章' : a.n}</b><p>${g ? '🎉 ' + g.why : hide ? '🔍 小提示：' + a.hint : '🎯 怎麼拿到：' + a.how}</p>${p}${g ? `<em>${new Date(g.at).toLocaleDateString('zh-TW')} 拿到的</em>` : ''}</div></div>`;
  };
  const ALL = AC.concat(WK);
  window.achOpen = () => {
    if (document.querySelector('.ach-m')) return;
    const m = document.createElement('div'); m.className = 'ach-m'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true');
    const T1 = AC.filter(a => a.tier == 1), T3 = AC.filter(a => a.tier == 3), li = ls => ls.map(a => tile(a, run.ids.includes(a.id))).join('');
    const nx = nextWk(run.done ? 30 : Math.max(0, run.day - 1));
    m.innerHTML = `<div class="ach-b kid"><button class="ach-x" aria-label="關閉">✕</button><small class="ach-e">MY BADGES</small><h2>🏆 我的徽章收藏</h2>
<div class="ach-n"><b>收集了 ${n()} / ${TOTAL} 枚徽章・${nw()} / ${WK.length} 個階段收藏</b><i><s style="width:${(n() + nw()) / (TOTAL + WK.length) * 100}%"></s></i></div>
<p class="ach-s">照著體驗一步一步完成，就能拿到徽章！點徽章看看怎麼拿到。</p>
<h3 class="ach-h"><b>1</b>主要成就<span>從登記到走完 30 天，一步一步完成</span></h3><ul class="ach-g kid t1">${li(T1)}</ul>
<h3 class="ach-h"><b>2</b>階段收藏<span>${run.day && nx ? `每完成 7 天得到一個・再 ${nx.at - Math.max(0, run.day - 1)} 天拿到「${nx.n}」` : '每完成 7 天，就能得到一個收藏'}</span></h3><ul class="ach-g kid t2">${li(WK)}</ul>
<h3 class="ach-h"><b>3</b>特別徽章<span>做得特別好才拿得到，有些是神秘徽章</span></h3><ul class="ach-g kid t3">${li(T3)}</ul>
<div class="ach-dw" aria-live="polite">${detail(T1.find(a => !got[a.id]) || T1[T1.length - 1])}</div><button class="ach-r">清除這台裝置的徽章紀錄</button></div>`;
    const close = () => m.remove();
    m.addEventListener('click', e => { const t = e.target.closest('[data-ai]'); if (t) { const a = ALL.find(x => x.id == t.dataset.ai); m.querySelectorAll('[data-ai]').forEach(x => { x.classList.toggle('sel', x == t); x.setAttribute('aria-expanded', x == t) }); m.querySelector('.ach-dw').innerHTML = detail(a); return } });
    m.addEventListener('click', e => { if (e.target === m || e.target.closest('.ach-x')) close() });
    /* 手機：說明浮在下方，點一下就收起來 */
    m.querySelector('.ach-dw').addEventListener('click', () => { if (innerWidth <= 760) m.querySelectorAll('.sel').forEach(x => { x.classList.remove('sel'); x.setAttribute('aria-expanded', false) }) });
    m.querySelector('.ach-r').addEventListener('click', () => { if (confirm('要清除這台裝置上的所有徽章和階段收藏嗎？清除後就找不回來了喔。')) { got = {}; save(got); run.ids = []; badge(); close(); window.achOpen() } });
    m.addEventListener('keydown', e => { if (e.key == 'Escape') close() });
    document.body.append(m); m.querySelector('.ach-x').focus();
  };

  /* 成果報告（模擬評估表）裡的成就區塊 */
  window.achReport = () => {
    const mine = AC.filter(a => got[a.id]);
    return `<section class="ach-rp mini"><div class="mrh"><small>ACHIEVEMENTS · 成就紀錄</small><b>${mine.length}<em> / ${TOTAL}</em></b></div>
<ul class="mic">${AC.concat(WK).map(a => { const g = got[a.id], hide = a.hid && !g; return `<li class="${g ? 'on' : ''}" title="${hide ? '隱藏成就' : a.n}${g ? '（已解鎖）' : ''}"><i class="ach-ic">${IC[a.id]}</i></li>` }).join('')}</ul>
<p class="mrs">${mine.length ? `最新：${mine.slice().sort((x, y) => got[y.id].at - got[x.id].at).slice(0, 2).map(a => a.n).join('、')}` : '這次還沒有解鎖成就'}・階段收藏 ${nw()} / ${WK.length}・只是學習紀錄，不代表適不適合養狗</p>
<button class="mrb" data-ach="open">看全部成就 →</button></section>`;
  };

  /* 右上角的成就按鈕（放在聲音按鈕旁） */
  const btn = document.createElement('button'); btn.id = 'achb'; btn.type = 'button'; btn.setAttribute('aria-label', '成就收藏');
  const badge = () => { btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v3a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M5 4H3v2a4 4 0 0 0 4 4M19 4h2v2a4 4 0 0 1-4 4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10 13h4l1 5H9z" fill="currentColor"/><path d="M7 21h10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>${n()}/${TOTAL}</span>` };
  badge();
  btn.addEventListener('click', () => window.achOpen());
  const mount = () => { const r = document.querySelector('#sndw .sndr'); if (r && !btn.isConnected) r.prepend(btn); else if (!r) setTimeout(mount, 200) };
  mount();
  document.addEventListener('click', e => { if (e.target.closest('[data-ach=open]')) window.achOpen() });
})();
