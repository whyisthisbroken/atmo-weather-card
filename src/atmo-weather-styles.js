// The stylesheet of the card, put together from the values the parts share.
// Class names, ids and the --awc-* variables are public: styles from the css
// option and from card_mod use them. Names with an underscore (--_sky-top) are
// internal.

// Values more than one rule needs. A variable of yours comes first, then the
// Home Assistant theme, then the default of the card.
// use("--a", "--b", "4px") is var(--a, var(--b, 4px)).
const use = (...chain) =>
  chain.reduceRight((rest, link) => (link.startsWith("--") ? `var(${link}${rest && `, ${rest}`})` : link), "");
const white = (alpha) => `rgba(255, 255, 255, ${alpha})`;
const black = (alpha) => `rgba(0, 0, 0, ${alpha})`;
// Shadows as [down, blur, color], one or more of them.
const shadows = (...list) => list.map(([down, blur, color]) => `0 ${down}px ${blur}px ${color}`).join(", ");
const inner = (...list) => list.map((one) => `inset ${shadows(one)}`).join(", ");
// A rule that only sets internal variables.
const setRule = (selector, values) =>
  `${selector} { ${Object.entries(values).map(([name, value]) => `--${name}: ${value};`).join(" ")} }`;
// The padding of the card in one direction, "h" or "v".
export const cardPadding = (axis) => use(`--_awc-pad-${axis}`, "--awc-card-padding", "--ha-space-4", "16px");
const PAD_X = cardPadding("h");
const PAD_Y = cardPadding("v");
const ROOM_X = `calc(100% - 2 * ${PAD_X})`;
const ROOM_Y = `calc(100% - 2 * ${PAD_Y})`;
const CARD_RADIUS = use("--awc-card-border-radius", "--ha-card-border-radius", "12px");
const CHIP_RADIUS = use("--awc-bottom-bg-radius", `calc(${CARD_RADIUS} - 5px)`);
const TILE_RADIUS = use("--awc-stacked-icon-radius", `calc(${CHIP_RADIUS} - ${use("--awc-stacked-icon-inset", "3px")})`);
const CHIP_GAP = use("--awc-bottom-gap", "8px");
const TEXT_GAP = use("--awc-chip-text-gap", "0.35em");
const TILE_ROOM = use("--awc-icon-padding", "4px");
const GAUGE_COLOR = use("--primary-color", "#03a9f4");
const THEME_FILL = use("--ha-card-background", "--card-background-color", "--primary-background-color");
const THEME_LINE = `${use("--ha-card-border-width", "1px")} solid ${use("--ha-card-border-color", "--divider-color")}`;
const TILE_SHADE = shadows([2, 6, black(0.18)], [1, 2, black(0.12)]);
// Without a theme: the shadow and the frame of a Material card.
const CARD_SHADE = `0 2px 1px -1px ${black(0.2)}, ${shadows([1, 1, black(0.14)], [1, 3, black(0.12)])}`;
const CARD_LINE = `${use("--awc-card-border-width", "--ha-card-border-width", "0px")} solid ${use("--ha-card-border-color", "--divider-color", "#e0e0e0")}`;
// Text next to its icon, against the two formats that use a grid.
const GRID = ":is(.format-stacked, .format-vertical)";
const LINE = ":not(.format-stacked):not(.format-vertical)";
const FILL_PARENT = "position: absolute; inset: 0;";
// Safari and older browsers know these two only with the prefix.
const blur = (value) => `-webkit-backdrop-filter: ${value}; backdrop-filter: ${value};`;
const mask = (...layers) =>
  `-webkit-mask-image: ${layers.join(", ")}; mask-image: ${layers.join(", ")};` +
  (layers.length > 1 ? " -webkit-mask-composite: source-in; mask-composite: intersect;" : "");
const noMask = "-webkit-mask-image: none !important; mask-image: none !important;";

// The sky by weather: color at the top, in the middle and around the sun, the
// light above the card with its strength, and the haze at the horizon with its
// strength. "base" is the clear sky. dusk is the sky by day in a dark theme.
const SKIES = {
  day: {
    base: ["#164fa6", "#4480c8", "#8cb9dd", "255, 248, 228", 0.38, "255, 222, 172", 0.1],
    exceptional: ["#0d4194", "#3470bd", "#7cb0dc", "255, 244, 210", 0.48, "255, 228, 162", 0.16],
    partly: ["#1955a7", "#4683c8", "#90b8dd", "250, 248, 236", 0.36, "255, 226, 182", 0.08],
    overcast: ["#2560a0", "#5088bd", "#9fbedb", "248, 248, 244", 0.35, "248, 228, 196", 0.07],
    rainy: ["#426a93", "#658fba", "#b3d6e1", "225, 240, 245", 0.35, "190, 210, 225", 0.1],
    pouring: ["#325478", "#527a9e", "#92b8c6", "210, 225, 235", 0.32, "170, 190, 210", 0.08],
    storm: ["#1e2536", "#2e3a50", "#556378", "176, 184, 206", 0.16, "120, 128, 152", 0.06],
    snow: ["#4887ab", "#77a4c1", "#abc4d4", "234, 240, 252", 0.36, "226, 234, 250", 0.1],
    fog: ["#3c5e78", "#5f84a0", "#a3bdcd", "235, 240, 245", 0.38, "205, 215, 225", 0.15],
  },
  night: {
    base: ["#000000", "#050e1a", "#122438", "155, 185, 252", 0.14, "0, 0, 0", 0],
    exceptional: ["#000000", "#050e1a", "#10223a", "155, 185, 252", 0.17, "0, 0, 0", 0],
    partly: ["#010204", "#091420", "#182a3e", "155, 185, 252", 0.12, "0, 0, 0", 0],
    overcast: ["#020304", "#0c1016", "#1a2028", "135, 155, 188", 0.1, "0, 0, 0", 0],
    rainy: ["#020406", "#0c141c", "#1a2630", "130, 145, 168", 0.11, "0, 0, 0", 0],
    pouring: ["#010203", "#060c14", "#0e1822", "112, 132, 162", 0.09, "0, 0, 0", 0],
    storm: ["#000000", "#030508", "#0a1018", "95, 108, 148", 0.07, "0, 0, 0", 0],
    snow: ["#030508", "#0e1822", "#1e2c3a", "175, 198, 232", 0.14, "0, 0, 0", 0],
    fog: ["#040506", "#101216", "#1e2228", "145, 155, 178", 0.14, "0, 0, 0", 0],
  },
  dusk: {
    base: ["#0a1c42", "#1a3268", "#2e5090", "148, 184, 242", 0.22, "130, 160, 215", 0.05],
    exceptional: ["#091a3f", "#182f63", "#2b4c89", "141, 175, 230", 0.22, "124, 152, 205", 0.05],
    partly: ["#0c2048", "#1c386a", "#305692", "150, 184, 240", 0.2, "128, 158, 214", 0.04],
    overcast: ["#0b1d40", "#19325a", "#2b4b7c", "148, 172, 210", 0.18, "130, 160, 215", 0],
    rainy: ["#081c28", "#16344a", "#285270", "130, 160, 185", 0.17, "130, 160, 215", 0],
    pouring: ["#061822", "#122e40", "#224c66", "110, 135, 165", 0.15, "130, 160, 215", 0],
    storm: ["#070a16", "#10152a", "#262e44", "110, 116, 150", 0.12, "90, 96, 130", 0.03],
    snow: ["#0c1c38", "#1e3656", "#405c82", "165, 195, 235", 0.22, "140, 160, 208", 0.06],
    fog: ["#14162a", "#262a44", "#42466a", "140, 142, 170", 0.18, "130, 160, 215", 0],
  },
};
const SKY_SELECTOR = { day: ".scheme-day", night: ".scheme-night", dusk: ".scheme-night.time-day" };
// How far the color around the sun reaches, and where the sun is until the
// card has worked it out.
const SKY_SUN = { day: ["65% 35%", "10%"], night: ["35% 25%", "0%"], dusk: ["65% 35%", "0%"] };
function skyRules() {
  const rules = [];
  for (const [time, skies] of Object.entries(SKIES)) {
    const selector = `#card-root.standalone${SKY_SELECTOR[time]}`;
    const [[x, y], reach] = [SKY_SUN[time][0].split(" "), SKY_SUN[time][1]];
    rules.push(`${selector} { background-image:
      radial-gradient(ellipse 160% 42% at 50% -18%, rgba(var(--_sky-light), var(--_sky-light-a)) 0%, rgba(var(--_sky-light), 0) 80%),
      linear-gradient(0deg, rgba(var(--_sky-haze), var(--_sky-haze-a)) 0%, transparent 30%),
      radial-gradient(circle farthest-corner at var(--c-x, ${x}) var(--c-y, ${y}), var(--_sky-sun) ${reach}, var(--_sky-mid) 75%, var(--_sky-top) 100%); }`);
    for (const [weather, [top, mid, sun, light, lightA, haze, hazeA]] of Object.entries(skies))
      rules.push(
        `${selector}${weather === "base" ? "" : `.weather-${weather}`} { --_sky-top: ${top}; --_sky-mid: ${mid}; --_sky-sun: ${sun}; ` +
          `--_sky-light: ${light}; --_sky-light-a: ${lightA}; --_sky-haze: ${haze}; --_sky-haze-a: ${hazeA}; }`,
      );
  }
  return rules.join("\n");
}

