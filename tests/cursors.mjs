import { chromium } from 'playwright';
const BASE=process.env.BASE||'http://127.0.0.2:8777';
const SCRIPTS=['JavaScript/data/pictograms.js','JavaScript/data/graphics.js','JavaScript/data/default-sounds.js','JavaScript/config/defaults.js','JavaScript/widget/timing.js'];
const TIPS={windows11:[4.8,3.2],macos:[4.8,3.2],hand:[22,4],pumpkin:[24,24],santa:[24,24],easter:[24,24]};
// image perso : réticule 64x64 (centre = point visé)
const png=(()=>{return 'data:image/svg+xml;base64,'+Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><circle cx="32" cy="32" r="14" fill="none" stroke="red" stroke-width="3"/><path d="M32 4v56M4 32h56" stroke="red" stroke-width="2"/></svg>').toString('base64')})();
async function run(label,cursorCfg,size){
  const cfg={cursor:{...cursorCfg,size},networks:[{id:'tiktok'},{id:'youtube'}],playback:{loopEnabled:false}};
  const html=`<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${BASE}/CSS/widget.css"></head><body><main id="stage"></main>${SCRIPTS.map(s=>`<script src="${BASE}/${s}"></script>`).join('')}<script>window.LESAPAC_USER_CONFIG=${JSON.stringify(cfg)};</script><script src="${BASE}/JavaScript/widget/audio.js"></script><script src="${BASE}/JavaScript/widget/widget.js"></script></body></html>`;
  const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--autoplay-policy=no-user-gesture-required','--no-sandbox']});
  const p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.route('**/t.html',r=>r.fulfill({contentType:'text/html',body:html}));
  await p.addInitScript(({tips,preset,custom})=>{
    window.__PROBE__=[];window.__TRACE__=[];
    const hook=()=>{const E=window.__LESAPAC_DEBUG__?.events;if(!E||E.__hooked)return;E.__hooked=true;const orig=E.push.bind(E);
      E.push=function(e){
        if(/^(followClick|bellClick|creatorInputClick|creatorButtonClick)$/.test(e.type)){
          const cur=document.getElementById('cursor');const vis=cur.querySelector('svg,img');
          let tip;
          if(vis.tagName==='IMG'){const r=vis.getBoundingClientRect();tip={x:r.left+r.width/2,y:r.top+r.height/2}}
          else{const path=vis.querySelector('path,ellipse,circle');const [tx,ty]=tips[preset]||[24,24];const pt=vis.createSVGPoint();pt.x=tx;pt.y=ty;const s=pt.matrixTransform(path.getScreenCTM());tip={x:s.x,y:s.y}}
          const sel=e.type==='followClick'?'.scene[style*="visible"] .follow-btn, .network-scene[style*="visible"] .follow-btn':e.type==='bellClick'?'.bell-btn':e.type==='creatorInputClick'?'[data-creator-input]':'[data-btn="creator"]';
          let targets=[...document.querySelectorAll(sel)].filter(el=>el.getBoundingClientRect().width>0&&getComputedStyle(el.closest('.scene')).visibility==='visible');
          const t=targets.at(-1)||document.querySelector(sel);const r=t.getBoundingClientRect();
          window.__PROBE__.push({type:e.type,dx:+(tip.x-(r.left+r.width/2)).toFixed(2),dy:+(tip.y-(r.top+r.height/2)).toFixed(2),eventErr:e.errorPx});
        }
        return orig(e)};};
    const iv=setInterval(()=>{hook();if(window.__LESAPAC_DEBUG__?.events?.__hooked)clearInterval(iv)},1);
    // trace fluidité : position du curseur à chaque frame
    const tick=()=>{const c=document.getElementById('cursor');if(c&&c.style.visibility==='visible'){window.__TRACE__.push([performance.now(),parseFloat(c.style.left),parseFloat(c.style.top)])}requestAnimationFrame(tick)};requestAnimationFrame(tick);
  },{tips:TIPS,preset:cursorCfg.preset,custom:!!cursorCfg.customImage});
  await p.goto(BASE+'/t.html');await p.waitForTimeout(12500);
  const probe=await p.evaluate(()=>window.__PROBE__);
  const trace=await p.evaluate(()=>window.__TRACE__);
  await b.close();
  return {probe,trace};
}
const out={};
for(const [label,cfg] of [['windows11',{preset:'windows11'}],['macos',{preset:'macos'}],['hand',{preset:'hand'}],['pumpkin',{preset:'pumpkin'}],['santa',{preset:'santa'}],['easter',{preset:'easter'}],['image perso',{preset:'windows11',customImage:png}]]){
  for(const size of (process.env.SIZES||'36').split(',').map(Number)){
    const r=await run(label,cfg,size);
    out[label+'@'+size]=r;
    const worst=Math.max(...r.probe.map(x=>Math.hypot(x.dx,x.dy)),0);
    console.log(label.padEnd(12),'size',size,'clicks',r.probe.length,r.probe.map(x=>`${x.type.replace('Click','')}:(${x.dx},${x.dy})`).join(' '),'| pire écart',worst.toFixed(2),'px');
  }
}
import fs from 'fs';fs.writeFileSync('cursor-result.json',JSON.stringify(out));
