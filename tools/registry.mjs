import fs from 'node:fs';
const ids=['tide-wheel','sounding-rule','beacon-shutter','sample-carousel','wind-vane','chart-fold','observation-stamp'];
const labels=['Tide Wheel','Sounding Rule','Beacon Shutter','Sample Carousel','Wind Vane','Chart Fold','Observation Stamp'];
const desc=['An observation time dial with matching waterline and trace.','Set a range on two physical gauge tracks.','An optical bench with three physical shutter positions.','Choose a specimen jar under an inspection light.','Set a compass bearing on a physical weather vane.','Unfold a fictional survey on its paper hinges.','Hold the plunger to mark a field record.'];
const home='https://brajesh31-dev.github.io/tideglass-observatory-ui/';
const schema='https://ui.shadcn.com/schema/registry-item.json';
const check=process.argv.includes('--check');
function out(path,value){
 const result=JSON.stringify(value,null,2)+'\n';
 if(check){if(!fs.existsSync(path)||fs.readFileSync(path,'utf8')!==result)throw Error('Stale registry: '+path);}else fs.writeFileSync(path,result);
}
const items=ids.map((name,i)=>{
 const path=name+'/'+name+'.js';
 const item={name,type:'registry:file',title:labels[i],description:desc[i],author:'Brajesh Kumar',files:[{path,type:'registry:file',target:'~/public/tideglass/'+name+'.js'}]};
 out('r/'+name+'.json',{$schema:schema,...item,files:[{...item.files[0],content:fs.readFileSync(path,'utf8')}]});
 return item;
});
out('registry.json',{$schema:'https://ui.shadcn.com/schema/registry.json',name:'tideglass-observatory-ui',homepage:home,items});
