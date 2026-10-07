/* LeSapac Social Rotator · calcul des durées (partagé par le widget, l'aperçu et le Dashboard).

   Vocabulaire
   - Durée d'un élément  : temps TOTAL pendant lequel un réseau, le Code créateur ou la bannière reste
                           à l'écran (entrée + curseur + clic + sortie comprises). Plage : 3,50 à 30,00 s.
   - Cycle               : tous les éléments actifs joués les uns après les autres (somme des durées).
   - Relance du cycle    : délai entre le DÉBUT d'un cycle et le début du suivant (ex. 600 s = 10 min).
                           Entre la fin du cycle et la relance, le widget est invisible (« pause »).
                           Si ce délai est plus court que le cycle, la pause minimale est de 0,50 s.

   Une durée configurée peut être rallongée automatiquement quand l'animation a besoin de plus de temps
   (code créateur très long, curseur très lent) : durée effective = max(durée configurée, minimum requis). */
(() => {
  'use strict';
  const MIN_ITEM_SECONDS = 3.5;
  const MAX_ITEM_SECONDS = 30;
  const DEFAULT_TRAVEL_SECONDS = 0.46;  // vitesse de déplacement d'origine du curseur
  const MIN_RESTART_GAP_MS = 500;       // pause minimale entre deux cycles
  const SHOW_CURSOR_MS = 120, HIDE_CURSOR_MS = 120, CLICK_MS = 125, FRAME_MS = 17;
  const MIN_HOLD_NETWORK_MS = 150, MIN_HOLD_CREATOR_MS = 450;

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const itemSeconds = value => clamp(Number(value) || MIN_ITEM_SECONDS, MIN_ITEM_SECONDS, MAX_ITEM_SECONDS);
  const travelFactor = cursor => clamp((Number(cursor?.travelSeconds) || DEFAULT_TRAVEL_SECONDS) / DEFAULT_TRAVEL_SECONDS, 0.2, 4.4);

  const FOLLOW_EFFECT_MS = { bounce: 360, pulse: 300, none: 55 };
  const BELL_EFFECT_MS = { ring: 420, bounce: 330, pulse: 290, none: 50 };

  /* ---- Réseaux ---- */
  function networkSteps(net, totalMs, travel) {
    const hasBell = Boolean(net.bell?.enabled);
    const follow = FOLLOW_EFFECT_MS[net.animation?.follow] ?? FOLLOW_EFFECT_MS.pulse;
    const entryMs = clamp(totalMs * .15, 120, 330);
    const move1Ms = clamp(totalMs * (hasBell ? .19 : .24), 120, 420) * travel;
    const exitMs = clamp(totalMs * .14, 130, 300);
    const followWaitMs = Math.min(follow, Math.max(60, totalMs * .12));
    const bellBase = hasBell ? clamp(totalMs * .26, 220, 620) : 0;
    const bellMoveBase = hasBell ? clamp(bellBase * .35, 90, 240) : 0;
    const bellMoveMs = bellMoveBase * travel;
    const bellBudget = bellBase + (bellMoveMs - bellMoveBase);
    const bellAppearMs = hasBell ? clamp(bellBudget * .22, 70, 150) : 0;
    const bellEffectMs = hasBell ? Math.min(BELL_EFFECT_MS[net.bell?.animation] ?? BELL_EFFECT_MS.ring, clamp(bellBudget * .35, 100, 280)) : 0;
    const beforeHoldMs = entryMs + SHOW_CURSOR_MS + move1Ms + FRAME_MS + CLICK_MS + followWaitMs
      + (hasBell ? bellAppearMs + bellMoveMs + FRAME_MS + CLICK_MS + bellEffectMs : 0);
    const afterHoldMs = HIDE_CURSOR_MS + exitMs;
    return { hasBell, entryMs, move1Ms, exitMs, bellMoveMs, bellBudget, beforeHoldMs, afterHoldMs };
  }
  function networkPlan(net, configuredMs, travel = 1) {
    let totalMs = configuredMs;
    for (let i = 0; i < 3; i++) {
      const s = networkSteps(net, totalMs, travel);
      totalMs = Math.max(configuredMs, Math.ceil(s.beforeHoldMs + s.afterHoldMs + MIN_HOLD_NETWORK_MS));
    }
    return { ...networkSteps(net, totalMs, travel), totalMs };
  }

  /* ---- Frappe synchronisée sur un son de clavier complet ----
     Quand le MP3 clavier importé est un enregistrement de frappe (plusieurs touches), le Dashboard détecte
     les frappes à l'import (audio.keyboardTyping = { mode:'sequence', duration, onsets:[secondes] }).
     Le son est alors lu UNE fois et chaque caractère apparaît sur une frappe : la vitesse de saisie suit le son. */
  function keyboardTypingPlan(audio, code) {
    const info = audio?.keyboardTyping;
    if (!audio || audio.muted || !(Number(audio.volume) > 0) || audio.keyboardSound !== 'custom' || info?.mode !== 'sequence') return null;
    const count = Math.max(1, Array.from(String(code || 'SAPAC')).length);
    const onsets = (info.onsets || []).map(Number).filter(Number.isFinite).sort((a, b) => a - b);
    const durationMs = Math.max(0, Number(info.duration) || 0) * 1000;
    if (onsets.length < 2 || !durationMs) return null;
    let times;
    if (onsets.length >= count) {
      times = Array.from({ length: count }, (_, i) => onsets[count === 1 ? 0 : Math.round(i * (onsets.length - 1) / (count - 1))] * 1000);
    } else { // moins de frappes que de caractères : répartition régulière sur la durée du son
      const first = onsets[0] * 1000, span = Math.max(durationMs - first, count * 60);
      times = Array.from({ length: count }, (_, i) => first + i * span / count);
    }
    return { times, totalMs: Math.ceil(times[times.length - 1] + 160), soundMs: durationMs };
  }

  /* ---- Code créateur ---- */
  function creatorSteps(creator, totalMs, travel, typing) {
    const length = Math.max(1, Array.from(String(creator.code || 'SAPAC')).length);
    const effect = FOLLOW_EFFECT_MS[creator.animation?.success] ?? FOLLOW_EFFECT_MS.pulse;
    const entryMs = clamp(totalMs * .10, 260, 430);
    const moveInputMs = clamp(totalMs * .08, 240, 420) * travel;
    const moveButtonMs = clamp(totalMs * .07, 220, 360) * travel;
    const typeBudget = clamp(totalMs * .20, 420, 1100);
    const perChar = Math.max(65, typeBudget / length);
    const typingMs = typing ? typing.totalMs : perChar * length;
    const beforeHoldMs = entryMs + SHOW_CURSOR_MS + moveInputMs + FRAME_MS + CLICK_MS + typingMs
      + moveButtonMs + FRAME_MS + CLICK_MS + Math.max(260, effect);
    const afterHoldMs = HIDE_CURSOR_MS + 300;
    return { entryMs, moveInputMs, moveButtonMs, perChar, typing: typing || null, beforeHoldMs, afterHoldMs };
  }
  function creatorPlan(creator, configuredMs, travel = 1, typing = null) {
    let totalMs = configuredMs;
    for (let i = 0; i < 3; i++) {
      const s = creatorSteps(creator, totalMs, travel, typing);
      totalMs = Math.max(configuredMs, Math.ceil(s.beforeHoldMs + s.afterHoldMs + MIN_HOLD_CREATOR_MS));
    }
    return { ...creatorSteps(creator, totalMs, travel, typing), totalMs };
  }

  /* ---- Cycle complet ---- */
  /** Éléments actifs dans l'ordre de lecture, avec durée configurée et durée effective (en secondes). */
  function cycleItems(config) {
    const travel = travelFactor(config.cursor);
    const items = [];
    (config.networks || []).filter(n => n.enabled !== false).forEach(net => {
      const configured = itemSeconds(net.duration);
      items.push({ id: net.id, kind: 'network', name: net.name, color: net.colors?.accent, configured, effective: networkPlan(net, configured * 1000, travel).totalMs / 1000 });
    });
    if (config.creator?.enabled !== false) {
      const configured = itemSeconds(config.creator?.duration);
      items.push({ id: 'creator', kind: 'creator', name: 'creator', color: config.creator?.colors?.accent, configured, effective: creatorPlan(config.creator || {}, configured * 1000, travel, keyboardTypingPlan(config.audio, config.creator?.code)).totalMs / 1000 });
    }
    if (config.media?.enabled && config.media?.source) {
      const configured = itemSeconds(config.media.duration);
      items.push({ id: 'media', kind: 'media', name: 'media', color: '#00AEEF', configured, effective: configured });
    }
    return items;
  }
  /** Résumé : durée du cycle, pause avant relance, période réelle (secondes). */
  function cycleSummary(config) {
    const items = cycleItems(config);
    const shown = items.reduce((sum, item) => sum + item.effective, 0);
    const requested = Math.max(1, Number(config.playback?.loopRestartSeconds) || 1);
    const period = Math.max(requested, shown + MIN_RESTART_GAP_MS / 1000);
    return { items, shown, requested, period, pause: Math.max(0, period - shown), loop: config.playback?.loopEnabled !== false };
  }

  window.LESAPAC_TIMING = {
    MIN_ITEM_SECONDS, MAX_ITEM_SECONDS, MIN_RESTART_GAP_MS, HIDE_CURSOR_MS,
    clamp, itemSeconds, travelFactor, keyboardTypingPlan, networkPlan, creatorPlan, cycleItems, cycleSummary
  };
})();
