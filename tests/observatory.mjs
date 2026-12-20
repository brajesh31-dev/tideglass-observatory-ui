import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const c=(await import(pathToFileURL(process.env.CHROMIUM_RUNTIME).href)).default;
const base='http://127.0.0.1:8625';
const s=spawn('python3',['-m','http.server','8625','--bind','127.0.0.1','--directory',fileURLToPath(new URL('../',import.meta.url))],{stdio:'ignore'});
let b;
try{
 for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,80));}
 b=await chromium.launch({executablePath:await c.executablePath(),args:c.args});
 for(const mobile of [false,true]){
  const p=await b.newPage({viewport:mobile?{width:390,height:820}:{width:1160,height:880},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(base);assert.equal(await p.locator('.card').count(),7);
  const sample=p.locator('sample-carousel'),vane=p.locator('wind-vane'),chart=p.locator('chart-fold'),stamp=p.locator('observation-stamp');
  const choose=async (x)=>{
   await x.scrollIntoViewIfNeeded();const q=await x.boundingBox();assert.ok(q&&q.width>=9&&q.height>=9);if(mobile)await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2);else await p.mouse.click(q.x+q.width/2,q.y+q.height/2);
  };
  await choose(sample.getByText('Sand',{exact:true}));
  assert.equal(await sample.evaluate(e=>e.value),'sand');
  await sample.getByRole('radio',{name:'Sand'}).press('ArrowRight');
  assert.equal(await p.locator('#sample-carousel-form').evaluate(e=>new FormData(e).get('sample')),'shell');
  await p.locator('#sample-carousel-form').evaluate(x=>x.reset());assert.equal(await sample.evaluate(e=>e.value),'silt');
  const west=vane.getByText('NW',{exact:true});await choose(west);
  assert.equal(await vane.evaluate(e=>e.value),315);
  const t=await vane.evaluate(e=>e.shadowRoot.querySelector('svg').style.getPropertyValue('--bearing'));assert.equal(t,'-45deg');
  await vane.getByRole('radio',{name:'North-west',exact:true}).press('ArrowRight');
  assert.equal(await p.locator('#wind-vane-form').evaluate(e=>new FormData(e).get('bearing')),'0');
  const flap=chart.locator('summary');await choose(flap);assert.equal(await chart.evaluate(e=>e.open),true);
  await flap.press('Enter');assert.equal(await chart.evaluate(e=>e.open),false);
  const plunger=stamp.getByRole('button',{name:'Hold to stamp observation',exact:true});
  await plunger.scrollIntoViewIfNeeded();
  if(mobile)await choose(plunger);
  else{await plunger.focus();await p.keyboard.down('Space');await p.keyboard.up('Space');}
  assert.equal(await stamp.evaluate(e=>e.value),'pending');
  if(mobile){
   await plunger.evaluate(x=>x.scrollIntoView({block:'center',behavior:'instant'}));
   await p.waitForFunction(()=>{const root=document.querySelector('observation-stamp').shadowRoot;const button=root.querySelector('.main');const r=button.getBoundingClientRect();const target=root.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!target&&button.contains(target);});
   const q=await plunger.boundingBox();const cd=await p.context().newCDPSession(p);
   try{await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:q.x+q.width/2,y:q.y+q.height/2}]});await p.waitForFunction(()=>document.querySelector('observation-stamp').value==='observed',{},{timeout:5200});}
   finally{await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  }else{await plunger.focus();await p.keyboard.down('Space');await p.waitForFunction(()=>document.querySelector('observation-stamp').value==='observed',{},{timeout:5200});await p.keyboard.up('Space');}
  assert.equal(await p.locator('#observation-stamp-form').evaluate(f=>new FormData(f).get('stamp')),'observed');
  await choose(stamp.getByRole('button',{name:'Fresh record'}));assert.equal(await stamp.evaluate(e=>e.value),'pending');
  if(mobile){assert.equal(await stamp.evaluate(e=>getComputedStyle(e.shadowRoot.querySelector('.piston')).transitionDuration),'0s');assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  for(const suffix of ['sample-carousel','wind-vane','chart-fold','observation-stamp']){await p.goto(base+'/'+suffix+'/');await p.locator(suffix).waitFor();assert.equal(await p.locator(suffix).count(),1);}
  assert.deepEqual(errors,[]);await p.close();
 }
 console.log('All four final instruments: radio/compass, chart disclosure, stamp cancellation and hold, Forms, touch, keyboard and reduced motion passed.');
}finally{await b?.close();s.kill();}
