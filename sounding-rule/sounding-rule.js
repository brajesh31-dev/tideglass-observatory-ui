/* Tideglass Observatory: Sounding Rule. Original CSS/SVG instrument. MIT. */
(() => {
if(customElements.get('sounding-rule'))return;
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;font:14px system-ui;color:#263e39}*{box-sizing:border-box}
.frame{display:grid;grid-template-columns:1.45fr 1fr;gap:clamp(15px,5vw,43px);align-items:center;padding:clamp(15px,5vw,42px);min-height:255px;border:1px solid #817d68;border-radius:21px;background:repeating-linear-gradient(102deg,#0000 0 4px,#997b4f17 5px 6px),radial-gradient(ellipse at 17% 13%,#d8c8a8,#b19f7f 74%);box-shadow:0 10px 20px #49433138,inset 0 3px 0 #ece2c7,inset 0 -4px 0 #86765744}
.rule{border-radius:7px;overflow:hidden;border:1px solid #948064;background:linear-gradient(#f8eed0,#d7c695);box-shadow:0 5px 8px #524a356b,inset 0 3px 1px #ffffdb;padding:12px 11px 13px}
.title{font:700 10px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase;color:#554b33}
.track{height:18px;margin:10px 8px 0;position:relative;background:repeating-linear-gradient(90deg,#52503a 0 1px,transparent 1px 10%);border-top:1px solid #92825e;background-size:100% 6px;background-repeat:no-repeat}
.nums{display:flex;justify-content:space-between;font:600 9px ui-monospace,monospace;color:#645238;margin:0 8px}
.rail{height:43px;display:grid;align-items:center;position:relative;margin:4px 0 0}.rail:before{content:'';position:absolute;inset:16px 9px;background:linear-gradient(#494b42,#6c6952 40%,#bdac7a 43%,#4d4b3f 54%,#555446);border:1px solid #746a47;border-radius:6px;box-shadow:inset 0 2px 2px #29261d99}
.rail input{margin:0;width:100%;height:40px;position:relative;appearance:none;background:transparent;cursor:ew-resize;touch-action:pan-y}
.rail input::-webkit-slider-thumb{appearance:none;width:30px;height:37px;border:1px solid #645333;border-radius:4px;background:repeating-linear-gradient(90deg,#0000 0 3px,#543a352a 3px 4px),linear-gradient(153deg,#e4cf90,#a78950 58%,#785f36);box-shadow:0 4px 5px #392b20a0,inset 0 2px 1px #fff2b980;transition:filter .1s,transform .14s}
.rail input::-moz-range-thumb{width:30px;height:37px;border:1px solid #645333;border-radius:4px;background:linear-gradient(153deg,#e4cf90,#a78950 58%,#785f36);box-shadow:0 4px 5px #392b20a0}
.rail.lower input::-webkit-slider-thumb{background:repeating-linear-gradient(90deg,#0000 0 3px,#5b301b80 3px 4px),linear-gradient(153deg,#d27a51,#a54d30 58%,#773a2a)}
.rail.lower input::-moz-range-thumb{background:linear-gradient(153deg,#d27a51,#a54d30 58%,#773a2a)}
.rail input:active::-webkit-slider-thumb{transform:translateY(2px);filter:brightness(.94)}
.rail input:focus-visible{outline:2px solid #1a4e67;outline-offset:2px;border-radius:6px}
.paper{border:1px solid #9b927a;border-radius:6px;background:repeating-linear-gradient(transparent 0 24px,#c6c7ac55 25px),#f3ead1;padding:12px;box-shadow:0 5px 10px #53442e45;min-width:0}
.paper p{font:650 10px ui-monospace,monospace;letter-spacing:.13em;margin:0;color:#5d5c48;text-transform:uppercase}.read{display:flex;justify-content:space-between;margin:9px 0 10px;gap:8px;font:650 clamp(17px,3vw,25px) ui-monospace,monospace}.water{height:14px;background:#e0dcc6;border:1px solid #a5a387;border-radius:2px;position:relative}.water b{position:absolute;inset:1px calc(100% - var(--end)) 1px var(--start);background:linear-gradient(#8bb0a5,#3e6d63);transition:inset .12s}
small{display:block;margin-top:7px;font-size:10px;color:#4c5a47}
@media(max-width:500px){.frame{grid-template-columns:minmax(0,1fr);padding:13px;gap:11px}.paper{padding:9px}}
@media(prefers-reduced-motion:reduce){.water b,.rail input::-webkit-slider-thumb{transition:none}}
</style>
<div class="frame">
 <div class="rule"><div class="title">Sounding rule · No. 04</div><div class="track" aria-hidden="true"></div><div class="nums" aria-hidden="true"><span>0</span><span>2</span><span>4</span><span>6</span><span>8</span><span>10m</span></div>
 <div class="rail"><input aria-label="Shallow reading in meters" type="range" min="0" max="10" step=".1" value="2.4"></div>
 <div class="rail lower"><input aria-label="Deep reading in meters" type="range" min="0" max="10" step=".1" value="6.8"></div></div>
 <div class="paper"><p>Depth band · meters</p><div class="read"><output id="shallow"></output><span>to</span><output id="deep"></output></div><div class="water" aria-hidden="true"><b></b></div><small>Brass: shallow · orange: deep</small></div>
</div>`;
class SoundingRule extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals=this.attachInternals();#handles;#root;
 constructor(){super();this.#root=this.attachShadow({mode:'open'});this.#root.append(t.content.cloneNode(true));this.#handles=[...this.#root.querySelectorAll('input')];
 for(const [i,h]of this.#handles.entries())for(const type of ['input','change'])h.addEventListener(type,e=>{e.stopPropagation();if(i===0&&+h.value>+this.#handles[1].value)h.value=this.#handles[1].value;if(i===1&&+h.value<+this.#handles[0].value)h.value=this.#handles[0].value;this.#render();this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));});}
 connectedCallback(){this.#render();}
 get value(){return this.#handles.map(x=>Number(x.value));}
 set value(v){if(!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite))return;const[a,b]=v.map(x=>Math.max(0,Math.min(10,Math.round(x*10)/10))).sort((x,y)=>x-y);this.#handles[0].value=a;this.#handles[1].value=b;this.#render();}
 formResetCallback(){this.value=[2.4,6.8];}
 formDisabledCallback(off){for(const h of this.#handles)h.disabled=off;this.#render();}
 attributeChangedCallback(){this.formDisabledCallback(this.hasAttribute('disabled'));}
 #render(){const[a,b]=this.value;for(const [k,v]of [['shallow',a],['deep',b]])this.#root.getElementById(k).value=v.toFixed(1)+' m';const w=this.#root.querySelector('.water');w.style.setProperty('--start',(a*10)+'%');w.style.setProperty('--end',(b*10)+'%');this.#internals.setFormValue(this.#handles[0].disabled?null:a.toFixed(1)+','+b.toFixed(1));}
}
customElements.define('sounding-rule',SoundingRule);
})();
