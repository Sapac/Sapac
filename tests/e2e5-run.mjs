import { chromium } from 'playwright';
import fs from 'fs';
import {check,summary} from './h64.mjs';
const exe=process.env.CHROME;const label=process.env.LABEL||'moteur';
const b=await chromium.launch({executablePath:exe||undefined,args:['--autoplay-policy=no-user-gesture-required','--no-sandbox']});
const p=await b.newPage({viewport:{width:1920,height:1080}});
const errs=[],net=[];
p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
// simule OBS : objet window.obsstudio + aucune requête réseau autorisée
await p.addInitScript(()=>{window.obsstudio={pluginVersion:'2.23.0',getCurrentScene(){},};});
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('file:')||u.startsWith('data:')||u.startsWith('about:'))r.continue();else{net.push(u);r.abort()}});
await p.goto('file://'+process.cwd()+'/final-index.html');
await p.waitForTimeout(500);
const info=await p.evaluate(()=>({ua:navigator.userAgent.match(/Chrome\/[\d.]+/)[0],audio:window.__LESAPAC_AUDIO__.state()}));
console.log(`[${label}]`,info.ua,'AudioContext:',info.audio);
check(info.audio==='running','AudioContext démarre seul (comme dans OBS)');
await p.waitForTimeout(24000);
const ev=await p.evaluate(()=>window.__LESAPAC_DEBUG__.events);
const snd=await p.evaluate(()=>window.__LESAPAC_AUDIO__.events);
check(errs.length===0,'aucune erreur JavaScript '+(errs.length?JSON.stringify(errs):''));
check(net.length===0,'aucune requête réseau (autonome) '+(net.length?JSON.stringify(net):''));
const starts=ev.filter(e=>e.type==='playStart');check(starts.length>=2,'le cycle repart tout seul ('+starts.length+' départs)');
const by=c=>snd.filter(s=>s.channel===c);
check(by('follow').length>=3&&by('bell').length>=1,'clic + cloche joués ('+by('follow').length+' clics, '+by('bell').length+' cloche)');
check(snd.every(s=>s.via==='webaudio'),'tous les sons passent par Web Audio ('+[...new Set(snd.map(s=>s.via))].join(',')+')');
// frappe synchronisée sur le son : 1 seul déclenchement clavier par saisie, 5 caractères aux instants détectés
const kb=snd.filter(s=>s.channel==='keyboard');
const strokes=ev.filter(e=>e.type==='keyboardStroke');
check(kb.length>=1&&strokes.length>=5,`son de frappe complet: ${kb.length} lecture(s) pour ${strokes.length} caractères`);
const first=strokes.slice(0,5);const t0=kb[0].at;
const rel=first.map(s=>Math.round(s.at-t0));
console.log('   instants des 5 caractères (ms après le début du son):',rel.join(', '),'| attendus ≈ 50, 515, 1014, 1397, 1924');
const exp=[44,515,1014,1397,1924];
check(rel.every((v,i)=>Math.abs(v-exp[i])<90),'chaque caractère tombe sur une frappe du son (±90 ms)');
// durées réelles des scènes
const st={},rows=[];for(const e of ev){if(e.type==='sceneStart')st[e.id]=e.at;if(e.type==='sceneEnd')rows.push([e.id,e.at-st[e.id]]);if(e.type==='creatorStart')st.creator=e.at;if(e.type==='creatorEnd')rows.push(['creator',e.at-st.creator])}
console.log('   durées:',rows.slice(0,6).map(r=>r.join(':')+'ms').join('  '));
check(rows.filter(r=>r[0]!=='creator').slice(0,3).every(([id,d])=>d>=3480&&d<3650),'durées des réseaux ≈ 3,5 s configurés');
// OBS : source masquée puis affichée -> redémarrage
const before=ev.filter(e=>e.type==='playStart').length;
await p.evaluate(()=>window.dispatchEvent(new CustomEvent('obsSourceVisibleChanged',{detail:{visible:false}})));await p.waitForTimeout(300);
const hidden=await p.evaluate(()=>[...document.querySelectorAll('.scene')].filter(s=>getComputedStyle(s).visibility==='visible').length);
await p.evaluate(()=>window.dispatchEvent(new CustomEvent('obsSourceVisibleChanged',{detail:{visible:true}})));await p.waitForTimeout(1800);
const after=(await p.evaluate(()=>window.__LESAPAC_DEBUG__.events)).filter(e=>e.type==='playStart').length;
check(hidden===0&&after>before,'OBS: source masquée = rien à l\'écran, réaffichée = le cycle repart du début');
// rendu: placement bas-droite + échelle 90 %
const geo=await p.evaluate(()=>{const c=[...document.querySelectorAll('.network-card')].find(x=>getComputedStyle(x.closest('.scene')).visibility==='visible');if(!c)return null;const r=c.getBoundingClientRect();return {right:Math.round(1920-r.right),bottom:Math.round(1080-r.bottom),w:Math.round(r.width)}});
console.log('   carte visible:',JSON.stringify(geo));
check(geo&&geo.right<=70&&geo.bottom<=70,'carte placée en bas à droite (marges ≤ 70 px)');
await p.screenshot({path:`final-${label}.png`});
await b.close();process.exit(summary()?1:0);
