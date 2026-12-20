/* Tideglass Observatory: Beacon Shutter. Original CSS/SVG instrument. MIT. */
(() => {
if(customElements.get('beacon-shutter'))return;
const modes=['closed','slit','open'];
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#364d48;font:14px system-ui}*{box-sizing:border-box}
.case{display:grid;grid-template-columns:1fr .85fr;gap:clamp(16px,5vw,44px);align-items:center;padding:clamp(15px,5vw,42px);min-height:250px;border:1px solid #707d79;border-radius:20px;background:repeating-linear-gradient(2deg,#0000 0 3px,#435a4d0d 4px 5px),linear-gradient(140deg,#e6e9db,#bfcfc6);box-shadow:inset 0 3px 1px #eff2e5,inset 0 -4px 1px #899d8f66,0 11px 20px #30423435}
.module{padding:clamp(7px,2vw,16px);position:relative;border:1px solid #687b71;border-radius:17px;background:linear-gradient(143deg,#d8e3d7,#71847b 44%,#cbd7c8 75%,#90a295);box-shadow:0 8px 10px #34453a70,inset 0 2px 0 #f2f4e5}
.port{height:126px;border-radius:10px;position:relative;isolation:isolate;overflow:hidden;background:repeating-linear-gradient(90deg,#0000 0 11px,#c1d1b63d 12px 13px),repeating-linear-gradient(0deg,#eef2cb10 0 6px,transparent 7px 9px),radial-gradient(ellipse,#f5cf7f,#ad7136 58%,#574b37);border:2px solid #53675c;box-shadow:inset 0 0 15px #4a362b;color:#523d26}
.port:before{content:'';position:absolute;inset:0;background:linear-gradient(117deg,transparent 25%,#fff6d231 37%,transparent 48%);z-index:3;pointer-events:none}
.port b{position:absolute;top:0;bottom:0;width:50%;background:repeating-linear-gradient(174deg,#172a26 0 7px,#334541 8px 11px,#162e26 12px);box-shadow:0 0 14px #142e24ab;transition:transform .27s cubic-bezier(.2,.75,.22,1.06);z-index:2;border:1px solid #172d24}
.left{left:0;transform:translateX(calc(-1 * var(--gap,0%)))}.right{right:0;transform:translateX(var(--gap,0%))}
.port[data-mode=slit]{--gap:19%}.port[data-mode=open]{--gap:87%}
.id{margin:9px 0 0;font:700 10px ui-monospace,monospace;letter-spacing:.13em;text-align:center;text-transform:uppercase;color:#263e3a}
fieldset{border:0;padding:0;margin:0;min-inline-size:0}legend{padding:0 0 8px;margin:0;font:650 10px ui-monospace,monospace;letter-spacing:.16em;text-transform:uppercase}
.choices{display:grid;gap:7px}.choices label{position:relative}.choices input{position:absolute;opacity:0;width:1px;height:1px;margin:0}
.choices span{display:flex;min-height:44px;align-items:center;gap:10px;font-size:13px;font-weight:650;cursor:pointer;border:1px solid #899789;border-radius:7px;background:linear-gradient(#fffdf0,#dddccb);padding:8px 12px 8px 9px;box-shadow:0 3px 0 #80908255}
.choices span:before{content:'';width:9px;height:9px;border-radius:50%;border:1px solid #778177;background:#b8bdab}
.choices input:checked+span{color:#f8f3de;border-color:#713c2d;background:linear-gradient(#ac6246,#8e432e);box-shadow:inset 0 2px 2px #592b25a0}
.choices input:checked+span:before{background:#ecbe80;border-color:#5c392a;box-shadow:0 0 4px #ffe4a3}
.choices input:focus-visible+span{outline:3px solid #1c4e6b;outline-offset:2px}.choices input:disabled+span{opacity:.65;cursor:default}
.choices span:active{transform:translateY(2px)}small{display:block;margin-top:9px;color:#41594f;font-size:10px}
@media(max-width:500px){.case{gap:12px;padding:13px}.port{height:107px}.choices span{padding-inline:6px;gap:6px}.id{font-size:8px}}
@media(prefers-reduced-motion:reduce){.port b{transition:none}}
</style>
<div class="case">
 <div class="module" aria-hidden="true"><div class="port"><b class="left"></b><b class="right"></b></div><p class="id">Optical bench No. 02</p></div>
 <fieldset><legend>Shutter aperture</legend><div class="choices">
  <label><input type="radio" name="aperture" value="closed" checked><span>Closed</span></label>
  <label><input type="radio" name="aperture" value="slit"><span>Slit</span></label>
  <label><input type="radio" name="aperture" value="open"><span>Open</span></label></div><small>Indoor optical demonstrator</small>
 </fieldset>
</div>`;
class BeaconShutter extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals=this.attachInternals();#root;#radio;
 constructor(){super();this.#root=this.attachShadow({mode:'open'});this.#root.append(t.content.cloneNode(true));this.#radio=[...this.#root.querySelectorAll('input')];
 this.#root.addEventListener('input',e=>{if(!this.#radio.includes(e.target))return;e.stopPropagation();this.#render();this.#event('input');});
 this.#root.addEventListener('change',e=>{if(!this.#radio.includes(e.target))return;e.stopPropagation();this.#render();this.#event('change');});}
 connectedCallback(){this.#render();}
 get value(){return this.#radio.find(r=>r.checked)?.value??modes[0];}
 set value(v){if(modes.includes(v)){this.#radio.find(r=>r.value===v).checked=true;this.#render();}}
 formResetCallback(){this.value=modes[0];}
 formDisabledCallback(off){for(const r of this.#radio)r.disabled=off;this.#render();}
 attributeChangedCallback(){this.formDisabledCallback(this.hasAttribute('disabled'));}
 #render(){this.#root.querySelector('.port').dataset.mode=this.value;this.#internals.setFormValue(this.#radio[0].disabled?null:this.value);}
 #event(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));}
}
customElements.define('beacon-shutter',BeaconShutter);
})();