// The light around the sun or moon (--c-x, --c-y, --c-r), set by the card.
const glow = (radius) => {
  const stops = [[0.88, 0], [0.45, 18], [0.12, 48], [0, 100]];
  const colors = stops.map(([alpha, at]) => `rgba(var(--g-rgb, 245, 245, 240), ${alpha}) ${at}%`);
  return `radial-gradient(circle ${radius} at var(--c-x, 60%) var(--c-y, 40%), ${colors.join(", ")})`;
};
// Golden hour: a warm wash, --gh-wash is its strength.
const warm = (shape, far) =>
  `radial-gradient(${shape}, rgba(255, 160, 60, var(--gh-wash, 0)) 0%, rgba(255, 130, 45, var(--gh-wash, 0)) ${far})`;

// Text and chip colors: dark on a light sky, light on a dark one. A
// thunderstorm is dark by day too. The first shadow belongs to free text, the
// second to a chip without a background.
const SCHEMES = [
  {
    selector: "#card-root.scheme-day",
    text: use("--awc-text-day", "#2c2c2e"),
    themeText: use("--awc-text-day", "--primary-text-color", "#2c2c2e"),
    surface: [white(0.22), white(0.25), white(0.2)],
    shadow: use("--awc-text-shadow-day", shadows([0, 14, white(0.5)], [0, 8, white(0.7)], [1, 2, white(0.9)])),
    chipShadow: use("--awc-chip-text-shadow", "--awc-text-shadow-day", shadows([0, 6, white(0.5)], [1, 2, white(0.85)])),
  },
  {
    selector: "#card-root.scheme-night",
    text: use("--awc-text-night", "#ffffff"),
    themeText: use("--awc-text-night", "--primary-text-color", "#ffffff"),
    surface: [black(0.28), black(0.35), white(0.08)],
    shadow: use("--awc-text-shadow-night", shadows([0, 16, black(0.5)], [2, 8, black(0.7)], [1, 3, black(0.9)])),
    chipShadow: use("--awc-chip-text-shadow", "--awc-text-shadow-night", shadows([2, 6, black(0.6)], [1, 3, black(0.9)])),
  },
  {
    selector: "#card-root.standalone.scheme-day.weather-storm",
    text: use("--awc-text-storm", "#ffffff"),
    themeText: use("--awc-text-storm", "--primary-text-color", "#ffffff"),
    surface: [black(0.26), black(0.3), white(0.08)],
    shadow: use("--awc-text-shadow-storm", shadows([2, 8, black(0.6)], [1, 3, black(0.85)])),
    chipShadow: use("--awc-chip-text-shadow", shadows([2, 6, black(0.55)], [1, 3, black(0.85)])),
  },
];
const schemeRules = SCHEMES.map(({ selector, text, themeText, surface: [scrim, fill, line], shadow, chipShadow }) =>
  setRule(selector, {
    "awc-text-color": text,
    "_theme-text": themeText,
    _scrim: scrim,
    "_text-bg-border": line,
    "_text-bg": fill,
    "_chip-no-bg-shadow": chipShadow,
    "awc-text-shadow-active": shadow,
  }),
).join("\n");
// A thin bright line at the top and a dark one at the bottom give the chip
// backgrounds an edge.
const solidEdge = (drop, bottom, top) =>
  `${shadows([1, 3, black(drop)])}, ${inner([-1, 0, black(bottom)], [1, 0, white(top)])}`;
const glassEdge = (bottom, top) => inner([-1, 1, black(bottom)], [1, 2, black(top)]);
const glass = (fill, line, edge, tileLine) => ({
  "_edge-shade": edge,
  "_tile-line": `1px solid ${tileLine}`,
  "_text-bg-border": line,
  "_text-bg": fill,
});
const chipSurfaces = [
  [".scheme-day .contrast", { "_edge-shade": solidEdge(0.08, 0.06, 0.5), "_text-bg": white(0.52) }],
  [
    ".scheme-night .contrast",
    {
      "_edge-shade": solidEdge(0.3, 0.3, 0.08),
      "_tile-shade": shadows([1, 2, black(0.18)], [2, 6, black(0.28)]),
      "_text-bg": black(0.58),
    },
  ],
  [".scheme-day .frosted", glass(white(0.18), white(0.32), glassEdge(0.06, 0.12), white(0.22))],
  [".scheme-night .frosted", glass(black(0.26), white(0.1), glassEdge(0.15, 0.25), white(0.08))],
]
  .map(([selector, values]) => setRule(selector, values))
  .join("\n");

