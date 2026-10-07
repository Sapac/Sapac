# Tests de bout en bout

Batterie Playwright qui exerce le Dashboard et le `index.html` généré.

| Script | Ce qu'il vérifie |
|---|---|
| `e2e1.mjs` | Connexion au dossier « LeSapac Social Rotator » (nom imposé, erreurs claires), `Config/`, brouillon sur disque, **Appliquer** (création puis mise à jour d'`index.html`, jamais avant), reconnexion automatique, réinitialisation de la connexion. |
| `e2e2.mjs` | Apparence (échelle, police, couleurs, cadre, uniformisation, taille, placement) et curseurs (6 pointeurs + image perso, taille, vitesse, couleur du clic). |
| `e2e3.mjs` | Réseaux (champs, pictogramme et **couleurs dans tous les aperçus**, cloches, sous-catégories, ordre, verrouillage, réinitialisation, suppression), Code créateur, bannière image/vidéo. |
| `e2e4.mjs` | Audio (volume, muet, MP3 personnalisés, **frappe complète détectée**), timers, langues, sauvegarde/import JSON (dont import piégé), aide, formats, « Réinitialiser tout ». |
| `e2e5-build.mjs` + `e2e5-run.mjs` | Génère un `index.html` complet puis le joue **hors ligne** : sons Web Audio, frappe synchronisée sur le son, durées réelles, relance du cycle, événements OBS de visibilité, placement. |
| `filetest.mjs` | Ouverture du Dashboard en `file://` (comme « Ouvrir avec Chrome »). |
| `cursors.mjs` | Précision de la pointe de chaque pointeur sur Suivre, cloche, champ et bouton OK du Code créateur. |
| `timers.mjs` | Durée réelle de chaque scène et relance du cycle. |

## Lancer
```bash
cd tests
npm install && npx playwright install chromium
bash run-all.sh                               # Chromium récent
CHROME_OBS103=/chemin/chromium-103/chrome bash run-all.sh   # + Chromium 103 = moteur d'OBS 29 à 30.2
```
Un Chromium 103 s'obtient depuis les « chromium-browser-snapshots » (révision 1002910, Linux x64) ou un build équivalent.
Les scripts se lancent depuis le dossier `tests/` (ils lisent `assets/` et écrivent leurs captures et journaux ici).
