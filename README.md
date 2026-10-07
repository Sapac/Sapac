# LeSapac Social Rotator — édition Google Chrome v6.4

Widget OBS animé (cartes de réseaux sociaux, faux curseur qui clique sur « Suivre » et la cloche, Code créateur,
bannière, sons) configuré depuis un tableau de bord qui s'ouvre dans Chrome et génère **un seul fichier `index.html`**
autonome, à ajouter dans OBS comme **Source Navigateur locale**.

## Pour les utilisateurs
Télécharge `releases/LeSapac_Social_Rotator_Chrome_v6.4.zip`, décompresse-le (le dossier doit s'appeler exactement
**« LeSapac Social Rotator »**), puis clic droit sur `Dashboard.html` → *Ouvrir avec* → *Google Chrome*.
Le guide complet est dans `LeSapac_Social_Rotator/LIRE_MOI.txt` (et `Documentation/README_EN.txt`, `README_DE.txt`).

## Contenu du dépôt
| Dossier | Rôle |
|---|---|
| `LeSapac_Social_Rotator/` | Le projet distribué (Dashboard, widget, CSS, scripts, dossiers d'assets, documentation). |
| `releases/` | ZIP prêt à distribuer. |
| `tools/` | `build-zip.py` (packaging) et `synth-sounds.py` (synthèse des sons par défaut). |
| `tests/` | Tests de bout en bout (Playwright) : Dashboard, `index.html`, OBS (Chromium 103), précision du curseur, timers. |
| `archive/v7.1/` | Ancienne version expérimentale (v7.1), conservée pour mémoire. |

## Construire le ZIP
```bash
python3 tools/build-zip.py releases      # écrit releases/LeSapac_Social_Rotator_Chrome_v6.4.zip
```

## Lancer les tests
Voir `tests/README.md`.
