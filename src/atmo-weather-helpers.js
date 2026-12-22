import { CONFIG_DEFAULTS } from "./atmo-weather-config.js";
import { ACTIVE_STATES, FORECAST_UNAVAILABLE } from "./atmo-weather-data.js";

// Figtree ships in dist/, so no request leaves the user's network.
export const FIGTREE_FACES = Object.freeze([
  [
    "figtree-latin-ext-wght-normal.woff2",
    "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF",
  ],
  [
    "figtree-latin-wght-normal.woff2",
    "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD",
  ],
]);
// One CSS length from the config: a bare number is pixels, nothing is 0px.
export function cssLength(value) {
  const text = String(value ?? "").trim();
  if (text === "" || text === "0") return "0px";
  return /[a-z%]/i.test(text) ? text : `${text}px`;
}
export function loadFigtreeFont() {
  if (window._figtreeLoaded) return;
  window._figtreeLoaded = true;
  const style = document.createElement("style");
  style.textContent = FIGTREE_FACES.map(([file, unicodeRange]) => {
    const url = new URL(`./${file}`, import.meta.url).href;
    return `@font-face{font-family:'Figtree';font-style:normal;font-display:swap;font-weight:300 900;src:url("${url}") format("woff2-variations");unicode-range:${unicodeRange};}`;
  }).join("");
  document.head.appendChild(style);
}
export function resolveBackgroundStyle(cfg) {
  const style = (cfg.card_background_style || "").toLowerCase();
  return ["contrast", "frosted", "theme"].includes(style)
    ? style
    : CONFIG_DEFAULTS.card_background_style;
}
export function forecastUnavailableText(lang) {
  const base = String(lang || "").toLowerCase().split("-")[0];
  return FORECAST_UNAVAILABLE[base] || FORECAST_UNAVAILABLE.en;
}
// "bottom-right" as [vertical, horizontal]. A single word names one side:
// left, right and center sit in the middle row, anything else at the top.
const MIDDLE_ROW = Object.freeze(["left", "center", "right"]);
export function anchorSides(anchor) {
  const sides = anchor.split("-");
  if (sides.length === 1) sides.unshift(MIDDLE_ROW.includes(anchor) ? "center" : "top");
  return sides;
}
export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
// Removes a trailing unit (with any space before it) from a formatted value.
// Home Assistant formats weather temperatures as "12 °C"; fancy_unit draws
// the unit itself.
export function stripTrailingUnit(text, unit) {
  const value = String(text);
  if (!unit) return value;
  const trimmed = value.replace(/[\s\u00a0\u202f]+$/, "");
  if (!trimmed.endsWith(unit) || trimmed.length === unit.length) return value;
  return trimmed.slice(0, -unit.length).replace(/[\s\u00a0\u202f]+$/, "");
}
// What Home Assistant wrote around the number of a formatted value: "%" for
// "65 %". The number may have separators, as in "1.234,5 hPa".
const FORMATTED_NUMBER = /[-\u2212+]?\p{Nd}+(?:[.,'\u2019\u066b\u066c\s]\p{Nd}+)*/u;
export const unitInText = (text) => String(text).replace(FORMATTED_NUMBER, "").trim();
// A size from the config: a bare number is pixels, everything else is taken
// as it is, "" when there is none.
export function cssSize(value) {
  const text = String(value ?? "").trim();
  return /^-?\d+(\.\d+)?$/.test(text) ? `${text}px` : text;
}
export function escapeHtmlAttr(value) {
  return escapeHtml(value);
}
// Numbers and dates in the user's language. Building a formatter is by far the
// slowest part of a chip, so each kind is built once and kept for the page.
const _formatters = new Map();
export function formatter(Kind, lang, options) {
  const key = `${Kind.name} ${lang} ${JSON.stringify(options)}`;
  let known = _formatters.get(key);
  if (!known) _formatters.set(key, (known = new Kind(lang, options)));
  return known;
}
export const numberText = (value, lang, maxDigits = 1, minDigits = 0) =>
  formatter(Intl.NumberFormat, lang, { minimumFractionDigits: minDigits, maximumFractionDigits: maxDigits }).format(value);
// An unreadable date gives "", where format() would throw.
export const dateText = (date, lang, options) =>
  isNaN(date) ? "" : formatter(Intl.DateTimeFormat, lang, options).format(date);
// A state or attribute as a number, NaN when it is text, empty or missing.
export function numeric(raw) {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : NaN;
  if (typeof raw !== "string" || !raw.trim()) return NaN;
  const n = Number(raw);
  return Number.isFinite(n) ? n : NaN;
}
// How a ring or bar chip is filled.
//   percent  filled share of the scale, 0 to 100 with one digit
//   color    one color for the filled part, "" for the theme's own
//   scale    color stops along the whole scale (the ring shows a part of it)
//   filled   the same stops measured along the filled part only (the bar,
//            which is as long as its value)
// mode: "solid" colors the gauge by the threshold the value has reached,
// "segments" shows hard color steps, "gradient" blends from step to step.
export function gaugeFill({ value, min, max, color, thresholds, mode }) {
  const known = Number.isFinite(value);
  const share = (v) => Math.min(Math.max((v - min) / (max - min || 1), 0), 1) * 100;
  const position = known ? share(value) : 0;
  const fill = {
    percent: position.toFixed(1),
    color: color && color !== "auto" ? color : "",
    scale: "",
    filled: "",
  };
  const steps = (Array.isArray(thresholds) ? thresholds : [])
    .map((step) => ({ from: parseFloat(step && step.value), color: step && step.color }))
    .filter((step) => step.color && Number.isFinite(step.from))
    .sort((a, b) => a.from - b.from);
  if (!known || !steps.length) return fill;
  if (mode === "solid") {
    const reached = steps.filter((step) => step.from <= value).pop();
    if (reached) fill.color = reached.color;
    return fill;
  }
  if (mode !== "segments" && mode !== "gradient") return fill;
  // A segment reaches to where the next one starts, the last one to the end.
  const stops = steps.flatMap((step, i) => {
    const start = [step.color, share(step.from)];
    if (mode === "gradient") return [start];
    const next = steps[i + 1];
    return [start, [step.color, next ? share(next.from) : 100]];
  });
  const css = (zoom) => stops.map(([c, at]) => `${c} ${(at * zoom).toFixed(1)}%`).join(", ");
  fill.scale = css(1);
  if (position > 0) fill.filled = css(100 / position);
  return fill;
}
// The entries that are still ahead. Today counts for a daily forecast, an
// hourly one starts with the next full hour the service sends.
export function upcomingForecast(entries, daily) {
  const start = new Date();
  if (daily) start.setHours(0, 0, 0, 0);
  return entries.filter((entry) => new Date(entry.datetime) >= start);
}
const DAY_MS = 24 * 60 * 60 * 1000;
const midnight = (date) => new Date(date).setHours(0, 0, 0, 0);
export const clockText = (date, lang, haLocale) =>
  dateText(date, lang, { hour: "numeric", minute: "2-digit", ...timeFormatOptions(haLocale) });
// A date and time from an entity, as short as it can be: the time alone for
// today, with the weekday for yesterday and the coming six days, and the date
// for everything else. Date codes (date_format) replace all of it.
export function dateTimeText(date, haLocale, pattern) {
  const lang = (haLocale && haLocale.language) || undefined;
  if (hasDateCodes(pattern)) return formatDateCodes(date, pattern, lang);
  const days = Math.round((midnight(date) - midnight(new Date())) / DAY_MS);
  if (days < -1 || days > 6)
    return dateText(date, lang, { day: "numeric", month: "short", weekday: "short" });
  const time = clockText(date, lang, haLocale);
  return days === 0 ? time : `${dateText(date, lang, { weekday: "short" })}, ${time}`;
}
// Time options for toLocaleTimeString that follow the time format of the
// Home Assistant profile: "12", "24", "system" (the browser) or "language"
// (the default of the language).
export function timeFormatOptions(haLocale) {
  const tf = haLocale && haLocale.time_format;
  if (tf === "24") return { hourCycle: "h23" };
  if (tf === "12") return { hour12: true };
  if (tf === "system") {
    const h12 = formatter(Intl.DateTimeFormat, undefined, { hour: "numeric" }).resolvedOptions().hour12;
    return h12 ? { hour12: true } : { hourCycle: "h23" };
  }
  return {};
}
// The name of a forecast chip: the weekday or the hour, or your date codes.
export function forecastLabel(datetime, daily, lang, haLocale, pattern) {
  const date = new Date(datetime);
  if (hasDateCodes(pattern)) return formatDateCodes(date, pattern, lang);
  if (daily) return dateText(date, lang, { weekday: "short" });
  return clockText(date, lang, haLocale);
}

// Date codes like Home Assistant templates use them: "%a, %d" prints "Thu, 12".
// A "-" after the percent sign drops the leading zero ("%-d" prints "5").
const DATE_CODE_RE = /%(-?)([aAbBdmyYHIMSp%])/g;
export function hasDateCodes(pattern) {
  return typeof pattern === "string" && /%-?[aAbBdmyYHIMSp]/.test(pattern);
}
export function formatDateCodes(date, pattern, locale) {
  const d = date instanceof Date ? date : new Date(date);
  if (isNaN(d) || typeof pattern !== "string") return "";
  const name = (opts) => {
    try {
      return d.toLocaleDateString(locale, opts);
    } catch {
      return d.toLocaleDateString("en", opts);
    }
  };
  const pad = (n, keep) => (keep ? String(n).padStart(2, "0") : String(n));
  return pattern.replace(DATE_CODE_RE, (_, dash, code) => {
    const zero = dash !== "-";
    switch (code) {
      case "a": return name({ weekday: "short" });
      case "A": return name({ weekday: "long" });
      case "b": return name({ month: "short" });
      case "B": return name({ month: "long" });
      case "d": return pad(d.getDate(), zero);
      case "m": return pad(d.getMonth() + 1, zero);
      case "y": return pad(d.getFullYear() % 100, zero);
      case "Y": return String(d.getFullYear());
      case "H": return pad(d.getHours(), zero);
      case "I": return pad(d.getHours() % 12 || 12, zero);
      case "M": return pad(d.getMinutes(), zero);
      case "S": return pad(d.getSeconds(), zero);
      case "p": return d.getHours() < 12 ? "AM" : "PM";
      default: return "%";
    }
  });
}

// The moon phase from the date alone, for cards without a moon sensor.
// Within about a day of the real phase, plenty for a picture of the moon.
const SYNODIC_MONTH_DAYS = 29.530588853;
const NEW_MOON_EPOCH = Date.UTC(2000, 0, 6, 18, 14);
const MOON_PHASE_NAMES = [
  "new_moon",
  "waxing_crescent",
  "first_quarter",
  "waxing_gibbous",
  "full_moon",
  "waning_gibbous",
  "last_quarter",
  "waning_crescent",
];
export function moonPhaseAt(date) {
  const days = (date.getTime() - NEW_MOON_EPOCH) / 86400000;
  let age = (days / SYNODIC_MONTH_DAYS) % 1;
  if (age < 0) age += 1;
  // The lit part of the disc, 0 at new moon and 1 at full moon.
  const illumination =
    Math.round(((1 - Math.cos(2 * Math.PI * age)) / 2) * 100) / 100;
  return {
    state: MOON_PHASE_NAMES[Math.round(age * 8) % 8],
    illumination,
    direction: illumination >= 1 ? "none" : age < 0.5 ? "right" : "left",
  };
}

// Image rules swap the house image while an entity matches: status_entity
// first, then image_conditions top to bottom. The first match wins.
function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

function imageRuleStates(state) {
  const list = Array.isArray(state) ? state : [state];
  const states = list
    .filter((s) => ["string", "number", "boolean"].includes(typeof s))
    .map((s) => String(s).trim().toLowerCase())
    .filter(Boolean);
  return states.length ? states : ACTIVE_STATES;
}

// The label of a layout chip. In English and German the card's own short word
// wins ("Luftfeuchte", "Wind"): Home Assistant's names ("Windgeschwindigkeit")
// are too long for a row of values on a phone or in the card picker. In other
// languages Home Assistant names the attribute; without a translation it
// returns the key in words (next_setting: "Next setting"), then the card's
// own word wins when it has one for that language.
export function layoutChipLabel(haLabel, attribute, fallback, lang, translate) {
  const ha = String(haLabel || "").trim();
  const base = String(lang || "").toLowerCase().split("-")[0];
  if (base === "en") return fallback;
  if (base === "de") return translate ? translate(fallback) : fallback;
  if (!ha) return translate ? translate(fallback) : fallback;
  const raw = String(attribute || "").replace(/_/g, " ").trim().toLowerCase();
  if (base && base !== "en" && translate && ha.toLowerCase() === raw) {
    const own = translate(fallback);
    if (own && own !== fallback) return own;
  }
  return ha;
}

// A list of CSS lengths like card_padding: a bare number is pixels ("0" ->
// "0px", "8 16" -> "8px 16px"), so the value also works inside calc().
export function cssLengths(value) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  const text = String(value).trim();
  // The numbers inside calc() and the like are no lengths of their own.
  if (text.includes("(")) return text;
  return text
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => (/^-?\d+(\.\d+)?$/.test(part) ? `${part}px` : part))
    .join(" ");
}

