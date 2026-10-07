/* LeSapac Social Rotator · curseurs et cloches vectoriels (partagés par le Dashboard et le widget). */
(() => {
  const CURSORS = {
    windows11: {viewBox:"0 0 40 48", inner:"<path d=\"M4.8 3.2V35.3L13.1 28.1L19.5 43.2L25.1 40.8L18.8 25.8H30.1L4.8 3.2Z\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>"},
    macos: {viewBox:"0 0 40 48", inner:"<path d=\"M4.8 3.2V35.3L13.1 28.1L19.5 43.2L25.1 40.8L18.8 25.8H30.1L4.8 3.2Z\" fill=\"#111\" stroke=\"#fff\" stroke-width=\"2.8\" stroke-linejoin=\"round\"/>"},
    hand: {viewBox:"0 0 48 48", inner:"<path d=\"M18 22V8a4 4 0 0 1 8 0v10-5a4 4 0 0 1 8 0v7-3a4 4 0 0 1 8 0v10c0 10-6 17-16 17h-2c-6 0-10-3-13-8L6 27a4 4 0 0 1 7-4l5 7\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},
    pumpkin: {viewBox:"0 0 48 48", inner:"<path d=\"M22 9c0-4 2-6 6-7\" fill=\"none\" stroke=\"#4DAA57\" stroke-width=\"4\" stroke-linecap=\"round\"/><ellipse cx=\"24\" cy=\"28\" rx=\"19\" ry=\"15\" fill=\"#FF7A00\" stroke=\"#7A3600\" stroke-width=\"2\"/><path d=\"M17 25l4 3-5 1m15-4l-4 3 5 1M18 35h12\" fill=\"none\" stroke=\"#351500\" stroke-width=\"2.5\" stroke-linecap=\"round\"/>"},
    santa: {viewBox:"0 0 48 48", inner:"<path d=\"M10 31C12 16 22 7 38 8c-3 5-4 11-3 18\" fill=\"#E73535\" stroke=\"#7D1010\" stroke-width=\"2\"/><path d=\"M8 31h29\" stroke=\"#fff\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"38\" cy=\"8\" r=\"5\" fill=\"#fff\"/><path d=\"M16 34l7 10 4-12\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"2\"/>"},
    easter: {viewBox:"0 0 48 48", inner:"<ellipse cx=\"17\" cy=\"11\" rx=\"6\" ry=\"11\" fill=\"#fff\" stroke=\"#777\" stroke-width=\"2\"/><ellipse cx=\"31\" cy=\"11\" rx=\"6\" ry=\"11\" fill=\"#fff\" stroke=\"#777\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"28\" r=\"16\" fill=\"#fff\" stroke=\"#777\" stroke-width=\"2\"/><circle cx=\"18\" cy=\"26\" r=\"2\"/><circle cx=\"30\" cy=\"26\" r=\"2\"/><path d=\"M21 32c2 2 4 2 6 0\" fill=\"none\" stroke=\"#E87AA4\" stroke-width=\"2\" stroke-linecap=\"round\"/>"}
  };
  const BELLS = {
    flat: {viewBox:"0 0 24 24", inner:"<path d=\"M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6-2-2.2V9a5 5 0 0 0-4-4.9V3a1 1 0 1 0-2 0v1.1A5 5 0 0 0 7 9v4.8L5 16v1h14v-1Z\" fill=\"currentColor\"/>"},
    outline: {viewBox:"0 0 24 24", inner:"<path d=\"M18 16H6l1.6-2V9a4.4 4.4 0 0 1 8.8 0v5L18 16Zm-8 3h4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},
    rounded: {viewBox:"0 0 24 24", inner:"<path d=\"M7 17h10c1 0 1.5-1.2.8-1.9L16.5 13V9.5a4.5 4.5 0 0 0-9 0V13l-1.3 2.1C5.5 15.8 6 17 7 17Z\" fill=\"currentColor\"/><path d=\"M10 19.2a2.2 2.2 0 0 0 4 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>"},
    minimal: {viewBox:"0 0 24 24", inner:"<path d=\"M12 4a4 4 0 0 0-4 4v5l-2 3h12l-2-3V8a4 4 0 0 0-4-4Z\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"12\" cy=\"19\" r=\"1.5\" fill=\"currentColor\"/>"},
    notification: {viewBox:"0 0 24 24", inner:"<path d=\"M5 17h14l-2-3V9a5 5 0 0 0-10 0v5l-2 3Z\" fill=\"currentColor\"/><circle cx=\"18.5\" cy=\"5.5\" r=\"3.2\" fill=\"#FF3B30\" stroke=\"#fff\" stroke-width=\"1.4\"/><path d=\"M10 20h4\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>"},
    classic: {viewBox:"0 0 24 24", inner:"<path d=\"M4.8 16.4h14.4l-2.1-2.8V9.4c0-3-2.1-5.4-5.1-5.4S6.9 6.4 6.9 9.4v4.2l-2.1 2.8Z\" fill=\"currentColor\"/><path d=\"M9.7 19.1c.5 1 1.2 1.5 2.3 1.5s1.8-.5 2.3-1.5H9.7Z\" fill=\"currentColor\"/>"},
    compact: {viewBox:"0 0 24 24", inner:"<path d=\"M12 5.2a3.8 3.8 0 0 0-3.8 3.8v4.1L6.5 16h11l-1.7-2.9V9A3.8 3.8 0 0 0 12 5.2Z\" fill=\"currentColor\"/><rect x=\"10.3\" y=\"18\" width=\"3.4\" height=\"1.8\" rx=\".9\" fill=\"currentColor\"/>"},
    circle: {viewBox:"0 0 24 24", inner:"<circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"currentColor\" opacity=\".18\"/><path d=\"M12 6.1A3.9 3.9 0 0 0 8.1 10v3.3l-1.5 2.4h10.8l-1.5-2.4V10A3.9 3.9 0 0 0 12 6.1Zm-1.6 11.3h3.2a1.7 1.7 0 0 1-3.2 0Z\" fill=\"currentColor\"/>"},
    double: {viewBox:"0 0 24 24", inner:"<path d=\"M11 4.2A4.3 4.3 0 0 0 6.7 8.5v4.4L5 15.6h12l-1.7-2.7V8.5A4.3 4.3 0 0 0 11 4.2Z\" fill=\"currentColor\"/><path d=\"M15.5 6.1a4.1 4.1 0 0 1 2.1 3.6v3.7l1.5 2.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" opacity=\".65\"/><path d=\"M9.4 18h3.2\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>"},
    youtube: {viewBox:"0 0 24 24", inner:"<path d=\"M12 4.5a4.7 4.7 0 0 0-4.7 4.7v4.2L5.5 16h13l-1.8-2.6V9.2A4.7 4.7 0 0 0 12 4.5Z\" fill=\"currentColor\"/><path d=\"M9.8 18.3h4.4\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><path d=\"M18.2 6.1l1.3-1.3M19.1 9h1.8M5.8 6.1 4.5 4.8M4.9 9H3.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" stroke-linecap=\"round\" opacity=\".8\"/>"}
  };
  const svg = (def, cls, extra) => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${def.viewBox}"${extra || ''}>${def.inner}</svg>`;
  window.LESAPAC_GRAPHICS = {
    cursorIds: Object.keys(CURSORS),
    bellIds: Object.keys(BELLS),
    cursor: (id, cls = '') => svg(CURSORS[id] || CURSORS.windows11, cls, ' aria-hidden="true"'),
    bell: (id, cls = '') => svg(BELLS[id] || BELLS.flat, cls, ' aria-hidden="true"')
  };
})();
