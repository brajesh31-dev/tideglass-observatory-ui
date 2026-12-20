/* Tideglass Observatory: Sample Carousel. Original CSS artwork. MIT. */
(() => {
if(customElements.get('sample-carousel'))return;
const samples=[['silt','01','Silt','#737b57'],['sand','02','Sand','#c8a86d'],['shell','03','Shell','#c3b8a0']];
const t=document.createElement('template');
t.innerHTML=`
<style>
:host{display:block;max-width:790px;color:#344838;font:14px system-ui}*{box-sizing:border-box}
fieldset{border:1px solid #9da390;margin:0;min-inline-size:0;padding:13px clamp(12px,4vw,28px) 25px;border-radius:22px;background:radial-gradient(ellipse at 52% 12%,#ffffffdd,transparent 45%),repeating-linear-gradient(2deg,#0000 0 3px,#3847280d 4px 5px),linear-gradient(135deg,#d9e3cd,#e5e2cc 50%,#b9c5b0);box-shadow:0 9px 20px #36472929,inset 0 3px 1px #f2f3e452}
legend{background:#e9e9d9;border:1px solid #aeb4a1;padding:5px 9px;border-radius:4px;letter-spacing:.15em;text-transform:uppercase;font:650 10px ui-monospace,monospace}
.rack{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));isolation:isolate;gap:clamp(6px,4vw,35px);padding:16px 4px 4px}
.rack:before{content:'';position:absolute;z-index:-2;inset:auto 0 33px;height:53px;border:1px solid #70654b;border-radius:50%;background:repeating-linear-gradient(2deg,#0000 0 3px,#47362718 4px),radial-gradient(ellipse,#c4b78f,#8f7f5e);box-shadow:0 8px 0 -2px #6a5f45,0 14px 12px #392d2244}
.gate{position:absolute;bottom:33px;left:var(--slot,0%);width:33.333%;height:calc(100% - 37px);border-radius:50%;background:radial-gradient(ellipse at 50% 47%,#f8edbdcc,transparent 69%);transition:left .28s cubic-bezier(.22,.75,.25,1)}
label{position:relative;display:grid;justify-items:center;gap:4px;text-align:center;cursor:pointer;color:#40503c}input{position:absolute;opacity:0;width:1px;height:1px}
.jar{position:relative;display:block;width:clamp(46px,14vw,83px);height:clamp(73px,22vw,126px);border-radius:11px 11px 15px 15px;border:1px solid #718578;background:linear-gradient(90deg,#7b978e66 0%,#f8ffebc7 14%,#d9e4cb52 22%,transparent 42%,#5b776322 65%,#bbccc099 90%,#4b675c72),linear-gradient(0deg,var(--soil) 0 33%,#ffffff40 34%);box-shadow:inset 0 -4px 4px #546f6566,0 5px 7px #272f2355;transition:transform .22s cubic-bezier(.18,.8,.23,1.12)}
.jar:before{content:'';position:absolute;inset:-7px -2px auto;height:15px;border-radius:5px 5px 3px 3px;border:1px solid #505f4d;background:repeating-linear-gradient(90deg,#0000 0 3px,#394b3b44 4px),linear-gradient(#bed0a9,#687a5a)}
.jar:after{content:attr(data-mark);position:absolute;inset:31% 10% auto;padding:3px 1px;background:#f2ead1;border:1px solid #d0c4a2;font:650 10px ui-monospace,monospace}
input:checked+.jar{transform:translateY(-8px);box-shadow:inset 0 -4px 4px #546f6566,0 11px 10px #272f2355}
input:focus-visible+.jar{outline:3px solid #1b5270;outline-offset:4px}input:disabled~*{opacity:.65;cursor:default}
.caption{font-size:12px;margin-top:8px;padding:1px 3px 0;line-height:1.1}input:checked~.caption{font-weight:700;color:#853d27}
p{margin:14px 0 0;text-align:center;font:600 11px ui-monospace,monospace;letter-spacing:.08em}
@media(prefers-reduced-motion:reduce){.gate,.jar{transition:none}}
</style>
<fieldset><legend>Sample bay · rack 03</legend>
<div class="rack"><div class="gate" aria-hidden="true"></div>${samples.map(([id,n,name,soil],i)=>'<label><input type="radio" name="sample" value="'+id+'"'+(!i?' checked':'')+'><span class="jar" aria-hidden="true" data-mark="'+n+'" style="--soil:'+soil+'"></span><span class="caption">'+name+'</span></label>').join('')}</div><p aria-hidden="true">INSPECTION · <output></output></p></fieldset>`;
class SampleCarousel extends HTMLElement{
 static formAssociated=true;static observedAttributes=['disabled'];#internals=this.attachInternals();#root;#inputs;
 constructor(){super();this.#root=this.attachShadow({mode:'open'});this.#root.append(t.content.cloneNode(true));this.#inputs=[...this.#root.querySelectorAll('input')];for(const type of ['input','change'])this.#root.addEventListener(type,e=>{if(!this.#inputs.includes(e.target))return;e.stopPropagation();this.#render();this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}));});}
 connectedCallback(){this.#render();}
 get value(){return this.#inputs.find(x=>x.checked)?.value??'silt';}
 set value(v){const x=this.#inputs.find(x=>x.value===v);if(x){x.checked=true;this.#render();}}
 attributeChangedCallback(){this.formDisabledCallback(this.hasAttribute('disabled'));}
 formDisabledCallback(off){for(const r of this.#inputs)r.disabled=off;this.#render();}
 formResetCallback(){this.value='silt';}
 #render(){const i=samples.findIndex(([v])=>v===this.value);this.#root.querySelector('.rack').style.setProperty('--slot',(100*i/3)+'%');this.#root.querySelector('output').value=samples[i][1]+' / '+samples[i][2].toUpperCase();this.#internals.setFormValue(this.#inputs[0].disabled?null:this.value);}
}
customElements.define('sample-carousel',SampleCarousel);
})();