// image_max_width as CSS: a number is a share of the card width in %, a value
// with a unit stays as it is. Empty, 0 or nonsense: no limit.
export function imageMaxWidth(value) {
  if (value == null) return "";
  const s = String(value).trim();
  if (/^\d+(\.\d+)?$/.test(s)) return Number(s) > 0 ? `${Math.min(Number(s), 100)}%` : "";
  return /^\d+(\.\d+)?(px|%|cqw|em|rem|vw)$/.test(s) && parseFloat(s) > 0 ? s : "";
}

export function buildImageRules(config) {
  const rules = [];
  const add = (entity, attribute, state, day, night) => {
    const id = cleanText(entity);
    const dayImg = cleanText(day);
    const nightImg = cleanText(night);
    if (!id || (!dayImg && !nightImg)) return;
    rules.push({
      entity: id,
      attribute: cleanText(attribute),
      states: imageRuleStates(state),
      day: dayImg || nightImg,
      night: nightImg || dayImg,
    });
  };
  if (!config) return rules;
  add(config.status_entity, "", null, config.status_day, config.status_night);
  if (Array.isArray(config.image_conditions)) {
    for (const rule of config.image_conditions) {
      if (rule && typeof rule === "object")
        add(rule.entity, rule.attribute, rule.state, rule.image_day, rule.image_night);
    }
  }
  return rules;
}

// The compared value: the state, or the attribute when the rule names one.
export function imageRuleValue(rule, stateObj) {
  if (!stateObj) return "";
  const value = rule.attribute
    ? stateObj.attributes && stateObj.attributes[rule.attribute]
    : stateObj.state;
  return value == null ? "" : String(value).trim().toLowerCase();
}

export function imageRuleMatches(rule, stateObj) {
  const value = imageRuleValue(rule, stateObj);
  return value !== "" && rule.states.includes(value);
}
