/* Tideglass Observatory: Observation Stamp. Original CSS artwork. MIT. */
(() => {
if(customElements.get('observation-stamp'))return;
const hold=620;
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#3c4b40;font:14px system-ui}*{box-sizing:border-box}
.desk{display:grid;grid-template-columns:minmax(0,1fr) minmax(105px,.7fr);gap:16px;align-items:center;padding:clamp(12px,4vw,30px);border-radius:20px;border:1px solid #95856d;background:repeating-linear-gradient(117deg,#0000 0 4px,#50432718 5px 6px),linear-gradient(140deg,#dbceb1,#bca783);box-shadow:0 10px 18px #33251929,inset 0 3px 1px #f4e8c8}
.stage{display:grid;place-items:center;min-height:230px;position:relative;isolation:isolate}
.paper{position:absolute;left:5%;right:5%;bottom:1px;min-height:99px;border:1px solid #b5ab8b;transform:rotate(-4deg);border-radius:4px;background:repeating-linear-gradient(0deg,#0000 0 16px,#788d7328 17px),#f5eccc;box-shadow:2px 5px 6px #4f3a2b6e}
.paper span{display:block;margin:10px 9px;font:650 9px ui-monospace,monospace;letter-spacing:.15em;color:#746303}
.ink{position:absolute;left:19%;right:16%;bottom:17px;text-align:center;padding:4px 1px;color:#8f412b;border:2px solid #8f482c;border-radius:2px;letter-spacing:.13em;transform:rotate(5deg) scale(1.1);font:800 clamp(11px,2vw,16px) ui-monospace,monospace;opacity:0;transition:opacity .125s,transform .2s;pointer-events:none}
[data-marked] .ink{opacity:.85;transform:rotate(5deg) scale(1)}
button.main{display:grid;justify-items:center;padding:0;margin:0;width:min(80%,188px);min-height:148px;position:relative;z-index:1;align-self:start;cursor:pointer;background:transparent;border:0;color:#f2e9d2;touch-action:none;user-select:none}
button.main:focus-visible{outline:3px solid #20546d;outline-offset:4px;border-radius:8px}
.piston{display:grid;justify-items:center;width:100%;transform:translateY(calc(var(--press,0) * 29px));transition:transform .24s cubic-bezier(.16,.76,.23,1.17);pointer-events:none}
button[data-pressed] .piston{transition:none}
.grip{display:grid;place-items:center;width:84%;height:61px;border-radius:28px 28px 10px 10px;background:radial-gradient(ellipse at 27% 20%,#c98555,#966343 58%,#603c2b);box-shadow:inset 0 3px 7px #fdd3a050,0 6px 5px #47302066;border:1px solid #754b33;font:650 10px ui-monospace,monospace;letter-spacing:.14em}
.stem{height:44px;width:26%;background:linear-gradient(90deg,#4d625a,#bccdc0 43%,#637a70 79%,#405e55);border:1px solid #5c6d60}
.foot{height:24px;width:100%;border:1px solid #334a40;border-radius:8px;background:linear-gradient(#7a8e80,#344f45 64%,#26392e 68%,#384c3f);box-shadow:0 6px 5px #44332855}
.slip{align-self:center;border:1px solid #b4a381;background:#f5ecd4;border-radius:4px;padding:10px;min-width:0;box-shadow:2px 4px 7px #4838272f}
.slip p{font:650 10px ui-monospace,monospace;letter-spacing:.12em;margin:0;text-transform:uppercase}.bar{margin:9px 0 7px;height:7px;border:1px solid #a1a58f;background:#d9dbc6;border-radius:4px;overflow:hidden}.bar b{display:block;width:100%;height:100%;transform:scaleX(var(--press,0));transform-origin:left;background:#9d553a}
.slip button{margin-top:9px;min-height:34px;border:1px solid #8f927b;border-radius:5px;background:#f6f1dc;color:#405349;text-align:left;padding:3px 7px;cursor:pointer}.slip button:disabled{opacity:.5;cursor:default}.slip button:focus-visible{outline:2px solid #20546d}
small{font-size:10px;display:block;color:#635b42;line-height:1.35}
@media(max-width:500px){.desk{gap:8px;grid-template-columns:minmax(0,1fr) minmax(88px,.66fr)}.stage{min-height:190px}.grip{height:47px;font-size:9px}.stem{height:34px}.foot{height:20px}.paper{min-height:80px}.ink{font-size:9px}.slip{padding:7px}}
@media(prefers-reduced-motion:reduce){.piston,.ink{transition:none}}
</style>
<div class="desk"><div class="stage"><div class="paper" aria-hidden="true"><span>FIELD RECORD / 07</span><strong class="ink">OBSERVED</strong></div>
<button class="main" type="button" aria-label="Hold to stamp observation" aria-describedby="hold-tip"><span class="piston" aria-hidden="true"><span class="grip">HOLD</span><span class="stem"></span><span class="foot"></span></span></button></div>
<div class="slip"><p>Field ledger</p><div class="bar" aria-hidden="true"><b></b></div><small id="hold-tip">Hold the stamp or Space until the ink transfers.</small><button class="reset" type="button" disabled>Fresh record</button><small class="state" role="status"></small></div></div>`;
class ObservationStamp extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals=this.attachInternals();#root;#desk;#button;#reset;#status;#active=null;#frame=0;#timer=0;#marked=false;#off=false;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.append(t.content.cloneNode(true));this.#desk=this.#root.querySelector('.desk');this.#button=this.#root.querySelector('.main');this.#reset=this.#root.querySelector('.reset');this.#status=this.#root.querySelector('.state');
  this.#button.addEventListener('pointerdown',e=>{if(!e.isPrimary||(e.pointerType==='mouse'&&e.button!==0)||!this.#start(e.pointerId))return;this.#button.setPointerCapture(e.pointerId);});
  for(const n of ['pointerup','pointercancel','lostpointercapture'])this.#button.addEventListener(n,e=>{if(this.#active?.key===e.pointerId)this.#stop();});
  this.#button.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)this.#start('key');}});
  this.#button.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(this.#active?.key==='key')this.#stop();}});
  this.#button.addEventListener('blur',()=>{if(this.#active?.key==='key')this.#stop();});
  this.#button.addEventListener('click',e=>{if(e.detail===0&&!this.#active&&!this.#off&&!this.#marked)this.#stamp();});
  this.#reset.addEventListener('click',()=>this.#clear(true));
 }
 connectedCallback(){this.#draw();}
 disconnectedCallback(){this.#stop();}
 get value(){return this.#marked?'observed':'pending';}
 attributeChangedCallback(){this.formDisabledCallback(this.hasAttribute('disabled'));}
 formDisabledCallback(off){this.#off=off;if(off)this.#stop();this.#draw();}
 formResetCallback(){this.#clear(false);}
 #start(key){
  if(this.#off||this.#marked||this.#active)return false;
  this.#active={key,at:performance.now()};this.#button.toggleAttribute('data-pressed',true);
  const tick=now=>{if(!this.#active)return;const p=Math.min(1,(now-this.#active.at)/hold);this.#desk.style.setProperty('--press',p.toFixed(3));if(p<1)this.#frame=requestAnimationFrame(tick);};
  this.#timer=setTimeout(()=>{if(this.#active){this.#desk.style.setProperty('--press','1');this.#stamp();this.#stop();}},hold);
  this.#frame=requestAnimationFrame(tick);return true;
 }
 #stop(){this.#active=null;clearTimeout(this.#timer);cancelAnimationFrame(this.#frame);this.#button.removeAttribute('data-pressed');this.#desk.style.setProperty('--press','0');}
 #stamp(){if(this.#marked||this.#off)return;this.#marked=true;this.#draw();this.#event();}
 #clear(emit){this.#stop();const before=this.#marked;this.#marked=false;this.#draw();if(emit&&before)this.#event();}
 #event(){this.dispatchEvent(new CustomEvent('change',{bubbles:true,composed:true,detail:{value:this.value}}));}
 #draw(){this.#desk.toggleAttribute('data-marked',this.#marked);this.#button.disabled=this.#off;this.#button.setAttribute('aria-disabled',String(this.#off||this.#marked));this.#reset.disabled=this.#off||!this.#marked;this.#status.textContent=this.#marked?'Observation stamped.':'';this.#internals.setFormValue(this.#off?null:this.value);}
}
customElements.define('observation-stamp',ObservationStamp);
})();
