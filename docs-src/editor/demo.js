// The page: the real editor on the left, the real card on the right.
import { CONDITION_ICONS, iconSvg, toYaml } from "./ha-parts.js";
import { seasonAt } from "../../src/atmo-weather-seasons.js";
import { CONDITIONS, buildHass, elevationAt, isNight, refreshForecasts } from "./home.js";

const $ = (id) => document.getElementById(id);
const remember = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const remembered = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const state = { condition: "partlycloudy", minutes: 720, language: remembered("atmo-editor-language") === "de" ? "de" : "en", doorOpen: false };

// The card reads the time the way it does in Home Assistant (Date.now(), new
// Date()), so the whole page runs at the time of the slider.
const RealDate = Date;
const today = new RealDate().setHours(0, 0, 0, 0);
let midnight = today;
globalThis.Date = class extends RealDate {
  constructor(...args) { if (args.length) super(...args); else super(Date.now()); }
  static now() { return midnight + state.minutes * 60e3; }
};

// Other cards do not exist here: an entity card shows its value, the rest a box with its name.
const STAND_IN = "box-sizing:border-box;height:100%;padding:10px 14px;border-radius:12px;font:14px/1.4 Figtree,sans-serif;color:#fff;background:rgba(20,28,40,.42)";
window.loadCardHelpers = async () => ({
  createCardElement: (config) => {
    const el = document.createElement("div");
    const draw = (hass) => {
      const st = hass?.states[config.entity];
      const box = document.createElement("div");
      box.style.cssText = STAND_IN;
      box.textContent = st ? `${config.name || st.attributes.friendly_name}: ${hass.formatEntityState(st)}`
        : config.type === "entity" ? "entity: …" : `${String(config.type).replace(/^custom:/, "")} (shown in Home Assistant)`;
      el.replaceChildren(box);
    };
    Object.defineProperty(el, "hass", { set: draw });
    draw(null);
    return el;
  },
});

const darkPage = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (document.documentElement.dataset.theme || (darkPage.matches ? "dark" : "light")) === "dark";
let hass;
const readHome = () => (hass = buildHass({ ...state, dark: isDark() }));
readHome();

await import("./atmo-weather-card.js");
const Card = customElements.get("atmo-weather-card");
// Home Assistant hands out frozen configs; so does this page.
const frozen = (value) => {
  if (value && typeof value === "object") Object.values(Object.freeze(value)).forEach(frozen);
  return value;
};
// What a new card starts with in Home Assistant.
const newCard = () => frozen(structuredClone({ type: "custom:atmo-weather-card", ...Card.getStubConfig(hass) }));

const card = document.createElement("atmo-weather-card");
const editor = await Card.getConfigElement();
const yaml = $("yaml");
// The width each layout is made for.
const WIDTHS = { panel: "440px", home: "680px", compact: "720px" };
let toastTimer;
let config, season = "off", sync = () => {};
function show(next, from) {
  config = frozen(structuredClone(next));
  try {
    card.setConfig(config);
    card.hass = hass;
    $("problem").hidden = true;
    card.style.display = "";
  } catch (error) {
    // Home Assistant puts an error card in its place.
    $("problem").textContent = error.message;
    $("problem").hidden = false;
    card.style.display = "none";
  }
  showSeason();
  $("card-slot").style.maxWidth = WIDTHS[config.card_layout] || "";
  if (from !== "editor") editor.setConfig(config);
  if (from !== "yaml") yaml.value = config;
}
// ── Seasons ── Most of them only show at night, and Automatic needs the right
// day. So a season that is switched on brings the night with it, and the first
// sleigh or witch comes at once; in Home Assistant one passes every few minutes.
const NIGHT = 1290;
function showSeason() {
  const next = config.seasonal || "off";
  if (next === season) return;
  season = next;
  $("season").hidden = season === "off";
  $("season-date-field").hidden = season !== "auto";
  if (season !== "auto") setDate("today");
  if (season === "off") {
    card._forceSleigh = false;
    return;
  }
  if (!isNight(state.minutes)) {
    state.minutes = NIGHT;
    toast("Set to night: that is when the seasons show the most.");
  }
  playSeason();
}
function setDate(value) {
  const day = new RealDate(today);
  if (value !== "today") day.setMonth(Number(value.slice(0, 2)) - 1, Number(value.slice(3)));
  midnight = day.getTime();
  $("season-date").value = value;
}
// What this season has to show, and the buttons for it.
function playSeason() {
  const { christmas, halloween, nye } = seasonAt(new Date(), season);
  $("fly").hidden = !christmas && !halloween;
  $("fly").textContent = halloween ? "Send the witch" : "Send the sleigh";
  $("rockets").hidden = !nye;
  // The card looks at the date once a second; here the day changes at once.
  Object.assign(card, { _season: null, _seasonAt: 0, _sleigh: null, _fw: null, _forceSleigh: !$("fly").hidden });
  refreshForecasts();
  update();
}
$("season-date").addEventListener("change", (e) => {
  setDate(e.target.value);
  // The show at midnight: the clock stands still at five past twelve.
  if (e.target.value === "01-01") state.minutes = 5;
  else if (!isNight(state.minutes) || state.minutes === 5) state.minutes = NIGHT;
  playSeason();
});
const byNight = () => {
  if (isNight(state.minutes)) return;
  state.minutes = NIGHT;
  refreshForecasts();
  update();
};
$("fly").addEventListener("click", () => {
  if (config.seasonal_flyovers === false) return toast("“Sleigh and witch” is switched off in the editor.");
  byNight();
  // They stay at home in rain, snow and storm.
  if (["rainy", "pouring", "lightning", "lightning-rainy", "hail", "snowy", "snowy-rainy", "fog", "cloudy"].includes(state.condition)) {
    state.condition = "partlycloudy";
    update();
    toast("Set to partly cloudy: they only fly under a clear sky.");
  }
  card._sleigh = null;
  card._forceSleigh = true;
});
$("rockets").addEventListener("click", () => {
  if (config.seasonal_fireworks === false) return toast("“New Year's fireworks” is switched off in the editor.");
  byNight();
  card._forceFirework = true;
});

