LESAPAC SOCIAL ROTATOR — ÉDITION GOOGLE CHROME v6.4
=====================================================
Un widget OBS animé : des cartes de réseaux sociaux (Twitch, YouTube, TikTok…), un faux curseur qui clique
sur « Suivre » et sur la cloche, le Code créateur et une bannière personnalisée, avec leurs sons.
Aucune installation, aucun serveur : un tableau de bord s'ouvre dans Chrome et produit UN seul fichier
index.html, à ajouter dans OBS.


1. DÉMARRAGE RAPIDE (5 minutes)
-------------------------------
1) Décompresse COMPLÈTEMENT le ZIP. Tu obtiens un dossier nommé exactement « LeSapac Social Rotator ».
   Ne le renomme pas : le Dashboard refuse un autre nom. Ne travaille jamais depuis l'archive ZIP ouverte.
2) Fais un CLIC DROIT sur « Dashboard.html » > « Ouvrir avec » > « Google Chrome ».
   (Microsoft Edge et les navigateurs basés sur Chromium fonctionnent aussi.)
3) Connecte le dossier (une seule fois) : clique sur « OK · Choisir le dossier », sélectionne le dossier
   « LeSapac Social Rotator » puis « Sélectionner le dossier », et autorise Chrome à modifier les fichiers.
4) Personnalise le widget : Apparence, Curseur, Réseaux, Code créateur, Média, Audio, Timers.
   Tout s'enregistre automatiquement et l'aperçu à droite montre le résultat en direct (sons compris).
5) Clique sur « Appliquer et générer index.html » (bouton fixe, en bas de la page). Le fichier index.html
   est créé à la racine du dossier. Refais-le à chaque fois que tu veux mettre le widget à jour.
6) Dans OBS : voir le chapitre 3.


2. CONTENU DU DOSSIER
---------------------
LeSapac Social Rotator/
  Dashboard.html        Le tableau de bord (à ouvrir avec Chrome).
  index.html            Le widget pour OBS. ABSENT au départ : il apparaît quand tu cliques sur « Appliquer ».
  LIRE_MOI.txt          Ce guide.
  VERSION.txt           Numéro de version.
  CSS/                  Styles du Dashboard et du widget.
  JavaScript/
    config/             Valeurs par défaut du widget.
    dashboard/          Code et traductions (FR / EN / DE) du Dashboard.
    data/               Pictogrammes, curseurs, cloches et sons par défaut intégrés.
    widget/             Moteur du widget : animations, curseur, sons, calcul des durées.
  Images/
    Pictogrammes/       Les logos vectoriels des réseaux (SVG), pour référence.
    Importees/          Images importées dans les sous-catégories (converties en PNG 512 px).
  Medias/               Images et vidéos MP4 de la bannière personnalisée.
  Sons/                 MP3 personnalisés importés (et Sons/Par-defaut : les 3 sons d'origine, en référence).
  Polices/              Polices personnalisées importées (et Polices/Interface : police du Dashboard).
  Backup/               Sauvegardes JSON de ta configuration.
  Config/               Brouillon enregistré automatiquement + trace de la connexion au dossier.
  Documentation/        Guides FR / EN / DE, licences et rapport de tests.

index.html est AUTONOME : styles, scripts, configuration, sons, images, vidéos et polices y sont intégrés.
OBS n'a besoin d'aucun autre fichier. Tu peux le déplacer ailleurs si tu veux.


3. AJOUTER LE WIDGET DANS OBS
-----------------------------
La liaison avec OBS est très simple : tu ajoutes une SOURCE NAVIGATEUR LOCALE (« Fichier local ») qui pointe vers
index.html. Pas de plugin, pas de WebSocket, pas de serveur, pas de connexion à configurer.
1) Dans OBS : « + » dans Sources > « Navigateur ».
2) Coche « Fichier local » et choisis le fichier index.html du dossier « LeSapac Social Rotator ».
3) Largeur 1920 et hauteur 1080 (taille recommandée).
4) Coche « Contrôler l'audio via OBS » : les sons du widget apparaissent alors dans le Mélangeur audio
   d'OBS et se règlent comme n'importe quelle autre source.
5) Valide. Le fond est transparent par défaut.
Après chaque nouveau clic sur « Appliquer » : dans les propriétés de la source, clique sur
« Actualiser le cache de la page actuelle » (le widget repart du début du cycle).

Compatibilité : conçu pour le navigateur intégré d'OBS Studio 29 à 31 et plus récent. Testé sur Chromium 103
(le moteur d'OBS 29 à 30.2) et sur un Chromium récent (le moteur d'OBS 31 et plus). Le widget n'utilise pas les
propriétés CSS récentes qui manquent à OBS 29–30.
Astuce : si le widget n'apparaît pas tout de suite, c'est normal en période de « pause » (voir Timers).


