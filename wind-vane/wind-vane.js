/* Tideglass Observatory: Wind Vane. Original vector artwork. MIT. */
(() => {
if(customElements.get('wind-vane'))return;
const choices=['North','North-east','East','South-east','South','South-west','West','North-west'];
const short=['N','NE','E','SE','S','SW','W','NW'];
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#394d44;font:14px system-ui}*{box-sizing:border-box}
.scope{display:grid;align-items:center;gap:clamp(9px,4vw,34px);grid-template-columns:minmax(0,1fr) minmax(100px,.6fr);background:linear-gradient(146deg,#faf4e1,#dfdeca);border:1px solid #a3a68c;border-radius:28px;padding:clamp(12px,4vw,30px);box-shadow:0 9px 19px #34412c27,inset 0 3px 1px #fffcf0}
fieldset{border:0;min-inline-size:0;margin:0;position:relative;padding:0;width:min(100%,340px);aspect-ratio:1}
legend{position:absolute;width:1px;height:1px;clip-path:inset(100%);white-space:nowrap;overflow:hidden}svg{width:100%;height:auto;display:block}
#arm{transform-origin:160px 160px;transform:rotate(var(--bearing,0deg));transition:transform .31s cubic-bezier(.22,.68,.31,1.07)}
.rose{position:absolute;width:44px;height:44px;left:var(--x);top:var(--y);transform:translate(-50%,-50%);display:grid;place-items:center;margin:0;cursor:pointer}
.rose input{position:absolute;opacity:0;width:1px;height:1px}.rose span{display:grid;place-items:center;width:33px;height:33px;border-radius:50%;font:650 9px ui-monospace,monospace;color:#345345;border:1px solid #a8ae98;background:#f5f4de;box-shadow:0 2px 3px #364f3835}
.rose input:checked+span{border-color:#8d412a;background:#a24d30;color:#fff5de}.rose input:focus-visible+span{outline:3px solid #1f5270;outline-offset:2px}.rose input:disabled+span{opacity:.58;cursor:default}
.note{background:linear-gradient(#fbf2d8,#e7d5af);padding:10px 12px;border:1px solid #c0b48e;border-radius:4px;box-shadow:0 5px 7px #58533533;min-width:0}.note p{font:650 10px ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase;margin:0}.note output{display:block;font:normal clamp(17px,4vw,31px)/1.2 Georgia,serif;margin:6px 0 8px;color:#883e28}.note small{display:block;color:#645b44;font-size:10px}.degree{font:650 13px ui-monospace,monospace}
@media(max-width:530px){.scope{grid-template-columns:minmax(0,1fr);padding:12px}.scope fieldset{margin:auto;width:min(100%,246px)}.note{display:flex;align-items:center;flex-wrap:wrap;gap:5px 10px}.note output{margin:0}.note small{width:100%}.rose span{width:29px;height:29px}}
@media(prefers-reduced-motion:reduce){#arm{transition:none}}
</style>
<div class="scope"><fieldset><legend>Wind bearing</legend>
<svg viewBox="0 0 320 320" aria-hidden="true"><defs>
<radialGradient id="face" cx=".32" cy=".18" r=".8"><stop stop-color="#faf6da"/><stop offset="1" stop-color="#b3be9b"/></radialGradient>
<linearGradient id="metal" x2="1" y2="1"><stop stop-color="#7e8764"/><stop offset=".57" stop-color="#ead8a2"/><stop offset="1" stop-color="#6c785a"/></linearGradient>
</defs><circle cx="160" cy="160" r="132" fill="url(#metal)" stroke="#728267"/><circle cx="160" cy="160" r="121" fill="url(#face)" stroke="#5a755e" stroke-width="2"/><circle cx="160" cy="160" r="96" fill="none" stroke="#607d67" stroke-dasharray="1 7"/>
<path d="M160 64v192M64 160h192M92 92l136 136M228 92L92 228" stroke="#77977c" stroke-width=".7"/>
<g id="arm"><path d="M166 254l-13 0-4-31h-19l7-34 18 6V110l-15 9 20-53 20 53-15-9v87l18-8 7 34h-20z" fill="#4d443648" transform="translate(4 5)"/>
<path d="M166 254l-13 0-4-31h-19l7-34 18 6V110l-15 9 20-53 20 53-15-9v87l18-8 7 34h-20z" fill="url(#metal)" stroke="#767750" stroke-width="1.3"/>
<path d="M140 119l20-53 20 53-20-9z" fill="#a8462f" stroke="#733e2e"/><path d="M143 196l-6 20m40-20 6 20" stroke="#f1ddb3" stroke-width="2"/></g>
<circle cx="160" cy="160" r="15" fill="url(#metal)" stroke="#606a47"/><path d="M150 157l20 6" stroke="#61684a" stroke-width="2"/></svg>
${choices.map((label,i)=>{const a=i*Math.PI/4;return '<label class="rose" style="--x:'+(50+40*Math.sin(a))+'%;--y:'+(50-40*Math.cos(a))+'%"><input type="radio" name="bearing" value="'+i+'" aria-label="'+label+'"'+(i===0?' checked':'')+'><span aria-hidden="true">'+short[i]+'</span></label>';}).join('')}
</fieldset><div class="note" aria-hidden="true"><p>Vane reading</p><output></output><span class="degree"></span><small>Fictional station · set the recorded direction</small></div></div>`;
class WindVane extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals=this.attachInternals();#root;#radio;#angle=0;
 constructor(){super();this.#root=this.attachShadow({mode:'open'});this.#root.append(t.content.cloneNode(true));this.#radio=[...this.#root.querySelectorAll('input')];for(const type of ['input','change'])this.#root.addEventListener(type,e=>{if(!this.#radio.includes(e.target))return;e.stopPropagation();this.#paint();this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value,direction:choices[this.value/45]}}));});}
 connectedCallback(){this.#paint();}
 get value(){return Number(this.#radio.find(r=>r.checked)?.value??0)*45;}
 set value(n){if(typeof n!=='number'||!Number.isFinite(n))return;const v=((Math.round(n/45)%8)+8)%8;this.#radio[v].checked=true;this.#paint();}
 formDisabledCallback(off){for(const r of this.#radio)r.disabled=off;this.#paint();}
 attributeChangedCallback(){this.formDisabledCallback(this.hasAttribute('disabled'));}
 formResetCallback(){this.value=0;}
 #paint(){const v=this.value;this.#angle+=((v-this.#angle+180)%360+360)%360-180;this.#root.querySelector('svg').style.setProperty('--bearing',this.#angle+'deg');this.#root.querySelector('output').value=choices[v/45];this.#root.querySelector('.degree').textContent=String(v).padStart(3,'0')+'°';this.#internals.setFormValue(this.#radio[0].disabled?null:String(v));}
}
customElements.define('wind-vane',WindVane);
})();
