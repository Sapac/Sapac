LESAPAC SOCIAL ROTATOR — GOOGLE-CHROME-VERSION v6.4
====================================================
Ein animiertes OBS-Widget: Karten sozialer Netzwerke (Twitch, YouTube, TikTok …), ein falscher Cursor, der auf
„Folgen“ und die Glocke klickt, der Creator-Code und ein eigenes Banner – jeweils mit Sounds.
Keine Installation, kein Server: Ein Dashboard öffnet sich in Chrome und erzeugt EINE eigenständige index.html,
die du in OBS einfügst.


1. SCHNELLSTART (5 Minuten)
---------------------------
1) Entpacke das ZIP VOLLSTÄNDIG. Du erhältst einen Ordner mit dem genauen Namen „LeSapac Social Rotator“.
   Benenne ihn nicht um: Das Dashboard lehnt jeden anderen Namen ab. Arbeite nie aus dem geöffneten ZIP-Archiv.
2) RECHTSKLICK auf „Dashboard.html“ > „Öffnen mit“ > „Google Chrome“.
   (Microsoft Edge und andere Chromium-Browser funktionieren ebenfalls.)
3) Verbinde den Ordner (nur einmal): Klicke auf „OK · Ordner wählen“, wähle den Ordner „LeSapac Social Rotator“,
   klicke auf „Ordner auswählen“ und erlaube Chrome, die Dateien zu bearbeiten.
4) Passe das Widget an: Darstellung, Cursor, Netzwerke, Creator-Code, Medien, Audio, Timer.
   Alles wird automatisch gespeichert; die Vorschau rechts zeigt das Ergebnis live (inklusive Sounds).
5) Klicke auf „Anwenden und index.html erzeugen“ (fester Button unten auf der Seite). Die index.html wird im
   Stammverzeichnis des Ordners erstellt. Wiederhole das, wann immer du das Widget aktualisieren möchtest.
6) In OBS: siehe Kapitel 3.


2. INHALT DES ORDNERS
---------------------
LeSapac Social Rotator/
  Dashboard.html        Das Dashboard (mit Chrome öffnen).
  index.html            Das OBS-Widget. ZUNÄCHST NICHT VORHANDEN: Es entsteht, wenn du auf „Anwenden“ klickst.
  LIRE_MOI.txt          Anleitung (Französisch). Deutsche und englische Anleitung: Documentation/.
  VERSION.txt           Versionsnummer.
  CSS/                  Stile von Dashboard und Widget.
  JavaScript/
    config/             Standardwerte des Widgets.
    dashboard/          Code und Übersetzungen (FR / EN / DE) des Dashboards.
    data/               Integrierte Piktogramme, Cursor, Glocken und Standard-Sounds.
    widget/             Widget-Engine: Animationen, Cursor, Sounds, Dauerberechnung.
  Images/
    Pictogrammes/       Die Vektor-Logos der Netzwerke (SVG), als Referenz.
    Importees/          In Unterkategorien importierte Bilder (als 512-px-PNG umgewandelt).
  Medias/               Bilder und MP4-Videos des eigenen Banners.
  Sons/                 Importierte eigene MP3-Dateien (und Sons/Par-defaut: die 3 Original-Sounds, als Referenz).
  Polices/              Importierte eigene Schriften (und Polices/Interface: Schrift des Dashboards).
  Backup/               JSON-Sicherungen deiner Konfiguration.
  Config/               Automatisch gespeicherter Entwurf + Aufzeichnung der Ordnerverbindung.
  Documentation/        Anleitungen FR / EN / DE, Lizenzen und Testbericht.

Die index.html ist EIGENSTÄNDIG: Stile, Skripte, Konfiguration, Sounds, Bilder, Videos und Schriften sind
eingebettet. OBS benötigt keine weitere Datei. Du kannst sie anderswohin verschieben.