4. LE TABLEAU DE BORD — CATÉGORIES
----------------------------------
En haut : 4 étapes (Connecter, Personnaliser, Appliquer, Ajouter dans OBS), la barre de navigation, la langue
(FR / EN / DE), l'état de la connexion au dossier, « Aide » et « Formats fichiers ».

• Widget & apparence
  - Uniformiser la largeur / la hauteur de toutes les cartes (attention : peut couper « Créateur » et « Média »).
  - Modifier les tailles : taille du canevas (par défaut 1920 × 1080, recommandé).
  - Échelle fixe : curseur de 25 % à 200 %.
  - Espacement texte / bouton « Suivre ».
  - Police : prédéfinies (Fredoka, Inter, Montserrat, Poppins, Roboto, Nunito, Bebas Neue), nom + URL Google Fonts,
    graisse, ou « J'ai ma propre police » (WOFF2, WOFF, TTF, OTF – 8 Mo max, copiée dans Polices/).
  - Couleur globale des textes (applicable à tous les textes après confirmation).
  - Fond du widget (couleur + transparence ; 0 % = transparent, recommandé dans OBS).
  - Cadre Widget : un cadre qui suit automatiquement le contenu affiché (marges, vitesse du suivi, fond, opacité,
    arrondi, contour) ou une taille manuelle.
  - Position du widget dans le canevas : grille 3 × 3 (disponible en 1920 × 1080).

• Pointeur & clic
  Six pointeurs : Windows 11 (flèche blanche fine), macOS (flèche noire à contour blanc), Doigt (pointeur de
  sélection), Citrouille Halloween, Père Noël, Lapin de Pâques — ou ton propre curseur (PNG, WebP, SVG ; 3 Mo max).
  Réglages : afficher/masquer, taille (16 à 140 px), vitesse de déplacement, couleur de l'onde au clic.
  La pointe du curseur tombe exactement au centre du bouton visé.

• Réseaux
  TikTok, YouTube, Instagram, Kick, Twitch, Snapchat, X, Threads + réseaux personnalisés illimités.
  Pour chacun : afficher, ordre (↑ ↓), « Bloquer l'aperçu », textes (nom, pseudo, bouton, texte après clic),
  durée, pictogramme (couleur, fond, contour, palettes rapides), animations d'entrée et du bouton,
  cloche (10 styles, 4 animations, couleur, fond ou image personnalisée), couleurs de la carte, sous-catégories
  (texte + logo), réinitialiser, supprimer (réseaux personnalisés).

• Code créateur
  Titre, description, code, texte du bouton, préfixes et pieds de page, animations, 12 couleurs, durée.

• Bannière personnalisée
  Image (PNG, JPG) ou vidéo MP4 (toujours muette). Format rectangle ou carré, zoom, recadrage, animation, durée.

• Audio — voir le chapitre 6.

• Configuration
  Exporter la configuration (JSON daté dans Backup/) et l'importer.

• Timers — voir le chapitre 5 (tout en bas de la page).


5. LES TIMERS — COMMENT ÇA MARCHE
---------------------------------
Trois notions :
  1) La DURÉE D'UN ÉLÉMENT (de 3,50 s à 30,00 s) : le temps TOTAL pendant lequel un réseau, le Code créateur ou
     la bannière reste à l'écran. Entrée, déplacement du curseur, clic, sons et sortie sont compris.
     La durée réelle respecte ce réglage (à quelques centièmes de seconde près).
  2) Le CYCLE : tous les éléments actifs sont joués les uns après les autres, dans l'ordre du Dashboard.
     Durée du cycle = somme des durées.
  3) La RELANCE (« Relancer le cycle complet après N secondes ») : le délai entre le DÉBUT d'un cycle et le
     DÉBUT du suivant. Exemple : 600 s = 10 minutes. Entre la fin du cycle et la relance, le widget est invisible :
     c'est la PAUSE. Si ce délai est plus court que le cycle, le cycle n'est jamais coupé : le suivant démarre
     0,5 s après la fin du précédent.
Exemple : 8 réseaux de 3,5 s + Code créateur 4,7 s = cycle de 32,7 s. Avec une relance à 600 s, le widget
s'affiche 32,7 s, disparaît 567,3 s, puis recommence.
La frise colorée et la phrase « Avec tes réglages » de la catégorie Timers se mettent à jour en direct.
« Activer la boucle » désactivé : le cycle n'est joué qu'une seule fois.
Une durée peut être rallongée automatiquement quand l'animation a besoin de plus de temps (code créateur très long,
curseur très lent, MP3 de frappe complet) : la « durée effective » s'affiche sous le champ concerné.


