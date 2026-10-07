/* LeSapac Social Rotator · configuration par défaut.
   Durées par défaut des éléments : plage sûre de 3,50 s à 30,00 s. */
window.DASHBOARD_DEFAULT_DURATIONS = {
      tiktok: 3.50,
      youtube: 3.50,
      instagram: 3.50,
      kick: 3.50,
      twitch: 3.50,
      snapchat: 3.50,
      x: 3.50,
      threads: 3.50
    };
    window.DASHBOARD_DEFAULT_CREATOR_DURATION = 4.70; // Code créateur : 4,70 s
    window.DASHBOARD_DEFAULT_MEDIA_DURATION = 5.00; // Média / bannière : 5 s
    window.DASHBOARD_DEFAULT_LOOP_SECONDS = 600; // Cycle complet : 600 s = 10 min

(() => {
  const network = (id, name, handle, button, followed, pictogram, accent, buttonBg, buttonText = '#FFFFFF', logoBg = '#111318', duration = 3.50, followAnimation = 'pulse', cardBorder = '#303540', logoColor = '#FFFFFF') => ({
    id, name, enabled: true, duration, handle, button, followed, pictogram,
    custom: false,
    subcategories: {
      enabled: false,
      items: [],
      colors: { background: '#171C24', border: '#313946', text: '#FFFFFF' }
    },
    bell: {
      enabled: id === 'youtube',
      style: 'flat',
      animation: 'ring',
      color: '#FFFFFF',
      background: '#242A33',
      customImage: ''
    },
    layout: { buttonGap: 30 },
    animation: { enter: 'slideUp', follow: followAnimation },
    colors: {
      cardBackground: '#0E1117',
      cardBorder,
      cardBorderWidth: 1,
      text: '#FFFFFF',
      buttonBackground: buttonBg,
      buttonText,
      followedBackground: '#252A33',
      followedText: '#FFFFFF',
      accent,
      logoBoxBackground: logoBg,
      logoBoxBorder: accent,
      logoBoxBorderWidth: 2,
      logoColor
    }
  });

  window.LESAPAC_DEFAULT_CONFIG = {
    version: '6.4.0',
    widget: {
      customSizeEnabled: false,
      width: 1920,
      height: 1080,
      backgroundColor: '#000000',
      backgroundOpacity: 0,
      // Cadre global optionnel affiché à l'intérieur du canevas OBS.
      // Il permet de créer un fond cadré sans modifier la taille réelle de la source navigateur.
      frame: {
        enabled: false,
        // En mode automatique le cadre suit l'élément réellement affiché.
        // La bannière est donc toujours centrée dans le même cadre que les cartes.
        followContent: true,
        paddingX: 36,
        paddingY: 28,
        followMs: 220,
        width: 1600,
        height: 760,
        backgroundColor: '#000000',
        backgroundOpacity: 0,
        borderWidth: 0,
        borderColor: '#FFFFFF',
        radius: 32
      },
      cardWidth: 980,
      cardRadius: 34,
      cardPadding: 32,
      uniformWidth: false,
      uniformHeight: false,
      sceneScale: 1,
      verticalOffset: 0,
      buttonGap: 30,
      placement: 'center'
    },
    playback: {
      autoplay: true,
      loopEnabled: true,
      loopRestartSeconds: 600
    },
    font: {
      family: 'Fredoka',
      googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&display=swap',
      weight: 700,
      color: '#FFFFFF',
      ownFont: false,
      customFile: '',
      customFileName: ''
    },
    cursor: {
      enabled: true,
      preset: 'windows11',
      customImage: '',
      size: 36,
      rippleColor: '#FFFFFF',
      travelSeconds: 0.46
    },
    audio: {
      muted: false,
      volume: 0.7,
      followSound: 'click',
      bellSound: 'ding',
      keyboardSound: 'keyboard',
      followCustomFile: '',
      followCustomFileName: '',
      bellCustomFile: '',
      bellCustomFileName: '',
      keyboardCustomFile: '',
      keyboardCustomFileName: ''
    },
    networks: [
      network('tiktok', 'TikTok', '@LeSapac_Twitch', 'Suivre', 'Suivi', 'tiktok', '#25F4EE', '#FE2C55', '#FFFFFF', '#0D0D10', 3.50, 'pulse', '#303540', '#FFFFFF'),
      network('youtube', 'YouTube', 'LeSapacTwitch', "S'abonner", 'Abonné', 'youtube', '#FF0033', '#FF0033', '#FFFFFF', '#FFFFFF', 3.50, 'pulse', '#303540', '#FF0033'),
      network('instagram', 'Instagram', '@LeSapac', 'Suivre', 'Suivi', 'instagram', '#E1306C', '#0095F6', '#FFFFFF', '#FFFFFF', 3.50, 'pulse', '#F56040', '#E1306C'),
      network('kick', 'Kick', 'LeSapac', 'Suivre', 'Suivi', 'kick', '#53FC18', '#53FC18', '#0B1308', '#101810', 3.50, 'bounce', '#303540', '#53FC18'),
      network('twitch', 'Twitch', 'LeSapac', 'Suivre', 'Suivi', 'twitch', '#9146FF', '#9146FF', '#FFFFFF', '#FFFFFF', 3.50, 'pulse', '#303540', '#9146FF'),
      network('snapchat', 'Snapchat', 'LeSapac', 'Ajouter', 'Ajouté', 'snapchat', '#FFFC00', '#FFFC00', '#111111', '#FFFC00', 3.50, 'bounce', '#303540', '#111111'),
      network('x', 'X', 'LeSapac', 'Suivre', 'Suivi', 'x', '#FFFFFF', '#FFFFFF', '#050505', '#FFFFFF', 3.50, 'none', '#303540', '#111111'),
      network('threads', 'Threads', 'LeSapac', 'Suivre', 'Suivi', 'threads', '#FFFFFF', '#FFFFFF', '#050505', '#FFFFFF', 3.50, 'pulse', '#303540', '#111111')
    ],
    creator: {
      enabled: true,
      duration: 4.70,
      title: 'SOUTENEZ UN CRÉATEUR',
      description: 'Déclarez votre soutien à un créateur. Saisissez son code ci-dessous.',
      code: 'SAPAC',
      button: 'OK',
      resultPrefix: 'CODE CRÉATEUR :',
      footerBefore: 'Soutiens LeSapac dans la boutique',
      footerAfter: '✓ Merci pour ton soutien 💙',
      animation: {
        enter: 'zoom',
        success: 'pulse'
      },
      colors: {
        outerBorder: '#EEEEEE',
        panelBackground: '#2F2F2F',
        footerBackground: '#191919',
        title: '#FFFFFF',
        description: '#DEDEDE',
        inputBackground: '#EFEFEF',
        inputText: '#181818',
        buttonBackground: '#383838',
        buttonText: '#F4F4F4',
        accent: '#F6C433',
        resultText: '#00AEEF',
        thanksText: '#00AEEF'
      }
    },
    media: {
      enabled: false,
      source: '',
      fileName: '',
      type: 'image',
      format: 'rectangle',
      zoom: 1,
      cropX: 50,
      cropY: 50,
      duration: 5.0,
      videoLoop: true,
      muted: true,
      volume: 0,
      animation: 'zoom'
    }
  };
})();
