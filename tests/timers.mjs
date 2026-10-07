import { chromium } from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.2:8777';
const html=`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${BASE}/CSS/widget.css"></head><body><main id="stage"></main>
${['JavaScript/data/pictograms.js','JavaScript/data/graphics.js','JavaScript/data/default-sounds.js','JavaScript/config/defaults.js','JavaScript/widget/timing.js'].map(s=>`<script src="${BASE}/${s}"></script>`).join('')}
<script>window.LESAPAC_USER_CONFIG=${process.env.CFG||'null'};</script>
<script src="${BASE}/JavaScript/widget/audio.js"></script><script src="${BASE}/JavaScript/widget/widget.js"></script></body></html>`;
const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--autoplay-policy=no-user-gesture-required','--no-sandbox']});
const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.route('**/t.html',r=>r.fulfill({contentType:'text/html',body:html}));
await p.goto(BASE+'/t.html');
const dur=Number(process.env.WAIT||50)*1000;
await p.waitForTimeout(dur);
const ev=await p.evaluate(()=>window.__LESAPAC_DEBUG__.events);
const starts={},rows=[];
let cycleStart=null,cycleEnd=null;
for(const e of ev){
  if(e.type==='playStart'){cycleStart=e.at;console.log('playStart',e.at)}
  if(e.type==='sceneStart')starts[e.id]=e.at;
  if(e.type==='sceneEnd')rows.push([e.id,e.at-starts[e.id]]);
  if(e.type==='creatorStart')starts.creator=e.at;
  if(e.type==='creatorEnd')rows.push(['creator',e.at-starts.creator]);
  if(e.type==='mediaEnd')rows.push(['media','?']);
  if(e.type==='playEnd'){cycleEnd=e.at;console.log('playEnd',e.at,'cycle took',e.at-cycleStart)}
}
console.log(rows.map(r=>r[0]+':'+(typeof r[1]==='number'?r[1]+'ms':r[1])).join('  '));
const snd=await p.evaluate(()=>window.__LESAPAC_AUDIO__.events.map(x=>x.channel+':'+x.via).join(' '));
console.log('sounds:',snd);
console.log('errors',errs);
await b.close();