const FRAME = `
:host {
  --awc-font-family: 'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  display: block; position: relative; width: 100%; min-height: 200px;
  background: transparent !important;
  font-family: var(--awc-font-family); letter-spacing: -0.015em;
  text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased;
}
:host(.spill) { overflow: visible; z-index: 2; }

/* The card sizes its content by its own box (cqmin, cqw). It stays invisible
   until the first picture is ready, and its layer keeps the canvases on the
   graphics card. */
#card-root {
  container-type: size;
  position: relative; z-index: ${use("--awc-stack-order", "1")};
  display: block; width: 100%; height: 100%; overflow: hidden;
  opacity: 0; will-change: transform, opacity; transform: translateZ(0);
  background: transparent;
}
#card-root.clickable { cursor: pointer; }
#card-root.revealed { opacity: 1; }
#card-root.clickable:active { transition: scale 0.3s ease-in-out; transform: scale(0.98); }
/* card_full_width: out to the edges of the dashboard. */
#card-root.full-width {
  --_edge: var(--ha-view-sections-narrow-column-gap, var(--ha-card-margin, 8px));
  margin: 0 calc(var(--_edge) * -1) !important; padding: 0 var(--_edge) !important;
}
/* standalone: a card like the others, with the frame of the theme. */
#card-root.standalone {
  box-sizing: border-box; background-size: 100% 100%;
  box-shadow: ${use("--ha-card-box-shadow", CARD_SHADE)}; border: ${CARD_LINE}; border-radius: ${CARD_RADIUS};
}
${skyRules()}
#card-root::after {
  content: ""; ${FILL_PARENT} z-index: -1; pointer-events: none;
  opacity: var(--g-op, 0);
  background-image:
    ${glow("var(--c-r, 10cqmax)")},
    ${warm("ellipse 140% 80% at var(--c-x, 60%) 100%", "30%, transparent 72%")},
    linear-gradient(rgba(25, 16, 10, var(--ambient-dim, 0)), rgba(25, 16, 10, var(--ambient-dim, 0)));
}
/* immersive: no card, so the light stays close to the sun. */
#card-root:not(.standalone)::after {
  background-image:
    ${glow("calc(var(--c-r, 10cqmax) * 0.5)")},
    ${warm("circle calc(var(--c-r, 10cqmax) * 0.5) at var(--c-x, 60%) var(--c-y, 40%)", "50%, transparent 100%")};
}

${schemeRules}
${chipSurfaces}

/* The canvases: bg and mid fade out towards the edges, so an immersive sky has
   no border. fg (rain, snow) always reaches the edge. */
canvas {
  --mask-h: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  --mask-v: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
  position: absolute; left: 0; top: 0; height: 100%; width: 100%; pointer-events: none;
  ${mask("var(--mask-v)", "var(--mask-h)")}
}
#card-root.no-mask-h canvas { --mask-h: linear-gradient(#000, #000); }
#card-root.no-mask-v canvas { --mask-v: linear-gradient(#000, #000); }
#fg-canvas, #frost > canvas, #card-root:is(.standalone, .no-mask) canvas { ${noMask} }
#spill-canvas { position: absolute; left: 0; top: 100%; pointer-events: none; z-index: 2; }
#spill-canvas[hidden] { display: none; }
#text-scrim { ${FILL_PARENT} pointer-events: none; display: none; }
#card-root.standalone.scrim #text-scrim { display: block; background: linear-gradient(0deg, var(--_scrim) 0%, transparent 46%); }
#card-root.standalone.scrim.scrim-top #text-scrim { background: linear-gradient(180deg, var(--_scrim) 0%, transparent 46%); }
#frost { ${FILL_PARENT} pointer-events: none; overflow: hidden; border-radius: inherit; }
#frost > * { ${FILL_PARENT} width: 100%; height: 100%; pointer-events: none; opacity: 0; transition: opacity 3s ease; }
#frost > .frost-glass { -webkit-mask-size: 100% 100%; mask-size: 100% 100%; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; }

/* The house. max-content: the whole picture's width, also where the space
   beside its anchor is smaller (centred: only half the card); image_max_width
   caps it. */
#image-slot {
  box-sizing: border-box; position: absolute; top: 0; width: max-content; height: 100%;
  user-select: none; pointer-events: none;
}
#image-slot > img {
  object-position: ${use("--_awc-img-pos", "50% 50%")}; object-fit: contain;
  display: block; height: 100%; width: auto; max-width: 100%;
}
#image-slot > img.awc-img-layer { position: absolute; left: 0; top: 0; }
#image-slot > img:is(:not([src]), [src=""]) { visibility: hidden; display: none; }
`;

