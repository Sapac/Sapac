import {launch,openDashboard,readProj,existsProj,check,summary,BASE} from './h64.mjs';
import fs from 'fs';
const errs=[];
const {b,ctx}=await launch();
const p=await openDashboard(ctx,errs);
// ---- 1. premier lancement
check(await p.isVisible('#folderConnectModal'),'fenêtre de connexion visible au premier lancement');
check((await p.textContent('#folderConnectTitle')).includes('Connexion'),'titre mode "premier"');
check((await p.textContent('#folderConnectLead')).includes('LeSapac Social Rotator'),'le nom de dossier imposé est affiché');
check((await p.$$('#folderConnectSteps li')).length===3,'3 étapes affichées');
check(await p.isHidden('#resetConnectionBtn'),'bouton Réinitialiser masqué tant que non connecté');
check((await p.textContent('#projectStatus')).includes('non connecté'),'pastille: dossier non connecté');
await p.screenshot({path:'e2e-modal-first.png'});
// plus tard
await p.click('#connectLaterBtn');check(await p.isHidden('#folderConnectModal'),'« Plus tard » ferme la fenêtre');
check(!await existsProj(p,'index.html').catch(()=>false),'index.html absent avant Appliquer');
// ---- 2. mauvais nom de dossier
await p.evaluate(()=>{window.__PICKER_NAME__='Mon Dossier'});
await p.click('#connectFolderBtn');await p.click('#connectNowBtn');await p.waitForTimeout(700);
check(await p.isVisible('#folderConnectError'),'erreur affichée pour un mauvais nom');
check((await p.textContent('#folderConnectError')).includes('Mon Dossier')&&(await p.textContent('#folderConnectError')).includes('LeSapac Social Rotator'),'message: nom reçu + nom attendu');
await p.screenshot({path:'e2e-modal-error.png'});
// ---- 3. bon dossier
await p.evaluate(()=>{window.__PICKER_NAME__='LeSapac Social Rotator'});
await p.click('#connectNowBtn');await p.waitForTimeout(1500);
check(await p.isHidden('#folderConnectModal'),'fenêtre fermée après connexion');
check((await p.textContent('#projectStatus')).includes('connecté ✓'),'pastille: dossier connecté ✓');
check(await p.isVisible('#resetConnectionBtn')&&await p.isHidden('#connectFolderBtn'),'bouton Réinitialiser visible, Connecter masqué');
const conn=await readProj(p,'Config/connexion.js');check(conn.includes('"folder":"LeSapac Social Rotator"'),'Config/connexion.js écrit');
for(const d of ['Backup/LISEZ-MOI.txt','Medias/LISEZ-MOI.txt','Sons/LISEZ-MOI.txt','Polices/LISEZ-MOI.txt','Images/Importees/LISEZ-MOI.txt']) check(await existsProj(p,d),'dossier présent: '+d);
check(!await existsProj(p,'index.html'),'index.html toujours absent (connexion ≠ publication)');
// ---- 4. brouillon sur disque
await p.fill('#fixedScale','80');await p.waitForTimeout(1500);
const draft=await readProj(p,'Config/user-config.js');check(draft.includes('"sceneScale":0.8'),'brouillon écrit dans Config/user-config.js (échelle 80 %)');
check(await p.inputValue('#fixedScaleRange')==='80','curseur d\'échelle synchronisé avec le champ');
// ---- 5. Appliquer
await p.click('#saveAllBtn');await p.waitForTimeout(6000);
check(await existsProj(p,'index.html'),'index.html créé par Appliquer');
let idx=await readProj(p,'index.html');fs.writeFileSync('built-index.html',idx);
console.log('   taille index.html:',Math.round(idx.length/1024),'Ko');
check(idx.includes('window.LESAPAC_USER_CONFIG')&&idx.includes('LesapacAudio')&&idx.includes('LESAPAC_TIMING')&&idx.includes('LESAPAC_DEFAULT_SOUNDS'),'index.html contient config, audio, timing, sons');
check(!/src="(CSS|JavaScript)\//.test(idx)&&!/href="(CSS)\//.test(idx),'index.html sans référence externe');
check(idx.includes('"sceneScale":0.8'),'index.html: échelle 80 % appliquée');
console.log('   police intégrée:',idx.includes('id="embeddedFont"'));
check((await p.textContent('#saveStatus')).length>0,'statut après application: '+await p.textContent('#saveStatus'));
// ---- 6. mise à jour
await p.fill('#fixedScale','120');await p.waitForTimeout(600);
check((await readProj(p,'index.html')).includes('"sceneScale":0.8'),'index.html NON modifié sans Appliquer');
await p.click('#saveAllBtn');await p.waitForTimeout(6000);
idx=await readProj(p,'index.html');check(idx.includes('"sceneScale":1.2'),'index.html mis à jour au 2e Appliquer');
// ---- 7. rechargement : reconnexion automatique
await p.reload();await p.waitForTimeout(2500);
check(await p.isHidden('#folderConnectModal'),'après rechargement : aucune fenêtre (reconnexion automatique)');
check((await p.textContent('#projectStatus')).includes('connecté ✓'),'après rechargement : dossier reconnecté tout seul');
check(await p.inputValue('#fixedScale')==='120','réglages restaurés après rechargement (échelle 120)');
// ---- 8. réinitialiser la connexion
await p.click('#resetConnectionBtn');check(await p.isVisible('#resetConnectionModal'),'fenêtre d\'avertissement affichée');
const txt=await p.textContent('#resetConnectionModal');check(txt.includes('reconnecter le dossier')&&txt.includes('prochain lancement')&&txt.includes('ne sont pas supprimés'),'texte: reconnecter au prochain lancement + rassurant');
await p.screenshot({path:'e2e-modal-reset.png'});
await p.click('#cancelResetConnectionBtn');check(await p.isHidden('#resetConnectionModal'),'Annuler ferme sans rien changer');
check((await p.textContent('#projectStatus')).includes('connecté ✓'),'toujours connecté après Annuler');
await p.click('#resetConnectionBtn');await p.click('#confirmResetConnectionBtn');await p.waitForTimeout(800);
check((await p.textContent('#projectStatus')).includes('non connecté'),'connexion réinitialisée');
check((await readProj(p,'Config/connexion.js')).includes('LESAPAC_CONNECTION = null'),'Config/connexion.js remis à zéro');
check(await existsProj(p,'index.html'),'index.html conservé');
await p.reload();await p.waitForTimeout(1800);
check(await p.isVisible('#folderConnectModal'),'au lancement suivant : la fenêtre de connexion revient');
console.log('Erreurs JS:',errs.length?errs:'aucune');
check(errs.length===0,'aucune erreur JavaScript');
await b.close();process.exit(summary()?1:0);
