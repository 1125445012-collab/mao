/* v117 所有彈跳視窗都完整顯示在畫面中，不需要往下滑
   做法：彈跳視窗裡只要有「需要捲動」的區塊，就把那個區塊裡的內容等比例縮小到剛好放得下。 */
(()=>{
const ROOT='.rgm,.rgdone,.knm,.nmd,.lb,.ach-m,.ptm,.fdm,.gd-m,.fw,.pop';
/* v147 手機版面已重新排緊，彈跳視窗和日曆頁都放得進一個螢幕；只有特別小的螢幕才會再等比例縮小一點，一律不用往下滑 */ const PH=()=>innerWidth<=900,MIN=.5;
const tall=e=>{const s=getComputedStyle(e).overflowY;return (s=='auto'||s=='scroll')&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+2};
const depth=e=>{let n=0;while(e=e.parentElement)n++;return n};
function fitRoot(r){
  const skip=new Set(); for(let pass=0;pass<8;pass++){
    const sc=[r,...r.querySelectorAll('*')].filter(tall).sort((a,b)=>depth(b)-depth(a));
    if(!sc.length)return;
    const e=sc.find(x=>!skip.has(x));if(!e)return;const k=e.clientHeight/e.scrollHeight; 
    let moved=0;
    for(const c of e.children){
      if(getComputedStyle(c).position=='absolute'||getComputedStyle(c).position=='fixed')continue;
      const z=parseFloat(c.style.zoom)||1,nz=Math.max(MIN,z*k*.985);
      if(nz<z-.001){c.style.zoom=nz;c.dataset.fz=1;moved=1}
    }
    if(!moved){skip.add(e);continue}
  }
}
function reset(){document.querySelectorAll('[data-fz]').forEach(c=>{c.style.zoom='';delete c.dataset.fz})}
/* 縮過頭就一點一點放回去，字盡量大 */
function grow(r){const c=[...r.querySelectorAll('[data-fz]')];if(!c.length)return;const boxes=()=>[r,...r.querySelectorAll('*')].some(tall);
  for(let n=0;n<30;n++){const old=c.map(x=>+x.style.zoom);if(old.every(z=>z>=1))break;c.forEach((x,i)=>x.style.zoom=Math.min(1,old[i]+.015));if(boxes()){c.forEach((x,i)=>x.style.zoom=old[i]);break}}}
/* v156 日曆選項盡量一行：同一天的選項用同一個字級，縮到剛好放得下（電腦最小 15px、手機 14.5px）；
   真的太長才分兩行，而且最後一行不會只剩一兩個字 */
const lines=e=>{const r=document.createRange();r.selectNodeContents(e);const m=[];for(const c of r.getClientRects()){const l=m.find(x=>Math.abs(x.t-c.top)<4);l?(l.a=Math.min(l.a,c.left),l.b=Math.max(l.b,c.right)):m.push({t:c.top,a:c.left,b:c.right})}return m.sort((a,b)=>a.t-b.t).map(x=>x.b-x.a)};
let fv=0;/* 字型每載入一批就重量一次 */ function optFit(leaf){const os=[...leaf.querySelectorAll('.opt')];if(!os.length||!leaf.offsetWidth)return;
  const key=leaf.offsetWidth+'|'+innerWidth+'|'+fv;if(leaf._of==key)return;leaf._of=key;
  const bs=os.map(o=>o.querySelector('b'));bs.forEach(b=>{b.style.cssText='';b.style.whiteSpace='nowrap';b.style.display='inline-block'});
  const base=parseFloat(getComputedStyle(bs[0]).fontSize),min=innerWidth>900?15:14.5;
  const need=os.map((o,i)=>{const s=getComputedStyle(o),ic=o.querySelector('i');return base*(o.clientWidth-parseFloat(s.paddingLeft)-parseFloat(s.paddingRight)-ic.offsetWidth-(parseFloat(s.columnGap)||0)-1)/(bs[i].offsetWidth+1)});/* offsetWidth 不受翻頁動畫影響 */
  const ok=need.filter(n=>n>=min),size=Math.floor(Math.min(base,...ok)*10)/10;
  bs.forEach((b,i)=>{b.style.display='';b.style.setProperty('font-size',size+'px','important');if(need[i]>=size)return;b.style.whiteSpace='normal';const L=lines(b);if(L.length>1&&(L[L.length-1]<size*3.6||L.length>2))b.style.wordBreak='normal'})}
function run(){document.querySelectorAll('.lf .leaf:not(.tear)').forEach(optFit);const ph=PH();[...document.querySelectorAll(ROOT),...(ph?document.querySelectorAll('.lf .leaf:not(.tear)'):[])].forEach(r=>{fitRoot(r);grow(r)})}
let q=0;const later=()=>{if(q)return;q=setTimeout(()=>{q=0;run()},30)};
/* v149 有新視窗／新內容時，在畫面畫出來之前就先調好大小，不會先看到大的再縮小（閃一下） */
new MutationObserver(ms=>{const el=ms.some(m=>[...m.addedNodes].some(n=>n.nodeType==1&&n.namespaceURI!='http://www.w3.org/2000/svg'));if(el&&document.querySelector(ROOT+(PH()?',.lf .leaf':'')))run();else later()}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('load',e=>{if(e.target.tagName=='IMG'&&e.target.closest(ROOT))later()},true);
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{reset();run()},120)});
/* 開場動畫、字型載入後再檢查一次 */
if(document.fonts){const f=()=>{fv++;later()};document.fonts.ready.then(f);document.fonts.addEventListener('loadingdone',f)}
window.fitPopups=()=>{reset();run()};
})();
