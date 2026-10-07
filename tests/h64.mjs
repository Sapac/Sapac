// Banc d'essai v6.4 : Dashboard servi en HTTP (hôte 127.0.0.2) + dossier de projet simulé dans OPFS.
import { chromium } from 'playwright';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
export const ROOT=process.env.PROJECT_ROOT||path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../LeSapac_Social_Rotator');
export const BASE=process.env.BASE||'http://127.0.0.2:8777';
export const MODERN=process.env.CHROME_MODERN||undefined;   // undefined = Chromium fourni par Playwright

export const OBS103=process.env.CHROME_OBS103;               // Chromium 103 (moteur d'OBS 29 à 30.2)
export function allFiles(){const out=[];(function walk(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);if(e.isDirectory())walk(p);else out.push(path.relative(ROOT,p).split(path.sep).join('/'))}})(ROOT);return out.filter(f=>!f.startsWith('dist/')&&f!=='index.html')}
export async function launch({exe=MODERN,pickerName='LeSapac Social Rotator',autoplay=true}={}){
  const args=['--no-sandbox',...(autoplay?['--autoplay-policy=no-user-gesture-required']:[])];
  const b=await chromium.launch({executablePath:exe||undefined,args});
  const ctx=await b.newContext({viewport:{width:1600,height:1000},acceptDownloads:true});
  const files=allFiles();
  await ctx.addInitScript(({base,files})=>{
    window.__PICKER_NAME__='LeSapac Social Rotator';
    window.__FILES__=files;
    window.showDirectoryPicker=async()=>{
      const root=await navigator.storage.getDirectory();
      const proj=await root.getDirectoryHandle(window.__PICKER_NAME__,{create:true});
      if(window.__PICKER_NAME__==='LeSapac Social Rotator'){
        for(const rel of files){
          const parts=rel.split('/');let d=proj;for(const p of parts.slice(0,-1))d=await d.getDirectoryHandle(p,{create:true});
          let exists=true;try{await d.getFileHandle(parts.at(-1))}catch{exists=false}
          if(!exists){const r=await fetch(base+'/'+encodeURI(rel));const fh=await d.getFileHandle(parts.at(-1),{create:true});const w=await fh.createWritable();await w.write(await r.arrayBuffer());await w.close()}
        }
      }
      return proj;
    };
  },{base:BASE,files});
  return {b,ctx};
}
export async function openDashboard(ctx,errs){
  const p=await ctx.newPage();
  p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
  // Les fichiers importés vivent dans le dossier virtuel (OPFS), pas sur le serveur HTTP de test : leurs 404 ne comptent pas.
  p.on('console',m=>{const u=m.location().url;if(m.type()==='error'&&!/favicon/.test(u+m.text())&&!/\/(Medias|Images\/Importees|Sons|Polices)\//.test(u))errs.push('console: '+m.text().slice(0,200)+' @'+u.slice(-40))});
  await p.goto(BASE+'/Dashboard.html');await p.waitForTimeout(1200);return p;
}
export const readProj=(p,rel)=>p.evaluate(async rel=>{const root=await navigator.storage.getDirectory();let d=await root.getDirectoryHandle('LeSapac Social Rotator');const parts=rel.split('/');for(const s of parts.slice(0,-1))d=await d.getDirectoryHandle(s);return await (await (await d.getFileHandle(parts.at(-1))).getFile()).text()},rel);
export const existsProj=(p,rel)=>p.evaluate(async rel=>{try{const root=await navigator.storage.getDirectory();let d=await root.getDirectoryHandle('LeSapac Social Rotator');const parts=rel.split('/');for(const s of parts.slice(0,-1))d=await d.getDirectoryHandle(s);await d.getFileHandle(parts.at(-1));return true}catch{return false}},rel);
let n=0,failed=0;
export const check=(cond,msg)=>{n++;if(!cond)failed++;console.log((cond?'PASS ':'FAIL ')+msg);return cond};
export const summary=()=>{console.log(failed?`\n${failed} ÉCHEC(S) sur ${n}`:`\nTOUT PASSE (${n} contrôles)`);return failed};
