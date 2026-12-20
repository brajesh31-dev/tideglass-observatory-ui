import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const sp=(await import(pathToFileURL(process.env.CHROMIUM_RUNTIME).href)).default;
const base='http://127.0.0.1:8623';
const root=fileURLToPath(new URL('../', import.meta.url));
const server=spawn('python3',['-m','http.server','8623','--bind','127.0.0.1','--directory',root],{stdio:'ignore'});
let browser;
const screenshot=process.env.TIDE_SHOTS;if(screenshot)mkdirSync(screenshot,{recursive:true});
try{
  for(let i=0;i<30;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,100));}
  browser=await chromium.launch({executablePath:await sp.executablePath(),args:sp.args});
  const desk=await browser.newPage({viewport:{width:1150,height:850}});const errors=[];
  desk.on('pageerror',e=>errors.push(e.message));
  await desk.goto(base);const wheel=desk.locator('tide-wheel');const control=desk.getByRole('slider',{name:'Tide observation time',exact:true});
  assert.equal(await wheel.evaluate(e=>e.value),720);
  const water=()=>wheel.evaluate(e=>e.shadowRoot.getElementById('water').getAttribute('transform'));
  const oldWater=await water();
  await wheel.evaluate(e=>{window.events=[];for(const n of ['input','change'])e.addEventListener(n,v=>events.push([v.type,v.detail.value]));});
  await control.focus();await desk.keyboard.press('ArrowRight');
  assert.equal(await wheel.evaluate(e=>e.value),735);assert.notEqual(await water(),oldWater);
  assert.equal(await desk.locator('#observation').evaluate(e=>new FormData(e).get('minute')),'735');
  assert.equal(await control.getAttribute('aria-valuetext').then(s=>s.slice(0,5)),'12:15');
  assert.deepEqual(await desk.evaluate(()=>events),[['input',735],['change',735]]);
  await desk.keyboard.press('End');assert.equal(await wheel.evaluate(e=>e.value),1425);
  await desk.keyboard.press('PageDown');assert.equal(await wheel.evaluate(e=>e.value),1365);
  await desk.keyboard.press('Home');assert.equal(await wheel.evaluate(e=>e.value),0);
  await desk.locator('#observation').evaluate(x=>x.reset());
  assert.equal(await wheel.evaluate(e=>e.value),720);
  const r=await control.boundingBox();
  const pt=a=>({x:r.x+r.width*(.5+.32*Math.sin(a*Math.PI/180)),y:r.y+r.height*(.5-.32*Math.cos(a*Math.PI/180))});
  let v=pt(0);await desk.mouse.move(v.x,v.y);await desk.mouse.down();
  v=pt(90);await desk.mouse.move(v.x,v.y,{steps:10});const drag=await wheel.evaluate(e=>e.value);assert.ok(drag>=1155&&drag<=1170);
  await desk.mouse.up();assert.equal(await wheel.evaluate(e=>e.value),drag);
  await desk.evaluate(()=>window.events=[]);
  // Browser capture cancellation restores the committed value; deliberately do not send a change.
  const cancelPointer={x:pt(-90).x,y:pt(-90).y};
  await desk.mouse.move(cancelPointer.x,cancelPointer.y);await desk.mouse.down();
  assert.notEqual(await wheel.evaluate(e=>e.value),drag);
  await control.evaluate(el=>el.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1})));
  await desk.mouse.up();
  assert.equal(await wheel.evaluate(e=>e.value),drag);
  assert.equal(await desk.evaluate(()=>events.filter(e=>e[0]==='change').length),0);
  await wheel.evaluate(e=>e.setAttribute('disabled',''));assert.equal(await control.getAttribute('aria-disabled'),'true');
  assert.equal(await desk.locator('#observation').evaluate(e=>new FormData(e).get('minute')),null);
  await wheel.evaluate(e=>e.removeAttribute('disabled'));assert.equal(await desk.locator('#observation').evaluate(e=>new FormData(e).get('minute')),String(drag));
  await desk.locator('#observation').evaluate(x=>x.reset());
  if(screenshot)await desk.screenshot({path:screenshot+'/desktop.png',fullPage:true});
  await desk.locator('[aria-labelledby=wheel-title]').getByRole('link',{name:'Open full preview'}).click();
  assert.ok(new URL(desk.url()).pathname.endsWith('/tide-wheel/'));assert.equal(await desk.locator('tide-wheel').evaluate(e=>e.value),720);
  assert.deepEqual(errors,[]);await desk.close();
  for(const width of [390,320]){
    const phone=await browser.newPage({viewport:{width,height:800},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    await phone.goto(base);
    const dial=phone.getByRole('slider',{name:'Tide observation time',exact:true});
    const q=await dial.boundingBox();assert.ok(q.width>=110);
    const tx=q.x+q.width*.78,ty=q.y+q.height*.5;
    await phone.touchscreen.tap(tx,ty);
    assert.ok(await phone.locator('tide-wheel').evaluate(e=>e.value>=1155&&e.value<=1170));
    assert.equal(await dial.evaluate(e=>getComputedStyle(e.querySelector('#needle')).transitionDuration),'0s');
    assert.ok(await phone.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await phone.locator('#observation').evaluate(x=>x.reset());if(screenshot)await phone.screenshot({path:screenshot+'/phone-'+width+'.png',fullPage:true});await phone.close();
  }
  console.log('Tide wheel: desktop drag, cancel, keyboard, reset, form and full preview; real touch at 390/320 px, reduced motion, and width passed.');
}finally{await browser?.close();server.kill();}
