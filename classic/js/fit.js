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
function run(){const ph=PH();[...document.querySelectorAll(ROOT),...(ph?document.querySelectorAll('.lf .leaf:not(.tear)'):[])].forEach(r=>{fitRoot(r);grow(r)})}
let q=0;const later=()=>{if(q)return;q=setTimeout(()=>{q=0;run()},30)};
/* v149 有新視窗／新內容時，在畫面畫出來之前就先調好大小，不會先看到大的再縮小（閃一下） */
new MutationObserver(ms=>{const el=ms.some(m=>[...m.addedNodes].some(n=>n.nodeType==1&&n.namespaceURI!='http://www.w3.org/2000/svg'));if(el&&document.querySelector(ROOT+(PH()?',.lf .leaf':'')))run();else later()}).observe(document.body,{childList:true,subtree:true});
document.addEventListener('load',e=>{if(e.target.tagName=='IMG'&&e.target.closest(ROOT))later()},true);
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{reset();run()},120)});
/* 開場動畫、字型載入後再檢查一次 */
document.fonts&&document.fonts.ready.then(later);
window.fitPopups=()=>{reset();run()};
})();
