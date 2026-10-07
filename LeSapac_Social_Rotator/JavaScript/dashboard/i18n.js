/* LeSapac Social Rotator · traductions du Dashboard (FR / EN / DE). */
(() => {
  'use strict';
  const I18N = {
    fr: {
      dashboardTitle:'Tableau de bord', dashboardSubtitle:'LeSapac Social Rotator · configuration complète du widget', ready:'Prêt', connectFolder:'Connecter le dossier', importConfig:'Importer',
      quickSettings:'RÉGLAGES RAPIDES', timelineTitle:'Chronologie du widget', timelineHelp:'Durée de chaque réseau et intervalle de relance. Les valeurs sont en secondes.', autoRestart:'Relance automatique', loopExample:'Exemple : 600 = 10 minutes', creatorCode:'CODE CRÉATEUR',
      global:'GLOBAL', widgetAppearance:'Widget & apparence', widgetWidth:'Largeur', widgetHeight:'Hauteur', fixedScale:'Échelle fixe', fixedScaleHelp:'100 % = taille normale. Cette échelle ne change pas automatiquement.', globalButtonGap:'Espacement texte / bouton Suivre', globalButtonGapHelp:'Applique la valeur à tous les réseaux. Tu peux ensuite affiner un réseau dans « Modifier ».', fontPreset:'Police prédéfinie', fontName:'Nom de la police', fontWeight:'Graisse de police', fontUrl:'URL Google Fonts', fontUrlHelp:'Optionnel si tu utilises une police prédéfinie.', ownFont:"J'ai ma propre police", ownFontHelp:'Formats conseillés : WOFF2, WOFF, TTF ou OTF. Le fichier personnalisé est copié dans Polices/.', globalFontColor:'Couleur globale des textes', applyEverywhere:'Appliquer à tous les textes', widgetBg:'Couleur de fond du widget', widgetOpacity:'Transparence du fond', opacityHelp:'0 % = totalement transparent', cardWidth:'Largeur de la carte', cardRadius:'Arrondi de la carte', cardPadding:'Marge intérieure de la carte', verticalOffset:'Décalage vertical', globalScale:'Échelle globale', enableLoop:'Activer la boucle',
      cursor:'CURSEUR', pointerClick:'Pointeur & clic', browseCursors:'Parcourir les curseurs', showCursor:'Afficher le curseur', size:'Taille', travelSpeed:'Vitesse de déplacement', rippleColor:'Couleur du clic', customCursor:'Curseur personnalisé', customCursorHelp:'Un fichier sélectionné remplace le curseur prédéfini.',
      networks:'RÉSEAUX', independentSettings:'Paramètres indépendants', networkHelp:'Utilise « Modifier » pour ouvrir uniquement le réseau que tu souhaites configurer.', addCustomNetwork:'Ajouter un réseau personnalisé', addCustomNetworkHelp:'Crée une nouvelle carte vide à configurer librement.', show:'Afficher', reset:'Réinitialiser', preview:'APERÇU', previewTitle:'Prévisualisation', previewHelp:'L’aperçu est mis à jour automatiquement. Les boutons + et − permettent de zoomer sans modifier la taille réelle du widget.', findMe:'Retrouve-moi', readyToApply:'Prêt à appliquer tes réglages ?', saveHint:'Tes réglages sont sauvegardés automatiquement. Ce bouton final génère uniquement maintenant le fichier OBS/index.html autonome prêt à utiliser.', resetAll:'Réinitialiser tout', saveApply:'Appliquer et générer index.html',
      firstLaunch:'CONNEXION', folderConnectionTitle:'Connexion au dossier du widget', folderSelectImportant:'Sélectionne le dossier « LeSapac Social Rotator » si ton navigateur te demande un dossier.', folderConnectionText:'La connexion au dossier et l’application directe des réglages sont prévues pour Google Chrome. Sélectionne ensuite le dossier « LeSapac Social Rotator ».', folderStep1:'Ouvre Dashboard.html avec Google Chrome.', folderStep2:'Clique sur « Connecter le dossier ».', folderStep3:'Si une fenêtre de sélection apparaît, choisis exactement « LeSapac Social Rotator ».', later:'Plus tard', connectNow:'Connecter maintenant', warning:'ATTENTION', globalColorTitle:'Appliquer une couleur globale', globalColorWarning:'Attention, cela modifie tous les textes. Si vous souhaitez modifier seulement une catégorie, vous pouvez la configurer indépendamment dans ses paramètres.', cancel:'Annuler', cursors:'CURSEURS', chooseCursor:'Choisir un curseur', browseImage:'Parcourir une image', done:'Terminé',
      modify:'Modifier', close:'Fermer', delete:'Supprimer', moveUp:'Monter', moveDown:'Descendre', content:'Contenu', contentHelp:'Textes et pictogramme propres à ce réseau', networkName:'Nom du réseau', mainText:'Pseudo / texte principal', duration:'Durée', buttonText:'Texte du bouton', followedText:'Texte après clic', buttonGap:'Espacement texte / bouton', networkLogo:'Pictogramme du réseau', logoPath:'Ou URL / chemin du logo', animations:'Animations', animationsHelp:'Indépendantes pour ce réseau', enterAnimation:'Animation d’entrée', followedAnimation:'Animation du bouton après clic', colors:'Couleurs', colorsHelp:'Palette + code HEX', cardBackground:'Fond carte', border:'Bordure', mainTextColor:'Texte principal', buttonColor:'Bouton', buttonTextColor:'Texte bouton', followedColor:'Bouton suivi', followedTextColor:'Texte suivi', accent:'Accent / effet', logoBackground:'Fond du pictogramme',
      bell:'Cloche', bellHelp:'Disponible indépendamment sur chaque réseau', enableBell:'Afficher une cloche après le suivi', bellStyle:'Style de cloche', bellAnimation:'Animation de la cloche', bellColor:'Couleur de la cloche', bellBackground:'Fond de la cloche', customBell:'Cloche personnalisée', customBellHelp:'PNG, WebP ou SVG. Si un fichier est choisi, il remplace le style prédéfini.',
      subcategories:'Sous-catégories', enable:'Activer', noSubcategories:'Aucune sous-catégorie. Elles restent invisibles tant que cette option n’est pas activée.', addSubcategory:'+ Ajouter une sous-catégorie', subcategoryText:'Texte', subcategory:'Sous-catégorie', subBg:'Fond sous-catégorie', subBorder:'Bordure sous-catégorie', subText:'Texte sous-catégorie',
      customNetwork:'Réseau personnalisé', placeholderHandle:'@Pseudo', follow:'Suivre', followed:'Suivi', enterSlideUp:'Glisse du bas', enterSlideLeft:'Glisse de gauche', enterZoom:'Zoom', enterFade:'Fondu', animPop:'Pop', animPulse:'Pulse', animBounce:'Rebond', animGlow:'Lueur', animShake:'Secousse', animSlide:'Glisse', animNone:'Aucun',
      creatorDuration:'Durée', creatorValue:'Code créateur', title:'Titre', description:'Description', prefixResult:'Préfixe résultat', beforeValidation:'Texte avant validation', afterValidation:'Texte après validation', creatorColors:'Couleurs du code créateur', creatorColorsHelp:'Le résultat et le merci sont en bleu Fortnite par défaut', soundEffects:'EFFETS SONORES', soundSettings:'Son du widget', soundHelp:'Réglages globaux des sons déclenchés pendant les animations.', volume:'Volume', mute:'Muet', followSound:'Son du suivi', bellSound:'Son de la cloche', soundNone:'Aucun', soundClick:'Clic', soundDing:'Ding', soundObsNote:'OBS : dans les propriétés de la Source Navigateur, coche « Contrôler l’audio via OBS ». Les sons utilisent désormais des lecteurs audio persistants et sont relancés à chaque clic ou frappe. Les scènes sont limitées de 3,50 à 30,00 s avec 0,50 s de marge de sécurité. « Aucun » désactive uniquement le son concerné.', panel:'Panneau', panelFooter:'Pied de panneau', input:'Champ', inputText:'Texte champ', thanksText:'Texte Merci', resultText:'Code créateur : SAPAC',
      customOption:'Autre / personnalisée', customFontLoaded:'Police personnalisée chargée', imageTooHeavy:'Image trop lourde.', fontTooHeavy:'Police trop lourde.', configImported:'Configuration importée. Clique sur le bouton final Appliquer pour générer le index.html OBS.', configReadError:'Impossible de lire ce fichier de configuration.', networkReset:'Réseau réinitialisé.', creatorReset:'Code créateur réinitialisé.', allReset:'Tous les paramètres ont été réinitialisés.', confirmResetAll:'Réinitialiser tous les réseaux, couleurs, textes, pictogrammes, cloches, sons, curseur et dimensions ?', confirmDeleteNetwork:'Supprimer ce réseau ?', saveWorking:'Sauvegarde…', applied:'Appliqué', folderConnected:'Dossier connecté', folderWrong:'Le dossier sélectionné ne semble pas être « LeSapac Social Rotator ».', serverConnected:'Le dossier LeSapac Social Rotator est connecté.', configDownloaded:'Configuration téléchargée', browserSaveFallback:'Connecte d’abord le dossier « LeSapac Social Rotator » avec Google Chrome.', globalColorApplied:'Couleur appliquée à tous les textes.',
      customCursorLabel:'Curseur personnalisé', importedImage:'Image importée', folderSelectFirefox:'Dossier reconnu.', seconds:'sec'
    },
    en: {
      dashboardTitle:'Dashboard', dashboardSubtitle:'LeSapac Social Rotator · full widget configuration', ready:'Ready', connectFolder:'Connect folder', importConfig:'Import', quickSettings:'QUICK SETTINGS', timelineTitle:'Widget timeline', timelineHelp:'Duration of each network and restart interval. Values are in seconds.', autoRestart:'Automatic restart', loopExample:'Example: 600 = 10 minutes', creatorCode:'CREATOR CODE', global:'GLOBAL', widgetAppearance:'Widget & appearance', widgetWidth:'Width', widgetHeight:'Height', fixedScale:'Fixed scale', fixedScaleHelp:'100% = normal size. This scale does not change automatically.', globalButtonGap:'Text / Follow button spacing', globalButtonGapHelp:'Applies the value to every network. You can then fine-tune a network in Edit.', fontPreset:'Font preset', fontName:'Font name', fontWeight:'Font weight', fontUrl:'Google Fonts URL', fontUrlHelp:'Optional when using a preset font.', ownFont:'I have my own font', ownFontHelp:'Recommended: WOFF2, WOFF, TTF or OTF. The custom file is copied to Polices/.', globalFontColor:'Global text color', applyEverywhere:'Apply to all text', widgetBg:'Widget background color', widgetOpacity:'Background transparency', opacityHelp:'0% = fully transparent', cardWidth:'Card width', cardRadius:'Card radius', cardPadding:'Card inner padding', verticalOffset:'Vertical offset', globalScale:'Global scale', enableLoop:'Enable loop', cursor:'CURSOR', pointerClick:'Pointer & click', browseCursors:'Browse cursors', showCursor:'Show cursor', size:'Size', travelSpeed:'Movement speed', rippleColor:'Click color', customCursor:'Custom cursor', customCursorHelp:'A selected file replaces the preset cursor.', networks:'NETWORKS', independentSettings:'Independent settings', networkHelp:'Use “Edit” to open only the network you want to configure.', addCustomNetwork:'Add custom network', addCustomNetworkHelp:'Create a blank card you can configure freely.', show:'Show', reset:'Reset', preview:'PREVIEW', previewTitle:'Preview', previewHelp:'The preview updates automatically. + and − zoom without changing the real widget size.', findMe:'Find me', readyToApply:'Ready to apply your settings?', saveHint:'Your settings are saved automatically. This final button generates the standalone OBS/index.html only now.', resetAll:'Reset all', saveApply:'Apply and generate index.html', firstLaunch:'CONNECTION', folderConnectionTitle:'Connect the widget folder', folderSelectImportant:'Select the “LeSapac Social Rotator” folder if your browser asks for a folder.', folderConnectionText:'Folder connection and direct saving are designed for Google Chrome. Then select the “LeSapac Social Rotator” folder.', folderStep1:'Open Dashboard.html with Google Chrome.', folderStep2:'Click “Connect folder”.', folderStep3:'If a folder picker appears, select exactly “LeSapac Social Rotator”.', later:'Later', connectNow:'Connect now', warning:'WARNING', globalColorTitle:'Apply global color', globalColorWarning:'Warning: this changes all text. If you only want to change one category, configure it independently in that category.', cancel:'Cancel', cursors:'CURSORS', chooseCursor:'Choose a cursor', browseImage:'Browse image', done:'Done', modify:'Edit', close:'Close', delete:'Delete', moveUp:'Move up', moveDown:'Move down', content:'Content', contentHelp:'Text and pictogram for this network', networkName:'Network name', mainText:'Handle / main text', duration:'Duration', buttonText:'Button text', followedText:'Text after click', buttonGap:'Text / button spacing', networkLogo:'Network pictogram', logoPath:'Or logo URL / path', animations:'Animations', animationsHelp:'Independent for this network', enterAnimation:'Entry animation', followedAnimation:'Button animation after click', colors:'Colors', colorsHelp:'Picker + HEX code', cardBackground:'Card background', border:'Border', mainTextColor:'Main text', buttonColor:'Button', buttonTextColor:'Button text', followedColor:'Followed button', followedTextColor:'Followed text', accent:'Accent / effect', logoBackground:'Pictogram background', bell:'Bell', bellHelp:'Available independently for every network', enableBell:'Show a bell after following', bellStyle:'Bell style', bellAnimation:'Bell animation', bellColor:'Bell color', bellBackground:'Bell background', customBell:'Custom bell', customBellHelp:'PNG, WebP or SVG. A selected file replaces the preset style.', subcategories:'Subcategories', enable:'Enable', noSubcategories:'No subcategory. They remain hidden until this option is enabled.', addSubcategory:'+ Add subcategory', subcategoryText:'Text', subcategory:'Subcategory', subBg:'Subcategory background', subBorder:'Subcategory border', subText:'Subcategory text', customNetwork:'Custom network', placeholderHandle:'@Handle', follow:'Follow', followed:'Following', enterSlideUp:'Slide up', enterSlideLeft:'Slide left', enterZoom:'Zoom', enterFade:'Fade', animPop:'Pop', animPulse:'Pulse', animBounce:'Bounce', animGlow:'Glow', animShake:'Shake', animSlide:'Slide', animNone:'None', creatorDuration:'Duration', creatorValue:'Creator code', title:'Title', description:'Description', prefixResult:'Result prefix', beforeValidation:'Text before validation', afterValidation:'Text after validation', creatorColors:'Creator code colors', creatorColorsHelp:'The result and thanks are Fortnite blue by default', soundEffects:'SOUND EFFECTS', soundSettings:'Widget sound', soundHelp:'Global sound settings for animation events.', volume:'Volume', mute:'Mute', followSound:'Follow sound', bellSound:'Bell sound', soundNone:'None', soundClick:'Click', soundDing:'Ding', soundObsNote:'OBS: enable “Control audio via OBS” in Browser Source properties. Sounds now use persistent audio players and restart on every click or keypress. Scenes are limited to 3.50–30.00 s with a 0.50 s safety margin. “None” disables only that sound.', panel:'Panel', panelFooter:'Panel footer', input:'Input', inputText:'Input text', thanksText:'Thanks text', resultText:'Creator code: SAPAC', customOption:'Other / custom', customFontLoaded:'Custom font loaded', imageTooHeavy:'Image is too large.', fontTooHeavy:'Font is too large.', configImported:'Configuration imported. Click the final Apply button to generate the OBS index.html.', configReadError:'Unable to read this configuration file.', networkReset:'Network reset.', creatorReset:'Creator code reset.', allReset:'All settings have been reset.', confirmResetAll:'Reset all networks, colors, texts, pictograms, bells, sounds, cursor and dimensions?', confirmDeleteNetwork:'Delete this network?', saveWorking:'Saving…', applied:'Applied', folderConnected:'Folder connected', folderWrong:'The selected folder does not appear to be “LeSapac Social Rotator”.', serverConnected:'LeSapac Social Rotator folder is connected.', configDownloaded:'Configuration downloaded', browserSaveFallback:'First connect the “LeSapac Social Rotator” folder with Google Chrome.', globalColorApplied:'Color applied to all text.', customCursorLabel:'Custom cursor', importedImage:'Imported image', folderSelectFirefox:'Folder recognized.', seconds:'sec'
    },
    de: {
      dashboardTitle:'Dashboard', dashboardSubtitle:'LeSapac Social Rotator · vollständige Widget-Konfiguration', ready:'Bereit', connectFolder:'Ordner verbinden', importConfig:'Importieren', quickSettings:'SCHNELLEINSTELLUNGEN', timelineTitle:'Widget-Zeitachse', timelineHelp:'Dauer jedes Netzwerks und Neustartintervall. Werte in Sekunden.', autoRestart:'Automatischer Neustart', loopExample:'Beispiel: 600 = 10 Minuten', creatorCode:'CREATOR-CODE', global:'GLOBAL', widgetAppearance:'Widget & Darstellung', widgetWidth:'Breite', widgetHeight:'Höhe', fixedScale:'Feste Skalierung', fixedScaleHelp:'100 % = normale Größe. Diese Skalierung ändert sich nicht automatisch.', globalButtonGap:'Abstand Text / Folgen-Button', globalButtonGapHelp:'Wendet den Wert auf alle Netzwerke an. Danach kann ein Netzwerk unter Bearbeiten feinjustiert werden.', fontPreset:'Schriftart-Voreinstellung', fontName:'Schriftname', fontWeight:'Schriftstärke', fontUrl:'Google-Fonts-URL', fontUrlHelp:'Optional bei Verwendung einer Voreinstellung.', ownFont:'Ich habe meine eigene Schriftart', ownFontHelp:'Empfohlen: WOFF2, WOFF, TTF oder OTF. Die eigene Datei wird nach Polices/ kopiert.', globalFontColor:'Globale Textfarbe', applyEverywhere:'Auf alle Texte anwenden', widgetBg:'Widget-Hintergrundfarbe', widgetOpacity:'Hintergrund-Transparenz', opacityHelp:'0 % = vollständig transparent', cardWidth:'Kartenbreite', cardRadius:'Kartenradius', cardPadding:'Innenabstand der Karte', verticalOffset:'Vertikale Verschiebung', globalScale:'Globale Skalierung', enableLoop:'Schleife aktivieren', cursor:'CURSOR', pointerClick:'Zeiger & Klick', browseCursors:'Cursor durchsuchen', showCursor:'Cursor anzeigen', size:'Größe', travelSpeed:'Bewegungsgeschwindigkeit', rippleColor:'Klickfarbe', customCursor:'Eigener Cursor', customCursorHelp:'Eine ausgewählte Datei ersetzt den voreingestellten Cursor.', networks:'NETZWERKE', independentSettings:'Unabhängige Einstellungen', networkHelp:'Mit „Bearbeiten“ öffnest du nur das gewünschte Netzwerk.', addCustomNetwork:'Eigenes Netzwerk hinzufügen', addCustomNetworkHelp:'Erstellt eine leere Karte zur freien Konfiguration.', show:'Anzeigen', reset:'Zurücksetzen', preview:'VORSCHAU', previewTitle:'Vorschau', previewHelp:'Die Vorschau wird automatisch aktualisiert. + und − zoomen, ohne die echte Widget-Größe zu ändern.', findMe:'Finde mich', readyToApply:'Einstellungen anwenden?', saveHint:'Deine Einstellungen werden automatisch gespeichert. Erst dieser finale Button erzeugt die eigenständige OBS/index.html-Datei.', resetAll:'Alles zurücksetzen', saveApply:'Anwenden und index.html erzeugen', firstLaunch:'VERBINDUNG', folderConnectionTitle:'Widget-Ordner verbinden', folderSelectImportant:'Wähle den Ordner „LeSapac Social Rotator“, falls dein Browser nach einem Ordner fragt.', folderConnectionText:'Die Ordnerverbindung und das direkte Speichern sind für Google Chrome vorgesehen. Wähle anschließend den Ordner „LeSapac Social Rotator“ aus.', folderStep1:'Öffne Dashboard.html mit Google Chrome.', folderStep2:'Klicke auf „Ordner verbinden“.', folderStep3:'Wenn eine Ordnerauswahl erscheint, wähle genau „LeSapac Social Rotator“.', later:'Später', connectNow:'Jetzt verbinden', warning:'ACHTUNG', globalColorTitle:'Globale Farbe anwenden', globalColorWarning:'Achtung: Dadurch werden alle Texte geändert. Wenn du nur eine Kategorie ändern möchtest, konfiguriere sie unabhängig in ihren Einstellungen.', cancel:'Abbrechen', cursors:'CURSOR', chooseCursor:'Cursor auswählen', browseImage:'Bild auswählen', done:'Fertig', modify:'Bearbeiten', close:'Schließen', delete:'Löschen', moveUp:'Nach oben', moveDown:'Nach unten', content:'Inhalt', contentHelp:'Text und Piktogramm dieses Netzwerks', networkName:'Netzwerkname', mainText:'Handle / Haupttext', duration:'Dauer', buttonText:'Button-Text', followedText:'Text nach Klick', buttonGap:'Abstand Text / Button', networkLogo:'Netzwerk-Piktogramm', logoPath:'Oder Logo-URL / Pfad', animations:'Animationen', animationsHelp:'Unabhängig für dieses Netzwerk', enterAnimation:'Eingangsanimation', followedAnimation:'Button-Animation nach Klick', colors:'Farben', colorsHelp:'Palette + HEX-Code', cardBackground:'Kartenhintergrund', border:'Rahmen', mainTextColor:'Haupttext', buttonColor:'Button', buttonTextColor:'Button-Text', followedColor:'Gefolgt-Button', followedTextColor:'Gefolgt-Text', accent:'Akzent / Effekt', logoBackground:'Piktogramm-Hintergrund', bell:'Glocke', bellHelp:'Für jedes Netzwerk unabhängig verfügbar', enableBell:'Glocke nach dem Folgen anzeigen', bellStyle:'Glockenstil', bellAnimation:'Glockenanimation', bellColor:'Glockenfarbe', bellBackground:'Glockenhintergrund', customBell:'Eigene Glocke', customBellHelp:'PNG, WebP oder SVG. Eine ausgewählte Datei ersetzt den voreingestellten Stil.', subcategories:'Unterkategorien', enable:'Aktivieren', noSubcategories:'Keine Unterkategorie. Sie bleiben verborgen, bis diese Option aktiviert ist.', addSubcategory:'+ Unterkategorie hinzufügen', subcategoryText:'Text', subcategory:'Unterkategorie', subBg:'Unterkategorie-Hintergrund', subBorder:'Unterkategorie-Rahmen', subText:'Unterkategorie-Text', customNetwork:'Eigenes Netzwerk', placeholderHandle:'@Name', follow:'Folgen', followed:'Gefolgt', enterSlideUp:'Von unten', enterSlideLeft:'Von links', enterZoom:'Zoom', enterFade:'Einblenden', animPop:'Pop', animPulse:'Puls', animBounce:'Springen', animGlow:'Leuchten', animShake:'Schütteln', animSlide:'Gleiten', animNone:'Keine', creatorDuration:'Dauer', creatorValue:'Creator-Code', title:'Titel', description:'Beschreibung', prefixResult:'Ergebnis-Präfix', beforeValidation:'Text vor Bestätigung', afterValidation:'Text nach Bestätigung', creatorColors:'Farben des Creator-Codes', creatorColorsHelp:'Ergebnis und Danke sind standardmäßig Fortnite-Blau', soundEffects:'SOUNDEFFEKTE', soundSettings:'Widget-Sound', soundHelp:'Globale Sound-Einstellungen für Animationsereignisse.', volume:'Lautstärke', mute:'Stumm', followSound:'Folgen-Sound', bellSound:'Glocken-Sound', soundNone:'Keiner', soundClick:'Klick', soundDing:'Ding', soundObsNote:'OBS: Aktiviere in den Eigenschaften der Browser-Quelle „Audio über OBS steuern“. Die Sounds verwenden dauerhafte Audioplayer und starten bei jedem Klick oder Tastendruck neu. Szenen sind auf 3,50–30,00 s mit 0,50 s Sicherheitsabstand begrenzt. „Keiner“ deaktiviert nur den jeweiligen Ton.', panel:'Panel', panelFooter:'Panel-Fuß', input:'Eingabefeld', inputText:'Eingabetext', thanksText:'Danke-Text', resultText:'Creator-Code: SAPAC', customOption:'Andere / eigene', customFontLoaded:'Eigene Schrift geladen', imageTooHeavy:'Bild ist zu groß.', fontTooHeavy:'Schriftdatei ist zu groß.', configImported:'Konfiguration importiert. Klicke auf den finalen Anwenden-Button, um die OBS index.html zu erzeugen.', configReadError:'Diese Konfigurationsdatei konnte nicht gelesen werden.', networkReset:'Netzwerk zurückgesetzt.', creatorReset:'Creator-Code zurückgesetzt.', allReset:'Alle Einstellungen wurden zurückgesetzt.', confirmResetAll:'Alle Netzwerke, Farben, Texte, Piktogramme, Glocken, Sounds, Cursor und Abmessungen zurücksetzen?', confirmDeleteNetwork:'Dieses Netzwerk löschen?', saveWorking:'Speichern…', applied:'Angewendet', folderConnected:'Ordner verbunden', folderWrong:'Der ausgewählte Ordner scheint nicht „LeSapac Social Rotator“ zu sein.', serverConnected:'Der Ordner LeSapac Social Rotator ist verbunden.', configDownloaded:'Konfiguration heruntergeladen', browserSaveFallback:'Verbinde zuerst den Ordner „LeSapac Social Rotator“ mit Google Chrome.', globalColorApplied:'Farbe auf alle Texte angewendet.', customCursorLabel:'Eigener Cursor', importedImage:'Importiertes Bild', folderSelectFirefox:'Ordner erkannt.', seconds:'Sek.'
    }
  };
  Object.assign(I18N.fr, {
    pictogramSection:'Pictogramme & couleurs', pictogramSectionHelp:'Icône vectorielle intégrée, sans image', pictogram:'Pictogramme', pictogramHelp:'Choisis le pictogramme utilisé pour ce réseau. Il reste net à toutes les tailles.', pictogramColor:'Couleur du pictogramme', pictogramBackground:'Fond du pictogramme', pictogramBorder:'Contour du pictogramme', quickPictogramPalettes:'Palettes rapides',
    modifySizes:'Modifier les tailles',
    modifySizesHelp:'Laisse cette option désactivée pour conserver la taille recommandée de 1920 × 1080 px.',
    sizeWarningTitle:'Modifier la taille du widget',
    sizeWarningText:'Modifier manuellement la largeur ou la hauteur peut créer des marges visuelles différentes selon OBS et la résolution utilisée. Le widget ajuste automatiquement son contenu pour rester visible, mais 1920 × 1080 px reste le format recommandé.',
    continueModify:'Continuer',
    folderConnectionText:'La connexion au dossier et l’application directe des réglages sont prévues pour Google Chrome. Sélectionne ensuite le dossier « LeSapac Social Rotator ».',
    folderStep1:'Ouvre Dashboard.html avec Google Chrome.',
    folderStep2:'Clique sur « Connecter le dossier ».',
    folderStep3:'Choisis exactement le dossier « LeSapac Social Rotator ».',
    chromeConnectionWarning:'Le Dashboard doit être utilisé avec Google Chrome pour connecter le dossier et appliquer directement les réglages. Continuer vers la sélection du dossier « LeSapac Social Rotator » ?',
    chromeRequired:'Cette fonction nécessite Google Chrome.',
    indexMissing:'index.html est introuvable dans ce dossier.',
    applied:'Réglages appliqués au widget.',
    browserSaveFallback:'Connecte d’abord le dossier « LeSapac Social Rotator » avec Google Chrome.'
  });
  Object.assign(I18N.en, {
    pictogramSection:'Pictogram & colors', pictogramSectionHelp:'Built-in vector icon, no image file', pictogram:'Pictogram', pictogramHelp:'Choose the pictogram used for this network. It stays sharp at every size.', pictogramColor:'Pictogram color', pictogramBackground:'Pictogram background', pictogramBorder:'Pictogram border', quickPictogramPalettes:'Quick palettes',
    modifySizes:'Edit sizes',
    modifySizesHelp:'Leave this disabled to keep the recommended 1920 × 1080 px size.',
    sizeWarningTitle:'Change widget size',
    sizeWarningText:'Changing width or height manually can create different visual margins depending on OBS and your output resolution. The widget automatically fits its content, but 1920 × 1080 px remains the recommended format.',
    continueModify:'Continue',
    folderConnectionText:'Folder connection and direct saving are designed for Google Chrome. Then select the “LeSapac Social Rotator” folder.',
    folderStep1:'Open Dashboard.html with Google Chrome.',
    folderStep2:'Click “Connect folder”.',
    folderStep3:'Select the “LeSapac Social Rotator” folder exactly.',
    chromeConnectionWarning:'The Dashboard must be used with Google Chrome to connect the folder and apply settings directly. Continue to select the “LeSapac Social Rotator” folder?',
    chromeRequired:'This feature requires Google Chrome.',
    indexMissing:'index.html was not found in this folder.',
    applied:'Settings applied to the widget.',
    browserSaveFallback:'First connect the “LeSapac Social Rotator” folder with Google Chrome.'
  });
  Object.assign(I18N.de, {
    pictogramSection:'Piktogramm & Farben', pictogramSectionHelp:'Integriertes Vektor-Symbol, ohne Bilddatei', pictogram:'Piktogramm', pictogramHelp:'Wähle das Piktogramm für dieses Netzwerk. Es bleibt bei jeder Größe scharf.', pictogramColor:'Piktogrammfarbe', pictogramBackground:'Piktogramm-Hintergrund', pictogramBorder:'Piktogramm-Rahmen', quickPictogramPalettes:'Schnellpaletten',
    modifySizes:'Größen ändern',
    modifySizesHelp:'Deaktiviert lassen, um die empfohlene Größe 1920 × 1080 px zu verwenden.',
    sizeWarningTitle:'Widget-Größe ändern',
    sizeWarningText:'Manuelle Änderungen an Breite oder Höhe können je nach OBS und Ausgabeauflösung andere sichtbare Ränder erzeugen. Das Widget passt den Inhalt automatisch an, 1920 × 1080 px bleibt jedoch das empfohlene Format.',
    continueModify:'Weiter',
    folderConnectionText:'Die Ordnerverbindung und das direkte Speichern sind für Google Chrome vorgesehen. Wähle anschließend den Ordner „LeSapac Social Rotator“ aus.',
    folderStep1:'Öffne Dashboard.html mit Google Chrome.',
    folderStep2:'Klicke auf „Ordner verbinden“.',
    folderStep3:'Wähle genau den Ordner „LeSapac Social Rotator“.',
    chromeConnectionWarning:'Das Dashboard muss mit Google Chrome verwendet werden, um den Ordner zu verbinden und Einstellungen direkt anzuwenden. Mit der Auswahl von „LeSapac Social Rotator“ fortfahren?',
    chromeRequired:'Diese Funktion benötigt Google Chrome.',
    indexMissing:'index.html wurde in diesem Ordner nicht gefunden.',
    applied:'Einstellungen auf das Widget angewendet.',
    browserSaveFallback:'Verbinde zuerst den Ordner „LeSapac Social Rotator“ mit Google Chrome.'
  });
  Object.assign(I18N.fr, {
    fileRules:'Formats fichiers', assetRulesTitle:'Formats obligatoires des fichiers personnalisés', assetRulesIntro:'Les fichiers par défaut restent intégrés. Seuls tes fichiers personnalisés sont copiés dans les dossiers ci-dessous.',
    assetLogoRule:'Les logos principaux utilisent des pictogrammes vectoriels intégrés. Images/Importees/ sert uniquement aux images de sous-catégories personnalisées (PNG/JPG).', assetSoundRule:'MP3 uniquement · max 2 Mo. Clic conseillé : 0,05 à 0,35 s. Ding conseillé : 0,30 à 1,50 s. Évite plus de 2 s.', assetFontRule:'WOFF2 recommandé. WOFF2, WOFF, TTF ou OTF acceptés · max 8 Mo.',
    assetCopyHelp:'Le Dashboard copie automatiquement le fichier sélectionné dans le bon dossier après connexion à « LeSapac Social Rotator ».', assetConnectRequired:'Connecte d’abord le dossier « LeSapac Social Rotator » pour importer un fichier personnalisé.', foldersCreated:'Dossiers Sound, Logo et Font prêts.',
    invalidLogoFormat:'Format refusé : utilise uniquement PNG ou JPG/JPEG.', invalidLogoSize:'Le Dashboard convertit automatiquement le logo en 512 × 512 px.', invalidSoundFormat:'Format refusé : utilise uniquement un fichier MP3.', soundTooHeavy:'Le MP3 dépasse 2 Mo.', soundDurationWarning:'Ce MP3 dure {duration} s. Pour un effet propre, il est conseillé de rester sous 2 secondes. Continuer ?', invalidFontFormat:'Format de police refusé. Utilise WOFF2, WOFF, TTF ou OTF.', assetCopied:'Fichier copié dans {folder}/.',
    soundCustom:'Personnalisé (MP3)', followCustomSound:'MP3 personnalisé du suivi', bellCustomSound:'MP3 personnalisé de la cloche', customSoundHelp:'Le fichier sera copié automatiquement dans Sons/.', customLogoHelp:'PNG/JPG · dimensions libres · conversion automatique en 512 × 512 px dans Images/Importees/.', ownFontHelp:'WOFF2 recommandé. WOFF2, WOFF, TTF ou OTF. Le fichier sera copié dans Polices/.', logoPath:'Source du logo'
  });
  Object.assign(I18N.en, {
    fileRules:'File formats', assetRulesTitle:'Required formats for custom files', assetRulesIntro:'Default assets stay built in. Only your custom files are copied into the folders below.',
    assetLogoRule:'Main network logos use built-in vector pictograms. Images/Importees/ is only used for optional custom subcategory images (PNG/JPG).', assetSoundRule:'MP3 only · max 2 MB. Recommended click: 0.05–0.35 s. Recommended ding: 0.30–1.50 s. Avoid files longer than 2 s.', assetFontRule:'WOFF2 recommended. WOFF2, WOFF, TTF or OTF accepted · max 8 MB.',
    assetCopyHelp:'The Dashboard automatically copies the selected file into the correct folder after connecting “LeSapac Social Rotator”.', assetConnectRequired:'Connect the “LeSapac Social Rotator” folder before importing a custom file.', foldersCreated:'Sound, Logo and Font folders are ready.',
    invalidLogoFormat:'Rejected format: use PNG or JPG/JPEG only.', invalidLogoSize:'The Dashboard automatically converts the logo to 512 × 512 px.', invalidSoundFormat:'Rejected format: use an MP3 file only.', soundTooHeavy:'The MP3 is larger than 2 MB.', soundDurationWarning:'This MP3 is {duration} s long. For a clean effect, staying under 2 seconds is recommended. Continue?', invalidFontFormat:'Rejected font format. Use WOFF2, WOFF, TTF or OTF.', assetCopied:'File copied to {folder}/.',
    soundCustom:'Custom (MP3)', followCustomSound:'Custom follow MP3', bellCustomSound:'Custom bell MP3', customSoundHelp:'The file will be copied automatically into Sons/.', customLogoHelp:'PNG/JPG · any dimensions · automatically converted to 512 × 512 px in Images/Importees/.', ownFontHelp:'WOFF2 recommended. WOFF2, WOFF, TTF or OTF. The file will be copied into Polices/.', logoPath:'Logo source'
  });
  Object.assign(I18N.de, {
    fileRules:'Dateiformate', assetRulesTitle:'Pflichtformate für eigene Dateien', assetRulesIntro:'Standarddateien bleiben integriert. Nur eigene Dateien werden in die folgenden Ordner kopiert.',
    assetLogoRule:'Die Hauptlogos verwenden integrierte Vektor-Piktogramme. Images/Importees/ ist nur für optionale Unterkategorie-Bilder (PNG/JPG).', assetSoundRule:'Nur MP3 · max. 2 MB. Empfohlener Klick: 0,05–0,35 s. Empfohlenes Ding: 0,30–1,50 s. Dateien über 2 s vermeiden.', assetFontRule:'WOFF2 empfohlen. WOFF2, WOFF, TTF oder OTF akzeptiert · max. 8 MB.',
    assetCopyHelp:'Das Dashboard kopiert die ausgewählte Datei nach dem Verbinden von „LeSapac Social Rotator“ automatisch in den richtigen Ordner.', assetConnectRequired:'Verbinde zuerst den Ordner „LeSapac Social Rotator“, um eine eigene Datei zu importieren.', foldersCreated:'Die Ordner Sound, Logo und Font sind bereit.',
    invalidLogoFormat:'Format abgelehnt: nur PNG oder JPG/JPEG verwenden.', invalidLogoSize:'Das Dashboard konvertiert das Logo automatisch auf 512 × 512 px.', invalidSoundFormat:'Format abgelehnt: nur MP3 verwenden.', soundTooHeavy:'Die MP3-Datei ist größer als 2 MB.', soundDurationWarning:'Diese MP3 dauert {duration} s. Für einen sauberen Effekt werden weniger als 2 Sekunden empfohlen. Fortfahren?', invalidFontFormat:'Schriftformat abgelehnt. WOFF2, WOFF, TTF oder OTF verwenden.', assetCopied:'Datei nach {folder}/ kopiert.',
    soundCustom:'Benutzerdefiniert (MP3)', followCustomSound:'Eigenes Folgen-MP3', bellCustomSound:'Eigenes Glocken-MP3', customSoundHelp:'Die Datei wird automatisch nach Sons/ kopiert.', customLogoHelp:'PNG/JPG · beliebige Abmessungen · automatische Konvertierung auf 512 × 512 px in Images/Importees/.', ownFontHelp:'WOFF2 empfohlen. WOFF2, WOFF, TTF oder OTF. Die Datei wird nach Polices/ kopiert.', logoPath:'Logo-Quelle'
  });
  Object.assign(I18N.fr, {
    assetLogoRule:'Les logos principaux utilisent des pictogrammes vectoriels intégrés. Images/Importees/ reste disponible uniquement pour les images de sous-catégories personnalisées.',
    assetSoundRule:'MP3 uniquement · max 2 Mo. Le clic par défaut dure environ 0,07 s et le ding par défaut environ 0,48 s. Pour une cloche personnalisée, vise idéalement ~0,48 s.',
    customLogoHelp:'PNG/JPG de n’importe quelles dimensions · conversion automatique en PNG 512 × 512 px dans Images/Importees/.',
    logoConverted:'Logo converti en 512 × 512 px : {file}',
    testSound:'Tester le son',testFollow:'Suivi / clic',testBell:'Cloche / ding',playSound:'▶ Lecture',pauseSound:'⏸ Pause',soundDefaultDurations:'Référence : clic ≈ 0,07 s · ding ≈ 0,48 s · clavier ≈ 0,10 s.',
    followSoundRecommendation:'Durée idéale : environ 0,07 s, comme le clic par défaut.',bellSoundRecommendation:'Durée recommandée : environ 0,48 s, comme le ding par défaut.',
    noSoundSelected:'Aucun son n’est sélectionné pour ce test.',noCustomSound:'Choisis d’abord un MP3 personnalisé.',soundMuted:'Le son est actuellement en muet ou à 0 %.',soundTestError:'Impossible de lire ce son dans le Dashboard.',
    collapseSection:'Réduire la section',expandSection:'Déplier la section'
  });
  Object.assign(I18N.en, {
    assetLogoRule:'Main network logos use built-in vector pictograms. Images/Importees/ remains available only for custom subcategory images.',
    assetSoundRule:'MP3 only · max 2 MB. The default click is about 0.07 s and the default ding about 0.48 s. For a custom bell, aim for about 0.48 s.',
    customLogoHelp:'PNG/JPG of any dimensions · automatically converted to a 512 × 512 px PNG in Images/Importees/.',
    logoConverted:'Logo converted to 512 × 512 px: {file}',
    testSound:'Test sound',testFollow:'Follow / click',testBell:'Bell / ding',playSound:'▶ Play',pauseSound:'⏸ Pause',soundDefaultDurations:'Reference: click ≈ 0.07 s · bell ≈ 0.48 s · keyboard ≈ 0.10 s.',
    followSoundRecommendation:'Ideal duration: about 0.07 s, like the default click.',bellSoundRecommendation:'Recommended duration: about 0.48 s, like the default ding.',
    noSoundSelected:'No sound is selected for this test.',noCustomSound:'Choose a custom MP3 first.',soundMuted:'Sound is muted or volume is set to 0%.',soundTestError:'This sound could not be played in the Dashboard.',
    collapseSection:'Collapse section',expandSection:'Expand section'
  });
  Object.assign(I18N.de, {
    assetLogoRule:'Die Hauptlogos verwenden integrierte Vektor-Piktogramme. Images/Importees/ bleibt nur für benutzerdefinierte Unterkategorie-Bilder verfügbar.',
    assetSoundRule:'Nur MP3 · max. 2 MB. Der Standard-Klick dauert ca. 0,07 s, das Standard-Ding ca. 0,48 s. Für eine eigene Glocke sind ca. 0,48 s ideal.',
    customLogoHelp:'PNG/JPG mit beliebigen Abmessungen · automatische Umwandlung in PNG 512 × 512 px in Images/Importees/.',
    logoConverted:'Logo in 512 × 512 px umgewandelt: {file}',
    testSound:'Sound testen',testFollow:'Folgen / Klick',testBell:'Glocke / Ding',playSound:'▶ Abspielen',pauseSound:'⏸ Pause',soundDefaultDurations:'Referenz: Klick ≈ 0,07 s · Glocke ≈ 0,48 s · Tastatur ≈ 0,10 s.',
    followSoundRecommendation:'Ideale Dauer: ca. 0,07 s wie der Standard-Klick.',bellSoundRecommendation:'Empfohlene Dauer: ca. 0,48 s wie das Standard-Ding.',
    noSoundSelected:'Für diesen Test ist kein Sound ausgewählt.',noCustomSound:'Wähle zuerst eine eigene MP3-Datei.',soundMuted:'Der Sound ist stumm oder die Lautstärke steht auf 0 %.',soundTestError:'Dieser Sound konnte im Dashboard nicht abgespielt werden.',
    collapseSection:'Bereich einklappen',expandSection:'Bereich ausklappen'
  });
  Object.assign(I18N.fr, {
    mediaBanner:'MÉDIA / BANNIÈRE',mediaTitle:'Bannière personnalisée',mediaSubtitle:'Affiche une image ou une vidéo indépendante dans le widget.',mediaFile:'Fichier média',mediaBrowse:'Parcourir un média',mediaFileHelp:'PNG, JPG/JPEG ou MP4. Le fichier est copié dans Medias/.',mediaNoFile:'Aucun média sélectionné.',mediaRemove:'Retirer le média',mediaFormat:'Format',mediaRectangle:'Rectangle 16:9',mediaSquare:'Carré 1:1',mediaFit:'Cadrage',mediaCropFill:'Rogner pour remplir',mediaContain:'Tout afficher',mediaZoom:'Zoom du média',mediaCropX:'Recadrage horizontal',mediaCropY:'Recadrage vertical',mediaDisplayScale:'Échelle du cadre',mediaRadius:'Arrondi des coins',mediaPosition:'Position du média',mediaPositionX:'Position X',mediaPositionY:'Position Y',mediaCenter:'Centrer',mediaPositionOnly1080:'La position peut être réglée uniquement si le Canva de base du Widget est en 1920 × 1080.',mediaTimer:'Timer du média',mediaDuration:'Durée d’affichage',mediaGlobalTimer:'Intégrer au timer global',mediaGlobalHelp:'Activé : le média apparaît après le Code créateur et sa durée est ajoutée à la rotation.',mediaIndependentInterval:'Répéter toutes les',mediaIndependentHelp:'Désactivé : le média fonctionne indépendamment de la rotation globale.',mediaVideoLoop:'Boucler la vidéo pendant son affichage',mediaAnimation:'Animation d’entrée',mediaTest:'Prévisualiser le média',mediaReset:'Média réinitialisé.',mediaCopied:'Média copié dans Medias/.',invalidMediaFormat:'Format refusé : utilise PNG, JPG/JPEG ou MP4.',mediaTooHeavy:'Le média dépasse la taille maximale autorisée.',assetMediaRule:'PNG, JPG/JPEG ou MP4 · images max 20 Mo · vidéos max 100 Mo. Pour une bonne fluidité, MP4 H.264 recommandé. Le cadrage est non destructif.',foldersCreated:'Dossiers Sound, Logo, Font, Media et Backup prêts.',mediaTimelineName:'Média / Bannière',mediaNoSourceTimeline:'Ajoute un média pour l’intégrer à la chronologie.',mediaAnimationFade:'Fondu',mediaAnimationZoom:'Zoom',mediaAnimationSlide:'Glisse du bas',mediaAnimationNone:'Aucune',mediaPath:'Fichier',mediaPreview:'Aperçu du cadrage',mediaFrameSize:'Taille d’affichage',mediaPositionLocked:'Position verrouillée hors 1920 × 1080.',mediaAudio:'Audio de la vidéo',mediaAudioIndependent:'Indépendant',mediaVolume:'Volume média',mediaMute:'Muet',mediaPlay:'▶ Lecture',mediaPause:'⏸ Pause',mediaAudioHelp:'Ce volume est indépendant des effets sonores du widget.',mediaAudioVideoOnly:'Disponible uniquement pour une vidéo MP4.',mediaPlaybackBlocked:'Chrome a bloqué la lecture audio. Clique à nouveau sur Lecture.'
  });
  Object.assign(I18N.en, {
    mediaBanner:'MEDIA / BANNER',mediaTitle:'Custom banner',mediaSubtitle:'Display an independent image or video inside the widget.',mediaFile:'Media file',mediaBrowse:'Browse media',mediaFileHelp:'PNG, JPG/JPEG or MP4. The file is copied into Medias/.',mediaNoFile:'No media selected.',mediaRemove:'Remove media',mediaFormat:'Format',mediaRectangle:'Rectangle 16:9',mediaSquare:'Square 1:1',mediaFit:'Framing',mediaCropFill:'Crop to fill',mediaContain:'Show entire media',mediaZoom:'Media zoom',mediaCropX:'Horizontal crop',mediaCropY:'Vertical crop',mediaDisplayScale:'Frame scale',mediaRadius:'Corner radius',mediaPosition:'Media position',mediaPositionX:'X position',mediaPositionY:'Y position',mediaCenter:'Center',mediaPositionOnly1080:'Position can only be adjusted when the widget base canvas is 1920 × 1080.',mediaTimer:'Media timer',mediaDuration:'Display duration',mediaGlobalTimer:'Integrate into global timer',mediaGlobalHelp:'Enabled: the media appears after the Creator Code and its duration is added to the rotation.',mediaIndependentInterval:'Repeat every',mediaIndependentHelp:'Disabled: the media runs independently from the global rotation.',mediaVideoLoop:'Loop the video while displayed',mediaAnimation:'Entry animation',mediaTest:'Preview media',mediaReset:'Media reset.',mediaCopied:'Media copied to Medias/.',invalidMediaFormat:'Rejected format: use PNG, JPG/JPEG or MP4.',mediaTooHeavy:'The media file exceeds the allowed size.',assetMediaRule:'PNG, JPG/JPEG or MP4 · images max 20 MB · videos max 100 MB. H.264 MP4 recommended for smooth playback. Cropping is non-destructive.',foldersCreated:'Sound, Logo, Font, Media and Backup folders are ready.',mediaTimelineName:'Media / Banner',mediaNoSourceTimeline:'Add media to include it in the timeline.',mediaAnimationFade:'Fade',mediaAnimationZoom:'Zoom',mediaAnimationSlide:'Slide up',mediaAnimationNone:'None',mediaPath:'File',mediaPreview:'Framing preview',mediaFrameSize:'Display size',mediaPositionLocked:'Position locked outside 1920 × 1080.',mediaAudio:'Video audio',mediaAudioIndependent:'Independent',mediaVolume:'Media volume',mediaMute:'Mute',mediaPlay:'▶ Play',mediaPause:'⏸ Pause',mediaAudioHelp:'This volume is independent from the widget sound effects.',mediaAudioVideoOnly:'Available only for an MP4 video.',mediaPlaybackBlocked:'Chrome blocked audio playback. Click Play again.'
  });
  Object.assign(I18N.de, {
    mediaBanner:'MEDIUM / BANNER',mediaTitle:'Benutzerdefiniertes Banner',mediaSubtitle:'Zeigt ein unabhängiges Bild oder Video im Widget an.',mediaFile:'Mediendatei',mediaBrowse:'Medium auswählen',mediaFileHelp:'PNG, JPG/JPEG oder MP4. Die Datei wird nach Medias/ kopiert.',mediaNoFile:'Kein Medium ausgewählt.',mediaRemove:'Medium entfernen',mediaFormat:'Format',mediaRectangle:'Rechteck 16:9',mediaSquare:'Quadrat 1:1',mediaFit:'Ausschnitt',mediaCropFill:'Füllen und beschneiden',mediaContain:'Ganz anzeigen',mediaZoom:'Medien-Zoom',mediaCropX:'Horizontaler Ausschnitt',mediaCropY:'Vertikaler Ausschnitt',mediaDisplayScale:'Rahmengröße',mediaRadius:'Eckenradius',mediaPosition:'Medienposition',mediaPositionX:'Position X',mediaPositionY:'Position Y',mediaCenter:'Zentrieren',mediaPositionOnly1080:'Die Position kann nur eingestellt werden, wenn die Basis-Leinwand des Widgets 1920 × 1080 beträgt.',mediaTimer:'Medien-Timer',mediaDuration:'Anzeigedauer',mediaGlobalTimer:'In globalen Timer integrieren',mediaGlobalHelp:'Aktiviert: Das Medium erscheint nach dem Creator-Code und seine Dauer wird zur Rotation addiert.',mediaIndependentInterval:'Wiederholen alle',mediaIndependentHelp:'Deaktiviert: Das Medium läuft unabhängig von der globalen Rotation.',mediaVideoLoop:'Video während der Anzeige wiederholen',mediaAnimation:'Eingangsanimation',mediaTest:'Medium testen',mediaReset:'Medium zurückgesetzt.',mediaCopied:'Medium nach Medias/ kopiert.',invalidMediaFormat:'Format abgelehnt: PNG, JPG/JPEG oder MP4 verwenden.',mediaTooHeavy:'Die Mediendatei überschreitet die zulässige Größe.',assetMediaRule:'PNG, JPG/JPEG oder MP4 · Bilder max. 20 MB · Videos max. 100 MB. H.264-MP4 für flüssige Wiedergabe empfohlen. Der Ausschnitt ist nicht destruktiv.',foldersCreated:'Die Ordner Sound, Logo, Font, Media und Backup sind bereit.',mediaTimelineName:'Medium / Banner',mediaNoSourceTimeline:'Füge ein Medium hinzu, um es in die Zeitleiste aufzunehmen.',mediaAnimationFade:'Überblenden',mediaAnimationZoom:'Zoom',mediaAnimationSlide:'Von unten',mediaAnimationNone:'Keine',mediaPath:'Datei',mediaPreview:'Ausschnitt-Vorschau',mediaFrameSize:'Anzeigegröße',mediaPositionLocked:'Position außerhalb 1920 × 1080 gesperrt.',mediaAudio:'Video-Audio',mediaAudioIndependent:'Unabhängig',mediaVolume:'Medienlautstärke',mediaMute:'Stumm',mediaPlay:'▶ Abspielen',mediaPause:'⏸ Pause',mediaAudioHelp:'Diese Lautstärke ist unabhängig von den Soundeffekten des Widgets.',mediaAudioVideoOnly:'Nur für MP4-Videos verfügbar.',mediaPlaybackBlocked:'Chrome hat die Audiowiedergabe blockiert. Klicke erneut auf Abspielen.'
  });
  Object.assign(I18N.fr, {navLabel:'Navigation',navTimers:'Timers',navAppearance:'Apparence',navCursor:'Curseur',navNetworks:'Réseaux',navCreator:'Créateur',navMedia:'Média',navAudio:'Audio'});
  Object.assign(I18N.en, {navLabel:'Navigation',navTimers:'Timers',navAppearance:'Appearance',navCursor:'Cursor',navNetworks:'Networks',navCreator:'Creator',navMedia:'Media',navAudio:'Audio'});
  Object.assign(I18N.de, {navLabel:'Navigation',navTimers:'Timer',navAppearance:'Darstellung',navCursor:'Cursor',navNetworks:'Netzwerke',navCreator:'Creator',navMedia:'Medien',navAudio:'Audio'});
  Object.assign(I18N.fr,{assetBackupRule:'JSON uniquement · créé par « Exporter la configuration ». Les fichiers restent dans Backup/ et peuvent être réimportés depuis le Dashboard.',timelineTitle:'Timers du rotator',timelineHelp:'1. Durée de chaque élément : 3,50 à 30,00 s. 2. Relance du cycle complet : valeur libre en secondes (ex. 600 = 10 min).',autoRestart:'2. Relancer le cycle complet après',loopExample:'Exemple : 600 secondes = 10 minutes',displayDurationsHeading:'Durée d’affichage de chaque élément',mediaSubtitle:'Affiche une image ou une vidéo dans la rotation normale du widget.',mediaFileHelp:'PNG, JPG/JPEG ou MP4. Le fichier est copié dans Medias/.',mediaMaxVideo:'Vidéo MP4 : 100 Mo maximum. MP4 H.264 recommandé.',mediaTimer:'Durée dans le rotator',mediaAlwaysGlobal:'Suit automatiquement la chronologie globale',mediaDurationTopHelp:'Cette durée est aussi modifiable tout en haut dans « Timers du rotator ».',assetMediaRule:'PNG, JPG/JPEG ou MP4 · images max 20 Mo · vidéos MP4 max 100 Mo. MP4 H.264 recommandé. Le recadrage est non destructif.'});
  Object.assign(I18N.en,{assetBackupRule:'JSON only · created by “Export configuration”. Files stay in Backup/ and can be restored from the Dashboard.',timelineTitle:'Rotator timers',timelineHelp:'1. Item duration: 3.50 to 30.00 s. 2. Full-cycle restart: any value in seconds (e.g. 600 = 10 min).',autoRestart:'2. Restart the full cycle after',loopExample:'Example: 600 seconds = 10 minutes',displayDurationsHeading:'Display duration for each item',mediaSubtitle:'Display an image or video in the widget’s normal rotation.',mediaFileHelp:'PNG, JPG/JPEG or MP4. The file is copied into Medias/.',mediaMaxVideo:'MP4 video: 100 MB maximum. H.264 MP4 recommended.',mediaTimer:'Duration in the rotator',mediaAlwaysGlobal:'Always follows the global timeline',mediaDurationTopHelp:'You can also change this duration at the top under “Rotator timers”.',assetMediaRule:'PNG, JPG/JPEG or MP4 · images max 20 MB · MP4 videos max 100 MB. H.264 MP4 recommended. Cropping is non-destructive.'});
  Object.assign(I18N.de,{assetBackupRule:'Nur JSON · erstellt über „Konfiguration exportieren“. Dateien bleiben in Backup/ und können im Dashboard wiederhergestellt werden.',timelineTitle:'Rotator-Timer',timelineHelp:'1. Dauer pro Element: 3,50 bis 30,00 s. 2. Neustart des Gesamtzyklus: freie Sekundenangabe (z. B. 600 = 10 Min).',autoRestart:'2. Gesamten Zyklus neu starten nach',loopExample:'Beispiel: 600 Sekunden = 10 Minuten',displayDurationsHeading:'Anzeigedauer jedes Elements',mediaSubtitle:'Zeigt ein Bild oder Video in der normalen Widget-Rotation an.',mediaFileHelp:'PNG, JPG/JPEG oder MP4. Die Datei wird nach Medias/ kopiert.',mediaMaxVideo:'MP4-Video: maximal 100 MB. H.264-MP4 empfohlen.',mediaTimer:'Dauer im Rotator',mediaAlwaysGlobal:'Folgt immer der globalen Zeitleiste',mediaDurationTopHelp:'Diese Dauer kann auch oben unter „Rotator-Timer“ geändert werden.',assetMediaRule:'PNG, JPG/JPEG oder MP4 · Bilder max. 20 MB · MP4-Videos max. 100 MB. H.264-MP4 empfohlen. Der Ausschnitt ist nicht destruktiv.'});
  Object.assign(I18N.fr,{keyboardSound:'Son du clavier',soundKeyboard:'Clavier',keyboardSoundHelp:'Le son est relancé à chaque lettre tapée dans le Code créateur.',keyboardCustomSound:'MP3 personnalisé du clavier',keyboardSoundRecommendation:'Durée idéale : 0,04 à 0,12 s pour rester naturel lors de la frappe.',testKeyboard:'Clavier',canvasPlacementTitle:'Position du widget dans le canevas',canvasPlacementHelp:'Choisis une zone dans la grille 1920 × 1080.',placementRequires1080:'Le placement par grille est disponible uniquement avec un canevas 1920 × 1080.',posTopLeft:'Haut gauche',posTopCenter:'Haut milieu',posTopRight:'Haut droite',posMiddleLeft:'Milieu gauche',posCenter:'Milieu milieu',posMiddleRight:'Milieu droite',posBottomLeft:'Bas gauche',posBottomCenter:'Bas milieu',posBottomRight:'Bas droite'});
  Object.assign(I18N.en,{keyboardSound:'Keyboard sound',soundKeyboard:'Keyboard',keyboardSoundHelp:'The sound restarts for every character typed in the Creator Code.',keyboardCustomSound:'Custom keyboard MP3',keyboardSoundRecommendation:'Ideal duration: 0.04 to 0.12 s for natural typing.',testKeyboard:'Keyboard',canvasPlacementTitle:'Widget position in canvas',canvasPlacementHelp:'Choose an area in the 1920 × 1080 grid.',placementRequires1080:'Grid placement is available only with a 1920 × 1080 canvas.',posTopLeft:'Top left',posTopCenter:'Top center',posTopRight:'Top right',posMiddleLeft:'Middle left',posCenter:'Center',posMiddleRight:'Middle right',posBottomLeft:'Bottom left',posBottomCenter:'Bottom center',posBottomRight:'Bottom right'});
  Object.assign(I18N.de,{keyboardSound:'Tastaturton',soundKeyboard:'Tastatur',keyboardSoundHelp:'Der Ton wird bei jedem Zeichen im Creator-Code neu gestartet.',keyboardCustomSound:'Eigene Tastatur-MP3',keyboardSoundRecommendation:'Ideale Dauer: 0,04 bis 0,12 s für natürliches Tippen.',testKeyboard:'Tastatur',canvasPlacementTitle:'Widget-Position im Canvas',canvasPlacementHelp:'Wähle einen Bereich im 1920 × 1080 Raster.',placementRequires1080:'Die Rasterpositionierung ist nur bei 1920 × 1080 verfügbar.',posTopLeft:'Oben links',posTopCenter:'Oben Mitte',posTopRight:'Oben rechts',posMiddleLeft:'Mitte links',posCenter:'Mitte',posMiddleRight:'Mitte rechts',posBottomLeft:'Unten links',posBottomCenter:'Unten Mitte',posBottomRight:'Unten rechts'});
  Object.assign(I18N.fr,{overlayUniformization:'Personnalisation overlay',uniformWidth:'Uniformiser la largeur',uniformWidthHelp:'Toutes les cartes, le Code créateur et le Média personnalisé utilisent la même largeur pour s’intégrer plus facilement dans un overlay.',uniformHeight:'Uniformiser la hauteur',uniformHeightWarning:'Attention : cette option peut couper une partie de « Créateur » et « Média personnalisé ».'});
  Object.assign(I18N.en,{overlayUniformization:'Overlay customization',uniformWidth:'Uniform width',uniformWidthHelp:'All cards, Creator Code and Custom Media use the same width so they fit more easily into an overlay.',uniformHeight:'Uniform height',uniformHeightWarning:'Warning: this option may crop part of “Creator” and “Custom Media”.'});
  Object.assign(I18N.fr,{showAllNetworks:'Tout afficher',hideAllNetworks:'Tout masquer',hideUnusedNetworks:'Masquer les réseaux désactivés dans l’interface',hideUnusedNetworksHelp:'Ils restent enregistrés mais disparaissent du tableau de bord tant qu’ils sont désactivés. « Tout afficher » les réactive immédiatement.',hiddenNetworksCount:'{count} réseau(x) désactivé(s) masqué(s) dans l’interface.',noVisibleNetworks:'Aucun réseau visible dans le tableau de bord.',noVisibleNetworksHelp:'Décoche « Masquer les réseaux désactivés » ou clique sur « Tout afficher ».',mediaCropHelp:'Le recadrage déplace réellement le média dans son cadre, y compris après un zoom.'});
  Object.assign(I18N.en,{showAllNetworks:'Show all',hideAllNetworks:'Hide all',hideUnusedNetworks:'Hide disabled networks in the interface',hideUnusedNetworksHelp:'They remain saved but disappear from the dashboard while disabled. “Show all” re-enables them immediately.',hiddenNetworksCount:'{count} disabled network(s) hidden from the interface.',noVisibleNetworks:'No network visible in the dashboard.',noVisibleNetworksHelp:'Turn off “Hide disabled networks” or click “Show all”.',mediaCropHelp:'Cropping actually moves the media inside its frame, including after zooming.'});
  Object.assign(I18N.de,{showAllNetworks:'Alle anzeigen',hideAllNetworks:'Alle ausblenden',hideUnusedNetworks:'Deaktivierte Netzwerke in der Oberfläche ausblenden',hideUnusedNetworksHelp:'Sie bleiben gespeichert, verschwinden aber aus dem Dashboard, solange sie deaktiviert sind. „Alle anzeigen“ aktiviert sie sofort wieder.',hiddenNetworksCount:'{count} deaktivierte(s) Netzwerk(e) in der Oberfläche ausgeblendet.',noVisibleNetworks:'Kein Netzwerk im Dashboard sichtbar.',noVisibleNetworksHelp:'„Deaktivierte Netzwerke ausblenden“ ausschalten oder „Alle anzeigen“ wählen.',mediaCropHelp:'Der Zuschnitt verschiebt das Medium tatsächlich im Rahmen, auch nach dem Zoomen.'});
  Object.assign(I18N.de,{overlayUniformization:'Overlay-Anpassung',uniformWidth:'Breite vereinheitlichen',uniformWidthHelp:'Alle Karten, der Creator-Code und eigene Medien verwenden dieselbe Breite, damit sie leichter in ein Overlay passen.',uniformHeight:'Höhe vereinheitlichen',uniformHeightWarning:'Achtung: Diese Option kann Teile von „Creator“ und „Eigenes Medium“ abschneiden.'});
  Object.assign(I18N.fr,{networkMinDurationHelp:'Durée sûre : 3,50 à 30,00 s par élément. Le minimum inclut la marge nécessaire à une cloche et 0,50 s de sécurité pour laisser finir les sons dans OBS.',scalePlacementHelp:'L’échelle respecte le point d’ancrage choisi : à 50 %, un widget placé en haut à gauche reste réellement dans ce coin.'});
  Object.assign(I18N.en,{networkMinDurationHelp:'Safe duration: 3.50 to 30.00 s per item. The minimum includes bell timing plus a 0.50 s safety margin so OBS audio can finish cleanly.',scalePlacementHelp:'Scale respects the selected anchor: at 50%, a widget placed top-left stays anchored to that corner.'});
  Object.assign(I18N.de,{networkMinDurationHelp:'Sichere Dauer: 3,50 bis 30,00 s pro Element. Das Minimum enthält die Glockenzeit plus 0,50 s Sicherheitsabstand, damit OBS-Audio sauber ausklingen kann.',scalePlacementHelp:'Die Skalierung respektiert den gewählten Anker: Bei 50 % bleibt ein oben links platziertes Widget wirklich in der Ecke.'});

  Object.assign(I18N.fr,{logoColor:'Couleur du logo',flatLogo:'Logo flat colorable',flatLogoHelp:'Activé : le logo devient monochrome et utilise la couleur choisie. Désactivé : le fichier image est affiché tel quel.'});
  Object.assign(I18N.en,{logoColor:'Logo color',flatLogo:'Colorable flat logo',flatLogoHelp:'Enabled: the logo becomes monochrome and uses the selected color. Disabled: the image file is shown as-is.'});
  Object.assign(I18N.de,{logoColor:'Logo-Farbe',flatLogo:'Färbbares Flat-Logo',flatLogoHelp:'Aktiviert: Das Logo wird einfarbig und nutzt die gewählte Farbe. Deaktiviert: Die Bilddatei wird unverändert angezeigt.'});
  Object.assign(I18N.fr,{brandPalette:'Marque',darkPalette:'Sombre',lightPalette:'Claire'});
  Object.assign(I18N.en,{brandPalette:'Brand',darkPalette:'Dark',lightPalette:'Light'});
  Object.assign(I18N.de,{brandPalette:'Marke',darkPalette:'Dunkel',lightPalette:'Hell'});
  Object.assign(I18N.fr,{pictogramBorderWidth:'Épaisseur du contour',pictogramBorderWidthHelp:'Épaisseur du contour autour du pictogramme, en pixels. 0 px = aucun contour.'});
  Object.assign(I18N.en,{pictogramBorderWidth:'Outline thickness',pictogramBorderWidthHelp:'Thickness of the outline around the pictogram, in pixels. 0 px = no outline.'});
  Object.assign(I18N.de,{pictogramBorderWidth:'Konturstärke',pictogramBorderWidthHelp:'Stärke der Kontur um das Piktogramm in Pixeln. 0 px = keine Kontur.'});
  Object.assign(I18N.fr,{panelBorderWidth:'Épaisseur du contour du panneau',panelBorderWidthHelp:'Épaisseur du contour extérieur de la carte du réseau, en pixels. 0 px = aucun contour.'});
  Object.assign(I18N.en,{panelBorderWidth:'Panel outline thickness',panelBorderWidthHelp:'Thickness of the network card outer border, in pixels. 0 px = no outline.'});
  Object.assign(I18N.de,{panelBorderWidth:'Stärke der Panel-Kontur',panelBorderWidthHelp:'Stärke der äußeren Kontur der Netzwerk-Karte in Pixeln. 0 px = keine Kontur.'});
  Object.assign(I18N.fr,{help:'Aide',helpTitle:'Guide d’utilisation',openReadme:'Ouvrir le fichier texte',widgetFrame:'Cadre Widget',widgetFrameHelp:'Un cadre optionnel qui entoure automatiquement le contenu actif et reste centré sur les cartes comme sur la bannière.',enableWidgetFrame:'Activer le Cadre Widget',frameFollowContent:'Adapter et centrer automatiquement le cadre sur le contenu actif',frameFollowContentHelp:'Recommandé : le cadre suit chaque réseau, le Code créateur et la bannière sans réglage manuel de position.',framePaddingX:'Marge horizontale',framePaddingY:'Marge verticale',frameFollowSpeed:'Fluidité du suivi',frameFollowSpeedHelp:'0 ms = instantané. 180 à 260 ms donne un déplacement doux.',frameWidth:'Largeur manuelle',frameHeight:'Hauteur manuelle',frameRadius:'Arrondi',frameBg:'Couleur du fond',frameOpacity:'Opacité du fond',frameBorderWidth:'Épaisseur du contour',frameBorderColor:'Couleur du contour',lockPreview:'Bloquer l’aperçu',previewLocked:'Aperçu bloqué',projectConnected:'Application et aperçu connectés',projectDisconnected:'Connexion incomplète',masterVolume:'Volume général',muteAllSounds:'Couper tous les sons',clickSoundTitle:'Son de clic',clickSoundDescription:'Joué lorsque le curseur valide le bouton Suivre.',bellSoundTitle:'Son de cloche',bellSoundDescription:'Joué lorsque le curseur active la cloche.',keyboardSoundTitle:'Son de clavier',keyboardSoundDescription:'Joué à chaque caractère saisi dans le Code créateur.',testThisSound:'▶ Tester',stopSound:'■ Arrêter le test'});
  Object.assign(I18N.en,{help:'Help',helpTitle:'User guide',openReadme:'Open text file',widgetFrame:'Widget Frame',widgetFrameHelp:'Optional frame that automatically wraps the active content and stays centered on cards and banners.',enableWidgetFrame:'Enable Widget Frame',frameFollowContent:'Automatically fit and center the frame on active content',frameFollowContentHelp:'Recommended: the frame follows each network, Creator Code and banner without manual positioning.',framePaddingX:'Horizontal padding',framePaddingY:'Vertical padding',frameFollowSpeed:'Follow smoothness',frameFollowSpeedHelp:'0 ms = instant. 180 to 260 ms gives a smooth transition.',frameWidth:'Manual width',frameHeight:'Manual height',frameRadius:'Corner radius',frameBg:'Background color',frameOpacity:'Background opacity',frameBorderWidth:'Border thickness',frameBorderColor:'Border color',lockPreview:'Lock preview',previewLocked:'Preview locked',projectConnected:'Application and preview connected',projectDisconnected:'Incomplete connection',masterVolume:'Master volume',muteAllSounds:'Mute all sounds',clickSoundTitle:'Click sound',clickSoundDescription:'Played when the Follow button is clicked.',bellSoundTitle:'Bell sound',bellSoundDescription:'Played when the bell is clicked.',keyboardSoundTitle:'Keyboard sound',keyboardSoundDescription:'Restarted for each Creator Code letter.',testThisSound:'▶ Test',stopSound:'■ Stop test'});
  Object.assign(I18N.de,{help:'Hilfe',helpTitle:'Benutzerhandbuch',openReadme:'Textdatei öffnen',widgetFrame:'Widget-Rahmen',widgetFrameHelp:'Optionaler Rahmen, der sich automatisch an den aktiven Inhalt anpasst und auf Karten sowie Banner zentriert bleibt.',enableWidgetFrame:'Widget-Rahmen aktivieren',frameFollowContent:'Rahmen automatisch an aktiven Inhalt anpassen und zentrieren',frameFollowContentHelp:'Empfohlen: Der Rahmen folgt jedem Netzwerk, Creator-Code und Banner ohne manuelle Positionierung.',framePaddingX:'Horizontaler Abstand',framePaddingY:'Vertikaler Abstand',frameFollowSpeed:'Übergangsgeschwindigkeit',frameFollowSpeedHelp:'0 ms = sofort. 180 bis 260 ms ergibt einen weichen Übergang.',frameWidth:'Manuelle Breite',frameHeight:'Manuelle Höhe',frameRadius:'Eckenradius',frameBg:'Hintergrundfarbe',frameOpacity:'Hintergrunddeckkraft',frameBorderWidth:'Rahmenstärke',frameBorderColor:'Rahmenfarbe',lockPreview:'Vorschau sperren',previewLocked:'Vorschau gesperrt',projectConnected:'Anwendung und Vorschau verbunden',projectDisconnected:'Verbindung unvollständig',masterVolume:'Gesamtlautstärke',muteAllSounds:'Alle Sounds stummschalten',clickSoundTitle:'Klick-Sound',clickSoundDescription:'Wird beim Klick auf den Folgen-Button abgespielt.',bellSoundTitle:'Glocken-Sound',bellSoundDescription:'Wird beim Klick auf die Glocke abgespielt.',keyboardSoundTitle:'Tastatur-Sound',keyboardSoundDescription:'Wird bei jedem Zeichen des Creator-Codes neu gestartet.',testThisSound:'▶ Testen',stopSound:'■ Test stoppen'});
  Object.assign(I18N.fr,{openLogs:'Ouvrir les logs',audioColumnEffect:'Effet',audioColumnSource:'Source sonore',audioColumnFile:'Fichier personnalisé',audioColumnTest:'Test',dashboardSubtitle:'LeSapac Social Rotator · éditeur professionnel de widget OBS',soundSettings:'Audio du widget',soundHelp:'Configure séparément chaque effet sonore. Les fichiers personnalisés sont intégrés dans le index.html final pour OBS.',soundObsNote:'OBS : active « Contrôler l’audio via OBS » dans les propriétés de la Source Navigateur. Les trois effets utilisent des canaux audio indépendants. Les MP3 personnalisés sont intégrés directement dans le index.html lors de l’export final.'});
  Object.assign(I18N.en,{openLogs:'Open logs',audioColumnEffect:'Effect',audioColumnSource:'Audio source',audioColumnFile:'Custom file',audioColumnTest:'Test',dashboardSubtitle:'LeSapac Social Rotator · professional OBS widget editor',soundSettings:'Widget audio',soundHelp:'Configure each sound effect independently. Custom files are embedded in the final index.html for OBS.',soundObsNote:'OBS: enable “Control audio via OBS” in the Browser Source properties. The three effects use independent audio channels. Custom MP3 files are embedded directly in index.html during the final export.'});
  Object.assign(I18N.de,{openLogs:'Logs öffnen',audioColumnEffect:'Effekt',audioColumnSource:'Audioquelle',audioColumnFile:'Eigene Datei',audioColumnTest:'Test',dashboardSubtitle:'LeSapac Social Rotator · professioneller OBS-Widget-Editor',soundSettings:'Widget-Audio',soundHelp:'Konfiguriere jeden Soundeffekt separat. Eigene Dateien werden in die finale index.html für OBS eingebettet.',soundObsNote:'OBS: Aktiviere „Audio über OBS steuern“ in den Browser-Quellen-Eigenschaften. Die drei Effekte verwenden getrennte Audiokanäle. Eigene MP3-Dateien werden beim finalen Export direkt in index.html eingebettet.'});

  Object.assign(I18N.fr,{navBackup:'Configuration',importConfig:'Importer la configuration',backupEyebrow:'CONFIGURATION',backupTitle:'Exporter / importer',backupHelp:'Exporte ta configuration dans Backup/ ou réimporte simplement un fichier JSON.',exportBackup:'Exporter la configuration',backupWritten:'Configuration exportée : {file}',backupWriteError:'Impossible d’exporter la configuration.',folderAutoConnected:'Dossier reconnecté',folderPermissionNeeded:'Dossier mémorisé · clique sur Connecter pour réautoriser',backupSimpleNote:'L’export crée un JSON daté dans Backup/. L’import le charge dans l’éditeur ; utilise seulement le bouton final Appliquer lorsque tu veux publier un nouvel index.html OBS.'});
  Object.assign(I18N.en,{navBackup:'Configuration',importConfig:'Import configuration',backupEyebrow:'CONFIGURATION',backupTitle:'Export / import',backupHelp:'Export your configuration to Backup/ or simply import a JSON file.',exportBackup:'Export configuration',backupWritten:'Configuration exported: {file}',backupWriteError:'Unable to export the configuration.',folderAutoConnected:'Folder reconnected',folderPermissionNeeded:'Folder remembered · click Connect to re-authorize',backupSimpleNote:'Export creates a dated JSON file in Backup/. Import loads a JSON into the editor; click the final Apply button only when you want to publish a new OBS index.html.'});
  Object.assign(I18N.de,{navBackup:'Konfiguration',importConfig:'Konfiguration importieren',backupEyebrow:'KONFIGURATION',backupTitle:'Export / Import',backupHelp:'Exportiere deine Konfiguration nach Backup/ oder importiere einfach eine JSON-Datei.',exportBackup:'Konfiguration exportieren',backupWritten:'Konfiguration exportiert: {file}',backupWriteError:'Konfiguration konnte nicht exportiert werden.',folderAutoConnected:'Ordner wieder verbunden',folderPermissionNeeded:'Ordner gespeichert · zum erneuten Autorisieren auf Verbinden klicken',backupSimpleNote:'Der Export erstellt eine datierte JSON-Datei in Backup/. Der Import lädt sie in den Editor; erst mit dem finalen Anwenden-Button wird eine neue OBS index.html veröffentlicht.'});

  Object.assign(I18N.fr,{dashboardSubtitle:'LeSapac Social Rotator · édition Chrome sans installation',connectFolder:'Connecter le dossier',saveHint:'Ton brouillon est sauvegardé automatiquement. Le bouton final crée uniquement à ce moment le index.html autonome pour OBS.',applied:'index.html OBS généré',browserSaveFallback:'Connecte le dossier de cette édition Chrome pour générer index.html.',folderConnectionText:'Pour enregistrer les médias et générer le index.html OBS, autorise une fois ce dossier dans Google Chrome.',folderStep3:'Dans le sélecteur Chrome, choisis le dossier qui contient Dashboard.html.',backupHelp:'Exporte une sauvegarde JSON ou réimporte-la. Le brouillon principal est aussi conservé automatiquement.',backupSimpleNote:'Le JSON sert de sauvegarde manuelle. Le index.html OBS n’est créé/remplacé que par le bouton final Appliquer.',projectConnected:'Chrome prêt',projectDisconnected:'Connexion au dossier à vérifier',exportResourcesMissing:'Ressources d’export manquantes. Réextrais le ZIP complet.'});
  Object.assign(I18N.en,{dashboardSubtitle:'LeSapac Social Rotator · Chrome edition, no installation',saveHint:'Your draft is saved automatically. The final button creates the standalone OBS index.html only at that moment.',applied:'OBS index.html generated',browserSaveFallback:'Connect this Chrome edition folder to generate index.html.',folderConnectionText:'To save media and generate the OBS index.html, authorize this folder once in Google Chrome.',folderStep3:'In Chrome’s picker, select the folder containing Dashboard.html.',backupHelp:'Export a JSON backup or import one. The main draft is also kept automatically.',backupSimpleNote:'The JSON is a manual backup. OBS index.html is only created/replaced by the final Apply button.',projectConnected:'Chrome ready',projectDisconnected:'Folder connection needs attention',exportResourcesMissing:'Export resources are missing. Extract the complete ZIP again.'});
  Object.assign(I18N.de,{dashboardSubtitle:'LeSapac Social Rotator · Chrome-Version ohne Installation',saveHint:'Der Entwurf wird automatisch gespeichert. Erst der finale Button erstellt die eigenständige OBS-index.html.',applied:'OBS-index.html erstellt',browserSaveFallback:'Verbinde den Ordner dieser Chrome-Version, um index.html zu erstellen.',folderConnectionText:'Um Medien zu speichern und die OBS-index.html zu erzeugen, autorisiere diesen Ordner einmal in Google Chrome.',folderStep3:'Wähle im Chrome-Dialog den Ordner aus, der Dashboard.html enthält.',backupHelp:'JSON-Sicherung exportieren oder importieren. Der Hauptentwurf wird zusätzlich automatisch gespeichert.',backupSimpleNote:'JSON ist die manuelle Sicherung. OBS-index.html wird nur durch den finalen Anwenden-Button erstellt/ersetzt.',projectConnected:'Chrome bereit',projectDisconnected:'Ordnerverbindung prüfen',exportResourcesMissing:'Export-Ressourcen fehlen. Entpacke das vollständige ZIP erneut.'});

  Object.assign(I18N.fr,{mediaAlwaysMuted:'La bannière personnalisée accepte une image ou une vidéo MP4. Les vidéos sont toujours muettes dans le Dashboard et dans OBS.',chooseMp3:'Choisir un MP3',restoreDefaultSound:'Son par défaut',soundIntegrated:'Son intégré',soundEmbedded:'MP3 intégré',soundDefaultRestored:'Son par défaut restauré.',soundStoredForExport:'copié dans Sons/ · intégré à l’export',previewFrozen:'Aperçu verrouillé : ce panneau reste affiché et tes modifications restent visibles en direct.',clickSoundDescription:'Clic synchronisé avec Suivre et avec les clics du Code créateur, y compris OK.',bellSoundDescription:'Cloche jouée exactement au moment où le curseur active la cloche.',keyboardSoundDescription:'Frappe jouée dans la même frame que chaque caractère affiché.',soundObsNote:'Les sons par défaut sont intégrés directement dans le JavaScript. Un MP3 personnalisé est rangé dans Sons/ pendant l’édition puis intégré directement dans le index.html final pour OBS.',folderConnectionText:'Clique sur OK pour autoriser le dossier racine de cette édition. Chrome mémorise ce dossier et le rouvrira directement lors d’une reconnexion.',folderStep1:'Le Dashboard est déjà ouvert depuis le dossier du projet.',folderStep2:'Clique sur OK · Connecter le dossier.',folderStep3:'Chrome ouvre le dossier mémorisé quand c’est possible : valide simplement « Sélectionner le dossier ».',connectNow:'OK · Connecter le dossier'});
  Object.assign(I18N.en,{mediaAlwaysMuted:'The custom banner accepts an image or MP4 video. Videos are always muted in the Dashboard and OBS.',chooseMp3:'Choose MP3',restoreDefaultSound:'Default sound',soundIntegrated:'Built-in sound',soundEmbedded:'Embedded MP3',soundDefaultRestored:'Default sound restored.',soundStoredForExport:'stored in Sons/ · embedded on export',previewFrozen:'Preview locked: this panel stays on screen and your edits remain visible live.',clickSoundDescription:'Click synchronized with Follow and Creator Code clicks, including OK.',bellSoundDescription:'Bell played exactly when the cursor activates the bell.',keyboardSoundDescription:'Keystroke played in the same frame as each displayed character.',soundObsNote:'Default sounds are embedded directly in JavaScript. A custom MP3 is stored in Sons/ while editing, then embedded directly into the final OBS index.html.',folderConnectionText:'Click OK to authorize this edition’s project root folder. Chrome remembers it and reopens it directly when reconnecting.',folderStep1:'The Dashboard is already open from the project folder.',folderStep2:'Click OK · Connect folder.',folderStep3:'Chrome opens the remembered folder when possible: simply confirm “Select folder”.',connectNow:'OK · Connect folder'});
  Object.assign(I18N.de,{mediaAlwaysMuted:'Das benutzerdefinierte Banner akzeptiert ein Bild oder MP4-Video. Videos sind im Dashboard und in OBS immer stumm.',chooseMp3:'MP3 wählen',restoreDefaultSound:'Standardton',soundIntegrated:'Integrierter Ton',soundEmbedded:'Eingebettete MP3',soundDefaultRestored:'Standardton wiederhergestellt.',soundStoredForExport:'in Sons/ gespeichert · beim Export eingebettet',previewFrozen:'Vorschau gesperrt: Dieses Panel bleibt sichtbar und Änderungen werden live angezeigt.',clickSoundDescription:'Klick synchron mit Folgen und den Creator-Code-Klicks, einschließlich OK.',bellSoundDescription:'Glocke wird exakt beim Aktivieren durch den Cursor abgespielt.',keyboardSoundDescription:'Tastenton wird im selben Frame wie jedes angezeigte Zeichen abgespielt.',soundObsNote:'Standardsounds sind direkt in JavaScript eingebettet. Eine eigene MP3 wird während der Bearbeitung in Sons/ gespeichert und beim finalen Export direkt in die OBS-index.html eingebettet.',folderConnectionText:'Klicke auf OK, um den Stammordner dieser Edition zu autorisieren. Chrome merkt sich den Ordner und öffnet ihn bei der Wiederverbindung direkt.',folderStep1:'Das Dashboard wurde bereits aus dem Projektordner geöffnet.',folderStep2:'Klicke auf OK · Ordner verbinden.',folderStep3:'Chrome öffnet nach Möglichkeit den gemerkten Ordner: bestätige einfach „Ordner auswählen“.',connectNow:'OK · Ordner verbinden'});

  Object.assign(I18N.fr,{
    audioColumnEffect:'Effet',audioColumnSource:'Source sonore',audioColumnFile:'Fichier personnalisé',audioColumnTest:'Actions',
    soundClick:'Clic mécanique intégré',soundDing:'Cloche claire intégrée',soundKeyboard:'Clavier mécanique intégré',
    soundDefaultDurations:'Effets courts optimisés pour rester synchronisés avec les animations.',
    assetSoundRule:'Les sons par défaut sont intégrés au JavaScript. Les MP3 personnalisés sont rangés dans Sons/ pendant l’édition puis intégrés directement au index.html OBS final. Le fichier OBS exporté ne dépend d’aucun MP3 externe.',
    assetRulesIntro:'Les médias visuels personnalisés sont rangés dans leurs dossiers. Les sons sont embarqués directement afin de fiabiliser Chrome et OBS.',
    assetCopyHelp:'Le Dashboard gère automatiquement les fichiers. Les MP3 personnalisés sont rangés dans Sons/ pendant l’édition puis convertis en données intégrées uniquement dans le index.html final ; images, vidéos et polices suivent la même logique d’export autonome.',
    folderSelectImportant:'Clique sur OK. Au premier usage, sélectionne le dossier racine qui contient Dashboard.html ; Chrome le mémorisera ensuite.',
    foldersCreated:'Dossier projet prêt',soundHelp:'Trois canaux indépendants, directement synchronisés avec les animations du widget.'
  });
  Object.assign(I18N.en,{
    audioColumnEffect:'Effect',audioColumnSource:'Sound source',audioColumnFile:'Custom file',audioColumnTest:'Actions',
    soundClick:'Built-in mechanical click',soundDing:'Built-in clear bell',soundKeyboard:'Built-in mechanical keyboard',
    soundDefaultDurations:'Short effects optimized to stay synchronized with the animations.',
    assetSoundRule:'Default sounds are embedded in JavaScript. Custom MP3 files are stored in Sons/ while editing, then embedded directly into the final OBS index.html. The exported OBS file has no external MP3 dependency.',
    assetRulesIntro:'Custom visual media are organized in their folders. Sounds are embedded directly for more reliable Chrome and OBS playback.',
    assetCopyHelp:'The Dashboard manages files automatically. Custom MP3 files are kept in Sons/ while editing and converted to embedded data only in the final index.html; images, videos and fonts follow the same standalone-export logic.',
    folderSelectImportant:'Click OK. On first use, select the project root containing Dashboard.html; Chrome will remember it afterwards.',
    foldersCreated:'Project folder ready',soundHelp:'Three independent channels synchronized directly with the widget animations.'
  });
  Object.assign(I18N.de,{
    audioColumnEffect:'Effekt',audioColumnSource:'Tonquelle',audioColumnFile:'Eigene Datei',audioColumnTest:'Aktionen',
    soundClick:'Integrierter mechanischer Klick',soundDing:'Integrierte klare Glocke',soundKeyboard:'Integrierte mechanische Tastatur',
    soundDefaultDurations:'Kurze Effekte, optimiert für die Synchronisation mit den Animationen.',
    assetSoundRule:'Standardsounds sind im JavaScript eingebettet. Eigene MP3-Dateien liegen während der Bearbeitung in Sons/ und werden direkt in die finale OBS-index.html eingebettet. Die exportierte OBS-Datei benötigt keine externe MP3.',
    assetRulesIntro:'Eigene visuelle Medien werden in ihren Ordnern organisiert. Sounds werden für zuverlässige Wiedergabe in Chrome und OBS direkt eingebettet.',
    assetCopyHelp:'Das Dashboard verwaltet Dateien automatisch. Eigene MP3-Dateien liegen während der Bearbeitung in Sons/ und werden erst für die finale index.html in eingebettete Daten umgewandelt; Bilder, Videos und Schriften folgen demselben eigenständigen Exportprinzip.',
    folderSelectImportant:'Klicke auf OK. Beim ersten Mal wähle den Projekt-Stammordner mit Dashboard.html; danach merkt Chrome ihn sich.',
    foldersCreated:'Projektordner bereit',soundHelp:'Drei unabhängige Kanäle, direkt mit den Widget-Animationen synchronisiert.'
  });


  /* ---- Textes v6.4 : connexion au dossier, timers, frappe synchronisée, nouvelles arborescences ---- */
  Object.assign(I18N.fr, {
    "step1Title": "Connecter",
    "step1Text": "Choisis une seule fois le dossier « LeSapac Social Rotator ».",
    "step2Title": "Personnaliser",
    "step2Text": "Réseaux, code créateur, bannière, sons, curseur.",
    "step3Title": "Appliquer",
    "step3Text": "Le bouton en bas de page génère index.html.",
    "step4Title": "Ajouter dans OBS",
    "step4Text": "Source Navigateur → Fichier local → index.html.",
    "timelineTitle": "Timers du rotator",
    "timelineHelp": "Règle combien de temps chaque élément reste à l’écran, et à quel rythme le cycle recommence.",
    "autoRestart": "Relancer le cycle complet après",
    "loopExample": "Exemple : 600 secondes = 10 minutes",
    "timelineSummary": "Cycle affiché : {shown} · Pause avant relance : {pause} · Relance toutes les {period}",
    "timelineNoLoop": "Boucle désactivée : le cycle ({shown}) est joué une seule fois.",
    "timelineAdjusted": "(Délai demandé : {requested}, allongé pour ne jamais couper le dernier élément.)",
    "timelineEmpty": "Aucun élément actif.",
    "timelinePauseLabel": "Pause",
    "effectiveDuration": "Durée effective : {seconds} s (allongée automatiquement pour laisser finir l’animation).",
    "typingSequenceInfo": "Son de frappe complet détecté : {count} frappes · {seconds} s. La saisie du code créateur suit le son.",
    "typingSingleInfo": "Son court : joué à chaque caractère tapé.",
    "soundObsNote": "OBS : coche « Contrôler l’audio via OBS » dans les propriétés de la Source Navigateur. Les trois effets ont chacun leur son. Les MP3 personnalisés (2 Mo max) sont rangés dans Sons/ puis intégrés à index.html lors de l’export. Un MP3 de clavier complet (plusieurs touches) synchronise la frappe du code créateur.",
    "folderConnectedPill": "Dossier connecté ✓",
    "folderNeedsPermission": "Dossier à reconnecter",
    "folderNotConnected": "Dossier non connecté",
    "connectFolder": "Connecter le dossier",
    "reconnectFolder": "Reconnecter le dossier",
    "resetConnection": "Réinitialiser la connexion",
    "resetConnectionTitle": "Réinitialiser la connexion au dossier",
    "resetConnectionText": "Si tu réinitialises la connexion, le Dashboard oublie le dossier choisi. Il faudra reconnecter le dossier « LeSapac Social Rotator » au prochain lancement de l’application.",
    "resetConnectionReassure": "Tes fichiers, tes réglages et ton index.html ne sont pas supprimés.",
    "resetConnectionConfirm": "Réinitialiser la connexion",
    "connectionReset": "Connexion réinitialisée. Le dossier sera à reconnecter au prochain lancement.",
    "connFirstTitle": "Connexion au dossier du widget",
    "connFirstLead": "Une seule fois : choisis le dossier « {name} ».",
    "connFirstText": "Ce dossier doit s’appeler exactement « {name} » (c’est le dossier décompressé du ZIP). Chrome mémorise ce choix : tu n’auras plus à le refaire.",
    "connFirstStep1": "Clique sur « OK · Choisir le dossier ».",
    "connFirstStep2": "Dans la fenêtre de Chrome, sélectionne le dossier « {name} ».",
    "connFirstStep3": "Clique sur « Sélectionner le dossier », puis autorise Chrome à modifier les fichiers.",
    "connFirstButton": "OK · Choisir le dossier",
    "connReconnectTitle": "Reconnexion au dossier",
    "connReconnectLead": "Ton dossier « {name} » est mémorisé.",
    "connReconnectText": "Chrome demande simplement de confirmer l’autorisation pour cette session. Rien d’autre à faire.",
    "connReconnectStep1": "Clique sur « Reconnecter ».",
    "connReconnectStep2": "Autorise Chrome à modifier les fichiers du dossier.",
    "connReconnectButton": "Reconnecter",
    "connReselectTitle": "Reconnecte ton dossier",
    "connReselectLead": "Ce projet a déjà été configuré, mais Chrome a oublié le dossier.",
    "connReselectText": "Cela arrive après un nettoyage des données du navigateur, un changement de profil ou une réinitialisation de la connexion. Sélectionne de nouveau « {name} » : tes réglages sont retrouvés automatiquement.",
    "folderWrongName": "Dossier refusé : « {found} ». Le dossier doit s’appeler exactement « {name} ». Renomme-le puis réessaie.",
    "folderWrongStructure": "Ce dossier ne contient pas les fichiers du widget (CSS, JavaScript…). Sélectionne le dossier « {name} » complet, décompressé depuis le ZIP.",
    "folderPermissionDenied": "Autorisation refusée. Clique à nouveau sur le bouton et accepte « Modifier les fichiers » dans la fenêtre de Chrome.",
    "folderSystemFolder": "Chrome refuse de sélectionner Bureau, Documents, Téléchargements ou un dossier système. Choisis le dossier « {name} » lui-même (il peut se trouver dans Documents), pas son dossier parent.",
    "chromeRequired": "Ce navigateur ne permet pas de connecter un dossier. Ouvre Dashboard.html avec Google Chrome (clic droit → Ouvrir avec → Google Chrome).",
    "assetConnectRequired": "Connecte d’abord le dossier « LeSapac Social Rotator », puis recommence.",
    "exportResourcesMissing": "Fichiers du widget introuvables : décompresse le ZIP complet et reconnecte le dossier.",
    "exportIncomplete": "index.html n’a pas été écrit correctement. Réessaie.",
    "assetMissing": "Fichier introuvable dans le projet : {file}. Réimporte-le.",
    "assetConfigRule": "Brouillon enregistré automatiquement et trace de la connexion au dossier. Ne pas modifier à la main.",
    "assetLogoRule": "Réservé aux images de sous-catégories personnalisées (PNG ou JPG, converties en PNG 512 px). Les logos des réseaux sont des pictogrammes vectoriels intégrés.",
    "assetSoundRule": "Les sons par défaut sont intégrés. Les MP3 personnalisés (2 Mo max) sont rangés dans Sons/ puis intégrés directement à index.html : OBS ne dépend d’aucun fichier externe.",
    "soundStoredForExport": "copié dans Sons/ · intégré à l’export",
    "soundDraftEmbedded": "MP3 conservé dans le brouillon · intégré à l’export",
    "saveHint": "Tes réglages sont enregistrés automatiquement. Ce bouton est le seul qui génère (ou met à jour) index.html pour OBS."
  });
  Object.assign(I18N.en, {
    "step1Title": "Connect",
    "step1Text": "Choose the “LeSapac Social Rotator” folder once.",
    "step2Title": "Customize",
    "step2Text": "Networks, creator code, banner, sounds, cursor.",
    "step3Title": "Apply",
    "step3Text": "The button at the bottom generates index.html.",
    "step4Title": "Add to OBS",
    "step4Text": "Browser Source → Local file → index.html.",
    "timelineTitle": "Rotator timers",
    "timelineHelp": "Set how long each item stays on screen, and how often the cycle restarts.",
    "autoRestart": "Restart the full cycle after",
    "loopExample": "Example: 600 seconds = 10 minutes",
    "timelineSummary": "Cycle shown: {shown} · Pause before restart: {pause} · Restarts every {period}",
    "timelineNoLoop": "Loop disabled: the cycle ({shown}) plays only once.",
    "timelineAdjusted": "(Requested delay: {requested}, extended so the last item is never cut.)",
    "timelineEmpty": "No active item.",
    "timelinePauseLabel": "Pause",
    "effectiveDuration": "Effective duration: {seconds} s (automatically extended so the animation can finish).",
    "typingSequenceInfo": "Full typing sound detected: {count} keystrokes · {seconds} s. Creator code typing follows the sound.",
    "typingSingleInfo": "Short sound: played for every typed character.",
    "soundObsNote": "OBS: enable “Control audio via OBS” in the Browser Source properties. The three effects each have their own sound. Custom MP3 files (2 MB max) are stored in Sons/ and embedded into index.html on export. A full keyboard MP3 (several keys) synchronizes the creator code typing.",
    "folderConnectedPill": "Folder connected ✓",
    "folderNeedsPermission": "Folder needs reconnecting",
    "folderNotConnected": "Folder not connected",
    "connectFolder": "Connect folder",
    "reconnectFolder": "Reconnect folder",
    "resetConnection": "Reset connection",
    "resetConnectionTitle": "Reset the folder connection",
    "resetConnectionText": "If you reset the connection, the Dashboard forgets the chosen folder. You will need to reconnect the “LeSapac Social Rotator” folder the next time you launch the application.",
    "resetConnectionReassure": "Your files, settings and index.html are not deleted.",
    "resetConnectionConfirm": "Reset connection",
    "connectionReset": "Connection reset. The folder will need reconnecting at the next launch.",
    "connFirstTitle": "Connect the widget folder",
    "connFirstLead": "Only once: choose the “{name}” folder.",
    "connFirstText": "This folder must be named exactly “{name}” (the folder extracted from the ZIP). Chrome remembers this choice: you will not need to repeat it.",
    "connFirstStep1": "Click “OK · Choose the folder”.",
    "connFirstStep2": "In Chrome’s window, select the “{name}” folder.",
    "connFirstStep3": "Click “Select folder”, then allow Chrome to edit the files.",
    "connFirstButton": "OK · Choose the folder",
    "connReconnectTitle": "Reconnect the folder",
    "connReconnectLead": "Your “{name}” folder is remembered.",
    "connReconnectText": "Chrome simply asks you to confirm the permission for this session. Nothing else to do.",
    "connReconnectStep1": "Click “Reconnect”.",
    "connReconnectStep2": "Allow Chrome to edit the folder’s files.",
    "connReconnectButton": "Reconnect",
    "connReselectTitle": "Reconnect your folder",
    "connReselectLead": "This project was already set up, but Chrome forgot the folder.",
    "connReselectText": "This happens after clearing browser data, switching profile or resetting the connection. Select “{name}” again: your settings are restored automatically.",
    "folderWrongName": "Folder rejected: “{found}”. The folder must be named exactly “{name}”. Rename it and try again.",
    "folderWrongStructure": "This folder does not contain the widget files (CSS, JavaScript…). Select the complete “{name}” folder extracted from the ZIP.",
    "folderPermissionDenied": "Permission denied. Click the button again and accept “Edit files” in Chrome’s window.",
    "folderSystemFolder": "Chrome refuses to select Desktop, Documents, Downloads or a system folder. Choose the “{name}” folder itself (it may be inside Documents), not its parent folder.",
    "chromeRequired": "This browser cannot connect a folder. Open Dashboard.html with Google Chrome (right-click → Open with → Google Chrome).",
    "assetConnectRequired": "Connect the “LeSapac Social Rotator” folder first, then try again.",
    "exportResourcesMissing": "Widget files not found: extract the complete ZIP and reconnect the folder.",
    "exportIncomplete": "index.html was not written correctly. Try again.",
    "assetMissing": "File not found in the project: {file}. Import it again.",
    "assetConfigRule": "Automatically saved draft and folder connection record. Do not edit by hand.",
    "assetLogoRule": "Reserved for custom subcategory images (PNG or JPG, converted to a 512 px PNG). Network logos are built-in vector pictograms.",
    "assetSoundRule": "Default sounds are built in. Custom MP3 files (2 MB max) are stored in Sons/ and embedded directly into index.html: OBS needs no external file.",
    "soundStoredForExport": "copied to Sons/ · embedded on export",
    "soundDraftEmbedded": "MP3 kept in the draft · embedded on export",
    "saveHint": "Your settings are saved automatically. This is the only button that generates (or updates) index.html for OBS."
  });
  Object.assign(I18N.de, {
    "step1Title": "Verbinden",
    "step1Text": "Wähle einmalig den Ordner „LeSapac Social Rotator“.",
    "step2Title": "Anpassen",
    "step2Text": "Netzwerke, Creator-Code, Banner, Sounds, Cursor.",
    "step3Title": "Anwenden",
    "step3Text": "Der Button unten erzeugt die index.html.",
    "step4Title": "In OBS hinzufügen",
    "step4Text": "Browser-Quelle → Lokale Datei → index.html.",
    "timelineTitle": "Rotator-Timer",
    "timelineHelp": "Lege fest, wie lange jedes Element sichtbar bleibt und wie oft der Zyklus neu startet.",
    "autoRestart": "Gesamten Zyklus neu starten nach",
    "loopExample": "Beispiel: 600 Sekunden = 10 Minuten",
    "timelineSummary": "Angezeigter Zyklus: {shown} · Pause vor Neustart: {pause} · Neustart alle {period}",
    "timelineNoLoop": "Schleife deaktiviert: Der Zyklus ({shown}) wird nur einmal abgespielt.",
    "timelineAdjusted": "(Gewünschte Zeit: {requested}, verlängert, damit das letzte Element nie abgeschnitten wird.)",
    "timelineEmpty": "Kein aktives Element.",
    "timelinePauseLabel": "Pause",
    "effectiveDuration": "Tatsächliche Dauer: {seconds} s (automatisch verlängert, damit die Animation enden kann).",
    "typingSequenceInfo": "Vollständiger Tipp-Sound erkannt: {count} Anschläge · {seconds} s. Die Eingabe des Creator-Codes folgt dem Sound.",
    "typingSingleInfo": "Kurzer Sound: wird bei jedem getippten Zeichen abgespielt.",
    "soundObsNote": "OBS: Aktiviere „Audio über OBS steuern“ in den Eigenschaften der Browser-Quelle. Die drei Effekte haben jeweils ihren eigenen Sound. Eigene MP3-Dateien (max. 2 MB) werden in Sons/ gespeichert und beim Export in index.html eingebettet. Eine vollständige Tastatur-MP3 (mehrere Tasten) synchronisiert die Eingabe des Creator-Codes.",
    "folderConnectedPill": "Ordner verbunden ✓",
    "folderNeedsPermission": "Ordner neu verbinden",
    "folderNotConnected": "Ordner nicht verbunden",
    "connectFolder": "Ordner verbinden",
    "reconnectFolder": "Ordner neu verbinden",
    "resetConnection": "Verbindung zurücksetzen",
    "resetConnectionTitle": "Ordnerverbindung zurücksetzen",
    "resetConnectionText": "Wenn du die Verbindung zurücksetzt, vergisst das Dashboard den gewählten Ordner. Beim nächsten Start der Anwendung muss der Ordner „LeSapac Social Rotator“ erneut verbunden werden.",
    "resetConnectionReassure": "Deine Dateien, Einstellungen und die index.html werden nicht gelöscht.",
    "resetConnectionConfirm": "Verbindung zurücksetzen",
    "connectionReset": "Verbindung zurückgesetzt. Der Ordner muss beim nächsten Start neu verbunden werden.",
    "connFirstTitle": "Widget-Ordner verbinden",
    "connFirstLead": "Nur einmal: Wähle den Ordner „{name}“.",
    "connFirstText": "Dieser Ordner muss genau „{name}“ heißen (der aus dem ZIP entpackte Ordner). Chrome merkt sich die Auswahl: Du musst sie nicht wiederholen.",
    "connFirstStep1": "Klicke auf „OK · Ordner wählen“.",
    "connFirstStep2": "Wähle im Chrome-Fenster den Ordner „{name}“.",
    "connFirstStep3": "Klicke auf „Ordner auswählen“ und erlaube Chrome, die Dateien zu bearbeiten.",
    "connFirstButton": "OK · Ordner wählen",
    "connReconnectTitle": "Ordner neu verbinden",
    "connReconnectLead": "Dein Ordner „{name}“ ist gespeichert.",
    "connReconnectText": "Chrome bittet nur um die Bestätigung der Berechtigung für diese Sitzung. Mehr ist nicht nötig.",
    "connReconnectStep1": "Klicke auf „Neu verbinden“.",
    "connReconnectStep2": "Erlaube Chrome, die Dateien des Ordners zu bearbeiten.",
    "connReconnectButton": "Neu verbinden",
    "connReselectTitle": "Ordner erneut verbinden",
    "connReselectLead": "Dieses Projekt wurde bereits eingerichtet, aber Chrome hat den Ordner vergessen.",
    "connReselectText": "Das passiert nach dem Löschen von Browserdaten, einem Profilwechsel oder dem Zurücksetzen der Verbindung. Wähle „{name}“ erneut aus: Deine Einstellungen werden automatisch wiederhergestellt.",
    "folderWrongName": "Ordner abgelehnt: „{found}“. Der Ordner muss genau „{name}“ heißen. Benenne ihn um und versuche es erneut.",
    "folderWrongStructure": "Dieser Ordner enthält die Widget-Dateien nicht (CSS, JavaScript…). Wähle den vollständigen, aus dem ZIP entpackten Ordner „{name}“.",
    "folderPermissionDenied": "Berechtigung verweigert. Klicke erneut auf den Button und akzeptiere „Dateien bearbeiten“ im Chrome-Fenster.",
    "folderSystemFolder": "Chrome lehnt die Auswahl von Desktop, Dokumente, Downloads oder Systemordnern ab. Wähle den Ordner „{name}“ selbst (er darf in Dokumente liegen), nicht den übergeordneten Ordner.",
    "chromeRequired": "Dieser Browser kann keinen Ordner verbinden. Öffne Dashboard.html mit Google Chrome (Rechtsklick → Öffnen mit → Google Chrome).",
    "assetConnectRequired": "Verbinde zuerst den Ordner „LeSapac Social Rotator“ und versuche es dann erneut.",
    "exportResourcesMissing": "Widget-Dateien nicht gefunden: Entpacke das vollständige ZIP und verbinde den Ordner erneut.",
    "exportIncomplete": "index.html wurde nicht korrekt geschrieben. Versuche es erneut.",
    "assetMissing": "Datei im Projekt nicht gefunden: {file}. Importiere sie erneut.",
    "assetConfigRule": "Automatisch gespeicherter Entwurf und Aufzeichnung der Ordnerverbindung. Nicht von Hand ändern.",
    "assetLogoRule": "Reserviert für eigene Unterkategorie-Bilder (PNG oder JPG, in ein 512-px-PNG umgewandelt). Netzwerk-Logos sind integrierte Vektor-Piktogramme.",
    "assetSoundRule": "Standardsounds sind integriert. Eigene MP3-Dateien (max. 2 MB) werden in Sons/ gespeichert und direkt in index.html eingebettet: OBS braucht keine externe Datei.",
    "soundStoredForExport": "nach Sons/ kopiert · beim Export eingebettet",
    "soundDraftEmbedded": "MP3 im Entwurf gespeichert · beim Export eingebettet",
    "saveHint": "Deine Einstellungen werden automatisch gespeichert. Nur dieser Button erzeugt (oder aktualisiert) die index.html für OBS."
  });
  Object.assign(I18N.fr, {
    "timersEyebrow": "TIMERS",
    "timersHow1Title": "Durée d’un élément",
    "timersHow1Text": "C’est le temps total pendant lequel un réseau, le Code créateur ou la bannière reste à l’écran : entrée, déplacement du curseur, clic, sons et sortie compris. Réglable de 3,50 s à 30,00 s.",
    "timersHow2Title": "Le cycle",
    "timersHow2Text": "Tous les éléments actifs sont joués les uns après les autres, dans l’ordre du Dashboard. La durée du cycle est la somme de leurs durées.",
    "timersHow3Title": "La relance",
    "timersHow3Text": "Elle fixe le délai entre le début d’un cycle et le début du suivant (600 s = 10 minutes). Entre la fin du cycle et la relance, le widget est invisible : c’est la pause.",
    "timersExample": "Avec tes réglages : {count} élément(s) = un cycle de {shown}. Le widget s’affiche pendant {shown}, disparaît {pause}, puis recommence ({period} entre deux départs).",
    "timersExampleNoLoop": "Avec tes réglages : {count} élément(s) = un cycle de {shown}, joué une seule fois (boucle désactivée).",
    "loopToggleHelp": "Désactivée : le cycle est joué une seule fois, puis le widget disparaît.",
    "timersTip1": "Si le délai de relance est plus court que le cycle, le cycle n’est jamais coupé : le suivant démarre 0,5 s après la fin du précédent.",
    "timersTip2": "Un élément peut être rallongé automatiquement quand son animation a besoin de plus de temps (code créateur long, curseur lent, MP3 de frappe complet). La durée effective s’affiche alors sous son champ.",
    "timersTip3": "Dans OBS, après « Appliquer », clique sur « Actualiser le cache de la page actuelle » : le widget repart du début du cycle.",
    "globalColorTitle": "Appliquer cette couleur à tous les textes ?",
    "globalColorWarning": "La couleur choisie va remplacer la couleur de tous les textes : réseaux, boutons, sous-catégories et Code créateur. Les couleurs de texte réglées une par une seront écrasées. Pour ne changer qu’un seul réseau, annule et règle sa couleur dans « Modifier ».",
    "globalColorConfirm": "Oui, appliquer partout",
    "sizeWarningTitle": "Modifier la taille du widget ?",
    "sizeWarningText": "1920 × 1080 px est la taille recommandée pour OBS. Si tu changes la largeur ou la hauteur, le placement par grille est désactivé et les marges peuvent varier selon OBS et ta résolution. Le widget adapte son contenu pour rester visible.",
    "sizeConfirm": "Modifier la taille",
    "sizeKeep": "Garder 1920 × 1080",
    "confirmResetAllTitle": "Tout réinitialiser ?",
    "confirmResetAllText": "Tous les réseaux, couleurs, textes, pictogrammes, cloches, sons, curseur, polices, timers et dimensions reviennent aux valeurs d’origine. Tes fichiers importés (Medias/, Sons/…) ne sont pas supprimés. Astuce : exporte d’abord ta configuration pour pouvoir la restaurer.",
    "confirmResetAllButton": "Oui, tout réinitialiser",
    "confirmDeleteNetworkTitle": "Supprimer ce réseau ?",
    "confirmDeleteNetworkText": "Le réseau « {name} » sera supprimé du widget. N’oublie pas de cliquer sur « Appliquer et générer index.html » pour mettre OBS à jour.",
    "confirmDeleteNetworkButton": "Supprimer le réseau",
    "soundLongTitle": "Ce son est long",
    "soundLongText": "Ce fichier dure {duration} s. Les effets sonores du widget doivent rester courts (moins de 2 s) : un son plus long peut déborder sur l’animation suivante.",
    "soundLongUse": "Utiliser quand même",
    "soundLongOther": "Choisir un autre fichier"
  });
  Object.assign(I18N.en, {
    "timersEyebrow": "TIMERS",
    "timersHow1Title": "Item duration",
    "timersHow1Text": "The total time a network, the Creator Code or the banner stays on screen: entry, cursor movement, click, sounds and exit included. Adjustable from 3.50 s to 30.00 s.",
    "timersHow2Title": "The cycle",
    "timersHow2Text": "All active items are played one after another, in the Dashboard order. The cycle length is the sum of their durations.",
    "timersHow3Title": "The restart",
    "timersHow3Text": "It sets the delay between the start of one cycle and the start of the next (600 s = 10 minutes). Between the end of the cycle and the restart, the widget is invisible: that is the pause.",
    "timersExample": "With your settings: {count} item(s) = a {shown} cycle. The widget is shown for {shown}, disappears for {pause}, then starts again ({period} between two starts).",
    "timersExampleNoLoop": "With your settings: {count} item(s) = a {shown} cycle, played only once (loop disabled).",
    "loopToggleHelp": "Disabled: the cycle plays only once, then the widget disappears.",
    "timersTip1": "If the restart delay is shorter than the cycle, the cycle is never cut: the next one starts 0.5 s after the previous one ends.",
    "timersTip2": "An item may be extended automatically when its animation needs more time (long creator code, slow cursor, full typing MP3). The effective duration then appears under its field.",
    "timersTip3": "In OBS, after “Apply”, click “Refresh cache of current page”: the widget restarts from the beginning of the cycle.",
    "globalColorTitle": "Apply this color to all texts?",
    "globalColorWarning": "The chosen color will replace the color of every text: networks, buttons, subcategories and Creator Code. Text colors set one by one will be overwritten. To change a single network only, cancel and set its color under “Edit”.",
    "globalColorConfirm": "Yes, apply everywhere",
    "sizeWarningTitle": "Change the widget size?",
    "sizeWarningText": "1920 × 1080 px is the recommended size for OBS. If you change the width or height, grid placement is disabled and margins may vary depending on OBS and your resolution. The widget adapts its content to stay visible.",
    "sizeConfirm": "Change the size",
    "sizeKeep": "Keep 1920 × 1080",
    "confirmResetAllTitle": "Reset everything?",
    "confirmResetAllText": "All networks, colors, texts, pictograms, bells, sounds, cursor, fonts, timers and dimensions return to their original values. Your imported files (Medias/, Sons/…) are not deleted. Tip: export your configuration first so you can restore it.",
    "confirmResetAllButton": "Yes, reset everything",
    "confirmDeleteNetworkTitle": "Delete this network?",
    "confirmDeleteNetworkText": "The “{name}” network will be removed from the widget. Remember to click “Apply and generate index.html” to update OBS.",
    "confirmDeleteNetworkButton": "Delete the network",
    "soundLongTitle": "This sound is long",
    "soundLongText": "This file lasts {duration} s. Widget sound effects should stay short (under 2 s): a longer sound may spill over the next animation.",
    "soundLongUse": "Use it anyway",
    "soundLongOther": "Choose another file"
  });
  Object.assign(I18N.de, {
    "timersEyebrow": "TIMER",
    "timersHow1Title": "Elementdauer",
    "timersHow1Text": "Die gesamte Zeit, die ein Netzwerk, der Creator-Code oder das Banner sichtbar bleibt: Eingang, Cursorbewegung, Klick, Sounds und Ausgang inklusive. Einstellbar von 3,50 s bis 30,00 s.",
    "timersHow2Title": "Der Zyklus",
    "timersHow2Text": "Alle aktiven Elemente werden nacheinander in der Reihenfolge des Dashboards abgespielt. Die Zyklusdauer ist die Summe ihrer Dauern.",
    "timersHow3Title": "Der Neustart",
    "timersHow3Text": "Er legt die Zeit zwischen dem Beginn eines Zyklus und dem Beginn des nächsten fest (600 s = 10 Minuten). Zwischen dem Ende des Zyklus und dem Neustart ist das Widget unsichtbar: Das ist die Pause.",
    "timersExample": "Mit deinen Einstellungen: {count} Element(e) = ein Zyklus von {shown}. Das Widget ist {shown} sichtbar, verschwindet für {pause} und beginnt dann neu ({period} zwischen zwei Starts).",
    "timersExampleNoLoop": "Mit deinen Einstellungen: {count} Element(e) = ein Zyklus von {shown}, nur einmal abgespielt (Schleife deaktiviert).",
    "loopToggleHelp": "Deaktiviert: Der Zyklus wird nur einmal abgespielt, danach verschwindet das Widget.",
    "timersTip1": "Ist die Neustart-Zeit kürzer als der Zyklus, wird der Zyklus nie abgeschnitten: Der nächste beginnt 0,5 s nach dem Ende des vorherigen.",
    "timersTip2": "Ein Element kann automatisch verlängert werden, wenn seine Animation mehr Zeit braucht (langer Creator-Code, langsamer Cursor, vollständige Tipp-MP3). Die tatsächliche Dauer erscheint dann unter dem Feld.",
    "timersTip3": "Klicke in OBS nach „Anwenden“ auf „Cache der aktuellen Seite aktualisieren“: Das Widget startet wieder am Anfang des Zyklus.",
    "globalColorTitle": "Diese Farbe auf alle Texte anwenden?",
    "globalColorWarning": "Die gewählte Farbe ersetzt die Farbe aller Texte: Netzwerke, Buttons, Unterkategorien und Creator-Code. Einzeln eingestellte Textfarben werden überschrieben. Um nur ein Netzwerk zu ändern, brich ab und stelle die Farbe unter „Bearbeiten“ ein.",
    "globalColorConfirm": "Ja, überall anwenden",
    "sizeWarningTitle": "Widget-Größe ändern?",
    "sizeWarningText": "1920 × 1080 px ist die empfohlene Größe für OBS. Wenn du Breite oder Höhe änderst, wird die Rasterpositionierung deaktiviert und die Abstände können je nach OBS und Auflösung variieren. Das Widget passt seinen Inhalt an, damit er sichtbar bleibt.",
    "sizeConfirm": "Größe ändern",
    "sizeKeep": "1920 × 1080 behalten",
    "confirmResetAllTitle": "Alles zurücksetzen?",
    "confirmResetAllText": "Alle Netzwerke, Farben, Texte, Piktogramme, Glocken, Sounds, Cursor, Schriften, Timer und Abmessungen kehren zu den Originalwerten zurück. Deine importierten Dateien (Medias/, Sons/…) werden nicht gelöscht. Tipp: Exportiere zuerst deine Konfiguration, um sie wiederherstellen zu können.",
    "confirmResetAllButton": "Ja, alles zurücksetzen",
    "confirmDeleteNetworkTitle": "Dieses Netzwerk löschen?",
    "confirmDeleteNetworkText": "Das Netzwerk „{name}“ wird aus dem Widget entfernt. Klicke anschließend auf „Anwenden und index.html erzeugen“, um OBS zu aktualisieren.",
    "confirmDeleteNetworkButton": "Netzwerk löschen",
    "soundLongTitle": "Dieser Sound ist lang",
    "soundLongText": "Diese Datei dauert {duration} s. Soundeffekte des Widgets sollten kurz bleiben (unter 2 s): Ein längerer Sound kann in die nächste Animation hineinragen.",
    "soundLongUse": "Trotzdem verwenden",
    "soundLongOther": "Andere Datei wählen"
  });
  Object.assign(I18N.fr, {
    "testedBuild": "Version testée",
    "malwareNotice": "Aucun exécutable, aucun serveur : tout reste sur ton ordinateur. Seule la police Google Fonts choisie est téléchargée (et intégrée à index.html).",
    "aiNotice": "Conçu avec l’assistance d’outils d’IA."
  });
  Object.assign(I18N.en, {
    "testedBuild": "Tested version",
    "malwareNotice": "No executable, no server: everything stays on your computer. Only the chosen Google Fonts font is downloaded (and embedded in index.html).",
    "aiNotice": "Designed with the help of AI tools."
  });
  Object.assign(I18N.de, {
    "testedBuild": "Getestete Version",
    "malwareNotice": "Keine ausführbare Datei, kein Server: Alles bleibt auf deinem Computer. Nur die gewählte Google-Fonts-Schrift wird heruntergeladen (und in die index.html eingebettet).",
    "aiNotice": "Mit Unterstützung von KI-Werkzeugen entwickelt."
  });

  window.LESAPAC_I18N = I18N;
})();
