#!/bin/bash
# Rejoue toute la batterie sur Chromium récent, puis sur Chromium 103 (moteur d'OBS 29 à 30.2) si CHROME_OBS103 est défini.
#   cd tests && npm install && npx playwright install chromium && bash run-all.sh
#   CHROME_OBS103=/chemin/vers/chromium-103/chrome bash run-all.sh      # + moteur d'OBS
# Le Dashboard est servi en HTTP (hôte 127.0.0.2) ; le dossier de projet est simulé dans le stockage du navigateur.
cd "$(dirname "$0")"
PORT=${PORT:-8777}
python3 -m http.server "$PORT" --bind 0.0.0.0 --directory ../LeSapac_Social_Rotator >/dev/null 2>&1 &
SERVER=$!
trap 'kill $SERVER 2>/dev/null' EXIT
sleep 1
export BASE="http://127.0.0.2:$PORT"
fail=0
engines=("MODERN:${CHROME_MODERN:-}")
[ -n "$CHROME_OBS103" ] && engines+=("OBS103:$CHROME_OBS103")
for e in "${engines[@]}"; do
  L=${e%%:*}; X=${e#*:}; echo "################ $L ################"
  for t in e2e1 e2e2 e2e3 e2e4; do
    printf "%-9s" "$t"; CHROME=$X node $t.mjs > out-$L-$t.log 2>&1 && echo "OK  ($(grep -c '^PASS' out-$L-$t.log) contrôles)" || { echo "ÉCHEC"; grep -E "^FAIL|Error" out-$L-$t.log | head -5; fail=1; }
  done
  printf "%-9s" "build";  CHROME=$X node e2e5-build.mjs > out-build.log 2>&1 && echo OK || { echo ÉCHEC; fail=1; }
  printf "%-9s" "index";  CHROME=$X LABEL=$L node e2e5-run.mjs > out-$L-index.log 2>&1 && echo "OK  ($(grep -c '^PASS' out-$L-index.log) contrôles)" || { echo ÉCHEC; grep -E "^FAIL" out-$L-index.log; fail=1; }
  printf "%-9s" "file://"; CHROME=$X node filetest.mjs > out-$L-file.log 2>&1 && echo "OK  ($(grep -c '^PASS' out-$L-file.log) contrôles)" || { echo ÉCHEC; grep -E "^FAIL" out-$L-file.log; fail=1; }
  printf "%-9s" "curseurs"; CHROME=$X node cursors.mjs > out-$L-cursors.log 2>&1; echo "$(grep -c 'pire écart 0.00' out-$L-cursors.log)/7 pointeurs à 0,00 px"
  printf "%-9s" "timers";   CHROME=$X CFG='{"playback":{"loopRestartSeconds":5,"loopEnabled":true}}' WAIT=40 node timers.mjs > out-$L-timers.log 2>&1; grep -q "errors \[\]" out-$L-timers.log && echo "OK (aucune erreur)" || { echo ÉCHEC; fail=1; }
done
[ $fail -eq 0 ] && echo "TOUT PASSE" || echo "ÉCHECS (voir out-*.log)"
exit $fail
