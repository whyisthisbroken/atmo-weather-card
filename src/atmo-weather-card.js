/**
 * ATMO WEATHER CARD
 */
import {
  advanceWindAndPulse,
  CloudShapeGenerator,
  cometColors,
  cometRate,
  drawBirds,
  planeSpeedForScale,
  drawCelestialClouds,
  drawComets,
  drawFog,
  drawHail,
  drawLightning,
  drawMoon,
  drawPlanes,
  drawRain,
  drawShootingStars,
  drawStars,
  drawSnow,
  renderAnimationFrame,
  shouldSkipFrame,
  trailPoints,
  TWO_PI,
  fillCircle,
  hslToRgb,
} from "./atmo-weather-animations.js";
import {
  adjustParams,
  computeAtmosphere,
  mergeWeatherSensors,
  readWeatherData,
  SENSOR_OPTIONS,
  windSpeedKmh,
} from "./atmo-weather-atmosphere.js";
import {
  applyCardLayout,
  areaTwoConfig,
  chipArea,
  WIDE_MIN_WIDTH,
  CONFIG_DEFAULTS,
  migrateConfig,
  readFlag,
  readNumber,
} from "./atmo-weather-config.js";
import { checkConditions, conditionNeeds } from "./atmo-weather-conditions.js";
import { applySeasons } from "./atmo-weather-seasons.js";
import { FOLDER_BASE, folderImageCandidates } from "./atmo-weather-folder.js";
import {
  FrostLayer,
  frostLevel,
  FROST_GROW_PER_S,
  FROST_REDRAW_MS,
  FROST_THAW_PER_S,
} from "./atmo-weather-frost.js";
import { curveHeight, curveMarkup, curveMode, toCelsius } from "./atmo-weather-curve.js";
let _curveIds = 0;
import {
  ATMOSPHERE_CSS,
  BAD_WEATHER_TYPES,
  CELESTIAL_CLOUD_PALETTES,
  CLOUD_ATLAS_MAX,
  CLOUD_ATLAS_SIZE_DEFAULT,
  CLOUD_PALETTES,
  CLOUD_TYPES,
  CONTRAIL_OFFSETS,
  NO_WEATHER,
  FILTER_PRESETS,
  LIGHT_BAD_BOOST_TYPES,
  LIMITS,
  MOON_CRATERS,
  MOON_PHASES,
  MOON_STYLE_COLORS,
  NIGHT_MODES,
  OVERCAST_STATES,
  PARTICLE_ARRAYS,
  PERFORMANCE_CONFIG,
  PERF_PRESETS,
  PLANE_PATH,
  readingIcon,
  readingUnit,
  STAR_PALETTE_GLOW,
  STAR_PALETTE_GOLDEN,
  STAR_TIER_PROPS,
  STORM_TYPES,
  SUN_LIGHT,
  TRAIL_CAP_COMET,
  TRAIL_CAP_PLANE,
  TRAIL_CAP_SHOOTING_STAR,
  WEATHER_CLASSES,
  WEATHER_ICONS,
  WEATHER_MAP,
} from "./atmo-weather-data.js";
import {
  applyCompassAngle,
  COMPASS_STYLES,
  compassLabel,
  COMPASS_MIN_SCALE,
  compassMarkup,
  compassPoint,
  BEARING_ICONS,
  bearingIconSvg,
  formatBearingValue,
  isBearingChip,
  resolveCompassPosition,
  compassCandidates,
  COMPASS_POSITIONS,
  isFullWidth,
  wholeRow,
  unwrapAngle,
} from "./atmo-weather-compass.js";
import { editorLanguage, makeTranslator } from "./atmo-weather-i18n.js";
import { sunPathState, sunPathSvg, sunPathTime } from "./atmo-weather-sunpath.js";
import {
  buildImageRules,
  escapeHtml,
  escapeHtmlAttr,
  dateTimeText,
  forecastLabel,
  gaugeFill,
  numberText,
  numeric,
  upcomingForecast,
  moonPhaseAt,
  forecastUnavailableText,
  imageMaxWidth,
  cssLengths,
  layoutChipLabel,
  imageRuleMatches,
  imageRuleValue,
  loadFigtreeFont,
  anchorSides,
  cssLength,
  cssSize,
  resolveBackgroundStyle,
  stripTrailingUnit,
  unitInText,
} from "./atmo-weather-helpers.js";
import { buildStyles, cardPadding } from "./atmo-weather-styles.js";
import {
  MAX_DENSITY,
  precipCounts,
  rainKind,
  setupDrop,
  setupFlake,
} from "./atmo-weather-precip.js";

// Injected by build.mjs from package.json.
const CARD_VERSION =
  typeof __AWC_VERSION__ === "string" ? __AWC_VERSION__ : "dev";
// Fingerprint of the editor bundle, injected by build.mjs: the editor URL
// changes whenever the editor does, so no browser keeps an old one.
const EDITOR_HASH =
  typeof __AWC_EDITOR_HASH__ === "string" ? __AWC_EDITOR_HASH__ : CARD_VERSION;
console.info(
  `%cAtmo Weather Card%c${CARD_VERSION}`,
  "background: #24425f; color: #fff; padding: 4px 8px; border-radius: 4px 0 0 4px",
  "background: #7db4e0; color: #10202e; padding: 4px 8px; border-radius: 0 4px 4px 0",
);
// A browser can only animate a variable whose type it knows; without this the
// ring of a gauge jumps to its value.
try {
  CSS.registerProperty({ name: "--awc-ring-pct", initialValue: "0%", inherits: true, syntax: "<percentage>" });
} catch {
  // Registered already, or a browser without registerProperty.
}
// Weather attributes behind the measured effects, see atmo-weather-atmosphere.js.
const atmoSignature = (a) =>
  [a.cloud_coverage, a.visibility, a.humidity, a.dew_point].join("|");
// Blur radius in atlas pixels used while baking clouds, see _cloudBakeFilter.
const CLOUD_BAKE_SMOOTH = 1.35;
// Share of the card width the ring of drifting clouds extends beyond the card.
const CLOUD_RING_OVERHANG = 0.3;
// How far rain and snow fall below the card with effect_spill, in CSS px.
const SPILL_HEIGHT = 90;

// A new card: the weather entity, the sun, the moon phase when there is a
// sensor for it, and a layout.
function stubConfig(weatherEntity, hass, layout) {
  const moon =
    hass && hass.states
      ? Object.keys(hass.states).find((e) => e === "sensor.moon_phase" || /^sensor\..*moon_phase/.test(e))
      : undefined;
  return {
    weather_entity: weatherEntity,
    sun_entity: "sun.sun",
    ...(moon ? { moon_phase_entity: moon } : {}),
    theme_entity: "sun.sun",
    card_layout: layout,
  };
}
// Breathing moves each puff by up to this share of its radius.
const CLOUD_BREATH_AMOUNT = 0.04;
// Puffs re-baked per frame while clouds breathe, see _processPendingCloudBakes.
const CLOUD_REBAKE_PUFFS_PER_FRAME = 120;
// Forecast helpers
const _fcCache = new Map(); // module-level: survives HA editor destroy/recreate cycles
// Picture folder: which files exist (true/false), and probes still loading.
// Shared by all cards, each file is asked once per page load.
const _folderSeen = new Map();
const _folderWait = new Map();
// Small helpers for the chips and the card frame.
const optionText = (value) => String(value || "").trim();
const lowerText = (value) => optionText(value).toLowerCase();
const oneOf = (value, allowed, fallback) => {
  const text = lowerText(value);
  return allowed.includes(text) ? text : fallback;
};
// True when the value under key is a new one, and remembers it.
const isNews = (seen, key, value) => {
  if (seen[key] === value) return false;
  seen[key] = value;
  return true;
};
const setShown = (el, shown) => {
  const display = shown ? "" : "none";
  if (el.style.display !== display) el.style.display = display;
};
// Of all the classes prefix + name, the element keeps the active one.
const setOneClass = (el, prefix, names, active) => {
  for (const name of names) el.classList.toggle(`${prefix}${name}`, name === active);
};
const setPositionClass = (el, position) => {
  el.classList.remove(...[...el.classList].filter((name) => name.startsWith("pos-")));
  el.classList.add(`pos-${position}`);
};
const styleAttr = (styles) => {
  const list = (styles || []).filter(Boolean);
  return list.length ? ` style="${escapeHtmlAttr(list.join(";"))}"` : "";
};
const attributesOf = (hass, id) => (hass.states[id] && hass.states[id].attributes) || {};
// The unit Home Assistant puts behind a live value.
const liveUnit = (attribute, attributes) => {
  if (!attribute) return attributes.unit_of_measurement || "";
  const known = readingUnit(attribute, attributes);
  if (known) return known;
  if (attribute.includes("temp")) return attributes.temperature_unit || "";
  return /humidity|probability/.test(attribute) ? "%" : "";
};
const forecastType = (chip) => (chip.forecast === "hourly" ? "hourly" : "daily");
const forecastKey = (chip) => `${chip.entity}|${forecastType(chip)}`;
const forecastOffset = (chip) => Math.max(parseInt(chip.forecast_offset, 10) || 0, 0);
// The entities a chip reads, each with the attribute it shows.
const chipSources = (chip) =>
  chip.entity
    ? [
        [chip.entity, chip.attribute],
        [chip.name_sensor, chip.name_attribute],
        [chip.sub_value_entity, chip.sub_value_attribute],
        [chip.gauge_entity, chip.gauge_attribute],
      ].filter(([id]) => id)
    : [];

const CHIP_FORMATS = Object.freeze(["inline", "stacked", "vertical"]);
const CHIP_ALIGNS = Object.freeze(["start", "center", "end", "spread"]);
const OVERFLOWS = Object.freeze(["ellipsis", "clip", "wrap", "marquee"]);
const AREA_LAYOUTS = Object.freeze(["wrap", "grid", "horizontal-scroll", "vertical-scroll"]);
const AREA_SPOTS = Object.freeze(
  ["left", "center", "right"].flatMap((side) => [side, `top-${side}`, `bottom-${side}`]),
);
const BACKGROUND_STYLES = Object.freeze(["frosted", "contrast", "theme"]);
const PAD_X = cardPadding("h");
const PAD_Y = cardPadding("v");
// CSS variables and the options that fill them: for the whole card, for one
// chip area, and for a single chip (with the card option behind it).
const CARD_VARS = Object.freeze([
  ["--awc-bottom-font-size", "chip_text_size"],
  ["--awc-chip-name-font-size", "chip_label_size"],
  ["--awc-chips-padding", "chip_padding"],
  ["--awc-chip-gap", "chip_gap"],
  ["--awc-chip-text-gap", "chip_text_gap"],
  ["--awc-icon-size", "chip_icon_size"],
  ["--awc-icon-padding", "chip_icon_padding"],
]);
const AREA_VARS = Object.freeze([
  ["--awc-row-width", "chip_area_width"],
  ["--awc-row-height", "chip_area_height"],
  ["--awc-bottom-gap", "chip_area_gap"],
  ["--awc-container-padding", "chip_area_padding"],
  ["--awc-container-bg-color", "chip_area_background_color"],
]);
const CHIP_VARS = Object.freeze([
  ["background_color", ["--awc-bottom-bg-color"], "chip_background_color"],
  ["icon_background_color", ["--awc-stacked-icon-bg"], "chip_icon_background_color"],
  ["text_size", ["font-size", "--awc-bottom-font-size"]],
  ["label_size", ["--awc-chip-name-font-size"]],
  ["sub_value_size", ["--awc-sub-size"]],
  ["value_weight", ["--awc-chip-value-weight", "--awc-stacked-value-weight"]],
  ["label_weight", ["--awc-chip-name-weight"]],
  ["sub_value_weight", ["--awc-sub-weight"]],
  ["inner_gap", ["--awc-chip-gap"]],
  ["text_gap", ["--awc-chip-text-gap"]],
  ["icon_size", ["--awc-icon-size"]],
  ["icon_padding", ["--awc-icon-padding"]],
]);
// All of them are sizes, apart from the colors and the weights.
const varValue = (option, value) => (/_(color|weight)$/.test(option) ? optionText(value) : cssLengths(value));
// The moving part of a gauge: element, variable and the value of an empty one.
const GAUGE_PARTS = Object.freeze([
  [".chip-ring-wrap", "--awc-ring-pct", "0%"],
  [".chip-bar-fill", "--awc-bar-scale", "0"],
]);
// Back to front: sky, clouds, house, precipitation, frost, text. The spill
// canvas lies below the card, outside its rounded corners: rain and snow that
// fall out of it (effect_spill).
const CARD_MARKUP = `
<div id="card-root">
  <canvas id="bg-canvas"></canvas>
  <canvas id="mid-canvas"></canvas>
  <div id="image-slot"><img /></div>
  <canvas id="fg-canvas"></canvas>
  <div id="frost"></div>
  <div id="text-scrim"></div>
  <div id="wind-compass" hidden></div>
  <div id="text-wrapper">
    <div id="chips-group"><div id="chips-row"></div></div>
    <div id="chips-group-2" style="display:none"><div id="chips-row-2"></div></div>
  </div>
  <div id="custom-cards-wrapper"></div>
</div>
<canvas id="spill-canvas" hidden></canvas>`;

// Every field of a new card and what it starts with.
const startValues = () => ({
  // Home Assistant
  _hass: null,
  _lastState: null,
  _lastSnapshot: null,
  _stateInitialized: false,
  _hasReceivedFirstHass: false,
  _entityErrors: new Map(),
  _lastErrorLog: 0,
  _fcSubs: new Map(),
  _fcData: new Map(_fcCache),
  // DOM
  _initialized: false,
  _customCardElements: [],
  _prevStyleSig: null,
  // Life on the page: size, visibility, frames
  _isVisible: false,
  _resizeObserver: null,
  _intersectionObserver: null,
  _initializationComplete: false,
  _renderGate: { hasFirstHass: false, hasValidDimensions: false, isRevealed: false },
  _cachedDimensions: { width: 0, height: 0, dpr: 1 },
  _lastInitWidth: 0,
  _needsReinit: false,
  _pendingResize: false,
  _resizeDebounceTimer: null,
  _animID: null,
  _lastFrameTime: 0,
  _frameScale: 1,
  // Sky
  _params: WEATHER_MAP["default"],
  _renderState: null,
  _isThemeDark: false,
  _isTimeNight: false,
  _celestialSize: null,
  _moonPhaseState: "full_moon",
  _moonPhaseConfig: MOON_PHASES["full_moon"],
  _sunPulsePhase: 0,
  _flashHold: 0,
  _flashOpacity: 0,
  _layerFadeProgress: { stars: 1, clouds: 1, precipitation: 1, effects: 1 },
  // Wind. _windDir is its direction on the screen, -1 left to 1 right, eased
  // on a turn.
  _windKmh: 0,
  _windSpeed: 0.1,
  _windGust: 0,
  _gustPhase: 0,
  _microGustPhase: 0,
  _windDir: null,
  _windDirTarget: 1,
  // Options, until setConfig reads them
  _animationSpeed: 1.0,
  _birdAnimationSpeed: 0.3,
  _starAnimationSpeed: 0.5,
  _faunaBirdsAtNight: true,
  _perfFps: 30,
  _perfDpr: PERFORMANCE_CONFIG.MAX_DPR,
  _perfEffects: 1,
  _perfFauna: 2,
  _perfCloudRes: CLOUD_ATLAS_SIZE_DEFAULT,
  _perfCloudQuality: 1.5,
  // Baked clouds
  _cloudSunAngleLighting: false,
  _cloudBreathingShapes: false,
  _cloudBreathingTimer: null,
  _lastBakeTime: null,
  _lastSunAngleBucket: null,
  _pendingCloudBakes: new Set(),
  _pendingBakeTimer: null,
  _pendingBakeRequested: false,
});

// One of the three colors of a star palette, k from 0 to 1. Each entry starts
// with the k it reaches to.
const starColor = (palette, k) => {
  const [, ...hsl] = palette[k < palette[0][0] ? 0 : k > palette[1][0] ? 2 : 1];
  const rgb = hslToRgb(...hsl);
  return { rgb, css: `rgb(${rgb})` };
};

