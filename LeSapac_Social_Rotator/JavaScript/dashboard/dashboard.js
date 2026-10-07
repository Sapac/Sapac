/* LeSapac Social Rotator · Dashboard (édition Chrome, sans installation).
   - Le projet vit dans le dossier « LeSapac Social Rotator » connecté une seule fois.
   - Le brouillon est enregistré automatiquement (navigateur + Config/user-config.js).
   - index.html (pour OBS) n'est créé / mis à jour QUE par le bouton « Appliquer et générer index.html ». */
(() => {
  'use strict';

  /* ================================================================
     1. Constantes et état
     ================================================================ */
  const APP_VERSION = '6.4.0';
  const PROJECT_FOLDER_NAME = 'LeSapac Social Rotator';
  const STORAGE_KEY = 'lesapacSocialRotatorConfigV2';
  const LEGACY_STORAGE_KEY = 'lesapacSocialMotionConfigV1';
  const LANG_KEY = 'lesapacSocialRotatorLang';
  const CONFIG_SCHEMA = 64;

  const I18N = window.LESAPAC_I18N;
  const DEFAULT_SOUNDS = window.LESAPAC_DEFAULT_SOUNDS || {};
  const GRAPHICS = window.LESAPAC_GRAPHICS;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = str => String(str ?? '').replace(/[&<>'"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  const clone = obj => (obj === undefined ? undefined : JSON.parse(JSON.stringify(obj)));
  const defaults = clone(window.LESAPAC_DEFAULT_CONFIG || {});

  // Curseurs et cloches : mêmes dessins que le widget (JavaScript/data/graphics.js).
  const cursorSvg = Object.fromEntries(GRAPHICS.cursorIds.map(id => [id, GRAPHICS.cursor(id)]));
  const bellSvg = Object.fromEntries(GRAPHICS.bellIds.map(id => [id, GRAPHICS.bell(id)]));

  let state = null;
  let folderHandle = null;
  let previewTimer = null;
  let draftSaveTimer = null;
  let toastTimer = null;
  let previewZoom = 1;
  let previewLock = null; // null = cycle normal, sinon {type:'network'|'creator'|'media', id?}
  let currentLang = localStorage.getItem(LANG_KEY) || 'fr';
  let hideDisabledNetworks = localStorage.getItem('lsrHideDisabledNetworks') === '1';
  const openEditors = new Set();
  const TIMING = window.LESAPAC_TIMING;
  const FONT_PRESETS = {
    Fredoka: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap',
    Inter: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
    Montserrat: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap',
    Poppins: 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap',
    Roboto: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap',
    Nunito: 'https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap',
    'Bebas Neue': 'https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap'
  };
  const CURSORS = {
    windows11: { fr:['Windows 11','Flèche blanche fine'], en:['Windows 11','Thin white pointer'], de:['Windows 11','Feiner weißer Zeiger'] },
    macos: { fr:['macOS','Flèche noire avec contour blanc'], en:['macOS','Black pointer with white outline'], de:['macOS','Schwarzer Zeiger mit weißer Kontur'] },
    hand: { fr:['Doigt','Pointeur de sélection'], en:['Hand','Selection pointer'], de:['Hand','Auswahlzeiger'] },
    pumpkin: { fr:['Citrouille Halloween','Curseur saisonnier orange'], en:['Halloween pumpkin','Orange seasonal cursor'], de:['Halloween-Kürbis','Oranger Saison-Cursor'] },
    santa: { fr:['Père Noël','Curseur de Noël'], en:['Santa Claus','Christmas cursor'], de:['Weihnachtsmann','Weihnachts-Cursor'] },
    easter: { fr:['Lapin de Pâques','Curseur saisonnier blanc'], en:['Easter bunny','White seasonal cursor'], de:['Osterhase','Weißer Saison-Cursor'] }
  };
  const BELL_STYLES = {
    flat: { fr:'Flat pleine', en:'Flat filled', de:'Flach gefüllt' },
    outline: { fr:'Contour', en:'Outline', de:'Kontur' },
    rounded: { fr:'Arrondie', en:'Rounded', de:'Abgerundet' },
    minimal: { fr:'Minimaliste', en:'Minimal', de:'Minimalistisch' },
    notification: { fr:'Notification rouge', en:'Red notification', de:'Rote Benachrichtigung' },
    classic: { fr:'Classique', en:'Classic', de:'Klassisch' },
    compact: { fr:'Compacte', en:'Compact', de:'Kompakt' },
    circle: { fr:'Cercle doux', en:'Soft circle', de:'Weicher Kreis' },
    double: { fr:'Double cloche', en:'Double bell', de:'Doppelglocke' },
    youtube: { fr:'Style YouTube', en:'YouTube style', de:'YouTube-Stil' }
  };
  const BELL_ANIMATIONS = {
    ring: { fr:'Sonnerie', en:'Ring', de:'Klingeln' },
    bounce: { fr:'Rebond', en:'Bounce', de:'Springen' },
    pulse: { fr:'Pulse', en:'Pulse', de:'Puls' },
    none: { fr:'Aucun', en:'None', de:'Keine' }
  };
  const t = key => (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;

  /* ================================================================
     2. Configuration : normalisation
     ================================================================ */
  function isObj(v){ return v && typeof v === 'object' && !Array.isArray(v); }
  function deepMerge(base, over){
    if (Array.isArray(over)) return clone(over);
    const out = clone(base);
    if (!isObj(over)) return out;
    Object.keys(over).forEach(k => {
      if (isObj(over[k]) && isObj(out[k])) out[k] = deepMerge(out[k], over[k]);
      else out[k] = clone(over[k]);
    });
    return out;
  }
  const MIN_ITEM_DURATION_SECONDS = 3.50;
  const MAX_ITEM_DURATION_SECONDS = 30.00;
  function defaultBell(){ return {enabled:false,style:'flat',animation:'ring',color:'#FFFFFF',background:'#242A33',customImage:''}; }
  function defaultSubcats(){ return {enabled:false,items:[],colors:{background:'#171C24',border:'#313946',text:'#FFFFFF'}}; }
  function normalizeState(config){
    const out = deepMerge(defaults, config || {});
    const legacyAudio = !(Number(out.schema) >= CONFIG_SCHEMA);
    out.font = deepMerge(defaults.font || {}, out.font || {});
    out.widget = deepMerge(defaults.widget || {}, out.widget || {});
    out.audio = deepMerge(defaults.audio || {muted:false,volume:.7,followSound:'click',bellSound:'ding',keyboardSound:'keyboard',followCustomFile:'',followCustomFileName:'',bellCustomFile:'',bellCustomFileName:'',keyboardCustomFile:'',keyboardCustomFileName:''}, out.audio || {});
    out.audio.volume = Math.max(0, Math.min(1, Number(out.audio.volume ?? .7)));
    out.audio.muted = out.audio.muted === true;
    // v6.3 livrait l'audio coupé par défaut (muet, volume 0) : on le réactive une fois pour les anciens brouillons.
    if (legacyAudio && out.audio.muted && out.audio.volume === 0) { out.audio.muted = false; out.audio.volume = .7; }
    out.schema = CONFIG_SCHEMA;
    const typing = out.audio.keyboardTyping;
    out.audio.keyboardTyping = (isObj(typing) && typing.mode === 'sequence' && Array.isArray(typing.onsets))
      ? { mode: 'sequence', duration: Math.max(0, Math.min(60, Number(typing.duration) || 0)), onsets: typing.onsets.slice(0, 400).map(Number).filter(n => Number.isFinite(n) && n >= 0 && n <= 60) }
      : (isObj(typing) && typing.mode === 'single' ? { mode: 'single' } : null);
    if (!['none','click','custom'].includes(out.audio.followSound)) out.audio.followSound = 'click';
    if (!['none','ding','custom'].includes(out.audio.bellSound)) out.audio.bellSound = 'ding';
    if (!['none','keyboard','custom'].includes(out.audio.keyboardSound)) out.audio.keyboardSound = 'keyboard';
    out.audio.keyboardCustomFile = String(out.audio.keyboardCustomFile || '');
    out.audio.keyboardCustomFileName = String(out.audio.keyboardCustomFileName || '');
    out.audio.followCustomFile = String(out.audio.followCustomFile || '');
    out.audio.followCustomFileName = String(out.audio.followCustomFileName || '');
    out.audio.bellCustomFile = String(out.audio.bellCustomFile || '');
    out.audio.bellCustomFileName = String(out.audio.bellCustomFileName || '');
    out.widget.customSizeEnabled = out.widget.customSizeEnabled === true;
    out.widget.uniformWidth = out.widget.uniformWidth === true;
    out.widget.uniformHeight = out.widget.uniformHeight === true;
    if (!['top-left','top-center','top-right','middle-left','center','middle-right','bottom-left','bottom-center','bottom-right'].includes(out.widget.placement)) out.widget.placement = 'center';
    out.widget.sceneScale = Math.max(.25, Math.min(2, Number(out.widget.sceneScale)||1));
    out.widget.buttonGap = Math.max(0, Number(out.widget.buttonGap ?? 30)||0);
    out.widget.frame = deepMerge(defaults.widget?.frame || {enabled:false,followContent:true,paddingX:36,paddingY:28,followMs:220,width:1600,height:760,backgroundColor:'#000000',backgroundOpacity:0,borderWidth:0,borderColor:'#FFFFFF',radius:32}, out.widget.frame || {});
    out.widget.frame.enabled = out.widget.frame.enabled === true;
    out.widget.frame.followContent = out.widget.frame.followContent !== false;
    out.widget.frame.paddingX = Math.max(0, Math.min(400, Number(out.widget.frame.paddingX ?? 36)||0));
    out.widget.frame.paddingY = Math.max(0, Math.min(400, Number(out.widget.frame.paddingY ?? 28)||0));
    out.widget.frame.followMs = Math.max(0, Math.min(1200, Number(out.widget.frame.followMs ?? 220)||0));
    out.widget.frame.width = Math.max(100, Math.min(3840, Number(out.widget.frame.width)||1600));
    out.widget.frame.height = Math.max(100, Math.min(2160, Number(out.widget.frame.height)||760));
    out.widget.frame.backgroundOpacity = Math.max(0, Math.min(1, Number(out.widget.frame.backgroundOpacity)||0));
    out.widget.frame.borderWidth = Math.max(0, Math.min(40, Number(out.widget.frame.borderWidth)||0));
    out.widget.frame.radius = Math.max(0, Math.min(300, Number(out.widget.frame.radius)||0));
    out.creator = deepMerge(defaults.creator || {}, out.creator || {});
    out.creator.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(out.creator.duration)||4.7));
    out.media = deepMerge(defaults.media || {}, out.media || {});
    out.media.enabled = out.media.enabled === true;
    out.media.source = String(out.media.source || '');
    out.media.fileName = String(out.media.fileName || '');
    out.media.type = out.media.type === 'video' ? 'video' : 'image';
    if (!['rectangle','square'].includes(out.media.format)) out.media.format = 'rectangle';
    if (!['fade','zoom','slideUp','none'].includes(out.media.animation)) out.media.animation = 'zoom';
    out.media.zoom = Math.max(1, Math.min(3, Number(out.media.zoom)||1));
    out.media.cropX = Math.max(0, Math.min(100, Number(out.media.cropX ?? 50)));
    out.media.cropY = Math.max(0, Math.min(100, Number(out.media.cropY ?? 50)));
    out.media.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(out.media.duration)||5));
    out.media.integrateGlobalTimer = true; // compatibilité anciennes configs : le média suit toujours le rotator
    out.media.videoLoop = out.media.videoLoop !== false;
    // Une bannière personnalisée est toujours muette, dans le Dashboard comme dans OBS.
    out.media.muted = true;
    out.media.volume = 0;
    out.creator.animation = deepMerge((defaults.creator || {}).animation || {enter:'zoom',success:'pulse'}, (out.creator || {}).animation || {});
    if (!['pulse','bounce','none'].includes(out.creator.animation.success)) out.creator.animation.success='pulse';
    if (!['slideUp','slideLeft','zoom','fade'].includes(out.creator.animation.enter)) out.creator.animation.enter='zoom';
    out.networks = (config?.networks || out.networks || []).map(net => {
      const def = defaults.networks.find(n=>n.id===net.id) || makeCustomNetwork(net.id || ('custom_'+Date.now().toString(36)), net.name || t('customNetwork'));
      const n = deepMerge(def, net);
      n.bell = deepMerge(def.bell || defaultBell(), net.bell || {});
      n.animation = deepMerge(def.animation || {enter:'slideUp',follow:'pulse'}, net.animation || {});
      if (!['pulse','bounce','none'].includes(n.animation.follow)) n.animation.follow = n.animation.follow === 'bounce' ? 'bounce' : n.animation.follow === 'none' ? 'none' : 'pulse';
      if (!['ring','bounce','pulse','none'].includes(n.bell.animation)) n.bell.animation = 'ring';
      n.subcategories = deepMerge(def.subcategories || defaultSubcats(), net.subcategories || {});
      n.subcategories.colors = deepMerge((def.subcategories||defaultSubcats()).colors || defaultSubcats().colors, (net.subcategories||{}).colors || {});
      n.duration = Math.max(MIN_ITEM_DURATION_SECONDS, Math.min(MAX_ITEM_DURATION_SECONDS, Number(n.duration) || MIN_ITEM_DURATION_SECONDS));
      n.pictogram = (window.LESAPAC_PICTOGRAMS||{})[n.pictogram] ? n.pictogram : ((window.LESAPAC_PICTOGRAMS||{})[n.id] ? n.id : 'generic');
      delete n.logo; delete n.logoFlat;
      n.colors = deepMerge({logoColor:'#FFFFFF',logoBoxBorder:n.colors?.cardBorder||'#303540',logoBoxBorderWidth:2,cardBorderWidth:1}, n.colors || {});
      n.colors.logoBoxBorderWidth = Math.max(0, Math.min(16, Number(n.colors.logoBoxBorderWidth ?? 2) || 0));
      n.colors.cardBorderWidth = Math.max(0, Math.min(16, Number(n.colors.cardBorderWidth ?? 1) || 0));
      if(!n.colors.logoBoxBorder) n.colors.logoBoxBorder = n.colors.cardBorder || '#303540';
      // Migration 2.4.1: replace the old mostly-purple Instagram preset with the new Instagram palette.
      if (n.id === 'instagram' && n.colors) {
        const oldInstagram = n.colors.buttonBackground === '#E1306C' && n.colors.logoBoxBackground === '#6D2DA8';
        if (oldInstagram) {
          n.colors.buttonBackground = '#0095F6';
          n.colors.buttonText = '#FFFFFF';
          n.colors.logoBoxBackground = '#E1306C';
          n.colors.cardBorder = '#F56040';
          n.colors.accent = '#E1306C';
        }
      }
      return n;
    });
    out.cursor = deepMerge(defaults.cursor || {}, out.cursor || {});
    out.cursor.size = Math.max(16, Math.min(140, Number(out.cursor.size) || 36));
    out.cursor.travelSeconds = Math.max(.1, Math.min(2, Number(out.cursor.travelSeconds) || .46));
    if (!GRAPHICS.cursorIds.includes(out.cursor.preset)) out.cursor.preset = 'windows11';
    out.cursor.enabled = out.cursor.enabled !== false;
    out.playback = deepMerge(defaults.playback || {}, out.playback || {});
    out.playback.loopEnabled = out.playback.loopEnabled !== false;
    out.playback.loopRestartSeconds = Math.max(1, Number(out.playback.loopRestartSeconds) || 600);
    out.font.weight = Math.max(100, Math.min(900, Number(out.font.weight) || 700));
    sanitizeStateColors(out);
    return out;
  }
  function applyDashboardDefaults(config){
    const out = clone(config);
    const durationMap = window.DASHBOARD_DEFAULT_DURATIONS || {};
    out.networks.forEach(n => { if (durationMap[n.id] != null) n.duration = Number(durationMap[n.id]); });
    out.creator.duration = Number(window.DASHBOARD_DEFAULT_CREATOR_DURATION ?? out.creator.duration);
    out.media.duration = Number(window.DASHBOARD_DEFAULT_MEDIA_DURATION ?? out.media.duration);
    out.playback.loopRestartSeconds = Number(window.DASHBOARD_DEFAULT_LOOP_SECONDS ?? out.playback.loopRestartSeconds);
    return out;
  }

  /* ================================================================
     3. Configuration : migration, assainissement, brouillon
     ================================================================ */
  // Anciens noms de dossiers (v6.3 et antérieures) -> nouvelle arborescence.
  const LEGACY_FOLDERS = { Logo: 'Images/Importees', Sound: 'Sons', Font: 'Polices', Media: 'Medias' };
  function migrateAssetPath(value) {
    if (typeof value !== 'string') return value;
    return value.replace(/^(?:\.\.\/)?(Logo|Sound|Font|Media)\//, (_, folder) => `${LEGACY_FOLDERS[folder]}/`);
  }
  function dashboardAssetUrl(value) {
    return typeof value === 'string' ? migrateAssetPath(value).replace(/^\.\.\//, '') : '';
  }
  function migrateLocalPaths(cfg) {
    if (!cfg || typeof cfg !== 'object') return cfg;
    // On ne réécrit une valeur que si c'est un chemin texte : jamais de clé « undefined » dans la configuration.
    const migrate = (obj, key) => { if (obj && typeof obj[key] === 'string') obj[key] = migrateAssetPath(obj[key]); };
    (cfg.networks || []).forEach(n => {
      migrate(n, 'bellCustomImage');
      (n.subcategories?.items || []).forEach(s => migrate(s, 'logo'));
    });
    migrate(cfg.font, 'customFile');
    ['followCustomFile', 'bellCustomFile', 'keyboardCustomFile'].forEach(k => migrate(cfg.audio, k));
    migrate(cfg.media, 'source');
    return cfg;
  }

  // Toute couleur est validée : elle finit dans des attributs style (Dashboard et widget).
  const HEX6 = /^#[0-9A-Fa-f]{6}$/;
  const colorOr = (value, fallback) => (HEX6.test(String(value || '')) ? String(value).toUpperCase() : fallback);
  function sanitizeStateColors(out) {
    out.font.color = colorOr(out.font.color, '#FFFFFF');
    out.font.family = String(out.font.family || 'Fredoka').replace(/[^\p{L}\p{N} _-]/gu, '').trim() || 'Fredoka';
    out.widget.backgroundColor = colorOr(out.widget.backgroundColor, '#000000');
    out.widget.frame.backgroundColor = colorOr(out.widget.frame.backgroundColor, '#000000');
    out.widget.frame.borderColor = colorOr(out.widget.frame.borderColor, '#FFFFFF');
    out.cursor.rippleColor = colorOr(out.cursor.rippleColor, '#FFFFFF');
    Object.keys(out.creator.colors || {}).forEach(k => { out.creator.colors[k] = colorOr(out.creator.colors[k], '#FFFFFF'); });
    out.networks.forEach(n => {
      Object.keys(n.colors || {}).forEach(k => { if (!/Width$/.test(k)) n.colors[k] = colorOr(n.colors[k], '#FFFFFF'); });
      n.bell.color = colorOr(n.bell.color, '#FFFFFF');
      n.bell.background = colorOr(n.bell.background, '#242A33');
      Object.keys(n.subcategories.colors || {}).forEach(k => { n.subcategories.colors[k] = colorOr(n.subcategories.colors[k], '#FFFFFF'); });
    });
  }

  function loadState() {
    // Deux copies du brouillon : le navigateur (localStorage) et Config/user-config.js (sur disque).
    // La plus récente (champ savedAt) l'emporte, ce qui évite de restaurer un vieux brouillon.
    let local = null;
    try { local = JSON.parse(localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY) || 'null'); } catch (_) {}
    const disk = window.LESAPAC_USER_CONFIG || null;
    const chosen = local && disk ? ((Number(local.savedAt) || 0) >= (Number(disk.savedAt) || 0) ? local : disk) : (local || disk);
    state = chosen ? normalizeState(migrateLocalPaths(clone(chosen))) : normalizeState(applyDashboardDefaults(defaults));
  }

  function persistDraftLocally() {
    state.savedAt = Date.now();
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_) { try { localStorage.removeItem(STORAGE_KEY); } catch (__) {} }
  }
  function queueDraftSave(delay = 450) {
    persistDraftLocally();
    clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => { void saveDraftToDisk(); }, delay);
  }
  function pictogramKey(net){
    const icons=window.LESAPAC_PICTOGRAMS||{};
    const requested=String(net?.pictogram||'').trim();
    if(requested && icons[requested]) return requested;
    if(net?.id && icons[net.id]) return net.id;
    return 'generic';
  }
  function pictogramMarkup(net, cls='pictogram-preview-svg'){
    const color=safeHex(net?.colors?.logoColor||'#FFFFFF');
    const svg=window.LESAPAC_PICTOGRAM_SVG?.(pictogramKey(net), cls, net?.name||'') || '';
    return `<span class="pictogram-color-wrap" style="color:${color}">${svg}</span>`;
  }
  function pictogramOptions(selected){
    const icons=window.LESAPAC_PICTOGRAMS||{};
    return Object.entries(icons).map(([key,def])=>`<option value="${esc(key)}" ${key===selected?'selected':''}>${esc(def.label||key)}</option>`).join('');
  }

  /* ================================================================
     4. Interface : rendu des panneaux
     ================================================================ */
  function applyI18n(){
    document.documentElement.lang=currentLang;
    document.title=t('dashboardTitle');
    $$('[data-i18n]').forEach(el=>{ const value=t(el.dataset.i18n); if(value) el.textContent=value; });
    $$('[data-i18n-option]').forEach(el=>{ const value=t(el.dataset.i18nOption); if(value) el.textContent=value; });
    $$('[data-lang]').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===currentLang));
  }
  function setLanguage(lang){
    if(!I18N[lang]) return;
    currentLang=lang; localStorage.setItem(LANG_KEY,lang); applyI18n();
    renderTiming(); populateGlobal(); renderCursor(); renderCursorGallery(); renderNetworks(); renderCreator(); renderMedia(); renderFooter(); refreshConnectionUi(); updateTypingInfo();
    $$('.panel-collapse-toggle').forEach(btn=>{const panel=btn.closest('.panel,.hero-panel');const collapsed=panel?.classList.contains('is-collapsed');btn.title=t(collapsed?'expandSection':'collapseSection');btn.setAttribute('aria-label',btn.title);});
  }
  function toast(message, error=false){
    const el=$('#toast'); el.textContent=message; el.classList.toggle('error',error); el.hidden=false;
    clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.hidden=true,4300);
  }
  function setStatus(text, kind=''){ const el=$('#saveStatus'); el.textContent=text; el.className=`status-pill ${kind}`.trim(); }
  function safeHex(value, fallback='#000000'){ const v=String(value||'').trim(); return /^#[0-9A-Fa-f]{6}$/.test(v) ? v.toUpperCase() : fallback; }
  function colorControl(label, value, field, prefix=''){ const hex=safeHex(value); return `<div class="field"><label>${esc(label)}</label><div class="color-control"><input type="color" value="${hex}" data-${prefix}color-field="${esc(field)}"><input type="text" maxlength="7" value="${hex}" data-${prefix}hex-field="${esc(field)}"></div></div>`; }
  const LOGO_PALETTE_PRESETS = {
    tiktok:{brand:['#FFFFFF','#111111','#25F4EE'],dark:['#25F4EE','#111111','#FE2C55'],light:['#111111','#FFFFFF','#25F4EE']},
    youtube:{brand:['#FFFFFF','#FF0033','#FF0033'],dark:['#FF0033','#111111','#FF0033'],light:['#FF0033','#FFFFFF','#FF0033']},
    instagram:{brand:['#FFFFFF','#E1306C','#F56040'],dark:['#FFFFFF','#1A1022','#E1306C'],light:['#E1306C','#FFFFFF','#F56040']},
    kick:{brand:['#0B1308','#53FC18','#53FC18'],dark:['#53FC18','#101810','#53FC18'],light:['#111111','#FFFFFF','#53FC18']},
    twitch:{brand:['#FFFFFF','#9146FF','#9146FF'],dark:['#9146FF','#18181B','#9146FF'],light:['#9146FF','#FFFFFF','#9146FF']},
    snapchat:{brand:['#111111','#FFFC00','#111111'],dark:['#FFFC00','#111111','#FFFC00'],light:['#111111','#FFFFFF','#FFFC00']},
    x:{brand:['#FFFFFF','#111111','#FFFFFF'],dark:['#FFFFFF','#000000','#444444'],light:['#111111','#FFFFFF','#111111']},
    threads:{brand:['#FFFFFF','#111111','#FFFFFF'],dark:['#FFFFFF','#000000','#444444'],light:['#111111','#FFFFFF','#111111']}
  };
  function logoPaletteSet(net){
    const accent=safeHex(net?.colors?.accent||'#00AEEF');
    return LOGO_PALETTE_PRESETS[net?.id] || {brand:['#FFFFFF','#111820',accent],dark:['#FFFFFF','#111111',accent],light:[accent,'#FFFFFF',accent]};
  }
  function logoPaletteButtons(net){
    const p=logoPaletteSet(net);
    const rows=[['brand','brandPalette'],['dark','darkPalette'],['light','lightPalette']];
    return rows.map(([id,label])=>{const c=p[id];return `<button type="button" class="logo-palette-btn" data-logo-preset="${id}"><span class="palette-dots"><i style="background:${c[0]}"></i><i style="background:${c[1]}"></i><i style="background:${c[2]}"></i></span><span>${esc(t(label))}</span></button>`}).join('');
  }
  function makeCustomNetwork(id, name=t('customNetwork')){
    return {
      id, name, enabled:true, duration:3.50, handle:t('placeholderHandle'), button:t('follow'), followed:t('followed'), pictogram:'generic', custom:true,
      subcategories:defaultSubcats(), bell:defaultBell(), layout:{buttonGap:Number(state?.widget?.buttonGap ?? defaults.widget?.buttonGap ?? 30)}, animation:{enter:'slideUp',follow:'pulse'},
      colors:{cardBackground:'#0E1117',cardBorder:'#303540',cardBorderWidth:1,text:'#FFFFFF',buttonBackground:'#00AEEF',buttonText:'#04131B',followedBackground:'#252A33',followedText:'#FFFFFF',accent:'#00AEEF',logoBoxBackground:'#111820',logoBoxBorder:'#00AEEF',logoColor:'#FFFFFF'}
    };
  }
  /* ---- Timers : durées de chaque élément + frise du cycle (calculs partagés avec le widget) ---- */
  function formatSeconds(seconds) {
    const s = Math.max(0, Number(seconds) || 0);
    if (s < 60) return `${s.toFixed(s < 10 ? 2 : 1)} s`;
    const minutes = Math.floor(s / 60), rest = Math.round(s - minutes * 60);
    return rest ? `${minutes} min ${rest} s` : `${minutes} min`;
  }
  function renderTimelineSummary(summary = TIMING.cycleSummary(state)) {
    const line = $('#loopHuman'), bar = $('#timelineBar');
    if (line) {
      if (!summary.loop) line.textContent = t('timelineNoLoop').replace('{shown}', formatSeconds(summary.shown));
      else {
        line.textContent = t('timelineSummary').replace('{shown}', formatSeconds(summary.shown)).replace('{pause}', formatSeconds(summary.pause)).replace('{period}', formatSeconds(summary.period))
          + (summary.requested < summary.period - 0.01 ? ` ${t('timelineAdjusted').replace('{requested}', formatSeconds(summary.requested))}` : '');
      }
    }
    const example = $('#timersExample');
    if (example) {
      example.textContent = summary.items.length
        ? t(summary.loop ? 'timersExample' : 'timersExampleNoLoop').replace(/{count}/g, String(summary.items.length)).replace(/{shown}/g, formatSeconds(summary.shown)).replace('{pause}', formatSeconds(summary.pause)).replace('{period}', formatSeconds(summary.period))
        : t('timelineEmpty');
    }
    if (!bar) return;
    if (!summary.items.length) { bar.innerHTML = `<span class="timeline-empty">${esc(t('timelineEmpty'))}</span>`; return; }
    const label = item => (item.kind === 'network' ? item.name : item.kind === 'creator' ? t('creatorCode') : t('mediaTimelineName'));
    bar.innerHTML = summary.items.map(item => `<span class="timeline-seg" style="flex:${item.effective};--seg:${safeHex(item.color, '#00AEEF')}" title="${esc(label(item))} · ${esc(formatSeconds(item.effective))}"><i>${esc(label(item))}</i></span>`).join('')
      + (summary.loop && summary.pause > 0.05 ? `<span class="timeline-seg pause" style="flex:${Math.min(summary.pause, summary.shown * 1.2)}" title="${esc(t('timelinePauseLabel'))} · ${esc(formatSeconds(summary.pause))}"><i>${esc(t('timelinePauseLabel'))}</i></span>` : '');
  }
  const updateLoopHuman = () => renderTimelineSummary();

  function renderTiming() {
    const grid = $('#timingGrid');
    const summary = TIMING.cycleSummary(state);
    const label = item => (item.kind === 'network' ? item.name : item.kind === 'creator' ? t('creatorCode') : t('mediaTimelineName'));
    grid.innerHTML = `<div class="timing-heading">${esc(t('displayDurationsHeading'))}<small>${esc(t('networkMinDurationHelp'))}</small></div>`
      + summary.items.map(item => `<div class="timing-item"><label>${esc(label(item))}</label><div class="inline-number"><input type="number" min="${TIMING.MIN_ITEM_SECONDS}" max="${TIMING.MAX_ITEM_SECONDS}" step="0.05" value="${item.configured.toFixed(2)}" data-timing-id="${esc(item.id)}"><span>${esc(t('seconds'))}</span></div>${item.effective > item.configured + 0.05 ? `<small class="timing-note">${esc(t('effectiveDuration').replace('{seconds}', item.effective.toFixed(2)))}</small>` : ''}</div>`).join('');
    $('#loopSeconds').value = state.playback.loopRestartSeconds;
    renderTimelineSummary(summary);
  }
  function animationOptions(net){
    const enter=[['slideUp','enterSlideUp'],['slideLeft','enterSlideLeft'],['zoom','enterZoom'],['fade','enterFade']];
    const follow=[['pulse','animPulse'],['bounce','animBounce'],['none','animNone']];
    return {
      enter: enter.map(([v,k])=>`<option value="${v}" ${net.animation?.enter===v?'selected':''}>${esc(t(k))}</option>`).join(''),
      follow: follow.map(([v,k])=>`<option value="${v}" ${net.animation?.follow===v?'selected':''}>${esc(t(k))}</option>`).join('')
    };
  }
  function creatorAnimationOptions(creator){
    const enter=[['slideUp','enterSlideUp'],['slideLeft','enterSlideLeft'],['zoom','enterZoom'],['fade','enterFade']];
    const success=[['pulse','animPulse'],['bounce','animBounce'],['none','animNone']];
    return {
      enter: enter.map(([v,k])=>`<option value="${v}" ${creator.animation?.enter===v?'selected':''}>${esc(t(k))}</option>`).join(''),
      success: success.map(([v,k])=>`<option value="${v}" ${creator.animation?.success===v?'selected':''}>${esc(t(k))}</option>`).join('')
    };
  }
  function bellPreview(net){
    if(net.bell?.customImage) return `<img src="${esc(dashboardAssetUrl(net.bell.customImage))}" alt="">`;
    return bellSvg[net.bell?.style] || bellSvg.flat;
  }
  function networkCard(net, index){
    const anim=animationOptions(net);
    const subItems=(net.subcategories?.items||[]).map((s,i)=>`<div class="subcat-row" data-sub-row="${i}">
      <div class="subcat-thumb">${s.logo?`<img src="${esc(dashboardAssetUrl(s.logo))}" alt="">`:'+'}</div>
      <input type="text" value="${esc(s.text)}" placeholder="${esc(t('subcategoryText'))}" data-sub-index="${i}" data-sub-field="text">
      <input type="file" accept=".png,.jpg,.jpeg,image/png,image/jpeg" data-sub-index="${i}" data-sub-logo>
      <button class="mini-btn danger" type="button" data-remove-sub="${i}">${esc(t('delete'))}</button>
    </div>`).join('');
    const isOpen=openEditors.has(net.id);
    return `<section class="network-editor ${isOpen?'open':''}" data-network-id="${esc(net.id)}">
      <div class="network-summary">
        <div class="editor-logo">${pictogramMarkup(net,'editor-pictogram-svg')}</div>
        <div class="editor-title"><strong>${esc(net.name)}</strong><span>${esc(net.handle)} · ${Number(net.duration).toFixed(2)} ${esc(t('seconds'))}</span></div>
        <div class="editor-summary-actions">
          <button class="move-btn" type="button" data-move="up" title="${esc(t('moveUp'))}">↑</button>
          <button class="move-btn" type="button" data-move="down" title="${esc(t('moveDown'))}">↓</button>
          <label class="switch-line compact preview-lock-line"><input type="checkbox" data-preview-lock ${previewLock?.type==='network'&&previewLock.id===net.id?'checked':''}><span class="switch"></span><span>${esc(t('lockPreview'))}</span></label>
          <label class="switch-line compact"><input type="checkbox" data-enabled ${net.enabled!==false?'checked':''}><span class="switch"></span><span>${esc(t('show'))}</span></label>
          <button class="mini-btn primary-lite" type="button" data-edit-network>${isOpen?esc(t('close')):esc(t('modify'))}</button>
          <button class="mini-btn" type="button" data-reset-network>${esc(t('reset'))}</button>
          ${net.custom?`<button class="mini-btn danger" type="button" data-delete-network>${esc(t('delete'))}</button>`:''}
        </div>
      </div>
      <div class="network-body">
        <div class="section-label"><strong>${esc(t('content'))}</strong><span>${esc(t('contentHelp'))}</span></div>
        <div class="form-grid cols-3">
          <div class="field"><label>${esc(t('networkName'))}</label><input type="text" value="${esc(net.name)}" data-field="name"></div>
          <div class="field"><label>${esc(t('mainText'))}</label><input type="text" value="${esc(net.handle)}" data-field="handle"></div>
          <div class="field"><label>${esc(t('duration'))}</label><div class="unit-input"><input type="number" min="${MIN_ITEM_DURATION_SECONDS}" max="${MAX_ITEM_DURATION_SECONDS}" step="0.05" value="${Number(net.duration).toFixed(2)}" data-field="duration"><span>${esc(t('seconds'))}</span></div><small>${esc(t('networkMinDurationHelp'))}</small></div>
          <div class="field"><label>${esc(t('buttonText'))}</label><input type="text" value="${esc(net.button)}" data-field="button"></div>
          <div class="field"><label>${esc(t('followedText'))}</label><input type="text" value="${esc(net.followed)}" data-field="followed"></div>
          <div class="field"><label>${esc(t('buttonGap'))}</label><div class="unit-input"><input type="number" min="0" max="400" step="1" value="${Number(net.layout?.buttonGap??30)}" data-field="buttonGap"><span>px</span></div></div>
        </div>
        <div class="separator"></div>
        <div class="section-label"><strong>${esc(t('pictogramSection'))}</strong><span>${esc(t('pictogramSectionHelp'))}</span></div>
        <div class="pictogram-design-panel" style="--logo-preview-bg:${safeHex(net.colors.logoBoxBackground)};--logo-preview-border:${safeHex(net.colors.logoBoxBorder||net.colors.cardBorder)};--logo-preview-border-width:${Math.max(0,Math.min(16,Number(net.colors.logoBoxBorderWidth ?? 2)||0))}px">
          <div class="pictogram-preview-large">${pictogramMarkup(net,'pictogram-preview-svg')}</div>
          <div class="pictogram-design-main">
            <div class="field"><label>${esc(t('pictogram'))}</label><select data-field="pictogram">${pictogramOptions(pictogramKey(net))}</select><small>${esc(t('pictogramHelp'))}</small></div>
          </div>
        </div>
        <div class="logo-palette-controls">
          ${colorControl(t('pictogramColor'),net.colors.logoColor||'#FFFFFF','logoColor')}
          ${colorControl(t('pictogramBackground'),net.colors.logoBoxBackground,'logoBoxBackground')}
          ${colorControl(t('pictogramBorder'),net.colors.logoBoxBorder||net.colors.cardBorder,'logoBoxBorder')}
          <div class="field"><label>${esc(t('pictogramBorderWidth'))}</label><div class="unit-input"><input type="number" min="0" max="16" step="0.5" value="${Number(net.colors.logoBoxBorderWidth ?? 2)}" data-logo-border-width><span>px</span></div><small>${esc(t('pictogramBorderWidthHelp'))}</small></div>
          <div class="field logo-quick-palettes"><label>${esc(t('quickPictogramPalettes'))}</label><div class="logo-palette-list">${logoPaletteButtons(net)}</div></div>
        </div>
        <div class="separator"></div>
        <div class="section-label"><strong>${esc(t('animations'))}</strong><span>${esc(t('animationsHelp'))}</span></div>
        <div class="form-grid cols-2">
          <div class="field"><label>${esc(t('enterAnimation'))}</label><select data-field="enterAnimation">${anim.enter}</select></div>
          <div class="field"><label>${esc(t('followedAnimation'))}</label><select data-field="followAnimation">${anim.follow}</select></div>
        </div>
        <div class="separator"></div>
        <div class="section-label"><strong>${esc(t('bell'))}</strong><span>${esc(t('bellHelp'))}</span></div>
        <div class="bell-box">
          <div class="form-grid cols-3">
            <div class="field"><label class="switch-line"><input type="checkbox" data-bell-enabled ${net.bell?.enabled?'checked':''}><span class="switch"></span><span>${esc(t('enableBell'))}</span></label></div>
            <div class="field"><label>${esc(t('bellStyle'))}</label><select data-bell-field="style">${Object.keys(BELL_STYLES).map(v=>`<option value="${v}" ${net.bell?.style===v?'selected':''}>${esc(BELL_STYLES[v][currentLang]||BELL_STYLES[v].fr)}</option>`).join('')}</select></div>
            <div class="field"><label>${esc(t('bellAnimation'))}</label><select data-bell-field="animation">${Object.keys(BELL_ANIMATIONS).map(v=>`<option value="${v}" ${net.bell?.animation===v?'selected':''}>${esc(BELL_ANIMATIONS[v][currentLang]||BELL_ANIMATIONS[v].fr)}</option>`).join('')}</select></div>
            ${colorControl(t('bellColor'),net.bell?.color||'#FFFFFF','color','bell-')}
            ${colorControl(t('bellBackground'),net.bell?.background||'#242A33','background','bell-')}
            <div class="field"><label>${esc(t('customBell'))}</label><input type="file" accept="image/png,image/webp,image/svg+xml" data-bell-file><small>${esc(t('customBellHelp'))}</small></div>
          </div>
          <div class="bell-preview" style="color:${safeHex(net.bell?.color,'#FFFFFF')};background:${safeHex(net.bell?.background,'#242A33')}">${bellPreview(net)}</div>
        </div>
        <div class="separator"></div>
        <div class="section-label"><strong>${esc(t('colors'))}</strong><span>${esc(t('colorsHelp'))}</span></div>
        <div class="color-grid">
          ${colorControl(t('cardBackground'),net.colors.cardBackground,'cardBackground')}
          ${colorControl(t('border'),net.colors.cardBorder,'cardBorder')}
          <div class="field"><label>${esc(t('panelBorderWidth'))}</label><div class="unit-input"><input type="number" min="0" max="16" step="0.5" value="${Number(net.colors.cardBorderWidth ?? 1)}" data-panel-border-width><span>px</span></div><small>${esc(t('panelBorderWidthHelp'))}</small></div>
          ${colorControl(t('mainTextColor'),net.colors.text,'text')}
          ${colorControl(t('buttonColor'),net.colors.buttonBackground,'buttonBackground')}
          ${colorControl(t('buttonTextColor'),net.colors.buttonText,'buttonText')}
          ${colorControl(t('followedColor'),net.colors.followedBackground,'followedBackground')}
          ${colorControl(t('followedTextColor'),net.colors.followedText,'followedText')}
          ${colorControl(t('accent'),net.colors.accent,'accent')}
        </div>
        <div class="separator"></div>
        <div class="section-label"><strong>${esc(t('subcategories'))}</strong><label class="switch-line compact"><input type="checkbox" data-sub-enabled ${net.subcategories?.enabled?'checked':''}><span class="switch"></span><span>${esc(t('enable'))}</span></label></div>
        <div class="color-grid">
          ${colorControl(t('subBg'),net.subcategories?.colors?.background||'#171C24','background','sub-')}
          ${colorControl(t('subBorder'),net.subcategories?.colors?.border||'#313946','border','sub-')}
          ${colorControl(t('subText'),net.subcategories?.colors?.text||'#FFFFFF','text','sub-')}
        </div>
        <div class="subcat-list" style="margin-top:12px">${subItems || `<small style="color:var(--muted)">${esc(t('noSubcategories'))}</small>`}</div>
        <button class="mini-btn" type="button" data-add-sub style="margin-top:10px">${esc(t('addSubcategory'))}</button>
      </div>
    </section>`;
  }
  function renderNetworks(){
    const visible=hideDisabledNetworks?state.networks.filter(n=>n.enabled!==false):state.networks;
    const root=$('#networkEditors');
    root.innerHTML=visible.length?visible.map(networkCard).join(''):`<div class="network-empty-state"><strong>${esc(t('noVisibleNetworks'))}</strong><span>${esc(t('noVisibleNetworksHelp'))}</span></div>`;
    const toggle=$('#hideDisabledNetworks');if(toggle)toggle.checked=hideDisabledNetworks;
    const hiddenCount=state.networks.filter(n=>n.enabled===false).length,notice=$('#hiddenNetworksNotice');
    if(notice){notice.hidden=!(hideDisabledNetworks&&hiddenCount>0);notice.textContent=t('hiddenNetworksCount').replace('{count}',String(hiddenCount));}
  }
  function renderCreator(){
    const c=state.creator, col=c.colors, anim=creatorAnimationOptions(c);
    c.animation=c.animation||{enter:'zoom',success:'pulse'};
    $('#creatorEnabled').checked=c.enabled!==false; $('#creatorPreviewLock').checked=previewLock?.type==='creator';
    $('#creatorPanel h2').textContent=c.code || 'SAPAC';
    $('#creatorEditor').innerHTML=`<div class="form-grid cols-2">
      <div class="field"><label>${esc(t('creatorDuration'))}</label><div class="unit-input"><input id="creatorDuration" type="number" min="3.5" max="30" step="0.05" value="${Number(c.duration).toFixed(2)}"><span>${esc(t('seconds'))}</span></div></div>
      <div class="field"><label>${esc(t('creatorValue'))}</label><input id="creatorCode" type="text" value="${esc(c.code)}"></div>
      <div class="field span-2"><label>${esc(t('title'))}</label><input id="creatorTitle" type="text" value="${esc(c.title)}"></div>
      <div class="field span-2"><label>${esc(t('description'))}</label><textarea id="creatorDescription">${esc(c.description)}</textarea></div>
      <div class="field"><label>${esc(t('buttonText'))}</label><input id="creatorButton" type="text" value="${esc(c.button)}"></div>
      <div class="field"><label>${esc(t('prefixResult'))}</label><input id="creatorPrefix" type="text" value="${esc(c.resultPrefix)}"></div>
      <div class="field"><label>${esc(t('beforeValidation'))}</label><input id="creatorBefore" type="text" value="${esc(c.footerBefore)}"></div>
      <div class="field"><label>${esc(t('afterValidation'))}</label><input id="creatorAfter" type="text" value="${esc(c.footerAfter)}"></div>
    </div>
    <div class="separator"></div>
    <div class="section-label"><strong>${esc(t('animations'))}</strong><span>${esc(t('animationsHelp'))}</span></div>
    <div class="form-grid cols-2">
      <div class="field"><label>${esc(t('enterAnimation'))}</label><select id="creatorEnterAnimation">${anim.enter}</select></div>
      <div class="field"><label>${esc(t('followedAnimation'))}</label><select id="creatorSuccessAnimation">${anim.success}</select></div>
    </div>
    <div class="separator"></div>
    <div class="section-label"><strong>${esc(t('creatorColors'))}</strong><span>${esc(t('creatorColorsHelp'))}</span></div>
    <div class="color-grid" id="creatorColors">
      ${colorControl(t('border'),col.outerBorder,'outerBorder')}
      ${colorControl(t('panel'),col.panelBackground,'panelBackground')}
      ${colorControl(t('panelFooter'),col.footerBackground,'footerBackground')}
      ${colorControl(t('title'),col.title,'title')}
      ${colorControl(t('description'),col.description,'description')}
      ${colorControl(t('input'),col.inputBackground,'inputBackground')}
      ${colorControl(t('inputText'),col.inputText,'inputText')}
      ${colorControl(t('buttonColor'),col.buttonBackground,'buttonBackground')}
      ${colorControl(t('buttonTextColor'),col.buttonText,'buttonText')}
      ${colorControl(t('accent'),col.accent,'accent')}
      ${colorControl(t('resultText'),col.resultText,'resultText')}
      ${colorControl(t('thanksText'),col.thanksText,'thanksText')}
    </div>`;
    bindCreatorEditor();
  }
  function mediaFrameDimensions(m=state.media){
    return m?.format==='square'?{w:620,h:620}:{w:960,h:540};
  }
  function mediaPreviewMarkup(m=state.media){
    if(!m?.source)return `<div class="media-preview-empty">${esc(t('mediaNoFile'))}</div>`;
    const d=mediaFrameDimensions(m),cropX=Math.max(0,Math.min(100,Number(m.cropX??50))),cropY=Math.max(0,Math.min(100,Number(m.cropY??50))),zoom=Math.max(1,Number(m.zoom)||1);
    const pw=Math.min(480,d.w*.5),ph=Math.min(300,d.h*.5);
    const panX=((50-cropX)/50)*((zoom-1)*pw/2),panY=((50-cropY)/50)*((zoom-1)*ph/2);
    const style=`width:${pw}px;height:${ph}px;border-radius:14px`;
    const mediaStyle=`object-fit:cover;object-position:${cropX}% ${cropY}%;transform:translate3d(${panX.toFixed(2)}px,${panY.toFixed(2)}px,0) scale(${zoom});transform-origin:center center`;
    const body=m.type==='video'?`<video src="${esc(dashboardAssetUrl(m.source))}" style="${mediaStyle}" muted loop playsinline preload="metadata"></video>`:`<img src="${esc(m.source)}" style="${mediaStyle}" alt="">`;
    return `<div class="media-preview-frame" style="${style}">${body}</div>`;
  }
  function renderMedia(){
    const m=state.media||(state.media=clone(defaults.media));
    m.integrateGlobalTimer=true;
    $('#mediaEnabled').checked=m.enabled===true; $('#mediaPreviewLock').checked=previewLock?.type==='media';
    const d=mediaFrameDimensions(m);
    $('#mediaEditor').innerHTML=`
      <div class="media-import-box">
        <div class="media-file-head"><strong>${esc(t('mediaFile'))}</strong><span class="asset-folder-tag">Media/</span></div>
        <div class="form-grid cols-2">
          <div class="field span-2"><label>${esc(t('mediaBrowse'))}</label><input id="mediaFileInput" type="file" accept="image/png,image/jpeg,video/mp4,.png,.jpg,.jpeg,.mp4"><small>${esc(t('mediaFileHelp'))}</small><div class="media-max-note">${esc(t('mediaMaxVideo'))}</div><div class="media-path">${m.source?`${esc(t('mediaPath'))}: ${esc(m.source)}`:esc(t('mediaNoFile'))}</div></div>
          <div class="field"><label>${esc(t('mediaFormat'))}</label><select id="mediaFormat"><option value="rectangle" ${m.format==='rectangle'?'selected':''}>${esc(t('mediaRectangle'))}</option><option value="square" ${m.format==='square'?'selected':''}>${esc(t('mediaSquare'))}</option></select></div>
          <div class="field"><label>${esc(t('mediaAnimation'))}</label><select id="mediaAnimation"><option value="zoom" ${m.animation==='zoom'?'selected':''}>${esc(t('mediaAnimationZoom'))}</option><option value="fade" ${m.animation==='fade'?'selected':''}>${esc(t('mediaAnimationFade'))}</option><option value="slideUp" ${m.animation==='slideUp'?'selected':''}>${esc(t('mediaAnimationSlide'))}</option><option value="none" ${m.animation==='none'?'selected':''}>${esc(t('mediaAnimationNone'))}</option></select></div>
          <div class="field span-2"><label>${esc(t('mediaZoom'))}</label><div class="media-range-line"><input id="mediaZoom" type="range" min="100" max="300" step="1" value="${Math.round((Number(m.zoom)||1)*100)}"><output id="mediaZoomOut">${Math.round((Number(m.zoom)||1)*100)}%</output></div></div>
          <div class="field"><label>${esc(t('mediaCropX'))}</label><div class="media-range-line"><input id="mediaCropX" type="range" min="0" max="100" step="1" value="${Number(m.cropX??50)}"><output id="mediaCropXOut">${Number(m.cropX??50)}%</output></div></div>
          <div class="field"><label>${esc(t('mediaCropY'))}</label><div class="media-range-line"><input id="mediaCropY" type="range" min="0" max="100" step="1" value="${Number(m.cropY??50)}"><output id="mediaCropYOut">${Number(m.cropY??50)}%</output></div></div>
          <div class="field span-2"><small>${esc(t('mediaCropHelp'))}</small></div>
        </div>
        <div class="section-label" style="margin-top:18px"><strong>${esc(t('mediaPreview'))}</strong><span>${d.w} × ${d.h} px</span></div>
        <div class="media-editor-preview" id="mediaEditorPreview">${mediaPreviewMarkup(m)}</div>
        <div class="media-preview-actions"><button class="btn ghost" id="testMediaBtn" type="button">${esc(t('mediaTest'))}</button><button class="btn danger" id="removeMediaBtn" type="button" ${m.source?'':'disabled'}>${esc(t('mediaRemove'))}</button></div>
      </div>
      <div class="media-silent-note">${esc(t('mediaAlwaysMuted'))}</div>
      <div class="separator"></div>
      <div class="section-label"><strong>${esc(t('mediaTimer'))}</strong><span>${esc(t('mediaAlwaysGlobal'))}</span></div>
      <div class="media-timer-box"><div class="form-grid cols-2">
        <div class="field"><label>${esc(t('mediaDuration'))}</label><div class="unit-input"><input id="mediaDuration" type="number" min="3.5" max="30" step="0.1" value="${Number(m.duration).toFixed(1)}"><span>${esc(t('seconds'))}</span></div><small>${esc(t('mediaDurationTopHelp'))}</small></div>
        <div class="field"><label class="switch-line"><input id="mediaVideoLoop" type="checkbox" ${m.videoLoop?'checked':''} ${m.type==='video'?'':'disabled'}><span class="switch"></span><span>${esc(t('mediaVideoLoop'))}</span></label></div>
      </div></div>`;
    m.muted=true; m.volume=0;
    const updatePreview=()=>{const host=$('#mediaEditorPreview');if(host)host.innerHTML=mediaPreviewMarkup(m);};
    $('#mediaFormat')?.addEventListener('change',e=>{m.format=e.target.value;updatePreview();schedulePreview();});
    $('#mediaAnimation')?.addEventListener('change',e=>{m.animation=e.target.value;schedulePreview();});
    $('#mediaZoom')?.addEventListener('input',e=>{m.zoom=Number(e.target.value)/100;$('#mediaZoomOut').textContent=`${e.target.value}%`;updatePreview();schedulePreview();});
    $('#mediaCropX')?.addEventListener('input',e=>{m.cropX=Number(e.target.value);$('#mediaCropXOut').textContent=`${e.target.value}%`;updatePreview();schedulePreview();});
    $('#mediaCropY')?.addEventListener('input',e=>{m.cropY=Number(e.target.value);$('#mediaCropYOut').textContent=`${e.target.value}%`;updatePreview();schedulePreview();});
    $('#mediaDuration')?.addEventListener('input',e=>{m.duration=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,Number(e.target.value)||MIN_ITEM_DURATION_SECONDS));const quick=$('[data-timing-id="media"]');if(quick)quick.value=Number(m.duration).toFixed(2);schedulePreview();});
    $('#mediaVideoLoop')?.addEventListener('change',e=>{m.videoLoop=e.target.checked;schedulePreview();});
    $('#testMediaBtn')?.addEventListener('click',()=>{if(!m.source){toast(t('mediaNoFile'),true);return;}schedulePreview(0);setTimeout(()=>$('#previewFrame').contentWindow?.postMessage({type:'LESAPAC_TEST_MEDIA'},'*'),120);});
    $('#removeMediaBtn')?.addEventListener('click',()=>{m.source='';m.fileName='';m.type='image';m.enabled=false;$('#mediaEnabled').checked=false;renderMedia();renderTiming();schedulePreview();});
    $('#mediaFileInput')?.addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{m.source=await copyAssetToProject(file,'media');m.fileName=file.name;m.type=fileExt(file)==='mp4'?'video':'image';m.enabled=true;m.integrateGlobalTimer=true;$('#mediaEnabled').checked=true;renderMedia();renderTiming();schedulePreview();}catch(err){if(err?.message!=='cancelled')toast(t(err?.message||'invalidMediaFormat'),true);}finally{e.target.value='';}});
  }
  // Pied de page : uniquement la chaîne Twitch, cliquable.
  const FOOTER_LINK = { id: 'twitch', name: 'Twitch', handle: 'LeSapac', url: 'https://www.twitch.tv/lesapac' };
  function renderFooter() {
    const base = defaults.networks?.find(n => n.id === FOOTER_LINK.id) || { id: FOOTER_LINK.id, name: FOOTER_LINK.name, pictogram: FOOTER_LINK.id, colors: { logoColor: '#FFFFFF' } };
    $('#footerNetworkList').innerHTML = `<a class="footer-chip" href="${FOOTER_LINK.url}" target="_blank" rel="noopener noreferrer" title="${esc(FOOTER_LINK.url)}">${pictogramMarkup(base, 'footer-pictogram-svg')}<span>${esc(FOOTER_LINK.name)} · ${esc(FOOTER_LINK.handle)}</span></a>`;
    $('.footer-creator strong').textContent = 'Code créateur : SAPAC';
  }
  function cursorPreviewHtml(){ if(state.cursor.customImage) return `<img src="${esc(state.cursor.customImage)}" alt="">`; return cursorSvg[state.cursor.preset] || cursorSvg.windows11; }

  /* ---- Fenêtre de confirmation (remplace les boîtes natives confirm()) ---- */
  function askConfirm({ title, text, confirmLabel, cancelLabel = t('cancel'), danger = false }) {
    return new Promise(resolve => {
      const modal = $('#confirmModal'), ok = $('#confirmOkBtn'), no = $('#confirmCancelBtn');
      $('#confirmTitle').textContent = title;
      $('#confirmText').textContent = text;
      ok.textContent = confirmLabel;
      no.textContent = cancelLabel;
      ok.className = `btn ${danger ? 'danger' : 'primary'}`;
      $('#confirmIcon').className = `modal-icon ${danger ? 'danger' : 'warn'}`;
      const close = value => { modal.hidden = true; ok.onclick = no.onclick = modal.onclick = null; resolve(value); };
      ok.onclick = () => close(true);
      no.onclick = () => close(false);
      modal.onclick = e => { if (e.target === modal) close(false); };
      modal.hidden = false;
      no.focus();
    });
  }

  /* ================================================================
     5. Médias importés (dossiers du projet)
     ----------------------------------------------------------------
     Images/Importees : logos de sous-catégories (PNG 512 px)   Medias : bannières image / vidéo
     Sons             : MP3 personnalisés                        Polices : polices personnalisées
     Backup           : sauvegardes JSON                         Config  : brouillon + connexion
     ================================================================ */
  const ASSET_FOLDERS = { logo: 'Images/Importees', sound: 'Sons', font: 'Polices', media: 'Medias' };
  const BACKUP_FOLDER = 'Backup';
  function fileExt(file){ return String(file?.name||'').split('.').pop().toLowerCase(); }
  function cleanAssetName(name){
    const raw=String(name||'asset').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    const parts=raw.split('.'); const ext=parts.length>1?parts.pop().toLowerCase():'';
    let base=parts.join('.').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-+|-+$/g,'')||'asset';
    return ext?`${base}.${ext}`:base;
  }
  async function imageDimensions(file){
    if('createImageBitmap' in window){const bmp=await createImageBitmap(file);const d={width:bmp.width,height:bmp.height};bmp.close?.();return d;}
    return await new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const d={width:img.naturalWidth,height:img.naturalHeight};URL.revokeObjectURL(url);resolve(d)};img.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('image'))};img.src=url;});
  }
  async function normalizeLogoFile(file){
    const canvas=document.createElement('canvas');canvas.width=512;canvas.height=512;
    const ctx=canvas.getContext('2d',{alpha:true});ctx.clearRect(0,0,512,512);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    let w=0,h=0,source=null,revoke='';
    try{
      if('createImageBitmap' in window){source=await createImageBitmap(file);w=source.width;h=source.height;}
      else{source=await new Promise((resolve,reject)=>{const u=URL.createObjectURL(file);revoke=u;const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=u;});w=source.naturalWidth;h=source.naturalHeight;}
      if(!w||!h)throw new Error('image');
      const scale=Math.min(512/w,512/h),dw=Math.max(1,Math.round(w*scale)),dh=Math.max(1,Math.round(h*scale)),dx=Math.round((512-dw)/2),dy=Math.round((512-dh)/2);
      ctx.drawImage(source,dx,dy,dw,dh);
    } finally { if(source?.close)source.close();if(revoke)URL.revokeObjectURL(revoke); }
    const blob=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('image')),'image/png'));
    const cleaned=cleanAssetName(file.name).replace(/\.[^.]+$/,'')||'logo';
    return {blob,name:`${cleaned}-512.png`};
  }
  async function audioDuration(file){
    return await new Promise((resolve,reject)=>{const url=URL.createObjectURL(file),a=document.createElement('audio');a.preload='metadata';a.onloadedmetadata=()=>{const d=Number(a.duration)||0;URL.revokeObjectURL(url);resolve(d)};a.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('audio'))};a.src=url;});
  }
  async function validateAssetFile(file,type,kind=''){
    const ext=fileExt(file);
    if(type==='logo'){
      if(!['png','jpg','jpeg'].includes(ext))throw new Error('invalidLogoFormat');
      if(file.size>10*1024*1024)throw new Error('imageTooHeavy');
    } else if(type==='sound'){
      if(ext!=='mp3')throw new Error('invalidSoundFormat');
      if(file.size>2*1024*1024)throw new Error('soundTooHeavy');
      const duration=await audioDuration(file);
      // Un MP3 de clavier complet (plusieurs touches) peut durer plusieurs secondes : c'est voulu.
      const maxSeconds=kind==='keyboard'?12:2;
      if(duration>maxSeconds&&!await askConfirm({title:t('soundLongTitle'),text:t('soundLongText').replace('{duration}',duration.toFixed(2)),confirmLabel:t('soundLongUse'),cancelLabel:t('soundLongOther')}))throw new Error('cancelled');
    } else if(type==='font'){
      if(!['woff2','woff','ttf','otf'].includes(ext))throw new Error('invalidFontFormat');
      if(file.size>8*1024*1024)throw new Error('fontTooHeavy');
    } else if(type==='media'){
      if(!['png','jpg','jpeg','mp4'].includes(ext))throw new Error('invalidMediaFormat');
      const limit=ext==='mp4'?100*1024*1024:20*1024*1024;
      if(file.size>limit)throw new Error('mediaTooHeavy');
    }
  }
  async function ensureAssetConnection() {
    if (folderHandle && await permissionState(folderHandle, true) === 'granted') return true;
    toast(t('assetConnectRequired'), true);
    await ensureProjectConnection({ allowPicker: true }); // ouvre la fenêtre de connexion si nécessaire
    return !!folderHandle;
  }
  async function copyAssetToProject(file, type, targetName = '', { validated = false } = {}) {
    if (!file) return '';
    if (!await ensureAssetConnection()) throw new Error('cancelled');
    if (!validated) await validateAssetFile(file, type);
    const folder = ASSET_FOLDERS[type];
    let payload = file, safeName = targetName || cleanAssetName(file.name);
    if (type === 'logo') { const normalized = await normalizeLogoFile(file); payload = normalized.blob; safeName = normalized.name; }
    await writeFileAt(`${folder}/${safeName}`, payload);
    toast(type === 'logo' ? t('logoConverted').replace('{file}', safeName) : type === 'media' ? t('mediaCopied') : t('assetCopied').replace('{folder}', folder));
    return `${folder}/${safeName}`;
  }
  function showAssetRules() { $('#assetRulesModal').hidden = false; }

  /* ================================================================
     6. Audio du Dashboard : boutons « Tester » + analyse d'un son de frappe complet
     (le moteur est le même que celui du widget : JavaScript/widget/audio.js)
     ================================================================ */
  const testEngine = window.LesapacAudio.create();
  const SOUND_DEFAULT_KEY = { follow: 'click', bell: 'ding', keyboard: 'keyboard' };

  function soundSource(target) {
    const cfg = state.audio || {};
    const choice = target === 'follow' ? cfg.followSound : target === 'keyboard' ? cfg.keyboardSound : cfg.bellSound;
    if (choice === 'none') return '';
    if (choice === 'custom') return dashboardAssetUrl(String(cfg[`${target}CustomFile`] || ''));
    return DEFAULT_SOUNDS[SOUND_DEFAULT_KEY[target]] || '';
  }
  function stopAudioTest() { testEngine.stopAll(); }
  function playAudioTest(target = 'bell') {
    const cfg = state.audio || {};
    const choice = target === 'follow' ? cfg.followSound : target === 'keyboard' ? cfg.keyboardSound : cfg.bellSound;
    if (choice === 'none') { stopAudioTest(); toast(t('noSoundSelected'), true); return; }
    const volume = Math.max(0, Math.min(1, Number(cfg.volume ?? .7)));
    if (cfg.muted || volume <= 0) { toast(t('soundMuted'), true); return; }
    if (!soundSource(target)) { toast(t('noCustomSound'), true); return; }
    testEngine.setSources({ follow: soundSource('follow'), bell: soundSource('bell'), keyboard: soundSource('keyboard') });
    testEngine.unlock();
    stopAudioTest();
    if (!testEngine.play(target, volume, { jitter: target === 'keyboard' && !isTypingSequence() ? 0.05 : 0 })) toast(t('soundTestError'), true);
  }

  /* ---- Son de clavier complet : détection des frappes ----
     Un MP3 de plusieurs touches (> 0,45 s, ≥ 3 frappes) est lu une seule fois par le widget et chaque
     caractère du code créateur est affiché sur une frappe. Un son court reste joué à chaque caractère. */
  const isTypingSequence = () => state.audio?.keyboardSound === 'custom' && state.audio?.keyboardTyping?.mode === 'sequence';

  async function decodeForAnalysis(bytes) {
    const Ctx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Ctx) throw new Error('audio');
    return new Ctx(1, 1, 44100).decodeAudioData(bytes.slice(0));
  }
  function detectKeystrokes(buffer) {
    const data = buffer.getChannelData(0), rate = buffer.sampleRate, hop = Math.max(1, Math.round(rate * 0.004));
    const env = [];
    for (let i = 0; i < data.length; i += hop) {
      let peak = 0;
      for (let j = i, end = Math.min(i + hop, data.length); j < end; j++) { const a = Math.abs(data[j]); if (a > peak) peak = a; }
      env.push(peak);
    }
    const maxEnv = Math.max(0, ...env);
    if (maxEnv < 0.005) return { mode: 'single' };
    // durée utile : jusqu'à la dernière énergie significative
    let last = env.length - 1;
    while (last > 0 && env[last] < maxEnv * 0.05) last--;
    const duration = Math.min(60, (last + 1) * hop / rate + 0.08);
    // attaques : montée brutale de l'enveloppe par rapport à la moyenne des 30 ms précédentes
    const back = 8, novelty = env.map((v, i) => { let s = 0, n = 0; for (let k = Math.max(0, i - back); k < i; k++) { s += env[k]; n++; } return Math.max(0, v - (n ? s / n : 0)); });
    const maxNov = Math.max(...novelty);
    const threshold = Math.max(maxNov * 0.22, maxEnv * 0.08), gap = Math.round(0.05 * rate / hop);
    const onsets = [];
    for (let i = 1; i < env.length - 1; i++) {
      if (novelty[i] >= threshold && novelty[i] >= novelty[i - 1] && novelty[i] > novelty[i + 1] && (!onsets.length || i - onsets[onsets.length - 1] >= gap)) onsets.push(i);
    }
    const times = onsets.map(i => Math.max(0, +((i - 1) * hop / rate).toFixed(3)));
    return duration >= 0.45 && times.length >= 3
      ? { mode: 'sequence', duration: +duration.toFixed(3), onsets: times.slice(0, 400) }
      : { mode: 'single' };
  }
  async function analyzeTypingBytes(bytes) {
    try { return detectKeystrokes(await decodeForAnalysis(bytes)); } catch (_) { return { mode: 'single' }; }
  }
  /** Analyse un son importé et met à jour la configuration. */
  async function analyzeKeyboardSound(file) {
    state.audio.keyboardTyping = await analyzeTypingBytes(await file.arrayBuffer());
    updateTypingInfo();
  }
  /** Brouillon sans analyse (ancienne config, import JSON) : on la refait depuis le son enregistré. */
  async function ensureKeyboardAnalysis() {
    const a = state.audio;
    if (a.keyboardSound !== 'custom' || !a.keyboardCustomFile || a.keyboardTyping) return;
    try {
      let bytes = null;
      if (/^data:/.test(a.keyboardCustomFile)) {
        const bin = atob(a.keyboardCustomFile.slice(a.keyboardCustomFile.indexOf(',') + 1));
        bytes = Uint8Array.from(bin, c => c.charCodeAt(0)).buffer;
      } else if (folderHandle) {
        bytes = await (await (await fileAt(folderHandle, a.keyboardCustomFile)).getFile()).arrayBuffer();
      }
      if (!bytes) return;
      a.keyboardTyping = await analyzeTypingBytes(bytes);
      updateTypingInfo(); renderTiming(); schedulePreview();
    } catch (_) {}
  }
  function updateTypingInfo() {
    const el = $('#keyboardTypingInfo');
    if (!el) return;
    const typing = state.audio?.keyboardTyping;
    el.hidden = !(state.audio?.keyboardSound === 'custom' && typing);
    if (el.hidden) return;
    el.textContent = typing.mode === 'sequence'
      ? t('typingSequenceInfo').replace('{count}', String(typing.onsets.length)).replace('{seconds}', typing.duration.toFixed(2))
      : t('typingSingleInfo');
  }

  /* ================================================================
     7. Interface : réglages, réseaux, créateur, média, aperçu
     ================================================================ */
  function setupPanelCollapsibles(){
    $$('.settings-column > section.panel, #audioPanel, #backupPanel, #timelinePanel, .preview-column > section.preview-panel').forEach((panel,index)=>{
      if(panel.dataset.collapsibleReady==='1')return;const heading=panel.matches('.hero-panel')?panel.querySelector(':scope > .hero-titlebar'):panel.querySelector(':scope > .panel-heading');if(!heading)return;
      panel.dataset.collapsibleReady='1';const key=panel.id||`panel-${index}`;const btn=document.createElement('button');btn.type='button';btn.className='panel-collapse-toggle';btn.setAttribute('aria-label',t('collapseSection'));btn.title=t('collapseSection');
      const saved=localStorage.getItem(`lsrCollapse:${key}`)==='1';if(saved)panel.classList.add('is-collapsed');
      const sync=()=>{const collapsed=panel.classList.contains('is-collapsed');btn.textContent=collapsed?'＋':'−';btn.title=t(collapsed?'expandSection':'collapseSection');btn.setAttribute('aria-label',btn.title);};
      const toggle=()=>{panel.classList.toggle('is-collapsed');localStorage.setItem(`lsrCollapse:${key}`,panel.classList.contains('is-collapsed')?'1':'0');sync();};sync();
      btn.addEventListener('click',e=>{e.stopPropagation();toggle();});
      heading.addEventListener('click',e=>{if(e.target.closest('button,input,label,select,a'))return;toggle();});
      heading.appendChild(btn);
    });
  }
  function renderPlacementPicker(){
    const dims = state.widget?.customSizeEnabled === true
      ? {width:Number(state.widget.width)||1920,height:Number(state.widget.height)||1080}
      : {width:1920,height:1080};
    const allowed = Math.round(dims.width)===1920 && Math.round(dims.height)===1080;
    const selected = state.widget?.placement || 'center';
    $$('#placementGrid [data-placement]').forEach(btn=>{
      btn.classList.toggle('active', btn.dataset.placement===selected);
      btn.disabled=!allowed;
    });
    $('#placementCanvas')?.classList.toggle('disabled',!allowed);
    $('#placementWarning')?.classList.toggle('show',!allowed);
  }
  function renderCursor(){
    const info=(CURSORS[state.cursor.preset] || CURSORS.windows11)[currentLang] || CURSORS.windows11.fr;
    $('#cursorCurrent').innerHTML=`<div class="cursor-swatch">${cursorPreviewHtml()}</div><div><strong>${state.cursor.customImage?esc(t('customCursorLabel')):esc(info[0])}</strong><span>${state.cursor.customImage?esc(t('importedImage')):esc(info[1])}</span></div>`;
    $('#cursorEnabled').checked=state.cursor.enabled!==false; $('#cursorSize').value=state.cursor.size; $('#cursorTravel').value=state.cursor.travelSeconds; setColorPair($('#rippleColor'),$('#rippleHex'),state.cursor.rippleColor);
  }
  function renderCursorGallery(){
    $('#cursorGallery').innerHTML=Object.entries(CURSORS).map(([id,meta])=>{const info=meta[currentLang]||meta.fr;return `<button class="cursor-option ${state.cursor.preset===id&&!state.cursor.customImage?'active':''}" type="button" data-cursor-preset="${id}"><div class="cursor-demo">${cursorSvg[id]}</div><strong>${esc(info[0])}</strong><small>${esc(info[1])}</small></button>`;}).join('');
  }
  function setColorPair(colorInput,hexInput,value){ const hex=safeHex(value); colorInput.value=hex; hexInput.value=hex; }
  function bindColorPair(colorInput,hexInput,onValue){
    colorInput.addEventListener('input',()=>{hexInput.value=colorInput.value.toUpperCase();onValue(colorInput.value.toUpperCase());schedulePreview();});
    hexInput.addEventListener('change',()=>{const v=safeHex(hexInput.value,colorInput.value);setColorPair(colorInput,hexInput,v);onValue(v);schedulePreview();});
  }
  const soundFileNote = kind => {
    const a = state.audio || {}, name = a[`${kind}CustomFileName`];
    if (!name) return t('soundIntegrated');
    return `${name} · ${/^data:/.test(a[`${kind}CustomFile`] || '') ? t('soundDraftEmbedded') : t('soundStoredForExport')}`;
  };
  function populateGlobal(){
    const fp=$('#fontPreset'); fp.innerHTML=Object.keys(FONT_PRESETS).map(f=>`<option value="${esc(f)}">${esc(f)}</option>`).join('')+`<option value="__custom">${esc(t('customOption'))}</option>`;
    fp.value=FONT_PRESETS[state.font.family] ? state.font.family : '__custom';
    const weightLabels = currentLang==='fr' ? {400:'Normal',500:'Moyen',600:'Semi-gras',700:'Gras',800:'Extra-gras'} : currentLang==='de' ? {400:'Normal',500:'Mittel',600:'Halbfett',700:'Fett',800:'Extra Fett'} : {400:'Regular',500:'Medium',600:'SemiBold',700:'Bold',800:'ExtraBold'};
    $('#fontWeight').innerHTML=Object.entries(weightLabels).map(([v,label])=>`<option value="${v}">${v} ${esc(label)}</option>`).join('');
    $('#fontFamilyName').value=state.font.family||'Fredoka'; $('#fontWeight').value=String(state.font.weight||700); $('#fontUrl').value=state.font.googleFontsUrl||'';
    $('#ownFontEnabled').checked=!!state.font.ownFont; $('#ownFontUploadWrap').closest('.own-font-box').classList.toggle('enabled',!!state.font.ownFont); $('#customFontFileName').textContent=state.font.customFileName||'';
    setColorPair($('#globalFontColor'),$('#globalFontHex'),state.font.color||'#FFFFFF');
    $('#uniformWidth').checked=state.widget.uniformWidth===true;
    $('#uniformHeight').checked=state.widget.uniformHeight===true;
    $('#customSizeEnabled').checked=state.widget.customSizeEnabled===true;
    $('#customSizeFields').classList.toggle('enabled',state.widget.customSizeEnabled===true);
    $('#widgetWidth').value=state.widget.width; $('#widgetHeight').value=state.widget.height; setColorPair($('#widgetBgColor'),$('#widgetBgHex'),state.widget.backgroundColor);
    $('#widgetBgOpacity').value=Math.round((Number(state.widget.backgroundOpacity)||0)*100); $('#widgetBgOpacityOut').value=`${$('#widgetBgOpacity').value}%`;
    const frame=state.widget.frame||{};
    $('#frameEnabled').checked=frame.enabled===true;
    $('#frameFollowContent').checked=frame.followContent!==false;
    $('#framePaddingX').value=Number(frame.paddingX ?? 36); $('#framePaddingY').value=Number(frame.paddingY ?? 28); $('#frameFollowMs').value=Number(frame.followMs ?? 220);
    $('#frameWidth').value=frame.width||1600; $('#frameHeight').value=frame.height||760; $('#frameRadius').value=frame.radius||0;
    setColorPair($('#frameBgColor'),$('#frameBgHex'),frame.backgroundColor||'#000000');
    $('#frameBgOpacity').value=Math.round((Number(frame.backgroundOpacity)||0)*100); $('#frameBgOpacityOut').value=`${$('#frameBgOpacity').value}%`;
    $('#frameBorderWidth').value=frame.borderWidth||0; setColorPair($('#frameBorderColor'),$('#frameBorderHex'),frame.borderColor||'#FFFFFF');
    $('#frameFields')?.classList.toggle('disabled',frame.enabled!==true);
    $$('.frame-manual-field').forEach(el=>el.classList.toggle('is-auto-disabled',frame.followContent!==false));
    $('#fixedScale').value=Math.round((Number(state.widget.sceneScale)||1)*100); $('#fixedScaleRange').value=$('#fixedScale').value;
    $('#globalButtonGap').value=Math.max(0,Number(state.widget.buttonGap ?? state.networks?.[0]?.layout?.buttonGap ?? 30));
    $('#loopEnabled').checked=state.playback.loopEnabled!==false;
    $('#audioMuted').checked=state.audio?.muted===true;
    const audioPct=Math.round(Math.max(0,Math.min(1,Number(state.audio?.volume ?? .7)))*100);
    $('#audioVolume').value=audioPct; $('#audioVolumeOut').value=`${audioPct}%`; $('#audioVolumeOut').textContent=`${audioPct}%`;
    $('#followSound').value=state.audio?.followSound || 'click';
    $('#bellSound').value=state.audio?.bellSound || 'ding';
    $('#keyboardSound').value=state.audio?.keyboardSound || 'keyboard';
    $('#followCustomSoundName').textContent=soundFileNote('follow');
    $('#bellCustomSoundName').textContent=soundFileNote('bell');
    $('#keyboardCustomSoundName').textContent=soundFileNote('keyboard');
  }
  function renderAll(){ applyI18n(); renderTiming(); populateGlobal(); renderCursor(); renderCursorGallery(); renderNetworks(); renderCreator(); renderMedia(); renderFooter(); refreshConnectionUi(); updateTypingInfo(); resizePreview(); schedulePreview(80); }
  function getNetwork(id){ return state.networks.find(n=>n.id===id); }
  function getDefaultNetwork(id){ return defaults.networks.find(n=>n.id===id); }
  async function fileToDataUrl(file, maxMb=3){
    if(!file)return '';
    if(file.size>maxMb*1024*1024){ throw new Error('file too large'); }
    return await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file);});
  }
  function onNetworkInput(e){
    const card=e.target.closest('[data-network-id]'); if(!card)return;
    const id=card.dataset.networkId, net=getNetwork(id); if(!net)return; const el=e.target;
    if(el.matches('[data-preview-lock]')){
      setPreviewLock(el.checked?{type:'network',id}:null); return;
    }
    if(el.matches('[data-enabled]')) { net.enabled=el.checked; renderTiming(); if(hideDisabledNetworks){renderNetworks();schedulePreview();return;} }
    if(el.matches('[data-field]')){
      const f=el.dataset.field, rawVal=el.type==='number'?Number(el.value):el.value;
      let val=rawVal;
      if(f==='duration'){
        const min=MIN_ITEM_DURATION_SECONDS;
        val=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,Number(rawVal)||MIN_ITEM_DURATION_SECONDS));
        net.duration=val;
        el.value=Number(val).toFixed(2);
      } else if(f==='buttonGap') net.layout.buttonGap=val;
      else if(f==='enterAnimation') net.animation.enter=val;
      else if(f==='followAnimation') net.animation.follow=val;
      else net[f]=val;
      if(f==='duration'){const quick=$(`[data-timing-id="${CSS.escape(id)}"]`);if(quick)quick.value=Number(val).toFixed(2);}
      const titleStrong=card.querySelector('.editor-title strong'), titleSpan=card.querySelector('.editor-title span'); if(f==='name'&&titleStrong)titleStrong.textContent=String(val); if((f==='handle'||f==='duration')&&titleSpan)titleSpan.textContent=`${net.handle} · ${Number(net.duration).toFixed(2)} ${t('seconds')}`;
    }
    if(el.matches('[data-color-field]')){ const f=el.dataset.colorField; net.colors[f]=el.value.toUpperCase(); const pair=card.querySelector(`[data-hex-field="${CSS.escape(f)}"]`);if(pair)pair.value=el.value.toUpperCase(); }
    if(el.matches('[data-logo-border-width]')){ const v=Math.max(0,Math.min(16,Number(el.value)||0)); net.colors.logoBoxBorderWidth=v; el.value=String(v); }
    if(el.matches('[data-panel-border-width]')){ const v=Math.max(0,Math.min(16,Number(el.value)||0)); net.colors.cardBorderWidth=v; el.value=String(v); }
    if(el.matches('[data-hex-field]')&&e.type==='change'){const f=el.dataset.hexField,color=card.querySelector(`[data-color-field="${CSS.escape(f)}"]`),v=safeHex(el.value,color?.value);net.colors[f]=v;if(color)color.value=v;el.value=v;}
    if(el.matches('[data-bell-enabled]')){
      net.bell.enabled=el.checked;
      const min=MIN_ITEM_DURATION_SECONDS;
      net.duration=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,Number(net.duration)||MIN_ITEM_DURATION_SECONDS));
      renderTiming();
      const durInput=card.querySelector('[data-field="duration"]');
      if(durInput){durInput.min=String(MIN_ITEM_DURATION_SECONDS);durInput.max=String(MAX_ITEM_DURATION_SECONDS);durInput.value=Number(net.duration).toFixed(2);}
    }
    if(el.matches('[data-bell-field]')) net.bell[el.dataset.bellField]=el.value;
    if(el.matches('[data-bell-color-field]')){const f=el.dataset.bellColorField;net.bell[f]=el.value.toUpperCase();const pair=card.querySelector(`[data-bell-hex-field="${CSS.escape(f)}"]`);if(pair)pair.value=el.value.toUpperCase();}
    if(el.matches('[data-bell-hex-field]')&&e.type==='change'){const f=el.dataset.bellHexField,color=card.querySelector(`[data-bell-color-field="${CSS.escape(f)}"]`),v=safeHex(el.value,color?.value);net.bell[f]=v;if(color)color.value=v;el.value=v;}
    if(el.matches('[data-sub-enabled]')) net.subcategories.enabled=el.checked;
    if(el.matches('[data-sub-field]')){const i=Number(el.dataset.subIndex);if(net.subcategories.items[i])net.subcategories.items[i][el.dataset.subField]=el.value;}
    if(el.matches('[data-sub-color-field]')){const f=el.dataset.subColorField;net.subcategories.colors[f]=el.value.toUpperCase();const pair=card.querySelector(`[data-sub-hex-field="${CSS.escape(f)}"]`);if(pair)pair.value=el.value.toUpperCase();}
    if(el.matches('[data-sub-hex-field]')&&e.type==='change'){const f=el.dataset.subHexField,color=card.querySelector(`[data-sub-color-field="${CSS.escape(f)}"]`),v=safeHex(el.value,color?.value);net.subcategories.colors[f]=v;if(color)color.value=v;el.value=v;}
    // Rafraîchissement visuel immédiat du pictogramme, sans refermer l'éditeur en cours.
    if(el.matches('[data-field="pictogram"],[data-color-field],[data-logo-border-width]')){
      const panel=card.querySelector('.pictogram-design-panel'), large=card.querySelector('.pictogram-preview-large'), small=card.querySelector('.editor-logo');
      if(panel){panel.style.setProperty('--logo-preview-bg',safeHex(net.colors.logoBoxBackground));panel.style.setProperty('--logo-preview-border',safeHex(net.colors.logoBoxBorder||net.colors.cardBorder));panel.style.setProperty('--logo-preview-border-width',`${Number(net.colors.logoBoxBorderWidth||0)}px`);}
      if(large)large.innerHTML=pictogramMarkup(net,'pictogram-preview-svg'); if(small)small.innerHTML=pictogramMarkup(net,'editor-pictogram-svg');
    }
    renderFooter(); schedulePreview();
  }
  async function onNetworkChange(e){
    const card=e.target.closest('[data-network-id]'); if(!card)return; const id=card.dataset.networkId,net=getNetwork(id);if(!net)return;const el=e.target;
    try{
      if(el.matches('[data-sub-logo]')&&el.files?.[0]){const file=el.files[0],i=Number(el.dataset.subIndex);if(net.subcategories.items[i])net.subcategories.items[i].logo=await copyAssetToProject(file,'logo');renderNetworks();schedulePreview();}
      if(el.matches('[data-bell-file]')&&el.files?.[0]){net.bell.customImage=await fileToDataUrl(el.files[0],3);renderNetworks();schedulePreview();}
    }catch(err){if(err?.message!=='cancelled')toast(t(err?.message||'imageTooHeavy'),true);}
  }
  function onNetworkClick(e){
    const card=e.target.closest('[data-network-id]'); if(!card)return; const id=card.dataset.networkId,net=getNetwork(id),idx=state.networks.findIndex(n=>n.id===id);if(!net)return;
    const logoPreset=e.target.closest('[data-logo-preset]');
    if(logoPreset){const preset=logoPaletteSet(net)[logoPreset.dataset.logoPreset];if(preset){net.colors.logoColor=preset[0];net.colors.logoBoxBackground=preset[1];net.colors.logoBoxBorder=preset[2];renderNetworks();renderFooter();schedulePreview();}return;}
    if(e.target.closest('[data-edit-network]')){ if(openEditors.has(id))openEditors.delete(id);else openEditors.add(id);renderNetworks();return; }
    if(e.target.closest('[data-reset-network]')){const def=getDefaultNetwork(id);state.networks[idx]=def?clone(def):makeCustomNetwork(id,net.name);state.networks[idx].layout=state.networks[idx].layout||{};state.networks[idx].layout.buttonGap=Number(state.widget.buttonGap ?? 30);openEditors.add(id);renderNetworks();renderTiming();renderFooter();schedulePreview();toast(t('networkReset'));return;}
    if(e.target.closest('[data-delete-network]')){askConfirm({title:t('confirmDeleteNetworkTitle'),text:t('confirmDeleteNetworkText').replace('{name}',net.name),confirmLabel:t('confirmDeleteNetworkButton'),danger:true}).then(yes=>{if(!yes)return;const at=state.networks.findIndex(n=>n.id===id);if(at<0)return;state.networks.splice(at,1);if(previewLock?.id===id)previewLock=null;openEditors.delete(id);renderNetworks();renderTiming();renderFooter();schedulePreview();});return;}
    const move=e.target.closest('[data-move]');if(move){const dir=move.dataset.move==='up'?-1:1,ni=idx+dir;if(ni>=0&&ni<state.networks.length){[state.networks[idx],state.networks[ni]]=[state.networks[ni],state.networks[idx]];renderNetworks();renderTiming();renderFooter();schedulePreview();}return;}
    if(e.target.closest('[data-add-sub]')){net.subcategories.items.push({text:t('subcategory'),logo:''});openEditors.add(id);renderNetworks();schedulePreview();return;}
    const rem=e.target.closest('[data-remove-sub]');if(rem){net.subcategories.items.splice(Number(rem.dataset.removeSub),1);openEditors.add(id);renderNetworks();schedulePreview();}
  }
  function bindCreatorEditor(){
    const c=state.creator; c.animation=c.animation||{enter:'zoom',success:'pulse'}; const map={creatorDuration:'duration',creatorCode:'code',creatorTitle:'title',creatorDescription:'description',creatorButton:'button',creatorPrefix:'resultPrefix',creatorBefore:'footerBefore',creatorAfter:'footerAfter'};
    Object.entries(map).forEach(([id,key])=>$('#'+id)?.addEventListener('input',e=>{c[key]=key==='duration'?Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,Number(e.target.value)||MIN_ITEM_DURATION_SECONDS)):e.target.value;if(key==='duration'){const q=$('[data-timing-id="creator"]');if(q)q.value=Number(c.duration).toFixed(2);}if(key==='code')$('#creatorPanel h2').textContent=c.code||'SAPAC';renderFooter();schedulePreview();}));
    $('#creatorEnterAnimation')?.addEventListener('change',e=>{c.animation.enter=e.target.value;schedulePreview();});
    $('#creatorSuccessAnimation')?.addEventListener('change',e=>{c.animation.success=e.target.value;schedulePreview();});
    $$('#creatorColors [data-color-field]').forEach(color=>{const f=color.dataset.colorField,hex=$(`#creatorColors [data-hex-field="${CSS.escape(f)}"]`);bindColorPair(color,hex,v=>c.colors[f]=v);});
  }
  function bindGlobal(){
    $('#loopSeconds').addEventListener('input',e=>{state.playback.loopRestartSeconds=Math.max(1,Number(e.target.value)||1);updateLoopHuman();schedulePreview();});
    $('#timingGrid').addEventListener('input',e=>{if(!e.target.matches('[data-timing-id]'))return;const id=e.target.dataset.timingId,raw=Number(e.target.value);if(id==='creator'){state.creator.duration=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,raw||MIN_ITEM_DURATION_SECONDS));e.target.value=Number(state.creator.duration).toFixed(2);}else if(id==='media'){state.media.duration=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,raw||MIN_ITEM_DURATION_SECONDS));e.target.value=Number(state.media.duration).toFixed(2);}else{const n=getNetwork(id);if(n){n.duration=Math.max(MIN_ITEM_DURATION_SECONDS,Math.min(MAX_ITEM_DURATION_SECONDS,raw||MIN_ITEM_DURATION_SECONDS));e.target.value=Number(n.duration).toFixed(2);}}renderNetworks();schedulePreview();});
    $('#uniformWidth').addEventListener('change',e=>{state.widget.uniformWidth=e.target.checked;schedulePreview();});
    $('#uniformHeight').addEventListener('change',e=>{state.widget.uniformHeight=e.target.checked;schedulePreview();});
    $('#customSizeEnabled').addEventListener('change',e=>{
      if(e.target.checked){ e.target.checked=false; $('#sizeWarningModal').hidden=false; return; }
      state.widget.customSizeEnabled=false; $('#customSizeFields').classList.remove('enabled'); renderMedia(); resizePreview(); schedulePreview();
    });
    $('#widgetWidth').addEventListener('input',e=>{state.widget.width=Math.max(320,Number(e.target.value)||320);renderMedia();resizePreview();schedulePreview();});
    $('#widgetHeight').addEventListener('input',e=>{state.widget.height=Math.max(240,Number(e.target.value)||240);renderMedia();resizePreview();schedulePreview();});
    $('#fontPreset').addEventListener('change',e=>{if(e.target.value!=='__custom'){state.font.family=e.target.value;state.font.googleFontsUrl=FONT_PRESETS[e.target.value];state.font.ownFont=false;$('#ownFontEnabled').checked=false;$('#ownFontUploadWrap').closest('.own-font-box').classList.remove('enabled');$('#fontFamilyName').value=state.font.family;$('#fontUrl').value=state.font.googleFontsUrl;}schedulePreview();});
    $('#fontFamilyName').addEventListener('input',e=>{state.font.family=e.target.value||'Arial';$('#fontPreset').value=FONT_PRESETS[state.font.family]?state.font.family:'__custom';schedulePreview();});
    $('#fontWeight').addEventListener('change',e=>{state.font.weight=Number(e.target.value);schedulePreview();}); $('#fontUrl').addEventListener('input',e=>{state.font.googleFontsUrl=e.target.value;schedulePreview();});
    $('#ownFontEnabled').addEventListener('change',e=>{state.font.ownFont=e.target.checked;$('#ownFontUploadWrap').closest('.own-font-box').classList.toggle('enabled',e.target.checked);schedulePreview();});
    $('#customFontInput').addEventListener('change',async e=>{const file=e.target.files?.[0];if(!file)return;try{state.font.customFile=await copyAssetToProject(file,'font');state.font.customFileName=file.name;state.font.ownFont=true;$('#ownFontEnabled').checked=true;$('#ownFontUploadWrap').closest('.own-font-box').classList.add('enabled');$('#customFontFileName').textContent=`${t('customFontLoaded')} · ${file.name} · Font/`;schedulePreview();}catch(err){if(err?.message!=='cancelled')toast(t(err?.message||'fontTooHeavy'),true);}finally{e.target.value='';}});
    bindColorPair($('#globalFontColor'),$('#globalFontHex'),v=>state.font.color=v);
    $('#applyGlobalFontColorBtn').addEventListener('click',()=>{$('#globalColorModal').hidden=false;});
    bindColorPair($('#widgetBgColor'),$('#widgetBgHex'),v=>state.widget.backgroundColor=v);
    $('#widgetBgOpacity').addEventListener('input',e=>{state.widget.backgroundOpacity=Number(e.target.value)/100;$('#widgetBgOpacityOut').value=`${e.target.value}%`;schedulePreview();});
    $('#frameEnabled').addEventListener('change',e=>{state.widget.frame.enabled=e.target.checked;$('#frameFields')?.classList.toggle('disabled',!e.target.checked);schedulePreview();});
    $('#frameFollowContent').addEventListener('change',e=>{state.widget.frame.followContent=e.target.checked;$$('.frame-manual-field').forEach(el=>el.classList.toggle('is-auto-disabled',e.target.checked));schedulePreview();});
    $('#framePaddingX').addEventListener('input',e=>{state.widget.frame.paddingX=Math.max(0,Math.min(400,Number(e.target.value)||0));schedulePreview();});
    $('#framePaddingY').addEventListener('input',e=>{state.widget.frame.paddingY=Math.max(0,Math.min(400,Number(e.target.value)||0));schedulePreview();});
    $('#frameFollowMs').addEventListener('input',e=>{state.widget.frame.followMs=Math.max(0,Math.min(1200,Number(e.target.value)||0));schedulePreview();});
    $('#frameWidth').addEventListener('input',e=>{state.widget.frame.width=Math.max(100,Math.min(3840,Number(e.target.value)||1600));schedulePreview();});
    $('#frameHeight').addEventListener('input',e=>{state.widget.frame.height=Math.max(100,Math.min(2160,Number(e.target.value)||760));schedulePreview();});
    $('#frameRadius').addEventListener('input',e=>{state.widget.frame.radius=Math.max(0,Math.min(300,Number(e.target.value)||0));schedulePreview();});
    bindColorPair($('#frameBgColor'),$('#frameBgHex'),v=>state.widget.frame.backgroundColor=v);
    $('#frameBgOpacity').addEventListener('input',e=>{state.widget.frame.backgroundOpacity=Number(e.target.value)/100;$('#frameBgOpacityOut').value=`${e.target.value}%`;schedulePreview();});
    $('#frameBorderWidth').addEventListener('input',e=>{state.widget.frame.borderWidth=Math.max(0,Math.min(40,Number(e.target.value)||0));schedulePreview();});
    bindColorPair($('#frameBorderColor'),$('#frameBorderHex'),v=>state.widget.frame.borderColor=v);
    const applyScale = pct => {
      const value = Math.max(25, Math.min(200, Number(pct) || 100));
      state.widget.sceneScale = value / 100;
      $('#fixedScale').value = value; $('#fixedScaleRange').value = value;
      schedulePreview();
    };
    $('#fixedScale').addEventListener('input', e => { if (e.target.value !== '') applyScale(e.target.value); });
    $('#fixedScale').addEventListener('change', e => applyScale(e.target.value));
    $('#fixedScaleRange').addEventListener('input', e => applyScale(e.target.value));
    $('#globalButtonGap').addEventListener('input',e=>{
      const gap=Math.max(0,Number(e.target.value)||0);
      state.widget.buttonGap=gap;
      state.networks.forEach(n=>{n.layout=n.layout||{};n.layout.buttonGap=gap;});
      schedulePreview();
    });
    $('#loopEnabled').addEventListener('change',e=>{state.playback.loopEnabled=e.target.checked;renderTimelineSummary();schedulePreview();});
    $('#audioMuted').addEventListener('change',e=>{state.audio.muted=e.target.checked;renderTiming();schedulePreview();});
    $('#audioVolume').addEventListener('input',e=>{const pct=Math.max(0,Math.min(100,Number(e.target.value)||0));state.audio.volume=pct/100;$('#audioVolumeOut').value=`${pct}%`;$('#audioVolumeOut').textContent=`${pct}%`;renderTiming();schedulePreview();});
    $('#followSound').addEventListener('change',e=>{state.audio.followSound=e.target.value;schedulePreview();});
    $('#bellSound').addEventListener('change',e=>{state.audio.bellSound=e.target.value;schedulePreview();});
    $('#keyboardSound').addEventListener('change',e=>{state.audio.keyboardSound=e.target.value;updateTypingInfo();renderTiming();schedulePreview();});
    [['follow', 'invalidSoundFormat'], ['bell', 'invalidSoundFormat'], ['keyboard', 'invalidSoundFormat']].forEach(([kind, fallbackKey]) => {
      $(`#${kind}CustomSoundInput`).addEventListener('change', async e => {
        const file = e.target.files?.[0];
        if (!file) return;
        try { await importCustomSound(kind, file); }
        catch (err) { if (err?.message !== 'cancelled') toast(t(err?.message || fallbackKey), true); }
        finally { e.target.value = ''; }
      });
    });
    $$('.audio-row-test').forEach(btn=>btn.addEventListener('click',()=>playAudioTest(btn.dataset.audioTest||'bell')));$('#audioPauseBtn').addEventListener('click',stopAudioTest);
    $$('.audio-row-reset').forEach(btn=>btn.addEventListener('click',()=>{const target=btn.dataset.audioReset;if(target==='follow'){state.audio.followSound='click';state.audio.followCustomFile='';state.audio.followCustomFileName='';}else if(target==='bell'){state.audio.bellSound='ding';state.audio.bellCustomFile='';state.audio.bellCustomFileName='';}else{state.audio.keyboardSound='keyboard';state.audio.keyboardCustomFile='';state.audio.keyboardCustomFileName='';state.audio.keyboardTyping=null;}populateGlobal();updateTypingInfo();renderTiming();schedulePreview();toast(t('soundDefaultRestored'));}));
    $('#cursorEnabled').addEventListener('change',e=>{state.cursor.enabled=e.target.checked;schedulePreview();}); $('#cursorSize').addEventListener('input',e=>{state.cursor.size=Number(e.target.value);schedulePreview();}); $('#cursorTravel').addEventListener('input',e=>{state.cursor.travelSeconds=Math.max(.1,Math.min(2,Number(e.target.value)||.46));renderTiming();schedulePreview();}); bindColorPair($('#rippleColor'),$('#rippleHex'),v=>state.cursor.rippleColor=v);
    $('#creatorPreviewLock').addEventListener('change',e=>setPreviewLock(e.target.checked?{type:'creator'}:null));
    $('#creatorEnabled').addEventListener('change',e=>{state.creator.enabled=e.target.checked;renderTiming();schedulePreview();}); $('#resetCreatorBtn').addEventListener('click',()=>{state.creator=clone(defaults.creator);renderCreator();renderTiming();renderFooter();schedulePreview();toast(t('creatorReset'));});
    $('#mediaPreviewLock').addEventListener('change',e=>setPreviewLock(e.target.checked?{type:'media'}:null));
    $('#mediaEnabled').addEventListener('change',e=>{state.media.enabled=e.target.checked;renderTiming();schedulePreview();}); $('#resetMediaBtn').addEventListener('click',()=>{state.media=clone(defaults.media);renderMedia();renderTiming();schedulePreview();toast(t('mediaReset'));});
  }
  /** Import d'un MP3 personnalisé : copié dans Sons/ si le dossier est connecté, sinon conservé dans le brouillon. */
  async function importCustomSound(kind, file) {
    await validateAssetFile(file, 'sound', kind);
    const a = state.audio;
    const connected = folderHandle && await permissionState(folderHandle, false) === 'granted';
    a[`${kind}CustomFile`] = connected ? await copyAssetToProject(file, 'sound', `${kind}-${cleanAssetName(file.name)}`, { validated: true }) : await fileToDataUrl(file, 2);
    a[`${kind}CustomFileName`] = file.name;
    a[`${kind}Sound`] = 'custom';
    if (kind === 'keyboard') await analyzeKeyboardSound(file); else a.keyboardTyping = a.keyboardTyping || null;
    populateGlobal(); updateTypingInfo(); renderTiming(); schedulePreview();
  }
  function applyGlobalTextColor(){
    const v=safeHex(state.font.color||$('#globalFontHex').value,'#FFFFFF'); state.font.color=v;
    state.networks.forEach(n=>{n.colors.text=v;n.colors.buttonText=v;n.colors.followedText=v;n.subcategories.colors.text=v;});
    Object.assign(state.creator.colors,{title:v,description:v,inputText:v,buttonText:v,resultText:v,thanksText:v});
    $('#globalColorModal').hidden=true;renderNetworks();renderCreator();schedulePreview();toast(t('globalColorApplied'));
  }
  function bindNetworkEvents(){ const root=$('#networkEditors');root.addEventListener('input',onNetworkInput);root.addEventListener('change',e=>{onNetworkInput(e);onNetworkChange(e);});root.addEventListener('click',onNetworkClick); }
  function bindCursorEvents(){
    $('#browseCursorBtn').addEventListener('click',()=>{$('#cursorModal').hidden=false;renderCursorGallery();}); $('#closeCursorModal').addEventListener('click',()=>$('#cursorModal').hidden=true); $('#cursorModalDone').addEventListener('click',()=>$('#cursorModal').hidden=true); $('#cursorModal').addEventListener('click',e=>{if(e.target===$('#cursorModal'))$('#cursorModal').hidden=true;});
    $('#cursorGallery').addEventListener('click',e=>{const b=e.target.closest('[data-cursor-preset]');if(!b)return;state.cursor.preset=b.dataset.cursorPreset;state.cursor.customImage='';renderCursor();renderCursorGallery();renderPlacementPicker();schedulePreview();});
    const handle=async input=>{if(!input.files?.[0])return;try{state.cursor.customImage=await fileToDataUrl(input.files[0],3);renderCursor();renderCursorGallery();renderPlacementPicker();schedulePreview();}catch(_){toast(t('imageTooHeavy'),true);}}; $('#customCursorInput').addEventListener('change',e=>handle(e.target));$('#modalCursorFile').addEventListener('change',e=>handle(e.target));
  }
  function addCustomNetwork(){const id='custom_'+Date.now().toString(36);state.networks.push(makeCustomNetwork(id));openEditors.add(id);renderNetworks();renderTiming();renderFooter();schedulePreview();setTimeout(()=>document.querySelector(`[data-network-id="${CSS.escape(id)}"]`)?.scrollIntoView({behavior:'smooth',block:'center'}),40);}
  function resizePreview(){
    renderPlacementPicker();
    const wrap=$('#previewWrap'),iframe=$('#previewFrame');if(!wrap||!iframe)return;const custom=state.widget.customSizeEnabled===true;const w=Math.max(320,Number(custom?state.widget.width:defaults.widget.width)||1920),h=Math.max(240,Number(custom?state.widget.height:defaults.widget.height)||1080);wrap.style.aspectRatio=`${w}/${h}`;iframe.style.width=`${w}px`;iframe.style.height=`${h}px`;
    requestAnimationFrame(()=>{const fit=Math.min(wrap.clientWidth/w,wrap.clientHeight/h);const scale=fit*previewZoom;iframe.style.transform=`translate(-50%,-50%) scale(${scale})`;$('#zoomValue').textContent=`${Math.round(previewZoom*100)}%`;});
  }
  function setPreviewZoom(value){previewZoom=Math.max(.5,Math.min(3,Number(value)||1));resizePreview();}
  function previewConfig(){
    // Le verrouillage fige le PANNEAU affiché, pas ses réglages.
    // On part donc toujours de l'état courant afin que couleurs, textes et tailles restent visibles en direct.
    const cfg=clone(state);
    if(!previewLock)return cfg;
    cfg.playback.loopEnabled=false;
    cfg.networks.forEach(n=>n.enabled=previewLock.type==='network'&&n.id===previewLock.id);
    cfg.creator.enabled=previewLock.type==='creator';
    cfg.media.enabled=previewLock.type==='media';
    return cfg;
  }
  // L'aperçu est un document intégré (srcdoc) qui charge exactement les fichiers de index.html : aucun Preview.html.
  const PREVIEW_SCRIPTS = ['JavaScript/data/pictograms.js', 'JavaScript/data/graphics.js', 'JavaScript/data/default-sounds.js', 'JavaScript/config/defaults.js', 'JavaScript/widget/timing.js', 'JavaScript/widget/audio.js', 'JavaScript/widget/widget.js'];
  function buildPreviewDocument() {
    return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><link rel="stylesheet" href="CSS/widget.css"></head><body><main id="stage" aria-label="Aperçu du widget"></main><script>window.LESAPAC_PREVIEW_MODE=true;<\/script>${PREVIEW_SCRIPTS.map(src => `<script src="${src}"><\/script>`).join('')}</body></html>`;
  }
  function schedulePreview(delay=48, force=false){
    // Même verrouillé, le panneau reçoit les nouveaux réglages. Seul le changement de scène est bloqué.
    if(previewTimer && !force)return;
    if(previewTimer){clearTimeout(previewTimer);previewTimer=null;}
    previewTimer=setTimeout(()=>{
      previewTimer=null;
      resizePreview();
      const cfg=previewConfig();
      try{$('#previewFrame').contentWindow?.postMessage({type:'LESAPAC_PREVIEW_CONFIG',config:cfg,hold:previewLock?clone(previewLock):null},'*');}catch(_){}
      queueDraftSave(850);
    },Math.max(0,delay));
  }
  function setPreviewLock(lock){
    previewLock=lock;
    renderNetworks();renderCreator();renderMedia();
    schedulePreview(0,true);
    if(lock)toast(t('previewFrozen'));
  }

  /* ================================================================
     8. Connexion au dossier « LeSapac Social Rotator »
     ----------------------------------------------------------------
     - Le dossier se choisit UNE seule fois ; Chrome en garde la référence (IndexedDB).
     - Config/connexion.js garde la trace de cette connexion dans le projet lui-même.
     - Aux lancements suivants : reconnexion automatique, ou un seul clic si Chrome redemande
       l'autorisation pour la session.
     - « Réinitialiser la connexion » (barre du haut) fait oublier le dossier choisi.
     ================================================================ */
  const HANDLE_DB = 'LeSapacSocialRotatorDB', HANDLE_STORE = 'handles', HANDLE_KEY = 'projectRoot';
  const PROJECT_DIRS = ['Config', 'Backup', 'Medias', 'Sons', 'Polices', 'Images/Importees'];
  const REQUIRED_FILES = [
    'Dashboard.html', 'CSS/widget.css', 'JavaScript/widget/widget.js', 'JavaScript/widget/audio.js',
    'JavaScript/data/pictograms.js', 'JavaScript/data/graphics.js', 'JavaScript/data/default-sounds.js', 'JavaScript/config/defaults.js'
  ];
  let rememberedHandle = null; // dossier mémorisé, en attente d'autorisation pour cette session

  /* ---- Accès aux sous-dossiers par chemin ("Images/Importees") ---- */
  async function dirAt(root, path, create = false) {
    let dir = root;
    for (const part of String(path).split('/').filter(Boolean)) dir = await dir.getDirectoryHandle(part, { create });
    return dir;
  }
  async function fileAt(root, path, create = false) {
    const parts = String(path).split('/').filter(Boolean);
    const name = parts.pop();
    return (await dirAt(root, parts.join('/'), create)).getFileHandle(name, { create });
  }
  async function writeFileAt(path, data) {
    const fh = await fileAt(folderHandle, path, true);
    const w = await fh.createWritable();
    try { await w.write(data); await w.close(); }
    catch (err) { try { await w.abort(); } catch (_) {} throw err; }
  }
  async function readTextAt(path) { return (await (await fileAt(folderHandle, path)).getFile()).text(); }
  async function ensureProjectDirectories(handle) { for (const p of PROJECT_DIRS) await dirAt(handle, p, true); }

  /* ---- Mémoire du dossier (IndexedDB) ---- */
  function openHandleDb() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(HANDLE_DB, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(HANDLE_STORE)) req.result.createObjectStore(HANDLE_STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function handleStore(mode, run) {
    const db = await openHandleDb();
    try {
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(HANDLE_STORE, mode);
        const req = run(tx.objectStore(HANDLE_STORE));
        tx.oncomplete = () => resolve(req?.result ?? null);
        tx.onerror = () => reject(tx.error);
      });
    } finally { db.close(); }
  }
  const rememberFolderHandle = async handle => { try { await handleStore('readwrite', s => s.put(handle, HANDLE_KEY)); } catch (_) {} };
  const readRememberedFolderHandle = async () => { try { return (await handleStore('readonly', s => s.get(HANDLE_KEY))) || null; } catch (_) { return null; } };
  const forgetFolderHandle = async () => { try { await handleStore('readwrite', s => s.delete(HANDLE_KEY)); } catch (_) {} };

  /* ---- Config/connexion.js : trace de la connexion dans le projet ---- */
  async function writeConnectionFile(handle, cleared = false) {
    const info = cleared ? null : { folder: handle.name, connectedAt: new Date().toISOString(), version: APP_VERSION };
    const text = `/* LeSapac Social Rotator · connexion au dossier (fichier généré automatiquement). */\nwindow.LESAPAC_CONNECTION = ${JSON.stringify(info)};\n`;
    const fh = await fileAt(handle, 'Config/connexion.js', true);
    const w = await fh.createWritable();
    await w.write(text);
    await w.close();
    window.LESAPAC_CONNECTION = info;
  }

  /* ---- Validation du dossier ---- */
  async function hasProjectStructure(handle) {
    try { for (const path of REQUIRED_FILES) await fileAt(handle, path); return true; } catch (_) { return false; }
  }
  async function permissionState(handle, request) {
    let perm = 'prompt';
    try { perm = await handle.queryPermission({ mode: 'readwrite' }); } catch (_) {}
    if (perm !== 'granted' && request) { try { perm = await handle.requestPermission({ mode: 'readwrite' }); } catch (_) {} }
    return perm;
  }
  /** Connecte un dossier. Retourne {ok:true} ou {ok:false, reason:'name'|'permission'|'structure', name?}. */
  async function establishFolderHandle(handle, { request = false } = {}) {
    if (handle.name !== PROJECT_FOLDER_NAME) return { ok: false, reason: 'name', name: handle.name };
    if (await permissionState(handle, request) !== 'granted') return { ok: false, reason: 'permission' };
    if (!await hasProjectStructure(handle)) return { ok: false, reason: 'structure' };
    await ensureProjectDirectories(handle);
    folderHandle = handle;
    rememberedHandle = null;
    await rememberFolderHandle(handle);
    try { await navigator.storage?.persist?.(); } catch (_) {}
    try { await writeConnectionFile(handle); } catch (_) {}
    refreshConnectionUi();
    await saveDraftToDisk();
    return { ok: true };
  }

  /* ---- Interface de connexion ---- */
  function refreshConnectionUi() {
    const connected = !!folderHandle;
    const pill = $('#projectStatus');
    if (pill) {
      pill.textContent = connected ? t('folderConnectedPill') : rememberedHandle ? t('folderNeedsPermission') : t('folderNotConnected');
      pill.classList.toggle('ok', connected);
      pill.classList.toggle('warn', !connected && !!rememberedHandle);
      pill.classList.toggle('bad', !connected && !rememberedHandle);
    }
    const connectBtn = $('#connectFolderBtn'), resetBtn = $('#resetConnectionBtn');
    if (connectBtn) { connectBtn.hidden = connected; connectBtn.textContent = rememberedHandle ? t('reconnectFolder') : t('connectFolder'); }
    if (resetBtn) resetBtn.hidden = !(connected || rememberedHandle);
  }

  const CONNECT_MODES = {
    first: { title: 'connFirstTitle', lead: 'connFirstLead', text: 'connFirstText', steps: ['connFirstStep1', 'connFirstStep2', 'connFirstStep3'], button: 'connFirstButton' },
    reconnect: { title: 'connReconnectTitle', lead: 'connReconnectLead', text: 'connReconnectText', steps: ['connReconnectStep1', 'connReconnectStep2'], button: 'connReconnectButton' },
    reselect: { title: 'connReselectTitle', lead: 'connReselectLead', text: 'connReselectText', steps: ['connFirstStep1', 'connFirstStep2', 'connFirstStep3'], button: 'connFirstButton' }
  };
  let connectMode = 'first';
  function openConnectModal(mode = connectMode, errorKey = '', errorName = '') {
    connectMode = mode;
    const m = CONNECT_MODES[mode] || CONNECT_MODES.first;
    $('#folderConnectTitle').textContent = t(m.title);
    $('#folderConnectLead').textContent = t(m.lead).replace('{name}', PROJECT_FOLDER_NAME);
    $('#folderConnectText').textContent = t(m.text).replace('{name}', PROJECT_FOLDER_NAME);
    $('#folderConnectSteps').innerHTML = m.steps.map(k => `<li>${esc(t(k).replace('{name}', PROJECT_FOLDER_NAME))}</li>`).join('');
    $('#connectNowBtn').textContent = t(m.button);
    showConnectError(errorKey, errorName);
    $('#folderConnectModal').hidden = false;
  }
  function showConnectError(key = '', name = '') {
    const box = $('#folderConnectError');
    if (!box) return;
    box.hidden = !key;
    box.textContent = key ? t(key).replace('{name}', PROJECT_FOLDER_NAME).replace('{found}', name) : '';
  }
  function connectFailureKey(result) {
    return result.reason === 'name' ? 'folderWrongName' : result.reason === 'structure' ? 'folderWrongStructure' : 'folderPermissionDenied';
  }

  /** Bouton « OK · Choisir le dossier » / « Reconnecter » / « Connecter le dossier ». */
  async function connectFolder() {
    if (!window.showDirectoryPicker) { openConnectModal(connectMode, 'chromeRequired'); return false; }
    try {
      // 1. Dossier mémorisé : un clic suffit, sans sélecteur.
      const remembered = rememberedHandle || await readRememberedFolderHandle();
      if (remembered) {
        const r = await establishFolderHandle(remembered, { request: true });
        if (r.ok) { $('#folderConnectModal').hidden = true; toast(t('folderConnected')); return true; }
      }
      // 2. Sélecteur Chrome (une seule fois).
      const options = { id: 'lesapac-social-rotator-root', mode: 'readwrite', startIn: remembered || 'documents' };
      const handle = await window.showDirectoryPicker(options);
      const result = await establishFolderHandle(handle, { request: true });
      if (!result.ok) { openConnectModal(connectMode, connectFailureKey(result), result.name || ''); return false; }
      $('#folderConnectModal').hidden = true;
      toast(t('folderConnected'));
      return true;
    } catch (err) {
      if (err?.name === 'AbortError') return false;
      openConnectModal(connectMode, err?.name === 'SecurityError' ? 'folderSystemFolder' : 'folderPermissionDenied');
      return false;
    }
  }

  async function resetConnection() {
    try { if (folderHandle) await writeConnectionFile(folderHandle, true); } catch (_) {}
    await forgetFolderHandle();
    folderHandle = null;
    rememberedHandle = null;
    window.LESAPAC_CONNECTION = null;
    refreshConnectionUi();
    $('#resetConnectionModal').hidden = true;
    toast(t('connectionReset'));
  }

  /** Au lancement : reconnexion automatique, sinon la fenêtre adaptée à la situation. */
  async function startConnection() {
    refreshConnectionUi();
    if (!window.showDirectoryPicker) { openConnectModal('first', 'chromeRequired'); return; }
    const remembered = await readRememberedFolderHandle();
    if (remembered) {
      rememberedHandle = remembered;
      const r = await establishFolderHandle(remembered, { request: false });
      if (r.ok) { toast(t('folderAutoConnected')); return; }
      refreshConnectionUi();
      openConnectModal(r.reason === 'permission' ? 'reconnect' : 'reselect');
      return;
    }
    openConnectModal(window.LESAPAC_CONNECTION ? 'reselect' : 'first');
  }

  /** Garantit un dossier connecté avant une écriture ; ouvre la fenêtre de connexion sinon. */
  async function ensureProjectConnection({ allowPicker = true } = {}) {
    if (folderHandle && await permissionState(folderHandle, true) === 'granted') return true;
    const remembered = folderHandle || rememberedHandle || await readRememberedFolderHandle();
    if (remembered && (await establishFolderHandle(remembered, { request: true })).ok) return true;
    if (!allowPicker) return false;
    openConnectModal(remembered ? 'reconnect' : (window.LESAPAC_CONNECTION ? 'reselect' : 'first'));
    return false;
  }

  /** Brouillon sur disque : Config/user-config.js (relu automatiquement au lancement suivant). */
  async function saveDraftToDisk() {
    if (!folderHandle) return false;
    try {
      if (await permissionState(folderHandle, false) !== 'granted') return false; // jamais de demande pendant l'édition
      await writeFileAt('Config/user-config.js', `/* Brouillon utilisateur généré automatiquement par le Dashboard (ne pas modifier à la main). */\nwindow.LESAPAC_USER_CONFIG = ${safeJson(state)};\n`);
      return true;
    } catch (_) { return false; }
  }

  /* ================================================================
     9. Appliquer : génération de index.html (autonome) pour OBS
     ----------------------------------------------------------------
     index.html est écrit à la racine du dossier UNIQUEMENT par le bouton « Appliquer et générer index.html ».
     Il embarque CSS, JavaScript, configuration, sons (par défaut + MP3 personnalisés), images, vidéos,
     polices : OBS n'a besoin d'aucun autre fichier.
     ================================================================ */
  const EXPORT_CSS = 'CSS/widget.css';
  const EXPORT_SCRIPTS_BEFORE_CONFIG = ['JavaScript/data/pictograms.js', 'JavaScript/data/graphics.js', 'JavaScript/data/default-sounds.js', 'JavaScript/config/defaults.js', 'JavaScript/widget/timing.js'];
  const EXPORT_SCRIPTS_AFTER_CONFIG = ['JavaScript/widget/audio.js', 'JavaScript/widget/widget.js'];
  const MIME_BY_EXT = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', mp3: 'audio/mpeg', mp4: 'video/mp4', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf' };
  const PROJECT_ASSET = /^(Images\/Importees|Medias|Sons|Polices)\//;

  const safeJson = value => JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(new RegExp(String.fromCharCode(0x2028), 'g'), '\\u2028')
    .replace(new RegExp(String.fromCharCode(0x2029), 'g'), '\\u2029');
  const safeScriptText = text => String(text || '').replace(/<\/script/gi, '<\\/script');
  const safeStyleText = text => String(text || '').replace(/<\/style/gi, '<\\/style');

  function blobToDataUrl(blob, mime) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const out = String(reader.result || '');
        resolve(mime && out.startsWith('data:application/octet-stream') ? out.replace('data:application/octet-stream', `data:${mime}`) : out);
      };
      reader.onerror = () => reject(reader.error || new Error('read'));
      reader.readAsDataURL(blob);
    });
  }
  async function readProjectAssetDataUrl(rel) {
    try {
      const file = await (await fileAt(folderHandle, rel)).getFile();
      return await blobToDataUrl(file, MIME_BY_EXT[rel.split('.').pop().toLowerCase()] || 'application/octet-stream');
    } catch (_) { throw Object.assign(new Error('assetMissing'), { file: rel }); }
  }
  /** Remplace tout chemin de fichier du projet (Sons/…, Medias/…, Polices/…, Images/Importees/…) par ses données. */
  async function inlineProjectAssets(value, cache = new Map()) {
    if (Array.isArray(value)) { const out = []; for (const item of value) out.push(await inlineProjectAssets(item, cache)); return out; }
    if (value && typeof value === 'object') { const out = {}; for (const [k, v] of Object.entries(value)) out[k] = await inlineProjectAssets(v, cache); return out; }
    if (typeof value === 'string' && PROJECT_ASSET.test(value)) {
      if (!cache.has(value)) cache.set(value, await readProjectAssetDataUrl(value));
      return cache.get(value);
    }
    return value;
  }

  /** Polices Google : le CSS et les fichiers WOFF2 (latin) sont intégrés pour que l'export fonctionne sans internet.
      En cas d'échec (hors ligne), index.html garde simplement le lien Google Fonts. */
  async function embedGoogleFont(font) {
    const url = String(font?.googleFontsUrl || '');
    if (font?.ownFont || !/^https:\/\/fonts\.googleapis\.com\//.test(url)) return '';
    const timeout = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };
    try {
      const css = await (await fetch(url, { signal: timeout(8000) })).text();
      const faces = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)].filter(m => ['latin', 'latin-ext'].includes(m[1])).map(m => m[2]);
      if (!faces.length) return '';
      const dataUrls = new Map(), groups = new Map();
      for (const face of faces) {
        const src = face.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/)?.[1];
        if (!src) return '';
        if (!dataUrls.has(src)) dataUrls.set(src, await blobToDataUrl(await (await fetch(src, { signal: timeout(8000) })).blob(), 'font/woff2'));
        const key = `${src}|${(face.match(/unicode-range:[^;]*/) || [''])[0]}|${(face.match(/font-style:\s*(\w+)/) || [])[1]}`;
        const weight = Number((face.match(/font-weight:\s*(\d+)/) || [])[1]) || 400;
        if (!groups.has(key)) groups.set(key, { face, src, weights: [] });
        groups.get(key).weights.push(weight);
      }
      return [...groups.values()].map(({ face, src, weights }) => {
        const lo = Math.min(...weights), hi = Math.max(...weights); // police variable : une seule police pour toutes les graisses
        return face.replace(/font-weight:\s*\d+/, `font-weight: ${lo === hi ? lo : `${lo} ${hi}`}`).replace(/url\([^)]*\)/, `url(${dataUrls.get(src)})`);
      }).join('\n');
    } catch (_) { return ''; }
  }

  function exportableState() { const cfg = clone(state); delete cfg.savedAt; return cfg; }

  async function buildStandaloneIndex() {
    const read = list => Promise.all(list.map(readTextAt));
    let css, before, after;
    try { [css, before, after] = await Promise.all([readTextAt(EXPORT_CSS), read(EXPORT_SCRIPTS_BEFORE_CONFIG), read(EXPORT_SCRIPTS_AFTER_CONFIG)]); }
    catch (_) { throw new Error('exportResourcesMissing'); }
    const cfg = await inlineProjectAssets(exportableState());
    const fontCss = await embedGoogleFont(cfg.font);
    if (fontCss) cfg.font.googleFontsUrl = ''; // police intégrée : plus besoin du lien Google
    const script = text => `<script>${safeScriptText(text)}</script>`;
    return [
      '<!doctype html>',
      '<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">',
      '<title>LeSapac Social Rotator Widget</title>',
      `<style>${safeStyleText(css)}</style>`,
      fontCss ? `<style id="embeddedFont">${safeStyleText(fontCss)}</style>` : '',
      '</head><body>',
      '<main aria-label="LeSapac Social Rotator" id="stage"></main>',
      before.map(script).join(''),
      `<script>window.LESAPAC_USER_CONFIG = ${safeJson(cfg)};</script>`,
      after.map(script).join(''),
      '</body></html>'
    ].join('\n');
  }

  async function exportStandaloneIndex() {
    if (!await ensureProjectConnection({ allowPicker: true })) throw new Error('assetConnectRequired');
    const html = await buildStandaloneIndex();
    await writeFileAt('index.html', html);
    const written = (await (await fileAt(folderHandle, 'index.html')).getFile()).size;
    if (written < new Blob([html]).size) throw new Error('exportIncomplete');
    await saveDraftToDisk(); // le brouillon n'est rafraîchi qu'après une publication réussie
    return { bytes: written };
  }

  async function saveAll() {
    persistDraftLocally();
    schedulePreview(0);
    setStatus(t('saveWorking'), 'warn');
    let result = null;
    try { result = await exportStandaloneIndex(); }
    catch (err) {
      const key = String(err?.message || '');
      const message = I18N[currentLang]?.[key] || I18N.fr[key];
      toast(message ? message.replace('{file}', err?.file || '') : t('browserSaveFallback'), true);
    }
    if (result) { setStatus(t('applied'), 'ok'); toast(`${t('applied')} (${Math.round(result.bytes / 1024)} Ko)`); }
    else setStatus(t('ready'), 'warn');
  }

  /* ================================================================
     10. Sauvegardes manuelles (JSON) et réinitialisation
     ================================================================ */
  const backupTimestamp = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`; };
  async function exportBackup() {
    const name = `LeSapac-Social-Rotator-${backupTimestamp()}.json`;
    const json = JSON.stringify(exportableState(), null, 2);
    if (folderHandle && await permissionState(folderHandle, true) === 'granted') {
      try { await writeFileAt(`${BACKUP_FOLDER}/${name}`, json); toast(t('backupWritten').replace('{file}', `${BACKUP_FOLDER}/${name}`)); return; } catch (_) {}
    }
    // Sans dossier connecté : téléchargement classique.
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(t('backupWritten').replace('{file}', name));
  }
  function parseImportedConfig(text) {
    const trimmed = text.trim();
    if (trimmed.startsWith('{')) return JSON.parse(trimmed);
    const m = trimmed.match(/window\.LESAPAC_USER_CONFIG\s*=\s*([\s\S]*?);?\s*$/);
    if (!m) throw new Error('format');
    return JSON.parse(m[1]);
  }
  async function importConfig(file) {
    try {
      if (file.size > 60 * 1024 * 1024) throw new Error('size');
      state = normalizeState(migrateLocalPaths(parseImportedConfig(await file.text())));
      previewLock = null;
      renderAll(); queueDraftSave(0);
      void ensureKeyboardAnalysis();
      toast(t('configImported'));
    } catch (_) { toast(t('configReadError'), true); }
  }
  async function resetAll() {
    if (!await askConfirm({ title: t('confirmResetAllTitle'), text: t('confirmResetAllText'), confirmLabel: t('confirmResetAllButton'), danger: true })) return;
    state = normalizeState(applyDashboardDefaults(defaults));
    openEditors.clear(); previewLock = null;
    persistDraftLocally(); renderAll(); queueDraftSave(0);
    setStatus(t('ready'), 'warn'); toast(t('allReset'));
  }

  /* ================================================================
     Boutons et fenêtres
     ================================================================ */
  function bindButtons() {
    const on = (selector, event, handler) => $(selector)?.addEventListener(event, handler);
    const closeOnBackdrop = (selector, close = () => { $(selector).hidden = true; }) => on(selector, 'click', e => { if (e.target === $(selector)) close(); });

    /* Réseaux */
    on('#addNetworkBtn', 'click', addCustomNetwork);
    on('#showAllNetworksBtn', 'click', () => { state.networks.forEach(n => { n.enabled = true; }); renderNetworks(); renderTiming(); schedulePreview(); });
    on('#hideAllNetworksBtn', 'click', () => { state.networks.forEach(n => { n.enabled = false; }); renderNetworks(); renderTiming(); schedulePreview(); });
    on('#hideDisabledNetworks', 'change', e => { hideDisabledNetworks = e.target.checked; localStorage.setItem('lsrHideDisabledNetworks', hideDisabledNetworks ? '1' : '0'); renderNetworks(); });

    /* Barre du bas : le SEUL bouton qui génère index.html */
    on('#saveAllBtn', 'click', saveAll);
    on('#resetAllBtn', 'click', resetAll);

    /* Connexion au dossier */
    on('#connectFolderBtn', 'click', () => { if (rememberedHandle) openConnectModal('reconnect'); else openConnectModal(window.LESAPAC_CONNECTION ? 'reselect' : 'first'); });
    on('#connectNowBtn', 'click', connectFolder);
    on('#connectLaterBtn', 'click', () => { $('#folderConnectModal').hidden = true; });
    on('#resetConnectionBtn', 'click', () => { $('#resetConnectionModal').hidden = false; });
    on('#cancelResetConnectionBtn', 'click', () => { $('#resetConnectionModal').hidden = true; });
    on('#confirmResetConnectionBtn', 'click', resetConnection);
    closeOnBackdrop('#resetConnectionModal');

    /* Formats de fichiers */
    on('#assetRulesBtn', 'click', showAssetRules);
    on('#closeAssetRulesModal', 'click', () => { $('#assetRulesModal').hidden = true; });
    on('#assetRulesDoneBtn', 'click', () => { $('#assetRulesModal').hidden = true; });
    closeOnBackdrop('#assetRulesModal');

    /* Sauvegarde / import */
    on('#exportBackupBtn', 'click', exportBackup);
    on('#importConfigInput', 'change', e => { if (e.target.files?.[0]) importConfig(e.target.files[0]); e.target.value = ''; });

    /* Aperçu : zoom, relance et déblocage de l'audio (Chrome exige un vrai geste) */
    const unlockPreviewAudio = () => {
      testEngine.unlock();
      try { $('#previewFrame').contentWindow?.postMessage({ type: 'LESAPAC_UNLOCK_AUDIO' }, '*'); } catch (_) {}
    };
    on('#replayPreviewBtn', 'click', () => { unlockPreviewAudio(); $('#previewFrame').contentWindow?.postMessage({ type: 'LESAPAC_PLAY' }, '*'); });
    on('#previewFrame', 'load', () => schedulePreview(50));
    on('#zoomInBtn', 'click', () => setPreviewZoom(previewZoom + .1));
    on('#zoomOutBtn', 'click', () => setPreviewZoom(previewZoom - .1));
    document.addEventListener('pointerdown', unlockPreviewAudio, { passive: true });
    document.addEventListener('keydown', unlockPreviewAudio, { passive: true });

    /* Aide */
    const readmePath = () => `Documentation/README_${currentLang.toUpperCase()}.txt`;
    on('#helpBtn', 'click', () => { $('#helpReadme').textContent = window.LESAPAC_README?.[currentLang] || window.LESAPAC_README?.fr || ''; $('#helpModal').hidden = false; });
    on('#closeHelpModal', 'click', () => { $('#helpModal').hidden = true; });
    on('#helpDoneBtn', 'click', () => { $('#helpModal').hidden = true; });
    closeOnBackdrop('#helpModal');
    on('#openReadmeBtn', 'click', () => window.open(readmePath(), '_blank', 'noopener'));

    /* Navigation, placement, langue */
    $$('#sectionNav [data-jump]').forEach(btn => btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.dataset.jump);
      if (!panel) return;
      if (panel.classList.contains('is-collapsed')) panel.querySelector('.panel-collapse-toggle')?.click();
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
    on('#placementGrid', 'click', e => {
      const btn = e.target.closest('[data-placement]');
      if (!btn || btn.disabled) return;
      state.widget.placement = btn.dataset.placement;
      renderPlacementPicker(); schedulePreview(40);
    });
    $$('.language-switch [data-lang]').forEach(btn => btn.addEventListener('click', () => setLanguage(btn.dataset.lang)));

    /* Fenêtres d'avertissement (taille du widget, couleur globale) */
    on('#cancelSizeBtn', 'click', () => {
      state.widget.customSizeEnabled = false; $('#customSizeEnabled').checked = false; $('#customSizeFields').classList.remove('enabled');
      $('#sizeWarningModal').hidden = true; renderMedia(); resizePreview(); schedulePreview();
    });
    on('#confirmSizeBtn', 'click', () => {
      state.widget.customSizeEnabled = true; $('#customSizeEnabled').checked = true; $('#customSizeFields').classList.add('enabled');
      $('#sizeWarningModal').hidden = true; renderMedia(); resizePreview(); schedulePreview();
    });
    closeOnBackdrop('#sizeWarningModal', () => $('#cancelSizeBtn').click());
    on('#closeGlobalColorModal', 'click', () => { $('#globalColorModal').hidden = true; });
    on('#cancelGlobalColorBtn', 'click', () => { $('#globalColorModal').hidden = true; });
    on('#confirmGlobalColorBtn', 'click', applyGlobalTextColor);
    closeOnBackdrop('#globalColorModal');
    closeOnBackdrop('#folderConnectModal', () => { $('#folderConnectModal').hidden = true; });

    window.addEventListener('resize', resizePreview);
    // Échap ferme la fenêtre ouverte (sauf l'avertissement de taille, qui demande un choix).
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      $$('.modal-backdrop:not([hidden])').forEach(modal => { if (modal.id === 'sizeWarningModal') $('#cancelSizeBtn').click(); else if (modal.id === 'confirmModal') $('#confirmCancelBtn').click(); else modal.hidden = true; });
    });
  }

  /* ================================================================
     11. Démarrage
     ================================================================ */
  loadState();
  renderAll();
  setupPanelCollapsibles();
  bindGlobal();
  bindNetworkEvents();
  bindCursorEvents();
  bindButtons();
  $('#previewFrame').srcdoc = buildPreviewDocument(); // l'aperçu utilise le même moteur que index.html
  updateTypingInfo();
  setTimeout(async () => { await startConnection(); void ensureKeyboardAnalysis(); }, 120);
})();