3. WIDGET IN OBS HINZUFÜGEN
---------------------------
Die Verbindung mit OBS ist sehr einfach: Du fügst eine LOKALE BROWSER-QUELLE („Lokale Datei“) hinzu, die auf die
index.html zeigt. Kein Plugin, kein WebSocket, kein Server, keine Verbindung einzurichten.
1) In OBS: „+“ bei Quellen > „Browser“.
2) Aktiviere „Lokale Datei“ und wähle die index.html im Ordner „LeSapac Social Rotator“.
3) Breite 1920 und Höhe 1080 (empfohlene Größe).
4) Aktiviere „Audio über OBS steuern“: Die Sounds des Widgets erscheinen dann im Audio-Mixer von OBS und werden wie
   jede andere Quelle geregelt.
5) Bestätige. Der Hintergrund ist standardmäßig transparent.
Nach jedem neuen Klick auf „Anwenden“: Klicke in den Quelleneigenschaften auf „Cache der aktuellen Seite
aktualisieren“ (das Widget startet wieder am Anfang des Zyklus).

Kompatibilität: Entwickelt für den integrierten Browser von OBS Studio 29 bis 31 und neuer. Getestet mit Chromium 103
(Engine von OBS 29 bis 30.2) und mit einem aktuellen Chromium (Engine von OBS 31 und neuer). Das Widget vermeidet
die neuen CSS-Eigenschaften, die OBS 29–30 fehlen.
Tipp: Erscheint das Widget nicht sofort, befindet es sich vermutlich in der „Pause“ (siehe Timer).


4. DAS DASHBOARD — KATEGORIEN
-----------------------------
Oben: 4 Schritte (Verbinden, Anpassen, Anwenden, In OBS hinzufügen), die Navigationsleiste, die Sprache
(FR / EN / DE), der Status der Ordnerverbindung, „Hilfe“ und „Dateiformate“.

• Widget & Darstellung
  - Breite / Höhe aller Karten vereinheitlichen (Achtung: kann „Creator“ und „Medien“ abschneiden).
  - Größen ändern: Canvas-Größe (Standard 1920 × 1080, empfohlen).
  - Feste Skalierung: Schieberegler von 25 % bis 200 %.
  - Abstand zwischen Text und „Folgen“-Button.
  - Schrift: Voreinstellungen (Fredoka, Inter, Montserrat, Poppins, Roboto, Nunito, Bebas Neue), Name + Google-Fonts-URL,
    Stärke oder „Ich habe meine eigene Schriftart“ (WOFF2, WOFF, TTF, OTF – max. 8 MB, nach Polices/ kopiert).
  - Globale Textfarbe (nach Bestätigung auf alle Texte angewendet).
  - Widget-Hintergrund (Farbe + Transparenz; 0 % = transparent, in OBS empfohlen).
  - Widget-Rahmen: ein Rahmen, der automatisch dem angezeigten Inhalt folgt (Abstände, Folgegeschwindigkeit,
    Hintergrund, Deckkraft, Rundung, Kontur) oder eine manuelle Größe.
  - Position des Widgets im Canvas: 3 × 3-Raster (verfügbar bei 1920 × 1080).

• Zeiger & Klick
  Sechs Zeiger: Windows 11 (feiner weißer Pfeil), macOS (schwarzer Pfeil mit weißer Kontur), Hand (Auswahlzeiger),
  Halloween-Kürbis, Weihnachtsmann, Osterhase – oder dein eigener Cursor (PNG, WebP, SVG; max. 3 MB).
  Einstellungen: anzeigen/ausblenden, Größe (16 bis 140 px), Bewegungsgeschwindigkeit, Farbe der Klickwelle.
  Die Cursorspitze trifft genau die Mitte des anvisierten Buttons.