const COMPASS = `
#wind-compass {
  --_cmp-alt: rgba(20, 20, 24, 0.85);
  --_cmp-glow: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.8)) drop-shadow(0 0 6px rgba(0, 0, 0, 0.5));
  ${FILL_PARENT} z-index: 1; pointer-events: none; color: var(--awc-text-color, #fff);
}
#card-root.scheme-day:not(.standalone.weather-storm) #wind-compass { --_cmp-alt: #ffffff; --_cmp-glow: none; }
#wind-compass .cmp { position: absolute; display: flex; flex-direction: column; gap: 2px; transform: scale(var(--_cmp-scale, 1)); }
#wind-compass .cmp-pos-top-left { top: 12px; left: 14px; align-items: flex-start; transform-origin: top left; }
#wind-compass .cmp-pos-top-right { top: 12px; right: 14px; align-items: flex-end; transform-origin: top right; }
#wind-compass .cmp-pos-bottom-left { bottom: 10px; left: 14px; align-items: flex-start; transform-origin: bottom left; }
#wind-compass .cmp-pos-bottom-right { bottom: 10px; right: 14px; align-items: flex-end; transform-origin: bottom right; }
#wind-compass .cmp-pos-top-center { top: 12px; left: 50%; align-items: center; transform-origin: top center; transform: translateX(-50%) scale(var(--_cmp-scale, 1)); }
#wind-compass .cmp-pos-bottom-center { bottom: 8px; left: 50%; align-items: center; transform-origin: bottom center; transform: translateX(-50%) scale(var(--_cmp-scale, 1)); }
#wind-compass .cmp-pos-top-left, #wind-compass .cmp-pos-top-right, #wind-compass .cmp-pos-top-center { flex-direction: column-reverse; }
#wind-compass .cmp-svg { display: block; overflow: visible; }
#wind-compass .cmp-glow, #wind-compass .cmp-label { filter: var(--_cmp-glow); }
#wind-compass .cmp-rot, #wind-compass .cmp-band { transition: transform 3s ease-in-out; }
#wind-compass .cmp-line { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
#wind-compass .cmp-thin { fill: none; stroke: currentColor; stroke-width: 1; stroke-linecap: round; }
#wind-compass .cmp-ink { fill: currentColor; }
#wind-compass .cmp-alt { fill: var(--_cmp-alt); }
#wind-compass .cmp-paper { fill: currentColor; }
#wind-compass .cmp-frost { fill: var(--_text-bg, rgba(255, 255, 255, 0.22)); stroke: var(--_text-bg-border, rgba(255, 255, 255, 0.35)); stroke-width: 1; }
#wind-compass .cmp-label { font-size: 13px; font-weight: 600; letter-spacing: 0.05em; line-height: 1.2; white-space: nowrap; }
#wind-compass .cmp-label:empty { display: none; }
#wind-compass .cmp-label span + span { margin-left: 0.4em; font-weight: 500; opacity: 0.8; }
#wind-compass .cmp-style-arrow .cmp-line { stroke-width: 2.4; }
#wind-compass .cmp-style-arrow .cmp-thin { stroke-width: 1.6; }
#wind-compass .cmp-style-arrow .cmp-label { font-size: 14px; font-weight: 700; }
#wind-compass .cmp.cmp-bg { --_cmp-glow: none; padding: 4px 10px 6px; border-radius: 12px; background: var(--_text-bg, rgba(255, 255, 255, 0.22)); border: 1px solid var(--_text-bg-border, rgba(255, 255, 255, 0.35)); ${blur("blur(8px)")} }
#wind-compass .cmp-style-pill { flex-direction: row; align-items: center; gap: 8px; padding: 5px 12px 5px 6px; border-radius: 999px; background: var(--_text-bg, rgba(255, 255, 255, 0.22)); border: 1px solid var(--_text-bg-border, rgba(255, 255, 255, 0.35)); ${blur("blur(8px)")} }
#wind-compass .cmp-style-pill .cmp-label { filter: none; }
#wind-compass .cmp-style-ticks .cmp-label { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); text-align: center; white-space: normal; font-size: 16px; font-weight: 700; letter-spacing: 0; line-height: 1.05; }
#wind-compass .cmp-style-ticks .cmp-label span { display: block; margin: 0; opacity: 1; font-weight: 700; }
#wind-compass .cmp-style-ticks .cmp-label .cmp-unit { font-size: 10px; font-weight: 500; opacity: 0.75; }
#wind-compass .cmp-style-badge { flex-direction: row; align-items: center; gap: 10px; padding: 8px 14px 8px 8px; border-radius: 16px; background: var(--_text-bg, rgba(255, 255, 255, 0.22)); border: 1px solid var(--_text-bg-border, rgba(255, 255, 255, 0.35)); ${blur("blur(10px)")} }
#wind-compass .cmp-style-badge .cmp-dot { fill: currentColor; opacity: 0.12; }
#wind-compass .cmp-style-badge .cmp-label { filter: none; display: flex; flex-direction: column-reverse; align-items: flex-start; font-size: 11px; line-height: 1.15; }
#wind-compass .cmp-style-badge .cmp-label span + span { margin-left: 0; font-size: 17px; font-weight: 700; opacity: 1; }
#wind-compass .cmp-style-pill .cmp-label span + span::before { content: "· "; }
`;

// Where a chip area sits: at an edge with the card's padding, or centered.
const SPOTS = [
  ["top-left", { top: PAD_Y, left: PAD_X }],
  ["top-center", { top: PAD_Y, left: "50%" }],
  ["top-right", { top: PAD_Y, right: PAD_X }],
  ["left", { top: "50%", left: PAD_X }],
  ["center", { top: "50%", left: "50%" }],
  ["right", { top: "50%", right: PAD_X }],
  ["bottom-left", { bottom: PAD_Y, left: PAD_X }],
  ["bottom-center", { bottom: PAD_Y, left: "50%" }],
  ["bottom-right", { bottom: PAD_Y, right: PAD_X }],
];
const spotRules = SPOTS.map(([name, sides]) => {
  const css = Object.entries(sides).map(([side, value]) => `${side}: ${value};`);
  const shift = [sides.left, sides.top].map((value) => (value === "50%" ? "-50%" : "0"));
  if (shift.join() !== "0,0") css.push(`transform: translate(${shift.join(", ")});`);
  return `#text-wrapper > .pos-${name} { ${css.join(" ")} }`;
}).join("\n");