6. LES SONS
-----------
Trois effets indépendants : Clic (bouton « Suivre », champ et bouton OK du Code créateur), Cloche (clic sur la
cloche) et Clavier (chaque caractère du Code créateur). Les sons par défaut sont intégrés (créations originales).
Réglages : volume général, « Couper tous les sons », choix par effet (Aucun / son intégré / MP3 personnalisé),
boutons « Tester » et « Arrêter le test ».
• MP3 personnalisé : 2 Mo maximum, copié dans Sons/ puis intégré à index.html au moment de « Appliquer ».
• Son de clavier COMPLET : importe un MP3 d'une vraie frappe (plusieurs touches, jusqu'à 12 s). Le Dashboard
  détecte les frappes ; le son est lu une seule fois et chaque caractère du Code créateur apparaît sur une frappe :
  la vitesse de saisie suit le son, comme dans les vidéos de pros. Un son court reste joué à chaque caractère.
• Dans OBS : coche « Contrôler l'audio via OBS » sur la source Navigateur.
• Dans le Dashboard, clique une fois dans la page pour activer l'audio de l'aperçu (règle de Chrome).


7. CONNEXION AU DOSSIER
-----------------------
• Le dossier se choisit UNE seule fois. Chrome mémorise ce choix ; le fichier Config/connexion.js en garde aussi
  la trace dans le projet.
• Aux lancements suivants : reconnexion automatique. Si Chrome redemande l'autorisation, la fenêtre
  « Reconnexion au dossier » propose un bouton « Reconnecter » (un clic).
• « Réinitialiser la connexion » (barre du haut) fait oublier le dossier choisi. Il faudra le reconnecter au
  prochain lancement. Tes fichiers, tes réglages et ton index.html ne sont pas supprimés.
• Le dossier doit s'appeler exactement « LeSapac Social Rotator » et contenir les fichiers du widget.
• Chrome refuse de sélectionner directement Bureau, Documents ou Téléchargements : choisis bien le dossier
  « LeSapac Social Rotator » lui-même (il peut se trouver dans Documents).


8. SAUVEGARDES
--------------
• Le brouillon est enregistré automatiquement (navigateur + Config/user-config.js) : tu peux fermer Chrome et
  reprendre plus tard, ou changer de navigateur sans rien perdre.
• Fermer le Dashboard ne modifie JAMAIS index.html. Seul « Appliquer » le crée ou le remplace.
• « Exporter la configuration » : JSON daté dans Backup/. « Importer » le recharge.
• « Réinitialiser tout » (barre du bas) remet toutes les valeurs d'origine après confirmation.


9. DÉPANNAGE
------------
• Pas de son dans OBS : vérifie « Contrôler l'audio via OBS », le volume dans le Mélangeur audio d'OBS, et dans le
  Dashboard « Couper tous les sons » (désactivé) et le volume général (> 0). Clique « Appliquer » puis actualise
  la source.
• Pas de son dans l'aperçu : clique une fois dans le Dashboard, puis sur « ↻ » ou « Tester ».
• Le widget semble absent dans OBS : il est peut-être en pause entre deux cycles (voir Timers) ; actualise la source
  pour le relancer immédiatement.
• Widget mal placé ou coupé : garde la taille 1920 × 1080 dans OBS et dans « Modifier les tailles » (désactivé).
• Police différente : une police Google Fonts est intégrée à index.html quand le Dashboard est en ligne au moment de
  « Appliquer » ; sinon utilise « J'ai ma propre police ».
• « Dossier refusé » : le dossier doit s'appeler exactement « LeSapac Social Rotator ».
• Chrome demande à nouveau l'autorisation : clique sur « Reconnecter » dans la fenêtre.
• L'aperçu s'affiche bizarrement : actualise la page du Dashboard (F5).


10. LICENCES ET CRÉDITS
-----------------------
• Pictogrammes de marques : Font Awesome Free 6.7.2 (CC BY 4.0) ; Kick et « Générique » : tracés du projet.
• Police de l'interface : Inter (SIL Open Font License 1.1) — Documentation/Licences/.
• Sons par défaut (clic, clavier, cloche) : créations originales du projet — Documentation/Licences/.
• Les fichiers que tu importes (MP3, images, vidéos, polices) restent sous ta responsabilité (droits d'auteur).
• Retrouve LeSapac sur Twitch : https://www.twitch.tv/lesapac — Code créateur : SAPAC.