• Netzwerke
  TikTok, YouTube, Instagram, Kick, Twitch, Snapchat, X, Threads + beliebig viele eigene Netzwerke.
  Je Netzwerk: anzeigen, Reihenfolge (↑ ↓), „Vorschau sperren“, Texte (Name, Handle, Button, Text nach Klick), Dauer,
  Piktogramm (Farbe, Hintergrund, Kontur, Schnellpaletten), Eingangs- und Button-Animationen, Glocke (10 Stile,
  4 Animationen, Farbe, Hintergrund oder eigenes Bild), Kartenfarben, Unterkategorien (Text + Logo), zurücksetzen,
  löschen (eigene Netzwerke).

• Creator-Code
  Titel, Beschreibung, Code, Button-Text, Präfixe und Fußzeilen, Animationen, 12 Farben, Dauer.

• Eigenes Banner
  Bild (PNG, JPG) oder MP4-Video (immer stumm). Rechteck oder Quadrat, Zoom, Zuschnitt, Animation, Dauer.

• Audio — siehe Kapitel 6.

• Konfiguration
  Konfiguration exportieren (datierte JSON in Backup/) und importieren.

• Timer — siehe Kapitel 5 (ganz unten auf der Seite).


5. DIE TIMER — SO FUNKTIONIEREN SIE
-----------------------------------
Drei Begriffe:
  1) ELEMENTDAUER (3,50 s bis 30,00 s): die GESAMTE Zeit, die ein Netzwerk, der Creator-Code oder das Banner sichtbar
     bleibt. Eingang, Cursorbewegung, Klick, Sounds und Ausgang sind inbegriffen. Die tatsächliche Dauer folgt dieser
     Einstellung (auf wenige Hundertstelsekunden genau).
  2) Der ZYKLUS: Alle aktiven Elemente werden nacheinander in der Reihenfolge des Dashboards abgespielt.
     Zyklusdauer = Summe der Dauern.
  3) Der NEUSTART („Gesamten Zyklus neu starten nach N Sekunden“): die Zeit zwischen dem BEGINN eines Zyklus und dem
     BEGINN des nächsten. Beispiel: 600 s = 10 Minuten. Zwischen dem Ende des Zyklus und dem Neustart ist das Widget
     unsichtbar: Das ist die PAUSE. Ist diese Zeit kürzer als der Zyklus, wird der Zyklus nie abgeschnitten: Der
     nächste beginnt 0,5 s nach dem Ende des vorherigen.
Beispiel: 8 Netzwerke à 3,5 s + Creator-Code 4,7 s = Zyklus von 32,7 s. Bei 600 s Neustart ist das Widget 32,7 s
sichtbar, verschwindet für 567,3 s und beginnt dann neu.
Die farbige Zeitleiste und der Satz „Mit deinen Einstellungen“ in der Kategorie Timer werden live aktualisiert.
„Schleife aktivieren“ deaktiviert: Der Zyklus wird nur einmal abgespielt.
Eine Dauer kann automatisch verlängert werden, wenn die Animation mehr Zeit braucht (sehr langer Creator-Code,
sehr langsamer Cursor, vollständige Tipp-MP3): Die „tatsächliche Dauer“ erscheint unter dem Feld.


6. DIE SOUNDS
-------------
Drei unabhängige Effekte: Klick („Folgen“-Button, Feld und OK-Button des Creator-Codes), Glocke (Klick auf die
Glocke) und Tastatur (jedes Zeichen des Creator-Codes). Die Standard-Sounds sind integriert (eigene Kreationen).
Einstellungen: Gesamtlautstärke, „Alle Sounds stummschalten“, Auswahl je Effekt (Keiner / integriert / eigene MP3),
Buttons „Testen“ und „Test stoppen“.
• Eigene MP3: maximal 2 MB, nach Sons/ kopiert und beim Klick auf „Anwenden“ in die index.html eingebettet.
• VOLLSTÄNDIGER Tastatur-Sound: Importiere eine MP3 mit echtem Tippen (mehrere Tasten, bis 12 s). Das Dashboard
  erkennt die Anschläge; der Sound wird einmal abgespielt und jedes Zeichen des Creator-Codes erscheint auf einem
  Anschlag: Die Tippgeschwindigkeit folgt dem Sound, wie in Profi-Videos. Ein kurzer Sound wird weiterhin bei jedem
  Zeichen abgespielt.
