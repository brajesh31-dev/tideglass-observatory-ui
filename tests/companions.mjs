import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const c=(await import(pathToFileURL(process.env.CHROMIUM_RUNTIME).href)).default;
const base='http://127.0.0.1:8624';
const s=spawn('python3',['-m','http.server','8624','--bind','127.0.0.1','--directory',fileURLToPath(new URL('../',import.meta.url))],{stdio:'ignore'});
let b;
try{
  for(let i=0;i<40;i++){try{if((await fetch(base)).ok)break}catch{}await new Promise(r=>setTimeout(r,80));}
  b=await chromium.launch({executablePath:await c.executablePath(),args:c.args});
  for(const mobile of [false,true]){
    const p=await b.newPage({viewport:mobile?{width:390,height:840}:{width:1150,height:850},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});const errors=[];
    p.on('pageerror',e=>errors.push(e.message));await p.goto(base);
    assert.equal(await p.locator('.card').count(),3);
    const shallow=p.getByRole('slider',{name:'Shallow reading in meters',exact:true});
    const deep=p.getByRole('slider',{name:'Deep reading in meters',exact:true});
    const rule=p.locator('sounding-rule');
    await shallow.scrollIntoViewIfNeeded();
    if(mobile){const q=await shallow.boundingBox();await p.touchscreen.tap(q.x+q.width*.44,q.y+q.height*.5);assert.ok((await rule.evaluate(e=>e.value[0]))>3);}
    else{await shallow.press('ArrowRight');assert.deepEqual(await rule.evaluate(e=>e.value),[2.5,6.8]);}
    await shallow.press('End');assert.deepEqual(await rule.evaluate(e=>e.value),[6.8,6.8]);
    await deep.press('Home');assert.equal(await p.locator('#sounding').evaluate(f=>new FormData(f).get('depth')),'6.8,6.8');
    await p.locator('#sounding').evaluate(f=>f.reset());assert.deepEqual(await rule.evaluate(e=>e.value),[2.4,6.8]);
    const beacon=p.locator('beacon-shutter');
    if(mobile){const display=beacon.getByText('Open',{exact:true});await display.scrollIntoViewIfNeeded();const q=await display.boundingBox();await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2);}
    else{await beacon.getByRole('radio',{name:'Closed'}).press('ArrowRight');assert.equal(await beacon.evaluate(e=>e.value),'slit');await beacon.getByRole('radio',{name:'Slit'}).press('ArrowRight');}
    assert.equal(await beacon.evaluate(e=>e.value),'open');
    assert.equal(await beacon.evaluate(e=>e.shadowRoot.querySelector('.port').dataset.mode),'open');
    assert.equal(await p.locator('#beacon').evaluate(f=>new FormData(f).get('aperture')),'open');
    await p.locator('#beacon').evaluate(f=>f.reset());assert.equal(await beacon.evaluate(e=>e.value),'closed');
    if(mobile)assert.equal(await beacon.evaluate(e=>getComputedStyle(e.shadowRoot.querySelector('.left')).transitionDuration),'0s');
    await p.locator('[aria-labelledby=shutter-title]').getByRole('link',{name:'Open full preview'}).click();
    assert.ok(p.url().endsWith('/beacon-shutter/'));assert.equal(await p.locator('beacon-shutter').evaluate(e=>e.value),'closed');
    await p.goto(base+'/sounding-rule/');assert.deepEqual(await p.locator('sounding-rule').evaluate(e=>e.value),[2.4,6.8]);
    assert.deepEqual(errors,[]);assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await p.close();
  }
  console.log('Sounding Rule and Beacon Shutter: actual desktop/phone input, constraints, keyboard, form/reset, standalones, and reduced motion verified.');
}finally{await b?.close();s.kill();}