editor.hass = hass;
show(newCard());
editor.addEventListener("config-changed", (e) => {
  e.stopPropagation();
  show(e.detail.config, "editor");
  // Home Assistant gives the saved config back to the editor.
  editor.setConfig(config);
});
yaml.addEventListener("changed", (e) => show(e.detail, "yaml"));
$("card-slot").append(card);
$("editor-slot").replaceChildren(editor);
card.hass = hass;

function update() {
  readHome();
  card.hass = hass;
  editor.hass = hass;
  sync();
}

// ── Weather, time and door ──
for (const value of Object.keys(CONDITIONS)) {
  if (value === "clear-night") continue;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "wx";
  b.dataset.v = value;
  b.innerHTML = `${iconSvg(CONDITION_ICONS[value])}<span>${CONDITIONS[value][0]}</span>`;
  b.addEventListener("click", () => { state.condition = value; update(); });
  $("conditions").append(b);
}
const setTime = (minutes) => { state.minutes = minutes; refreshForecasts(); update(); };
for (const [m, label] of [[360, "Sunrise"], [720, "Noon"], [1050, "Golden hour"], [1290, "Night"]]) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.dataset.m = m;
  b.style.left = `${(m / 1440) * 100}%`;
  b.addEventListener("click", () => setTime(m));
  $("strip-marks").append(b);
}
$("strip-input").addEventListener("input", (e) => setTime(Number(e.target.value)));
$("door").addEventListener("change", (e) => { state.doorOpen = e.target.checked; update(); });
const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
sync = () => {
  document.querySelectorAll("#conditions .wx").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === state.condition)));
  document.querySelectorAll("#language button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === state.language)));
  $("strip-input").value = state.minutes;
  $("strip-input").setAttribute("aria-valuetext", clock(state.minutes));
  $("strip-handle").style.left = `${(state.minutes / 1440) * 100}%`;
  $("strip-handle").classList.toggle("moon", isNight(state.minutes));
  $("strip-time").textContent = `${clock(state.minutes)} · sun ${Math.round(elevationAt(state.minutes))}°`;
  $("strip-marks").querySelectorAll("button").forEach((b) => b.classList.toggle("on", Number(b.dataset.m) === state.minutes));
};
sync();

// ── Tabs, copy, language, start over ──
const tabs = [...document.querySelectorAll("#preview [role=tab]")];
const openTab = (tab) => {
  tabs.forEach((t) => { t.setAttribute("aria-selected", String(t === tab)); t.tabIndex = t === tab ? 0 : -1; });
  $("pane-card").hidden = tab.dataset.pane !== "card";
  $("pane-yaml").hidden = tab.dataset.pane !== "yaml";
  $("copy").hidden = tab.dataset.pane !== "yaml";
};
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => openTab(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const other = tabs[(i + 1) % tabs.length];
    openTab(other);
    other.focus();
  });
});
let copyTimer;
$("copy").addEventListener("click", async () => {
  let done = true;
  try { await navigator.clipboard.writeText(toYaml(config)); } catch { done = false; }
  $("copy").textContent = done ? "Copied" : "Copy failed";
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => ($("copy").textContent = "Copy YAML"), 1600);
});
$("language").addEventListener("click", (e) => {
  const picked = e.target.closest("button")?.dataset.v;
  if (!picked || picked === state.language) return;
  state.language = picked;
  remember("atmo-editor-language", picked);
  update();
  editor.requestUpdate();
});
$("reset").addEventListener("click", () => show(newCard()));
new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
darkPage.addEventListener("change", update);

// ── Taps ── Home Assistant would act on them, the page says what would happen.
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("on"), 3500);
}
document.addEventListener("hass-action", (e) => {
  const { entity, tap_action: tap } = e.detail.config;
  const name = hass.states[entity]?.attributes.friendly_name || entity;
  const text = {
    none: "This tap does nothing.",
    toggle: `In Home Assistant this tap toggles “${name}”.`,
    navigate: `In Home Assistant this tap opens ${tap?.navigation_path || "a dashboard"}.`,
    url: `In Home Assistant this tap opens ${tap?.url_path || "a web page"}.`,
    "perform-action": `In Home Assistant this tap runs ${tap?.perform_action || "an action"}.`,
  }[tap?.action] || `In Home Assistant this tap shows the details of “${name}”.`;
  toast(text);
});
document.documentElement.dataset.ready = "";