• In OBS: „Audio über OBS steuern“ bei der Browser-Quelle aktivieren.
• Klicke im Dashboard einmal in die Seite, um den Vorschau-Ton zu aktivieren (Chrome-Regel).


7. ORDNERVERBINDUNG
-------------------
• Der Ordner wird NUR EINMAL gewählt. Chrome merkt ihn sich; die Datei Config/connexion.js hält die Verbindung
  zusätzlich im Projekt fest.
• Bei späteren Starts: automatische Wiederverbindung. Fragt Chrome erneut nach der Berechtigung, bietet das Fenster
  „Ordner neu verbinden“ einen Button „Neu verbinden“ (ein Klick).
• „Verbindung zurücksetzen“ (obere Leiste) lässt das Dashboard den gewählten Ordner vergessen. Beim nächsten Start
  muss er neu verbunden werden. Deine Dateien, Einstellungen und die index.html werden nicht gelöscht.
• Der Ordner muss genau „LeSapac Social Rotator“ heißen und die Widget-Dateien enthalten.
• Chrome lehnt die direkte Auswahl von Desktop, Dokumente oder Downloads ab: Wähle den Ordner
  „LeSapac Social Rotator“ selbst (er darf in Dokumente liegen).


8. SICHERUNGEN
--------------
• Der Entwurf wird automatisch gespeichert (Browser + Config/user-config.js): Du kannst Chrome schließen und später
  weitermachen oder den Browser wechseln, ohne etwas zu verlieren.
• Das Schließen des Dashboards ändert NIE die index.html. Nur „Anwenden“ erstellt oder ersetzt sie.
• „Konfiguration exportieren“: datierte JSON in Backup/. „Importieren“ lädt sie wieder.
• „Alles zurücksetzen“ (untere Leiste) stellt nach Bestätigung alle Originalwerte wieder her.


9. FEHLERBEHEBUNG
-----------------
• Kein Ton in OBS: Prüfe „Audio über OBS steuern“, die Lautstärke im Audio-Mixer von OBS sowie im Dashboard „Alle
  Sounds stummschalten“ (aus) und die Gesamtlautstärke (> 0). Klicke auf „Anwenden“ und aktualisiere die Quelle.
• Kein Ton in der Vorschau: Klicke einmal ins Dashboard, dann auf „↻“ oder „Testen“.
• Das Widget scheint in OBS zu fehlen: Es ist vielleicht zwischen zwei Zyklen in der Pause (siehe Timer);
  aktualisiere die Quelle, um es sofort neu zu starten.
• Widget falsch platziert oder abgeschnitten: Behalte 1920 × 1080 in OBS und „Größen ändern“ deaktiviert.
• Andere Schrift: Eine Google-Fonts-Schrift wird in die index.html eingebettet, wenn das Dashboard beim „Anwenden“
  online ist; sonst „Ich habe meine eigene Schriftart“ verwenden.
• „Ordner abgelehnt“: Der Ordner muss genau „LeSapac Social Rotator“ heißen.
• Chrome fragt erneut nach der Berechtigung: Klicke im Fenster auf „Neu verbinden“.
• Die Vorschau sieht seltsam aus: Dashboard-Seite aktualisieren (F5).


10. LIZENZEN UND CREDITS
------------------------
• Marken-Piktogramme: Font Awesome Free 6.7.2 (CC BY 4.0); Kick und „Generisch“: Zeichnungen des Projekts.
• Schrift der Oberfläche: Inter (SIL Open Font License 1.1) — Documentation/Licences/.
• Standard-Sounds (Klick, Tastatur, Glocke): eigene Kreationen — Documentation/Licences/.
• Von dir importierte Dateien (MP3, Bilder, Videos, Schriften) liegen in deiner Verantwortung (Urheberrecht).
• LeSapac auf Twitch: https://www.twitch.tv/lesapac — Creator-Code: SAPAC.
