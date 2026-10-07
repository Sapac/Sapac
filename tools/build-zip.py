#!/usr/bin/env python3
"""Construit le ZIP distribuable de LeSapac Social Rotator.

Le dossier racine du ZIP s'appelle EXACTEMENT « LeSapac Social Rotator » : c'est le nom que le Dashboard impose
lors de la connexion au dossier. index.html n'est jamais inclus (il est généré par le bouton « Appliquer »).
Usage : python3 tools/build-zip.py [dossier_de_sortie]
"""
import os, sys, zipfile, hashlib, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent / 'LeSapac_Social_Rotator'
ZIP_ROOT = 'LeSapac Social Rotator'
VERSION = (ROOT / 'VERSION.txt').read_text(encoding='utf8').split('Version :')[1].split()[0]
OUT_DIR = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'dist'
EXCLUDE_DIRS = {'dist', '__pycache__', 'node_modules', '.git'}
EXCLUDE_FILES = {'index.html', '.DS_Store', 'Thumbs.db'}

OUT_DIR.mkdir(parents=True, exist_ok=True)
target = OUT_DIR / f'LeSapac_Social_Rotator_Chrome_v{VERSION}.zip'
files = []
for path in sorted(ROOT.rglob('*')):
    rel = path.relative_to(ROOT)
    if path.is_dir() or set(rel.parts[:-1]) & EXCLUDE_DIRS or rel.name in EXCLUDE_FILES:
        continue
    files.append(rel)

with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for rel in files:
        info = zipfile.ZipInfo(f'{ZIP_ROOT}/{rel.as_posix()}', date_time=(2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        info.external_attr = 0o644 << 16
        data = (ROOT / rel).read_bytes()
        if rel.suffix == '.txt':  # fins de ligne Windows : lisible dans tous les Bloc-notes
            data = data.replace(b'\r\n', b'\n').replace(b'\n', b'\r\n')
        z.writestr(info, data)

digest = hashlib.sha256(target.read_bytes()).hexdigest()
print(f'{target}  ({target.stat().st_size / 1024:.0f} Ko, {len(files)} fichiers)\nSHA-256 {digest}')