const AREAS = `
#text-wrapper { ${FILL_PARENT} box-sizing: border-box; overflow: visible; pointer-events: none; }
${spotRules}
#chips-group {
  box-sizing: border-box; position: absolute; pointer-events: auto;
  min-width: 0; width: ${use("--awc-row-width", "auto")}; max-width: ${ROOM_X}; max-height: ${ROOM_Y};
  padding: ${use("--awc-container-padding", "0")};
  transition: color 0.3s ease, text-shadow 0.3s ease; letter-spacing: -0.01em;
}
#chips-row {
  display: flex; align-items: center; gap: ${CHIP_GAP};
  box-sizing: border-box; width: 100%; border-radius: inherit; pointer-events: auto;
}
#chips-row, .chip-free {
  font-weight: ${use("--awc-bottom-font-weight", "500")};
  font-size: ${use("--awc-bottom-font-size", "clamp(15px, 5cqmin, 26px)")};
  color: var(--awc-text-color);
}

/* chip_area_layout. A wrapping row on the left takes the whole width of the
   card, so the chips decide where the line breaks. */
#chips-group.has-row-wrap:is(.pos-top-left, .pos-left, .pos-bottom-left) { right: ${PAD_X}; }
#chips-group.has-row-vertical-scroll { height: ${use("--awc-row-height", ROOM_Y)}; }
#chips-group.has-row-horizontal-scroll { height: ${use("--awc-row-height", "auto")}; }
#chips-row.row-wrap { flex-wrap: wrap; }
#chips-row.row-grid {
  grid-template-columns: repeat(${use("--awc-row-columns", "1")}, minmax(0, 1fr));
  align-items: stretch; display: grid;
}
#chips-row:is(.row-horizontal-scroll, .row-vertical-scroll) {
  height: 100%; overflow: hidden; scrollbar-width: none; -ms-overflow-style: none;
}
#chips-row:is(.row-horizontal-scroll, .row-vertical-scroll)::-webkit-scrollbar { display: none; }
#chips-row.row-horizontal-scroll { overflow-x: auto; scroll-snap-type: x proximity; }
#chips-row.row-vertical-scroll {
  flex-direction: column; overflow-y: auto; scroll-snap-type: y proximity;
  max-height: var(--awc-row-max-height, none);
}
/* chip_area_scroll_count: a fixed number of chips fills the visible part. */
#chips-row.has-visible-count:is(.row-horizontal-scroll, .row-vertical-scroll) { display: grid; }
#chips-row.has-visible-count.row-horizontal-scroll {
  scroll-snap-type: x mandatory; grid-auto-flow: column; grid-auto-columns: var(--awc-chip-basis);
}
#chips-row.has-visible-count.row-vertical-scroll {
  scroll-snap-type: y mandatory; grid-auto-flow: row; grid-auto-rows: ${use("--awc-chip-basis-v", "auto")};
  max-height: none;
}
#chips-row.row-vertical-scroll.has-visible-count > .chip { height: 100%; }
/* A column that is shorter than its area moves to its anchor. auto margins
   instead of justify-content: a long one can still be scrolled to its start. */
#chips-row.row-vertical-scroll:not(.has-visible-count):is([class*="pos-bottom"], .pos-center) > :first-child { margin-block-start: auto; }
#chips-row.row-vertical-scroll:not(.has-visible-count).pos-center > :last-child { margin-block-end: auto; }
#chips-row.row-wrap[class*="right"] { justify-content: flex-end; }
#chips-row.row-wrap:is(.pos-top-center, .pos-center, .pos-bottom-center) { justify-content: center; }
#chips-row.row-vertical-scroll[class*="right"] { align-items: flex-end; }
#chips-row.row-vertical-scroll:is(.pos-top-center, .pos-center, .pos-bottom-center) { align-items: center; }
/* Chips of equal size: grid, full width and a fixed count. */
#chips-row:is(.row-grid, .full-width, .has-visible-count) { align-items: stretch; }
#chips-row:is(.row-grid, .full-width, .has-visible-count) > .chip { overflow: hidden; width: 100%; }
#chips-row:is(.row-grid, .full-width, .has-visible-count) > .chip > .chip-val { flex: 0 1 auto; }
/* Tall chips next to low ones line up at the edge the area sits at. */
#chips-row[class*="pos-top"]:not(.has-visible-count):not(.row-grid).has-enhanced-child { align-items: flex-start; }
#chips-row[class*="pos-bottom"]:not(.has-visible-count):not(.row-grid).has-enhanced-child { align-items: flex-end; }
#chips-row[class*="pos-top"]:not(.has-visible-count) > .chip${GRID} { align-content: start; }
#chips-row[class*="pos-bottom"]:not(.has-visible-count) > .chip${GRID} { align-content: end; }
#chips-row:is(.pos-left, .pos-center, .pos-right, .has-visible-count) > .chip${GRID} { align-content: center; }

/* chip_area_align for the chips of an area. A chip's own align is further down. */
#chips-row.align-center:is(.row-grid, .full-width, .has-visible-count) > .chip { text-align: center; justify-content: center; }
#chips-row.align-center .chip${GRID} { justify-content: center; }
#chips-row.align-center .chip.format-stacked { grid-template-columns: auto minmax(0, auto); }
#chips-row.align-center .chip.format-stacked :is(.chip-name, .chip-val) { align-self: auto; justify-self: start; text-align: start; }
#chips-row.align-center .chip.format-vertical :is(.chip-name, .chip-val) {
  display: flex; flex-direction: column; gap: 2px;
  align-self: auto; justify-self: center; text-align: center;
}
#chips-row.align-center .chip${GRID}.no-icon { justify-items: center; }
#chips-row.align-center .chip${GRID}.no-icon :is(.chip-name, .chip-val) { justify-self: center; text-align: center; }
#chips-row.align-end:is(.row-grid, .full-width, .has-visible-count) > .chip { text-align: end; justify-content: flex-start; }
#chips-row.align-end .chip${LINE} { flex-direction: row-reverse; }
#chips-row.align-end .chip${LINE} .chip-icon { margin-inline: var(--awc-chip-gap, 6px) 0; }
#chips-row.align-end .chip${LINE} .chip-name { margin-inline: ${TEXT_GAP} 0; }
#chips-row.align-end .chip.format-stacked { justify-content: end; grid-template: "name icon" auto "value icon" auto / minmax(0, auto) auto; }
#chips-row.align-end .chip.format-vertical { text-align: end; justify-items: end; }
#chips-row.align-end .chip${GRID}.with-bg { padding: var(--awc-chips-padding, 6px 6px 6px 10px); }
#chips-row.align-end .chip${GRID} :is(.chip-name, .chip-val) { text-align: end; justify-self: end; }
#chips-row.align-spread .chip:not(.format-vertical) { flex: 1 1 0; }
#chips-row.align-spread .chip${LINE} .chip-val { text-align: right; margin-left: auto; }
#chips-row.align-spread .chip.format-stacked { grid-template-columns: auto 1fr; }
#chips-row.align-spread .chip.format-stacked .chip-val { justify-self: end; text-align: right; }

/* chip_area_separator: a line in the middle of the gap between two chips. */
#chips-row.has-separator > .chip { position: relative; }
#chips-row.has-separator:not(.row-grid, .full-width, .has-visible-count) > .chip,
#chips-group.with-bg > #chips-row.has-separator > .chip { overflow: visible; }
#chips-row.has-separator > .chip + .chip::before {
  --_line-width: ${use("--awc-separator-width", "2px")};
  --_to-gap: calc((${CHIP_GAP} + var(--_line-width)) / -2);
  position: absolute; inset-inline-start: var(--_to-gap); inset-block: 0; width: var(--_line-width);
  background: ${use("--awc-separator-color", "color-mix(in srgb, currentColor 10%, transparent)")};
  content: ""; pointer-events: none;
}
#chips-row.has-separator.row-vertical-scroll > .chip + .chip::before {
  inset: var(--_to-gap) 0 auto; width: auto; height: var(--_line-width);
}
#forecast-curve { position: absolute; left: 0; bottom: calc(100% + 4px); width: 100%; overflow: hidden; pointer-events: none; filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.25)); }
#forecast-curve.below { bottom: auto; top: calc(100% + 4px); }
.chip-free {
  position: absolute; z-index: 99; box-sizing: border-box; pointer-events: auto;
  max-width: ${ROOM_X};
  letter-spacing: -0.01em; text-shadow: var(--awc-text-shadow-active);
}
.chip-free.behind { z-index: -1; }
`;

// card_background_style paints three things: a chip, a grouped area, and the
// tile behind an icon. The style says how a surface looks, the rules at the end
// say who gets it.
const SURFACES = `
${setRule(".frosted", {
  _blur: use("--awc-bottom-bg-filter", "blur(10px)"),
  _shade: use("--awc-bg-shadow", "--_edge-shade", "none"),
  _line: use("--awc-bg-border", "1px solid var(--_text-bg-border)"),
})}
${setRule(".contrast", { _blur: "none", _shade: use("--awc-bg-shadow", "--_edge-shade"), _line: "none" })}
${setRule(".theme", { _blur: "none", _shade: use("--ha-card-box-shadow", "none"), _line: THEME_LINE })}
${setRule(".chip", { _fill: use("--awc-bottom-bg-color", "--_text-bg") })}
${setRule("#chips-group", { "_area-fill": "initial" })}
${setRule("#chips-group.with-bg", {
  _fill: "var(--_area-fill)",
  "_area-fill": use("--awc-container-bg-color", "--awc-bottom-bg-color", "--_text-bg"),
})}
.chip.theme, #chips-group.theme { --_fill: ${THEME_FILL}; }
.chip.with-bg, #chips-group.with-bg {
  background: var(--_fill); border: var(--_line); box-shadow: var(--_shade); ${blur("var(--_blur)")}
}
/* The fill comes from the theme, so the text on it does too: a light theme has
   a white chip under a dark sky. */
.chip.with-bg.theme, .chip.has-icon-bg.theme .chip-icon, #chips-group.with-bg.theme > #chips-row {
  color: var(--_theme-text); --_chip-no-bg-shadow: none; text-shadow: none;
}
#chips-group.grouped { border-radius: ${CHIP_RADIUS}; }
.chip.with-bg { align-items: center; padding: var(--awc-chips-padding, 5px 10px); border-radius: ${CHIP_RADIUS}; }
/* In a grouped area the area has the background, not each chip. */
#chips-group.with-bg > #chips-row .chip.with-bg {
  padding: var(--awc-chips-padding, 0); border: none; border-radius: 0; background: none; box-shadow: none; ${blur("none")}
}
`;