class AtmoWeatherCard extends HTMLElement {
  // CONSTRUCTOR & LIFECYCLE
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    Object.assign(this, startValues());
    for (const list of PARTICLE_ARRAYS) this[list] = [];
    this._boundAnimate = (time) => this._animate(time);
    this._boundTap = (event) => this._handleTap(event);
    this._boundVisibilityChange = (entries) => this._handleVisibilityChange(entries);
  }
  get _isLightBackground() {
    return !this._isThemeDark;
  }
  get _isNight() {
    return this._isTimeNight;
  }
  get _isImmersive() {
    return (
      (this._config.card_style || CONFIG_DEFAULTS.card_style) === "immersive"
    );
  }
  get _isDarkDayImmersive() {
    return this._isImmersive && this._isThemeDark && !this._isTimeNight;
  }
  // HOME ASSISTANT LIFECYCLE
  connectedCallback() {
    loadFigtreeFont();
    if (!this._resizeObserver)
      this._resizeObserver = new ResizeObserver((entries) => {
        if (entries.length) this._onResize(entries[0]);
      });
    if (!this._intersectionObserver)
      this._intersectionObserver = new IntersectionObserver(this._boundVisibilityChange, {
        // Starts a little early, so a card scrolling in is already moving.
        rootMargin: "200px",
        threshold: PERFORMANCE_CONFIG.VISIBILITY_THRESHOLD,
      });
    const root = this._elements && this._elements.root;
    if (root) {
      this.addEventListener("click", this._boundTap);
      this._intersectionObserver.observe(root);
      this._resizeObserver.observe(root);
    }
    if (this._initializationComplete) {
      this._startAnimation();
      this._configureCloudBreathingTimer();
    } else if (this._renderGate.hasFirstHass) {
      this._tryInitialize();
    }
    // disconnectedCallback ends all forecast subscriptions.
    this._syncFc();
    this._watchVisibility();
  }
  _onResize(entry) {
    // The border box is the whole visible card. The content box leaves out the
    // padding, which is what card_full_width uses to reach the screen edges.
    const [{ inlineSize: width, blockSize: height }] = entry.borderBoxSize;
    // The wide layout turns into the standard one on a narrow card.
    const relayout = this._layoutNeedsWidth(width);
    this._layoutWidth = width;
    if (relayout) this.setConfig(this._sourceConfig);
    const sizeChanged = this._updateCanvasDimensions(width, height);
    this._scheduleCurve();
    this._scheduleCompassFit();
    if (!this._initializationComplete) this._tryInitialize();
    else if (sizeChanged) this._scheduleParticleReinit();
  }
  // Chip conditions on the screen size or the clock change without a state
  // change, so the card listens to those itself.
  _watchVisibility() {
    this._unwatchVisibility();
    const needs = this._visNeeds;
    if (!needs) return;
    const refresh = () => {
      if (!this._hass) return;
      const vis = this._chipVisibility(this._hass).join();
      if (this._chipVis && vis === this._chipVis.join()) return;
      this._lastSnapshot = null;
      this.hass = this._hass;
    };
    this._visQueries = [];
    if (typeof matchMedia === "function") {
      for (const q of needs.queries) {
        try {
          const mql = matchMedia(q);
          if (mql && mql.addEventListener) {
            mql.addEventListener("change", refresh);
            this._visQueries.push(mql);
          }
        } catch (e) {
          // A broken media query simply never matches.
        }
      }
    }
    this._visRefresh = refresh;
    if (needs.time) {
      // Every full minute, the way time conditions are written.
      const tick = () => {
        refresh();
        this._visTimer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
      };
      this._visTimer = setTimeout(tick, 60000 - (Date.now() % 60000) + 50);
    }
    // The screen or the clock may have changed while the card was away (Home
    // Assistant moves cards between columns when the window is resized).
    if (this._visQueries.length || needs.time) refresh();
  }
  _unwatchVisibility() {
    if (this._visQueries)
      for (const mql of this._visQueries)
        mql.removeEventListener("change", this._visRefresh);
    this._visQueries = [];
    if (this._visTimer) clearTimeout(this._visTimer);
    this._visTimer = null;
  }
  disconnectedCallback() {
    this._stopAnimation();
    this._isVisible = false;
    this._initializationComplete = false;
    this.removeEventListener("click", this._boundTap);
    for (const observer of [this._resizeObserver, this._intersectionObserver, this._marqueeObserver])
      if (observer) observer.disconnect();
    // The next text update builds the marquee observer again.
    this._marqueeObserver = null;
    this._finishImageFade();
    // An image still loading is dropped; the next hass update asks again.
    this._imgToken = (this._imgToken || 0) + 1;
    this._imgPending = null;
    for (const key of [...this._fcSubs.keys()]) this._stopFcSub(key);
    clearTimeout(this._resizeDebounceTimer);
    clearTimeout(this._pendingBakeTimer);
    this._resizeDebounceTimer = this._pendingBakeTimer = null;
    this._pendingCloudBakes.clear();
    this._clearCloudBreathingTimer();
    this._unwatchVisibility();
    this._clearAllParticles();
    this._customCardElements = [];
  }
  setConfig(config) {
    const previousConfig = this._config;
    const previousCloudSunAngleLighting = this._cloudSunAngleLighting;
    const previousCloudBreathingShapes = this._cloudBreathingShapes;
    // Kept so a resize can apply the layout again for the new width.
    this._sourceConfig = config;
    config = applyCardLayout(migrateConfig(config), this._layoutWidth || 0);
    const filtersChanged =
      previousConfig &&
      (previousConfig.card_filter_clouds !== config.card_filter_clouds ||
        previousConfig.card_filter_sun !== config.card_filter_sun);
    this._config = config;
    this._chips = this._deriveChips(this._config);
    this._area2Config = areaTwoConfig(this._config);
    this._visNeeds = conditionNeeds(this._chips.map((c) => c.visibility).filter(Boolean).flat());
    if (this.isConnected) this._watchVisibility();
    this._initDOM();
    this._applyOwnCss(config.css);
    this._applyHeight(config);
    this._placeImage(config);
    const { root } = this._elements;
    root.classList.toggle("no-mask-h", config.card_mask_horizontal === false);
    root.classList.toggle("no-mask-v", config.card_mask_vertical === false);
    root.classList.toggle("clickable", ((config.card_tap_action || {}).action || "none") !== "none");
    this._imageRules = buildImageRules(config);
    this._celestialSize = Math.max(parseInt(config.celestial_size, 10) || 0, 0) || null;
    this._mountCustomCards(config);
    this._lastSnapshot = null;
    this._syncFc();
    const preset =
      PERF_PRESETS[config.perf_mode] || PERF_PRESETS[CONFIG_DEFAULTS.perf_mode];
    this._perfMaxPixels =
      config.perf_mode === "ultra"
        ? PERFORMANCE_CONFIG.MAX_PIXELS_ULTRA
        : PERFORMANCE_CONFIG.MAX_PIXELS;
    const rawFps = config.perf_fps != null ? config.perf_fps : preset.perf_fps;
    const parsedFps = parseInt(rawFps, 10);
    this._perfFps = Number.isFinite(parsedFps)
      ? Math.max(15, Math.min(120, parsedFps))
      : 30;
    const rawCloudQuality =
      config.perf_cloud_quality != null
        ? config.perf_cloud_quality
        : preset.perf_cloud_quality;
    const parsedCloudQuality = parseFloat(rawCloudQuality);
    this._perfCloudQuality = Number.isFinite(parsedCloudQuality)
      ? Math.max(0.5, Math.min(2.0, parsedCloudQuality))
      : preset.perf_cloud_quality;
    this._perfCloudRes =
      this._perfCloudQuality <= 1.0 ? 1024 : CLOUD_ATLAS_SIZE_DEFAULT;
    const rawEffects =
      config.perf_effects != null ? config.perf_effects : preset.perf_effects;
    this._perfEffects =
      rawEffects === true
        ? 2
        : rawEffects === false
          ? 0
          : parseInt(rawEffects, 10) || 0;
    this._cloudSunAngleLighting =
      this._config.cloud_sun_angle_lighting != null
        ? this._config.cloud_sun_angle_lighting
        : this._perfEffects >= 2;
    this._cloudBreathingShapes =
      this._config.cloud_breathing_shapes != null
        ? this._config.cloud_breathing_shapes
        : this._perfEffects >= 2;
    const rawFauna =
      config.perf_fauna != null ? config.perf_fauna : preset.perf_fauna;
    this._perfFauna =
      rawFauna === true
        ? 2
        : rawFauna === false
          ? 0
          : parseInt(rawFauna, 10) || 0;
    const windStyle = String(config.wind_style ?? CONFIG_DEFAULTS.wind_style);
    this._windStyle = ["lines", "flow", "leaves", "off"].includes(windStyle)
      ? windStyle
      : CONFIG_DEFAULTS.wind_style;
    const compassStyle = String(
      config.wind_compass ?? CONFIG_DEFAULTS.wind_compass,
    );
    const compassPosition = String(
      config.wind_compass_position ?? CONFIG_DEFAULTS.wind_compass_position,
    );
    const compassTaken = this._chipCorners(config);
    this._compass = {
      // "auto" (or an unknown value): the card measures the chips and moves
      // the compass to a free place, or hides it when there is none.
      auto: !COMPASS_POSITIONS.includes(compassPosition) || compassPosition === "auto",
      candidates: compassCandidates(compassStyle, compassTaken),
      style: COMPASS_STYLES.includes(compassStyle)
        ? compassStyle
        : CONFIG_DEFAULTS.wind_compass,
      position: resolveCompassPosition(compassStyle, compassPosition, compassTaken),
      show: {
        cardinal: config.wind_compass_cardinal !== false,
        degrees: config.wind_compass_degrees === true,
        speed: config.wind_compass_speed === true,
      },
      background: config.wind_compass_background === true,
    };
    this._compassScale = null;
    this._compassNoRoom = false;
    // Rebuild the compass markup with the next update.
    this._compassSig = null;
    const rawAnimSpeed =
      config.animation_speed != null
        ? parseFloat(config.animation_speed)
        : preset.animation_speed;
    this._animationSpeed = Number.isFinite(rawAnimSpeed)
      ? Math.max(0, Math.min(3.0, rawAnimSpeed))
      : 1.0;
    const rawBirdAnimSpeed =
      config.bird_animation_speed != null
        ? parseFloat(config.bird_animation_speed)
        : preset.bird_animation_speed;
    this._birdAnimationSpeed = Number.isFinite(rawBirdAnimSpeed)
      ? Math.max(0, Math.min(3.0, rawBirdAnimSpeed))
      : 0.3;
    const rawStarAnimSpeed =
      config.star_animation_speed != null
        ? parseFloat(config.star_animation_speed)
        : preset.star_animation_speed;
    this._starAnimationSpeed = Number.isFinite(rawStarAnimSpeed)
      ? Math.max(0, Math.min(2.0, rawStarAnimSpeed))
      : 0.5;
    // Fauna amounts: the preset unless the config sets its own value.
    this._faunaBirdDensity = readNumber(
      config.fauna_bird_density,
      preset.fauna_bird_density,
      0.5,
      2.0,
    );
    this._faunaPlaneDensity = readNumber(
      config.fauna_plane_density,
      preset.fauna_plane_density,
      0.5,
      2.0,
    );
    this._faunaBirdFlockSize = Math.round(
      readNumber(
        config.fauna_bird_flock_size,
        preset.fauna_bird_flock_size,
        1,
        20,
      ),
    );
    const rawBirdsAtNight = config.fauna_birds_at_night;
    if (rawBirdsAtNight === undefined || rawBirdsAtNight === null) {
      this._faunaBirdsAtNight = CONFIG_DEFAULTS.fauna_birds_at_night;
    } else if (typeof rawBirdsAtNight === "string") {
      const normalizedBirdsAtNight = rawBirdsAtNight.trim().toLowerCase();
      this._faunaBirdsAtNight = !["false", "0", "off", "no"].includes(
        normalizedBirdsAtNight,
      );
    } else {
      this._faunaBirdsAtNight = rawBirdsAtNight !== false;
    }
    this._faunaBirds = readFlag(config.fauna_birds, true);
    this._faunaPlanes = readFlag(config.fauna_planes, true);
    this._faunaPlaneSpeed = readNumber(config.fauna_plane_speed, 1, 0.25, 3);
    // Single effects, each can be switched off.
    this._fx = {
      blueHour: readFlag(config.effect_blue_hour, true),
      goldenHour: readFlag(config.effect_golden_hour, true),
      sunRays: readFlag(config.effect_sun_rays, true),
      haze: readFlag(config.effect_haze, true),
      mist: readFlag(config.effect_ground_mist, true),
      frost: readFlag(config.effect_frost, true),
      cloudCoverage: readFlag(config.effect_cloud_coverage, true),
      shootingStars: readFlag(config.effect_shooting_stars, true),
      comets: readFlag(config.effect_comets, true),
      shootingStarRate: readNumber(config.shooting_star_rate, 1, 0.25, 3),
      cometRate: readNumber(config.comet_rate, 1, 0.25, 3),
    };
    // Seasons: lights, sleigh or witch, star, fireworks, meteor nights.
    applySeasons(this, config);
    this._precip = {
      rainDensity: readNumber(config.rain_density, 1, 0.25, MAX_DENSITY),
      snowDensity: readNumber(config.snow_density, 1, 0.25, MAX_DENSITY),
      leafDensity: readNumber(config.leaf_density, 1, 0.25, MAX_DENSITY),
      rainSplash: readFlag(config.effect_rain_splash, true),
      snowEdge: readFlag(config.effect_snow_edge, true),
    };
    // Rain and snow may fall out of the card onto the dashboard below.
    this._spillOn = readFlag(config.effect_spill, false);
    if (this.classList) this.classList.toggle("spill", this._spillOn);
    if (this._elements && this._elements.spill)
      this._elements.spill.hidden = !this._spillOn;
    if (!this._spillOn) this._spill = null;
    // A soft veil behind the chip row keeps text readable on any sky.
    if (this._elements && this._elements.root) {
      const scrim = readFlag(config.effect_text_scrim, true);
      const area = String(config.chip_area_position || CONFIG_DEFAULTS.chip_area_position || "bottom-left");
      this._elements.root.classList.toggle("scrim", scrim);
      this._elements.root.classList.toggle("scrim-top", scrim && area.startsWith("top"));
    }
    const rawDpr = config.perf_dpr != null ? config.perf_dpr : preset.perf_dpr;
    const parsedDpr = parseFloat(rawDpr);
    this._perfDpr = Number.isFinite(parsedDpr)
      ? Math.max(0.5, Math.min(PERFORMANCE_CONFIG.MAX_DPR, parsedDpr))
      : preset.perf_dpr;
    this._applyConfigStyles();
    const advancedCloudSettingsChanged =
      previousCloudSunAngleLighting !== this._cloudSunAngleLighting ||
      previousCloudBreathingShapes !== this._cloudBreathingShapes;
    this._configureCloudBreathingTimer();
    if (filtersChanged && this._renderState) {
      this._bakeAllClouds();
    } else if (advancedCloudSettingsChanged && this._renderState) {
      this._requestAdvancedCloudBake();
    }
    // Apply the new options right away instead of at the next state change.
    if (this._hass) this.hass = this._hass;
  }
  _applyHeight({ card_square: square, card_height, card_stack_order: order }) {
    const { style } = this;
    if (order === undefined) style.removeProperty("--awc-stack-order");
    else style.setProperty("--awc-stack-order", order);
    const fixed = cssSize(card_height) || "200px";
    // "auto" fills the height the dashboard gives the card.
    const fills = fixed.toLowerCase() === "auto";
    style.height = square ? "auto" : fills ? "100%" : fixed;
    style.minHeight = square || fills ? "0" : fixed;
    style.aspectRatio = square ? "1 / 1" : "auto";
  }
  // The house picture: its size and its spot in the card.
  _placeImage(config) {
    const slot = this._elements && this._elements.imageSlot;
    if (!slot) return;
    const scale = config.image_scale ?? 100;
    const [v, h] = anchorSides(lowerText(config.image_alignment || CONFIG_DEFAULTS.image_alignment));
    // image_max_width: the most of the card width the picture may take. The
    // whole picture shrinks (height follows its shape), so it keeps its spot.
    const maxWidth = imageMaxWidth(config.image_max_width);
    const maxW = maxWidth.endsWith("%") ? `${parseFloat(maxWidth)}cqw` : maxWidth;
    slot.style.height = maxW
      ? `min(${scale}%, calc(${maxW} / var(--_awc-img-ar, 0.0001)))`
      : `${scale}%`;
    slot.style.maxWidth = maxWidth;
    slot.style.setProperty("--_awc-img-pos", maxWidth ? `${h === "left" ? "left" : h === "center" ? "center" : "right"} bottom` : "");
    // image_x / image_y move the picture from its spot; % is of the card.
    const ox = cssLength(config.image_x);
    const oy = cssLength(config.image_y);
    slot.style.top = slot.style.bottom = slot.style.left = slot.style.right = "auto";
    const t = [];
    if (h === "left") slot.style.left = `calc(${PAD_X} + (${ox}))`;
    else if (h === "center") {
      slot.style.left = `calc(50% + (${ox}))`;
      t.push("translateX(-50%)");
    } else slot.style.right = `calc(${PAD_X} - (${ox}))`;
    // Positive image_y moves away from the edge the picture sits at.
    if (v === "top") slot.style.top = `calc(${PAD_Y} + (${oy}))`;
    else if (v === "center") {
      slot.style.top = `calc(50% + (${oy}))`;
      t.push("translateY(-50%)");
    } else slot.style.bottom = `calc(${PAD_Y} + (${oy}))`;
    slot.style.transform = t.join(" ");
  }
  // Home Assistant cards embedded in this one (custom_cards).
  _mountCustomCards(config) {
    this._customCardElements = [];
    const box = this._elements && this._elements.customCardsWrapper;
    if (!box) return;
    box.replaceChildren();
    box.classList.remove(...(this._ownBoxClasses || []));
    this._ownBoxClasses = optionText(config.custom_cards_css_class).split(/\s+/).filter(Boolean);
    box.classList.add(...this._ownBoxClasses);
    const cards = (Array.isArray(config.custom_cards) ? config.custom_cards : []).filter((c) => c && c.type);
    // Home Assistant provides loadCardHelpers; without it (another frontend)
    // the embedded cards stay empty instead of breaking the whole card.
    const canBuild = cards.length > 0 && typeof window.loadCardHelpers === "function";
    box.classList.toggle("has-cards", canBuild);
    if (!canBuild) return;
    const build = (helpers) => {
      // The config changed while the helpers were loading: too late for these.
      if (this._config !== config) return;
      for (const card of cards) {
        const el = helpers.createCardElement(card);
        if (card.custom_width) Object.assign(el.style, { flex: "none", width: card.custom_width });
        if (card.custom_height !== undefined) el.style.height = cssSize(card.custom_height);
        if (this._hass) el.hass = this._hass;
        this._customCardElements.push(el);
        box.append(el);
      }
    };
    window.loadCardHelpers().then(build, () => {});
  }
  set hass(hass) {
    if (!hass || !this._config) return;
    this._hass = hass;
    for (const el of this._customCardElements) el.hass = hass;
    // Home Assistant calls this for every change in the whole house. Its state
    // objects are replaced when they change, so comparing the ones the card
    // reads is enough to see that nothing here is affected.
    const refs = this._watchedEntities().map((id) => hass.states[id]);
    const sysDark = hass.themes && hass.themes.darkMode;
    refs.push(sysDark, this._visNeeds && this._visNeeds.users ? hass.user : null);
    const before = this._seenRefs || [];
    const same = refs.length === before.length && refs.every((ref, i) => ref === before[i]);
    if (same && this._lastSnapshot) return;
    this._seenRefs = refs;

    const cfg = this._config;
    const entity = (id) => (id && hass.states[id]) || null;
    const sunEntity = entity(cfg.sun_entity);
    const moonEntity = entity(cfg.moon_phase_entity);
    const themeEntity = entity(cfg.theme_entity);
    const precipEntity = entity(cfg.precipitation_entity);
    const weather = entity(cfg.weather_entity) || NO_WEATHER;
    // Readings of your own sensors, by the weather attribute they replace.
    const readings = {};
    for (const [option, attribute] of Object.entries(SENSOR_OPTIONS))
      if (cfg[option]) readings[attribute] = entity(cfg[option]);
    const attributes = Object.keys(readings).length
      ? mergeWeatherSensors(weather.attributes, readings)
      : weather.attributes || {};
    // Live chips that show the wind speed next to the direction read it too.
    this._sceneAttrs = attributes;
    // Chips whose visibility conditions fail are left out.
    this._chipVis = this._chipVisibility(hass);
    const { latitude } = hass.config || {};
    if (latitude !== undefined) this._moonRotationRad ??= (Math.PI / 180) * (51 - latitude);

    // A state object also changes with values the card never shows. The card
    // draws again only when one of the values below is a new one.
    const lang = (hass.locale && hass.locale.language) || "en";
    const chipValue = ([id, attribute]) => {
      const { state, attributes: a = {} } = entity(id) || {};
      return attribute ? [a[attribute], a[`${attribute}_unit`]] : [state, a.unit_of_measurement, a.temperature];
    };
    const snapshot = {
      weather: weather.state || "",
      temp: attributes.temperature ?? "",
      key: JSON.stringify([
        weather.state,
        attributes.temperature,
        [attributes.wind_speed, attributes.wind_speed_unit, attributes.wind_bearing],
        atmoSignature(attributes),
        precipEntity && precipEntity.state,
        sunEntity && [sunEntity.state, (sunEntity.attributes || {}).elevation],
        moonEntity && moonEntity.state,
        themeEntity && themeEntity.state,
        (this._imageRules || []).map((rule) => imageRuleValue(rule, entity(rule.entity))),
        this._chips.map((chip, i) => this._chipVis[i] && chipSources(chip).map(chipValue)),
        !!sysDark,
        lang,
      ]),
    };
    if (this._lastSnapshot && this._lastSnapshot.key === snapshot.key) return;
    this._lastSnapshot = snapshot;

    if (this._elements) this._elements.root.classList.toggle("full-width", cfg.card_full_width === true);
    this._updateMoonPhase(moonEntity);
    const { isTimeNight, isThemeDark, isImageNight } = this._resolveAxes(sunEntity, themeEntity, sysDark);
    const hasNightChanged = this._isTimeNight !== isTimeNight || this._isThemeDark !== isThemeDark;
    this._isTimeNight = isTimeNight;
    this._isThemeDark = isThemeDark;
    // Weather services say "sunny" at night too, and the other way round.
    let weatherState = (weather.state || "default").toLowerCase();
    if (weatherState === "sunny" || weatherState === "clear-night")
      weatherState = isTimeNight ? "clear-night" : "sunny";
    // Measured weather data refines the scene and drives the sky light.
    const weatherData = readWeatherData(attributes, precipEntity);
    // "Cloud amount from data" off keeps the fixed clouds of the weather state;
    // the sky light still knows the real cover (no sun rays under a closed deck).
    const sceneData =
      this._fx && !this._fx.cloudCoverage
        ? { ...weatherData, coverage: null }
        : weatherData;
    const newParams = adjustParams({ ...(WEATHER_MAP[weatherState] || WEATHER_MAP["default"]) }, sceneData);
    const sunElev = parseFloat(((sunEntity && sunEntity.attributes) || {}).elevation);
    this._atmo = computeAtmosphere(weatherData, {
      state: weatherState,
      isTimeNight,
      sunElev: Number.isFinite(sunElev) ? sunElev : null,
      effects: this._fx,
    });
    // Rime on the card from temperature and humidity; the light it takes
    // follows the weather: sun (clear or broken clouds), matte, or night.
    const frost = frostLevel(weatherData.temperature, weatherData.humidity, weatherState);
    const matte = newParams.overcast || weatherState === "fog";
    this._frostTarget = {
      ...frost,
      night: isTimeNight,
      mode: isTimeNight ? "night" : matte ? "matte" : "sun",
      strength: isTimeNight
        ? weatherState === "clear-night" ? 1 : 0.3
        : weatherState === "sunny" ? 1 : 0.6,
    };
    this._updateStandaloneStyles(isTimeNight, newParams);
    this._updateSunLight(
      sunEntity || hass.states["sun.sun"],
      weatherState,
      newParams.atmosphere,
    );
    this._updateTextElements(hass, lang, weatherState);
    const windSpeed = parseFloat(attributes.wind_speed) || 0;
    this._windKmh = windSpeedKmh(windSpeed, attributes.wind_speed_unit);
    // Drift of clouds and slant of rain, in km/h whatever the unit: 10 km/h
    // per step, at most 2.
    this._windSpeed = Math.min(Math.max(this._windKmh / 10, 0), 2);
    const bearing = parseFloat(attributes.wind_bearing);
    // Where the wind comes from; without a value it blows left to right.
    this._windBearing = Number.isFinite(bearing) ? bearing : 270;
    this._updateWindCompass(hass, {
      bearing: Number.isFinite(bearing) ? bearing : null,
      speed: windSpeed,
      unit: attributes.wind_speed_unit || "",
    });
    this._updateImage(hass, isImageNight, weatherState);
    // Golden hour: warm glow + ambient wash (after base styles are set)
    this._applyGoldenHour(sunEntity || hass.states["sun.sun"], newParams);
    if (this._hasReceivedFirstHass) {
      this._handleWeatherChange(weatherState, newParams, hasNightChanged);
      return;
    }
    // The first data: the scene starts with this weather, nothing blends.
    this._hasReceivedFirstHass = this._stateInitialized = true;
    this._renderGate.hasFirstHass = true;
    this._params = newParams;
    this._lastState = weatherState;
    this._buildRenderState();
    this._syncFc();
    this._tryInitialize();
  }
  // Every entity whose state can change what the card shows.
  _watchedEntities() {
    const cfg = this._config;
    const last = this._watched;
    if (last && last.cfg === cfg && last.chips === this._chips) return last.ids;
    const options = ["weather_entity", "sun_entity", "moon_phase_entity", "theme_entity", "precipitation_entity"];
    const ids = new Set([...options, ...Object.keys(SENSOR_OPTIONS)].map((option) => cfg[option]));
    for (const rule of this._imageRules || []) ids.add(rule.entity);
    for (const [id] of this._chips.flatMap(chipSources)) ids.add(id);
    if (this._visNeeds) for (const id of this._visNeeds.entities) ids.add(id);
    ids.delete(undefined);
    this._watched = { cfg, chips: this._chips, ids: [...ids] };
    return this._watched.ids;
  }
  static async getConfigElement() {
    const tag = "atmo-weather-card-editor";
    if (!customElements.get(tag)) {
      const editorUrl = new URL(`./${tag}.js`, import.meta.url);
      editorUrl.searchParams.set("v", EDITOR_HASH);
      await import(editorUrl.href);
    }
    return document.createElement(tag);
  }
  static getStubConfig(hass) {
    const ids = hass ? Object.keys(hass.states) : [];
    return stubConfig(ids.find((id) => id.startsWith("weather.")) || "", hass, "standard");
  }
  getCardSize() {
    return 4;
  }
  // Twelve columns are the whole width of a section.
  getGridOptions() {
    return { min_rows: 2, min_columns: 2, rows: "auto", columns: 12 };
  }
  // CONFIGURATION HELPERS
  _chipVisibility(hass) {
    return this._chips.map(
      (c) => !Array.isArray(c.visibility) || checkConditions(c.visibility, hass),
    );
  }
  _deriveChips(config) {
    const arr = config && config.chips;
    if (Array.isArray(arr) && arr.length > 0) {
      return arr.map((s) => (s && typeof s === "object" ? s : {}));
    }
    return [{}];
  }
  // Corners taken by chips: the chip area and freely placed chips. A full
  // width chip area takes its whole edge.
  _chipCorners(config) {
    const chips = (Array.isArray(config.chips) ? config.chips : []).filter(
      (c) => c && typeof c === "object" && c.entity,
    );
    const taken = [];
    if (
      config.chip_area_hide !== true &&
      chips.some((c) => String(c.position || "").toLowerCase() !== "custom")
    ) {
      const area = String(config.chip_area_position || "bottom-left");
      taken.push(area);
      if (config.chip_area_full_width === true || isFullWidth(config.chip_area_width))
        taken.push(...wholeRow(area));
    }
    for (const c of chips)
      if (String(c.position || "").toLowerCase() === "custom")
        taken.push(String(c.position_anchor || "top-left"));
    if (chips.some((c) => String(c.position || "").toLowerCase() !== "custom" && chipArea(c) === 2)) {
      const two = areaTwoConfig(config);
      const area = String(two.chip_area_position);
      taken.push(area);
      if (isFullWidth(two.chip_area_width)) taken.push(...wholeRow(area));
    }
    return taken;
  }
  _resolveChipPosition() {
    return (this._config && this._config.chip_area_position) || "bottom-left";
  }
  _resolveAxes(sunEntity, themeEntity, sysDark) {
    const mode = this._config.card_color_mode
      ? this._config.card_color_mode.toLowerCase()
      : null;
    const themeValid =
      themeEntity &&
      themeEntity.state !== "unavailable" &&
      themeEntity.state !== "unknown";
    const themeIsNight =
      themeValid && NIGHT_MODES.includes(themeEntity.state.toLowerCase());
    const sunState = sunEntity ? sunEntity.state.toLowerCase() : null,
      sunIsBelowHorizon = sunState === "below_horizon";
    const sunIsNight =
      sunIsBelowHorizon ||
      (sunState !== null && NIGHT_MODES.includes(sunState));
    const isTimeNight =
      mode === "night"
        ? true
        : mode === "day"
          ? false
          : sunEntity
            ? sunIsBelowHorizon
            : themeValid
              ? themeIsNight
              : false;
    // sysDark (hass.themes.darkMode) outranks sun so the card respects
    // the HA system/profile dark-mode setting. Sun is the fallback
    // for setups where hass.themes is unavailable.
    const isThemeDark =
      mode === "dark"
        ? true
        : mode === "light"
          ? false
          : themeValid
            ? themeIsNight
            : sysDark !== undefined
              ? !!sysDark
              : sunEntity
                ? sunIsNight
                : false;
    // image_night_source: "sun" (default) shows the night images while the
    // sky is at night; "theme" follows the color mode like the card colors.
    // Without a sun entity both follow the theme.
    const imageFollowsSun =
      String(this._config.image_night_source || "sun").toLowerCase() !==
      "theme";
    const isImageNight =
      imageFollowsSun && sunEntity
        ? isTimeNight
        : mode === "dark" || mode === "night"
          ? true
          : mode === "light" || mode === "day"
            ? false
            : themeValid
              ? themeIsNight
              : sysDark !== undefined
                ? !!sysDark
                : sunEntity
                  ? sunIsNight
                  : false;
    return { isTimeNight, isThemeDark, isImageNight };
  }
  // ENTITY & STATE HELPERS
  // The entity while it has something to say. Problems go to the console, at
  // most one a minute, so a missing sensor does not flood the log.
  _usableEntity(hass, id) {
    if (!hass || !id) return null;
    const entity = hass.states[id];
    const problem = !entity
      ? "not_found"
      : ["unavailable", "unknown"].includes(entity.state)
        ? entity.state
        : "";
    if (problem) {
      this._reportEntity(id, problem);
      return null;
    }
    this._entityErrors.delete(id);
    return entity;
  }
  // A moon sensor wins; without one, or while it reports nothing useful, the
  // card works out the phase from today's date.
  _updateMoonPhase(moonEntity, now = new Date()) {
    const known = moonEntity && MOON_PHASES[moonEntity.state];
    if (known) {
      if (moonEntity.state === this._moonPhaseState && !this._moonPhaseAuto)
        return;
      this._moonPhaseAuto = false;
      this._moonPhaseState = moonEntity.state;
      this._moonPhaseConfig = known;
      return;
    }
    const p = moonPhaseAt(now);
    const prev = this._moonPhaseConfig;
    if (
      this._moonPhaseAuto &&
      prev &&
      prev.illumination === p.illumination &&
      prev.direction === p.direction
    )
      return;
    this._moonPhaseAuto = true;
    this._moonPhaseState = p.state;
    this._moonPhaseConfig = { illumination: p.illumination, direction: p.direction };
  }
  // Where the sun stands and how strong its light is, as CSS variables and
  // attributes on the card, for card_mod styles such as a shadow under your
  // own house image that follows the sun.
  _updateSunLight(sunEntity, weatherState, atmosphere) {
    if (!this.style || !this.dataset) return;
    const a = (sunEntity && sunEntity.attributes) || {};
    const elev = parseFloat(a.elevation);
    const az = (parseFloat(a.azimuth) * Math.PI) / 180;
    const known = Number.isFinite(elev) && Number.isFinite(az);
    const up = known && elev > 0;
    const light = up
      ? Math.min(1, elev / 10) * (SUN_LIGHT[atmosphere] ?? 0.5)
      : 0;
    const shadow = up ? Math.min(3, 1 / Math.tan((elev * Math.PI) / 180)) : 0;
    const fmt = (v) => (known ? v.toFixed(3) : "");
    this._cssVar(this, "--awc-sun-x", fmt(Math.sin(az)));
    this._cssVar(this, "--awc-sun-y", fmt(Math.cos(az)));
    this._cssVar(this, "--awc-sun-elevation", known ? elev.toFixed(1) : "");
    this._cssVar(this, "--awc-sun-shadow", fmt(shadow));
    this._cssVar(this, "--awc-sun-light", fmt(light));
    if (this.dataset.condition !== weatherState)
      this.dataset.condition = weatherState;
    const daytime = this._isTimeNight ? "night" : "day";
    if (this.dataset.daytime !== daytime) this.dataset.daytime = daytime;
  }
  _reportEntity(id, problem) {
    if (this._entityErrors.get(id) === problem) return;
    this._entityErrors.set(id, problem);
    const now = Date.now();
    if (now - this._lastErrorLog <= 60000) return;
    this._lastErrorLog = now;
    console.warn(`ATMO-WEATHER-CARD: Entity "${id}" is ${problem}`);
  }
  // What an entity (or one of its attributes) shows. text: the way Home
  // Assistant writes it, unit included. raw: the value behind it, null when
  // there is none.
  _readEntity(hass, id, attribute, datePattern) {
    const entity = hass.states[id];
    const raw = entity && (attribute ? entity.attributes[attribute] : entity.state);
    if (raw === undefined || raw === null) return { text: "N/A", raw: null };
    if (typeof raw === "string" && /^\d{4}(-\d\d){2}T\d\d:\d\d/.test(raw)) {
      const date = new Date(raw);
      if (!isNaN(date)) return { text: dateTimeText(date, hass.locale, datePattern), raw };
    }
    return {
      text: attribute ? hass.formatEntityAttributeValue(entity, attribute) : hass.formatEntityState(entity),
      raw,
    };
  }
  // A live value with the chip's own number of decimals (value_precision, 0 to
  // 2). Without one, and for anything that is no number, text stays as it is.
  _withPrecision(chip, lang, raw, text) {
    const digits = parseInt(chip.value_precision, 10);
    const value = numeric(raw);
    if (!Number.isFinite(digits) || !Number.isFinite(value)) return text;
    const fixed = Math.min(Math.max(digits, 0), 2);
    return numberText(value, lang, fixed, fixed);
  }
  // A forecast value: at most forecast_precision decimals, one without it.
  _forecastText(chip, lang, raw) {
    const value = numeric(raw);
    if (!Number.isFinite(value)) return String(raw);
    const digits = parseInt(chip.forecast_precision, 10);
    return numberText(value, lang, Number.isFinite(digits) ? Math.min(Math.max(digits, 0), 20) : 1);
  }
  // FORECAST DATA LAYER
  // Keeps exactly the subscriptions the chips need. Home Assistant sends the
  // forecast once per subscription and again whenever it changes.
  _syncFc() {
    if (!this._hass || !this._hass.connection) return;
    const wanted = this._wantedForecasts();
    for (const key of [...this._fcSubs.keys()]) {
      if (wanted.has(key)) continue;
      this._stopFcSub(key);
      this._fcData.delete(key);
      _fcCache.delete(key);
    }
    for (const key of wanted) if (!this._fcSubs.has(key)) this._startFcSub(key);
  }
  _wantedForecasts() {
    return new Set(this._chips.filter((chip) => chip.forecast && chip.entity).map(forecastKey));
  }
  _startFcSub(key) {
    const { connection } = this._hass || {};
    if (!connection) return;
    const [entity_id, forecast_type] = key.split("|");
    const daily = forecast_type === "daily";
    // The promise is stored at once, so a second call while Home Assistant
    // still answers does not subscribe twice.
    const pending = connection.subscribeMessage(
      ({ forecast }) => this._onFcData(key, forecast || [], daily),
      { type: "weather/subscribe_forecast", entity_id, forecast_type },
    );
    this._fcSubs.set(key, pending);
    pending.catch(() => {
      // Refused: the chip says so, and the next change of the config asks again.
      if (this._fcSubs.get(key) !== pending) return;
      this._fcSubs.delete(key);
      if (this.isConnected && this._wantedForecasts().has(key)) this._onFcData(key, [], daily);
    });
  }
  _stopFcSub(key) {
    const pending = this._fcSubs.get(key);
    this._fcSubs.delete(key);
    pending.then((unsubscribe) => unsubscribe()).catch(() => {});
  }
  _onFcData(key, raw, daily) {
    const processed = upcomingForecast(raw, daily);
    const fp = JSON.stringify(processed);
    const known = this._fcData.get(key);
    if (known && known.fp === fp) return;
    for (const store of [this._fcData, _fcCache]) store.set(key, { processed, fp });
    // Forecast data arrives between state changes, so render it right away.
    this._lastSnapshot = null;
    if (this._hass) this.hass = this._hass;
  }
  // The forecast entry a chip shows and its text. No entry while the forecast
  // is still loading, or when the weather service has none.
  _readForecast(hass, chip, lang) {
    const data = this._fcData.get(forecastKey(chip));
    if (!data) return { text: "", unit: "", entry: null, loading: true };
    const list = data.processed;
    if (!list.length) return { text: forecastUnavailableText(lang), unit: "", entry: null };
    const entry = list[Math.min(forecastOffset(chip), list.length - 1)];
    const attribute = chip.attribute || "condition";
    if (attribute === "condition") {
      const { condition } = entry;
      const words = condition && hass.localize(`component.weather.entity_component._.state.${condition}`);
      return { text: words || condition || "—", unit: "", entry };
    }
    const raw = entry[attribute];
    if (raw === undefined || raw === null) return { text: "N/A", unit: "", entry };
    return {
      text: this._forecastText(chip, lang, raw),
      unit: readingUnit(attribute, attributesOf(hass, chip.entity)),
      entry,
    };
  }
  // Sets a CSS variable when its value changed; an empty value removes it.
  _cssVar(el, name, value) {
    const written = this._written || (this._written = {});
    if (written[name] === value) return;
    written[name] = value;
    if (value) el.style.setProperty(name, value);
    else el.style.removeProperty(name);
  }
  _calculateStatusImage(hass, isNight) {
    for (const rule of this._imageRules || []) {
      if (imageRuleMatches(rule, this._usableEntity(hass, rule.entity)))
        return isNight ? rule.night : rule.day;
    }
    return null;
  }
  // STATE COMPUTATION
  _buildRenderState() {
    const p = this._params,
      isDark = this._isThemeDark,
      isNight = this._isTimeNight;
    const isLight = !isDark; // === this._isLightBackground
    const type = (p && p.type) || "none",
      atm = (p && p.atmosphere) || "",
      state = (this._lastState || "").toLowerCase();
    const isBadWeatherForComets =
      type === "rain" ||
      type === "hail" ||
      type === "lightning" ||
      type === "pouring" ||
      type === "snow" ||
      type === "mix" ||
      OVERCAST_STATES.includes(state);
    const isSevereWeather =
      !!(p && p.thunder) || type === "hail" || type === "pouring";
    const goodWeather =
      state === "sunny" ||
      state === "partlycloudy" ||
      state === "clear-night" ||
      state === "exceptional";
    const isStandalone = !this._isImmersive;
    const isDarkDayImmersive = this._isDarkDayImmersive;
    const glow = this._computeGlowParams(
      state,
      type,
      atm,
      p,
      goodWeather,
      isDark,
      isNight,
      isStandalone,
      isDarkDayImmersive,
    );
    // Dark drops on a light sky; the storm sky is dark by day too.
    const darkSkyByDay = isStandalone && !!(p && p.thunder);
    const rainRgb =
      isLight && !darkSkyByDay ? "58, 72, 100" : "210, 225, 255";
    let starMode = "hidden";
    if (isNight) {
      if (isDark) {
        starMode = "glow";
      } else if (!isStandalone) {
        starMode = "golden";
      }
    }
    const cp = this._computeCloudPalette(
      isDark,
      isNight,
      isLight,
      p,
      type,
      atm,
      isStandalone,
    );
    const cloudGlobalOp = isDark ? 0.7 : 0.84;
    let celestialCloudPalette;
    if (isNight) celestialCloudPalette = isDark ? "moon" : "moonLight";
    else if (isDark) celestialCloudPalette = isStandalone ? "darkDay" : "moon";
    else celestialCloudPalette = p && p.sunCloudWarm ? "warm" : "cool";
    this._sunDiscGrad = this._sunDiscGradR = null;
    this._diffuseGlowCache = null;
    this._moonCache = null;
    this._renderState = {
      isBadWeatherForComets,
      isSevereWeather,
      glow,
      rainRgb,
      cloudGlobalOp,
      starMode,
      celestialCloudPalette,
      cp,
    };
    this._buildTextures();
  }
  _computeGlowParams(
    state,
    type,
    atm,
    p,
    goodWeather,
    isDark,
    isNight,
    isStandalone,
    isDarkDayImmersive,
  ) {
    if (isNight) return null; // moon system handles night
    const isBad = !!(p && p.dark) || BAD_WEATHER_TYPES.has(type);
    const isOvercastType =
      state === "cloudy" ||
      state === "windy" ||
      state === "windy-variant" ||
      state === "fog";
    let active, showDisc, showHalo, drawPhase;
    if (goodWeather) {
      active = true;
      showDisc = true;
      showHalo = true;
      drawPhase = "bg";
    } else if (isStandalone) {
      active = !isDark && isOvercastType && !isBad;
      showDisc = false;
      showHalo = false;
      drawPhase = "mid-post";
    } else {
      active = true;
      showDisc = false;
      showHalo = false;
      drawPhase = isDark ? "mid-pre" : "mid-post";
    }
    if (!active) return null;
    const prof = p.glow || WEATHER_MAP["default"].glow;
    let color = [prof[0], prof[1], prof[2]];
    let intensity = prof[3];
    const breathAmp = prof[4];
    const breathPeriodMul = prof[5];
    let sizeMul = prof[6],
      glowBoost = 1.0,
      auraSizeMul = 1.0,
      auraOpacityMul = 1.0;
    if (isDarkDayImmersive) {
      color = [225, 200, 150];
      intensity *= 0.7;
      sizeMul *= 1.7;
    } else if (isStandalone && isDark && !isNight && goodWeather) {
      color = [225, 200, 150];
      intensity *= 0.7;
    } else if (!isStandalone && !isDark && goodWeather) {
      color = [255, 195, 105];
      intensity *= 1.3;
      glowBoost = 1.3;
    } else if (!isStandalone && !showDisc) {
      intensity *= 1.4;
    }
    if (atm === "mist" || atm === "fog" || (p && p.foggy)) {
      auraSizeMul = 1.25;
      auraOpacityMul = 0.62;
    } else if (atm === "overcast" || atm === "cloudy") {
      auraSizeMul = 1.12;
      auraOpacityMul = 0.78;
    }
    auraOpacityMul *= isStandalone ? 1.08 : 0.78;
    const compOp = showDisc ? null : isDark ? "screen" : "source-over";
    const cacheKey = showDisc
      ? null
      : `${color[0]}_${color[1]}_${color[2]}_${sizeMul.toFixed(2)}`;
    return {
      active: true,
      showDisc,
      showHalo,
      drawPhase,
      color,
      intensity,
      breathAmp,
      breathPeriodMul,
      sizeMul,
      compOp,
      cacheKey,
      glowBoost,
      auraSizeMul,
      auraOpacityMul,
    };
  }
  _computeCloudPalette(isDark, isNight, isLight, p, type, atm, isStandalone) {
    let mood;
    if (isDark && isNight) {
      mood = "darkNight";
    } else if (isDark) {
      mood = isStandalone ? "darkDay" : "darkNight";
    } else if ((p && p.dark) || BAD_WEATHER_TYPES.has(type) || (p && p.foggy)) {
      mood =
        p && p.thunder
          ? "lightThunder"
          : STORM_TYPES.has(type)
            ? "lightStorm"
            : "lightRain";
    } else if (atm === "fair" || atm === "clear") {
      mood = "lightFair";
    } else if (atm === "overcast" || atm === "cloudy") {
      mood = "lightOvercast";
    } else {
      mood = "lightDefault";
    }
    const pal = CLOUD_PALETTES[mood];
    const litR = pal[0],
      litG = pal[1],
      litB = pal[2],
      midR = pal[3],
      midG = pal[4],
      midB = pal[5];
    const shadowR = pal[6],
      shadowG = pal[7],
      shadowB = pal[8],
      ambient = pal[9],
      highlightOffsetBase = pal[10],
      hOffset = pal[11];
    const isBadType = LIGHT_BAD_BOOST_TYPES.has(type) || (p && p.foggy);
    const isRainyBoost = isLight && !isDark && isBadType;
    const isStormOverride =
      isRainyBoost && ((p && p.thunder) || STORM_TYPES.has(type));
    const rainyOpacityMul =
      isRainyBoost && !isStormOverride && !this._isImmersive ? 1.1 : 1.0;
    return {
      litR,
      litG,
      litB,
      midR,
      midG,
      midB,
      shadowR,
      shadowG,
      shadowB,
      ambient,
      highlightOffsetBase,
      hOffset,
      rainyOpacityMul,
    };
  }
  _handleWeatherChange(weatherState, newParams, hasNightChanged) {
    const oldParams = this._params,
      typeChanged = !oldParams || oldParams.type !== newParams.type,
      stateChanged = this._lastState !== weatherState,
      // New measured cloud cover or precipitation needs a new scene.
      amountChanged =
        !!oldParams &&
        (oldParams.cloud !== newParams.cloud ||
          oldParams.count !== newParams.count ||
          oldParams.overcast !== newParams.overcast);
    this._lastState = weatherState;
    if (typeChanged || stateChanged || hasNightChanged || amountChanged) {
      this._params = newParams;
      this._buildRenderState();
      if (this.isConnected) {
        // Defer heavy _initParticles (includes _bakeAllClouds) when the
        // card is off-screen. The dirty flag is consumed by
        // _handleVisibilityChange when the card scrolls into view.
        if (this._isVisible) {
          setTimeout(() => {
            try {
              this._initParticles();
            } catch (e) {
              console.error("ATMO-WEATHER-CARD: _initParticles failed", e);
            }
            if (this._width > 0) this._lastInitWidth = this._width;
            this._startAnimation();
          }, 0);
        } else {
          this._needsReinit = true;
        }
      }
    } else {
      this._params = newParams;
    }
  }
  _applyGoldenHour(sunEntity, params) {
    if (!(this._elements && this._elements.root)) return;
    const root = this._elements.root;
    const atm = (params && params.atmosphere) || "";
    const inactive =
      this._isTimeNight ||
      (this._fx && this._fx.goldenHour === false) ||
      (atm !== "clear" && atm !== "fair" && atm !== "exceptional");
    if (inactive) {
      this._cssVar(root, "--gh-wash", "0");
      this._cssVar(root, "--ambient-dim", "0");
      return;
    }
    let t = 0;
    if (
      sunEntity &&
      sunEntity.attributes &&
      sunEntity.attributes.elevation !== undefined
    ) {
      const e = parseFloat(sunEntity.attributes.elevation);
      if (e <= 18 && e > 2) {
        const s = 1 - (e - 2) / 16;
        t = s * s * s;
      } else if (e <= 2 && e >= -6) {
        t = (e + 6) / 8;
      }
    }
    if (t < 0.01) {
      this._cssVar(root, "--gh-wash", "0");
      this._cssVar(root, "--ambient-dim", "0");
      return;
    }
    const i = Math.min(1, t);
    const ghRgb = `255, ${Math.round(250 - 60 * i)}, ${Math.round(240 - 160 * i)}`;
    this._cssVar(root, "--g-rgb", ghRgb);
    const baseOp = parseFloat((this._written || {})["--g-op"]) || 0.45;
    this._cssVar(
      root,
      "--g-op",
      Math.min(0.95, baseOp + 0.25 * i).toFixed(3));
    const cw = this._cachedDimensions.width / (this._cachedDimensions.dpr || 1);
    const ch =
      this._cachedDimensions.height / (this._cachedDimensions.dpr || 1);
    if (cw > 0 && ch > 0) {
      const cel = this._getCelestialPosition(cw, ch),
        dx = Math.max(cel.x, cw - cel.x),
        dy = Math.max(cel.y, ch - cel.y);
      const baseR = Math.ceil(Math.sqrt(dx * dx + dy * dy) * 0.3);
      this._cssVar(
        root,
        "--c-r",
        `${Math.round(baseR * (1 + 0.8 * i))}px`);
    }
    this._cssVar(root, "--gh-wash", (0.34 * i).toFixed(3));
    this._cssVar(root, "--ambient-dim", (0.14 * i).toFixed(3));
  }
  _getCelestialPosition(w, h) {
    const mode = this._config.celestial_position;
    if (mode === "dynamic_sun" || mode === "dynamic_both") {
      const dyn = this._computeDynamicCelestial(mode);
      if (dyn) {
        const bodyR = this._celestialSize ? this._celestialSize / 2 : 31;
        return {
          x: bodyR + (w - 2 * bodyR) * dyn.t,
          y: bodyR + (h * 0.85 - bodyR) * (1 - dyn.y01),
        };
      }
    }
    const align = (
      this._config.celestial_alignment || "top-left"
    ).toLowerCase();
    const [vSide, hSide] = anchorSides(align);
    const ox = parseInt(this._config.celestial_x, 10) || 0;
    const oy = parseInt(this._config.celestial_y, 10) || 0,
      bodyR = this._celestialSize ? this._celestialSize / 2 : 31;
    let x, y;
    if (hSide === "center") x = w / 2 + ox;
    else if (hSide === "right") x = w - ox - bodyR;
    else x = ox + bodyR;
    if (vSide === "center") y = h / 2 + oy;
    else if (vSide === "bottom") y = h - oy - bodyR;
    else y = oy + bodyR;
    return { x, y };
  }
  _computeDynamicCelestial(mode) {
    const isNight = this._isTimeNight;
    if (mode === "dynamic_sun" && isNight) return null;
    const _hassStates = this._hass && this._hass.states;
    const sunEntity =
      _hassStates && _hassStates[this._config.sun_entity || "sun.sun"];
    const attrs = sunEntity && sunEntity.attributes;
    if (!attrs) return null;
    const nextRise = Date.parse(attrs.next_rising);
    const nextSet = Date.parse(attrs.next_setting);
    if (!isFinite(nextRise) || !isFinite(nextSet)) return null;
    const now = Date.now();
    const dayMs = 86400000;
    // Home Assistant moves next_rising / next_setting to the next day at the
    // event, but the sun state can follow a few minutes later. In that window
    // the events come in the wrong order, so keep the body at the horizon it
    // is about to leave or has just reached instead of counting back 24 h.
    const nearHorizon = 6 * 3600000;
    let t;
    if (isNight) {
      if (nextRise > nextSet) t = nextSet - now < nearHorizon ? 0 : 1;
      else {
        const thisSet = nextSet - dayMs;
        t = (now - thisSet) / (nextRise - thisSet);
      }
    } else if (nextSet > nextRise) {
      t = nextRise - now < nearHorizon ? 0 : 1;
    } else {
      const thisRise = nextRise - dayMs;
      t = (now - thisRise) / (nextSet - thisRise);
    }
    if (!isFinite(t)) return null;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;
    let y01;
    if (isNight) {
      y01 = Math.sin(Math.PI * t);
    } else {
      const elev = parseFloat(attrs.elevation);
      y01 = isFinite(elev)
        ? Math.max(0, Math.min(1, elev / 60))
        : Math.sin(Math.PI * t);
    }
    return { t, y01 };
  }
  // Optional wind compass over the scene. Hidden without a bearing.
  _updateWindCompass(hass, data) {
    const el = this._elements && this._elements.compass;
    const cfg = this._compass;
    if (!el || !cfg) return;
    if (data) this._compassData = data;
    const d = this._compassData;
    if (cfg.style === "off" || !d || d.bearing == null) {
      el.hidden = true;
      return;
    }
    const lang = editorLanguage(hass || this._hass);
    const sig = `${cfg.style}|${cfg.position}|${lang}|${cfg.background}`;
    let angle = unwrapAngle(this._compassAngle, d.bearing);
    if (sig !== this._compassSig) {
      this._compassSig = sig;
      el.innerHTML = compassMarkup(cfg.style, cfg.position, lang, cfg.background);
      this._scheduleCompassFit();
      // A new compass starts at the current bearing instead of turning to it.
      angle = d.bearing;
    } else if (Math.abs(angle) > 360) {
      // Keep the unwrapped angle near zero: shift the current position by
      // whole turns without a transition, which looks the same, then ease on.
      const shift = Math.round(angle / 360) * 360;
      const rotating = el.querySelectorAll(".cmp-rot, .cmp-band");
      for (const g of rotating) g.style.transition = "none";
      applyCompassAngle(el, cfg.style, this._compassAngle - shift);
      void el.offsetWidth;
      for (const g of rotating) g.style.transition = "";
      angle -= shift;
    }
    this._compassAngle = angle;
    applyCompassAngle(el, cfg.style, angle);
    const parts = compassLabel({
      bearing: d.bearing,
      lang,
      speed: d.speed,
      speedUnit: d.unit,
      show: cfg.show,
    });
    const label = el.querySelector(".cmp-label");
    if (label) {
      const text = parts.join("|");
      if (label.dataset.text !== text) {
        label.dataset.text = text;
        const span = (txt, cls) => {
          const s = document.createElement("span");
          s.textContent = txt;
          if (cls) s.className = cls;
          return s;
        };
        // The tick ring shows the speed as a number with its unit below.
        label.replaceChildren(
          ...parts.flatMap((p) =>
            cfg.style === "ticks" && /^[\d.,]+ \S+$/.test(p)
              ? [span(p.split(" ")[0]), span(p.split(" ")[1], "cmp-unit")]
              : [span(p)],
          ),
        );
      }
    }
    const box = el.firstElementChild;
    if (box)
      box.setAttribute(
        "aria-label",
        `${compassPoint(d.bearing, lang)} ${Math.round(d.bearing)}°`,
      );
    this._updateCompassScale();
    el.hidden = this._compassNoRoom;
  }
  // wind_compass_position "auto": after the chips are laid out, try the
  // places in order and keep the first where the compass covers no chip.
  // With none free (a card full of chips, like the panel layout) the compass
  // stays hidden; a position you pick yourself is always kept.
  _scheduleCompassFit() {
    if (this._compassFitFrame || !this._compass || !this._compass.auto) return;
    this._compassFitFrame = requestAnimationFrame(() => {
      this._compassFitFrame = null;
      this._fitCompass();
    });
  }
  _fitCompass() {
    const el = this._elements && this._elements.compass;
    const cfg = this._compass;
    const box = el && el.firstElementChild;
    if (!box || !cfg || !cfg.auto || !this.shadowRoot) return;
    const d = this._compassData;
    if (cfg.style === "off" || !d || d.bearing == null) return;
    const pad = 2;
    const chips = [...this.shadowRoot.querySelectorAll(".chip, .chip-ring-wrap")]
      .filter((c) => !el.contains(c))
      .map((c) => c.getBoundingClientRect())
      .filter((r) => r.width > 0 && r.height > 0);
    const covers = (r) =>
      chips.some((c) => r.left < c.right - pad && r.right > c.left + pad && r.top < c.bottom - pad && r.bottom > c.top + pad);
    const place = (pos) => {
      for (const cls of [...box.classList]) if (cls.startsWith("cmp-pos-")) box.classList.remove(cls);
      box.classList.add(`cmp-pos-${pos}`);
    };
    el.hidden = false;
    let found = null;
    for (const pos of cfg.candidates) {
      place(pos);
      const r = box.getBoundingClientRect();
      // Nothing to measure (no layout yet): keep the place from the config.
      if (!r.width || !r.height) {
        found = cfg.position;
        break;
      }
      if (!covers(r)) {
        found = pos;
        break;
      }
    }
    place(found || cfg.position);
    this._compassNoRoom = !found;
    el.hidden = this._compassNoRoom;
  }
  // The compass grows with the card height, within limits.
  _updateCompassScale() {
    const el = this._elements && this._elements.compass;
    if (!el) return;
    const dims = this._cachedDimensions;
    const h = dims && dims.height ? dims.height / (dims.dpr || 1) : 0;
    const style = this._compass && this._compass.style;
    const min = COMPASS_MIN_SCALE[style] || 0.7;
    const scale = h ? Math.min(1.15, Math.max(min, h / 300)) : Math.max(1, min);
    if (scale !== this._compassScale) {
      this._compassScale = scale;
      el.style.setProperty("--_cmp-scale", scale.toFixed(3));
    }
  }
  // DOM & STYLES
  // The `css` option: own styles inside the card, without card_mod. They come
  // last, so they win over the card's own rules of the same weight.
  _applyOwnCss(css) {
    const text = typeof css === "string" ? css.trim() : "";
    let el = this._ownCssEl;
    if (!text) {
      if (el) el.remove();
      this._ownCssEl = null;
      return;
    }
    if (!el) {
      el = document.createElement("style");
      el.id = "awc-own-css";
      this._ownCssEl = el;
    }
    if (el.textContent !== text) el.textContent = text;
    if (el.parentNode !== this.shadowRoot || el !== this.shadowRoot.lastElementChild)
      this.shadowRoot.append(el);
  }
  _initDOM() {
    if (this._initialized) return;
    this._initialized = true;
    const { card_offset: offset } = this._config;
    if (offset) this.style.margin = offset;
    this.shadowRoot.innerHTML = `<style>${buildStyles()}</style>${CARD_MARKUP}`;
    const el = (id) => this.shadowRoot.getElementById(id);
    this._elements = {
      root: el("card-root"),
      bg: el("bg-canvas"),
      mid: el("mid-canvas"),
      fg: el("fg-canvas"),
      spill: el("spill-canvas"),
      frost: el("frost"),
      compass: el("wind-compass"),
      imageSlot: el("image-slot"),
      img: el("image-slot").firstElementChild,
      textWrapper: el("text-wrapper"),
      chipsGroup: el("chips-group"),
      chipsRow: el("chips-row"),
      chipsGroup2: el("chips-group-2"),
      chipsRow2: el("chips-row-2"),
      customCardsWrapper: el("custom-cards-wrapper"),
    };
    this._wireImage(this._elements.img);
    for (const row of [this._elements.chipsRow, this._elements.chipsRow2]) {
      row.addEventListener("click", (e) => this._handleChipClick(e));
      // A scrolling chip row takes the curve along.
      row.addEventListener("scroll", () => this._scheduleCurve(), { passive: true });
    }
    const contexts = {};
    for (const layer of ["bg", "mid", "fg"]) {
      const ctx = this._elements[layer].getContext("2d", { alpha: true, willReadFrequently: false });
      if (!ctx) {
        console.error("ATMO-WEATHER-CARD: Failed to get canvas context");
        return;
      }
      ctx.imageSmoothingQuality = "high";
      contexts[layer] = ctx;
    }
    this._ctxs = contexts;
  }
  // The spill canvas: as wide as the card, SPILL_HEIGHT below it.
  // True when the card crossed the width where the wide layout changes.
  _layoutNeedsWidth(width) {
    const src = this._sourceConfig;
    if (!src || String(src.card_layout || "").trim().toLowerCase() !== "wide") return false;
    const before = (this._layoutWidth || 0) > 0 && this._layoutWidth < WIDE_MIN_WIDTH;
    const now = width > 0 && width < WIDE_MIN_WIDTH;
    return before !== now;
  }
  _prepareSpill(w, dpr) {
    const canvas = this._elements && this._elements.spill;
    if (!this._spillOn || !canvas) {
      this._spill = null;
      return;
    }
    const pw = Math.max(1, Math.floor(w * dpr)),
      ph = Math.max(1, Math.floor(SPILL_HEIGHT * dpr));
    if (!this._spill || canvas.width !== pw || canvas.height !== ph) {
      canvas.width = pw;
      canvas.height = ph;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${SPILL_HEIGHT}px`;
      this._spill = { ctx: canvas.getContext("2d"), h: SPILL_HEIGHT };
    }
    const ctx = this._spill.ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, SPILL_HEIGHT);
  }
  _clearAllParticles() {
    if (this._cloudAtlases) {
      for (let i = 0; i < this._cloudAtlases.length; i++) {
        const a = this._cloudAtlases[i];
        a.canvas.width = 0;
        a.canvas.height = 0;
      }
      this._cloudAtlases = null;
    }
    this._cloudScratch = null;
    this._atmoCache = null;
    this._mistBanks = null;
    for (const key of PARTICLE_ARRAYS) this[key] = [];
    this._flashHold = 0;
    if (this._milkyWay) {
      this._milkyWay.width = 0;
      this._milkyWay = null;
    }
  }
  // DOM UPDATES
  _updateStandaloneStyles(isNight, newParams) {
    const root = this._elements.root,
      atm = newParams.atmosphere || "";
    const w = this._cachedDimensions.width / (this._cachedDimensions.dpr || 1);
    // === GLOW VARIABLES — all modes (standalone + immersive) ===
    // Default --g-op: 0 in CSS; nothing shows until JS sets values.
    if (w > 0) {
      const h =
        this._cachedDimensions.height / (this._cachedDimensions.dpr || 1);
      const celestial = this._getCelestialPosition(w, h);
      this._cssVar(root, "--c-x", `${celestial.x}px`);
      this._cssVar(root, "--c-y", `${celestial.y}px`);
      if (h > 0) {
        const dx = Math.max(celestial.x, w - celestial.x),
          dy = Math.max(celestial.y, h - celestial.y);
        this._cssVar(
          root,
          "--c-r",
          `${Math.ceil(Math.sqrt(dx * dx + dy * dy) * 0.3)}px`);
      }
    }
    if (this._isTimeNight) {
      const _mpcIllum =
        this._moonPhaseConfig && this._moonPhaseConfig.illumination;
      const illum = _mpcIllum != null ? _mpcIllum : 1.0;
      const nightWeatherOp = {
        storm: 0.08,
        pouring: 0.1,
        rain: 0.14,
        snow: 0.22,
        overcast: 0.28,
        windy: 0.28,
        mist: 0.2,
        fog: 0.2,
        fair: 0.8,
      };
      const weatherFactor =
          nightWeatherOp[atm] != null ? nightWeatherOp[atm] : 1.0,
        nightOp = (0.2 + illum * 0.3) * weatherFactor,
        forcedLight = !this._isThemeDark;
      let moonRgb;
      if (forcedLight) {
        moonRgb = "100,125,175";
      } else {
        moonRgb = this._isLightBackground ? "218,228,255" : "190,210,255";
      }
      this._cssVar(root, "--g-rgb", moonRgb);
      this._cssVar(root, "--g-op", nightOp.toFixed(3));
    } else {
      const dayWeatherOp = {
        storm: 0.06,
        pouring: 0.08,
        rain: 0.1,
        snow: 0.16,
        mist: 0.16,
        fog: 0.16,
        overcast: 0.26,
        windy: 0.24,
        fair: 0.38,
        clear: 0.55,
        exceptional: 0.55,
      };
      const dayOp = dayWeatherOp[atm] != null ? dayWeatherOp[atm] : 0.45;
      const coolGlow =
        atm === "overcast" ||
        atm === "mist" ||
        atm === "windy" ||
        atm === "fog";
      const badGlow =
        atm === "storm" ||
        atm === "pouring" ||
        atm === "rain" ||
        atm === "snow";
      const dayRgb = badGlow
        ? "232, 240, 252"
        : coolGlow
          ? "240, 245, 255"
          : "255, 248, 232";
      this._cssVar(root, "--g-rgb", dayRgb);
      this._cssVar(root, "--g-op", dayOp.toFixed(3));
    }
    const isDarkScheme = this._isThemeDark;
    root.classList.toggle("scheme-night", isDarkScheme);
    root.classList.toggle("scheme-day", !isDarkScheme);
    root.classList.toggle("time-day", !this._isTimeNight);
    if (this._isImmersive) {
      if (this._prevStyleSig !== null) {
        root.classList.remove("standalone", ...WEATHER_CLASSES);
        this._prevStyleSig = null;
      }
      return;
    }
    const styleSig = `${isDarkScheme}_${this._isTimeNight}_${atm}_${this._moonPhaseState}`;
    if (this._prevStyleSig === styleSig) return;
    this._prevStyleSig = styleSig;
    root.classList.add("standalone");
    root.classList.remove(...WEATHER_CLASSES);
    const weatherClass = ATMOSPHERE_CSS[atm];
    if (weatherClass) root.classList.add(weatherClass);
  }
  // The look the options ask for, as CSS variables and classes. Only what
  // changed since the last time is written.
  _applyConfigStyles() {
    if (!this._elements || !this._elements.chipsRow) return;
    const cfg = this._config;
    const { root, textWrapper } = this._elements;
    const setVar = (name, value) => this._cssVar(root, name, value);
    for (const [name, option] of CARD_VARS) setVar(name, varValue(option, cfg[option]));
    // Bare numbers become pixels: a plain 0 is no length inside the calc()
    // that places the picture. The calc() needs one value per direction.
    const padding = cssLengths(cfg.card_padding);
    const [vertical = "", horizontal = vertical] = padding.split(/\s+/);
    setVar("--awc-card-padding", padding);
    setVar("--_awc-pad-v", vertical);
    setVar("--_awc-pad-h", horizontal);
    setShown(textWrapper, cfg.card_hide_text !== true);
    const [first, second] = this._chipAreas();
    setShown(first.row, cfg.chip_area_hide !== true);
    this._applyAreaStyles(first, setVar);
    // The second area sits inside the card and would inherit the variables of
    // the first one: what it does not set itself becomes "initial".
    this._applyAreaStyles(second, (name, value) => {
      if (isNews(second.seen, name, value)) second.group.style.setProperty(name, value || "initial");
    });
  }
  // The two chip areas: their options, their elements and what was applied to
  // them last (seen).
  _chipAreas() {
    const { chipsRow, chipsGroup, chipsRow2, chipsGroup2 } = this._elements;
    const [seen1, seen2] = this._areaSeen || (this._areaSeen = [{}, {}]);
    return [
      { n: 1, cfg: this._config, row: chipsRow, group: chipsGroup, seen: seen1 },
      { n: 2, cfg: this._area2Config || areaTwoConfig(this._config), row: chipsRow2, group: chipsGroup2, seen: seen2 },
    ];
  }
  // Layout and look of one chip area. c holds the values set last time (the
  // card itself for the first area), setVar sets a CSS variable.
  _applyAreaStyles({ cfg, row, group, seen }, setVar) {
    for (const [name, option] of AREA_VARS) setVar(name, varValue(option, cfg[option]));
    const columns = parseInt(cfg.chip_area_columns, 10);
    setVar("--awc-row-columns", columns > 0 ? `${columns}` : "");
    const layout = lowerText(cfg.chip_area_layout || CONFIG_DEFAULTS.chip_area_layout);
    if (isNews(seen, "layout", layout)) {
      setOneClass(row, "row-", AREA_LAYOUTS, layout);
      // A grid leaves the group as it is.
      setOneClass(group, "has-row-", AREA_LAYOUTS.filter((name) => name !== "grid"), layout);
    }
    // chip_area_scroll_count: so many chips share the visible part of the row.
    const visible = Math.max(parseInt(cfg.chip_area_scroll_count, 10) || 0, 0);
    const gap = cssLengths(cfg.chip_area_gap) || "8px";
    if (isNews(seen, "visible", `${visible} ${gap} ${layout}`)) {
      const share = visible ? `calc((100% - ${visible - 1} * ${gap}) / ${visible})` : "";
      row.classList.toggle("has-visible-count", visible > 0);
      row.style.setProperty("--awc-chip-basis", share);
      row.style.setProperty("--awc-chip-basis-v", layout === "vertical-scroll" ? share : "");
    }
    const grouped = cfg.chip_area_grouped === true;
    const box = grouped && cfg.chip_area_background === true ? resolveBackgroundStyle(cfg) : "";
    if (isNews(seen, "box", `${grouped} ${box}`)) {
      group.classList.toggle("grouped", grouped);
      group.classList.toggle("with-bg", box !== "");
      setOneClass(group, "", BACKGROUND_STYLES, box);
    }
    row.classList.toggle("has-separator", cfg.chip_area_separator === true);
    row.classList.toggle("full-width", cfg.chip_area_full_width === true);
    const align = lowerText(cfg.chip_area_align || CONFIG_DEFAULTS.chip_area_align);
    if (isNews(seen, "align", align)) setOneClass(row, "align-", CHIP_ALIGNS, align);
  }
  // Brings a row up to date. Chips that did not change keep their element, so
  // running text and gauges go on without a jump.
  _patchRow(row, chips, seen) {
    const before = seen.sigs || [];
    const sigs = chips.map((chip) => chip.sig);
    seen.sigs = sigs;
    const fresh = (chip) => {
      const holder = document.createElement("template");
      holder.innerHTML = chip.html;
      return holder.content.firstElementChild;
    };
    const elements = chips.map((chip, i) => (before[i] === sigs[i] ? null : fresh(chip)));
    const samePlaces =
      before.length === sigs.length &&
      row.children.length === sigs.length &&
      elements.every((el, i) => el || before[i] === sigs[i]);
    if (samePlaces) elements.forEach((el, i) => el && row.children[i].replaceWith(el));
    else row.innerHTML = chips.map((chip) => chip.html).join("");
  }
  // Puts one area's chips into its row. True when the row was rebuilt.
  // Puts one area's chips into its row. True when something in it changed.
  _renderAreaRow({ n, row, seen }, chips) {
    if (!isNews(seen, "chips", chips.map((chip) => chip.sig).join("§"))) return false;
    this._patchRow(row, chips, seen);
    row.classList.toggle("has-enhanced-child", chips.some((chip) => chip.isEnhanced));
    this._animateGauges(row, `area${n}`);
    return true;
  }
  // Everything in front of the sky: chips, the temperature curve and the place
  // of the embedded cards.
  _updateTextElements(hass, lang, weatherState = "default") {
    if (!this._elements || !this._elements.chipsRow) return;
    this._applyConfigStyles();
    const cfg = this._config;
    const areas = this._chipAreas();
    const looks = areas.map(({ cfg: own }) => ({
      filled: own.chip_area_background === true,
      background: resolveBackgroundStyle(own),
      format: lowerText(own.chip_style),
    }));
    // A layout can offer more tiles than it shows (_layoutMax): the first ones
    // with a value fill the places, so a missing value leaves no gap.
    const taken = {};
    const rendered = this._chips.map((chip, idx) => {
      const { filled, background, format } = looks[chipArea(chip) - 1];
      const render = (c) => this._renderChip(c, idx, hass, weatherState, lang, filled, background, format);
      const result = render(chip);
      const group = chip._layoutGroup;
      if (!group || !result.html) return result;
      taken[group] = (taken[group] || 0) + 1;
      return taken[group] > chip._layoutMax ? render({ ...chip, entity: "" }) : result;
    });
    let changed = false;
    for (const area of areas) {
      area.chips = rendered.filter((r, i) => !r.isFree && chipArea(this._chips[i]) === area.n);
      // An area shows only while it holds a chip. With only freely placed
      // chips the first area stayed as an empty box with its background
      // (a small white pill in the corner of the Home layout's bar).
      const hidden = area.cfg.chip_area_hide === true || cfg.chip_area_hide === true;
      setShown(area.group, !hidden && area.chips.some((r) => r.html));
      changed = this._renderAreaRow(area, area.chips) || changed;
    }
    const free = rendered.filter((r) => r.isFree);
    const freeSig = free.map((r) => r.sig).join("§");
    if (this._freeSig !== freeSig) {
      this._freeSig = freeSig;
      this._renderFreeChips(free);
      changed = true;
    }
    if (changed) this._refreshMarqueeObservation();
    this._feedStateIcons(rendered, hass, changed);

    const curveOf = (list) =>
      list
        .filter((r) => r.fcEntry && r.attribute === "temperature")
        .map((r) => ({
          idx: r.idx,
          hi: Number(r.fcEntry.temperature),
          lo: r.fcEntry.templow == null ? NaN : Number(r.fcEntry.templow),
          unit: r.fcUnit,
        }));
    const firstCurve = curveOf(areas[0].chips);
    this._curveArea = firstCurve.length >= 2 ? areas[0] : areas[1];
    this._curvePoints = firstCurve.length >= 2 ? firstCurve : curveOf(areas[1].chips);
    this._scheduleCurve();
    this._scheduleCompassFit();

    const position = this._resolveChipPosition();
    [position, areas[1].cfg.chip_area_position].forEach((wanted, i) => {
      const name = oneOf(String(wanted).replace(/^\s*center-/i, ""), AREA_SPOTS, "bottom-left");
      if (!isNews(areas[i].seen, "position", name)) return;
      for (const el of [areas[i].row, areas[i].group]) setPositionClass(el, name);
    });
    this._placeCustomCards(lowerText(cfg.custom_cards_position), position);
  }
  // Freely placed chips, each in a box of its own at its anchor.
  _renderFreeChips(chips) {
    const { textWrapper } = this._elements;
    for (const old of textWrapper.querySelectorAll(".chip-free")) old.remove();
    for (const chip of chips) {
      const box = document.createElement("div");
      box.className = chip.isBehind ? "chip-free behind" : "chip-free";
      box.innerHTML = chip.html;
      const [vertical, horizontal] = anchorSides(chip.posAnchor);
      const shift = [];
      // "pad" is the card's own padding. In the middle of an axis the offset
      // counts from the center: right and down.
      const place = (side, start, offset, padding, half) => {
        if (side !== "center") box.style[side] = offset === "pad" ? padding : cssLength(offset);
        else {
          box.style[start] = offset === "pad" ? "50%" : `calc(50% + ${cssLength(offset)})`;
          shift.push(half);
        }
      };
      place(horizontal, "left", chip.posX, PAD_X, "translateX(-50%)");
      place(vertical, "top", chip.posY, PAD_Y, "translateY(-50%)");
      box.style.transform = shift.join(" ");
      if (chip.width) {
        box.style.width = `calc(${chip.width})`;
        box.style.maxWidth = `calc(100% - 2 * ${PAD_X})`;
      }
      box.addEventListener("click", (e) => this._handleChipClick(e));
      this._animateGauges(box, "free");
      textWrapper.append(box);
    }
  }
  // Home Assistant's own state icons need the entity itself, not only markup.
  _feedStateIcons(rendered, hass, changed) {
    if (changed || !this._stateIcons)
      this._stateIcons = [...this._elements.textWrapper.querySelectorAll(".chip ha-state-icon")].map(
        (el) => [el, Number(el.closest(".chip").dataset.idx)],
      );
    for (const [el, idx] of this._stateIcons) {
      const stateObj = rendered[idx] && rendered[idx].iconEntity;
      if (stateObj && (el.stateObj !== stateObj || el.hass !== hass)) Object.assign(el, { hass, stateObj });
    }
  }
  // Embedded cards sit where custom_cards_position says, else at the bottom on
  // the side the chips leave free.
  _placeCustomCards(wanted, chipPosition) {
    const box = this._elements.customCardsWrapper;
    const sideIn = (text, sides) => sides.find((side) => text.includes(side));
    const sides = ["left", "right", "center"];
    const chipSide = sideIn(chipPosition, sides);
    const opposite = { left: "right", right: "left" }[chipSide] || "center";
    const side = wanted ? sideIn(wanted, sides) : opposite;
    const level = sideIn(wanted, ["top", "bottom", "center"]) || "bottom";
    setOneClass(box, "cc-text-", ["left", "right", "hcenter"], side === "center" ? "hcenter" : side);
    setOneClass(box, "cc-align-", ["top", "center", "bottom"], level);
  }
  // forecast_curve: a temperature curve over the forecast chips of the chip
  // area. Drawn a frame later, once the chips have their size.
  _scheduleCurve() {
    if (this._curveFrame || !this._elements) return;
    this._curveFrame = requestAnimationFrame(() => {
      this._curveFrame = null;
      this._drawCurve();
    });
  }
  _drawCurve() {
    const els = this._elements;
    if (!els || !els.chipsGroup || !this._config) return;
    const area = this._curveArea || this._chipAreas()[0];
    const { group } = area;
    const mode = curveMode(this._config.forecast_curve);
    const pts = mode ? this._curvePoints || [] : [];
    let svg = this._curveSvg;
    const gb = group.getBoundingClientRect();
    const xs = [];
    for (const p of pts) {
      const el = area.row.querySelector(`[data-idx="${p.idx}"]`);
      if (!el) continue;
      const b = el.getBoundingClientRect();
      xs.push(b.left + b.width / 2 - gb.left);
    }
    const height = curveHeight(this._config.forecast_curve_height);
    const below = String(area.cfg.chip_area_position || "bottom").startsWith("top");
    const sig = `${mode}|${height}|${below}|${gb.width.toFixed(0)}|${xs.map((x) => x.toFixed(0)).join(",")}|${pts.map((p) => `${p.hi}/${p.lo}/${p.unit}`).join(",")}`;
    if (sig === this._curveSig && (!svg || svg.isConnected)) return;
    this._curveSig = sig;
    if (!this._curveId) this._curveId = `awc-curve-${++_curveIds}`;
    const markup =
      gb.width && xs.length === pts.length
        ? curveMarkup({
            mode,
            xs,
            his: pts.map((p) => p.hi),
            los: pts.map((p) => p.lo),
            celsius: pts.map((p) => toCelsius(p.hi, p.unit)),
            height,
            id: this._curveId,
          })
        : "";
    if (!markup) {
      if (svg) svg.remove();
      this._curveSvg = null;
      return;
    }
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.id = "forecast-curve";
      svg.setAttribute("aria-hidden", "true");
      this._curveSvg = svg;
    }
    if (svg.parentNode !== group) group.appendChild(svg);
    svg.classList.toggle("below", below);
    svg.setAttribute("height", String(height));
    svg.setAttribute("viewBox", `0 0 ${gb.width.toFixed(1)} ${height}`);
    svg.innerHTML = markup;
  }
  // Rings and bars grow from the value they showed last to the new one. The
  // start value is set now and the real one a frame later, CSS does the rest.
  _animateGauges(container, scope) {
    const shown = this._gaugeShown || (this._gaugeShown = new Map());
    for (const [selector, variable, empty] of GAUGE_PARTS)
      for (const el of container.querySelectorAll(selector)) {
        const id = `${scope}${selector}${el.closest("[data-idx]").dataset.idx}`;
        // Kept on the element: a second update before the next frame would read
        // the start value back as the goal.
        const goal = el.gaugeGoal || (el.gaugeGoal = el.style.getPropertyValue(variable).trim() || empty);
        el.style.setProperty(variable, shown.get(id) ?? empty);
        shown.set(id, goal);
        requestAnimationFrame(() => el.style.setProperty(variable, goal));
      }
  }
  // One chip as markup, with what the card needs to place it. sig changes
  // whenever the chip has to be drawn again.
  _renderChip(chip, idx, hass, weatherState, lang, rowBg, bgStyle, chipFormat) {
    if (!this._chipHasContent(chip, idx, hass)) return { html: "", sig: `skip-${idx}`, idx, isFree: false };
    // type: sun_path draws the sun's arc; the arc is its icon.
    const isSunPath = chip.type === "sun_path";
    const sunPath = isSunPath ? sunPathState(hass.states[chip.entity]) : null;
    const reading = this._chipReading(chip, hass, lang);
    const icon = this._chipIcon(chip, hass, reading, weatherState);
    const showIcon = !isSunPath && chip.hide_icon !== true;
    const showLabel = chip.hide_label !== true;
    const showValue = chip.hide_value !== true;
    const format = oneOf(chip.style || chipFormat, CHIP_FORMATS, "inline");
    const isEnhanced = format !== "inline";
    const overflow = {
      value: oneOf(chip.overflow, OVERFLOWS, "ellipsis"),
      label: oneOf(chip.label_overflow, OVERFLOWS, "ellipsis"),
      sub: oneOf(chip.sub_value_overflow, OVERFLOWS, "ellipsis"),
    };
    const runs = (part) => overflow[part] === "marquee";
    const span = (className, html, more = "") => `<span class="${className}"${more}>${html}</span>`;
    // A part of the chip, as running text when it asks for that.
    const part = (name, className, html, after = "") => {
      if (!runs(name)) return span(className, html + after);
      const speed = Math.max(parseFloat(chip.marquee_speed) || 30, 5);
      const settings = ` data-speed="${speed}" data-rtl="${chip.marquee_rtl === true ? 1 : 0}"`;
      return span(`${className} awc-marquee-host`, span("awc-marquee-track", span("awc-marquee-text", html)), settings);
    };

    const name = this._chipName(chip, hass, lang, reading.entry, sunPath);
    const nameHtml = showLabel && (name || isEnhanced) ? part("label", "chip-name", escapeHtml(name)) : "";
    const sub = this._chipSubValue(chip, hass, lang, reading.entry);
    const subBelow = sub !== "" && chip.sub_value_position !== "beside";
    let value = this._chipValueHtml(chip, hass, lang, reading);
    if (sub && !subBelow) value = `${escapeHtml(sub)} - ${value}`;
    let valueHtml = "";
    if (showValue && sunPath) {
      const time = (at) => `<span>${escapeHtml(sunPathTime(at, chip.date_format, hass.locale))}</span>`;
      valueHtml = `<span class="chip-val chip-sunpath">${sunPathSvg(sunPath.t, sunPath.night)}<span class="sp-times">${time(sunPath.from)}${time(sunPath.to)}</span></span>`;
    } else if (showValue) {
      valueHtml = part("value", "chip-val", value, subBelow ? part("sub", "chip-sub", escapeHtml(sub)) : "");
    }

    const isFree = lowerText(chip.position) === "custom";
    const isBehind = chip.behind_effects === true;
    const width = cssSize(chip.width);
    const filled = chip.background !== undefined ? chip.background : rowBg;
    const iconFilled = chip.icon_background ?? this._config.chip_icon_background;
    const align = oneOf(chip.align, CHIP_ALIGNS, "");
    const anyRuns = runs("value") || runs("label") || runs("sub");
    const classes = Object.entries({
      [`overflow-${overflow.value}`]: true,
      "overflow-marquee": anyRuns,
      "marquee-both": runs("label") && runs("value"),
      "marquee-label": runs("label") && !runs("value"),
      "marquee-value": runs("value") && !runs("label"),
      "chip-loading": reading.loading,
      "has-sub": subBelow && showValue,
      "no-icon": !showIcon,
      "no-name": !nameHtml,
      "empty-name": nameHtml && isEnhanced && !name,
      "icon-only": !showLabel && !showValue,
      [`format-${format}`]: isEnhanced,
      "chip-ring": chip.type === "ring",
      "chip-bar-type": chip.type === "bar",
      "chip-sunpath-type": sunPath,
      "has-icon-bg": iconFilled === true,
      "no-icon-bg": iconFilled === false,
      "with-bg": filled,
      [bgStyle]: filled || iconFilled === true,
      [`align-${align}`]: align,
      behind: isBehind,
      "chip-round": chip.chip_round === true,
    })
      .filter(([, on]) => on)
      .map(([className]) => className);

    const gauge = this._chipGauge(chip, hass, reading);
    const loader = reading.loading ? `<div class="chip-loader">${"<span></span>".repeat(3)}</div>` : "";
    let html =
      `<div class="chip ${classes.join(" ")}" data-idx="${idx}"${styleAttr(this._chipStyles(chip, width, isFree, overflow.sub))}>` +
      `${loader}${showIcon ? `<span class="chip-icon">${icon.html}</span>` : ""}${nameHtml}${valueHtml}${gauge.bar}</div>`;
    if (chip.type === "ring") {
      const wrap = ["chip-ring-wrap", gauge.isScale && "has-segments", reading.loading && "chip-loading"];
      html = `<div class="${wrap.filter(Boolean).join(" ")}" data-idx="${idx}"${styleAttr(gauge.ring)}><div class="chip-ring-track"></div>${html}</div>`;
    }
    const place = {
      isFree,
      isBehind,
      posAnchor: (isFree && chip.position_anchor) || "top-left",
      posX: String((isFree && chip.position_x) || 0).trim(),
      posY: String((isFree && chip.position_y) || 0).trim(),
      width,
    };
    return {
      ...place,
      idx,
      html,
      sig: `${idx}|${Object.values(place).join("|")}|${html}`,
      isEnhanced,
      iconEntity: showIcon ? icon.entity : null,
      // For the temperature curve over the forecast chips.
      fcEntry: reading.entry,
      fcUnit: chip.forecast ? reading.unit : "",
      attribute: chip.attribute || "",
    };
  }
  // False for a chip that stays away: no entity, hidden by its conditions, or
  // nothing to show in the place it has.
  _chipHasContent(chip, idx, hass) {
    if (!chip.entity || (this._chipVis && this._chipVis[idx] === false)) return false;
    // Only a layout's own chips leave when the weather service does not report
    // their value; yours show N/A, so you notice.
    const needsValue = chip._layoutOptional && chip.attribute;
    if (!chip.forecast) return !needsValue || attributesOf(hass, chip.entity)[chip.attribute] != null;
    const data = this._fcData.get(forecastKey(chip));
    if (!data || !data.processed.length) return true;
    // A forecast shorter than the chip asks for has no entry for it: the chip
    // stays away instead of showing the last entry a second time.
    const entry = data.processed[forecastOffset(chip)];
    return !!entry && (!needsValue || entry[chip.attribute] != null);
  }
  // The value of a chip: text and unit to show, and what they come from.
  _chipReading(chip, hass, lang) {
    if (chip.forecast) {
      const { text, unit, entry, loading } = this._readForecast(hass, chip, lang);
      const reading = { text, unit, entry, loading: !!loading, raw: entry && entry[chip.attribute], icon: "" };
      return this._withBearing(chip, hass, reading);
    }
    const { text, raw } = this._readEntity(hass, chip.entity, chip.attribute, chip.date_format);
    const attributes = attributesOf(hass, chip.entity);
    // Home Assistant's text brings the unit along. A number with its own count
    // of decimals is written by the card, so it needs the unit again.
    const written = this._withPrecision(chip, lang, raw, "");
    const haUnit = chip.attribute
      ? unitInText(text) || attributes[`${chip.attribute}_unit`]
      : attributes.unit_of_measurement;
    const unit = (written && haUnit) || "";
    const reading = { text: written || text, unit, raw, entry: null, loading: false, icon: "" };
    return this._withBearing(chip, hass, reading);
  }
  // Wind direction chips: compass point, a turning icon and the wind speed.
  _withBearing(chip, hass, reading) {
    if (!(chip.bearing_format || chip.bearing_icon || chip.bearing_speed) || !isBearingChip(chip, hass)) return reading;
    const lang = editorLanguage(hass);
    const { entry } = reading;
    const raw = chip.forecast ? entry && entry.wind_bearing : reading.raw;
    const known = Number.isFinite(parseFloat(raw));
    let { text, unit } = reading;
    if (chip.bearing_format)
      ({ formatted: text, unit } = formatBearingValue(raw, chip.bearing_format, lang, text, unit));
    const icon = BEARING_ICONS.includes(chip.bearing_icon) ? bearingIconSvg(chip.bearing_icon, parseFloat(raw)) : "";
    // Home Assistant formats wind_bearing without a unit. Plain degree chips
    // keep the bare number as before; next to the turning icon or the speed
    // it gets its degree sign.
    const isPlain = chip.bearing_format !== "cardinal" && chip.bearing_format !== "both";
    if (known && isPlain && !unit && (icon || chip.bearing_speed === true) && !/°\s*$/.test(text)) text = `${text}°`;
    // The speed comes from the same weather entity, with its own unit. Live
    // chips use your own wind speed sensor when one is set, then also on a
    // wind direction sensor chip. Only next to a known direction, never after
    // N/A.
    const ownSpeed = !chip.forecast && !!this._config.wind_speed_entity && this._sceneAttrs;
    const speedAttrs = ownSpeed || attributesOf(hass, chip.entity);
    const hasSpeed = chip.bearing_speed === true && known && (chip.attribute === "wind_bearing" || ownSpeed);
    const speed = hasSpeed ? parseFloat(chip.forecast ? entry.wind_speed : speedAttrs.wind_speed) : NaN;
    if (Number.isFinite(speed)) {
      const gap = /^[°%]/.test(unit) ? "" : " ";
      text = `${text}${unit && gap + unit} · ${numberText(speed, lang)} ${speedAttrs.wind_speed_unit || "km/h"}`;
      unit = "";
    }
    return { ...reading, text, unit, icon };
  }
  // The icon as markup. entity: the state object Home Assistant's own icon
  // element needs, for a chip that shows an entity without an icon of its own.
  _chipIcon(chip, hass, { entry, icon: bearingIcon }, weatherState) {
    if (bearingIcon) return { html: bearingIcon, entity: null };
    const haIcon = (name) => ({ html: `<ha-icon icon="${escapeHtmlAttr(name)}"></ha-icon>`, entity: null });
    const weatherIcon = (state) => WEATHER_ICONS[state] || WEATHER_ICONS.default;
    const condition = entry && entry.condition;
    const own = chip.icon;
    if (own) {
      const file = own === "weather" ? condition || weatherState : own;
      if (!chip.icon_path) return haIcon(own === "weather" ? weatherIcon(file) : own);
      const folder = chip.icon_path.replace(/\/?$/, "/");
      const src = `${folder}${file}${file.includes(".") ? "" : ".svg"}`;
      return { html: `<img class="custom-bottom-icon" src="${escapeHtmlAttr(src)}" />`, entity: null };
    }
    const known = chip.attribute && readingIcon(chip.attribute, !!chip.forecast);
    if (known) return haIcon(known);
    if (condition) return haIcon(weatherIcon(condition));
    const entity = hass.states[chip.entity];
    if (entity && !chip.forecast && !chip.attribute)
      return { html: "<ha-state-icon></ha-state-icon>", entity };
    return haIcon("mdi:information-outline");
  }
  // The label, by rank: another entity, a value of the same forecast entry,
  // your text, the layout's word, and what fits the chip by itself.
  _chipName(chip, hass, lang, entry, sunPath) {
    if (chip.name_sensor) return `${this._readEntity(hass, chip.name_sensor, chip.name_attribute).text}`;
    const fromEntry = entry && chip.name_attribute ? entry[chip.name_attribute] : undefined;
    if (fromEntry !== undefined && fromEntry !== null) {
      const value = numeric(fromEntry);
      if (!Number.isFinite(value)) return String(fromEntry);
      const text = this._withPrecision(chip, lang, value, numberText(value, lang));
      return `${text} ${readingUnit(chip.name_attribute, attributesOf(hass, chip.entity))}`.trim();
    }
    const own = String(chip.name || "").trim();
    if (own) return own;
    const translate = makeTranslator(lang);
    if (chip._layoutLabel) {
      const entity = hass.states[chip.entity];
      const haName =
        entity && typeof hass.formatEntityAttributeName === "function"
          ? hass.formatEntityAttributeName(entity, chip.attribute)
          : "";
      const word = layoutChipLabel(haName, chip.attribute, chip._layoutLabel, lang, translate);
      if (word) return word;
    }
    if (sunPath) return translate(sunPath.night ? "Night" : "Daylight");
    if (entry && entry.datetime)
      return forecastLabel(entry.datetime, chip.forecast !== "hourly", lang, hass.locale, chip.date_format);
    return "";
  }
  // The second value of a chip, from another entity or from the same forecast
  // entry. sub_value_format replaces the unit and is attached without a space.
  _chipSubValue(chip, hass, lang, entry) {
    if (chip.hide_sub_value === true) return "";
    const { sub_value_entity: id, sub_value_attribute: attribute, sub_value_format: ending } = chip;
    const hasEnding = ending !== undefined && ending !== null;
    if (id) return `${this._readEntity(hass, id, attribute).text}${hasEnding ? ending : ""}`;
    const raw = entry && attribute ? entry[attribute] : undefined;
    if (raw === undefined || raw === null) return "";
    const text = this._forecastText(chip, lang, raw);
    if (hasEnding) return `${text}${ending}`;
    return `${text} ${readingUnit(attribute, attributesOf(hass, chip.entity))}`.trim();
  }
  _chipValueHtml(chip, hass, lang, { text, unit, raw }) {
    const attributes = attributesOf(hass, chip.entity);
    const ownUnit = optionText(chip.unit_format);
    const isTemperature = !chip.attribute || chip.attribute === "temperature";
    if (chip.fancy_unit === true && isTemperature && !chip.forecast) {
      // fancy_unit: the number large, its unit small and raised. A weather
      // entity shows its temperature, whatever its state says.
      const isWeather = attributes.temperature !== undefined;
      const value = isWeather ? attributes.temperature : raw;
      const haUnit = (isWeather && attributes.temperature_unit) || attributes.unit_of_measurement || "";
      let number = text;
      if (isWeather && Number.isFinite(numeric(value))) {
        const haText = hass.formatEntityAttributeValue(hass.states[chip.entity], "temperature");
        number = this._withPrecision(chip, lang, value, haText);
      }
      const hasDigits = chip.value_precision !== undefined && chip.value_precision !== null;
      const system = (hass.config && hass.config.unit_system && hass.config.unit_system.temperature) || "";
      const shownUnit = ownUnit || haUnit || (hasDigits ? system : "");
      return `${escapeHtml(stripTrailingUnit(number, haUnit))}<span class="fancy-unit">${escapeHtml(shownUnit)}</span>`;
    }
    if (!ownUnit) return escapeHtml(unit ? `${text} ${unit}` : text);
    // Home Assistant formats a live value with its unit ("12 °C"); unit_format
    // replaces that unit instead of adding a second one ("12°").
    const bare = chip.forecast || raw === null ? text : stripTrailingUnit(text, liveUnit(chip.attribute, attributes));
    return escapeHtml(`${bare}${ownUnit}`);
  }
  // Ring and bar: ring and bar are the inline styles and the markup of the
  // filled part, isScale tells that the ring shows its whole color scale.
  _chipGauge(chip, hass, { text, raw, entry }) {
    const kind = chip.type;
    if (kind !== "ring" && kind !== "bar") return { bar: "" };
    const option = (name, fallback) => {
      const own = parseFloat(chip[`${kind}_${name}`]);
      return Number.isFinite(own) ? own : fallback;
    };
    let source = raw;
    if (chip.gauge_entity) source = this._readEntity(hass, chip.gauge_entity, chip.gauge_attribute).raw;
    else if (entry && chip.gauge_attribute) source = entry[chip.gauge_attribute] ?? raw;
    // The value itself, not its text: "1.234,5" is no number to a browser.
    const number = numeric(source);
    const fill = gaugeFill({
      value: Number.isFinite(number) ? number : parseFloat(chip.gauge_entity ? source : text),
      min: option("min", 0),
      max: option("max", 100),
      color: String(chip[`${kind}_color`] || "").trim(),
      thresholds: chip[`${kind}_thresholds`],
      mode: chip[`${kind}_threshold_mode`] || "solid",
    });
    if (kind === "ring") {
      const look = fill.scale
        ? `--awc-ring-gradient:conic-gradient(${fill.scale})`
        : fill.color && `--awc-ring-color:${fill.color}`;
      return {
        bar: "",
        isScale: fill.scale !== "",
        ring: [`--awc-ring-pct:${fill.percent}%`, `--awc-ring-w:${option("width", 4)}px`, `--awc-ring-gap:${option("gap", 3)}px`, look],
      };
    }
    const look = fill.filled
      ? `--awc-bar-gradient:linear-gradient(to right, ${fill.filled})`
      : fill.color && `--awc-bar-color:${fill.color}`;
    const size = [`--awc-bar-h:${option("height", 4)}px`, `--awc-bar-gap:${option("gap", 4)}px`];
    const inner = [`--awc-bar-scale:${(fill.percent / 100).toFixed(4)}`, look];
    return {
      bar: `<div class="chip-bar"${styleAttr(size)}><div class="chip-bar-track"></div><div class="chip-bar-fill"${styleAttr(inner)}></div></div>`,
    };
  }
  // The chip's own look as inline styles.
  _chipStyles(chip, width, isFree, subOverflow) {
    const height = cssSize(chip.height);
    const styles = [];
    // The box of a freely placed chip has the width, the chip fills it.
    if (width) styles.push(...["width", "max-width"].map((name) => `${name}:${isFree ? "100%" : width}`));
    if (height) styles.push(`height:${height}`);
    const padding = cssLengths(chip.padding);
    if (padding) styles.push(`padding:${padding}`);
    for (const [option, names, cardOption] of CHIP_VARS) {
      const value = varValue(option, chip[option]) || (cardOption && optionText(this._config[cardOption]));
      if (value) styles.push(...names.map((name) => `${name}:${value}`));
    }
    if (subOverflow === "clip" || subOverflow === "wrap") styles.push("--awc-sub-overflow:clip");
    if (subOverflow === "wrap") styles.push("--awc-sub-wrap:normal", "--awc-sub-visible:visible");
    return styles;
  }
  // image_folder: the first picture of the folder that exists for this
  // weather. undefined while a file is still being asked for, null for none.
  _folderImage(state, isNight) {
    const cfg = this._config;
    const list = folderImageCandidates(cfg.image_folder, cfg.image_folder_type, state, isNight);
    for (const url of list) {
      if (url === FOLDER_BASE) {
        if (cfg.image_night) return null;
        continue;
      }
      const seen = _folderSeen.get(url);
      if (seen === true) return url;
      if (seen === false) continue;
      let wait = _folderWait.get(url);
      if (!wait) {
        wait = this._probeImage(url).then((ok) => {
          _folderSeen.set(url, ok === true);
          _folderWait.delete(url);
        });
        _folderWait.set(url, wait);
      }
      wait.then(() => {
        const a = this._imageArgs;
        if (a && this.isConnected) this._updateImage(this._hass || a[0], a[1], a[2]);
      });
      return undefined;
    }
    return null;
  }
  // True when the picture loads. A missing file shows up as a 404 in the
  // browser console once; that is how a browser tells.
  _probeImage(url) {
    return new Promise((resolve) => {
      const probe = new Image();
      probe.onload = () => resolve(true);
      probe.onerror = () => resolve(false);
      probe.src = url;
    });
  }
  _updateImage(hass, isNight, state) {
    if (!this._elements || !this._elements.img || !this._elements.imageSlot)
      return;
    this._imageArgs = [hass, isNight, state];
    const img = this._elements.img;
    const slot = this._elements.imageSlot;
    let statusSrc = this._calculateStatusImage(hass, isNight);
    if (!statusSrc && this._config.image_folder) {
      const found = this._folderImage(state || this._lastState || "", isNight);
      // Still asking: the shown image stays until the answer is in.
      if (found === undefined) {
        if (!img.getAttribute("src")) slot.hidden = true;
        return;
      }
      statusSrc = found;
    }
    const { image_day: day, image_night: night } = this._config;
    const src = statusSrc || (isNight && night) || day || "";
    const shown = img.getAttribute("src") || "";
    if (shown === src) {
      // Back to the shown image before the next one had loaded: drop that one.
      if (this._imgPending != null) {
        this._imgToken = (this._imgToken || 0) + 1;
        this._imgPending = null;
      }
      slot.hidden = !src;
      return;
    }
    if (this._imgPending === src) return;
    // image_transition: seconds the old image takes to blend into the new
    // one, 0 switches at once. No blend for the first image, before the card
    // has faded in, or with reduced motion.
    const ms =
      readNumber(this._config.image_transition, CONFIG_DEFAULTS.image_transition, 0, 10) * 1000;
    const reduceMotion =
      typeof matchMedia === "function" &&
      matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (
      !ms ||
      reduceMotion ||
      !img.getAttribute("src") ||
      !(this._renderGate && this._renderGate.isRevealed) ||
      typeof img.animate !== "function"
    ) {
      this._finishImageFade();
      this._imgToken = (this._imgToken || 0) + 1;
      this._imgPending = null;
      if (src) img.src = src;
      else img.removeAttribute("src");
      slot.hidden = !src;
      return;
    }
    this._startImageFade(src, ms);
  }
  _wireImage(img) {
    const fade = (opacity) => Object.assign(img.style, { opacity });
    img.onerror = () => fade("0");
    img.onload = () => {
      fade("1");
      // The picture's shape: under image_max_width the slot keeps the whole
      // picture instead of a box with the picture shrunk inside it.
      const slot = this._elements && this._elements.imageSlot;
      if (slot && img.naturalWidth > 0 && img.naturalHeight > 0)
        slot.style.setProperty("--_awc-img-ar", (img.naturalWidth / img.naturalHeight).toFixed(4));
    };
  }
  // Loads the next image next to the shown one and blends them once it is
  // ready, so the slot never shows a gap.
  _startImageFade(src, ms) {
    this._finishImageFade();
    const token = (this._imgToken = (this._imgToken || 0) + 1);
    this._imgPending = src;
    const next = this._elements.img.cloneNode(false);
    next.removeAttribute("style");
    this._wireImage(next);
    if (src) next.src = src;
    else next.removeAttribute("src");
    const ready =
      src && typeof next.decode === "function"
        ? next.decode().then(
            () => true,
            () => false,
          )
        : Promise.resolve(true);
    ready.then((loaded) => {
      if (token !== this._imgToken || !this._elements) return;
      this._imgPending = null;
      const slot = this._elements.imageSlot;
      const old = this._elements.img;
      // A path that does not load: no blend, it is hidden like before.
      if (!loaded) {
        old.replaceWith(next);
        this._elements.img = next;
        next.style.opacity = "0";
        slot.hidden = false;
        return;
      }
      // The old image leaves the flow and lies on top of the new one.
      old.classList.add("awc-img-layer");
      slot.insertBefore(next, old);
      this._elements.img = next;
      slot.hidden = false;
      // The new image comes in under the old one first, the old one only
      // lets go in the second half: the picture never turns see-through.
      const opts = { duration: ms, fill: "forwards", easing: "ease-in-out" };
      const anims = [
        next.animate(
          [{ opacity: 0 }, { opacity: 1, offset: 0.6 }, { opacity: 1 }],
          opts,
        ),
        old.animate(
          [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }],
          opts,
        ),
      ];
      this._imgFade = { old, anims };
      // cancel() rejects finished; a cut-short blend is no error.
      anims[1].finished.catch(() => {});
      anims[0].finished.then(
        () => {
          if (this._imgFade && this._imgFade.old === old) this._finishImageFade();
        },
        () => {},
      );
    });
  }
  // Ends a running blend at once: the old image goes, the new one stays.
  _finishImageFade() {
    const fade = this._imgFade;
    if (!fade) return;
    this._imgFade = null;
    fade.anims.forEach((a) => a.cancel());
    fade.old.remove();
    if (this._elements && this._elements.imageSlot)
      this._elements.imageSlot.hidden = !this._elements.img.getAttribute("src");
  }
  // Running text is measured again whenever its chip changes size.
  _refreshMarqueeObservation() {
    if (!this._marqueeObserver)
      this._marqueeObserver = new ResizeObserver((entries) => {
        for (const { target } of entries)
          for (const host of target.querySelectorAll(".awc-marquee-host")) this._measureMarqueeOne(host);
      });
    this._marqueeObserver.disconnect();
    if (!this._elements) return;
    for (const chip of this._elements.textWrapper.querySelectorAll(".chip.overflow-marquee"))
      this._marqueeObserver.observe(chip);
  }
  // Text too long for its place runs: the track holds it twice with a
  // separator after each copy, and moves by exactly one half, so the loop has
  // no seam. Text that fits stands still.
  _measureMarqueeOne(host) {
    const track = host.querySelector(".awc-marquee-track");
    const text = track && track.querySelector(".awc-marquee-text");
    if (!text) return;
    host.classList.toggle("awc-marquee-rtl", host.dataset.rtl === "1");
    const room = host.clientWidth;
    if (!room) return;
    const runs = text.offsetWidth > room + 1;
    if (!runs) {
      if (track.children.length > 1) track.replaceChildren(text);
      host.style.removeProperty("--awc-marquee-duration");
    } else {
      if (track.children.length < 2) {
        const separator = () => Object.assign(document.createElement("span"), { className: "awc-marquee-sep" });
        track.append(separator(), text.cloneNode(true), separator());
      }
      const pxPerSecond = Math.max(parseFloat(host.dataset.speed) || 30, 5);
      const seconds = Math.max(track.scrollWidth / 2 / pxPerSecond, 2);
      host.style.setProperty("--awc-marquee-duration", `${seconds.toFixed(2)}s`);
    }
    host.classList.toggle("is-animating", runs);
  }
  // VISIBILITY, EVENTS & INITIALIZATION
  // The animation runs only while the card is on the screen.
  _handleVisibilityChange([{ isIntersecting }]) {
    const appeared = isIntersecting && !this._isVisible;
    const left = !isIntersecting && this._isVisible;
    this._isVisible = isIntersecting;
    if (this._elements) this._elements.root.classList.toggle("is-offscreen", !isIntersecting);
    if (left) this._stopAnimation();
    if (!appeared) return;
    if (this._needsReinit) {
      this._needsReinit = false;
      this._rebuildScene();
      if (this._width > 0) this._lastInitWidth = this._width;
    }
    this._startAnimation();
  }
  _rebuildScene(...size) {
    try {
      this._initParticles(...size);
    } catch (e) {
      console.error("ATMO-WEATHER-CARD: _initParticles failed", e);
    }
  }
  _handleTap(e) {
    e.stopPropagation();
    this._fireAction(this._config.weather_entity, this._config.card_tap_action);
  }
  // Home Assistant runs the action, the card only names it.
  _fireAction(entity, tap_action) {
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        detail: { action: "tap", config: { entity, tap_action } },
        bubbles: true,
        composed: true,
      }),
    );
  }
  _handleChipClick(e) {
    const el = e.target.closest(".chip");
    const chip = el && this._chips && this._chips[Number(el.dataset.idx)];
    if (!chip || !chip.entity) return;
    e.stopPropagation();
    this._fireAction(chip.entity, chip.tap_action || { action: "more-info" });
  }
  // Builds the scene once the card knows the weather and its own size.
  _tryInitialize() {
    const gate = this._renderGate;
    const { width, height, dpr } = this._cachedDimensions;
    if (this._initializationComplete || !gate.hasFirstHass || !gate.hasValidDimensions) return;
    if (!width || !height) return;
    this._initializationComplete = true;
    this._width = this._lastInitWidth = width / dpr;
    requestAnimationFrame(() => {
      if (!this.isConnected) return;
      this._rebuildScene(width / dpr, height / dpr);
      this._configureCloudBreathingTimer();
      this._checkRenderGate();
    });
  }
  // The size it was told, or else the size it has on the page.
  _cardSize(width, height) {
    const { root } = this._elements;
    return [width ?? root.clientWidth, height ?? root.clientHeight];
  }
  // Fits the canvases to the card. True when the scene has to be built again:
  // for a real change of the size, not when a chip row wraps.
  _updateCanvasDimensions(newWidth, newHeight) {
    const { root } = this._elements || {};
    if (!root || !this._ctxs) return false;
    if (this._config.card_square && newWidth === undefined) {
      const side = root.clientWidth;
      if (side > 0 && Math.abs(this.clientHeight - side) > 1) this.style.height = `${side}px`;
    }
    const [cssWidth, cssHeight] = this._cardSize(newWidth, newHeight);
    if (!cssWidth || !cssHeight) return false;
    // A very large card is drawn a little coarser, the page scales it up.
    const wanted = Math.min(window.devicePixelRatio || 1, this._perfDpr);
    const budget = this._perfMaxPixels || PERFORMANCE_CONFIG.MAX_PIXELS;
    const share = budget / (cssWidth * wanted * cssHeight * wanted);
    const coarser = share < 1 ? Math.sqrt(share) : 1;
    const [width, height] = [cssWidth, cssHeight].map((size) => Math.floor(size * wanted * coarser));
    const dpr = wanted * coarser;
    const old = this._cachedDimensions;
    const grown = Math.abs(old.height - height);
    const isOther = old.width !== width || old.dpr !== dpr;
    if (!isOther && !grown) return false;
    this._cachedDimensions = { width, height, dpr };
    this._updateCompassScale();
    for (const layer of ["bg", "mid", "fg"]) {
      const { [layer]: canvas } = this._elements;
      const { [layer]: ctx } = this._ctxs;
      if (!canvas || !ctx || (canvas.width === width && canvas.height === height)) continue;
      Object.assign(canvas, { width, height });
      canvas.style.width = `${newWidth ?? width / dpr}px`;
      canvas.style.height = `${newHeight ?? height / dpr}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingQuality = "high";
    }
    if (width > 0 && height > 0) {
      // The glow in the stylesheet follows the sun: a third of the way to the
      // corner that is farthest from it.
      const [w, h] = [width / dpr, height / dpr];
      const { x, y } = this._getCelestialPosition(w, h);
      const reach = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)) * 0.3);
      for (const [name, value] of Object.entries({ x, y, r: reach })) root.style.setProperty(`--c-${name}`, `${value}px`);
      this._renderGate.hasValidDimensions = true;
      this._checkRenderGate();
    }
    return isOther || grown >= 60 * dpr;
  }
  // Builds the scene again once the size has settled.
  _scheduleParticleReinit() {
    clearTimeout(this._resizeDebounceTimer);
    this._pendingResize = true;
    this._resizeDebounceTimer = setTimeout(() => {
      this._resizeDebounceTimer = null;
      const { width, height, dpr } = this._cachedDimensions;
      const wider = Math.abs(width / dpr - this._lastInitWidth);
      const taller = Math.abs(height / dpr - (this._lastInitHeight || 0));
      if (this._lastInitWidth > 0 && width > 0 && wider < 100 && taller < 60) {
        this._pendingResize = false;
        return;
      }
      if (!this._pendingResize || !this._stateInitialized) return;
      this._pendingResize = false;
      if (this._elements && this._elements.root) [this._lastInitWidth] = this._cardSize();
      this._rebuildScene();
    }, PERFORMANCE_CONFIG.RESIZE_DEBOUNCE_MS);
  }
  _checkRenderGate() {
    if (this._renderGate.isRevealed) return;
    const canReveal =
      this._renderGate.hasValidDimensions &&
      this._renderGate.hasFirstHass &&
      this._stateInitialized;
    if (canReveal) {
      this._renderGate.isRevealed = true;
      requestAnimationFrame(() => {
        if (this._elements && this._elements.root)
          this._elements.root.classList.add("revealed");
      });
    }
  }
  // TEXTURE BUILDING
  _buildTextures() {
    const isLight = this._isLightBackground,
      rs = this._renderState;
    if (!rs) return;
    // --- Hail sprite (32x32 hexagonal ice pellet) ---
    if (!this._hailTex || this._hailTexLight !== isLight) {
      this._hailTexLight = isLight;
      const hc = document.createElement("canvas");
      hc.width = 32;
      hc.height = 32;
      const hcCtx = hc.getContext("2d", { willReadFrequently: false });
      const center = 16,
        size = 14;
      const iceGradient = hcCtx.createRadialGradient(
        center,
        center - size * 0.3,
        0,
        center,
        center,
        size,
      );
      if (isLight) {
        iceGradient.addColorStop(0, "rgba(240,250,255,1)");
        iceGradient.addColorStop(0.5, "rgba(210,230,250,0.85)");
        iceGradient.addColorStop(1, "rgba(170,200,240,0.5)");
      } else {
        iceGradient.addColorStop(0, "rgba(255,255,255,1)");
        iceGradient.addColorStop(0.5, "rgba(230,245,255,0.85)");
        iceGradient.addColorStop(1, "rgba(200,225,250,0.5)");
      }
      hcCtx.fillStyle = iceGradient;
      hcCtx.beginPath();
      for (let j = 0; j < 6; j++) {
        const angle = (Math.PI * 2 * j) / 6,
          x = center + Math.cos(angle) * size,
          y = center + Math.sin(angle) * size;
        if (j === 0) hcCtx.moveTo(x, y);
        else hcCtx.lineTo(x, y);
      }
      hcCtx.closePath();
      hcCtx.fill();
      hcCtx.fillStyle = "rgba(255,255,255,0.6)";
      hcCtx.beginPath();
      hcCtx.arc(
        center - size * 0.3,
        center - size * 0.3,
        size * 0.3,
        0,
        Math.PI * 2,
      );
      hcCtx.fill();
      this._hailTex = hc;
    }
    // --- Wind vapor sprite (128x24 streaked wisp) ---
    const isDark = this._isThemeDark,
      cp = rs.cp;
    const colorKey = isDark
      ? `${cp.litR},${cp.litG},${cp.litB}`
      : `${cp.midR},${cp.midG},${cp.midB}`;
    if (
      !this._vaporTex ||
      this._vaporTexColor !== colorKey ||
      this._vaporTexDark !== isDark
    ) {
      this._vaporTexColor = colorKey;
      this._vaporTexDark = isDark;
      const vc = document.createElement("canvas");
      vc.width = 128;
      vc.height = 24;
      const vCtx = vc.getContext("2d", { willReadFrequently: false });
      const peakAlpha = isDark ? 0.4 : 0.55,
        hGrad = vCtx.createLinearGradient(0, 12, 128, 12);
      hGrad.addColorStop(0, `rgba(${colorKey}, 0)`);
      hGrad.addColorStop(0.04, `rgba(${colorKey}, ${peakAlpha * 0.18})`);
      hGrad.addColorStop(0.1, `rgba(${colorKey}, ${peakAlpha * 0.88})`);
      hGrad.addColorStop(0.16, `rgba(${colorKey}, ${peakAlpha})`);
      hGrad.addColorStop(0.26, `rgba(${colorKey}, ${peakAlpha * 0.82})`);
      hGrad.addColorStop(0.4, `rgba(${colorKey}, ${peakAlpha * 0.52})`);
      hGrad.addColorStop(0.58, `rgba(${colorKey}, ${peakAlpha * 0.26})`);
      hGrad.addColorStop(0.76, `rgba(${colorKey}, ${peakAlpha * 0.1})`);
      hGrad.addColorStop(0.92, `rgba(${colorKey}, ${peakAlpha * 0.02})`);
      hGrad.addColorStop(1, `rgba(${colorKey}, 0)`);
      vCtx.fillStyle = hGrad;
      vCtx.fillRect(0, 0, 128, 24);
      vCtx.globalCompositeOperation = "destination-in";
      const vGrad = vCtx.createLinearGradient(0, 0, 0, 24);
      vGrad.addColorStop(0, "rgba(255,255,255,0)");
      vGrad.addColorStop(0.3, "rgba(255,255,255,0.75)");
      vGrad.addColorStop(0.42, "rgba(255,255,255,1)");
      vGrad.addColorStop(0.58, "rgba(255,255,255,1)");
      vGrad.addColorStop(0.7, "rgba(255,255,255,0.75)");
      vGrad.addColorStop(1, "rgba(255,255,255,0)");
      vCtx.fillStyle = vGrad;
      vCtx.fillRect(0, 0, 128, 24);
      this._vaporTex = vc;
    }
  }
  // PARTICLE FACTORY
  _initParticles(...size) {
    if (!this._elements || !this._elements.root) return;
    const [w, h] = this._cardSize(...size);
    const p = this._params;
    if (!w || !h || !p) return;
    this._lastInitHeight = h;
    this._clearAllParticles();
    const fx = this._perfEffects,
      isUltra = fx >= 2;
    if (
      fx >= 1 &&
      this._isNight &&
      p.type === "stars" &&
      Math.random() < (isUltra ? 0.0028 : 0.00154) * cometRate(this)
    )
      this._comets.push(this._createComet(w, h));
    if (this._perfFauna >= 2 && this._faunaPlanes && Math.random() < 0.25)
      this._planes.push(this._createPlane(w, h));
    if (p.type === "fog" || p.foggy) this._initFogBanks(w, h);
    if ((p.count || 0) > 0 && p.type !== "stars" && p.type !== "fog")
      this._initPrecipitation(w, h, p);
    if ((p.cloud || 0) > 0) this._initClouds(w, h, p);
    if (
      this._isNight &&
      (p.cloud || 0) < 5 &&
      p.atmosphere !== "night" &&
      !p.foggy
    )
      this._initNightClouds(w, h);
    const celestialDecor = !this._isNight ? p.celestial : null;
    const wantsCelestialClouds =
      fx >= 1 &&
      (p.sunCloudWarm ||
        celestialDecor ||
        (this._isNight &&
          !p.thunder &&
          !p.foggy &&
          p.type !== "hail" &&
          p.atmosphere !== "night"));
    if (wantsCelestialClouds)
      this._initCelestialClouds(w, h, p.sunCloudWarm ? null : celestialDecor);
    const starBase =
      this._renderState && this._renderState.starMode !== "hidden"
        ? p.stars || 0
        : 0;
    const starCount = p.overcast ? Math.min(starBase, 15) : starBase;
    if (starCount > 0) this._initStars(w, h, starCount);
    const ws = (this._lastState || "").toLowerCase();
    if (
      fx >= 1 &&
      starCount > 150 &&
      (ws === "clear-night" || ws === "sunny" || ws === "exceptional")
    ) {
      this._bakeMilkyWay(w, h);
    }
    const vaporFlat = p.windVapor === true || (this._windKmh || 0) >= 20;
    if (fx >= 1 && p.vapor !== 0 && !(p.flow && this._windStyle !== "off"))
      this._initWindVapor(w, h, p.vapor || 24, p.vaporScale || 1.0, vaporFlat);
    this._bakeAllClouds();
  }
  _createComet(w, h) {
    return {
      x: w * 0.15,
      y: h * 0.08,
      vx: -2.2 - Math.random() * 1.2,
      vy: 0.8 + Math.random() * 0.4,
      life: 1.0,
      tailBuf: new Float32Array(trailPoints(this, TRAIL_CAP_COMET) * 2),
      _trailCap: trailPoints(this, TRAIL_CAP_COMET),
      tailHead: 0,
      tailLen: 0,
      size: 3 + Math.random() * 2,
      // Without colors the comet glow fails and stops every frame.
      ...cometColors(this),
    };
  }
  _createPlane(w, h) {
    const goingRight = Math.random() > 0.5,
      dir = goingRight ? 1 : -1;
    // Near (bigger) planes cross the sky faster than distant ones.
    const scale = 0.5 + Math.random() * 0.4,
      baseSpeed = planeSpeedForScale(scale) * (0.94 + Math.random() * 0.12);
    const climbAngle =
      Math.random() < 0.33 ? (1 + Math.random() * 4) * (Math.PI / 180) : 0;
    return {
      x: goingRight ? -100 : w + 100,
      y: h * 0.15 + Math.random() * (h * 0.52),
      vx: dir * Math.cos(climbAngle) * baseSpeed,
      vy: -Math.sin(climbAngle) * baseSpeed,
      climbAngle,
      scale,
      blinkPhase: Math.random() * 10,
      histBuf: new Float32Array(TRAIL_CAP_PLANE * 3),
      histHead: 0,
      histLen: 0,
      gapTimer: 0,
      _lastRecX: -9999,
      _lastRecY: -9999,
    };
  }
  _initFogBanks(w, h) {
    for (let i = 0; i < 10; i++) {
      const layer = i / 10;
      this._fogBanks.push({
        x: Math.random() * w,
        y: h - Math.random() * (h * 0.7),
        w: w * (1.2 + Math.random() * 0.8),
        h: 40 + Math.random() * 50,
        speed: (Math.random() * 0.15 + 0.03) * (Math.random() > 0.5 ? 1 : -1),
        opacity: this._isLightBackground
          ? 0.35 + layer * 0.2 + Math.random() * 0.1
          : 0.12 + layer * 0.1 + Math.random() * 0.08,
        layer: layer,
        phase: Math.random() * TWO_PI,
      });
    }
  }
  _initPrecipitation(w, h, p) {
    // Rain and snow are created for the highest density; the density
    // options decide how many are drawn (see atmo-weather-precip.js).
    const counts = precipCounts(p.type, p.count || 0, w, h);
    const kind = rainKind(p);
    this._snowPile = null;
    for (let i = 0; i < counts.rain; i++) {
      const pt = { type: "rain", _fadeIn: 1 };
      setupDrop(pt, kind, w, h, true);
      this._rain.push(pt);
    }
    for (let i = 0; i < counts.snow; i++) {
      const pt = { type: "snow", _fadeIn: 1 };
      setupFlake(pt, w, h, true);
      this._snow.push(pt);
    }
    for (let i = 0; i < counts.hail; i++) {
      const z = 0.5 + Math.random();
      this._hail.push({
        type: "hail",
        x: Math.random() * w,
        y: Math.random() * h,
        z,
        turbulence: Math.random() * TWO_PI,
        _fadeIn: 1,
        speedY: (12 + Math.random() * 8) * z,
        size: (2 + Math.random() * 2) * z,
        rotation: Math.random() * TWO_PI,
        rotationSpeed: (Math.random() - 0.5) * 0.25,
        op: this._isLightBackground
          ? 0.5 + Math.random() * 0.4
          : 0.4 + Math.random() * 0.4,
      });
    }
  }
  _initClouds(w, h, p) {
    const isStandalone = !this._isImmersive;
    // Immersive dark-day has no sky layer, so clouds must cover more vertical space.
    const isDarkDayImmersive = this._isDarkDayImmersive;
    const heightLimit = isStandalone ? 0.75 : isDarkDayImmersive ? 0.72 : 0.55;
    if ((p.cloud || 0) <= 0) return;
    // The clouds fill a ring wider than the card, see CLOUD_RING_OVERHANG. The
    // count grows with it, so the card itself stays as full as before.
    const ringStart = -w * CLOUD_RING_OVERHANG;
    const ringW = w * (1 + CLOUD_RING_OVERHANG);
    const totalClouds = Math.round(p.cloud * (1 + CLOUD_RING_OVERHANG));
    const configScale = p.scale || 1.0;
    const isHeavy = p.cloud >= 18;
    const pq = Math.max(0.3, this._perfCloudQuality / 1.5);
    // Per-session size bias (~±0.13). Shifts rollLarge/rollMedium so reloads
    // yield visibly different size mixes.
    this._sessionSizeBias = (Math.random() - 0.5) * 0.26;
    // Height-proportional puff anatomy — sub-linear so short cards aren't dominated
    const REFERENCE_HEIGHT = 350;
    const baseUnit = Math.max(
      100 * Math.pow(Math.max(h, 80) / REFERENCE_HEIGHT, 0.7),
      70,
    );
    // Silhouette compression — wide+flat shape, puffs stay round
    const baseVCompress = 0.55;
    // Cluster placement — fewer clusters = visible banks with open sky gaps
    const overcast = p.overcast === true;
    const clusterCount = overcast
      ? Math.max(6, Math.floor(totalClouds / 5))
      : isHeavy
        ? Math.max(3, Math.floor(totalClouds / 6))
        : 2 + Math.floor(Math.random() * 2);
    const clusters = [];
    for (let c = 0; c < clusterCount; c++) {
      const baseX = ringStart + ringW * ((c + 0.5) / clusterCount);
      clusters.push(
        overcast
          ? {
              x: baseX + (Math.random() - 0.5) * (ringW / clusterCount),
              y: h * (0.04 + Math.random() * (heightLimit * 1.1)),
              spreadX: w * (0.16 + Math.random() * 0.12),
              spreadY: h * (0.08 + Math.random() * 0.08),
              weight: 0.8 + Math.random() * 0.4,
            }
          : {
              x: baseX + (Math.random() - 0.5) * (ringW / clusterCount) * 0.4,
              y: h * (0.11 + Math.random() * (heightLimit - 0.16)),
              spreadX: (ringW / clusterCount) * (0.3 + Math.random() * 0.2),
              spreadY: h * (0.06 + Math.random() * 0.1),
              weight: 0.5 + Math.random(),
            },
      );
    }
    // Clouds go to the banks in turn, so every bank gets the same share.
    let nextCluster = 0;
    const pickCluster = () => clusters[nextCluster++ % clusters.length];
    // Approximate Gaussian via Irwin-Hall (sum of 3 uniforms)
    const gaussRand = () =>
      (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    // ── Filler wisps (background haze) ──
    const fillerRatio = overcast ? 0.3 : isHeavy ? 0.12 : 0.06,
      fillerCount = Math.floor(totalClouds * fillerRatio);
    for (let i = 0; i < fillerCount; i++) {
      const seed = Math.random() * 10000;
      this._clouds.push({
        x: ringStart + Math.random() * ringW,
        y: overcast
          ? h * (0.02 + Math.random() * heightLimit * 0.35)
          : h * (0.08 + Math.random() * (heightLimit * 0.6 - 0.08)),
        scale:
          (0.55 + Math.random() * 0.4) * configScale * (overcast ? 2.0 : 1.6),
        speed: 0.002 + Math.random() * 0.002,
        puffs: CloudShapeGenerator.generateWispyPuffs(seed, baseUnit, pq),
        cloudType: "stratus",
        layer: 0,
        opacity: 0.3 + Math.random() * 0.18,
        seed,
        breathPhase: Math.random() * TWO_PI,
        breathSpeed: 0.001,
        _hStretch: 1.0,
        _vCompress: baseVCompress,
      });
    }
    // ── Main clouds ──
    const mainCount = totalClouds - fillerCount,
      companions = [];
    // Pick a sky composition for this session — drives variety across reloads
    const compositions = p.types || WEATHER_MAP["default"].types;
    const typePool =
      compositions[Math.floor(Math.random() * compositions.length)];
    for (let i = 0; i < mainCount; i++) {
      const seed = Math.random() * 10000,
        type = typePool[Math.floor(Math.random() * typePool.length)];
      // ── Cluster-based X/Y with type-aware loner escape ──
      // Cumulus/cirrus have enough internal structure to stand alone.
      // Organic/stratus/storm are blobs — they need neighbors to look volumetric.
      let xPos, yPos;
      const hasStructure = type === "cumulus" || type === "cirrus";
      const lonerChance = hasStructure
        ? isHeavy
          ? 0.4
          : 0.2
        : isHeavy
          ? 0.12
          : 0.08;
      const isLoner = Math.random() < lonerChance,
        cluster = pickCluster();
      if (isLoner) {
        xPos = ringStart + Math.random() * ringW;
      } else {
        xPos = cluster.x + gaussRand() * cluster.spreadX;
      }
      let layer;
      const spec = CLOUD_TYPES[type] || CLOUD_TYPES.organic;
      layer = Math.random() < 0.5 ? spec.layers[0] : spec.layers[1];
      // Puff generation
      let puffs,
        isUncinus = false;
      if (type === "storm")
        puffs = CloudShapeGenerator.generateOrganicPuffs(
          true,
          seed,
          baseUnit,
          pq,
        );
      else if (type === "organic")
        puffs = CloudShapeGenerator.generateOrganicPuffs(
          false,
          seed,
          baseUnit,
          pq,
        );
      else if (type === "cirrus") {
        isUncinus = spec.uncinus && Math.random() < spec.uncinus[0];
        puffs = isUncinus
          ? CloudShapeGenerator.generateCirrusUncinusPuffs(seed, baseUnit, pq)
          : CloudShapeGenerator.generateCirrusLayeredPuffs(seed, baseUnit, pq);
      } else {
        puffs = CloudShapeGenerator.generateMixedPuffs(
          seed,
          type === "stratus" ? "stratus" : "cumulus",
          baseUnit,
          pq,
        );
      }
      const scaleX = spec.jitterX[0] + Math.random() * spec.jitterX[1];
      const scaleY = spec.jitterY[0] + Math.random() * spec.jitterY[1];
      if (puffs) {
        for (let k = 0; k < puffs.length; k++) {
          puffs[k].offsetX *= scaleX;
          puffs[k].offsetY *= scaleY;
        }
      }
      let hStretch, vCompress;
      if (isUncinus) {
        hStretch = spec.uncinus[1] + Math.random() * spec.uncinus[2];
        vCompress = baseVCompress * spec.uncinus[3];
      } else {
        hStretch = spec.stretch[0] + Math.random() * spec.stretch[1];
        vCompress = baseVCompress * spec.flattenMul;
      }
      let cloudScale;
      const sizeRoll = Math.random();
      const layerSizeBias = 0.85 + layer * 0.05;
      const rollLarge = isHeavy
        ? 0.4 + this._sessionSizeBias
        : 0.25 + this._sessionSizeBias;
      const rollMedium = isHeavy
        ? 0.88 + this._sessionSizeBias * 0.5
        : 0.5 + this._sessionSizeBias * 0.5;
      if (sizeRoll < rollLarge) {
        cloudScale = (1.2 + Math.random() * 0.9) * configScale * layerSizeBias;
      } else if (sizeRoll < rollMedium) {
        const base = isHeavy ? 0.7 : 0.5,
          range = isHeavy ? 0.35 : 0.22;
        cloudScale =
          (base + Math.random() * range) * configScale * layerSizeBias;
      } else {
        const base = isHeavy ? 0.62 : 0.4,
          range = isHeavy ? 0.14 : 0.18;
        cloudScale =
          (base + Math.random() * range) * configScale * layerSizeBias;
      }
      cloudScale = Math.min(cloudScale, 2.8);
      let yMin = spec.yBand[0];
      let yMax =
        spec.yBand[1] < 0 ? heightLimit + spec.yBand[1] : spec.yBand[1];
      if (isDarkDayImmersive) {
        if (type === "stratus") yMax = 0.48;
        else if (type === "cirrus") yMax = 0.35;
      }
      if (isLoner) {
        yPos = h * (yMin + Math.random() * (yMax - yMin));
      } else {
        const typeY = h * (yMin + Math.random() * (yMax - yMin)),
          clusterBias = cluster.y + gaussRand() * cluster.spreadY * 0.3;
        const clamped = Math.max(h * yMin, Math.min(h * yMax, clusterBias));
        yPos = typeY * 0.6 + clamped * 0.4;
      }
      yPos = Math.max(h * 0.08, yPos);
      this._clouds.push({
        x: xPos,
        y: yPos,
        scale: cloudScale,
        speed: (0.02 + Math.random() * 0.03) * (layer * 0.4 + 1),
        puffs,
        cloudType: type,
        layer,
        opacity: 1 - layer * 0.12,
        seed,
        breathPhase: Math.random() * TWO_PI,
        breathSpeed: 0.002 + Math.random() * 0.004,
        _hStretch: hStretch,
        _vCompress: vCompress,
      });
      if (
        !p.dark &&
        (type === "cumulus" || type === "organic") &&
        cloudScale > 0.75 * configScale &&
        Math.random() < 0.15
      ) {
        const cSeed = Math.random() * 10000;
        const cPuffs = CloudShapeGenerator.generateMixedPuffs(
          cSeed,
          "stratus",
          baseUnit,
          pq,
        );
        const cScaleX = 0.95 + Math.random() * 0.15,
          cScaleY = 0.92 + Math.random() * 0.12;
        for (let k = 0; k < cPuffs.length; k++) {
          cPuffs[k].offsetX *= cScaleX;
          cPuffs[k].offsetY *= cScaleY;
          cPuffs[k].rad *= 0.75;
        }
        const compOffX = baseUnit * 0.6,
          compOffY = baseUnit * 0.2;
        companions.push({
          x: xPos + (Math.random() - 0.5) * compOffX,
          y: yPos + (Math.random() - 0.5) * compOffY,
          scale: cloudScale * (0.7 + Math.random() * 0.3),
          speed: 0.01 + Math.random() * 0.02,
          puffs: cPuffs,
          cloudType: "stratus",
          layer: Math.max(0, layer - 1),
          opacity: 0.45 + Math.random() * 0.2,
          seed: cSeed,
          breathPhase: Math.random() * TWO_PI,
          breathSpeed: 0.002,
          _hStretch: 1.4 + Math.random() * 0.5,
          _vCompress: baseVCompress * 0.85,
        });
      }
    }
    for (let c = 0; c < companions.length; c++) {
      this._clouds.push(companions[c]);
    }
    const cirrusAtmos =
      p.atmosphere === "fair" ||
      p.atmosphere === "clear" ||
      p.atmosphere === "windy";
    if (!p.dark && totalClouds >= 12 && cirrusAtmos) {
      const accentCount = 1 + Math.floor(Math.random() * 2);
      for (let i = 0; i < accentCount; i++) {
        const seed = Math.random() * 10000,
          cSpec = CLOUD_TYPES.cirrus,
          useUncinus = cSpec.uncinus && Math.random() < cSpec.uncinus[0];
        const cPuffs = useUncinus
          ? CloudShapeGenerator.generateCirrusUncinusPuffs(seed, baseUnit, pq)
          : CloudShapeGenerator.generateCirrusLayeredPuffs(seed, baseUnit, pq);
        const cScaleX = cSpec.jitterX[0] + Math.random() * cSpec.jitterX[1],
          cScaleY = cSpec.jitterY[0] + Math.random() * cSpec.jitterY[1];
        for (let k = 0; k < cPuffs.length; k++) {
          cPuffs[k].offsetX *= cScaleX;
          cPuffs[k].offsetY *= cScaleY;
        }
        const aHStretch = useUncinus
          ? cSpec.uncinus[1] + Math.random() * cSpec.uncinus[2]
          : cSpec.stretch[0] + Math.random() * cSpec.stretch[1];
        const aVCompress =
          baseVCompress * (useUncinus ? cSpec.uncinus[3] : cSpec.flattenMul);
        this._clouds.push({
          x: Math.random() * w,
          y: h * (0.05 + Math.random() * 0.12),
          scale: (1.0 + Math.random() * 0.4) * configScale,
          speed: 0.015 + Math.random() * 0.01,
          puffs: cPuffs,
          cloudType: "cirrus",
          layer: Math.floor(Math.random() * 2),
          opacity: 0.55 + Math.random() * 0.2,
          seed,
          breathPhase: Math.random() * TWO_PI,
          breathSpeed: 0.002,
          _hStretch: aHStretch,
          _vCompress: aVCompress,
        });
      }
    }
    if (!p.dark && p.atmosphere === "overcast") {
      const seed = Math.random() * 10000;
      const puffs = CloudShapeGenerator.generateMixedPuffs(
        seed,
        "cumulus",
        baseUnit,
        pq,
      );
      const scX = 0.92 + Math.random() * 0.12,
        scY = 0.9 + Math.random() * 0.14;
      for (let k = 0; k < puffs.length; k++) {
        puffs[k].offsetX *= scX;
        puffs[k].offsetY *= scY;
      }
      this._clouds.push({
        x: w * (0.2 + Math.random() * 0.6),
        y: h * (0.18 + Math.random() * 0.22),
        scale: 2.0 + Math.random() * 0.5,
        speed: 0.015 + Math.random() * 0.015,
        puffs,
        cloudType: "cumulus",
        layer: 2,
        opacity: 0.9,
        seed,
        breathPhase: Math.random() * TWO_PI,
        breathSpeed: 0.002 + Math.random() * 0.002,
        _hStretch: 1.0,
        _vCompress: baseVCompress * 1.2,
      });
    }
    this._clouds.sort((a, b) => a.layer - b.layer);
    if (totalClouds > 0) {
      const scudCount = isDarkDayImmersive
        ? 4 + Math.floor(Math.random() * 3)
        : 2 + Math.floor(Math.random() * 3);
      for (let i = 0; i < scudCount; i++) {
        const seed = Math.random() * 10000;
        this._fgClouds.push({
          x: Math.random() * w,
          y: isDarkDayImmersive
            ? h * 0.3 + Math.random() * (h * 0.45)
            : Math.random() * (h * heightLimit) - 40,
          scale: (0.8 + Math.random() * 0.4) * configScale * 1.8,
          speed: 0.1 + Math.random() * 0.06,
          puffs: CloudShapeGenerator.generateMixedPuffs(
            seed,
            "cumulus",
            baseUnit,
            pq,
          ),
          cloudType: "scud",
          layer: 5,
          opacity: isDarkDayImmersive ? 0.45 : 0.65,
          seed,
          breathPhase: Math.random() * TWO_PI,
          breathSpeed: 0.004,
          _hStretch: 1.0,
          _vCompress: baseVCompress,
        });
      }
    }
  }
  _initNightClouds(w, h) {
    const pq = Math.max(0.3, this._perfCloudQuality / 1.5);
    for (let i = 0; i < 4; i++) {
      const seed = Math.random() * 10000,
        puffs = CloudShapeGenerator.generateMixedPuffs(
          seed,
          "stratus",
          100,
          pq,
        );
      this._clouds.push({
        x: Math.random() * w,
        y: Math.random() * (h * 0.35),
        scale: 0.85 + Math.random() * 0.3,
        speed: 0.02 + Math.random() * 0.02,
        puffs,
        cloudType: "stratus",
        layer: 4,
        opacity: 0.35,
        seed,
        breathPhase: Math.random() * TWO_PI,
        breathSpeed: 0.002,
      });
    }
  }
  _initCelestialClouds(w, h, decorStyle = null) {
    const celestial = this._getCelestialPosition(w, h),
      cx = celestial.x,
      cy = celestial.y,
      isExceptional = (this._params.cloud || 0) === 0;
    // Where the sun stood when the clouds were placed; they follow it from there.
    this._celestialCloudAnchor = { x: cx, y: cy };
    const isNight = this._isNight,
      isDarkDay = !isNight && this._isThemeDark,
      isDarkDayImmersive = this._isDarkDayImmersive;
    const pq = Math.max(0.3, this._perfCloudQuality / 1.5);
    const opMul = isNight
      ? this._isThemeDark
        ? 0.4
        : 0.62
      : isDarkDayImmersive
        ? 0.75
        : isDarkDay
          ? 0.45
          : 1.0;
    // Sun-proportional unit so cluster scales with sun_moon_size, not card size.
    // Default sun (r=31) → sunUnit=1.0, celestialBaseUnit≈100 (generator default).
    const sunBaseR = this._celestialSize ? this._celestialSize / 2 : 31,
      sunUnit = sunBaseR / 31,
      celestialBaseUnit = sunBaseR * 3.2;
    if (!isNight) {
      this._celestialClouds.push({
        x: cx,
        y: cy,
        scale: decorStyle ? 2.2 : 1.8,
        speed: 0.002,
        puffs: CloudShapeGenerator.generateWispyPuffs(
          Math.random() * 10000,
          celestialBaseUnit,
          pq,
        ),
        opacity: isDarkDayImmersive
          ? 0.22
          : isDarkDay
            ? 0.1
            : decorStyle
              ? 0.2
              : 0.15,
        seed: Math.random(),
        breathPhase: 0,
        breathSpeed: 0.001,
        baseX: cx,
        baseY: cy,
        driftPhase: 0,
        _vSquash: 1.0,
        _sunUnit: sunUnit,
      });
    }
    const scatterBase = decorStyle ? Math.max(3, decorStyle.count) : 7;
    const scatterCount = isExceptional
      ? 2
      : isNight
        ? 5
        : isDarkDay
          ? 4
          : scatterBase;
    const scatterOpMul = decorStyle ? opMul * 0.7 : opMul,
      isWarm = !decorStyle && !isNight && !isDarkDay;
    const heroCount = scatterCount >= 5 ? 2 : 1;
    const topCount = isExceptional
      ? 1
      : Math.max(1, Math.floor(scatterCount * 0.28));
    const sideCount = Math.max(1, scatterCount - heroCount - topCount);
    const pushCelestial = (ox, oy, scale, vSquash, opBase) => {
      this._celestialClouds.push({
        x: cx + ox,
        y: cy + oy,
        scale,
        speed: 0.004 + Math.random() * 0.004,
        puffs: CloudShapeGenerator.generateSunDecorationPuffs(
          Math.random() * 10000,
          celestialBaseUnit,
          pq,
        ),
        opacity: opBase * scatterOpMul,
        seed: Math.random(),
        breathPhase: Math.random() * TWO_PI,
        breathSpeed: 0.002 + Math.random() * 0.002,
        baseX: cx + ox,
        baseY: cy + oy,
        driftPhase: Math.random() * TWO_PI,
        _vSquash: vSquash,
        _sunUnit: sunUnit,
      });
    };
    for (let i = 0; i < heroCount; i++) {
      const side =
        heroCount === 1 ? (Math.random() < 0.5 ? -1 : 1) : i === 0 ? -1 : 1;
      const ox = side * (20 + Math.random() * 40) * sunUnit,
        oy = (35 + Math.random() * 45) * sunUnit;
      const heroScale = isWarm
        ? 0.85 + Math.random() * 0.45
        : 1.0 + Math.random() * 0.6;
      pushCelestial(
        ox,
        oy,
        heroScale,
        0.7 + Math.random() * 0.08,
        0.55 + Math.random() * 0.2,
      );
    }
    for (let i = 0; i < sideCount; i++) {
      const angleBias =
        (Math.random() < 0.5 ? -1 : 1) * (0.9 + Math.random() * 0.6);
      const radBase = isWarm ? 42 : 55,
        radRange = isWarm ? 28 : 35;
      const ox =
        Math.cos(angleBias) * (radBase + Math.random() * radRange) * sunUnit;
      const oy =
        (Math.abs(Math.sin(angleBias)) * (20 + Math.random() * 40) - 5) *
        sunUnit;
      const sideScale = isWarm
        ? 0.6 + Math.random() * 0.4
        : 0.48 + Math.random() * 0.4;
      pushCelestial(
        ox,
        oy,
        sideScale,
        0.74 + Math.random() * 0.1,
        0.4 + Math.random() * 0.25,
      );
    }
    for (let i = 0; i < topCount; i++) {
      const spread = isWarm ? 100 : 130,
        ox = (Math.random() - 0.5) * spread * sunUnit,
        oy = (-30 - Math.random() * 28) * sunUnit;
      const topScale = isWarm
        ? 0.42 + Math.random() * 0.28
        : 0.32 + Math.random() * 0.25;
      pushCelestial(
        ox,
        oy,
        topScale,
        0.7 + Math.random() * 0.1,
        0.32 + Math.random() * 0.18,
      );
    }
  }
  _initStars(w, h, count) {
    const tier1Count = Math.floor(count * 0.7),
      tier2Count = Math.floor(count * 0.285);
    const isUltra = this._perfEffects >= 2;
    const isGolden =
      this._renderState && this._renderState.starMode === "golden";
    const palette = isGolden ? STAR_PALETTE_GOLDEN : STAR_PALETTE_GLOW;
    for (let i = 0; i < count; i++) {
      const isCluster = Math.random() < 0.3;
      let x = Math.random() * w;
      let y = Math.random() * h * 0.85;
      if (isCluster) {
        x += (Math.random() - 0.5) * 90;
        y += (Math.random() - 0.5) * 60;
      }
      const tier =
        i < tier1Count ? "bg" : i < tier1Count + tier2Count ? "mid" : "hero";
      const tp = STAR_TIER_PROPS[tier],
        size = tp[0] + Math.random() * tp[1],
        brightness = tp[2] + Math.random() * tp[3];
      const twinkleSpeed = tp[4] + Math.random() * tp[5],
        k = Math.random();
      const { rgb, css: fillStr } = starColor(palette, k);
      const star = {
        x,
        y,
        baseSize: size,
        phase: Math.random() * TWO_PI,
        rate: twinkleSpeed,
        brightness,
        tier,
        _fill: fillStr,
        _stroke: fillStr,
        _r: rgb[0],
        _g: rgb[1],
        _b: rgb[2],
      };
      if (tier === "hero") {
        const isFeature = i >= count - 2;
        if (isGolden) {
          star._bodyAlphaRatio = 0.85;
          star._haloInnerR = 0.6;
          star._haloOuterR = isFeature ? 2.8 : 2.2;
          star._bodyR = 0.65;
          star._spikeRatio = isFeature ? 0.28 : 0.22;
          star._spikeLen = isFeature ? 2.0 : 1.4;
        } else {
          const haloBoost = isUltra ? 1.25 : 1.0;
          star._bodyAlphaRatio = 1.0;
          star._haloInnerR = 0.6;
          star._haloOuterR = (isFeature ? 3.8 : 3.0) * haloBoost;
          star._bodyR = 0.6;
          star._spikeRatio = isFeature ? 0.38 : 0.3;
          star._spikeLen = (isFeature ? 1.8 : 1.3) * haloBoost;
          star._crownRatio = isFeature ? 0.34 : 0.28;
          star._crownLen = (isFeature ? 2.0 : 1.6) * haloBoost;
        }
        const haloDpr = isUltra ? 2 : 1;
        const haloSize = Math.ceil(size * star._haloOuterR * 2 + 2) * haloDpr,
          hc = document.createElement("canvas");
        hc.width = haloSize;
        hc.height = haloSize;
        const hCtx = hc.getContext("2d", { willReadFrequently: false });
        const cx = haloSize / 2;
        const refSize = size * haloDpr;
        const haloAlpha = isGolden
          ? isFeature
            ? 0.45
            : 0.35
          : isFeature
            ? 0.35
            : 0.25;
        const hg = hCtx.createRadialGradient(
          cx,
          cx,
          refSize * star._haloInnerR,
          cx,
          cx,
          refSize * star._haloOuterR,
        );
        // Ultra fades the halo out in more steps, bright close to the star.
        const fade = isUltra && !isGolden ? [[0, 1], [0.25, 0.6], [0.55, 0.2], [1, 0]] : [[0, 1], [1, 0]];
        for (const [at, share] of fade) hg.addColorStop(at, `rgba(${rgb.slice(0, 3)},${haloAlpha * share})`);
        hCtx.fillStyle = hg;
        hCtx.beginPath();
        hCtx.arc(cx, cx, refSize * star._haloOuterR, 0, TWO_PI);
        hCtx.fill();
        star._haloTex = hc;
        star._haloTexSize = haloSize;
        star._haloRefSize = refSize;
      }
      this._stars.push(star);
    }
  }
  _bakeMilkyWay(w, h) {
    const isGolden =
      this._renderState && this._renderState.starMode === "golden";
    const palette = isGolden ? STAR_PALETTE_GOLDEN : STAR_PALETTE_GLOW,
      c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: false });
    const lat =
      this._hass && this._hass.config ? this._hass.config.latitude : 50;
    const angle = -0.35 - Math.abs(lat) * 0.004 + (Math.random() - 0.5) * 0.45;
    const cosA = Math.cos(angle),
      sinA = Math.sin(angle),
      perpX = -sinA,
      perpY = cosA,
      scale = 0.25 + Math.random() * 1.05;
    const diag = Math.sqrt(w * w + h * h),
      bandW = h * 0.14 * scale,
      moon = this._getCelestialPosition(w, h);
    let cx = w * 0.5,
      cy = h * 0.42;
    const dxM = cx - moon.x,
      dyM = cy - moon.y;
    if (Math.sqrt(dxM * dxM + dyM * dyM) < h * 0.3) {
      cx += perpX * h * 0.18 * (moon.x < w * 0.5 ? 1 : -1);
      cy += perpY * h * 0.18 * (moon.x < w * 0.5 ? 1 : -1);
    }
    cx += (Math.random() - 0.5) * w * 0.15;
    cy += (Math.random() - 0.5) * h * 0.12;
    const hazeRgb = isGolden ? "180,140,50" : "160,175,210";
    const hazeSpan = diag * 0.35 * scale;
    for (let n = 0; n < 6; n++) {
      const along = (n - 2.5) * hazeSpan * 0.4,
        hx = cx + cosA * along,
        hy = cy + sinA * along;
      if (hy < -bandW || hy > h + bandW) continue;
      const hr = bandW * (1.4 + Math.random() * 0.8);
      const hg = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr),
        hazeOp = 0.06 + Math.random() * 0.04;
      hg.addColorStop(0, `rgba(${hazeRgb},${hazeOp})`);
      hg.addColorStop(0.5, `rgba(${hazeRgb},${hazeOp * 0.45})`);
      hg.addColorStop(1, `rgba(${hazeRgb},0)`);
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(hx, hy, hr, 0, TWO_PI);
      ctx.fill();
    }
    const dustCount = Math.floor((350 + Math.random() * 150) * scale),
      dustBatches = new Map();
    for (let i = 0; i < dustCount; i++) {
      const along = (Math.random() - 0.5) * diag * 1.1 * scale;
      const spread =
        (Math.random() + Math.random() + Math.random() + Math.random()) / 4 -
        0.5;
      const across = spread * bandW * 1.6,
        dx = cx + cosA * along + perpX * across,
        dy = cy + sinA * along + perpY * across;
      if (dx < -1 || dx > w + 1 || dy < 0 || dy > h * 0.9) continue;
      const dist = Math.abs(spread) * 2;
      const falloff = Math.max(0, 1 - dist * dist);
      const op = (0.22 + falloff * 0.28) * (0.7 + Math.random() * 0.3),
        qOp = ((op * 20 + 0.5) | 0) / 20,
        k = Math.random();
      const { css: fillStr } = starColor(palette, k);
      const key = fillStr + "|" + qOp;
      let batch = dustBatches.get(key);
      if (!batch) {
        batch = { fill: fillStr, op: qOp, items: [] };
        dustBatches.set(key, batch);
      }
      batch.items.push(dx, dy, 0.45 + Math.random() * 0.4);
    }
    for (const batch of dustBatches.values()) {
      ctx.globalAlpha = batch.op;
      ctx.fillStyle = batch.fill;
      ctx.beginPath();
      const items = batch.items;
      for (let j = 0; j < items.length; j += 3) {
        ctx.moveTo(items[j] + items[j + 2], items[j + 1]);
        ctx.arc(items[j], items[j + 1], items[j + 2], 0, TWO_PI);
      }
      ctx.fill();
    }
    const dotR = isGolden ? 0.55 : 0.5,
      count = Math.floor((180 + Math.random() * 50) * scale),
      batches = new Map();
    for (let i = 0; i < count; i++) {
      const along = (Math.random() - 0.5) * diag * 1.2 * scale;
      const spread = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
      const across = spread * bandW * 2,
        dx = cx + cosA * along + perpX * across,
        dy = cy + sinA * along + perpY * across;
      if (dx < -2 || dx > w + 2 || dy < 0 || dy > h * 0.9) continue;
      const dist = Math.abs(spread) * 2;
      const falloff = Math.max(0, 1 - dist * dist);
      const k = Math.random();
      const { css: fillStr } = starColor(palette, k);
      const size = 0.8 + Math.random() * 0.6 + falloff * 0.6;
      const op = Math.min(
        1,
        (0.45 + falloff * 0.4) * (0.8 + Math.random() * 0.2),
      );
      const qOp = ((op * 20 + 0.5) | 0) / 20,
        key = fillStr + "|" + qOp;
      let batch = batches.get(key);
      if (!batch) {
        batch = { fill: fillStr, op: qOp, items: [] };
        batches.set(key, batch);
      }
      batch.items.push(dx, dy, size * dotR);
    }
    for (const batch of batches.values()) {
      ctx.globalAlpha = batch.op;
      ctx.fillStyle = batch.fill;
      ctx.beginPath();
      const items = batch.items;
      for (let j = 0; j < items.length; j += 3) {
        ctx.moveTo(items[j] + items[j + 2], items[j + 1]);
        ctx.arc(items[j], items[j + 1], items[j + 2], 0, TWO_PI);
      }
      ctx.fill();
    }
    this._milkyWay = c;
  }
  _initWindVapor(w, h, count = 24, scale = 1.0, flat = false) {
    const isImm = this._isDarkDayImmersive,
      yTop = h * (isImm ? 0.18 : 0.25),
      yBottom = h * (isImm ? 0.78 : 0.65);
    const yBand = Math.max(16, yBottom - yTop),
      sibGap = Math.max(8, yBand * 0.12),
      rotLimit = flat ? 0.008 : 1.0;
    let placed = 0;
    while (placed < count) {
      const gSize = Math.min(2 + Math.floor(Math.random() * 2), count - placed);
      const gY = yTop + Math.random() * yBand,
        gX = Math.random() * w,
        gRot = (Math.random() - 0.5) * 0.06 * rotLimit;
      for (let k = 0; k < gSize; k++) {
        const yOff =
          (k - (gSize - 1) * 0.5) * sibGap + (Math.random() - 0.5) * 2;
        const finalY = Math.min(yBottom, Math.max(yTop, gY + yOff)),
          yNorm = yBand > 0 ? (finalY - yTop) / yBand : 0.5;
        const tier = yNorm < 0.33 ? 0 : yNorm < 0.66 ? 1 : 2,
          depthScale = 0.5 + tier * 0.25,
          sizeRoll = Math.random(),
          isHero = sizeRoll > 0.92;
        const isThin = sizeRoll < 0.15,
          thickMul = isHero ? 1.5 : isThin ? 0.7 : 1.0,
          isOrganic = flat ? false : Math.random() < 0.2;
        const vw =
          w *
          (0.18 + Math.random() * 0.45) *
          scale *
          depthScale *
          (isHero ? 1.3 : isOrganic ? 0.75 : 1.0);
        this._windVapor.push({
          x: gX + (Math.random() - 0.5) * w * 0.15,
          y: finalY,
          w: vw,
          speed: (0.8 + Math.random() * 1.4) * depthScale,
          tier,
          phase: Math.random() * TWO_PI,
          phaseSpeed: 0.005 + Math.random() * 0.005,
          drift: flat ? 0.5 + Math.random() * 1.0 : 1.5 + Math.random() * 2.5,
          gustWeight: 0.5 + Math.random() * 0.5,
          squash:
            (0.038 + Math.random() * 0.025) *
            thickMul *
            (isOrganic ? 1.35 : 1.0),
          baseRotation:
            (gRot + (Math.random() - 0.5) * (isOrganic ? 0.06 : 0.02)) *
            rotLimit,
          taperDir: Math.random() < 0.5 ? -1 : 1,
          depthNorm: yNorm,
          curvature: isOrganic ? (Math.random() - 0.5) * 0.15 : 0,
        });
        placed++;
      }
    }
  }
  // CLOUD & MOON BAKING
  _allocCloudAtlas(width = this._perfCloudRes, height = this._perfCloudRes) {
    let canvas;
    try {
      canvas = new OffscreenCanvas(width, height);
    } catch (e) {
      canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
    }
    return {
      canvas,
      ctx: canvas.getContext("2d", { willReadFrequently: false }),
    };
  }
  _bakeAllClouds() {
    // A full bake repacks the atlases, so queued single-cloud re-bakes are void.
    this._pendingCloudBakes.clear();
    const now = performance.now();
    const minInterval = 2000;
    if (this._lastBakeTime != null && now - this._lastBakeTime < minInterval) {
      this._pendingBakeRequested = true;
      if (!this._pendingBakeTimer) {
        const remaining = minInterval - (now - this._lastBakeTime);
        this._pendingBakeTimer = setTimeout(() => {
          this._pendingBakeTimer = null;
          if (this._pendingBakeRequested) {
            this._pendingBakeRequested = false;
            this._bakeAllClouds();
          }
        }, remaining);
      }
      return;
    }
    this._lastBakeTime = now;
    this._doBakeAllClouds();
  }
  _doBakeAllClouds() {
    const rs = this._renderState;
    if (!rs) return;
    if (!this._cloudAtlases) this._cloudAtlases = [];
    if (this._cloudAtlases.length === 0)
      this._cloudAtlases.push(this._allocCloudAtlas());
    for (let i = 0; i < this._cloudAtlases.length; i++) {
      this._cloudAtlases[i].ctx.clearRect(
        0,
        0,
        this._perfCloudRes,
        this._perfCloudRes,
      );
    }
    const atlases = this._cloudAtlases,
      res = this._perfCloudRes,
      alloc = () => this._allocCloudAtlas();
    const packer = {
      atlases,
      index: 0,
      x: 0,
      y: 0,
      rowHeight: 0,
      get ctx() {
        return atlases[this.index].ctx;
      },
      get canvas() {
        return atlases[this.index].canvas;
      },
      advance() {
        if (this.index + 1 >= atlases.length) {
          if (atlases.length >= CLOUD_ATLAS_MAX) return false;
          atlases.push(alloc());
        }
        this.index++;
        this.x = 0;
        this.y = 0;
        this.rowHeight = 0;
        return true;
      },
      reserve(physW, physH, cellGap) {
        if (this.x + physW + cellGap > res) {
          this.x = 0;
          this.y += this.rowHeight + cellGap;
          this.rowHeight = 0;
        }
        if (this.y + physH > res && !this.advance()) return null;
        const cell = { x: this.x, y: this.y };
        this.x += physW + cellGap;
        if (physH > this.rowHeight) this.rowHeight = physH;
        return cell;
      },
    };
    for (let i = 0; i < this._clouds.length; i++) {
      try {
        this._bakeCloud(this._clouds[i], packer);
      } catch (e) {
        console.error("ATMO-WEATHER-CARD: failed to bake cloud", e);
      }
    }
    for (let i = 0; i < this._fgClouds.length; i++) {
      try {
        this._bakeCloud(this._fgClouds[i], packer);
      } catch (e) {
        console.error("ATMO-WEATHER-CARD: failed to bake fg cloud", e);
      }
    }
    const palette = rs.celestialCloudPalette;
    const cpCelestial =
      CELESTIAL_CLOUD_PALETTES[palette] || CELESTIAL_CLOUD_PALETTES.cool;
    for (let i = 0; i < this._celestialClouds.length; i++) {
      try {
        this._bakeCelestialCloud(this._celestialClouds[i], cpCelestial);
      } catch (e) {
        console.error("ATMO-WEATHER-CARD: failed to bake celestial cloud", e);
      }
    }
    // The clouds now carry the current light direction.
    this._updateLastSunAngleBucket();
  }
  _getCloudSunAngleBucket(w, h) {
    if (!this._cloudSunAngleLighting || !w || !h) return null;
    const celestial = this._getCelestialPosition(w, h);
    const angle =
      (Math.atan2(celestial.y - h / 2, celestial.x - w / 2) * 180) / Math.PI;
    return Math.round(angle / 10) * 10;
  }
  _getCloudSunDirection() {
    const dpr = this._cachedDimensions.dpr || 1;
    const w = this._cachedDimensions.width / dpr;
    const h = this._cachedDimensions.height / dpr;
    if (!w || !h) return null;
    const celestial = this._getCelestialPosition(w, h);
    const dx = celestial.x - w / 2;
    const dy = celestial.y - h / 2;
    const length = Math.hypot(dx, dy);
    if (!length) return null;
    return { x: dx / length, y: dy / length };
  }
  _updateLastSunAngleBucket() {
    const dpr = this._cachedDimensions.dpr || 1;
    this._lastSunAngleBucket = this._getCloudSunAngleBucket(
      this._cachedDimensions.width / dpr,
      this._cachedDimensions.height / dpr,
    );
  }
  _trackCloudSunAngle(w, h) {
    if (!this._cloudSunAngleLighting) {
      this._lastSunAngleBucket = null;
      return;
    }
    const bucket = this._getCloudSunAngleBucket(w, h);
    if (bucket === null || bucket === this._lastSunAngleBucket) return;
    this._lastSunAngleBucket = bucket;
    // The light direction does not change a cloud's size, so every cloud is
    // re-baked in its own cell over the next frames.
    this._requestAdvancedCloudBake([...this._clouds, ...this._fgClouds]);
  }
  // With a cloud list, only those clouds are re-baked in their own atlas cells,
  // spread over the next frames. Without one, everything is baked again.
  _requestAdvancedCloudBake(clouds) {
    if (clouds) {
      // Clouds too large for the atlas were never baked and stay that way.
      for (const cloud of clouds)
        if (cloud._bakedCanvas) this._pendingCloudBakes.add(cloud);
      return;
    }
    this._bakeAllClouds();
  }
  // Re-bakes queued clouds a few per frame, at least one, so breathing never
  // stalls a frame. Puffs set the cost; the GPU work behind them only shows up
  // later, so a time budget measured here would not see it.
  _processPendingCloudBakes() {
    let puffs = 0;
    for (const cloud of this._pendingCloudBakes) {
      this._pendingCloudBakes.delete(cloud);
      if (!this._rebakeCloudInPlace(cloud)) {
        this._bakeAllClouds();
        return;
      }
      puffs += cloud.puffs ? cloud.puffs.length : 0;
      if (puffs >= CLOUD_REBAKE_PUFFS_PER_FRAME) return;
    }
  }
  // Bakes a cloud again into the atlas cell it already owns. Returns false
  // when the cell is gone or too small, then the caller falls back to a full bake.
  _rebakeCloudInPlace(cloud) {
    const atlas = (this._cloudAtlases || []).find(
      (a) => a.canvas === cloud._bakedCanvas,
    );
    if (!atlas || !this._renderState) return false;
    const cellX = cloud._atlasX,
      cellY = cloud._atlasY,
      cellW = cloud._atlasW,
      cellH = cloud._atlasH;
    return this._bakeCloud(cloud, {
      canvas: atlas.canvas,
      ctx: atlas.ctx,
      reserve(physW, physH) {
        if (physW > cellW || physH > cellH) return null;
        atlas.ctx.clearRect(cellX, cellY, cellW, cellH);
        return { x: cellX, y: cellY };
      },
    });
  }
  _clearCloudBreathingTimer() {
    if (!this._cloudBreathingTimer) return;
    clearTimeout(this._cloudBreathingTimer);
    this._cloudBreathingTimer = null;
  }
  _configureCloudBreathingTimer() {
    this._clearCloudBreathingTimer();
    if (!this._cloudBreathingShapes || !this.isConnected) return;
    const scheduleNext = () => {
      this._cloudBreathingTimer = setTimeout(
        () => {
          this._cloudBreathingTimer = null;
          if (
            this._cloudBreathingShapes &&
            this._isVisible &&
            this._stateInitialized
          ) {
            const dpr = this._cachedDimensions.dpr || 1;
            const w = this._cachedDimensions.width / dpr;
            const h = this._cachedDimensions.height / dpr;
            const changedClouds = [];
            for (const cloud of [...this._clouds, ...this._fgClouds]) {
              if (!this._isCloudVisible(cloud, w, h)) continue;
              this._breatheCloudShape(cloud);
              changedClouds.push(cloud);
            }
            if (changedClouds.length)
              this._requestAdvancedCloudBake(changedClouds);
          }
          if (this._cloudBreathingShapes && this.isConnected) scheduleNext();
        },
        8000 + Math.random() * 7000,
      );
    };
    scheduleNext();
  }
  _isCloudVisible(cloud, w, h) {
    const scale = cloud.scale || 1;
    const x = cloud.x + (cloud._bakeOffX || 0) * scale;
    const y = cloud.y + (cloud._bakeOffY || 0) * scale;
    const cloudW = (cloud._bakeLogicalW || 0) * scale;
    const cloudH = (cloud._bakeLogicalH || 0) * scale;
    return x + cloudW > 0 && x < w && y + cloudH > 0 && y < h;
  }
  _breatheCloudShape(cloud) {
    for (const puff of cloud.puffs || []) {
      if (puff._breathBaseX === undefined) {
        puff._breathBaseX = puff.offsetX;
        puff._breathBaseY = puff.offsetY;
      }
      const offset = puff.rad * CLOUD_BREATH_AMOUNT;
      puff.offsetX = puff._breathBaseX + (Math.random() * 2 - 1) * offset;
      puff.offsetY = puff._breathBaseY + (Math.random() * 2 - 1) * offset;
    }
  }
  _drawNoisyPuff(ctx, radius, segments, seed) {
    const hash = (index) => {
      let mixed = (index | 0) ^ (seed | 0);
      mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
      mixed = Math.imul(mixed ^ (mixed >>> 16), 0x45d9f3b);
      return ((mixed ^ (mixed >>> 16)) >>> 0) / 0xffffffff;
    };
    ctx.beginPath();
    for (let segment = 0; segment <= segments; segment++) {
      const index = segment % segments;
      const angle = (index / segments) * TWO_PI;
      const noisyRadius = radius * (0.88 + hash(index) * 0.24);
      const x = Math.cos(angle) * noisyRadius;
      const y = Math.sin(angle) * noisyRadius;
      if (segment === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }
  // Browsers dither canvas gradients in a fixed 4x4 pixel pattern. Stacked
  // cloud layers, scaled onto the card, line it up into a visible grid, so a
  // slight blur while baking smooths it away. The pattern sits in atlas pixels,
  // so the blur does too; low-res atlases need less. Baking is rare, so this
  // costs nothing per frame.
  _cloudBakeFilter(dpr) {
    const preset =
      FILTER_PRESETS[(this._config.card_filter_clouds || "").toLowerCase()];
    const smooth = `blur(${CLOUD_BAKE_SMOOTH * Math.min(1, dpr)}px)`;
    return preset ? `${smooth} ${preset}` : smooth;
  }
  // Reusable canvas a cloud is drawn on before it is blurred into the atlas.
  _getCloudScratch(width, height) {
    const scratch = this._cloudScratch;
    if (
      scratch &&
      scratch.canvas.width >= width &&
      scratch.canvas.height >= height
    )
      return scratch;
    this._cloudScratch = this._allocCloudAtlas(
      Math.max(width, scratch ? scratch.canvas.width : 0),
      Math.max(height, scratch ? scratch.canvas.height : 0),
    );
    return this._cloudScratch;
  }
  // Returns false only when the packer has no room for the cloud.
  _bakeCloud(cloud, packer) {
    const puffs = cloud.puffs;
    if (!puffs || puffs.length === 0) return true;
    const rs = this._renderState;
    const cp = rs.cp,
      isLightBg = this._isLightBackground,
      isThemeDark = this._isThemeDark,
      isTimeNight = this._isTimeNight;
    const dpr = Math.min(this._perfCloudQuality, this._cachedDimensions.dpr),
      globalOpacity = rs.cloudGlobalOp,
      highlightOffsetBase = cp.highlightOffsetBase;
    const hOffset = cp.hOffset,
      rainyOpacityMul = cp.rainyOpacityMul,
      ambient = cp.ambient;
    const hStretch = cloud._hStretch !== undefined ? cloud._hStretch : 1.0;
    const vCompress = cloud._vCompress !== undefined ? cloud._vCompress : 0.55;
    const sunDirection = this._cloudSunAngleLighting
      ? this._getCloudSunDirection()
      : null;
    const layerHighlightOffset =
      cloud.layer === 5 && !isThemeDark ? 0.5 : highlightOffsetBase;
    const spec = CLOUD_TYPES[cloud.cloudType] || CLOUD_TYPES.organic,
      prof = spec.profile;
    const shadowCut = prof[0],
      surfaceCut = prof[1],
      hlMul = prof[2],
      shadowRad = prof[3],
      surfaceRad = prof[4];
    const maxRadMul = Math.max(shadowRad, surfaceRad, 1.0);
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    // Breathing clouds are measured around their rest shape plus the breathing
    // range, so the box stays the same and a re-bake fits into the old cell.
    const breath = this._cloudBreathingShapes ? CLOUD_BREATH_AMOUNT : 0;
    for (let j = 0; j < puffs.length; j++) {
      const p = puffs[j],
        px =
          (p._breathBaseX !== undefined ? p._breathBaseX : p.offsetX) *
          hStretch,
        py =
          (p._breathBaseY !== undefined ? p._breathBaseY : p.offsetY) *
          vCompress,
        sq = p.squash !== undefined ? p.squash : 1.0;
      const a = p.rad * hStretch * maxRadMul,
        b = p.rad * sq * vCompress * maxRadMul,
        theta = p.rotation || 0,
        cosT = Math.cos(theta),
        sinT = Math.sin(theta);
      // Rotated-ellipse AABB — must include rotation or the bake box undershoots
      // and later crops the puff (or bleeds into the neighboring atlas cell).
      const radH =
          Math.sqrt((a * cosT) ** 2 + (b * sinT) ** 2) +
          p.rad * breath * hStretch,
        radV =
          Math.sqrt((a * sinT) ** 2 + (b * cosT) ** 2) +
          p.rad * breath * vCompress;
      if (px - radH < minX) minX = px - radH;
      if (px + radH > maxX) maxX = px + radH;
      if (py - radV < minY) minY = py - radV;
      if (py + radV > maxY) maxY = py + radV;
    }
    const margin = 8;
    minX -= margin;
    minY -= margin;
    maxX += margin;
    maxY += margin;
    const bakeW = Math.ceil(maxX - minX),
      bakeH = Math.ceil(maxY - minY);
    if (bakeW <= 0 || bakeH <= 0) return true;
    const physW = Math.ceil(bakeW * dpr);
    const physH = Math.ceil(bakeH * dpr);
    if (physW > this._perfCloudRes || physH > this._perfCloudRes) return true;
    const cell = packer.reserve(physW, physH, Math.max(2, Math.ceil(2 * dpr)));
    if (!cell) return false;
    const atlasX = cell.x,
      atlasY = cell.y;
    // Puffs are drawn unfiltered on a scratch canvas, then the whole cloud is
    // blurred into the atlas in one pass. Filtering every puff on its own
    // costs several times as much.
    const scratch = this._getCloudScratch(physW, physH);
    const oc = scratch.ctx;
    oc.setTransform(1, 0, 0, 1, 0, 0);
    oc.clearRect(0, 0, physW, physH);
    oc.save();
    oc.scale(dpr, dpr);
    const t = spec.tint;
    const litR = cp.litR + t[0],
      litG = cp.litG + t[1],
      litB = cp.litB + t[2];
    const midR = cp.midR + t[3],
      midG = cp.midG + t[4],
      midB = cp.midB + t[5];
    const shadowR = cp.shadowR + t[6],
      shadowG = cp.shadowG + t[7],
      shadowB = cp.shadowB + t[8];
    const shadeH = bakeH || 1,
      bodyHlScale = hlMul * 0.5 + 0.1,
      baseOpacity = globalOpacity * cloud.opacity * ambient;
    // Immersive-light differentiation: inner gradient stops pull in tighter (see below)
    // and a quadratic bottom-fade is applied post-modifier to prevent stacked-halo mush.
    const isImmersiveLight = isLightBg && this._isImmersive;
    const simpleGrad = this._perfCloudQuality <= 1.0;
    for (let j = 0; j < puffs.length; j++) {
      const puff = puffs[j],
        sq = puff.squash !== undefined ? puff.squash : 1.0,
        drawX = puff.offsetX * hStretch - minX;
      const drawY = puff.offsetY * vCompress - minY,
        normalizedY = drawY / shadeH,
        posFactor = Math.max(0.2, 1 - normalizedY * 0.68);
      const depth = puff.depth,
        isShadow = depth < shadowCut,
        isSurface = !isShadow && depth > surfaceCut;
      let pR,
        pG,
        pB,
        finalOpacity,
        pRadius,
        pHlX = 0,
        pHlY = 0;
      if (isShadow) {
        const sf = posFactor * 0.3;
        pR = (midR * sf + shadowR * (1 - sf)) | 0;
        pG = (midG * sf + shadowG * (1 - sf)) | 0;
        pB = (midB * sf + shadowB * (1 - sf)) | 0;
        finalOpacity = baseOpacity * 0.72;
        pRadius = puff.rad * shadowRad;
        pHlY = -puff.rad * layerHighlightOffset * 0.15;
      } else if (isSurface) {
        const sf = posFactor * (0.55 + puff.shade * 0.45);
        pR = (litR * sf + midR * (1 - sf)) | 0;
        pG = (litG * sf + midG * (1 - sf)) | 0;
        pB = (litB * sf + midB * (1 - sf)) | 0;
        finalOpacity = baseOpacity * (0.68 + puff.shade * 0.3);
        pRadius = puff.rad * surfaceRad;
        const diffuse = normalizedY * normalizedY * 0.65;
        pHlX = -puff.rad * hOffset * hlMul * (1 - diffuse);
        pHlY = -puff.rad * layerHighlightOffset * hlMul * (1 - diffuse * 0.5);
      } else {
        const sf = posFactor * (0.4 + puff.shade * 0.5);
        pR = (litR * sf + midR * (1 - sf)) | 0;
        pG = (litG * sf + midG * (1 - sf)) | 0;
        pB = (litB * sf + midB * (1 - sf)) | 0;
        finalOpacity = baseOpacity * (0.55 + puff.shade * 0.35);
        pRadius = puff.rad;
        const diffuse = normalizedY * normalizedY * 0.65;
        pHlX = -puff.rad * hOffset * bodyHlScale * (1 - diffuse);
        pHlY =
          -puff.rad * layerHighlightOffset * bodyHlScale * (1 - diffuse * 0.5);
      }
      if (rainyOpacityMul !== 1.0)
        finalOpacity = Math.min(1.0, finalOpacity * rainyOpacityMul);
      if (isLightBg) {
        const bottomFade = isImmersiveLight ? 0.5 : 0.3;
        finalOpacity *= 1 - normalizedY * normalizedY * bottomFade;
      }
      let dR = pR,
        dG = pG,
        dB = pB,
        dMidR = midR,
        dMidG = midG,
        dMidB = midB,
        dShadR = shadowR,
        dShadG = shadowG,
        dShadB = shadowB;
      if (isThemeDark && finalOpacity < 0.2) {
        const dim = isTimeNight ? 0.4 : 0.75;
        finalOpacity = Math.min(1.0, finalOpacity * (isTimeNight ? 2.5 : 2.0));
        dR = (dR * dim) | 0;
        dG = (dG * dim) | 0;
        dB = (dB * dim) | 0;
        dMidR = (dMidR * dim) | 0;
        dMidG = (dMidG * dim) | 0;
        dMidB = (dMidB * dim) | 0;
        dShadR = (dShadR * dim) | 0;
        dShadG = (dShadG * dim) | 0;
        dShadB = (dShadB * dim) | 0;
      }
      if (sunDirection) {
        const highlightDistance = Math.hypot(pHlX, pHlY);
        pHlX = sunDirection.x * highlightDistance;
        pHlY = sunDirection.y * highlightDistance;
      }
      if (finalOpacity < 0.005) continue;
      oc.save();
      oc.translate(drawX, drawY);
      if (puff.rotation) oc.rotate(puff.rotation);
      oc.scale(hStretch, sq * vCompress);
      const grad = oc.createRadialGradient(pHlX, pHlY, 0, 0, 0, pRadius);
      if (simpleGrad) {
        grad.addColorStop(0, `rgba(${dR},${dG},${dB},${finalOpacity})`);
        grad.addColorStop(1, `rgba(${dShadR},${dShadG},${dShadB},0)`);
      } else if (isShadow) {
        grad.addColorStop(0, `rgba(${dR},${dG},${dB},${finalOpacity})`);
        grad.addColorStop(
          0.45,
          `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * 0.55})`,
        );
        grad.addColorStop(1.0, `rgba(${dShadR},${dShadG},${dShadB},0)`);
      } else if (isSurface) {
        grad.addColorStop(0, `rgba(${dR},${dG},${dB},${finalOpacity})`);
        grad.addColorStop(
          0.22,
          `rgba(${dR},${dG},${dB},${finalOpacity * 0.9})`,
        );
        if (isLightBg) {
          grad.addColorStop(
            0.45,
            `rgba(${dMidR},${dMidG},${dMidB},${finalOpacity * (isImmersiveLight ? 0.52 : 0.46)})`,
          );
          grad.addColorStop(
            isImmersiveLight ? 0.62 : 0.7,
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * (isImmersiveLight ? 0.09 : 0.12)})`,
          );
          grad.addColorStop(
            isImmersiveLight ? 0.82 : 0.9,
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * 0.01})`,
          );
        } else {
          grad.addColorStop(
            0.4,
            `rgba(${dMidR},${dMidG},${dMidB},${finalOpacity * 0.42})`,
          );
          grad.addColorStop(
            0.65,
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * 0.1})`,
          );
        }
        grad.addColorStop(1.0, `rgba(${dShadR},${dShadG},${dShadB},0)`);
      } else {
        const midStop = 0.28 + puff.softness * 0.22;
        grad.addColorStop(0, `rgba(${dR},${dG},${dB},${finalOpacity})`);
        if (isLightBg) {
          grad.addColorStop(
            midStop,
            `rgba(${dMidR},${dMidG},${dMidB},${finalOpacity * (isImmersiveLight ? 0.74 : 0.68)})`,
          );
          const shelf = midStop + (1.0 - midStop) * 0.42;
          grad.addColorStop(
            shelf,
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * (isImmersiveLight ? 0.14 : 0.18)})`,
          );
          grad.addColorStop(
            shelf + (1.0 - shelf) * (isImmersiveLight ? 0.42 : 0.55),
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * 0.02})`,
          );
          grad.addColorStop(1.0, `rgba(${dShadR},${dShadG},${dShadB},0)`);
        } else {
          grad.addColorStop(
            midStop,
            `rgba(${dMidR},${dMidG},${dMidB},${finalOpacity * 0.78})`,
          );
          grad.addColorStop(
            0.65,
            `rgba(${dShadR},${dShadG},${dShadB},${finalOpacity * 0.28})`,
          );
          grad.addColorStop(0.85, `rgba(${dShadR},${dShadG},${dShadB},0)`);
        }
      }
      oc.fillStyle = grad;
      if (this._perfEffects >= 1)
        this._drawNoisyPuff(oc, pRadius, 20, (cloud.seed || 0) + j * 101);
      else {
        oc.beginPath();
        oc.arc(0, 0, pRadius, 0, TWO_PI);
      }
      oc.fill();
      oc.restore();
    }
    oc.restore();
    const atlasCtx = packer.ctx;
    atlasCtx.save();
    // Hard confinement so the blur can't bleed into neighbor cells.
    atlasCtx.beginPath();
    atlasCtx.rect(atlasX, atlasY, physW, physH);
    atlasCtx.clip();
    atlasCtx.filter = this._cloudBakeFilter(dpr);
    atlasCtx.drawImage(
      scratch.canvas,
      0,
      0,
      physW,
      physH,
      atlasX,
      atlasY,
      physW,
      physH,
    );
    atlasCtx.restore();
    cloud._bakedCanvas = packer.canvas;
    cloud._atlasX = atlasX;
    cloud._atlasY = atlasY;
    cloud._atlasW = physW;
    cloud._atlasH = physH;
    cloud._bakeOffX = minX;
    cloud._bakeOffY = minY;
    cloud._bakeLogicalW = bakeW;
    cloud._bakeLogicalH = bakeH;
    return true;
  }
  _bakeCelestialCloud(cloud, cp) {
    const puffs = cloud.puffs;
    if (!puffs || puffs.length === 0) return;
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (let j = 0; j < puffs.length; j++) {
      const p = puffs[j],
        a = p.rad * 1.08,
        b = a * (p.squash !== undefined ? p.squash : 1.0),
        theta = p.rotation || 0,
        cosT = Math.cos(theta),
        sinT = Math.sin(theta);
      // Rotated-ellipse AABB — matches the rotate()+scale(1,squash) applied below,
      // otherwise the puff gets hard-clipped at this canvas's own edge.
      const radH = Math.sqrt((a * cosT) ** 2 + (b * sinT) ** 2),
        radV = Math.sqrt((a * sinT) ** 2 + (b * cosT) ** 2);
      if (p.offsetX - radH < minX) minX = p.offsetX - radH;
      if (p.offsetX + radH > maxX) maxX = p.offsetX + radH;
      if (p.offsetY - radV < minY) minY = p.offsetY - radV;
      if (p.offsetY + radV > maxY) maxY = p.offsetY + radV;
    }
    const pad = 6;
    minX -= pad;
    minY -= pad;
    maxX += pad;
    maxY += pad;
    const bakeW = Math.ceil(maxX - minX);
    const bakeH = Math.ceil(maxY - minY);
    if (bakeW <= 0 || bakeH <= 0) return;
    const shadeH = bakeH || 1;
    const oc = document.createElement("canvas");
    oc.width = bakeW;
    oc.height = bakeH;
    const oCtx = oc.getContext("2d", { willReadFrequently: false });
    oCtx.filter =
      FILTER_PRESETS[(this._config.card_filter_clouds || "").toLowerCase()] ||
      "none";
    for (let j = 0; j < puffs.length; j++) {
      const puff = puffs[j],
        drawX = puff.offsetX - minX,
        drawY = puff.offsetY - minY,
        normY = drawY / shadeH;
      const posFactor = Math.max(0.2, 1 - normY * 0.55),
        depth = puff.depth,
        isShadow = depth < 0.3,
        isSurface = depth > 0.65;
      let pR, pG, pB, opMul, radMul, hlYOff;
      if (isShadow) {
        const sf = posFactor * 0.3;
        pR = (cp.midR * sf + cp.shadowR * (1 - sf)) | 0;
        pG = (cp.midG * sf + cp.shadowG * (1 - sf)) | 0;
        pB = (cp.midB * sf + cp.shadowB * (1 - sf)) | 0;
        opMul = 0.72;
        radMul = 0.88;
        hlYOff = 0;
      } else if (isSurface) {
        const sf = posFactor * (0.55 + puff.shade * 0.45);
        pR = (cp.litR * sf + cp.midR * (1 - sf)) | 0;
        pG = (cp.litG * sf + cp.midG * (1 - sf)) | 0;
        pB = (cp.litB * sf + cp.midB * (1 - sf)) | 0;
        opMul = 0.7 + puff.shade * 0.28;
        radMul = 1.05;
        hlYOff = -puff.rad * 0.42;
      } else {
        const sf = posFactor * (0.42 + puff.shade * 0.48);
        pR = (cp.litR * sf + cp.midR * (1 - sf)) | 0;
        pG = (cp.litG * sf + cp.midG * (1 - sf)) | 0;
        pB = (cp.litB * sf + cp.midB * (1 - sf)) | 0;
        opMul = 0.58 + puff.shade * 0.32;
        radMul = 1.0;
        hlYOff = -puff.rad * 0.22;
      }
      const finalOp = cloud.opacity * puff.shade * opMul;
      if (finalOp < 0.005) continue;
      const pRadius = puff.rad * radMul;
      const grad = oCtx.createRadialGradient(0, hlYOff, 0, 0, 0, pRadius);
      if (isShadow) {
        grad.addColorStop(0, `rgba(${pR},${pG},${pB},${finalOp})`);
        grad.addColorStop(
          0.45,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},${finalOp * 0.55})`,
        );
        grad.addColorStop(
          1.0,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},0)`,
        );
      } else if (isSurface) {
        grad.addColorStop(0, `rgba(${pR},${pG},${pB},${finalOp})`);
        grad.addColorStop(0.22, `rgba(${pR},${pG},${pB},${finalOp * 0.9})`);
        grad.addColorStop(
          0.48,
          `rgba(${cp.midR},${cp.midG},${cp.midB},${finalOp * 0.52})`,
        );
        grad.addColorStop(
          0.72,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},${finalOp * 0.14})`,
        );
        grad.addColorStop(
          1.0,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},0)`,
        );
      } else {
        const midStop = 0.3 + puff.softness * 0.18;
        grad.addColorStop(0, `rgba(${pR},${pG},${pB},${finalOp})`);
        grad.addColorStop(
          midStop,
          `rgba(${cp.midR},${cp.midG},${cp.midB},${finalOp * 0.72})`,
        );
        grad.addColorStop(
          midStop + 0.3,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},${finalOp * 0.2})`,
        );
        grad.addColorStop(
          1.0,
          `rgba(${cp.shadowR},${cp.shadowG},${cp.shadowB},0)`,
        );
      }
      oCtx.save();
      oCtx.translate(drawX, drawY);
      if (puff.rotation) oCtx.rotate(puff.rotation);
      if (puff.squash !== 1.0) oCtx.scale(1, puff.squash);
      oCtx.fillStyle = grad;
      if (this._perfEffects >= 1)
        this._drawNoisyPuff(oCtx, pRadius, 20, (cloud.seed || 0) + j * 101);
      else {
        oCtx.beginPath();
        oCtx.arc(0, 0, pRadius, 0, TWO_PI);
      }
      oCtx.fill();
      oCtx.restore();
    }
    oCtx.filter = "none";
    cloud._bakedCanvas = oc;
    cloud._bakeOffX = minX;
    cloud._bakeOffY = minY;
    cloud._bakeW = bakeW;
    cloud._bakeH = bakeH;
  }
  _buildMoonCache(ctx, moonRadius, moonScale, w, h, useLightColors, styleKey) {
    const mc = {};
    const applyStops = (grad, cfg, peak) => {
      for (let si = 0; si < cfg.length; si++) {
        const stop = cfg[si];
        grad.addColorStop(
          stop[0],
          stop[2] === 0
            ? `rgba(${stop[1]}, 0)`
            : `rgba(${stop[1]}, ${stop[2] / peak})`,
        );
      }
    };
    if (useLightColors) {
      const lightGlowR = Math.min(h, w) * 0.336 * moonScale,
        glow = ctx.createRadialGradient(0, 0, 0, 0, 0, lightGlowR);
      const cfg = MOON_STYLE_COLORS.glow[styleKey];
      applyStops(glow, cfg.stops, cfg.peak);
      mc.glow = glow;
      mc.glowR = lightGlowR;
      mc.glowPeak = cfg.peak;
    }
    {
      const g = ctx.createRadialGradient(
        -moonRadius * 0.3,
        -moonRadius * 0.3,
        0,
        0,
        0,
        moonRadius,
      );
      const cfg = MOON_STYLE_COLORS.fullDisc[styleKey];
      applyStops(g, cfg.stops, cfg.peak);
      mc.fullDisc = g;
      mc.fullDiscPeak = cfg.peak;
    }
    {
      const g = ctx.createRadialGradient(
        -moonRadius * 0.2,
        -moonRadius * 0.2,
        0,
        0,
        0,
        moonRadius,
      );
      const cfg = MOON_STYLE_COLORS.partDisc[styleKey];
      applyStops(g, cfg.stops, cfg.peak);
      mc.partDisc = g;
      mc.partDiscPeak = cfg.peak;
    }
    {
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, moonRadius),
        limbAlpha = useLightColors ? 0.12 : 0.22;
      g.addColorStop(0, "rgba(0,0,0,0)");
      g.addColorStop(0.55, "rgba(0,0,0,0)");
      g.addColorStop(1, `rgba(0,0,0,${limbAlpha})`);
      mc.limbDark = g;
    }
    return mc;
  }
  // RENDERING (PER-FRAME)
  // One blurred sprite per corona tongue, rebuilt when size, color, filter or
  // pixel density change.
  _getCoronaSprites(specs, auraR, color, sunFilter) {
    const dpr = this._cachedDimensions.dpr || 1;
    const key = `${auraR}|${color}|${sunFilter}|${dpr}`;
    if (this._coronaSprites && this._coronaSprites.key === key)
      return this._coronaSprites.list;
    const [gR, gG, gB] = color;
    // The main canvas is scaled by dpr but filter lengths are not, so the blur
    // is given in physical pixels here as it was on the card.
    const blur = Math.max(2, auraR * 0.06);
    const pad = Math.ceil(blur * 3);
    const filter =
      sunFilter === "none" ? `blur(${blur}px)` : `blur(${blur}px) ${sunFilter}`;
    const list = specs.map(([angle, lengthRatio, widthRatio, alpha]) => {
      const length = auraR * lengthRatio,
        width = auraR * widthRatio;
      const physW = Math.ceil(length * 2 * dpr) + pad * 2,
        physH = Math.ceil(width * 2 * dpr) + pad * 2;
      const { canvas, ctx } = this._allocCloudAtlas(physW, physH);
      ctx.filter = filter;
      ctx.translate(physW / 2, physH / 2);
      ctx.scale(dpr, dpr);
      const gradient = ctx.createLinearGradient(-length, 0, length, 0);
      gradient.addColorStop(0, `rgba(${gR},${gG},${gB},0)`);
      gradient.addColorStop(0.28, `rgba(${gR},${gG},${gB},${alpha * 0.7})`);
      gradient.addColorStop(0.58, `rgba(${gR},${gG},${gB},${alpha})`);
      gradient.addColorStop(1, `rgba(${gR},${gG},${gB},0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(0, 0, length, width, 0, 0, TWO_PI);
      ctx.fill();
      return {
        canvas,
        angle,
        lengthRatio,
        width: physW / dpr,
        height: physH / dpr,
      };
    });
    this._coronaSprites = { key, list };
    return list;
  }
  _drawCelestialGlow(ctx, w, h) {
    const glow = this._renderState.glow;
    if (!glow) return;
    const fadeOpacity = this._layerFadeProgress.effects;
    const { x: cx, y: cy } = this._getCelestialPosition(w, h);
    const sunBaseR = this._celestialSize ? this._celestialSize / 2 : 31,
      sizeCap = Math.min(w, h) * 0.9;
    const [gR, gG, gB] = glow.color;
    ctx.save();
    const sunFilter =
      FILTER_PRESETS[(this._config.card_filter_sun || "").toLowerCase()] ||
      "none";
    ctx.filter = sunFilter;
    if (glow.compOp) ctx.globalCompositeOperation = glow.compOp;
    ctx.translate(cx, cy);
    if (glow.showDisc) {
      const auraR = Math.min(sunBaseR * 5.8 * (glow.auraSizeMul || 1), sizeCap);
      const coronaSpecs = [
        [-2.82, 0.82, 0.12, 0.14],
        [-2.25, 0.58, 0.16, 0.1],
        [-1.72, 0.92, 0.1, 0.12],
        [-1.08, 0.66, 0.14, 0.09],
        [-0.42, 0.8, 0.12, 0.13],
        [0.18, 0.56, 0.17, 0.1],
        [0.82, 0.88, 0.11, 0.12],
        [1.46, 0.64, 0.15, 0.09],
        [2.16, 0.78, 0.12, 0.11],
        [2.78, 0.52, 0.18, 0.08],
      ];
      const auraPhase = this._sunPulsePhase / glow.breathPeriodMul;
      const auraX =
          Math.sin(auraPhase * 1.55) * sunBaseR * 0.065 +
          Math.sin(auraPhase * 2.8 + 1.2) * sunBaseR * 0.028,
        auraY = Math.cos(auraPhase * 1.2 + 0.8) * sunBaseR * 0.045,
        auraScale = 1 + Math.sin(auraPhase * 1.9 + 2.1) * 0.028;
      ctx.globalAlpha =
        fadeOpacity *
        Math.min(1, glow.intensity * 0.82 * (glow.auraOpacityMul || 1));
      // The corona tongues are blurred once into sprites; each frame only
      // moves, turns and stretches them. Low mode keeps only the disc.
      if (this._perfEffects >= 1) {
        const sprites = this._getCoronaSprites(
          coronaSpecs,
          auraR,
          glow.color,
          sunFilter,
        );
        ctx.filter = "none";
        for (const sprite of sprites) {
          const tonguePhase = auraPhase * 1.35 + sprite.angle * 1.7;
          const tongueScale = 1 + Math.sin(tonguePhase) * 0.075;
          const centerOffset =
            auraR * (0.2 + sprite.lengthRatio * 0.28) * auraScale * tongueScale;
          ctx.save();
          ctx.translate(
            Math.cos(sprite.angle) * centerOffset + auraX,
            Math.sin(sprite.angle) * centerOffset + auraY,
          );
          ctx.rotate(sprite.angle);
          ctx.scale(
            auraScale * tongueScale,
            auraScale * (1 + Math.cos(tonguePhase) * 0.04),
          );
          ctx.drawImage(
            sprite.canvas,
            -sprite.width / 2,
            -sprite.height / 2,
            sprite.width,
            sprite.height,
          );
          ctx.restore();
        }
        ctx.filter = sunFilter;
      }
      if (!this._sunDiscGrad || this._sunDiscGradR !== sunBaseR) {
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, sunBaseR * 3.0);
        if (this._isLightBackground) {
          g.addColorStop(0.0, "rgba(255, 255, 255, 1)");
          g.addColorStop(0.1, "rgba(255, 255, 240, 0.98)");
          g.addColorStop(0.28, "rgba(255, 242, 170, 0.94)");
          g.addColorStop(0.33, "rgba(255, 210, 90, 0.82)");
          g.addColorStop(0.36, "rgba(255, 198, 65, 0.60)");
          g.addColorStop(0.42, "rgba(255, 188, 52, 0.38)");
          g.addColorStop(0.7, "rgba(255, 178, 42, 0.20)");
          g.addColorStop(1.0, "rgba(255, 162, 32, 0)");
        } else {
          g.addColorStop(0.0, "rgba(255, 238, 200, 1)");
          g.addColorStop(0.1, "rgba(255, 230, 178, 0.96)");
          g.addColorStop(0.28, "rgba(255, 214, 130, 0.90)");
          g.addColorStop(0.33, "rgba(255, 188, 72, 0.78)");
          g.addColorStop(0.36, "rgba(255, 176, 54, 0.56)");
          g.addColorStop(0.42, "rgba(255, 188, 52, 0.38)");
          g.addColorStop(0.7, "rgba(255, 178, 42, 0.20)");
          g.addColorStop(1.0, "rgba(255, 162, 32, 0)");
        }
        this._sunDiscGrad = g;
        this._sunDiscGradR = sunBaseR;
      }
      ctx.fillStyle = this._sunDiscGrad;
      fillCircle(ctx, 0, 0, sunBaseR * 3.0);
      // A low sun turns gold, and orange just before it sets.
      const gl = this._golden;
      if (gl && gl.g > 0.01) {
        const s = gl.s,
          a = Math.min(0.85, 0.4 * gl.g + 0.4 * s);
        const rgb = [255, Math.round(196 - 76 * s), Math.round(96 - 46 * s)];
        const warm = ctx.createRadialGradient(0, 0, 0, 0, 0, sunBaseR * 1.15);
        warm.addColorStop(0, `rgba(${rgb}, ${a * 0.7})`);
        warm.addColorStop(0.75, `rgba(${rgb}, ${a})`);
        warm.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.save();
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = warm;
        fillCircle(ctx, 0, 0, sunBaseR * 1.15);
        ctx.restore();
      }
    } else {
      // ---- DIFFUSE MODE (sun-behind-clouds backlight) ----
      const csGlowScale = sunBaseR / 26,
        outerR = Math.min(
          92 * csGlowScale * glow.sizeMul * (glow.auraSizeMul || 1),
          sizeCap,
        );
      const coreR = Math.min(42 * csGlowScale * glow.sizeMul, sizeCap * 0.45);
      if (
        !this._diffuseGlowCache ||
        this._diffuseGlowCache.key !== glow.cacheKey ||
        this._diffuseGlowCache.outerR !== outerR
      ) {
        const outer = ctx.createRadialGradient(0, 0, 0, 0, 0, outerR);
        outer.addColorStop(0, `rgba(${gR},${gG},${gB},0.58)`);
        outer.addColorStop(0.14, `rgba(${gR},${gG},${gB},0.32)`);
        outer.addColorStop(0.32, `rgba(${gR},${gG},${gB},0.12)`);
        outer.addColorStop(0.6, `rgba(${gR},${gG},${gB},0.025)`);
        outer.addColorStop(1, `rgba(${gR},${gG},${gB},0)`);
        const core = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
        core.addColorStop(0, `rgba(${gR},${gG},${gB},0.48)`);
        core.addColorStop(0.35, `rgba(${gR},${gG},${gB},0.18)`);
        core.addColorStop(1, `rgba(${gR},${gG},${gB},0)`);
        this._diffuseGlowCache = {
          outer,
          core,
          outerR,
          coreR,
          key: glow.cacheKey,
        };
      }
      // Subtle opacity breath — slow pulse matches heavy atmosphere
      const breathPhase = this._sunPulsePhase / glow.breathPeriodMul,
        t = (Math.sin(breathPhase) + 1) / 2,
        breathMod = 1.0 + (t - 0.5) * 0.2 * glow.breathAmp,
        dc = this._diffuseGlowCache;
      ctx.globalAlpha = Math.min(
        1.0,
        fadeOpacity * glow.intensity * breathMod * (glow.auraOpacityMul || 1),
      );
      ctx.fillStyle = dc.outer;
      fillCircle(ctx, 0, 0, dc.outerR);
      ctx.fillStyle = dc.core;
      fillCircle(ctx, 0, 0, dc.coreR);
    }
    ctx.filter = "none";
    ctx.restore();
  }
  _drawCelestialClouds(ctx, w, h, effectiveWind) {
    drawCelestialClouds(this, ctx, w, h, effectiveWind);
  }
  _drawStars(ctx, w, h, dpr) {
    drawStars(this, ctx, w, h, dpr);
  }
  _drawShootingStars(ctx, w, h) {
    drawShootingStars(this, ctx, w, h, LIMITS, TRAIL_CAP_SHOOTING_STAR);
  }
  _drawComets(ctx, w, h) {
    drawComets(this, ctx, w, h, TRAIL_CAP_COMET);
  }
  _drawMoon(ctx, w, h) {
    drawMoon(this, ctx, w, h, MOON_STYLE_COLORS, MOON_CRATERS);
  }
  _drawRain(ctx, w, h, effectiveWind) {
    drawRain(this, ctx, w, h, effectiveWind);
  }
  _drawSnow(ctx, w, h, effectiveWind) {
    drawSnow(this, ctx, w, h, effectiveWind);
  }
  _drawHail(ctx, w, h, effectiveWind) {
    drawHail(this, ctx, w, h, effectiveWind);
  }
  _drawLightning(ctx, w, h, boltCtx) {
    drawLightning(this, ctx, w, h, boltCtx);
  }
  _drawFog(ctx, w) {
    drawFog(this, ctx, w);
  }
  _drawBirds(ctx, w, h) {
    drawBirds(this, ctx, w, h);
  }
  _drawPlanes(ctx, w, h) {
    drawPlanes(this, ctx, w, h, CONTRAIL_OFFSETS, PLANE_PATH, TRAIL_CAP_PLANE);
  }
  // ANIMATION LOOP
  _animate(timestamp) {
    if (!this.isConnected || this._animID === null || !this._isVisible) {
      this._stopAnimation();
      return;
    }
    if (shouldSkipFrame(this, timestamp)) {
      this._animID = requestAnimationFrame(this._boundAnimate);
      return;
    }
    if (!this._ctxs) {
      this._animID = requestAnimationFrame(this._boundAnimate);
      return;
    }
    const { bg, mid, fg } = this._ctxs;
    const dpr = this._cachedDimensions.dpr || window.devicePixelRatio || 1;
    const w = this._elements.bg.width / dpr,
      h = this._elements.bg.height / dpr,
      p = this._params;
    if (!p || w === 0 || h === 0) {
      this._animID = requestAnimationFrame(this._boundAnimate);
      return;
    }
    bg.clearRect(0, 0, w, h);
    mid.clearRect(0, 0, w, h);
    fg.clearRect(0, 0, w, h);
    this._prepareSpill(w, dpr);
    if (!this._stateInitialized || !this._renderGate.isRevealed) {
      this._animID = requestAnimationFrame(this._boundAnimate);
      return;
    }
    if (this._pendingCloudBakes.size) this._processPendingCloudBakes();
    const effectiveWind = advanceWindAndPulse(this);
    try {
      renderAnimationFrame(this, bg, mid, fg, w, h, dpr, effectiveWind);
      this._tickFrost(timestamp);
    } catch (e) {
      // A single rendering error must never permanently stop the RAF loop.
      console.error("ATMO-WEATHER-CARD: render frame failed", e);
    }
    this._animID = requestAnimationFrame(this._boundAnimate);
  }
  // Rime on the card (effect_frost). Only on a card with its own background:
  // the immersive style has no pane for it. It appears with a soft fade at
  // the measured amount, then grows and thaws slowly when the readings
  // change. Redrawn at most once a second, and when size or light change.
  _tickFrost(now) {
    const el = this._elements && this._elements.frost;
    if (!el) return;
    let f = this._frost;
    // Switched off, no effects, or the immersive style: gone at once.
    if (!this._fx.frost || this._perfEffects < 1 || this._isImmersive) {
      if (f) f.layer.destroy();
      this._frost = null;
      return;
    }
    const target = this._frostTarget;
    const on = !!target && target.amount > 0;
    const goal = on ? target.amount : 0;
    if (!f) {
      if (!on) return;
      f = this._frost = {
        layer: new FrostLayer(el),
        shown: goal,
        drawn: -1,
        key: "",
        lastDraw: 0,
        last: now,
        fresh: true,
      };
    }
    const dt = Math.max(0, Math.min(1, (now - f.last) / 1000));
    f.last = now;
    const d = goal - f.shown;
    const step = (d > 0 ? FROST_GROW_PER_S : FROST_THAW_PER_S) * dt;
    f.shown = Math.abs(d) <= step ? goal : f.shown + Math.sign(d) * step;
    if (f.shown <= 0 && !on) {
      f.layer.destroy();
      this._frost = null;
      return;
    }
    // The card size in CSS pixels, from the last resize (no layout read here).
    const dims = this._cachedDimensions;
    const dpr = dims.dpr || 1;
    const resized = f.layer.resize(dims.width / dpr, dims.height / dpr);
    if (!f.layer.w) return;
    const t = target || { density: 0, night: false, mode: "matte", strength: 0 };
    const sun = this._getCelestialPosition(f.layer.w, f.layer.h);
    const light = {
      mode: t.mode,
      strength: t.strength,
      x: Math.round(sun.x / 8) * 8,
      y: Math.round(sun.y / 8) * 8,
    };
    const key = `${t.density.toFixed(2)}|${t.night}|${light.mode}|${light.strength}|${light.x}|${light.y}`;
    const grown = Math.abs(f.shown - f.drawn) > 0.005 && now - f.lastDraw >= FROST_REDRAW_MS;
    if (resized || key !== f.key || grown || f.drawn < 0) {
      f.layer.draw(f.shown, t.density, t.night, light);
      f.drawn = f.shown;
      f.key = key;
      f.lastDraw = now;
    }
    if (f.fresh) {
      // Shown in the next frame, so the fade runs from 0.
      f.fresh = false;
      requestAnimationFrame(() => this._frost && this._frost.layer.setVisible(true));
    }
  }
  _startAnimation() {
    if (this._animID === null && this._isVisible) {
      this._lastFrameTime = performance.now();
      this._frameScale = 1;
      this._animID = requestAnimationFrame(this._boundAnimate);
    }
  }
  _stopAnimation() {
    if (this._animID !== null) {
      cancelAnimationFrame(this._animID);
      this._animID = null;
    }
  }
}
const CARD_NAME = "atmo-weather-card";
// Offered in the card picker. Home brings its own house until you add yours.
const LAYOUT_LABELS = Object.freeze({ standard: "Standard", compact: "Compact", wide: "Wide", home: "Home", panel: "Panel" });

if (!customElements.get(CARD_NAME)) {
  customElements.define(CARD_NAME, AtmoWeatherCard);
  (window.customCards ??= []).push({
    type: CARD_NAME,
    name: "Atmo Weather Card",
    description:
      "An animated sky built from your weather data: clouds, rain, snow, wind, sun and moon",
    preview: true,
    documentationURL: "https://whyisthisbroken.github.io/atmo-weather-card/",
    // Home Assistant suggests it for a weather entity, in each layout.
    getEntitySuggestion: (hass, entityId) =>
      typeof entityId === "string" && entityId.startsWith("weather.")
        ? Object.keys(LAYOUT_LABELS).map((layout) => ({
            label: LAYOUT_LABELS[layout],
            config: { type: `custom:${CARD_NAME}`, ...stubConfig(entityId, hass, layout) },
          }))
        : null,
  });
}
