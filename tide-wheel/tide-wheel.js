/* Tideglass Observatory: Tide Wheel. Original vector artwork. MIT. */
(() => {
'use strict';
if (customElements.get('tide-wheel')) return;
const MIN=0, MAX=1425, STEP=15, DEFAULT=720, SWEEP=288, CENTER=180;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const snapped=n=>clamp(Math.round(n/STEP)*STEP,MIN,MAX);
const degrees=n=>-SWEEP/2+SWEEP*n/MAX;
const wrap=n=>((n+180)%360+360)%360-180;
const stamp=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
const tide=n=>.83+1.62*(.5+.5*Math.cos(2*Math.PI*(n-185)/750))+.13*Math.sin(n/255);
const tick=Array.from({length:49},(_,i)=>{
 const m=i*MAX/48, a=degrees(m), major=i%6===0;
 return '<path transform="rotate('+a+' 180 180)" d="M180 49v'+(major?12:5)+'" stroke="'+(major?'#363e3a':'#68736c')+'" stroke-width="'+(major?1.6:1)+'"/>';
}).join('');
const labels=['00','03','06','09','12','15','18','21','23:45'].map((n,i)=>{
 const a=degrees(i===8?MAX:i*180)*Math.PI/180;
 return '<text x="'+(180+105*Math.sin(a))+'" y="'+(184-105*Math.cos(a))+'">'+n+'</text>';
}).join('');
const tpl=document.createElement('template');
tpl.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#263333;font:14px/1.45 system-ui,sans-serif;--ink:#3c5050;--signal:#a43f23;--paper:#f3eedf}
*{box-sizing:border-box}
article{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,1.23fr) minmax(0,.83fr);align-items:center;gap:clamp(10px,3vw,30px);padding:clamp(15px,4vw,35px);border-radius:27px;border:1px solid #929b91;background:radial-gradient(ellipse at 12% 1%,#ffffffaa,transparent 46%),repeating-linear-gradient(2deg,#0000 0 3px,#596d6707 4px 5px),linear-gradient(147deg,#efefe6 6%,#dfe6df 49%,#c3d1ca); box-shadow:inset 0 4px 1px #fff9,inset 0 -4px 1px #7b8b8244,0 15px 25px #2c40352b}
article::before,article::after{content:'';position:absolute;top:12px;width:9px;height:9px;border-radius:50%;border:1px solid #727c73;background:linear-gradient(135deg,#ced2c8 40%,#6b746d 45%,#6b746d 54%,#ecede6 57%);box-shadow:0 1px 1px #59665c90}
article::before{left:12px}article::after{right:12px}
.plate{position:relative;aspect-ratio:1;display:grid;place-items:center;min-width:0;touch-action:none;user-select:none;cursor:grab;outline:none;border-radius:50%;filter:drop-shadow(0 8px 7px #3042394c)}
.plate[data-held]{cursor:grabbing}.plate[data-disabled]{cursor:default;opacity:.65}
.plate:focus-visible{outline:3px solid #224d6a;outline-offset:3px}
svg{width:100%;height:auto;display:block}.face text{fill:#384a46;text-anchor:middle;font:600 11px ui-monospace,monospace}
#needle{transform-origin:180px 180px;transform:rotate(var(--angle,0deg));transition:transform 190ms cubic-bezier(.22,.72,.31,1.13)} .plate[data-held] #needle{transition:none}
.record{min-width:0;background:var(--paper);border:1px solid #bcb5a3;border-radius:8px 8px 13px 8px;box-shadow:0 5px 0 -2px #9a9b8e55,0 6px 14px #52655b22;overflow:hidden;position:relative}
.cap{display:flex;justify-content:space-between;gap:6px;padding:10px 12px 8px;border-bottom:1px solid #cfc8b7;font:600 9px/1.3 ui-monospace,monospace;letter-spacing:.075em;text-transform:uppercase}
.trace{padding:8px 9px 0}.trace text{font:8px ui-monospace,monospace;fill:#67746b}.trace svg{overflow:visible}
.digits{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #d4cbb6;min-height:58px}.digits>div{padding:7px 10px 9px}.digits>div+div{border-left:1px solid #d4cbb6}
.digits small{display:block;text-transform:uppercase;letter-spacing:.13em;font-size:8px;color:#4c605c}.digits output{display:block;font:650 clamp(17px,3.5vw,27px)/1.2 ui-monospace,monospace;white-space:nowrap;color:#343e3c;font-variant-numeric:tabular-nums}
.hint{margin:0;padding:8px 10px 9px;color:#536662;font-size:10px;border-top:1px solid #d4cbb6}
.pin{fill:#a43f23}.guide{stroke:#a43f23;stroke-width:1;stroke-dasharray:3 3}.glass-wave{stroke:#7fb0a8;stroke-width:1.1;opacity:.8;animation:ripple 5s ease-in-out infinite;transform-origin:center}
@keyframes ripple{0%,100%{transform:translateX(-1px)}50%{transform:translateX(1px)}}
@media(max-width:570px){article{grid-template-columns:minmax(0,1fr) minmax(0,.86fr);gap:10px;border-radius:18px;padding:15px}.cap{font-size:8px;padding:7px}.cap span:last-child{display:none}.digits>div{padding:6px}.hint{font-size:9px;padding:5px 6px}.digits small{letter-spacing:.06em}}
@media(max-width:410px){article{grid-template-columns:minmax(0,1fr);gap:14px;padding:14px}.plate{width:min(100%,260px);margin:auto}.record{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(0,.86fr)}.cap,.hint{grid-column:1/-1}.digits{display:flex;flex-direction:column;border-top:0;border-left:1px solid #d4cbb6;background:#ffffff33;justify-content:center}.digits>div+div{border-left:0;border-top:1px solid #d4cbb6}.digits output{font-size:18px}.cap span:last-child{display:inline}.trace{align-self:center}.hint{padding-left:8px}}
@media(prefers-reduced-motion:reduce){#needle{transition:none}.glass-wave{animation:none}}
</style>
<article part="instrument">
<div class="plate" role="slider" tabindex="0" aria-label="Tide observation time" aria-valuemin="0" aria-valuemax="1425" aria-describedby="instructions">
<svg viewBox="0 0 360 360" aria-hidden="true" focusable="false">
<defs>
<radialGradient id="outside" cx=".34" cy=".24" r=".71"><stop stop-color="#eef0e8"/><stop offset=".58" stop-color="#a5ada2"/><stop offset=".94" stop-color="#606d66"/><stop offset="1" stop-color="#b4bcb0"/></radialGradient>
<linearGradient id="bevel" x2="1" y2="1"><stop stop-color="#d0d7cc"/><stop offset=".4" stop-color="#65716a"/><stop offset=".7" stop-color="#c9d0c5"/><stop offset="1" stop-color="#e8e9dd"/></linearGradient>
<radialGradient id="ivory" cx=".25" cy=".08" r=".95"><stop stop-color="#faf7ea"/><stop offset=".76" stop-color="#e5dfcd"/><stop offset="1" stop-color="#c7c9b6"/></radialGradient>
<radialGradient id="hub" cx=".35" cy=".28" r=".7"><stop stop-color="#f3d5a0"/><stop offset=".6" stop-color="#aa864e"/><stop offset="1" stop-color="#635137"/></radialGradient>
<linearGradient id="wet" x2="0" y2="1"><stop stop-color="#79a69d"/><stop offset="1" stop-color="#345d59"/></linearGradient>
<clipPath id="port"><circle cx="180" cy="177" r="60"/></clipPath>
</defs>
<circle cx="180" cy="180" r="175" fill="#57645c"/><circle cx="180" cy="177" r="174" fill="url(#outside)" stroke="#5c6e63"/>
<circle cx="180" cy="177" r="162" fill="url(#bevel)" stroke="#ecede667" stroke-width="2"/>
<circle cx="180" cy="177" r="151" fill="#748077" stroke="#44564c" stroke-width="2"/>
<circle cx="180" cy="180" r="146" fill="url(#ivory)" stroke="#d1cebc" stroke-width="2"/>
<circle cx="180" cy="180" r="135" fill="none" stroke="#81908760"/>
<g class="face">${tick}${labels}<text x="180" y="274" style="font-size:8px;letter-spacing:.22em">OBSERVATION CLOCK</text><text x="180" y="285" style="font-size:7px;letter-spacing:.16em">ESTUARY STATION No 07</text></g>
<circle cx="180" cy="177" r="64" fill="#6b7f74" stroke="#52665b" stroke-width="2"/>
<g clip-path="url(#port)">
<rect x="112" y="110" width="136" height="137" fill="#d9e5dc"/>
<g stroke="#6d8881" stroke-opacity=".45">
<path d="M118 146h124m-124 20h124m-124 20h124m-124 20h124"/>
<path d="M132 117v117m24-117v117m48-117v117m24-117v117" stroke-dasharray="2 3"/>
</g>
<g id="water"><path class="glass-wave" d="M110 160q22-3 43 0t42 0 55 0v102H110z" fill="url(#wet)"/></g>
<path d="M119 141Q153 111 212 127" fill="none" stroke="#fff" stroke-opacity=".48" stroke-width="3" stroke-linecap="round"/>
</g>
<circle cx="180" cy="177" r="60" fill="none" stroke="#e0e9dd" stroke-opacity=".65" stroke-width="2"/>
<g id="needle"><path d="M183 192L188 158L185 77L182 59L175 61L172 104L172 158L177 192Z" fill="#283c3150" transform="translate(2 3)"/>
<path d="M180 187L186 158L183 74L180 57L176 75L174 158Z" fill="#a43f23" stroke="#6d392a" stroke-width=".8"/><path d="M180 74v76" stroke="#efb797" opacity=".55"/></g>
<circle cx="180" cy="180" r="17" fill="url(#hub)" stroke="#775b37" stroke-width="1.3"/><circle cx="180" cy="180" r="11" fill="none" stroke="#e4c695"/><path d="M173 176l14 8" stroke="#6b5738" stroke-width="1.5"/>
</svg>
</div>
<section class="record" aria-hidden="true">
<div class="cap"><span>Field trace / 07</span><span>Illustrative data</span></div>
<div class="trace"><svg viewBox="0 0 212 108">
<path d="M0 8h212M0 32h212M0 56h212M0 80h212" stroke="#bbb8a8" stroke-width=".7"/>
<path d="M0 8v72m53-72v72m53-72v72m53-72v72m53-72v72" stroke="#c6c1ae" stroke-width=".65" stroke-dasharray="3 3"/>
<path id="area" fill="#7aa197" fill-opacity=".23"/><path id="curve" fill="none" stroke="#4e8177" stroke-width="1.8"/>
<path id="guide" class="guide"/><circle id="pin" class="pin" r="3.7"/>
<text x="0" y="98">00</text><text x="48" y="98">06</text><text x="101" y="98">12</text><text x="153" y="98">18</text><text x="200" y="98">24</text>
</svg></div>
<div class="digits"><div><small>Clock</small><output id="time"></output></div><div><small>Level (m)</small><output id="height"></output></div></div>
<p class="hint">Local station time · simulated</p>
</section>
<span id="instructions" hidden>Drag the dial or use the arrow keys for 15 minute steps. Page Up and Page Down move one hour. Home and End choose the first and last reading.</span>
</article>`;
class TideWheel extends HTMLElement{
 static formAssociated=true;
 static observedAttributes=['value','disabled'];
 #internals=this.attachInternals();#plate;#root;#n=DEFAULT;#p=null;#disabled=false;#origin=DEFAULT;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.append(tpl.content.cloneNode(true));this.#plate=this.#root.querySelector('.plate');
  const get=n=>this.#root.getElementById(n);
  this.out=Object.fromEntries(['water','time','height','curve','area','guide','pin'].map(n=>[n,get(n)]));
  const trace=Array.from({length:145},(_,i)=>(i?'L':'M')+(212*i/144).toFixed(2)+' '+this.#y(10*i).toFixed(2)).join(' ');
  this.out.curve.setAttribute('d',trace);this.out.area.setAttribute('d',trace+' L212 80 H0 Z');
  this.#plate.addEventListener('pointerdown',e=>this.#start(e));
  this.#plate.addEventListener('pointermove',e=>this.#move(e));
  this.#plate.addEventListener('pointerup',e=>this.#end(e,false));
  for(const type of ['pointercancel','lostpointercapture'])this.#plate.addEventListener(type,e=>this.#end(e,true));
  this.#plate.addEventListener('keydown',e=>this.#key(e));
 }
 connectedCallback(){this.#origin=this.#read();this.#set(this.#origin);this.#state();}
 attributeChangedCallback(name){if(name==='value'){this.#origin=this.#read();if(!this.#p)this.#set(this.#origin);}else this.#state();}
 formDisabledCallback(off){this.#disabled=off;this.#state();}
 formResetCallback(){if(this.#p)this.#end({pointerId:this.#p.id},true);this.#set(this.#read());}
 formStateRestoreCallback(v){this.value=v;}
 get value(){return this.#n;}
 set value(v){if((typeof v==='number'||(typeof v==='string'&&v.trim()))&&Number.isFinite(Number(v)))this.#set(Number(v));}
 get #off(){return this.#disabled||this.hasAttribute('disabled');}
 #read(){const val=this.getAttribute('value');return val===null||!val.trim()||!Number.isFinite(Number(val))?DEFAULT:snapped(Number(val));}
 #state(){if(!this.#plate)return;this.#plate.tabIndex=this.#off?-1:0;this.#plate.toggleAttribute('data-disabled',this.#off);this.#plate.setAttribute('aria-disabled',String(this.#off));if(this.#off&&this.#p)this.#end({pointerId:this.#p.id},true);this.#internals.setFormValue(this.#off?null:String(this.#n));}
 #y(m){return 80-23*tide(m);}
 #set(n){
  this.#n=snapped(n);const time=stamp(this.#n), level=tide(this.#n).toFixed(2),x=this.#n*212/1440,y=this.#y(this.#n);
  this.#plate.style.setProperty('--angle',degrees(this.#n)+'deg');this.#plate.setAttribute('aria-valuenow',String(this.#n));
  this.#plate.setAttribute('aria-valuetext',time+' local, '+level+' meters, simulation');
  this.out.time.value=time;this.out.height.value=level;
  this.out.water.setAttribute('transform','translate(0 '+(222-160-29*tide(this.#n)).toFixed(2)+')');
  this.out.pin.setAttribute('cx',x);this.out.pin.setAttribute('cy',y);this.out.guide.setAttribute('d','M'+x+' 8V80');
  this.#internals.setFormValue(this.#off?null:String(this.#n));
 }
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,time:stamp(this.value),level:Number(tide(this.value).toFixed(2))}}));}
 #angle(e){const r=this.#plate.getBoundingClientRect(),x=e.clientX-r.x-r.width/2,y=e.clientY-r.y-r.height/2;return {a:Math.atan2(x,-y)*180/Math.PI,d:Math.hypot(x,y)/r.width};}
 #start(e){
  if(this.#off||this.#p||!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0))return;
  this.#plate.focus({preventScroll:true});const {a,d}=this.#angle(e);
  this.#p={id:e.pointerId,last:a,n:this.#n,a:degrees(this.#n),valid:d>.18};this.#plate.setPointerCapture(e.pointerId);this.#plate.toggleAttribute('data-held',true);
  if(d>.18){this.#p.a=clamp(a,-SWEEP/2,SWEEP/2);this.#apply(this.#p.a);}
 }
 #move(e){
  if(!this.#p||e.pointerId!==this.#p.id)return;const p=this.#p,{a,d}=this.#angle(e);
  if(d<.15){p.valid=false;return;}
  if(!p.valid){p.last=a;p.valid=true;return;}
  p.a=clamp(p.a+wrap(a-p.last),-SWEEP/2,SWEEP/2);p.last=a;this.#apply(p.a);
 }
 #apply(a){const old=this.#n;this.#set((a+SWEEP/2)*MAX/SWEEP);if(old!==this.#n)this.#emit('input');}
 #end(e,cancel){
  if(!this.#p||e.pointerId!==this.#p.id)return;const p=this.#p;this.#p=null;this.#plate.removeAttribute('data-held');
  if(this.#plate.hasPointerCapture(p.id))this.#plate.releasePointerCapture(p.id);
  if(cancel){const old=this.#n;this.#set(p.n);if(old!==this.#n)this.#emit('input');}
  else if(p.n!==this.#n)this.#emit('change');
 }
 #key(e){
  if(this.#off||this.#p||e.altKey||e.ctrlKey||e.metaKey)return;let n=this.#n;
  switch(e.key){case 'ArrowUp':case 'ArrowRight':n+=STEP;break;case 'ArrowDown':case 'ArrowLeft':n-=STEP;break;case 'PageUp':n+=60;break;case 'PageDown':n-=60;break;case 'Home':n=MIN;break;case 'End':n=MAX;break;default:return;}
  e.preventDefault();const old=this.#n;this.#set(n);if(old!==this.#n){this.#emit('input');this.#emit('change');}
 }
}
customElements.define('tide-wheel',TideWheel);
})();