// The same surface behind the icon alone (icon_background).
const TILES = `
.chip.has-icon-bg .chip-icon { border-radius: ${TILE_RADIUS}; padding: ${TILE_ROOM}; aspect-ratio: 1; overflow: visible; }
.chip.has-icon-bg.format-stacked .chip-icon, .chip.has-icon-bg${LINE} .chip-icon { align-self: stretch; }
.chip.has-icon-bg:not(.with-bg) .chip-icon { border: var(--_line); background: ${use("--awc-stacked-icon-bg", "--_area-fill", "--_fill")}; }
.chip.has-icon-bg:not(.with-bg):not(.theme) .chip-icon { box-shadow: ${use("--awc-icon-bg-shadow", "--_edge-shade", "none")}; }
.chip.has-icon-bg:not(.with-bg).theme .chip-icon { box-shadow: var(--_shade); background: ${use("--awc-stacked-icon-bg", THEME_FILL)}; }
.chip.has-icon-bg:not(.with-bg).frosted .chip-icon { ${blur("var(--_blur)")} }
/* On a chip that has a background itself the tile stands out by its shadow. */
.chip.has-icon-bg.with-bg .chip-icon {
  border: ${use("--_tile-line", "none")}; box-shadow: ${use("--awc-icon-bg-shadow", "--_tile-shade", TILE_SHADE)};
  background: ${use("--awc-stacked-icon-bg", `color-mix(in srgb, ${THEME_FILL} 20%, transparent)`)};
}
.chip.has-icon-bg.with-bg.theme .chip-icon { border: ${THEME_LINE}; }
`;

const CHIPS = `
.chip {
  display: flex; flex: 0 0 auto; align-items: center; gap: 0;
  box-sizing: border-box; min-width: 0; max-width: 100%;
  padding: var(--awc-chips-padding, 0);
  white-space: nowrap; cursor: pointer; scroll-snap-align: start;
}
.chip .chip-icon {
  display: flex; flex: 0 0 auto; justify-content: center; align-items: center;
  margin-right: var(--awc-chip-gap, 6px); padding: var(--awc-icon-padding, 0);
}
/* --_glyph is the size of an icon without chip_icon_size, by format. */
.chip { --_glyph: 1.1em; }
.chip.format-stacked { --_glyph: 1.3em; }
.chip.format-vertical { --_glyph: 1.6em; }
.chip .chip-icon :is(ha-icon, ha-state-icon) { --mdc-icon-size: var(--awc-icon-size, var(--_glyph)); }
.chip .chip-icon :is(img.custom-bottom-icon, svg.bearing-icon) {
  display: block; width: var(--awc-icon-size, var(--_glyph)); height: var(--awc-icon-size, var(--_glyph));
}
.chip.format-vertical .chip-icon svg.bearing-icon { --_glyph: 1.3em; }
.chip .chip-icon img.custom-bottom-icon { object-fit: contain; }
.chip${LINE} .chip-icon :is(ha-icon, ha-state-icon, svg.bearing-icon) { opacity: 0.9; }
.chip .chip-name {
  flex: 0 0 auto; margin-right: ${TEXT_GAP};
  color: var(--awc-chip-name-color, inherit); opacity: var(--awc-chip-name-opacity, 0.7);
  font-size: var(--awc-chip-name-font-size, inherit); font-weight: var(--awc-chip-name-weight, 500);
}
.chip:not(.with-bg) .chip-name, .chip.has-icon-bg.frosted:not(.with-bg) .chip-name { opacity: var(--awc-bottom-opacity, 0.7); }
.chip .chip-val {
  display: inline-block; flex: 1 1 auto; min-width: 0;
  overflow: hidden; text-overflow: ellipsis; font-weight: var(--awc-chip-value-weight, 700);
}
.chip :is(.chip-name, .chip-val) { text-shadow: var(--_chip-no-bg-shadow, 0 1px 2px rgba(0, 0, 0, 0.35)); }
.chip.with-bg :is(.chip-name, .chip-val) { text-shadow: none; }
.chip.icon-only .chip-icon { margin: 0 !important; }
.chip.behind { z-index: -1; position: relative; }

/* fancy_unit and the second value (sub_value_*) */
.chip-val .fancy-unit { position: relative; top: -0.45em; vertical-align: baseline; margin-left: 3px; opacity: 0.85; font-weight: 500; font-size: 0.55em; }
.chip-sub {
  line-height: 1.2; opacity: 0.65; display: block;
  font-weight: ${use("--awc-sub-weight", "500")}; font-size: ${use("--awc-sub-size", "0.78em")};
  white-space: ${use("--awc-sub-wrap", "nowrap")}; text-overflow: ${use("--awc-sub-overflow", "ellipsis")}; overflow: ${use("--awc-sub-visible", "hidden")};
}
.chip.has-sub${LINE} { align-items: flex-start; }
.chip.has-sub${LINE} .chip-icon { align-self: center; }
.chip.has-sub${LINE} .chip-val { display: flex; flex-direction: column; }

/* overflow */
.chip.overflow-clip .chip-val { text-overflow: clip; }
.chip.overflow-wrap .chip-val { overflow: visible; text-overflow: clip; white-space: normal; }
.chip.overflow-wrap${LINE} .chip-val { display: inline; }
`;

