/* v117 所有彈跳視窗都完整顯示在畫面中，不需要往下滑
   做法：彈跳視窗裡只要有「需要捲動」的區塊，就把那個區塊裡的內容等比例縮小到剛好放得下。 */
(()=>{
const ROOT='.rgm,.rgdone,.knm,.nmd,.lb,.ach-m,.ptm,.fdm,.gd-m,.fw,.pop';
/* v146 手機：原本會縮到一半，字只剩 7～9px。現在只縮一點點（.85 以上）就放得下才縮，不然保持原本字級、可以往下滑；家庭分工要拖卡片，最多縮到 .8。電腦版照舊，不用滑 */ const PH=()=>innerWidth<=760,MIN=.5;
const tall=e=>{const s=getComputedStyle(e).overflowY;return (s=='auto'||s=='scroll')&&e.clientHeight>0&&e.scrollHeight>e.clientHeight+2};
const depth=e=>{let n=0;while(e=e.parentElement)n++;return n};
function fitRoot(r){
  const skip=new Set(),fam=r.classList.contains('fdm'); for(let pass=0;pass<8;pass++){
    const sc=[r,...r.querySelectorAll('*')].filter(tall).sort((a,b)=>depth(b)-depth(a));
    if(!sc.length)return;
    const e=sc.find(x=>!skip.has(x));if(!e)return;const k=e.clientHeight/e.scrollHeight; if(PH()&&!fam&&k*.97<.85){skip.add(e);continue}
    let moved=0;
    for(const c of e.children){
      if(getComputedStyle(c).position=='absolute'||getComputedStyle(c).position=='fixed')continue;
      const z=parseFloat(c.style.zoom)||1,nz=Math.max(PH()?(fam?.8:.85):MIN,z*k*.97);
      if(nz<z-.001){c.style.zoom=nz;c.dataset.fz=1;moved=1}
    }
    if(!moved){skip.add(e);continue}
  }
}
function reset(){document.querySelectorAll('[data-fz]').forEach(c=>{c.style.zoom='';delete c.dataset.fz})}
function run(){document.querySelectorAll(ROOT).forEach(fitRoot)}
let q=0;const later=()=>{if(q)return;q=setTimeout(()=>{q=0;run()},30)};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});
document.addEventListener('load',e=>{if(e.target.tagName=='IMG'&&e.target.closest(ROOT))later()},true);
let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{reset();run()},120)});
/* 開場動畫、字型載入後再檢查一次 */
document.fonts&&document.fonts.ready.then(later);
window.fitPopups=()=>{reset();run()};
})();
