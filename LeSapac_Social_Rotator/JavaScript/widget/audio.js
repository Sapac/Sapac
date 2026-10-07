/* LeSapac Social Rotator · moteur audio (partagé par le widget OBS, l'aperçu et les boutons « Tester »).

   Principe
   - Web Audio API : les sons (Data URL) sont décodés une fois, puis lancés à volonté sans latence ni
     coupure, même à la cadence de la frappe clavier. Chaque lecture est indépendante.
   - Repli automatique sur des éléments <audio> si Web Audio est indisponible, si le contexte reste
     suspendu ou si la source est un chemin de fichier (MP3 personnalisé non encore intégré).
   - Aucune lecture ne bloque l'animation : play() rend la main immédiatement.
   - Dans OBS (Source Navigateur), l'audio est capturé par OBS, y compris avec « Contrôler l'audio via OBS ». */
(() => {
  'use strict';
  const CHANNELS = ['follow', 'bell', 'keyboard'];
  const AudioCtor = window.AudioContext || window.webkitAudioContext;

  function dataUrlToBuffer(url) {
    const i = url.indexOf(',');
    if (i < 0 || url.slice(0, 5) !== 'data:') return null;
    const bin = atob(url.slice(i + 1));
    const bytes = new Uint8Array(bin.length);
    for (let k = 0; k < bin.length; k++) bytes[k] = bin.charCodeAt(k);
    return bytes.buffer;
  }

  function createEngine({ eager = false, onState = null } = {}) {
    let ctx = null;
    const sources = {};      // canal -> URL (data: ou chemin)
    const buffers = {};      // canal -> AudioBuffer décodé
    const decodedFor = {};   // canal -> URL pour laquelle le décodage a été lancé
    const pools = {};        // canal -> éléments <audio> de repli
    const cursor = {};
    const events = [];       // journal léger (diagnostic / tests)
    const active = new Set(); // lectures Web Audio en cours (pour stopAll)

    const log = (channel, via) => { events.push({ channel, via, at: Math.round(performance.now()) }); if (events.length > 200) events.shift(); };
    const notify = () => { if (onState) { try { onState(state()); } catch (_) {} } };
    const state = () => (ctx ? ctx.state : (AudioCtor ? 'idle' : 'unsupported'));

    function ensureContext() {
      if (ctx || !AudioCtor) return ctx;
      try {
        ctx = new AudioCtor();
        ctx.onstatechange = notify;
      } catch (_) { ctx = null; }
      return ctx;
    }

    function decode(channel) {
      const url = sources[channel];
      if (!ctx || !url || buffers[channel]) return;
      const bytes = (() => { try { return dataUrlToBuffer(url); } catch (_) { return null; } })();
      if (!bytes) return;               // chemin de fichier : lecture via <audio>
      decodedFor[channel] = url;
      const done = buffer => { if (sources[channel] === url) buffers[channel] = buffer; };
      try {
        const p = ctx.decodeAudioData(bytes, done, () => {});
        if (p && p.catch) p.catch(() => {});
      } catch (_) {}
    }

    function setSources(next) {
      CHANNELS.forEach(channel => {
        const url = String((next && next[channel]) || '');
        if (sources[channel] === url) return;
        sources[channel] = url;
        buffers[channel] = null;
        decodedFor[channel] = '';
        pools[channel] = null;
      });
      if (eager) ensureContext();
      if (ctx) CHANNELS.forEach(decode);
    }

    function unlock() {
      ensureContext();
      if (!ctx) return false;
      if (ctx.state !== 'running') {
        try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
      }
      CHANNELS.forEach(decode);
      notify();
      return true;
    }

    function pool(channel) {
      if (pools[channel]) return pools[channel];
      if (!sources[channel]) return null;
      pools[channel] = Array.from({ length: 4 }, () => {
        const a = new Audio(sources[channel]);
        a.preload = 'auto';
        a.setAttribute('playsinline', '');
        return a;
      });
      cursor[channel] = 0;
      return pools[channel];
    }

    function playViaElement(channel, volume, rate = 1) {
      const list = pool(channel);
      if (!list) return false;
      const a = list[cursor[channel]++ % list.length];
      try {
        a.pause();
        a.currentTime = 0;
        a.volume = volume;
        a.muted = false;
        if ('preservesPitch' in a) a.preservesPitch = false;
        a.playbackRate = rate;
        const p = a.play();
        if (p && p.catch) p.catch(() => {});
        log(channel, 'element');
        return true;
      } catch (_) { return false; }
    }

    /** Lance un son sans jamais attendre. volume : 0..1.
        options.jitter : variation aléatoire de hauteur (0.05 = ±5 %) pour un rendu naturel (frappe clavier). */
    function play(channel, volume, options = {}) {
      const v = Math.max(0, Math.min(1, Number(volume)));
      const rate = 1 + (Math.random() * 2 - 1) * Math.max(0, Math.min(0.2, Number(options.jitter) || 0));
      if (!(v > 0) || !sources[channel]) return false;
      const c = ensureContext();
      if (c && c.state !== 'running') unlock();
      if (c && c.state === 'running') {
        if (!buffers[channel]) decode(channel);
        const buffer = buffers[channel];
        if (buffer) {
          try {
            const node = c.createBufferSource();
            const gain = c.createGain();
            node.buffer = buffer;
            node.playbackRate.value = rate;
            gain.gain.value = v;
            node.connect(gain);
            gain.connect(c.destination);
            active.add(node);
            node.onended = () => active.delete(node);
            node.start(0);
            log(channel, 'webaudio');
            return true;
          } catch (_) { /* repli ci-dessous */ }
        }
      }
      return playViaElement(channel, v, rate);
    }

    function stopAll() {
      active.forEach(node => { try { node.stop(); } catch (_) {} });
      active.clear();
      CHANNELS.forEach(channel => (pools[channel] || []).forEach(a => { try { a.pause(); a.currentTime = 0; } catch (_) {} }));
    }

    return { setSources, play, unlock, stopAll, state, events };
  }

  window.LesapacAudio = { create: createEngine, CHANNELS };
})();