// chip_style stacked (icon beside name and value) and vertical (one below the
// other), with the places of icon, name, value and bar as a grid.
const FORMATS = `
.chip${GRID} { align-items: center; display: grid; }
.chip.format-stacked {
  grid-template: "icon name" auto "icon value" auto / auto 1fr;
  gap: var(--awc-stacked-row-gap, var(--awc-chip-text-gap, 4px)) var(--awc-stacked-column-gap, var(--awc-chip-gap, 10px));
}
.chip.format-vertical {
  grid-template: "icon" auto "name" auto "value" auto / 1fr;
  row-gap: 0; text-align: center; justify-items: center;
}
.chip.format-stacked.no-icon { column-gap: 0; grid-template: "name" auto "value" auto / 1fr; }
.chip.format-stacked.with-bg { padding: var(--awc-chips-padding, 6px 10px 6px 6px); }
.chip.format-vertical.with-bg { padding: var(--awc-chips-padding, 6px 10px); }
.chip${GRID} .chip-icon { grid-area: icon; margin: 0; border-radius: ${TILE_RADIUS}; padding: ${TILE_ROOM}; aspect-ratio: 1; overflow: visible; }
.chip.format-stacked .chip-icon { align-self: stretch; }
.chip.format-vertical .chip-icon { place-self: center; margin-bottom: var(--awc-vertical-icon-gap, var(--awc-chip-gap, 6px)); }
.chip${GRID} :is(.chip-name, .chip-val) {
  max-width: 100%; overflow: hidden; line-height: 1.2; text-overflow: ellipsis; white-space: nowrap;
}
.chip${GRID} .chip-name {
  grid-area: name; margin: 0;
  color: var(--awc-stacked-name-color, inherit); opacity: var(--awc-stacked-name-opacity, 0.6);
  font-size: ${use("--awc-chip-name-font-size", "--awc-stacked-name-size", "0.85em")};
}
.chip${GRID} .chip-val { grid-area: value; font-weight: var(--awc-stacked-value-weight, 700); }
.chip.format-stacked .chip-name { align-self: end; }
.chip.format-stacked .chip-val { align-self: start; }
.chip.format-vertical .chip-name { margin-bottom: var(--awc-chip-text-gap, 4px); }
.chip${GRID}.has-sub .chip-val { white-space: normal; overflow: visible; }
/* Without a name the value moves to the middle of the chip. */
.chip${GRID} .chip-name:empty { display: none; }
.chip.format-stacked:not(.chip-bar-type) .chip-name:empty + .chip-val { grid-row: 1 / -1; align-self: center; }
.chip.format-vertical .chip-name:empty + .chip-val { align-self: center; }
.chip${GRID}.empty-name .chip-icon { align-self: center; }
/* No tile: a bare icon needs no shape and no room around it. */
.chip${GRID}.empty-name .chip-icon, .chip.format-vertical:not(.has-icon-bg) .chip-icon {
  aspect-ratio: unset; border: none; background: none; box-shadow: none;
}
.chip.format-vertical:not(.has-icon-bg) .chip-icon { padding: var(--awc-icon-padding, 0); border-radius: 0; }
`;

const DETAILS = `
${`.chip.no-icon-bg .chip-icon {
  border: none; border-radius: 0; background: none; box-shadow: none;
  padding: ${use("--awc-icon-padding", "0")}; overflow: visible; aspect-ratio: unset;
}`.replaceAll(";", " !important;")}

/* align of a single chip */
.chip.align-center${LINE} { justify-content: center; }
.chip.align-center${LINE} .chip-val { text-align: center; flex: 0 0 auto; }
.chip.align-end${LINE} { flex-direction: row-reverse; }
.chip.align-end${LINE} .chip-icon { margin-inline: var(--awc-chip-gap, 6px) 0; }
.chip.align-end${LINE} .chip-name { margin-inline: ${TEXT_GAP} 0; }
.chip.align-end${LINE} .chip-val { flex: 0 0 auto; }
.chip.overflow-marquee:not(.marquee-label):is(.align-center, .align-end) .chip-val { min-width: 0; flex: 1 1 auto; }
.chip.align-spread${LINE} .chip-val { margin-left: auto; }
.chip.align-start.format-stacked :is(.chip-name, .chip-val) { text-align: start; justify-self: start; }
.chip.align-center.format-stacked { justify-content: center; grid-template-columns: auto minmax(0, auto); }
.chip.align-center.format-stacked :is(.chip-name, .chip-val) { text-align: start; justify-self: start; align-self: auto; }
.chip.align-end.format-stacked { justify-content: end; grid-template: "name icon" auto "value icon" auto / minmax(0, auto) auto; }
.chip.align-end.format-stacked :is(.chip-name, .chip-val) { text-align: end; justify-self: end; }
.chip.align-end.format-stacked.with-bg { padding: var(--awc-chips-padding, 6px 6px 6px 10px); }
.chip.align-start.format-vertical { text-align: start; justify-items: start; }
.chip.align-center.format-vertical { text-align: center; justify-items: center; }
.chip.align-end.format-vertical { text-align: end; justify-items: end; }

.chip.chip-round.with-bg, .chip.chip-round .chip-icon { border-radius: 999px; }
/* type: sun_path, the sun's arc from sunrise to sunset */
.chip.chip-sunpath-type { min-width: 108px; }
.chip .chip-val.chip-sunpath { display: grid; gap: 1px; width: 100%; min-width: 96px; max-width: 150px; overflow: visible; white-space: nowrap; }
/* In a plain row the arc keeps a tile's size instead of filling the row. */
.chip.chip-sunpath-type:not(.format-vertical):not(.format-stacked) .chip-val.chip-sunpath { width: 120px; flex: 0 0 auto; }
.chip-sunpath .sp-arc { width: 100%; height: auto; display: block; overflow: visible; }
.chip-sunpath .sp-horizon { stroke: currentColor; stroke-opacity: 0.35; stroke-width: 0.8; }
.chip-sunpath .sp-track { fill: none; stroke: currentColor; stroke-opacity: 0.45; stroke-width: 1.2; stroke-dasharray: 1.6 2.4; }
.chip-sunpath .sp-done { fill: none; stroke: var(--awc-sunpath-color, #f2b84b); stroke-width: 2; stroke-linecap: round; }
.chip-sunpath .sp-night .sp-done { stroke: var(--awc-sunpath-night-color, #c9d3f0); }
.chip-sunpath .sp-glow { fill: #ffd36b; opacity: 0.35; }
.chip-sunpath .sp-sun { fill: #ffd36b; stroke: #fff6d8; stroke-width: 1.2; }
.chip-sunpath .sp-moon { fill: #e8ecf6; }
.chip-sunpath .sp-moon-shade { fill: #000; opacity: 0.28; }
.chip-sunpath .sp-times { display: flex; justify-content: space-between; gap: 8px; font-size: 0.72em; line-height: 1.2; }

/* While the forecast loads: three dots in place of the content. */
.chip.chip-loading { position: relative; }
.chip.chip-loading > :not(.chip-loader), .chip-ring-wrap.chip-loading .chip-ring-track, .chip-ring-wrap.chip-loading::before { visibility: hidden; }
.chip-loader { ${FILL_PARENT} display: flex; justify-content: center; align-items: center; gap: 5px; pointer-events: none; }
.chip-loader span {
  animation: awc-dot-pulse 1.2s ease-in-out infinite;
  width: 5px; height: 5px; opacity: 0.2; background: currentColor; border-radius: 50%;
}
.chip-loader span + span { animation-delay: 0.2s; }
.chip-loader span + span + span { animation-delay: 0.4s; }
@keyframes awc-dot-pulse {
  from, 60%, to { transform: scale(0.85); opacity: 0.2; }
  30% { transform: none; opacity: 0.7; }
}
`;

