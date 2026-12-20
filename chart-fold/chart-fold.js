/* Tideglass Observatory: Chart Fold. Original vector chart. MIT. */
(() => {
if(customElements.get('chart-fold'))return;
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#3e4e40;font:14px system-ui}*{box-sizing:border-box}
.case{padding:clamp(13px,4vw,32px);border:1px solid #aa9f83;border-radius:18px;background:repeating-linear-gradient(1deg,#0000 0 3px,#76634715 4px 5px),linear-gradient(135deg,#e5d9b9,#cbb797);box-shadow:0 11px 18px #52382729,inset 0 3px 1px #f6e9c794}
details{perspective:650px;filter:drop-shadow(0 5px 3px #52392750)}
summary{display:flex;min-height:55px;align-items:center;gap:9px;justify-content:space-between;padding:8px clamp(9px,4vw,24px);list-style:none;cursor:pointer;border:1px solid #aaa084;border-radius:7px;background:repeating-linear-gradient(0deg,#0000 0 7px,#a3a08017 8px),linear-gradient(2deg,#e6d7ad,#f9efce);position:relative;z-index:1;user-select:none}
summary::-webkit-details-marker{display:none}summary strong{font:normal clamp(17px,4vw,29px) Georgia,serif}.tag{font:650 10px ui-monospace,monospace;color:#70593c;letter-spacing:.11em}
summary b{display:grid;place-items:center;width:32px;height:32px;background:linear-gradient(#ab5a3c,#873f2a);color:#f3e7cb;flex:none;font:600 21px system-ui;border-radius:4px;box-shadow:2px 2px 0 #7d3e2e55}
details[open] summary b{background:#465e48}details[open] summary{border-radius:7px 7px 1px 1px}
summary:focus-visible{outline:3px solid #1f5270;outline-offset:3px}
.sheet{transform-origin:50% 0;border:1px solid #9d9275;border-top:0;border-radius:0 0 4px 4px;background:linear-gradient(90deg,#a7976c21,transparent 13%,transparent 84%,#80704d2b),#f4eacb;box-shadow:inset 0 4px 8px #83715145;animation:unfold .25s ease-out both;padding:10px 12px 0}
.sheet + .sheet{animation-delay:.09s;border-top:1px solid #9b916d66}
.sheet svg{width:100%;height:auto;display:block;max-height:150px}.legend{display:flex;gap:12px;flex-wrap:wrap;padding:7px 3px 9px;color:#554b36;font:10px ui-monospace,monospace;letter-spacing:.02em}.legend span:before{content:'';display:inline-block;margin-right:5px;vertical-align:middle;width:9px;height:5px;border:1px solid #8a8970;background:var(--ink)}
@keyframes unfold{from{opacity:.4;transform:rotateX(-45deg) translateY(-4px)}to{opacity:1;transform:none}}
@media(max-width:400px){.tag{display:none}.legend{gap:7px}}@media(prefers-reduced-motion:reduce){.sheet{animation:none}}
</style>
<div class="case"><details>
 <summary><span class="tag">CASE 05 / MAP</span><strong>Outer Bar Survey</strong><b aria-hidden="true">+</b></summary>
 <div class="sheet">
 <svg viewBox="0 0 355 107" aria-hidden="true"><defs><pattern id="chartgrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#8a9778" opacity=".45"/></pattern></defs>
 <rect width="355" height="107" fill="url(#chartgrid)"/>
 <path d="M0 0h173l-39 13-18 8-9 10-18 5-18 9 9 5 5 11-13 10-8 12 6 24H0z" fill="#b6b389" stroke="#726f53"/>
 <path d="M278 0l-26 15-9 20-33 16-19 20 13 22m126-93-24 25-7 16-30 23-22 22-3 21" fill="none" stroke="#7d9e90" stroke-width="1.3"/>
 <path d="M45 107l39-39 36-10 31 9 28-6 42 13 29-5 45 9 39-13" fill="none" stroke="#a55133" stroke-dasharray="3 4" stroke-width="1.5"/>
 <circle cx="120" cy="58" r="3.5" fill="#a55133"/><text x="129" y="51" font-size="8" font-family="monospace" letter-spacing=".8" fill="#445b4d">STATION 07</text></svg>
 </div>
 <div class="sheet"><div class="legend"><span style="--ink:#b6b389">Outer bank</span><span style="--ink:#7d9e90">Survey contour</span><span style="--ink:#a55133">Recorded transect</span><span style="--ink:#f4eacb">Fictional chart</span></div></div>
</details></div>`;
class ChartFold extends HTMLElement{
 #d;
 constructor(){super();const r=this.attachShadow({mode:'open'});r.append(t.content.cloneNode(true));this.#d=r.querySelector('details');this.#d.addEventListener('toggle',()=>{r.querySelector('summary b').textContent=this.open?'−':'+';this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{open:this.open}}));});}
 get open(){return this.#d.open;}
 set open(v){this.#d.open=Boolean(v);}
}
customElements.define('chart-fold',ChartFold);
})();
