LESAPAC SOCIAL ROTATOR — GOOGLE CHROME EDITION v6.4
====================================================
An animated OBS widget: social network cards (Twitch, YouTube, TikTok…), a fake cursor that clicks "Follow" and
the bell, the Creator Code and a custom banner, all with their sounds.
No installation, no server: a dashboard opens in Chrome and produces ONE standalone index.html file that you
add to OBS.


1. QUICK START (5 minutes)
--------------------------
1) Extract the ZIP COMPLETELY. You get a folder named exactly "LeSapac Social Rotator".
   Do not rename it: the Dashboard rejects any other name. Never work from inside the opened ZIP archive.
2) RIGHT-CLICK "Dashboard.html" > "Open with" > "Google Chrome".
   (Microsoft Edge and other Chromium-based browsers work too.)
3) Connect the folder (only once): click "OK · Choose the folder", select the "LeSapac Social Rotator" folder,
   click "Select folder", and allow Chrome to edit the files.
4) Customize the widget: Appearance, Cursor, Networks, Creator Code, Media, Audio, Timers.
   Everything is saved automatically and the preview on the right shows the result live (sounds included).
5) Click "Apply and generate index.html" (fixed button at the bottom of the page). index.html is created in the
   root of the folder. Do it again whenever you want to update the widget.
6) In OBS: see chapter 3.


2. FOLDER CONTENT
-----------------
LeSapac Social Rotator/
  Dashboard.html        The dashboard (open it with Chrome).
  index.html            The OBS widget. MISSING at first: it appears when you click "Apply".
  LIRE_MOI.txt          Guide (French). English and German guides are in Documentation/.
  VERSION.txt           Version number.
  CSS/                  Dashboard and widget styles.
  JavaScript/
    config/             Widget default values.
    dashboard/          Dashboard code and translations (FR / EN / DE).
    data/               Built-in pictograms, cursors, bells and default sounds.
    widget/             Widget engine: animations, cursor, sounds, duration calculation.
  Images/
    Pictogrammes/       The vector network logos (SVG), for reference.
    Importees/          Images imported in subcategories (converted to 512 px PNG).
  Medias/               Images and MP4 videos of the custom banner.
  Sons/                 Imported custom MP3 files (and Sons/Par-defaut: the 3 original sounds, for reference).
  Polices/              Imported custom fonts (and Polices/Interface: the Dashboard font).
  Backup/               JSON backups of your configuration.
  Config/               Automatically saved draft + record of the folder connection.
  Documentation/        FR / EN / DE guides, licenses and test report.

index.html is STANDALONE: styles, scripts, configuration, sounds, images, videos and fonts are embedded.
OBS needs no other file. You may move it elsewhere.


3. ADD THE WIDGET TO OBS
------------------------
The link with OBS is very simple: you add a LOCAL BROWSER SOURCE ("Local file") that points to index.html.
No plugin, no WebSocket, no server, no connection to set up.
1) In OBS: "+" in Sources > "Browser".
2) Tick "Local file" and choose the index.html file of the "LeSapac Social Rotator" folder.
3) Width 1920 and height 1080 (recommended size).
4) Tick "Control audio via OBS": the widget sounds then appear in OBS's Audio Mixer and are adjusted like any
   other source.
5) Confirm. The background is transparent by default.
After every new click on "Apply": in the source properties, click "Refresh cache of current page"
(the widget restarts from the beginning of the cycle).

Compatibility: designed for the built-in browser of OBS Studio 29 to 31 and newer. Tested on Chromium 103 (the engine
of OBS 29 to 30.2) and on a recent Chromium (the engine of OBS 31 and newer). The widget avoids the recent CSS
properties that OBS 29–30 lacks.
Tip: if the widget does not show up right away, it is probably in its "pause" period (see Timers).


4. THE DASHBOARD — CATEGORIES
-----------------------------
At the top: 4 steps (Connect, Customize, Apply, Add to OBS), the navigation bar, the language (FR / EN / DE),
the folder connection status, "Help" and "File formats".

• Widget & appearance
  - Uniform width / height for all cards (warning: may crop "Creator" and "Media").
  - Edit sizes: canvas size (default 1920 × 1080, recommended).
  - Fixed scale: slider from 25 % to 200 %.
  - Spacing between text and "Follow" button.
  - Font: presets (Fredoka, Inter, Montserrat, Poppins, Roboto, Nunito, Bebas Neue), name + Google Fonts URL,
    weight, or "I have my own font" (WOFF2, WOFF, TTF, OTF – 8 MB max, copied to Polices/).
  - Global text color (applied to all texts after confirmation).
  - Widget background (color + transparency; 0 % = transparent, recommended in OBS).
  - Widget Frame: a frame that automatically follows the displayed content (padding, follow speed, background,
    opacity, radius, outline) or a manual size.
  - Widget position in the canvas: 3 × 3 grid (available at 1920 × 1080).

• Pointer & click
  Six pointers: Windows 11 (thin white arrow), macOS (black arrow with white outline), Hand (selection pointer),
  Halloween pumpkin, Santa Claus, Easter bunny — or your own cursor (PNG, WebP, SVG; 3 MB max).
  Settings: show/hide, size (16 to 140 px), movement speed, click ripple color.
  The cursor tip lands exactly on the center of the targeted button.

