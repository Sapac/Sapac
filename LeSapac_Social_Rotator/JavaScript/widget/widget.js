/* LeSapac Social Rotator · moteur du widget (animations, curseur, sons).
   Utilisé tel quel par l'aperçu du Dashboard et par le index.html autonome destiné à OBS. */
(() => {
  'use strict';

  const MIN_ITEM_DURATION_SECONDS = 3.50;
  const MAX_ITEM_DURATION_SECONDS = 30.00;
  const AUDIO_TAIL_GUARD_MS = 500;

  const FOLLOW_EFFECTS = new Set(['pulse', 'bounce', 'none']);
  const BELL_EFFECTS = new Set(['ring', 'bounce', 'pulse', 'none']);

  let CONFIG = null;
  let replayTimer = null;
  let runId = 0;
  let paused = false;
  let activeAnimations = new Set();
  let activeRafs = new Set();
  let buildVersion = 0;
  let mediaTimer = null;
  let mediaStandaloneToken = 0;
  let mediaStandaloneAnimations = new Set();

  window.__LESAPAC_DEBUG__ = { version: '6.4.0', events: [], lastError: null };
  const QUERY_PARAMS = new URLSearchParams(window.location.search);
  const PREVIEW_MODE = window.LESAPAC_PREVIEW_MODE === true || QUERY_PARAMS.get('preview') === '1';

  const clone = obj => (obj === undefined ? undefined : JSON.parse(JSON.stringify(obj)));
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const PROJECT_ASSET = /^(Images\/Importees|Medias|Sons|Polices|Logo|Sound|Font|Media)\//;
  const LEGACY_FOLDERS = { Logo: 'Images/Importees', Sound: 'Sons', Font: 'Polices', Media: 'Medias' };
  // Les fichiers du projet sont référencés depuis la racine (index.html et Dashboard.html y sont tous deux).
  const assetUrl = value => {
    const v = String(value || '');
    if (!PROJECT_ASSET.test(v)) return v;
    return v.replace(/^(Logo|Sound|Font|Media)\//, (_, folder) => LEGACY_FOLDERS[folder] + '/');
  };

  function debug(type, data = {}) {
    const log = window.__LESAPAC_DEBUG__;
    const event = { type, at: Math.round(performance.now()), ...data };
    log.events.push(event);
    if (log.events.length > 250) log.events.splice(0, log.events.length - 250);
  }

  function deepMerge(base, over) {
    if (Array.isArray(over)) return clone(over);
    const out = clone(base);
    if (!isObj(over)) return out;
    Object.keys(over).forEach(k => {
      if (isObj(over[k]) && isObj(out[k])) out[k] = deepMerge(out[k], over[k]);
      else out[k] = clone(over[k]);
    });
    return out;
  }

  function normalizeFollowEffect(value) {
    if (FOLLOW_EFFECTS.has(value)) return value;
    if (value === 'bounce') return 'bounce';
    if (value === 'none') return 'none';
    return 'pulse';
  }

  function normalizeBellEffect(value) {
    return BELL_EFFECTS.has(value) ? value : 'ring';
  }

  const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
  // Toute couleur provenant d'une configuration (brouillon, import JSON) est validée : elle est ensuite
  // insérée dans des attributs style, une valeur non conforme ne doit jamais pouvoir sortir de l'attribut.
  function safeColors(obj, fallback = '#FFFFFF') {
    if (!isObj(obj)) return obj;
    Object.keys(obj).forEach(k => { if (typeof obj[k] !== 'string' || !HEX_COLOR.test(obj[k])) obj[k] = fallback; });
    return obj;
  }
  const safeColor = (value, fallback) => (HEX_COLOR.test(String(value || '')) ? String(value) : fallback);
  const safeFontFamily = value => String(value || 'Arial').replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'Arial';

  function normalizeConfig(config) {
    const defaults = window.LESAPAC_DEFAULT_CONFIG || {};
    config.font = deepMerge(defaults.font || {}, config.font || {});
    config.cursor = deepMerge(defaults.cursor || {}, config.cursor || {});
    config.widget = deepMerge(defaults.widget || {}, config.widget || {});
    config.playback = deepMerge(defaults.playback || {}, config.playback || {});
    config.audio = deepMerge(defaults.audio || {muted:false,volume:.7,followSound:'click',bellSound:'ding',keyboardSound:'keyboard',followCustomFile:'',followCustomFileName:'',bellCustomFile:'',bellCustomFileName:'',keyboardCustomFile:'',keyboardCustomFileName:''}, config.audio || {});
    config.audio.volume = Math.max(0, Math.min(1, Number(config.audio.volume ?? .7)));
    config.audio.muted = config.audio.muted === true;
    if (!['none','click','custom'].includes(config.audio.followSound)) config.audio.followSound = 'click';
    if (!['none','ding','custom'].includes(config.audio.bellSound)) config.audio.bellSound = 'ding';
    if (!['none','keyboard','custom'].includes(config.audio.keyboardSound)) config.audio.keyboardSound = 'keyboard';
    config.audio.keyboardCustomFile = String(config.audio.keyboardCustomFile || '');
    const typing = config.audio.keyboardTyping;
    config.audio.keyboardTyping = (isObj(typing) && typing.mode === 'sequence' && Array.isArray(typing.onsets))
      ? { mode: 'sequence', duration: clamp(Number(typing.duration) || 0, 0, 60), onsets: typing.onsets.slice(0, 400).map(Number).filter(n => Number.isFinite(n) && n >= 0 && n <= 60) }
      : null;
    config.audio.followCustomFile = String(config.audio.followCustomFile || '');
    config.audio.bellCustomFile = String(config.audio.bellCustomFile || '');
    config.widget.uniformWidth = config.widget.uniformWidth === true;
    config.widget.uniformHeight = config.widget.uniformHeight === true;
    if (!['top-left','top-center','top-right','middle-left','center','middle-right','bottom-left','bottom-center','bottom-right'].includes(config.widget.placement)) config.widget.placement = 'center';
    config.creator = deepMerge(defaults.creator || {}, config.creator || {});
    config.creator.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(config.creator.duration)||4.7));
    config.media = deepMerge(defaults.media || {}, config.media || {});
    config.media.enabled = config.media.enabled === true;
    config.media.source = String(config.media.source || '');
    config.media.fileName = String(config.media.fileName || '');
    config.media.type = config.media.type === 'video' ? 'video' : 'image';
    if (!['rectangle','square'].includes(config.media.format)) config.media.format = 'rectangle';
    if (!['fade','zoom','slideUp','none'].includes(config.media.animation)) config.media.animation = 'zoom';
    config.media.zoom = clamp(Number(config.media.zoom)||1, 1, 3);
    config.media.cropX = clamp(Number(config.media.cropX ?? 50), 0, 100);
    config.media.cropY = clamp(Number(config.media.cropY ?? 50), 0, 100);
    config.media.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(config.media.duration)||5));
    config.media.integrateGlobalTimer = true; // compatibilité anciennes configurations
    config.media.videoLoop = config.media.videoLoop !== false;
    config.media.muted = true;
    config.media.volume = 0;
    config.creator.animation = deepMerge((defaults.creator || {}).animation || { enter: 'zoom', success: 'pulse' }, (config.creator || {}).animation || {});
    config.creator.animation.success = normalizeFollowEffect(config.creator.animation.success);
    config.networks = (config.networks || []).map(net => {
      const def = (defaults.networks || []).find(n => n.id === net.id) || {
        subcategories: { enabled: false, items: [], colors: { background: '#171C24', border: '#313946', text: '#FFFFFF' } },
        bell: { enabled: false, style: 'flat', animation: 'ring', color: '#FFFFFF', background: '#242A33', customImage: '' },
        layout: { buttonGap: 30 },
        animation: { enter: 'slideUp', follow: 'pulse' },
        colors: {}
      };
      const merged = deepMerge(def, net);
      merged.subcategories = deepMerge(def.subcategories || {}, net.subcategories || {});
      merged.subcategories.colors = deepMerge((def.subcategories || {}).colors || {}, (net.subcategories || {}).colors || {});
      merged.bell = deepMerge(def.bell || {}, net.bell || {});
      merged.animation = deepMerge(def.animation || {}, net.animation || {});
      merged.animation.follow = normalizeFollowEffect(merged.animation.follow);
      merged.bell.animation = normalizeBellEffect(merged.bell.animation);
      merged.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(merged.duration) || MIN_ITEM_DURATION_SECONDS));
      merged.pictogram = (window.LESAPAC_PICTOGRAMS||{})[merged.pictogram] ? merged.pictogram : ((window.LESAPAC_PICTOGRAMS||{})[merged.id] ? merged.id : 'generic');
      delete merged.logo; delete merged.logoFlat;
      merged.colors = deepMerge({logoColor:'#FFFFFF',logoBoxBorderWidth:2,cardBorderWidth:1}, merged.colors || {});
      merged.colors.logoBoxBorderWidth = Math.max(0, Math.min(16, Number(merged.colors.logoBoxBorderWidth ?? 2) || 0));
      merged.colors.cardBorderWidth = Math.max(0, Math.min(16, Number(merged.colors.cardBorderWidth ?? 1) || 0));
      // Migration 2.4.1: replace the old mostly-purple Instagram preset with the new Instagram palette.
      if (merged.id === 'instagram' && merged.colors) {
        const oldInstagram = merged.colors.buttonBackground === '#E1306C' && merged.colors.logoBoxBackground === '#6D2DA8';
        if (oldInstagram) {
          merged.colors.buttonBackground = '#0095F6';
          merged.colors.buttonText = '#FFFFFF';
          merged.colors.logoBoxBackground = '#E1306C';
          merged.colors.cardBorder = '#F56040';
          merged.colors.accent = '#E1306C';
        }
      }
      return merged;
    });
    config.font.family = safeFontFamily(config.font.family);
    config.font.color = safeColor(config.font.color, '#FFFFFF');
    config.font.weight = clamp(Number(config.font.weight) || 700, 100, 900);
    config.widget.backgroundColor = safeColor(config.widget.backgroundColor, '#000000');
    config.widget.frame = config.widget.frame || {};
    config.widget.frame.backgroundColor = safeColor(config.widget.frame.backgroundColor, '#000000');
    config.widget.frame.borderColor = safeColor(config.widget.frame.borderColor, '#FFFFFF');
    config.cursor.rippleColor = safeColor(config.cursor.rippleColor, '#FFFFFF');
    config.creator.colors = safeColors(config.creator.colors || {});
    config.networks.forEach(net => {
      net.colors = safeColors(net.colors || {});
      net.bell.color = safeColor(net.bell.color, '#FFFFFF');
      net.bell.background = safeColor(net.bell.background, '#242A33');
      net.subcategories.colors = safeColors(net.subcategories.colors || {});
    });
    return config;
  }

  function loadConfig() {
    const defaults = window.LESAPAC_DEFAULT_CONFIG || {};
    const user = window.LESAPAC_USER_CONFIG || null;
    CONFIG = normalizeConfig(user ? deepMerge(defaults, user) : clone(defaults));
  }

  function hexToRgba(hex, opacity) {
    const safe = String(hex || '#000000').replace('#', '').trim();
    const raw = safe.length === 3 ? safe.split('').map(c => c + c).join('') : safe.padEnd(6, '0').slice(0, 6);
    const n = parseInt(raw, 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r},${g},${b},${clamp(Number(opacity) || 0, 0, 1)})`;
  }

  function effectiveWidgetDimensions() {
    const defaults = window.LESAPAC_DEFAULT_CONFIG?.widget || {};
    const custom = CONFIG?.widget?.customSizeEnabled === true;
    return {
      width: Math.max(320, Number(custom ? CONFIG.widget.width : defaults.width) || 1920),
      height: Math.max(240, Number(custom ? CONFIG.widget.height : defaults.height) || 1080)
    };
  }

  function esc(str) {
    return String(str ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  }

  function ensureFont() {
    const oldLink = document.getElementById('dynamicGoogleFont');
    const oldStyle = document.getElementById('dynamicCustomFont');
    const font = CONFIG.font || {};

    if (font.ownFont && font.customFile) {
      oldLink?.remove();
      const css = `@font-face{font-family:"LeSapacCustomFont";src:url("${assetUrl(String(font.customFile)).replace(/["\\\n\r]/g, encodeURIComponent)}");font-style:normal;font-weight:100 900;font-display:block;}`;
      if (!oldStyle || oldStyle.textContent !== css) {
        oldStyle?.remove();
        const style = document.createElement('style');
        style.id = 'dynamicCustomFont';
        style.textContent = css;
        document.head.appendChild(style);
      }
      font.family = 'LeSapacCustomFont';
      return;
    }

    oldStyle?.remove();
    if (font.googleFontsUrl) {
      if (!oldLink || oldLink.href !== font.googleFontsUrl) {
        oldLink?.remove();
        const link = document.createElement('link');
        link.id = 'dynamicGoogleFont';
        link.rel = 'stylesheet';
        link.href = font.googleFontsUrl;
        document.head.appendChild(link);
      }
    } else {
      oldLink?.remove();
    }
  }

  async function waitForFontReady(myBuild) {
    const family = CONFIG.font?.family || 'Arial';
    const weight = CONFIG.font?.weight || 700;
    try {
      await Promise.race([
        (async () => {
          if (document.fonts?.load) await document.fonts.load(`${weight} 32px "${family}"`);
          if (document.fonts?.ready) await document.fonts.ready;
        })(),
        new Promise(resolve => setTimeout(resolve, 900))
      ]);
    } catch (_) {}
    return myBuild === buildVersion;
  }

  const cursorSvgs = Object.fromEntries((window.LESAPAC_GRAPHICS?.cursorIds || []).map(id => [id, () => window.LESAPAC_GRAPHICS.cursor(id, 'cursor-svg')]));

  function cursorHotspot(c) {
    if (c?.customImage) return { x: 50, y: 50 };
    switch (c?.preset) {
      // Pointes exprimées en % du carré du curseur (le dessin 40×48 des flèches y est centré : marge horizontale).
      case 'windows11':
      case 'macos': return { x: 18.33, y: 6.67 };
      case 'hand': return { x: 45.83, y: 8.33 };
      case 'pumpkin':
      case 'santa':
      case 'easter': return { x: 50, y: 50 };
      default: return { x: 18.33, y: 6.67 };
    }
  }

  function buildCursor() {
    const c = CONFIG.cursor || {};
    if (c.enabled === false) return '';
    const visual = c.customImage
      ? `<img class="cursor-img" src="${esc(assetUrl(c.customImage))}" alt=""/>`
      : (cursorSvgs[c.preset] || cursorSvgs.windows11)();
    const h = cursorHotspot(c);
    const style = `--cursor-shift-x:-${h.x}%;--cursor-shift-y:-${h.y}%;--cursor-origin-x:${h.x}%;--cursor-origin-y:${h.y}%`;
    return `<div class="mouse-cursor" id="cursor" style="${style}">${visual}<div class="cursor-ripple"></div></div>`;
  }

  function bellVisual(net) {
    const bell = net.bell || {};
    if (bell.customImage) return `<img class="bell-custom" src="${esc(assetUrl(bell.customImage))}" alt=""/>`;
    return window.LESAPAC_GRAPHICS?.bell(bell.style) || '';
  }

  function buildNetworkScene(net) {
    const subEnabled = net.subcategories?.enabled && Array.isArray(net.subcategories.items) && net.subcategories.items.length;
    const subHtml = subEnabled
      ? `<div class="subcats">${net.subcategories.items.map(item => `<span class="subcat">${item.logo ? `<img src="${esc(assetUrl(item.logo))}" alt=""/>` : ''}<span>${esc(item.text)}</span></span>`).join('')}</div>`
      : '';
    const bell = net.bell?.enabled ? `<button class="bell-btn" data-bell="${esc(net.id)}" aria-hidden="true">${bellVisual(net)}</button>` : '';
    const subColors = net.subcategories?.colors || {};
    const style = [
      `--card-bg:${net.colors.cardBackground}`,
      `--card-border:${net.colors.cardBorder}`,
      `--card-border-width:${Math.max(0,Math.min(16,Number(net.colors.cardBorderWidth ?? 1)||0))}px`,
      `--card-text:${net.colors.text}`,
      `--button-bg:${net.colors.buttonBackground}`,
      `--button-text:${net.colors.buttonText}`,
      `--followed-bg:${net.colors.followedBackground}`,
      `--followed-text:${net.colors.followedText}`,
      `--accent:${net.colors.accent}`,
      `--logo-bg:${net.colors.logoBoxBackground}`,
      `--logo-border:${net.colors.logoBoxBorder || net.colors.cardBorder || '#303540'}`,
      `--logo-border-width:${Math.max(0,Math.min(16,Number(net.colors.logoBoxBorderWidth ?? 2)||0))}px`,
      `--logo-color:${net.colors.logoColor || '#FFFFFF'}`, 
      `--button-gap:${Number(net.layout?.buttonGap ?? CONFIG.widget?.buttonGap ?? 30)}px`,
      `--sub-bg:${subColors.background || '#171C24'}`,
      `--sub-border:${subColors.border || '#313946'}`,
      `--sub-text:${subColors.text || net.colors.text || '#FFFFFF'}`,
      `--bell-color:${net.bell?.color || '#FFFFFF'}`,
      `--bell-bg:${net.bell?.background || '#242A33'}`
    ].join(';');

    return `<section class="scene network-scene" data-scene="${esc(net.id)}" style="${style}">
      <div class="fit"><div class="network-card">
        <div class="network-row">
          <div class="logo-box">${window.LESAPAC_PICTOGRAM_SVG?.(net.pictogram || net.id || 'generic','network-pictogram',net.name) || ''}</div>
          <div class="copy"><div class="handle">${esc(net.handle)}</div>${subHtml}</div>
          <div class="action-zone"><button class="follow-btn" data-btn="${esc(net.id)}">${esc(net.button)}</button>${bell}</div>
        </div>
      </div></div>
    </section>`;
  }

  function buildCreatorScene() {
    const c = CONFIG.creator;
    if (!c?.enabled) return '';
    const col = c.colors || {};
    const style = [
      `--creator-border:${col.outerBorder}`,
      `--creator-panel:${col.panelBackground}`,
      `--creator-footer-bg:${col.footerBackground}`,
      `--creator-title:${col.title}`,
      `--creator-desc:${col.description}`,
      `--creator-input-bg:${col.inputBackground}`,
      `--creator-input-text:${col.inputText}`,
      `--creator-button-bg:${col.buttonBackground}`,
      `--creator-button-text:${col.buttonText}`,
      `--creator-accent:${col.accent}`,
      `--creator-result:${col.resultText}`,
      `--creator-thanks:${col.thanksText}`
    ].join(';');

    return `<section class="scene creator-scene" data-scene="creator" style="${style}">
      <div class="fit"><div class="creator-shell">
        <div class="creator-panel">
          <div class="creator-title">${esc(c.title)}</div>
          <div class="creator-description">${esc(c.description)}</div>
          <div class="creator-form">
            <div class="creator-input" data-creator-input><span data-typed></span><span class="caret">|</span></div>
            <button class="creator-submit" data-btn="creator">${esc(c.button)}</button>
          </div>
          <div class="creator-confirm" data-success><span class="creator-check">✓</span><span>${esc(c.resultPrefix)}</span><strong>${esc(c.code)}</strong></div>
        </div>
        <div class="creator-footer" data-creator-footer>${esc(c.footerBefore)}</div>
      </div></div>
    </section>`;
  }


  function mediaFrameDimensions(m = CONFIG.media) {
    return m?.format === 'square' ? { width: 620, height: 620 } : { width: 960, height: 540 };
  }

  function buildMediaScene() {
    const m = CONFIG.media;
    if (!m?.enabled || !m.source) return '';
    const dims = effectiveWidgetDimensions();
    const frame = mediaFrameDimensions(m);
    const x = dims.width / 2;
    const y = dims.height / 2;
    const zoom = clamp(Number(m.zoom)||1,1,3);
    const cropX = clamp(Number(m.cropX ?? 50),0,100), cropY = clamp(Number(m.cropY ?? 50),0,100);
    const panX = ((50-cropX)/50)*((zoom-1)*frame.width/2);
    const panY = ((50-cropY)/50)*((zoom-1)*frame.height/2);
    const style = [
      `--media-width:${frame.width}px`, `--media-height:${frame.height}px`,
      `--media-x:${x}px`, `--media-y:${y}px`,
      `--media-radius:28px`,
      `--media-fit:cover`,
      `--media-crop-x:${cropX}%`,
      `--media-crop-y:${cropY}%`,
      `--media-pan-x:${panX.toFixed(2)}px`,
      `--media-pan-y:${panY.toFixed(2)}px`,
      `--media-zoom:${zoom}`
    ].join(';');
    const content = m.type === 'video'
      ? `<video class="media-content" data-media-content src="${esc(assetUrl(m.source))}" muted playsinline preload="auto" ${m.videoLoop ? 'loop' : ''}></video>`
      : `<img class="media-content" data-media-content src="${esc(assetUrl(m.source))}" alt="" draggable="false"/>`;
    return `<section class="scene media-scene" data-scene="media" style="${style}"><div class="media-anchor"><div class="media-motion">${content}</div></div></section>`;
  }

  function buildStage() {
    ensureFont();
    const root = document.documentElement;
    const dims = effectiveWidgetDimensions();
    root.style.setProperty('--widget-width', `${dims.width}px`);
    root.style.setProperty('--widget-height', `${dims.height}px`);
    root.style.setProperty('--widget-bg', hexToRgba(CONFIG.widget.backgroundColor, CONFIG.widget.backgroundOpacity));
    // Cadre Widget : en mode automatique il suit le contenu réellement affiché.
    // La position et la taille sont recalculées scène par scène, bannière comprise.
    const frame = CONFIG.widget?.frame || {};
    const manualFrameWidth = Math.max(100, Number(frame.width) || 1600);
    const manualFrameHeight = Math.max(100, Number(frame.height) || 760);
    root.style.setProperty('--frame-width', `${manualFrameWidth}px`);
    root.style.setProperty('--frame-height', `${manualFrameHeight}px`);
    root.style.setProperty('--frame-render-width', `${manualFrameWidth}px`);
    root.style.setProperty('--frame-render-height', `${manualFrameHeight}px`);
    root.style.setProperty('--frame-x', `${dims.width / 2}px`);
    root.style.setProperty('--frame-y', `${dims.height / 2}px`);
    root.style.setProperty('--frame-follow-ms', `${Math.max(0, Math.min(1200, Number(frame.followMs ?? 220) || 0))}ms`);
    root.style.setProperty('--frame-bg', hexToRgba(frame.backgroundColor || '#000000', frame.backgroundOpacity || 0));
    root.style.setProperty('--frame-border-width', `${Math.max(0, Math.min(40, Number(frame.borderWidth) || 0))}px`);
    root.style.setProperty('--frame-border-color', frame.borderColor || '#FFFFFF');
    root.style.setProperty('--frame-radius', `${Math.max(0, Math.min(300, Number(frame.radius) || 0))}px`);
    root.style.setProperty('--frame-opacity', frame.enabled === true ? '1' : '0');
    root.style.setProperty('--font-family', `'${safeFontFamily(CONFIG.font.family)}', Arial, sans-serif`);
    root.style.setProperty('--font-weight', String(CONFIG.font.weight || 700));
    root.style.setProperty('--card-radius', `${Math.max(0, Number(CONFIG.widget.cardRadius) || 34)}px`);
    root.style.setProperty('--card-padding', `${Math.max(10, Number(CONFIG.widget.cardPadding) || 32)}px`);
    const requestedSceneScale = clamp(Number(CONFIG.widget.sceneScale) || 1, .25, 2);
    root.style.setProperty('--scene-scale', String(requestedSceneScale));
    root.style.setProperty('--placement-inset', `${Math.round(clamp(72 * requestedSceneScale, 24, 96))}px`);
    root.style.setProperty('--vertical-offset', `${Number(CONFIG.widget.verticalOffset) || 0}px`);
    root.style.setProperty('--cursor-size', `${Math.max(16, Number(CONFIG.cursor?.size) || 36)}px`);
    root.style.setProperty('--ripple-color', CONFIG.cursor?.rippleColor || '#FFFFFF');

    const enabledNetworks = (CONFIG.networks || []).filter(n => n.enabled !== false);
    const stage = document.getElementById('stage');
    stage.dataset.placement = CONFIG.widget?.placement || 'center';
    stage.innerHTML = enabledNetworks.map(buildNetworkScene).join('') + buildCreatorScene() + buildMediaScene() + buildCursor();
    enabledNetworks.forEach(net => stabilizeFollowButtonWidth(net, button(net.id)));
    refreshSizing();
  }

  function syncWidgetFrame(target = null, immediate = false) {
    const frame = CONFIG.widget?.frame || {};
    const stage = document.getElementById('stage');
    const root = document.documentElement;
    if (!stage) return;

    const follow = frame.followContent !== false;
    const followMs = immediate ? 0 : Math.max(0, Math.min(1200, Number(frame.followMs ?? 220) || 0));
    root.style.setProperty('--frame-follow-ms', `${followMs}ms`);

    if (follow && target) {
      const stageRect = stage.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (targetRect.width > 0 && targetRect.height > 0) {
        const paddingX = Math.max(0, Math.min(400, Number(frame.paddingX ?? 36) || 0));
        const paddingY = Math.max(0, Math.min(400, Number(frame.paddingY ?? 28) || 0));
        const width = Math.min(stage.clientWidth, targetRect.width + paddingX * 2);
        const height = Math.min(stage.clientHeight, targetRect.height + paddingY * 2);
        const centerX = targetRect.left - stageRect.left + targetRect.width / 2;
        const centerY = targetRect.top - stageRect.top + targetRect.height / 2;
        root.style.setProperty('--frame-x', `${centerX.toFixed(2)}px`);
        root.style.setProperty('--frame-y', `${centerY.toFixed(2)}px`);
        root.style.setProperty('--frame-render-width', `${width.toFixed(2)}px`);
        root.style.setProperty('--frame-render-height', `${height.toFixed(2)}px`);
        return;
      }
    }

    root.style.setProperty('--frame-x', `${stage.clientWidth / 2}px`);
    root.style.setProperty('--frame-y', `${stage.clientHeight / 2}px`);
    root.style.setProperty('--frame-render-width', `${Math.max(100, Number(frame.width) || 1600)}px`);
    root.style.setProperty('--frame-render-height', `${Math.max(100, Number(frame.height) || 760)}px`);
  }

  function frameTargetForScene(sceneEl) {
    if (!sceneEl) return null;
    return q('.network-card', sceneEl) || q('.creator-shell', sceneEl) || q('.media-anchor', sceneEl);
  }

  function clearUniformLayoutStyles() {
    const stage = document.getElementById('stage');
    if (!stage) return;
    stage.classList.remove('uniform-width', 'uniform-height');
    qa('.network-card').forEach(card => { card.style.width=''; card.style.height=''; card.style.overflow=''; });
    qa('.network-row').forEach(row => { row.style.width=''; row.style.height=''; });
    qa('.network-card .copy').forEach(copy => { copy.style.flex=''; });
    const creator = q('.creator-shell');
    if (creator) { creator.style.width=''; creator.style.height=''; creator.style.overflow=''; }
    const mediaAnchor = q('.media-anchor');
    if (mediaAnchor) { mediaAnchor.style.width=''; mediaAnchor.style.height=''; mediaAnchor.style.removeProperty('--fit'); }
    const mediaMotion = q('.media-motion');
    if (mediaMotion) mediaMotion.style.overflow='';
  }

  function applyUniformLayout() {
    const stage = document.getElementById('stage');
    if (!stage) return;
    clearUniformLayoutStyles();
    const uniformWidth = CONFIG.widget?.uniformWidth === true;
    const uniformHeight = CONFIG.widget?.uniformHeight === true;
    if (!uniformWidth && !uniformHeight) return;

    const cards = qa('.network-card');
    const creator = q('.creator-shell');
    const mediaAnchor = q('.media-anchor');
    const safeX = Math.max(24, Math.min(64, stage.clientWidth * .03));
    const safeY = Math.max(24, Math.min(64, stage.clientHeight * .05));

    if (uniformWidth) {
      stage.classList.add('uniform-width');
      const widthCandidates = [
        ...cards.map(el => el.offsetWidth),
        ...(creator ? [creator.offsetWidth] : []),
        ...(mediaAnchor ? [mediaAnchor.offsetWidth] : [])
      ].filter(v => Number.isFinite(v) && v > 0);
      let targetWidth = Math.max(Number(CONFIG.widget?.cardWidth) || 980, ...(widthCandidates.length ? widthCandidates : [980]));
      const mediaIsSquare = !!mediaAnchor && CONFIG.media?.format === 'square';
      const maxByHeight = mediaIsSquare ? stage.clientHeight - safeY * 2 : Infinity;
      targetWidth = Math.max(280, Math.min(targetWidth, stage.clientWidth - safeX * 2, maxByHeight));
      cards.forEach(card => { card.style.width = `${Math.round(targetWidth)}px`; });
      qa('.network-row').forEach(row => { row.style.width='100%'; });
      qa('.network-card .copy').forEach(copy => { copy.style.flex='1 1 auto'; });
      if (creator) creator.style.width = `${Math.round(targetWidth)}px`;
      if (mediaAnchor) {
        const frame = mediaFrameDimensions(CONFIG.media);
        mediaAnchor.style.width = `${Math.round(targetWidth)}px`;
        if (!uniformHeight) mediaAnchor.style.height = `${Math.round(targetWidth * frame.height / frame.width)}px`;
      }
    }

    if (uniformHeight) {
      stage.classList.add('uniform-height');
      const networkHeights = cards.map(el => el.offsetHeight).filter(v => Number.isFinite(v) && v > 0);
      let targetHeight = networkHeights.length ? Math.max(...networkHeights) : 250;
      targetHeight = Math.max(140, Math.min(targetHeight, stage.clientHeight - safeY * 2));
      cards.forEach(card => { card.style.height = `${Math.round(targetHeight)}px`; card.style.overflow='hidden'; });
      qa('.network-row').forEach(row => { row.style.height='100%'; });
      if (creator) { creator.style.height = `${Math.round(targetHeight)}px`; creator.style.overflow='hidden'; }
      if (mediaAnchor) mediaAnchor.style.height = `${Math.round(targetHeight)}px`;
      const mediaMotion = q('.media-motion');
      if (mediaMotion) mediaMotion.style.overflow='hidden';
    }
  }

  function refreshSizing() {
    applyUniformLayout();
    const cards = (CONFIG.networks || []).filter(n => n.enabled !== false).map(net => q('.network-card', scene(net.id))).filter(Boolean);
    const creator = CONFIG.creator?.enabled ? q('.creator-shell', scene('creator')) : null;
    const mediaAnchor = (CONFIG.media?.enabled && CONFIG.media?.source) ? q('.media-anchor', scene('media')) : null;
    if (CONFIG.widget?.uniformWidth === true) {
      const all = [...cards, ...(creator ? [creator] : []), ...(mediaAnchor ? [mediaAnchor] : [])];
      const sharedScale = all.length ? Math.min(...all.map(autoFitScaleFor)) : 1;
      all.forEach(el => { setFit(el, sharedScale); el.dataset.autoFitScale = String(sharedScale); });
    } else {
      cards.forEach(applyAutoFit);
      if (creator) applyAutoFit(creator);
      if (mediaAnchor) setFit(mediaAnchor, 1);
    }
    const activeScene = qa('.scene').find(el => el.style.visibility === 'visible' && el.style.opacity !== '0');
    syncWidgetFrame(frameTargetForScene(activeScene), !activeScene);
  }

  function q(sel, root = document) { return root.querySelector(sel); }
  function qa(sel, root = document) { return [...root.querySelectorAll(sel)]; }
  function scene(id) { return q(`[data-scene="${CSS.escape(id)}"]`); }
  function button(id) { return q(`[data-btn="${CSS.escape(id)}"]`); }

  function setStyle(el, styles) {
    if (!el) return;
    Object.entries(styles || {}).forEach(([k, v]) => { el.style[k] = v; });
  }

  function cancelActiveMotion() {
    activeAnimations.forEach(anim => { try { anim.cancel(); } catch (_) {} });
    activeAnimations.clear();
    activeRafs.forEach(id => cancelAnimationFrame(id));
    activeRafs.clear();
  }

  function animateEl(el, keyframes, options = {}, myRun = runId) {
    if (!el || myRun !== runId) return Promise.resolve(false);
    const duration = Math.max(0, Number(options.duration) || 0);
    if (!el.animate || duration === 0) {
      const last = Array.isArray(keyframes) ? keyframes[keyframes.length - 1] : keyframes;
      setStyle(el, last || {});
      return Promise.resolve(true);
    }
    const anim = el.animate(keyframes, { fill: 'forwards', ...options, duration });
    activeAnimations.add(anim);
    if (paused) anim.pause();
    return anim.finished.then(() => {
      activeAnimations.delete(anim);
      if (myRun !== runId) return false;
      const finalFrame = Array.isArray(keyframes) ? keyframes[keyframes.length - 1] : keyframes;
      try {
        if (typeof anim.commitStyles === 'function') anim.commitStyles();
        else setStyle(el, finalFrame || {});
      } catch (_) {
        setStyle(el, finalFrame || {});
      }
      try { anim.cancel(); } catch (_) {}
      return true;
    }).catch(() => {
      activeAnimations.delete(anim);
      return false;
    });
  }

  function waitMs(ms, myRun = runId) {
    let remaining = Math.max(0, Number(ms) || 0);
    return new Promise(resolve => {
      let last = performance.now();
      const step = now => {
        activeRafs.delete(raf);
        if (myRun !== runId) return resolve(false);
        if (!paused) remaining -= Math.max(0, now - last);
        last = now;
        if (remaining <= 0) return resolve(true);
        raf = requestAnimationFrame(step);
        activeRafs.add(raf);
      };
      let raf = requestAnimationFrame(step);
      activeRafs.add(raf);
    });
  }

  const TIMING = window.LESAPAC_TIMING;
  const travelFactor = () => TIMING.travelFactor(CONFIG.cursor);

  // Durées réelles : la durée configurée d'un élément est le temps TOTAL où il reste à l'écran
  // (entrée + curseur + clic + sortie). Chaque scène mémorise son heure de départ et ajuste son temps
  // de pause final sur l'horloge réelle : aucune dérive, quels que soient les temps de chargement.
  const remainingHold = (startedAt, totalMs, afterHoldMs, minimum = 40) =>
    Math.max(minimum, totalMs - (performance.now() - startedAt) - afterHoldMs);

  function easeInOutCubic(t) {
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function stabilizeFollowButtonWidth(net, b) {
    if (!b) return;
    const wasFollowed = b.classList.contains('is-followed');
    const originalText = b.textContent;
    b.classList.remove('is-followed');
    b.textContent = net.button || '';
    const w1 = b.offsetWidth;
    b.classList.add('is-followed');
    b.textContent = net.followed || '';
    const w2 = b.offsetWidth;
    b.classList.toggle('is-followed', wasFollowed);
    b.textContent = originalText;
    b.style.width = `${Math.ceil(Math.max(w1, w2))}px`;
  }

  // Échelle d'ajustement : portée par le conteneur .fit (carte, Code créateur) ou par l'ancre de la bannière.
  // On n'utilise jamais la propriété CSS « scale » : elle n'existe pas dans le navigateur d'OBS 29 à 30 (Chromium 103).
  const fitHost = el => (el?.classList?.contains('media-anchor') ? el : (el?.closest?.('.fit') || el));
  const setFit = (el, value) => { fitHost(el)?.style.setProperty('--fit', String(value)); };
  const getFit = el => fitHost(el)?.style.getPropertyValue('--fit') || '';

  function autoFitScaleFor(el) {
    if (!el) return 1;
    const stage = q('#stage');
    if (!stage) return 1;
    const desired = clamp(Number(CONFIG.widget?.sceneScale) || 1, .25, 2);
    const previousScale = getFit(el);
    setFit(el, 1);
    const naturalWidth = Math.max(1, el.offsetWidth);
    const naturalHeight = Math.max(1, el.offsetHeight);
    const safeX = Math.max(18, Math.min(56, stage.clientWidth * .025));
    const safeY = Math.max(18, Math.min(56, stage.clientHeight * .04));
    const maxScale = Math.min(
      (stage.clientWidth - safeX * 2) / naturalWidth,
      (stage.clientHeight - safeY * 2) / naturalHeight
    );
    setFit(el, previousScale || 1);
    return clamp(Math.min(desired, maxScale), .12, 2);
  }

  function applyAutoFit(el) {
    if (!el) return 1;
    const finalScale = autoFitScaleFor(el);
    setFit(el, finalScale);
    el.dataset.autoFitScale = String(finalScale);
    return finalScale;
  }

  function snapCursorTo(el) {
    const cursor = q('#cursor');
    if (!cursor || !el) return false;
    const exact = targetPoint(el);
    cursor.style.left = `${exact.x}px`;
    cursor.style.top = `${exact.y}px`;
    return true;
  }

  function targetPoint(el) {
    if (!el) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    const stage = q('#stage').getBoundingClientRect();
    return { x: (r.left - stage.left) + (r.width / 2), y: (r.top - stage.top) + (r.height / 2) };
  }

  function currentCursorPoint(cursor) {
    const stage = q('#stage');
    const left = Number.parseFloat(cursor.style.left);
    const top = Number.parseFloat(cursor.style.top);
    return {
      x: Number.isFinite(left) ? left : stage.clientWidth * .5,
      y: Number.isFinite(top) ? top : stage.clientHeight * .62
    };
  }

  function cursorErrorTo(el) {
    const cursor = q('#cursor');
    if (!cursor || !el) return 0;
    const p = currentCursorPoint(cursor);
    const t = targetPoint(el);
    return Math.hypot(p.x - t.x, p.y - t.y);
  }

  function moveCursorTo(el, durationMs, myRun = runId) {
    const cursor = q('#cursor');
    if (CONFIG.cursor?.enabled === false || !cursor || !el || myRun !== runId) return Promise.resolve(false);
    const start = currentCursorPoint(cursor);
    let elapsed = 0;
    let last = performance.now();
    const total = Math.max(70, Number(durationMs) || 260);

    return new Promise(resolve => {
      const step = now => {
        activeRafs.delete(raf);
        if (myRun !== runId) return resolve(false);
        if (!paused) elapsed += Math.max(0, now - last);
        last = now;
        const end = targetPoint(el);
        const p = easeInOutCubic(clamp(elapsed / total, 0, 1));
        cursor.style.left = `${start.x + (end.x - start.x) * p}px`;
        cursor.style.top = `${start.y + (end.y - start.y) * p}px`;
        if (elapsed >= total) {
          snapCursorTo(el);
          return resolve(true);
        }
        raf = requestAnimationFrame(step);
        activeRafs.add(raf);
      };
      let raf = requestAnimationFrame(step);
      activeRafs.add(raf);
    });
  }

  async function showCursor(myRun = runId) {
    const cursor = q('#cursor');
    if (!cursor || CONFIG.cursor?.enabled === false) return;
    cursor.style.visibility = 'visible';
    await animateEl(cursor, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: 'ease-out' }, myRun);
  }

  async function hideCursor(myRun = runId) {
    const cursor = q('#cursor');
    if (!cursor || CONFIG.cursor?.enabled === false) return;
    await animateEl(cursor, [{ opacity: Number(getComputedStyle(cursor).opacity) || 1 }, { opacity: 0 }], { duration: 120, easing: 'ease-in' }, myRun);
    if (myRun === runId) cursor.style.visibility = 'hidden';
  }

  async function cursorClick(myRun = runId) {
    const cursor = q('#cursor');
    if (!cursor || CONFIG.cursor?.enabled === false || myRun !== runId) return;
    const ripple = q('.cursor-ripple', cursor);
    if (ripple) {
      animateEl(ripple, [
        { opacity: .72, transform: 'scale(.25)' },
        { opacity: 0, transform: 'scale(1.55)' }
      ], { duration: 240, easing: 'ease-out' }, myRun);
    }
    await animateEl(cursor, [
      { transform: 'scale(1)' },
      { transform: 'scale(.89)', offset: .46 },
      { transform: 'scale(1)' }
    ], { duration: 125, easing: 'cubic-bezier(.2,.8,.2,1)' }, myRun);
  }

  function setFollowed(net, followed) {
    const b = button(net.id);
    if (!b) return;
    b.classList.toggle('is-followed', followed);
    b.textContent = followed ? net.followed : net.button;
  }

  function audioConfig() {
    return CONFIG.audio || { muted: false, volume: .7, followSound: 'click', bellSound: 'ding', keyboardSound: 'keyboard' };
  }

  const DEFAULT_SOUNDS = window.LESAPAC_DEFAULT_SOUNDS || {};
  const audioEngine = window.LesapacAudio.create({ eager: !PREVIEW_MODE, onState: state => debug('audioState', { state }) });

  // Source configurée pour un canal : '' = aucun son.
  function configuredAudioSource(type) {
    const cfg = audioConfig();
    const pick = (choice, custom, fallback) => (choice === 'none' ? '' : choice === 'custom' ? assetUrl(String(custom || '')) : (DEFAULT_SOUNDS[fallback] || ''));
    if (type === 'follow') return pick(cfg.followSound, cfg.followCustomFile, 'click');
    if (type === 'bell') return pick(cfg.bellSound, cfg.bellCustomFile, 'ding');
    if (type === 'keyboard') return pick(cfg.keyboardSound, cfg.keyboardCustomFile, 'keyboard');
    return '';
  }

  function prepareAudioChannels() {
    audioEngine.setSources({
      follow: configuredAudioSource('follow'),
      bell: configuredAudioSource('bell'),
      keyboard: configuredAudioSource('keyboard')
    });
  }

  // Appelé depuis un vrai geste utilisateur dans le Dashboard (Chrome impose un geste pour l'audio).
  // Dans OBS le contexte audio démarre seul : cette fonction y est inoffensive.
  async function unlockWidgetAudio() {
    prepareAudioChannels();
    const ok = audioEngine.unlock();
    debug('audioUnlock', { ok, state: audioEngine.state() });
    return ok;
  }

  // Déclenche un son sans jamais retarder l'animation (aucune attente sur la lecture).
  function playConfiguredSound(type, { sequence = false } = {}) {
    const cfg = audioConfig();
    const volume = Math.max(0, Math.min(1, Number(cfg.volume ?? .7)));
    if (cfg.muted || volume <= 0 || !configuredAudioSource(type)) return false;
    const played = audioEngine.play(type, volume, { jitter: sequence ? 0 : type === 'keyboard' ? 0.05 : 0.01 });
    debug('audioTrigger', { channel: type, volume, played, state: audioEngine.state() });
    return played;
  }

  async function cursorClickWithSound(type, myRun = runId) {
    if (myRun !== runId) return false;
    // Start the pointer press and its audio in the very same JS turn. Never wait for the 125 ms
    // cursor animation before starting sound, otherwise the click visibly leads the audio.
    const visual = cursorClick(myRun);
    playConfiguredSound(type);
    await visual;
    return myRun === runId;
  }

  function typeCreatorCharacter(typed, text, myRun = runId, withSound = true) {
    if (myRun !== runId) return;
    // Text mutation + keyboard sound are emitted from the same event, keeping every keystroke locked
    // to the character that appears on screen.
    if (typed) typed.textContent = text;
    if (withSound) playConfiguredSound('keyboard');
    debug('keyboardStroke', { length:text.length });
  }

  async function followEffect(net, myRun = runId) {
    const b = button(net.id);
    if (!b) return;
    const effect = normalizeFollowEffect(net.animation?.follow);
    if (effect === 'none') return waitMs(55, myRun);
    if (effect === 'bounce') {
      return animateEl(b, [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-11px) scale(1.01)', offset: .42 },
        { transform: 'translateY(2px) scale(1)', offset: .76 },
        { transform: 'translateY(0) scale(1)' }
      ], { duration: 360, easing: 'cubic-bezier(.22,.78,.28,1)' }, myRun);
    }
    return animateEl(b, [
      { transform: 'scale(1)' },
      { transform: 'scale(1.10)', offset: .46 },
      { transform: 'scale(1)' }
    ], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }, myRun);
  }

  async function creatorValidationEffect(creator, target, myRun = runId) {
    if (!target) return;
    const effect = normalizeFollowEffect(creator?.animation?.success);
    if (effect === 'none') return waitMs(55, myRun);
    if (effect === 'bounce') {
      return animateEl(target, [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-11px) scale(1.01)', offset: .42 },
        { transform: 'translateY(2px) scale(1)', offset: .76 },
        { transform: 'translateY(0) scale(1)' }
      ], { duration: 360, easing: 'cubic-bezier(.22,.78,.28,1)' }, myRun);
    }
    return animateEl(target, [
      { transform: 'scale(1)' },
      { transform: 'scale(1.10)', offset: .46 },
      { transform: 'scale(1)' }
    ], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }, myRun);
  }

  async function bellEffect(net, myRun = runId) {
    const bell = q(`[data-bell="${CSS.escape(net.id)}"]`);
    if (!bell) return;
    const effect = normalizeBellEffect(net.bell?.animation);
    if (effect === 'none') return waitMs(50, myRun);
    if (effect === 'bounce') {
      return animateEl(bell, [
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(-9px) scale(1.03)', offset: .4 },
        { transform: 'translateY(1px) scale(1)', offset: .76 },
        { transform: 'translateY(0) scale(1)' }
      ], { duration: 330, easing: 'cubic-bezier(.22,.78,.28,1)' }, myRun);
    }
    if (effect === 'pulse') {
      return animateEl(bell, [
        { transform: 'scale(1)' },
        { transform: 'scale(1.17)', offset: .45 },
        { transform: 'scale(1)' }
      ], { duration: 290, easing: 'cubic-bezier(.2,.8,.2,1)' }, myRun);
    }
    return animateEl(bell, [
      { transform: 'rotate(0deg)' },
      { transform: 'rotate(13deg)', offset: .22 },
      { transform: 'rotate(-11deg)', offset: .46 },
      { transform: 'rotate(7deg)', offset: .68 },
      { transform: 'rotate(-3deg)', offset: .84 },
      { transform: 'rotate(0deg)' }
    ], { duration: 420, easing: 'ease-out' }, myRun);
  }


  function mediaEntryFrames(type) {
    switch (type) {
      case 'fade': return [{ opacity: 0, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1)' }];
      case 'slideUp': return [{ opacity: 0, transform: 'translateY(44px) scale(.985)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }];
      case 'none': return [{ opacity: 1, transform: 'scale(1)' }, { opacity: 1, transform: 'scale(1)' }];
      default: return [{ opacity: 0, transform: 'scale(.90)' }, { opacity: 1, transform: 'scale(1)' }];
    }
  }

  function prepareMediaVideo(el) {
    const v = q('video[data-media-content]', el);
    if (!v) return null;
    try {
      v.pause();
      v.currentTime = 0;
      v.loop = CONFIG.media?.videoLoop !== false;
      v.muted = true;
      v.volume = 0;
    } catch (_) {}
    try { const p = v.play(); if (p?.catch) p.catch(()=>{}); } catch (_) {}
    return v;
  }

  async function animateMedia(myRun = runId) {
    const m = CONFIG.media, el = scene('media');
    if (!m?.enabled || !m.source || !el || myRun !== runId) return;
    const motion = q('.media-motion', el);
    if (!motion) return;
    const total = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(m.duration) || 5)) * 1000;
    const entryMs = m.animation === 'none' ? 20 : clamp(total * .12, 140, 360);
    const exitMs = clamp(total * .10, 120, 300);
    const sceneStartedAt = performance.now();
    const frames = mediaEntryFrames(m.animation || 'zoom');
    el.style.visibility = 'visible'; el.style.opacity = '1';
    syncWidgetFrame(q('.media-anchor', el));
    motion.style.opacity = String(frames[0]?.opacity ?? 0); motion.style.transform = frames[0]?.transform || 'scale(.9)';
    const video = prepareMediaVideo(el);
    await animateEl(motion, frames, { duration: entryMs, easing: 'cubic-bezier(.22,1,.36,1)' }, myRun);
    await waitMs(Math.max(AUDIO_TAIL_GUARD_MS, remainingHold(sceneStartedAt, total, exitMs, 80)), myRun);
    if (myRun !== runId) return;
    await animateEl(motion, [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(-18px) scale(.985)' }], { duration: exitMs, easing: 'cubic-bezier(.4,0,1,1)' }, myRun);
    try { video?.pause(); } catch (_) {}
    if (myRun === runId) { el.style.opacity='0'; el.style.visibility='hidden'; }
    debug('mediaEnd', { mode:'global' });
  }

  function cancelStandaloneMediaAnimations() {
    mediaStandaloneAnimations.forEach(a => { try { a.cancel(); } catch (_) {} });
    mediaStandaloneAnimations.clear();
  }

  function stopIndependentMedia() {
    clearTimeout(mediaTimer); mediaTimer = null; mediaStandaloneToken += 1; cancelStandaloneMediaAnimations();
    const el = scene('media');
    if (el && !CONFIG.media?.integrateGlobalTimer) { el.style.opacity='0'; el.style.visibility='hidden'; const v=q('video[data-media-content]',el); try{v?.pause();}catch(_){} }
  }

  function standaloneAnimate(el, frames, duration, easing='cubic-bezier(.22,1,.36,1)') {
    if (!el) return Promise.resolve();
    if (!el.animate || duration <= 0) { setStyle(el, frames[frames.length-1] || {}); return Promise.resolve(); }
    const a = el.animate(frames, { duration, easing, fill:'forwards' });
    mediaStandaloneAnimations.add(a);
    return a.finished.catch(()=>{}).then(()=>{mediaStandaloneAnimations.delete(a); const last=frames[frames.length-1]||{}; try{const st=getComputedStyle(el); if(last.opacity!=null)el.style.opacity=String(last.opacity); if(last.transform!=null)el.style.transform=last.transform;}catch(_){} try{a.cancel();}catch(_){};});
  }

  async function showStandaloneMediaOnce() {
    const m=CONFIG.media, el=scene('media'); if(!m?.enabled||!m.source||!el)return;
    const token=mediaStandaloneToken, motion=q('.media-motion',el); if(!motion)return;
    const total=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,Number(m.duration)||5))*1000, entryMs=m.animation==='none'?20:clamp(total*.12,140,360), exitMs=clamp(total*.10,120,300), holdMs=Math.max(80,total-entryMs-exitMs);
    const frames=mediaEntryFrames(m.animation||'zoom'); el.style.visibility='visible';el.style.opacity='1'; motion.style.opacity=String(frames[0]?.opacity??0);motion.style.transform=frames[0]?.transform||'scale(.9)';
    const video=prepareMediaVideo(el);
    await standaloneAnimate(motion,frames,entryMs); if(token!==mediaStandaloneToken)return;
    await new Promise(r=>setTimeout(r,holdMs)); if(token!==mediaStandaloneToken)return;
    await standaloneAnimate(motion,[{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(-18px) scale(.985)'}],exitMs,'cubic-bezier(.4,0,1,1)');
    try{video?.pause();}catch(_){} if(token===mediaStandaloneToken){el.style.opacity='0';el.style.visibility='hidden';}
    debug('mediaEnd',{mode:'independent'});
  }

  function scheduleIndependentMedia() {
    stopIndependentMedia();
    const m=CONFIG.media; if(!m?.enabled||!m.source||m.integrateGlobalTimer)return;
    const token=mediaStandaloneToken, intervalMs=Math.max(3,Number(m.intervalSeconds)||60)*1000;
    const displayMs=Math.max(800,Number(m.duration||5)*1000);
    const nextDelay=Math.max(500,intervalMs-displayMs);
    const tick=async()=>{if(token!==mediaStandaloneToken)return;await showStandaloneMediaOnce();if(token!==mediaStandaloneToken)return;mediaTimer=setTimeout(tick,nextDelay);};
    mediaTimer=setTimeout(tick,intervalMs);
  }

  async function testMediaNow() {
    const m=CONFIG.media;if(!m?.enabled||!m.source)return;
    stopIndependentMedia(); await showStandaloneMediaOnce(); scheduleIndependentMedia();
  }

  function entryFrames(type) {
    switch (type) {
      case 'slideLeft': return [{ opacity: 0, transform: 'translateX(-70px) scale(.98)' }, { opacity: 1, transform: 'translateX(0) scale(1)' }];
      case 'zoom': return [{ opacity: 0, transform: 'scale(.88)' }, { opacity: 1, transform: 'scale(1)' }];
      case 'fade': return [{ opacity: 0, transform: 'translateY(0) scale(1)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }];
      default: return [{ opacity: 0, transform: 'translateY(46px) scale(.97)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }];
    }
  }

  async function animateNetwork(net, myRun = runId) {
    const el = scene(net.id);
    const card = q('.network-card', el);
    const b = button(net.id);
    const bell = q(`[data-bell="${CSS.escape(net.id)}"]`);
    if (!el || !card || !b || myRun !== runId) return;

    // Durées : plan partagé avec le Dashboard (JavaScript/widget/timing.js).
    const hasBell = Boolean(net.bell?.enabled && bell);
    const plan = TIMING.networkPlan(net, TIMING.itemSeconds(net.duration) * 1000, travelFactor());
    const { totalMs: total, entryMs, move1Ms, exitMs, bellMoveMs, bellBudget } = plan;
    const sceneStartedAt = performance.now();

    el.style.visibility = 'visible';
    el.style.opacity = '1';
    stabilizeFollowButtonWidth(net, b);
    applyAutoFit(card);
    syncWidgetFrame(card);
    card.style.opacity = '0';
    card.style.transform = 'translateY(0) scale(1)';
    b.classList.remove('is-hovered');
    setFollowed(net, false);
    if (bell) {
      bell.style.opacity = '0';
      bell.style.visibility = 'hidden';
      bell.style.transform = 'translateY(0) scale(1) rotate(0deg)';
    }

    debug('sceneStart', { id: net.id, follow: normalizeFollowEffect(net.animation?.follow), bell: hasBell });

    await Promise.all([
      animateEl(card, entryFrames(net.animation?.enter || 'slideUp'), { duration: entryMs, easing: 'cubic-bezier(.22,1,.36,1)' }, myRun),
    ]);
    if (myRun !== runId) return;

    await showCursor(myRun);
    b.classList.add('is-hovered');
    await moveCursorTo(b, move1Ms, myRun);
    if (myRun !== runId) return;

    await new Promise(resolve => requestAnimationFrame(() => { snapCursorTo(b); resolve(); }));
    debug('followClick', { id: net.id, errorPx: Number(cursorErrorTo(b).toFixed(3)) });
    await cursorClickWithSound('follow', myRun);
    if (myRun !== runId) return;
    b.classList.remove('is-hovered');
    setFollowed(net, true);
    await Promise.race([followEffect(net, myRun), waitMs(Math.max(60, total * .12), myRun)]);

    if (hasBell && myRun === runId) {
      bell.style.visibility = 'visible';
      await animateEl(bell, [
        { opacity: 0, transform: 'scale(.82)' },
        { opacity: 1, transform: 'scale(1)' }
      ], { duration: clamp(bellBudget * .22, 70, 150), easing: 'cubic-bezier(.22,1,.36,1)' }, myRun);
      await moveCursorTo(bell, bellMoveMs, myRun);
      if (myRun !== runId) return;
      await new Promise(resolve => requestAnimationFrame(() => { snapCursorTo(bell); resolve(); }));
      debug('bellClick', { id: net.id, style: net.bell?.style || 'flat', effect: normalizeBellEffect(net.bell?.animation), errorPx: Number(cursorErrorTo(bell).toFixed(3)) });
      await cursorClickWithSound('bell', myRun);
      await Promise.race([bellEffect(net, myRun), waitMs(clamp(bellBudget * .35, 100, 280), myRun)]);
    }

    await waitMs(remainingHold(sceneStartedAt, total, plan.afterHoldMs), myRun);
    if (myRun !== runId) return;
    await hideCursor(myRun);

    await Promise.all([
      animateEl(card, [
        { opacity: 1, transform: 'translateY(0) scale(1)' },
        { opacity: 0, transform: 'translateY(-30px) scale(.98)' }
      ], { duration: exitMs, easing: 'cubic-bezier(.4,0,1,1)' }, myRun),
    ]);

    if (myRun === runId) {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      debug('sceneEnd', { id: net.id });
    }
  }

  async function animateCreator(myRun = runId) {
    const c = CONFIG.creator;
    const el = scene('creator');
    if (!c?.enabled || !el || myRun !== runId) return;

    const typingPlan = TIMING.keyboardTypingPlan(audioConfig(), c.code);
    const plan = TIMING.creatorPlan(c, TIMING.itemSeconds(c.duration) * 1000, travelFactor(), typingPlan);
    const total = plan.totalMs;
    const sceneStartedAt = performance.now();
    const shell = q('.creator-shell', el);
    const input = q('[data-creator-input]', el);
    const typed = q('[data-typed]', el);
    const b = button('creator');
    const success = q('[data-success]', el);
    const footer = q('[data-creator-footer]', el);
    const codeChars = Array.from(String(c.code || 'SAPAC'));
    debug('creatorStart', { enter: c.animation?.enter || 'zoom', success: normalizeFollowEffect(c.animation?.success) });

    el.style.visibility = 'visible';
    el.style.opacity = '1';
    applyAutoFit(shell);
    syncWidgetFrame(shell);
    const creatorEntryFrames = entryFrames(c.animation?.enter || 'zoom');
    shell.style.opacity = String(creatorEntryFrames[0]?.opacity ?? 0);
    shell.style.transform = creatorEntryFrames[0]?.transform || 'translateY(28px) scale(.93)';
    if (typed) typed.textContent = '';
    input?.classList.remove('focused');
    if (success) { success.style.opacity = '0'; success.style.transform = 'translateY(8px) scale(.98)'; }
    if (footer) { footer.textContent = c.footerBefore; footer.classList.remove('is-thanks'); }

    const entryMs = plan.entryMs;
    await Promise.all([
      animateEl(shell, creatorEntryFrames, { duration: entryMs, easing: 'cubic-bezier(.22,1,.36,1)' }, myRun),
    ]);

    await showCursor(myRun);
    await moveCursorTo(input, plan.moveInputMs, myRun);
    await new Promise(resolve => requestAnimationFrame(() => { snapCursorTo(input); resolve(); }));
    debug('creatorInputClick', { errorPx: Number(cursorErrorTo(input).toFixed(3)) });
    await cursorClickWithSound('follow', myRun);
    input?.classList.add('focused');

    if (plan.typing) {
      // Son de frappe complet : lu une seule fois, chaque caractère tombe sur une frappe détectée.
      const typingStartedAt = performance.now();
      playConfiguredSound('keyboard', { sequence: true });
      for (let i = 0; i < codeChars.length && myRun === runId; i++) {
        await waitMs(Math.max(0, plan.typing.times[i] - (performance.now() - typingStartedAt)), myRun);
        typeCreatorCharacter(typed, codeChars.slice(0, i + 1).join(''), myRun, false);
      }
      await waitMs(Math.max(0, plan.typing.totalMs - (performance.now() - typingStartedAt)), myRun);
    } else {
      const per = plan.perChar;
      for (let i = 0; i < codeChars.length && myRun === runId; i++) {
        typeCreatorCharacter(typed, codeChars.slice(0, i + 1).join(''), myRun);
        await waitMs(per, myRun);
      }
    }

    await moveCursorTo(b, plan.moveButtonMs, myRun);
    await new Promise(resolve => requestAnimationFrame(() => { snapCursorTo(b); resolve(); }));
    debug('creatorButtonClick', { errorPx: Number(cursorErrorTo(b).toFixed(3)) });
    await cursorClickWithSound('follow', myRun);
    if (myRun !== runId) return;
    input?.classList.remove('focused');
    if (footer) { footer.textContent = c.footerAfter; footer.classList.add('is-thanks'); }

    await Promise.all([
      success ? animateEl(success, [{ opacity: 0, transform: 'translateY(8px) scale(.98)' }, { opacity: 1, transform: 'translateY(0) scale(1)' }], { duration: 260, easing: 'cubic-bezier(.22,1,.36,1)' }, myRun) : Promise.resolve(),
      creatorValidationEffect(c, b, myRun)
    ]);

    await waitMs(remainingHold(sceneStartedAt, total, plan.afterHoldMs, 180), myRun);
    await hideCursor(myRun);
    await Promise.all([
      animateEl(shell, [{ opacity: 1, transform: 'translateY(0) scale(1)' }, { opacity: 0, transform: 'translateY(-26px) scale(.985)' }], { duration: 300, easing: 'cubic-bezier(.4,0,1,1)' }, myRun),
    ]);
    if (myRun === runId) {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      debug('creatorEnd');
    }
  }

  function resetDom() {
    runId += 1;
    delete q('#stage')?.dataset.previewHeld;
    cancelActiveMotion();
    clearTimeout(replayTimer);
    replayTimer = null;
    paused = false;

    qa('.scene').forEach(el => {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
    });
    qa('.network-card, .creator-shell').forEach(el => {
      el.style.opacity = '';
      el.style.transform = '';
    });
    qa('.follow-btn').forEach(el => {
      el.classList.remove('is-hovered', 'is-followed');
      el.style.transform = '';
      el.style.opacity = '';
    });
    qa('.bell-btn').forEach(el => {
      el.style.opacity = '0';
      el.style.visibility = 'hidden';
      el.style.transform = '';
    });
    qa('.creator-confirm').forEach(el => { el.style.opacity = '0'; el.style.transform = ''; });
    qa('.creator-submit').forEach(el => { el.style.opacity = ''; el.style.transform = ''; });
    qa('.creator-input').forEach(el => el.classList.remove('focused'));
    const mediaEl = scene('media');
    if (mediaEl && CONFIG.media?.integrateGlobalTimer) { mediaEl.style.opacity='0'; mediaEl.style.visibility='hidden'; const mm=q('.media-motion',mediaEl); if(mm){mm.style.opacity='';mm.style.transform='';} const mv=q('video[data-media-content]',mediaEl); try{mv?.pause();mv.currentTime=0;}catch(_){} }
    (CONFIG?.networks || []).forEach(n => setFollowed(n, false));

    const cursor = q('#cursor');
    if (cursor) {
      const stage = q('#stage');
      cursor.style.opacity = '0';
      cursor.style.visibility = 'hidden';
      cursor.style.left = `${stage.clientWidth * .5}px`;
      cursor.style.top = `${stage.clientHeight * .62}px`;
      cursor.style.transform = 'scale(1)';
    }
    const ripple = q('.cursor-ripple');
    if (ripple) { ripple.style.opacity = '0'; ripple.style.transform = 'scale(.2)'; }
  }

  // La relance se programme à la FIN du cycle : délai = « Relancer le cycle complet après N s » mesuré
  // depuis le début du cycle, avec une pause minimale de 0,5 s (le dernier élément n'est jamais coupé).
  function scheduleNextCycle(myRun, cycleStartedAt) {
    clearTimeout(replayTimer);
    replayTimer = null;
    if (!CONFIG.playback?.loopEnabled) return;
    const periodMs = Math.max(0, Number(CONFIG.playback.loopRestartSeconds) || 0) * 1000;
    const delayMs = Math.max(TIMING.MIN_RESTART_GAP_MS, periodMs - (performance.now() - cycleStartedAt));
    debug('nextCycle', { inMs: Math.round(delayMs) });
    replayTimer = setTimeout(() => { if (myRun === runId) playAnimation(); }, delayMs);
  }

  async function playAnimation() {
    resetDom();
    const myRun = runId;
    const cycleStartedAt = performance.now();
    debug('playStart', { run: myRun });
    try {
      for (const net of (CONFIG.networks || []).filter(n => n.enabled !== false)) {
        if (myRun !== runId) return;
        await animateNetwork(net, myRun);
      }
      if (myRun === runId) await animateCreator(myRun);
      if (myRun === runId) await animateMedia(myRun);
      if (myRun === runId) debug('playEnd', { run: myRun });
    } catch (err) {
      window.__LESAPAC_DEBUG__.lastError = String(err?.stack || err);
      debug('error', { message: String(err?.message || err) });
      console.error('[LeSapac Social Rotator]', err);
    } finally {
      if (myRun === runId) scheduleNextCycle(myRun, cycleStartedAt);
    }
  }

  function pauseAnimation() {
    paused = true;
    activeAnimations.forEach(anim => { try { anim.pause(); } catch (_) {} });
    const mediaVideo = q('video[data-media-content]', scene('media'));
    try { mediaVideo?.pause(); } catch (_) {}
    debug('pause');
  }

  function resumeAnimation() {
    paused = false;
    activeAnimations.forEach(anim => { try { anim.play(); } catch (_) {} });
    const mediaEl = scene('media');
    const mediaVideo = q('video[data-media-content]', mediaEl);
    if (mediaVideo && mediaEl && mediaEl.style.visibility !== 'hidden') {
      try { mediaVideo.muted = true; mediaVideo.volume = 0; const p=mediaVideo.play(); if(p?.catch)p.catch(()=>{}); } catch (_) {}
    }
    debug('resume');
  }

  function resetAnimation() {
    resetDom();
    debug('reset');
  }

  async function applyNewConfig(newConfig, autoplay = true, hold = null) {
    const myBuild = ++buildVersion;
    CONFIG = normalizeConfig(deepMerge(window.LESAPAC_DEFAULT_CONFIG || {}, newConfig || {}));
    prepareAudioChannels();
    stopIndependentMedia();
    resetDom();
    buildStage();
    await waitForFontReady(myBuild);
    if (myBuild !== buildVersion) return;
    refreshSizing();
    resetDom();
    if (hold) showHeldPreview(hold);
    else if (autoplay) playAnimation();
  }

  function showHeldPreview(hold) {
    resetDom();
    if (!hold || !hold.type) return;
    const stage = q('#stage');
    if (hold.type === 'network') {
      const net = (CONFIG.networks || []).find(n => n.id === hold.id);
      const el = net ? scene(net.id) : null;
      const card = el ? q('.network-card', el) : null;
      const follow = net ? button(net.id) : null;
      const bell = el ? q('.bell-btn', el) : null;
      if (!net || !el || !card) return;
      el.style.visibility = 'visible';
      el.style.opacity = '1';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0) scale(1)';
      if (follow) {
        stabilizeFollowButtonWidth(net, follow);
        follow.classList.remove('is-hovered', 'is-followed');
        setFollowed(net, false);
      }
      if (bell) {
        bell.style.opacity = '0';
        bell.style.visibility = 'hidden';
        bell.style.transform = 'translateY(0) scale(1) rotate(0deg)';
      }
      applyAutoFit(card);
      syncWidgetFrame(card);
    } else if (hold.type === 'creator') {
      const c = CONFIG.creator;
      const el = scene('creator');
      const shell = el ? q('.creator-shell', el) : null;
      if (!c || !el || !shell) return;
      el.style.visibility = 'visible';
      el.style.opacity = '1';
      shell.style.opacity = '1';
      shell.style.transform = 'translateY(0) scale(1)';
      const typed = q('[data-typed]', el);
      const input = q('[data-creator-input]', el);
      const success = q('[data-success]', el);
      const footer = q('[data-creator-footer]', el);
      if (typed) typed.textContent = String(c.code || 'SAPAC');
      input?.classList.add('focused');
      if (success) { success.style.opacity = '0'; success.style.transform = 'translateY(8px) scale(.98)'; }
      if (footer) { footer.textContent = c.footerBefore; footer.classList.remove('is-thanks'); }
      applyAutoFit(shell);
      syncWidgetFrame(shell);
    } else if (hold.type === 'media') {
      const el = scene('media');
      const anchor = el ? q('.media-anchor', el) : null;
      const motion = el ? q('.media-motion', el) : null;
      if (!el || !anchor) return;
      el.style.visibility = 'visible';
      el.style.opacity = '1';
      if (motion) { motion.style.opacity = '1'; motion.style.transform = 'translateY(0) scale(1)'; }
      applyAutoFit(anchor);
      syncWidgetFrame(anchor);
      const video = q('video[data-media-content]', el);
      if (video) {
        try { video.muted = true; video.volume = 0; video.loop = true; const p = video.play(); if (p?.catch) p.catch(()=>{}); } catch (_) {}
      }
    }
    if (stage) stage.dataset.previewHeld = hold.type;
    const cursor = q('#cursor');
    if (cursor) { cursor.style.opacity = '0'; cursor.style.visibility = 'hidden'; }
    debug('previewHold', { type: hold.type, id: hold.id || '' });
  }

  window.addEventListener('message', e => {
    if (!PREVIEW_MODE || e.source !== window.parent) return;
    if (e.data?.type === 'LESAPAC_PREVIEW_CONFIG') applyNewConfig(e.data.config, !e.data.hold, e.data.hold || null);
    if (e.data?.type === 'LESAPAC_PLAY') playAnimation();
    if (e.data?.type === 'LESAPAC_RESET') resetAnimation();
    if (e.data?.type === 'LESAPAC_TEST_MEDIA') testMediaNow();
    if (e.data?.type === 'LESAPAC_UNLOCK_AUDIO') void unlockWidgetAudio();
  });

  // OBS : quand la source redevient visible, le cycle repart du début (sons et animations synchronisés).
  window.addEventListener('obsSourceVisibleChanged', e => {
    if (PREVIEW_MODE) return;
    if (e.detail?.visible) playAnimation(); else resetAnimation();
  });

  window.__LESAPAC_AUDIO__ = audioEngine;
  window.unlockWidgetAudio = unlockWidgetAudio;
  window.playAnimation = playAnimation;
  window.pauseAnimation = pauseAnimation;
  window.resumeAnimation = resumeAnimation;
  window.resetAnimation = resetAnimation;
  window.applyWidgetConfig = applyNewConfig;

  loadConfig();
  prepareAudioChannels();
  const initialBuild = ++buildVersion;
  buildStage();
  waitForFontReady(initialBuild).then(ok => {
    if (!ok) return;
    refreshSizing();
    resetDom();
    if (CONFIG.playback?.autoplay !== false) playAnimation();
  });
})();