// Gauges: a ring around the chip, or a bar below its text. The masks cut the
// ring out of a disc; the half pixel keeps its edge smooth.
const RING_HOLE = `100% - ${use("--awc-ring-w", "4px")}`;
const RING_SHAPE = `radial-gradient(farthest-side, transparent calc(${RING_HOLE} - 0.5px), #000 calc(${RING_HOLE}))`;
const ringSlice = (color) => `conic-gradient(${color} ${use("--awc-ring-pct", "0%")}, transparent 0)`;
const RING_PART = ringSlice("#000");
const GAUGE_EASE = "0.6s cubic-bezier(0.4, 0, 0.2, 1)";
const GAUGES = `
.chip-ring-wrap {
  display: inline-flex; flex: 0 0 auto; justify-content: center; align-items: center;
  position: relative; scroll-snap-align: start;
}
.chip-ring-wrap::before, .chip-ring-track { ${FILL_PARENT} border-radius: 50%; pointer-events: none; ${mask(RING_SHAPE)} }
.chip-ring-track { opacity: 0.1; background: currentColor; }
.chip-ring-wrap::before {
  background: ${use("--awc-ring-gradient", ringSlice(use("--awc-ring-color", GAUGE_COLOR)))};
  transition: --awc-ring-pct ${GAUGE_EASE}; content: ""; z-index: 0;
}
/* A color scale is painted all around and shown as far as the value goes. */
.chip-ring-wrap.has-segments::before { ${mask(RING_PART, RING_SHAPE)} }
.chip-ring-wrap > .chip { z-index: 1; margin: var(--awc-ring-gap, 3px); }
.chip.chip-ring {
  position: relative; z-index: 1; place-content: center; aspect-ratio: 1;
  padding: var(--awc-chips-padding, 10px); border-radius: 50%;
}
.chip.chip-ring.with-bg { padding: var(--awc-chips-padding, 10px); border-radius: 50%; }
.chip.chip-ring.format-vertical .chip-icon { margin-bottom: var(--awc-vertical-icon-gap, var(--awc-chip-gap, 4px)); }
.chip.chip-ring.format-vertical .chip-name { margin-bottom: var(--awc-chip-text-gap, 2px); }
#chips-row.row-grid > .chip-ring-wrap { aspect-ratio: 1; }
#chips-row:is(.row-grid, .full-width, .has-visible-count) > .chip-ring-wrap > .chip { width: calc(100% - 2 * var(--awc-ring-gap, 3px)); }
.chip-bar {
  flex-shrink: 0; position: relative; overflow: hidden; border-radius: calc(${CARD_RADIUS} * 0.35);
  margin-top: ${use("--awc-bar-gap", "4px")}; height: ${use("--awc-bar-h", "4px")}; width: 100%;
}
.chip-bar-track, .chip-bar-fill { ${FILL_PARENT} border-radius: inherit; }
.chip-bar-track { opacity: 0.1; background: currentColor; }
.chip-bar-fill {
  background: ${use("--awc-bar-gradient", "--awc-bar-color", GAUGE_COLOR)};
  transition: transform ${GAUGE_EASE}; transform: scaleX(var(--awc-bar-scale, 0)); transform-origin: 0 50%;
}
.chip.chip-bar-type { flex-wrap: wrap; }
.chip.chip-bar-type${GRID} .chip-bar { grid-area: bar; }
.chip.chip-bar-type.format-stacked { grid-template: "icon name" auto "icon value" auto "bar bar" auto / auto 1fr; }
.chip.chip-bar-type.format-stacked.no-icon { grid-template: "name" auto "value" auto "bar" auto / 1fr; }
.chip.chip-bar-type.format-vertical { grid-template: "icon" auto "name" auto "value" auto "bar" auto / 1fr; }
.chip.chip-bar-type.format-vertical .chip-bar { justify-self: stretch; }
`;

// Running text, see _measureMarqueeOne: the track moves by one half of itself.
const FADE = "var(--awc-marquee-fade, 12px)";
const MARQUEE = `
.awc-marquee-host:is(.chip-sub, .chip .chip-val, .chip .chip-name) { contain: layout style; text-overflow: clip; overflow: hidden; }
.chip .awc-marquee-host.is-animating {
  ${mask(`linear-gradient(to right, transparent 0, #000 ${FADE}, #000 calc(100% - ${FADE}), transparent 100%)`)}
}
.awc-marquee-text { display: inline; }
.awc-marquee-track { display: inline-block; white-space: nowrap; }
.awc-marquee-sep { opacity: 0.5; padding: 0 ${use("--awc-marquee-sep-gap", "0.4em")}; display: inline-block; }
.awc-marquee-sep::before { content: ${use("--awc-marquee-separator", '"•"')}; }
@keyframes awc-marquee { to { transform: translateX(-50%); } }
.is-animating .awc-marquee-track { will-change: transform; animation: awc-marquee ${use("--awc-marquee-duration", "20s")} linear infinite; }
.awc-marquee-rtl .awc-marquee-track { animation-direction: reverse; }
.is-offscreen .awc-marquee-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) { .is-animating .awc-marquee-track { animation: none; will-change: auto; } }
/* The part that runs takes the room, the other one keeps its width. */
.chip:is(.marquee-label, .marquee-both) .chip-name { min-width: 0; flex: 1 1 auto; }
.chip.marquee-label .chip-val { flex: 0 0 auto; }
.chip.marquee-both .chip-val { min-width: 0; flex: 1 1 auto; }
`;

// custom_cards_position lines the cards up along the row and across it.
const LINE_UP = ["flex-start", "center", "flex-end"];
const lineUpRules = (property, names) =>
  names.map((name, i) => `#custom-cards-wrapper.cc-${name} { ${property}: ${LINE_UP[i]}; }`).join("\n");
const cardsOption = (name, usual) => use(`--awc-custom-cards-${name}`, usual);
const EMBEDDED = `
#custom-cards-wrapper {
  ${FILL_PARENT} z-index: 10; box-sizing: border-box; pointer-events: none; overflow: visible;
  display: none; padding: ${use("--awc-card-padding", "--ha-space-4", "16px")};
  gap: ${cardsOption("gap", "8px")}; flex-flow: ${cardsOption("direction", "row")} wrap;
  justify-content: ${cardsOption("justify", LINE_UP[0])}; align-items: ${cardsOption("align", LINE_UP[0])};
}
#custom-cards-wrapper > * { pointer-events: auto; }
#custom-cards-wrapper.has-cards { display: flex; }
${lineUpRules("justify-content", ["text-left", "text-hcenter", "text-right"])}
${lineUpRules("align-content", ["align-top", "align-center", "align-bottom"])}
`;

// Every rule of the chip area also styles the second one.
const bothAreas = (css) =>
  css
    .replace(/#chips-row\b(?!-)/g, ":is(#chips-row, #chips-row-2)")
    .replace(/#chips-group\b(?!-)/g, ":is(#chips-group, #chips-group-2)");

// The order matters: later parts win over earlier ones of the same weight.
export function buildStyles() {
  return bothAreas([FRAME, COMPASS, CHIPS, AREAS, SURFACES, FORMATS, TILES, DETAILS, GAUGES, MARQUEE, EMBEDDED].join(""));
}