• Networks
  TikTok, YouTube, Instagram, Kick, Twitch, Snapchat, X, Threads + unlimited custom networks.
  For each: show, order (↑ ↓), "Lock preview", texts (name, handle, button, text after click), duration, pictogram
  (color, background, outline, quick palettes), entry and button animations, bell (10 styles, 4 animations, color,
  background or custom image), card colors, subcategories (text + logo), reset, delete (custom networks).

• Creator Code
  Title, description, code, button text, prefixes and footers, animations, 12 colors, duration.

• Custom banner
  Image (PNG, JPG) or MP4 video (always muted). Rectangle or square format, zoom, crop, animation, duration.

• Audio — see chapter 6.

• Configuration
  Export the configuration (dated JSON in Backup/) and import it.

• Timers — see chapter 5 (at the very bottom of the page).


5. THE TIMERS — HOW THEY WORK
-----------------------------
Three notions:
  1) ITEM DURATION (3.50 s to 30.00 s): the TOTAL time a network, the Creator Code or the banner stays on screen.
     Entry, cursor movement, click, sounds and exit are included. The real duration follows this setting
     (to within a few hundredths of a second).
  2) The CYCLE: all active items are played one after another, in the Dashboard order.
     Cycle length = sum of the durations.
  3) The RESTART ("Restart the full cycle after N seconds"): the delay between the START of one cycle and the START
     of the next. Example: 600 s = 10 minutes. Between the end of the cycle and the restart, the widget is invisible:
     that is the PAUSE. If this delay is shorter than the cycle, the cycle is never cut: the next one starts 0.5 s
     after the previous one ends.
Example: 8 networks of 3.5 s + Creator Code 4.7 s = a 32.7 s cycle. With a 600 s restart, the widget is shown for
32.7 s, disappears for 567.3 s, then starts again.
The colored timeline and the "With your settings" sentence in the Timers category update live.
"Enable loop" disabled: the cycle is played only once.
A duration may be extended automatically when the animation needs more time (very long creator code, very slow
cursor, full typing MP3): the "effective duration" is shown under the field.


6. SOUNDS
---------
Three independent effects: Click ("Follow" button, Creator Code field and OK button), Bell (click on the bell) and
Keyboard (every Creator Code character). Default sounds are built in (original creations).
Settings: master volume, "Mute all sounds", choice per effect (None / built-in / custom MP3), "Test" and "Stop" buttons.
• Custom MP3: 2 MB maximum, copied to Sons/ and embedded in index.html when you click "Apply".
• FULL keyboard sound: import an MP3 of real typing (several keys, up to 12 s). The Dashboard detects the keystrokes;
  the sound plays once and each Creator Code character appears on a keystroke: typing speed follows the sound,
  like in pro videos. A short sound is still played for every character.
• In OBS: tick "Control audio via OBS" on the Browser source.
• In the Dashboard, click once in the page to enable the preview audio (a Chrome rule).


7. FOLDER CONNECTION
--------------------
• The folder is chosen ONLY ONCE. Chrome remembers it; the Config/connexion.js file also keeps a record in the project.
• On later launches: automatic reconnection. If Chrome asks for permission again, the "Reconnect the folder" window
  offers a "Reconnect" button (one click).
• "Reset connection" (top bar) makes the Dashboard forget the chosen folder. You will need to reconnect it at the
  next launch. Your files, settings and index.html are not deleted.
• The folder must be named exactly "LeSapac Social Rotator" and contain the widget files.
• Chrome refuses to select Desktop, Documents or Downloads directly: select the "LeSapac Social Rotator" folder
  itself (it may be located inside Documents).


8. BACKUPS
----------
• The draft is saved automatically (browser + Config/user-config.js): close Chrome and resume later, or switch
  browser without losing anything.
• Closing the Dashboard NEVER changes index.html. Only "Apply" creates or replaces it.
• "Export configuration": dated JSON in Backup/. "Import" reloads it.
• "Reset all" (bottom bar) restores every original value after confirmation.


9. TROUBLESHOOTING
------------------
• No sound in OBS: check "Control audio via OBS", the volume in OBS's Audio Mixer, and in the Dashboard "Mute all
  sounds" (off) and master volume (> 0). Click "Apply" then refresh the source.
• No sound in the preview: click once in the Dashboard, then "↻" or "Test".
• The widget seems missing in OBS: it may be paused between two cycles (see Timers); refresh the source to restart it.
• Widget misplaced or cropped: keep 1920 × 1080 in OBS and "Edit sizes" disabled.
• Different font: a Google Fonts font is embedded in index.html when the Dashboard is online during "Apply";
  otherwise use "I have my own font".
• "Folder rejected": the folder must be named exactly "LeSapac Social Rotator".
• Chrome asks for permission again: click "Reconnect" in the window.
• The preview looks odd: refresh the Dashboard page (F5).


10. LICENSES AND CREDITS
------------------------
• Brand pictograms: Font Awesome Free 6.7.2 (CC BY 4.0); Kick and "Generic": project drawings.
• Interface font: Inter (SIL Open Font License 1.1) — Documentation/Licences/.
• Default sounds (click, keyboard, bell): original creations — Documentation/Licences/.
• Files you import (MP3, images, videos, fonts) remain your responsibility (copyright).
• Find LeSapac on Twitch: https://www.twitch.tv/lesapac — Creator Code: SAPAC.
