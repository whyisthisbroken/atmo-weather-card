/**
 * ATMO WEATHER CARD — VISUAL EDITOR
 * Visual editor for the atmo weather card.
 */
import { LitElement, html, nothing, svg } from "lit";
import {
  AREA2_DEFAULT_POSITION,
  CONFIG_DEFAULTS,
  PERF_PRESETS,
  areaTwoConfig,
  chipArea,
  hasOwnImage,
  HOUSE_PLACEMENT,
  LAYOUT_LOOK_KEYS,
  arrangeChipsForLayout,
  houseImages,
  layoutDefaults,
  migrateConfig,
  perfPreset,
  usesBundledHouse,
  withoutLayoutNudges,
  applyCardLayout,
  shownLayoutChips,
  ownChipFromLayout,
  curveHasChips,
} from "./atmo-weather-config.js";
import { cssSize, layoutChipLabel } from "./atmo-weather-helpers.js";
import { addTranslations, editorLanguage, makeTranslator } from "./atmo-weather-i18n.js";
import { TRANSLATION_ROWS } from "./atmo-weather-i18n-strings.js";
import { isBearingChip } from "./atmo-weather-compass.js";
import { checkConditions } from "./atmo-weather-conditions.js";
import { editorStyles } from "./atmo-weather-editor-styles.js";
import { folderImageCandidates } from "./atmo-weather-folder.js";
addTranslations(TRANSLATION_ROWS);
// Editor texts follow the Home Assistant language, see useLanguage().
let t = makeTranslator("en");
let tLang = "en";
function useLanguage(hass) {
  const lang = editorLanguage(hass);
  if (lang === tLang) return;
  tLang = lang;
  t = makeTranslator(lang);
}
const tOpts = (opts) => opts.map((o) => ({ ...o, label: t(o.label) }));
// Options to pick from, written as { value: label }.
const asOptions = (labels) => Object.entries(labels).map(([value, label]) => ({ value, label }));
// Chip visibility: the condition types the editor offers. and/or/not groups
// work too, but only in YAML.
const VIS_TYPES = asOptions({
  state: "Entity state",
  numeric_state: "Entity value",
  screen: "Screen size",
  time: "Time and weekday",
  user: "User",
});
// The same breakpoints as Home Assistant's own visibility editor.
const VIS_SCREENS = [
  { value: "mobile", label: "Phone", query: "(max-width: 767px)" },
  { value: "tablet", label: "Tablet", query: "(min-width: 768px) and (max-width: 1023px)" },
  { value: "desktop", label: "Desktop", query: "(min-width: 1024px) and (max-width: 1279px)" },
  { value: "wide", label: "Wide screen", query: "(min-width: 1280px)" },
];
const VIS_WEEKDAYS = asOptions({
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
});
const VIS_LABELS = {
  condition: "Type of condition",
  entity: "Entity",
  attribute: "Attribute (optional)",
  match: "Match",
  state: "States",
  above: "Greater than",
  below: "Less than",
  screens: "Screen sizes",
  media_query: "Media query",
  after: "From",
  before: "Until",
  weekdays: "Weekdays",
  users: "Users",
};
// The documentation page; the help buttons link into it.
const DOCS_URL = "https://whyisthisbroken.github.io/atmo-weather-card/";
// Help for the sections that bring none of their own: text and the place in
// the docs, or several places as [page#anchor, link text] pairs.
const SECTION_HELP = {
  colors: [
    "Automatic follows your Home Assistant theme, or the theme entity if you pick one: with sun.sun the card turns dark at sunset. Light and dark lock the colors. The filters tint the clouds and the sun glow.",
    "appearance.html#theme--filters",
  ],
  position: [
    "Matters when cards overlap: a higher layer puts the card in front of others, the offset moves it like a CSS margin, for example to tuck it under a header.",
    "guides.html#layout--layering",
  ],
  tap: [
    "What a tap on the card does, for example open the weather details or another dashboard. Without an action nothing happens. Every chip has a tap action of its own.",
    "appearance.html#card-style--layout",
  ],
  light: [
    "Golden and blue hour follow the height of the sun, sun rays shine through a partly cloudy sky, haze and ground mist come from the visibility, humidity and dew point of your weather, frost from the temperature and humidity. All of it works on its own.",
    [
      ["weather-data.html#weather-data", "Weather data"],
      ["weather-data.html#frost", "Frost"],
    ],
  ],
  wind: [
    "Wind lines and leaves follow the wind speed and direction of the weather entity and show in windy weather, and in any weather from 30 km/h. The compass shows where the wind comes from.",
    [
      ["effects.html#wind", "Wind"],
      ["effects.html#wind-compass", "Wind compass"],
    ],
  ],
  precip: [
    "The amount follows the weather state, or your rain sensor under Your own sensors, and grows with the size of the card. The sliders turn it up or down.",
    "effects.html#rain--snow",
  ],
  night: [
    "Shooting stars and comets appear on clear nights only; rain, snow, storms and fog hide them. They need Effect Quality 1 or higher under Performance.",
    "effects.html#night-sky",
  ],
  fauna: [
    "Under Performance you set whether birds and planes may fly at all; here how often and how fast.",
    "effects.html#birds--planes",
  ],
  seasons: [
    "Off unless you switch it on. Automatic follows the date in your Home Assistant time zone: fairy lights from 1 December to 6 January, the sleigh from 1 to 25 December, the star on 24 and 25 December, fireworks on New Year's Eve, pumpkins and a witch from 25 to 31 October, and many more shooting stars on the nights of the big meteor showers.",
    "effects.html#seasons",
  ],
  image_time: [
    "The night image comes with the sun, like the moon, or with the dark theme. The fade sets how many seconds one image takes to blend into the next; 0 switches at once.",
    [
      ["images.html#custom-images", "Day and night"],
      ["images.html#image-transition", "Blending between images"],
    ],
  ],
  image_place: [
    "The alignment picks the corner, the size scales the image and the offsets move it, in pixels or percent.",
    "images.html#custom-images",
  ],
};
// The same for the tabs of a chip.
const CHIP_TAB_HELP = {
  data: [
    "Pick an entity and, if you like, one of its attributes. With a weather entity the chip can also show the forecast for a later hour or day.",
    "chips.html#forecast-chips",
  ],
  text: [
    "Name, value and unit as the chip writes them. Dates and times take codes like %a or %H:%M, wind directions can show as WSW.",
    [
      ["chips.html#date-format", "Date format"],
      ["chips.html#per-chip-options", "All chip options"],
    ],
  ],
  icon: [
    "An icon like mdi:thermometer, the icon of the entity, or the weather icon of a forecast. Your own SVG icons work too.",
    "guides.html#weather-icons",
  ],
  look: [
    "Ring and bar show the value as a gauge. Sun path draws the arc of the sun and is offered for sun entities. The layout sets how icon, label and value sit.",
    [
      ["chips.html#ring--bar-gauges", "Ring & bar gauges"],
      ["chips.html#sun-path", "Sun path"],
      ["chips.html#per-chip-styling", "Per-chip styling"],
    ],
  ],
  position: [
    "A chip sits in a chip area. Free positioning takes it out and puts it anywhere on the card.",
    [
      ["chips.html#chip-area-2", "Two chip areas"],
      ["chips.html#free-positioning", "Free positioning"],
    ],
  ],
  tap: [
    "Without an action a tap opens the details of the entity.",
    "chips.html#per-chip-options",
  ],
  visibility: [
    "Shows the chip only while all conditions hold, like the visibility of Home Assistant cards.",
    "chips.html#chip-visibility",
  ],
};
// The values a card's layout brings (without its chips), as the card uses
// them: with the bundled house's placement, and without the layout's image
// nudges when the card has an image spot of its own.
function layoutLook(cfg) {
  const base =
    layoutDefaults(
      String(cfg.card_layout || "").trim().toLowerCase(),
      cfg.weather_entity || "",
      cfg.sun_entity || "sun.sun",
    ) || {};
  const rest = { ...base };
  delete rest.chips;
  return withoutLayoutNudges(usesBundledHouse(cfg) ? { ...rest, ...HOUSE_PLACEMENT } : rest, cfg);
}
// A deep copy of a config (plain JSON data), for Undo.
const cloneConfig = (config) => JSON.parse(JSON.stringify(config || {}));
// The same text for the same config, whatever the order of its keys.
function configKey(value) {
  if (Array.isArray(value)) return `[${value.map(configKey).join(",")}]`;
  if (value && typeof value === "object")
    return `{${Object.keys(value)
      .filter((k) => value[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${configKey(value[k])}`)
      .join(",")}}`;
  return JSON.stringify(value === undefined ? null : value);
}
// Rain rate units the precipitation picker accepts.
function isRainRateUnit(unit) {
  const u = String(unit || "").replace(/\s+/g, "").toLowerCase();
  return u === "mm/h" || u === "in/h";
}
// Which sensors each of your own readings accepts, by unit and device class.
const SPEED_UNITS = ["km/h", "mph", "m/s", "kn", "kt", "knots", "ft/s", "beaufort", "bft"];
const COMPASS_POINTS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const OWN_SENSOR_FILTERS = Object.freeze({
  wind_speed_entity: (u, dc) => dc === "wind_speed" || SPEED_UNITS.includes(u.toLowerCase()),
  // Also text sensors that report a compass point like "NW".
  wind_bearing_entity: (u, dc, state) => dc === "wind_direction" || u === "°" || COMPASS_POINTS.includes(String(state || "").trim().toUpperCase()),
  temperature_entity: (u, dc) => dc === "temperature" || u === "°C" || u === "°F",
  humidity_entity: (u, dc) => dc === "humidity",
  dew_point_entity: (u, dc) => dc === "temperature" || u === "°C" || u === "°F",
  cloud_coverage_entity: (u, dc) => u === "%" && !dc,
  visibility_entity: (u, dc) => dc === "distance" || ["km", "mi", "m", "ft", "yd"].includes(u),
});
// Keeps a user path usable inside url("...").
function cssUrl(value) {
  return String(value || "").replace(/["\\\n\r]/g, "");
}
const LABELS = Object.freeze({
  weather_entity: "Weather Entity",
  sun_entity: "Sun Entity",
  moon_phase_entity: "Moon Phase Entity",
  precipitation_entity: "Precipitation Sensor",
  wind_speed_entity: "Wind speed",
  wind_bearing_entity: "Wind direction",
  temperature_entity: "Temperature",
  humidity_entity: "Humidity",
  dew_point_entity: "Dew point",
  cloud_coverage_entity: "Cloud cover",
  visibility_entity: "Visibility",
  theme_entity: "Theme Entity",
  _color_mode: "Color Mode",
  card_style: "Card Style",
  card_layout: "Layout",
  card_square: "Square Mode",
  card_height: "Card Height",
  card_padding: "Card Padding",
  card_offset: "Card Offset",
  card_stack_order: "Layer Order",
  card_tap_action: "Tap Action",
  css: "Own CSS",
  card_filter_clouds: "Cloud Filter",
  card_filter_sun: "Sun Filter",
  card_full_width: "Full Width",
  card_mask_vertical: "Fade Top & Bottom Edges",
  card_mask_horizontal: "Fade Left & Right Edges",
  card_hide_text: "Hide All Text",
  card_background_style: "Background Style",
  celestial_size: "Size (px)",
  celestial_position: "Position Mode",
  celestial_alignment: "Alignment",
  celestial_x: "X Offset",
  celestial_y: "Y Offset",
  image_day: "Day Image URL",
  image_night: "Night Image URL",
  image_night_source: "Night image shows",
  image_transition: "Fade time (s)",
  image_folder: "Picture folder",
  forecast_curve: "Temperature curve",
  forecast_curve_height: "Curve height (px)",
  image_folder_type: "File type",
  image_scale: "Image Scale (%)",
  image_max_width: "Max width (%)",
  image_alignment: "Image Position",
  image_x: "Horizontal Offset",
  image_y: "Vertical Offset",
  status_entity: "Status Entity",
  status_day: "Status Image (Day)",
  status_night: "Status Image (Night)",
  chip_area_hide: "Disable Chips",
  chip_area_position: "Position",
  chip_text_size: "Value text size",
  chip_label_size: "Label text size",
  chip_area_layout: "Layout",
  chip_style: "Chip style",
  chip_area_columns: "Columns",
  chip_area_scroll_count: "Show at once",
  chip_area_align: "Align content",
  chip_area_width: "Width",
  chip_area_height: "Height",
  chip_area_full_width: "Full width chips",
  chip_padding: "Chip padding",
  chip_area_padding: "Container padding",
  chip_area_gap: "Chips gap",
  chip_gap: "Icon/text gap",
  chip_text_gap: "Label/value gap",
  chip_icon_size: "Icon size",
  chip_area_background: "Background",
  chip_area_grouped: "One shared background",
  chip_area_separator: "Divider between chips",
  chip_icon_background: "Icon background",
  chip_icon_padding: "Padding around icon",
  custom_cards_position: "Embedded Cards Position",
  custom_cards_css_class: "Embedded Cards CSS Class",
  chip_area_background_color: "Container Background Color",
  perf_mode: "Performance Preset",
  perf_fps: "Frame Rate",
  perf_cloud_quality: "Cloud Detail",
  perf_effects: "Effect Quality",
  perf_fauna: "Fauna",
  perf_dpr: "Sharpness",
  animation_speed: "Animation Speed",
  bird_animation_speed: "Bird Animation Speed",
  star_animation_speed: "Star Twinkle Speed",
  fauna_birds_at_night: "Birds at night",
  fauna_plane_speed: "Plane speed",
  effect_blue_hour: "Blue hour",
  effect_golden_hour: "Golden hour",
  effect_sun_rays: "Sun rays",
  effect_haze: "Haze",
  effect_ground_mist: "Ground mist",
  effect_frost: "Frost",
  effect_cloud_coverage: "Cloud amount from data",
  effect_shooting_stars: "Shooting stars",
  effect_comets: "Comets",
  shooting_star_rate: "Frequency",
  comet_rate: "Frequency",
  wind_style: "Wind Display",
  leaf_density: "Amount of leaves",
  rain_density: "Amount of rain",
  snow_density: "Amount of snow",
  effect_rain_splash: "Splashes",
  effect_snow_edge: "Snow edge",
  effect_spill: "Fall out of the card",
  effect_text_scrim: "Veil behind the text",
  wind_compass: "Wind compass",
  wind_compass_position: "Compass position",
  wind_compass_cardinal: "Show compass point",
  wind_compass_degrees: "Show degrees",
  wind_compass_speed: "Show wind speed",
  wind_compass_background: "Frosted background",
  seasonal: "Seasonal effects",
  seasonal_lights_style: "Fairy lights",
  seasonal_lights: "Fairy lights and pumpkins",
  seasonal_flyovers: "Sleigh and witch",
  seasonal_star: "Christmas star",
  seasonal_fireworks: "New Year's fireworks",
  seasonal_meteors: "Meteor nights",
});
const HELPERS = Object.freeze({
  weather_entity: "",
  sun_entity: "Used for the day/night cycle.",
  moon_phase_entity: "Optional. Without a sensor the card works out the moon phase from the date.",
  precipitation_entity:
    "Optional. Current rain intensity in mm/h or in/h, so rain and snow follow the measured amount. At 0 no rain falls. Only sensors with these units are listed.",
  wind_speed_entity: "Moves the sky, the wind lines and the compass. Sensors in km/h, mph, m/s, kn, ft/s or Beaufort.",
  wind_bearing_entity: "Where the wind comes from, in degrees or as a compass point like NW.",
  temperature_entity: "With the humidity it decides on ground mist.",
  humidity_entity: "Humid air makes haze and, near the dew point, ground mist.",
  dew_point_entity: "Empty: worked out from your temperature and humidity.",
  cloud_coverage_entity: "Sets the amount of clouds. A sensor in %.",
  visibility_entity: "Low visibility makes haze. Sensors in km, mi, m, ft or yd.",
  theme_entity: "An entity whose state switches between light and dark mode.",
  card_height: "A number is pixels, like 220. With auto the card fills the space the dashboard gives it.",
  card_padding: "Space between the edge and the content: 16px, or 12px 20px for top and sides.",
  card_offset: "",
  card_tap_action: "Without an action a tap does nothing.",
  css: "Styles inside the card, without card_mod. Classes and variables are listed in the docs.",
  card_full_width: "Removes side margins so the card fills edge to edge.",
  card_mask_vertical: "Adds a soft fade to the top and bottom edges.",
  card_mask_horizontal: "Adds a soft fade to the left and right edges.",
  card_hide_text: "Hides all text overlays in one toggle.",
  card_filter_clouds: "A color filter applied to clouds.",
  card_filter_sun: "A color filter applied to the sun.",
  celestial_x: "Horizontal offset from the alignment edge, in pixels.",
  celestial_y: "Vertical offset from the alignment edge, in pixels.",
  celestial_position: "",
  image_night: "The picture after sunset. While it is empty, the day image stays.",
  image_night_source:
    "Applies to every image of the card, the state images too. Without a sun entity the color mode decides.",
  image_transition:
    "How long one image blends into the next when it changes, for example at sunset. 0 switches at once.",
  image_folder: "A folder like /local/house/ with one picture per weather: sunny.webp, rainy.webp, rainy-night.webp and so on.",
  image_folder_type: "The file ending of all pictures in the folder.",
  forecast_curve: "Drawn over the forecast chips in the chip area that show the temperature, at least two.",
  forecast_curve_height: "Room the curve takes above the chips.",
  image_scale: "Image height as a percentage of the card height.",
  image_max_width: "The most of the card width the image may take; on a narrower card it shrinks. 0 = no limit.",
  image_alignment: "",
  image_x: "Moves the image sideways from its spot, positive to the right. Pixels or CSS, e.g. -20 or 10% (of the card width).",
  image_y: "Moves the image away from the edge it sits at (up from the bottom). Pixels or CSS, e.g. 10 or -5% (of the card height).",
  status_entity:
    "While this entity is on, open or home, the card shows the two images below.",
  status_day: "Takes the place of the day image during that time.",
  status_night: "Takes the place of the night image during that time.",
  chip_area_columns: "How many chips sit side by side.",
  chip_area_align: "Horizontal alignment of chips within the container.",
  card_background_style:
    "Frosted lets the sky shine through, Contrast is easier to read, Theme looks like your other cards.",
  custom_cards_css_class:
    "Adds a CSS class to the embedded cards container (useful with card_mod).",
  perf_mode: "Choose a preset or fine-tune each setting below.",
  animation_speed: "Global animation speed multiplier for all motion.",
  bird_animation_speed:
    "Bird-only speed multiplier applied on top of animation speed.",
  star_animation_speed: "Twinkle speed multiplier for night stars.",
  fauna_birds_at_night: "Turn off to let birds fly only during the day.",
  fauna_plane_speed:
    "Near planes fly faster than distant ones; the slider scales all of them.",
  effect_blue_hour: "Deep blue sky after sunset and before sunrise.",
  effect_golden_hour: "Warm light on the sky and clouds when the sun is low, orange to violet at sunset.",
  effect_sun_rays: "Beams of light through broken clouds.",
  effect_haze: "A veil with poor visibility or high humidity.",
  effect_ground_mist: "Mist near the dew point, at night and in the morning.",
  effect_frost: "Rime on the card below 0 °C, or just above it in very humid air. Colder air lets it reach further in.",
  effect_cloud_coverage:
    "The cloud cover of the weather entity sets the amount of clouds. Off: a fixed amount per weather state.",
  comet_rate:
    "1× is about one shooting star every 12 s and a comet about once a minute (Ultra, clear night).",
  card_stack_order: "Higher values sit in front of other cards.",
  wind_style:
    "Shows wind direction and strength in windy weather, and in any weather from 30 km/h. Leaves are green in spring and summer and turn to autumn colours in autumn and winter.",
  rain_density: "1× is the usual amount for the weather. The rain sensor, if you have one, still sets how hard it rains.",
  effect_rain_splash: "Part of the drops splash on the bottom edge of the card.",
  snow_density:
    "Snow has no sensor of its own. A precipitation sensor that measures melted snow, like a weather service's or a heated gauge, sets it too; this slider scales it on top.",
  effect_snow_edge: "A thin edge of snow builds up along the bottom of the card.",
  effect_spill:
    "Rain and snow fall out of the bottom of the card onto the dashboard and fade there.",
  effect_text_scrim:
    "A soft veil behind the chip row keeps the text readable on any sky.",
  wind_compass:
    "Shows where the wind comes from, read from wind_bearing of the weather entity. The arrow points where it blows to.",
  wind_compass_position: "Automatic puts each style in its usual corner and moves it to a free place. With no free place, as in the Panel layout, the compass stays hidden: pick a position to show it anyway.",
  wind_compass_background: "A frosted box behind the compass, readable on any sky.",
  seasonal:
    "Automatic follows the date. The other choices show one season whatever the date, to try it out.",
  seasonal_lights: "Along the top edge: lights at Christmas, pumpkin lanterns at Halloween. Dimmer by day.",
  seasonal_flyovers:
    "Now and then at night, in any weather, across the moon: the sleigh at Christmas, a witch with a green tail at Halloween.",
  seasonal_star: "On the nights of 24 and 25 December, opposite the moon.",
  seasonal_fireworks: "On 31 December a few rockets from sunset, the big show from 23:45 to 00:30, then fewer and fewer until 02:00. In any weather.",
  seasonal_meteors:
    "Many more shooting stars on the nights of the Quadrantids, Lyrids, Eta Aquariids, Perseids, Orionids, Leonids and Geminids, all from one point in the sky.",
});
// The fields of a chip, tab by tab.
const CHIP_LABELS = Object.freeze({
  // Data
  entity: "Entity",
  attribute: "Attribute",
  // Text
  name: "Label",
  name_sensor: "Label Entity",
  name_attribute: "Label Attribute",
  date_format: "Date format",
  unit_format: "Custom unit",
  bearing_format: "Wind direction as",
  bearing_icon: "Wind direction icon",
  sub_value_entity: "Sub Value Entity",
  sub_value_attribute: "Sub Value Attribute",
  label_overflow: "Label overflow",
  overflow: "Value overflow",
  sub_value_overflow: "Sub value overflow",
  // Icon
  icon: "Icon",
  icon_path: "Icon folder",
  // Look
  gauge_entity: "Value Entity",
  gauge_attribute: "Value Attribute",
  // Tap
  tap_action: "Tap Action",
});
const CHIP_HELPERS = Object.freeze({
  name_sensor: "The label shows the value of this entity.",
  label_overflow: "What happens to a label that does not fit.",
  icon_path: "Your own SVG icons, for example /local/weather-icons/",
  date_format: "Codes like %a (day), %d.%m. (date) or %H:%M (time). Empty shows the usual text.",
});
// The order of the options in the YAML the editor writes, by topic. Keys the
// editor does not know follow after these, custom_cards always comes last.
const KEY_ORDER = Object.freeze(
  `
  type name entity
  weather_entity precipitation_entity wind_speed_entity wind_bearing_entity temperature_entity humidity_entity
  dew_point_entity cloud_coverage_entity visibility_entity sun_entity moon_phase_entity
  color_mode card_color_mode theme_entity
  card_layout layout_chips card_style card_height card_padding card_square
  celestial_size celestial_position celestial_alignment celestial_x celestial_y
  image_day image_night image_night_source image_transition image_folder image_folder_type image_scale
  image_max_width image_alignment status_entity status_day status_night
  chip_area_position card_hide_text chip_area_hide chip_text_size chip_label_size
  chip_area_layout chip_area_columns chip_area_scroll_count chip_area_align chip_area_width chip_area_height
  chip_area_full_width chip_padding chip_area_padding chip_area_gap chip_gap chip_text_gap chip_icon_size
  chip_style chip_area_background chip_area_grouped chip_area_separator
  chip_background_color chip_icon_background_color chip_area_background_color card_background_style
  card_tap_action hold_action double_tap_action
  card_offset card_full_width card_mask_vertical card_mask_horizontal card_stack_order
  card_filter_clouds card_filter_sun chip_icon_background custom_cards_position custom_cards_css_class
  perf_mode perf_fps animation_speed bird_animation_speed star_animation_speed perf_cloud_quality perf_effects
  perf_fauna perf_dpr
  fauna_bird_density fauna_plane_density fauna_bird_flock_size fauna_birds_at_night fauna_birds fauna_planes
  fauna_plane_speed
  wind_style leaf_density wind_compass wind_compass_position wind_compass_cardinal wind_compass_degrees
  wind_compass_speed wind_compass_background
  effect_blue_hour effect_golden_hour effect_sun_rays effect_haze effect_ground_mist effect_frost
  effect_cloud_coverage effect_shooting_stars shooting_star_rate effect_comets comet_rate
  rain_density effect_rain_splash snow_density effect_snow_edge effect_spill effect_text_scrim
  seasonal seasonal_lights_style seasonal_lights seasonal_flyovers seasonal_star seasonal_fireworks seasonal_meteors
  forecast_curve forecast_curve_height chip_area_2 chips css
  `
    .trim()
    .split(/\s+/),
);
// What "Reset all styles" removes from a chip.
const CHIP_STYLE_OVERRIDE_KEYS = Object.freeze([
  ...["style", "align", "chip_round", "width", "height", "padding", "inner_gap", "text_gap"],
  ...["background", "background_color", "icon_background", "icon_background_color", "icon_size", "icon_padding"],
  ...["text_size", "value_weight", "label_size", "label_weight", "sub_value_size", "sub_value_weight"],
]);
const TOP_LEVEL_NUMBER_FIELDS = Object.freeze([
  "card_stack_order",
  "celestial_size",
  "celestial_x",
  "celestial_y",
  "image_scale",
  "image_max_width",
  "image_transition",
  "forecast_curve_height",
  "chip_area_columns",
  "chip_area_scroll_count",
  "perf_fps",
  "animation_speed",
  "bird_animation_speed",
  "star_animation_speed",
  "perf_cloud_quality",
  "perf_effects",
  "perf_fauna",
  "perf_dpr",
  "fauna_bird_density",
  "fauna_plane_density",
  "fauna_bird_flock_size",
  "fauna_plane_speed",
  "shooting_star_rate",
  "comet_rate",
  "rain_density",
  "snow_density",
  "leaf_density",
]);
const TOP_LEVEL_BOOLEAN_FIELDS = Object.freeze([
  "layout_chips",
  "card_square",
  "card_hide_text",
  "chip_area_hide",
  "chip_area_full_width",
  "chip_area_background",
  "chip_area_grouped",
  "chip_area_separator",
  "card_full_width",
  "card_mask_vertical",
  "card_mask_horizontal",
  "chip_icon_background",
  "fauna_birds_at_night",
  "fauna_birds",
  "fauna_planes",
  "effect_blue_hour",
  "effect_golden_hour",
  "effect_sun_rays",
  "effect_haze",
  "effect_ground_mist",
  "effect_frost",
  "effect_cloud_coverage",
  "effect_shooting_stars",
  "effect_comets",
  "effect_rain_splash",
  "effect_snow_edge",
  "effect_spill",
  "effect_text_scrim",
  "seasonal_lights",
  "seasonal_flyovers",
  "seasonal_star",
  "seasonal_fireworks",
  "seasonal_meteors",
]);
const CHIP_NUMBER_FIELDS = Object.freeze([
  "forecast_offset",
  "forecast_precision",
  "value_precision",
  "marquee_speed",
  "ring_min",
  "ring_max",
  "ring_width",
  "ring_gap",
  "bar_min",
  "bar_max",
  "bar_height",
  "bar_gap",
]);
const CHIP_BOOLEAN_FIELDS = Object.freeze([
  "hide_icon",
  "hide_label",
  "hide_value",
  "hide_sub_value",
  "marquee_rtl",
  "background",
  "icon_background",
  "fancy_unit",
  "chip_round",
  "behind_effects",
  "bearing_speed",
]);
const CHIP_CSS_SIZE_FIELDS = Object.freeze(["width", "height"]);
const OPT = Object.freeze({
  seasonal: asOptions({
    off: "Off",
    auto: "Automatic by date",
    christmas: "Always Christmas",
    new_year: "Always New Year's Eve",
    halloween: "Always Halloween",
    meteors: "Always a meteor night",
  }),
  seasonal_lights_style: asOptions({ warm: "Warm white", multi: "Colourful" }),
  wind_compass: asOptions({
    off: "Off",
    arrow: "Wind arrow",
    rose: "Compass rose",
    pill: "Compass chip",
    band: "Compass band",
    vane: "Wind vane",
    ticks: "Tick ring",
    badge: "Wind badge",
  }),
  wind_compass_position: asOptions({
    auto: "Automatic",
    "top-left": "Top left",
    "top-center": "Top center",
    "top-right": "Top right",
    "bottom-left": "Bottom left",
    "bottom-center": "Bottom center",
    "bottom-right": "Bottom right",
  }),
  image_night_source: asOptions({ sun: "From sunset to sunrise", theme: "While the card is dark (Color mode)" }),
  image_folder_type: ["webp", "png", "jpg", "svg"].map((v) => ({ value: v, label: `.${v}` })),
  forecast_curve: asOptions({
    off: "Off",
    line: "Line",
    soft: "Soft line",
    band: "Band from low to high",
    color: "Colored by temperature",
  }),
  card_filter_clouds: asOptions({ none: "None", darken: "Darken", vivid: "Vivid", muted: "Muted", warm: "Warm" }),
  card_filter_sun: asOptions({ none: "None", darken: "Darken", vivid: "Vivid", muted: "Muted", warm: "Warm" }),
  bearing_format: asOptions({
    degrees: "Degrees (250)",
    cardinal: "Compass point (WSW)",
    both: "Compass point and degrees (WSW 250°)",
  }),
  bearing_icon: asOptions({
    icon: "Chip icon",
    arrow: "Arrow, where the wind blows",
    filled: "Filled arrow, where the wind blows",
    needle: "Compass needle, where the wind comes from",
  }),
  chip_overflow: asOptions({ ellipsis: "Ellipsis (…)", marquee: "Scrolling text", clip: "Clip", wrap: "Wrap" }),
  chip_area_layout: asOptions({
    wrap: "Wrap",
    grid: "Grid",
    "horizontal-scroll": "Scroll X",
    "vertical-scroll": "Scroll Y",
  }),
  chip_area_align: asOptions({ start: "Left", center: "Center", end: "Right", spread: "Spread" }),
});
// What a forecast chip can show.
const FC_ATTRIBUTES = asOptions({
  condition: "Condition",
  temperature: "Temperature (high)",
  templow: "Temperature (low)",
  precipitation_probability: "Rain probability",
  precipitation: "Precipitation",
  humidity: "Humidity",
  wind_speed: "Wind speed",
  wind_bearing: "Wind bearing",
  pressure: "Pressure",
  cloud_coverage: "Cloud coverage",
  uv_index: "UV index",
});
// The nine places of a position grid, row by row.
const SPOTS = Object.freeze(
  ["top-", "", "bottom-"].flatMap((row) => ["left", "center", "right"].map((column) => `${row}${column}`)),
);
// Images and embedded cards call the middle row center-left and center-right.
const LONG_NAMES = Object.freeze(["image_alignment", "custom_cards_position"]);
const spotName = (field, spot) =>
  LONG_NAMES.includes(field) && (spot === "left" || spot === "right") ? `center-${spot}` : spot;
// Where the card puts things that have no place of their own.
const USUAL_SPOTS = Object.freeze({
  chip_area_position: "bottom-left",
  celestial_alignment: "top-left",
  image_alignment: "top-right",
});
// Runtime defaults of number options outside the performance presets.
const SLIDER_DEFAULTS = Object.freeze({
  image_scale: 100,
  image_max_width: 0,
  image_transition: CONFIG_DEFAULTS.image_transition,
  forecast_curve_height: 46,
  // The card sits at layer 1 when no order is set.
  card_stack_order: 1,
  // Sun and moon are drawn with a radius of 31 px when no size is set.
  celestial_size: 62,
});
// Font weights of label, value and second value.
const WEIGHTS = Object.freeze([
  { value: "", label: "Normal" },
  { value: "500", label: "Light" },
  { value: "600", label: "Medium" },
  { value: "700", label: "Bold" },
]);
const CHIP_STYLES = asOptions({ inline: "Inline", stacked: "Stacked", vertical: "Vertical" });
const BACKGROUNDS = asOptions({ off: "Off", frosted: "Frosted", contrast: "Contrast", theme: "Theme" });
// The ways to choose the colors: button, explanation, the card_color_mode it
// stores and the options it does not need.
const COLOR_MODES = Object.freeze({
  ha_theme: { name: "HA theme", about: "Follow my Home Assistant theme", unused: ["card_color_mode", "theme_entity"] },
  entity: { name: "Entity", about: "Follow another entity (e.g. the sun)", unused: ["card_color_mode"] },
  force_light: { name: "Light", about: "Force light mode", stored: "light", unused: ["theme_entity"] },
  force_dark: { name: "Dark", about: "Force dark mode", stored: "dark", unused: ["theme_entity"] },
});
const colorModeOf = ({ card_color_mode: stored, theme_entity: entity }) =>
  Object.keys(COLOR_MODES).find((mode) => stored && COLOR_MODES[mode].stored === stored) || (entity ? "entity" : "ha_theme");
// Options that do nothing next to the others in the config, with the reason.
const isOff = (value) => !value || value === "off";
const isScrolling = (cfg) => ["horizontal-scroll", "vertical-scroll"].includes(cfg.chip_area_layout);
const WITHOUT_EFFECT = Object.freeze([
  [(cfg) => ["light", "dark"].includes(cfg.card_color_mode), "theme_entity"],
  [(cfg) => cfg.chip_area_layout !== "grid", "chip_area_columns"],
  [(cfg) => !isScrolling(cfg), "chip_area_scroll_count", "chip_area_height", "chip_area_full_width"],
  [(cfg) => !cfg.chip_area_grouped, "chip_area_separator"],
  [(cfg) => isOff(cfg.forecast_curve), "forecast_curve_height"],
  [(cfg) => isOff(cfg.wind_compass), ...["position", "cardinal", "degrees", "speed"].map((part) => `wind_compass_${part}`)],
  [(cfg) => isOff(cfg.wind_compass) || cfg.wind_compass === "pill", "wind_compass_background"],
  [(cfg) => cfg.wind_style !== "leaves", "leaf_density"],
  [
    (cfg) => isOff(cfg.seasonal),
    ...["lights_style", "lights", "flyovers", "star", "fireworks", "meteors"].map((part) => `seasonal_${part}`),
  ],
  [(cfg) => !cfg.card_layout || !Array.isArray(cfg.chips) || !cfg.chips.length, "layout_chips"],
]);
// ── Building blocks ──
// Small templates the panels are made of. The label they get is English, they
// translate it. `field` names an option of the card and `key` one of a chip:
// both end up as data attributes, and a control with a field turns grey while
// its value comes from the layout (see updated()).
const hasOwn = (object, key) => Object.prototype.hasOwnProperty.call(object || {}, key);
const trimmed = (value) => String(value ?? "").trim();
const attributesOf = (hass, id) => (hass && hass.states && hass.states[id] && hass.states[id].attributes) || {};

// box("a b", …) is a div with that class, caption(…) a translated text in a
// span and haIcon(…) an icon, as large as its place makes it or with a size.
const box = (className, ...content) => html`<div class=${className}>${content}</div>`;
const caption = (className, label) => html`<span class=${className || nothing}>${t(label)}</span>`;
const heading = (label) => box("settings-group-label", t(label));
const haIcon = (name, { size, css = "", className } = {}) =>
  html`<ha-icon icon=${name} class=${className || nothing} style=${size ? `--mdc-icon-size:${size}px${css}` : nothing}></ha-icon>`;
// The wide button below a list.
const addButton = (label, click, { iconName = "mdi:plus", className = "add-card-btn", style } = {}) =>
  html`<button class=${className} type="button" style=${style || nothing} @click=${click}>${haIcon(iconName)} ${caption("", label)}</button>`;
const tip = (content) => box("tip-box", haIcon("mdi:lightbulb-outline"), html`<span>${content}</span>`);
const colorSwatch = (hex, pick) =>
  html`<input class="chip-color-swatch" type="color" .value=${hex} @input=${(e) => pick(e.target.value)} />`;

// A row of buttons to pick one value from.
const choice = (options, { current, pick, label, field, key, name, compact, oneLine }) =>
  html`<div
    class="segmented ${compact ? "segmented-compact" : ""} ${name || ""}"
    role="radiogroup"
    aria-label=${label ? t(label) : nothing}
    style=${oneLine ? "flex-wrap:nowrap" : nothing}
  >
    ${options.map(
      (option) => html`<button
        type="button"
        role="radio"
        aria-checked=${option.value === current ? "true" : "false"}
        class=${option.value === current ? "active" : ""}
        data-field=${field || nothing}
        data-key=${key || nothing}
        data-value=${String(option.value ?? "")}
        @click=${() => pick(option.value)}
      >
        ${t(option.label)}
      </button>`,
    )}
  </div>`;

const switchRow = (label, checked, change, key) =>
  html`<label class="toggle-row">
    <span>${t(label)}</span>
    <ha-switch data-key=${key || nothing} .checked=${checked} @change=${(e) => change(e.target.checked === true)}></ha-switch>
  </label>`;
const switches = (...rows) => html`<div class="toggle-group">${rows}</div>`;

// A text field for a size or another CSS value. write gets what was typed.
const textField = (label, value, placeholder, write, { type = "text", field, areaKey } = {}) =>
  box(
    "css-field",
    caption("css-field-label", label),
    html`<input
      data-field=${field || nothing}
      data-area-key=${areaKey || nothing}
      type=${type}
      min=${type === "number" ? "1" : nothing}
      placeholder=${placeholder ? t(placeholder) : ""}
      .value=${String(value ?? "")}
      @change=${(e) => write(e.target.value)}
    />`,
  );
const fieldPair = (...fields) => box("css-field-row cols-2", fields);
// The narrow kind, for the offsets of a chip and the size of an own card.
const smallField = (label, value, write, { placeholder, key, cardKey }) =>
  box(
    "offset-field",
    html`<span class="offset-field-label">${label}</span>`,
    html`<input
      data-key=${key || nothing}
      data-card-key=${cardKey || nothing}
      type="text"
      placeholder=${placeholder}
      .value=${String(value || "")}
      @change=${(e) => write(e.target.value.trim())}
    />`,
  );
const group = (title, ...body) => box("settings-group", heading(title), ...body);
const titled = (title, body) => box("settings-group", box("section-title", t(title)), body);

const note = (kind, iconName, text) => box(`chip-nudge ${kind}`, haIcon(iconName, { size: 14, css: ";flex-shrink:0" }), text);

const iconButton = (title, iconName, click, { disabled = false, className, field } = {}) =>
  html`<button
    class=${className || nothing}
    type="button"
    data-field=${field || nothing}
    title=${t(title)}
    ?disabled=${disabled}
    @click=${click}
  >
    ${haIcon(iconName)}
  </button>`;
const clearButton = (click, field) => iconButton("Clear", "mdi:close", click, { className: "clear-btn", field });

// A slider with the number next to it. Both follow each other while one is
// used, and write runs once at the end. auto: no value of its own yet, an
// emptied number field goes back to that (write gets undefined).
const slider = ({ label, value, min, max, step, helper, write, auto = false, canBeAuto = false, whole = false, fallback = min }) => {
  const share = (v) => `${Math.round(((v - min) / (max - min)) * 100)}%`;
  const read = (e) => (whole ? parseInt(e.target.value, 10) : parseFloat(e.target.value));
  const follow = (e, v) => {
    const parts = e.target.closest(".awc-slider");
    const range = parts.querySelector(".awc-slider-range");
    range.value = v;
    range.style.setProperty("--awc-slider-pct", share(v));
    parts.querySelector(".awc-slider-num").value = v;
  };
  const typed = (e) => {
    if (canBeAuto && !e.target.value.trim()) {
      write(undefined);
      return;
    }
    const number = read(e);
    const next = Math.min(Math.max(Number.isFinite(number) ? number : fallback, min), max);
    follow(e, next);
    write(next);
  };
  const input = (part, type, { shown, change, drag = nothing, style = nothing, placeholder = nothing }) =>
    html`<input
      class="awc-slider-${part}"
      type=${type}
      step=${step}
      min=${min}
      max=${max}
      style=${style}
      placeholder=${placeholder}
      .value=${shown}
      @change=${change}
      @input=${drag}
    />`;
  const number = { shown: auto ? "" : String(value), change: typed, placeholder: auto ? t("Auto") : "" };
  const range = {
    shown: String(value),
    change: (e) => write(read(e)),
    drag: (e) => follow(e, read(e)),
    style: `--awc-slider-pct:${share(value)}`,
  };
  return box(
    "awc-slider",
    box("awc-slider-head", caption("awc-slider-label", label), input("num", "number", number)),
    input("range", "range", range),
    helper ? box("awc-slider-helper", t(helper)) : "",
  );
};

// Colors are stored as #rrggbb, or as rgba() when they let something through.
function readColor(raw) {
  const text = trimmed(raw);
  let parts = null;
  const hex = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(text);
  if (hex) {
    const digits = hex[1].length < 6 ? hex[1].replace(/./g, "$&$&") : hex[1];
    parts = digits.match(/../g).map((pair) => parseInt(pair, 16));
    if (parts.length === 4) parts[3] = Math.round((parts[3] / 255) * 100) / 100;
  }
  const list = /^rgba?\(([^)]+)\)$/i.exec(text);
  if (list) parts = list[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (!parts || parts.length < 3 || parts.some((n) => !Number.isFinite(n))) return null;
  const [r, g, b, alpha = 1] = parts;
  return { hex: `#${[r, g, b].map((n) => n.toString(16).padStart(2, "0")).join("")}`, alpha };
}
const writeColor = (hex, alpha) => {
  if (alpha >= 1) return hex;
  const channels = hex.slice(1).match(/../g).map((pair) => parseInt(pair, 16));
  return `rgba(${channels.join(",")},${Math.round(alpha * 100) / 100})`;
};
// write gets the color as text, "" when it was cleared.
const colorField = (label, raw, write) => {
  const color = readColor(raw);
  const { hex, alpha } = color || { hex: "#ffffff", alpha: 0 };
  const clear = () =>
    html`<button class="chip-color-clear" type="button" title=${t("Clear color")} @click=${() => write("")}>
      ${haIcon("mdi:close", { size: 14 })}
    </button>`;
  const opacity = () =>
    box(
      "chip-color-opacity-row",
      caption("chip-color-opacity-label", "Opacity"),
      html`<input
        class="chip-color-opacity"
        type="range"
        step="0.05"
        min="0"
        max="1"
        .value=${String(alpha)}
        @input=${(e) => write(writeColor(hex, parseFloat(e.target.value)))}
      />`,
      html`<span class="chip-color-opacity-val">${Math.round(alpha * 100)}%</span>`,
    );
  return box(
    "chip-color-box",
    box(
      "chip-color-row",
      haIcon("mdi:palette-outline", { size: 15, css: ";color:var(--secondary-text-color);flex-shrink:0" }),
      caption("chip-color-label", label),
      colorSwatch(hex, (next) => write(writeColor(next, alpha || 1))),
      color ? clear() : "",
    ),
    color ? opacity() : "",
  );
};

// The nine places as a grid of buttons. button(spot) says what one of them
// looks like, which data attributes it has and what a click on it does.
const spotButtons = (className, label, button) =>
  html`<div class=${className} role="radiogroup" aria-label=${t(label)}>
    ${SPOTS.map((spot) => {
      const { look, isActive, field, value, anchor, pick } = button(spot);
      return html`<button
        class="${look} ${isActive ? "active" : ""}"
        role="radio"
        type="button"
        data-anchor=${anchor || nothing}
        data-field=${field || nothing}
        data-value=${value || nothing}
        aria-label=${spot}
        title=${spot}
        @click=${pick}
      ></button>`;
    })}
  </div>`;
const spotGrid = (label, current, pick, { field, name = "", helper } = {}) =>
  box(
    "grid-picker",
    box("grid-picker-label", t(label)),
    spotButtons(`grid-3x3 ${name}`, label, (spot) => {
      const value = spotName(field, spot);
      return { look: "grid-cell", isActive: [value, spot].includes(current), field, value, pick: () => pick(value) };
    }),
    helper ? box("grid-helper", t(helper)) : "",
  );

// The ways to line up chips, each with a small drawing.
const chipDrawing = (...boxes) => boxes.map(([x, y, w, h, r]) => svg`<rect x=${x} y=${y} width=${w} height=${h} rx=${r || 2}></rect>`);
const LAYOUT_DRAWINGS = {
  wrap: chipDrawing([2, 4, 10, 6], [15, 4, 10, 6], [28, 4, 10, 6], [2, 14, 10, 6]),
  grid: chipDrawing([2, 4, 12, 6], [16, 4, 12, 6], [30, 4, 12, 6], [2, 14, 12, 6], [16, 14, 12, 6]),
  "horizontal-scroll": chipDrawing([2, 10, 10, 6], [15, 10, 10, 6], [28, 10, 10, 6], [41, 10, 3, 6, 1]),
  "vertical-scroll": chipDrawing([16, 2, 12, 6], [16, 10, 12, 6], [16, 18, 12, 3, 1]),
};
const layoutChoice = (current, pick, { field, name } = {}) =>
  html`<div class="chip-area-layout">
    <div class="grid-picker-label">${t(LABELS.chip_area_layout)}</div>
    <div class="layout-picker ${name || ""}" role="radiogroup">
      ${OPT.chip_area_layout.map(
        ({ value, label }) => html`<button
          type="button"
          role="radio"
          class=${current === value ? "active" : ""}
          data-field=${field || nothing}
          data-value=${value}
          @click=${() => pick(value)}
        >
          <svg viewBox="0 0 44 24" aria-hidden="true">${LAYOUT_DRAWINGS[value]}</svg>
          <span>${t(label)}</span>
        </button>`,
      )}
    </div>
  </div>`;

// Only one of the folds next to each other is open.
const closeOthers = ({ currentTarget: opened }) => {
  if (!opened.open || !opened.parentElement) return;
  for (const other of opened.parentElement.children)
    if (other !== opened && other.matches("details.disclosure[open]")) other.open = false;
};
const fold = (label, content, iconName, name = "") =>
  html`<details class="disclosure ${name}" @toggle=${closeOthers}>
    <summary>${haIcon("mdi:chevron-right", { className: "chevron" })} ${iconName ? haIcon(iconName) : ""} ${caption("", label)}</summary>
    ${box("disclosure-body", content)}
  </details>`;

// The time a forecast chip looks at, for a sentence of its own ("Tomorrow",
// "+3 days") or short inside a title ("tomorrow", "+3d").
const forecastWhen = ({ forecast, forecast_offset }, short = false) => {
  const ahead = parseInt(forecast_offset, 10) || 0;
  if (forecast === "hourly") {
    if (ahead) return `+${ahead}h`;
    return short ? t("now") : t("Now");
  }
  if (ahead > 1) return short ? `+${ahead}d` : t("+{n} days", { n: ahead });
  if (ahead) return short ? t("tomorrow") : t("Tomorrow");
  return short ? t("today") : t("Today");
};
class AtmoWeatherCardEditor extends LitElement {
  static properties = Object.fromEntries(
    [
      ...["_config", "_colorModeState", "_cardHeightError", "_layoutSwitch"],
      ...["_openPanel", "_openSection", "_expandedChip", "_expandedCard", "_expandedImageRule"],
    ].map((name) => [name, { state: true }]),
  );
  // The open tab and the open part of the Text tab, chip by chip.
  _chipTabs = [];
  _chipFolds = [];
  set hass(hass) {
    const isFirst = !this._hass;
    this._hass = hass;
    if (!hass || this._hassThrottleTimer) return;
    const follow = () => {
      this._hassThrottleTimer = null;
      this.requestUpdate();
    };
    // Home Assistant sends every change in the house. The editor only shows a
    // few current values, so it follows every two seconds.
    if (isFirst) follow();
    else this._hassThrottleTimer = setTimeout(follow, 2000);
  }
  get hass() {
    return this._hass;
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._hassThrottleTimer) {
      clearTimeout(this._hassThrottleTimer);
      this._hassThrottleTimer = null;
    }
  }
  static styles = editorStyles;
  setConfig(config) {
    const next = { ...migrateConfig(config) };
    this._normalizeConfigTypes(next);
    // A new card starts with the entities almost everyone has.
    const states = (this.hass && this.hass.states) || {};
    const found = {
      weather_entity: Object.keys(states).find((id) => id.startsWith("weather.")),
      sun_entity: states["sun.sun"] && "sun.sun",
    };
    const added = Object.keys(found).filter((option) => !next[option] && found[option]);
    for (const option of added) next[option] = found[option];
    const cleaned = this._cleanConfig(next);
    // A change from outside (YAML, undo in Home Assistant) ends a layout step.
    if (this._layoutSwitch && configKey(cleaned) !== configKey(this._config)) this._layoutSwitch = null;
    this._config = cleaned;
    this._colorModeState = colorModeOf(next);
    if (added.length) Promise.resolve().then(() => this._emit());
  }
  // What the card shows: defaults, then the layout's values, then your own.
  get _formData() {
    const { _config: config, _colorModeState: mode } = this;
    const known = this._formCache;
    if (known && known.config === config && known.mode === mode) return known.data;
    const data = { ...CONFIG_DEFAULTS, ...this._layoutValues(), ...config };
    data._color_mode = mode || colorModeOf(data);
    this._formCache = { config, mode, data };
    return data;
  }
  // The values the chosen layout brings (without its chips), for showing them.
  _layoutValues() {
    const cfg = this._config || {};
    if (this._layoutValuesFor === cfg) return this._layoutValuesCache;
    const values = layoutLook(cfg);
    this._layoutValuesFor = cfg;
    this._layoutValuesCache = values;
    return values;
  }
  // True while a field shows the layout's value, not one of your own.
  // True while a field shows the layout's value, not one of your own.
  _fromLayout(field) {
    return !!field && hasOwn(this._layoutValues(), field) && !hasOwn(this._config, field);
  }
  _renderToggleGroup(toggles) {
    const values = this._formData;
    return switches(
      ...toggles.map(({ key, label }) => switchRow(label, values[key] === true, (on) => this._updateField(key, on), key)),
    );
  }
  _onToggleGroupChange(e) {
    const key = e.target && e.target.dataset && e.target.dataset.key;
    if (!key) return;
    this._updateField(key, e.target.checked === true);
  }
  // Your own chips, as they are in the config.
  _ownChips() {
    const chips = (this._config || {}).chips;
    if (!Array.isArray(chips) || chips.length === 0) return [];
    if (chips.every((s) => s && typeof s === "object")) return chips;
    return chips.map((s) => (s && typeof s === "object" ? s : {}));
  }
  // The chips the editor lists and edits: your own, or, while the card has
  // none and a layout, the chips the layout shows right now. Every change
  // writes the list back, so the first change makes them your own chips.
  _getChips() {
    const own = this._ownChips();
    return own.length ? own : this._layoutChipList();
  }
  _layoutChipList() {
    const cfg = this._config || {};
    if (!cfg.card_layout) return [];
    const hass = this.hass;
    const states = (hass && hass.states) || null;
    const key = this._layoutChipKey;
    if (key && key.cfg === cfg && key.states === states && key.fc === this._fcVersion) return this._layoutChipCache;
    const chips = applyCardLayout(cfg).chips || [];
    const value = (chip) => {
      if (chip.forecast) {
        const list = this._editorForecast(chip.entity, chip.forecast === "hourly" ? "hourly" : "daily");
        if (!list) return null;
        const entry = list[Math.max(0, parseInt(chip.forecast_offset, 10) || 0)];
        const v = entry ? entry[chip.attribute] : undefined;
        return v === null ? undefined : v;
      }
      const st = states && states[chip.entity];
      const v = st && st.attributes ? st.attributes[chip.attribute] : undefined;
      return v === null ? undefined : v;
    };
    const lang = (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
    const tr = makeTranslator(editorLanguage(hass));
    const list = shownLayoutChips(chips, value).map((chip) => {
      if (!chip._layoutLabel) return ownChipFromLayout(chip, "");
      const st = states && states[chip.entity];
      const ha = st && hass && typeof hass.formatEntityAttributeName === "function" ? hass.formatEntityAttributeName(st, chip.attribute) : "";
      return ownChipFromLayout(chip, layoutChipLabel(ha, chip.attribute, chip._layoutLabel, lang, tr));
    });
    this._layoutChipKey = { cfg, states, fc: this._fcVersion };
    this._layoutChipCache = list;
    return list;
  }
  // A forecast for the layout's chips that depend on it (the rain chance of
  // Panel): asked once, like the card does. null until it arrives.
  _editorForecast(entity, type) {
    const cache = (this._fcLists = this._fcLists || {});
    const k = `${entity}|${type}`;
    if (k in cache) return cache[k];
    cache[k] = null;
    const conn = this.hass && this.hass.connection;
    if (!entity || !conn || typeof conn.subscribeMessage !== "function") return null;
    let unsub = null,
      done = false;
    const finish = () => {
      done = true;
      if (typeof unsub === "function") unsub();
    };
    Promise.resolve(
      conn.subscribeMessage(
        (msg) => {
          if (done) return;
          cache[k] = Array.isArray(msg && msg.forecast) ? msg.forecast : [];
          this._fcVersion = (this._fcVersion || 0) + 1;
          finish();
          this.requestUpdate();
        },
        { type: "weather/subscribe_forecast", forecast_type: type, entity_id: entity },
      ),
    ).then(
      (u) => {
        unsub = u;
        if (done && typeof u === "function") u();
      },
      () => {},
    );
    return null;
  }
  // A copy: Home Assistant freezes the config it hands to the editor.
  _getCustomCards() {
    const cards = this._config && this._config.custom_cards;
    return Array.isArray(cards) ? [...cards] : [];
  }
  // A copy: Home Assistant freezes the config it hands to the editor.
  _getImageConditions() {
    const list = this._config && this._config.image_conditions;
    return Array.isArray(list)
      ? list.map((r) => (r && typeof r === "object" ? { ...r } : {}))
      : [];
  }
  _imageRuleStates(rule) {
    const v = rule.state;
    if (v === undefined || v === null || v === "") return [];
    return (Array.isArray(v) ? v : [v]).map((x) => String(x));
  }
  // Choices for the state field: the usual states of the entity's domain plus
  // its current state; any other value can be typed in.
  _imageRuleStateOptions(rule) {
    const id = String(rule.entity || "");
    const st = this.hass && this.hass.states && this.hass.states[id];
    const domain = id.split(".")[0];
    const byDomain = {
      weather: ["sunny", "clear-night", "partlycloudy", "cloudy", "fog", "rainy", "pouring", "lightning", "lightning-rainy", "snowy", "snowy-rainy", "hail", "windy", "windy-variant", "exceptional"],
      binary_sensor: ["on", "off"], input_boolean: ["on", "off"], switch: ["on", "off"], light: ["on", "off"], fan: ["on", "off"],
      cover: ["open", "closed", "opening", "closing"], lock: ["locked", "unlocked"],
      person: ["home", "not_home"], device_tracker: ["home", "not_home"], sun: ["above_horizon", "below_horizon"],
    };
    let values = rule.attribute ? [] : [...(byDomain[domain] || [])];
    if (!rule.attribute && st && Array.isArray(st.attributes && st.attributes.options))
      values = [...st.attributes.options];
    const current = st
      ? rule.attribute
        ? st.attributes && st.attributes[rule.attribute]
        : st.state
      : undefined;
    if (current !== undefined && current !== null && !["unavailable", "unknown"].includes(String(current)))
      values.push(String(current));
    for (const v of this._imageRuleStates(rule)) values.push(v);
    const label = (v) => {
      if (rule.attribute || !st || !this.hass.formatEntityState) return v;
      try {
        return this.hass.formatEntityState(st, v) || v;
      } catch (e) {
        return v;
      }
    };
    return [...new Set(values)].map((v) => ({ value: v, label: label(v) }));
  }
  _imageRuleSchema(rule) {
    return [
      { name: "entity", selector: { entity: {} } },
      ...(rule.entity
        ? [
            { name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } },
            {
              name: "state",
              selector: {
                select: { multiple: true, custom_value: true, mode: "dropdown", options: this._imageRuleStateOptions(rule) },
              },
            },
          ]
        : []),
    ];
  }
  static _imageRuleImageSchema = [
    {
      type: "grid",
      name: "",
      schema: [
        { name: "image_day", selector: { text: {} } },
        { name: "image_night", selector: { text: {} } },
      ],
    },
  ];
  _imageRuleLabel = (schema) =>
    schema && schema.name
      ? t(
          {
            entity: "Entity",
            attribute: "Attribute (optional)",
            state: "States",
            image_day: "Day image",
            image_night: "Night image",
          }[schema.name] || schema.name,
        )
      : "";
  _imageRuleHelper = (schema) =>
    schema && schema.name === "state"
      ? t("Leave empty to show the image while the entity is on, open, home, unlocked or active.")
      : schema && schema.name === "attribute"
        ? t("Compares this attribute instead of the state.")
        : undefined;
  _renderImageConditions() {
    const list = this._getImageConditions();
    const rows = list.map((rule, idx) => this._renderImageRuleRow(rule, idx, list.length));
    return html`${rows.length ? "" : box("cards-empty", t("No images by state yet."))} ${rows}
    ${addButton("Add image", this._addImageRule)}`;
  }
  _renderImageRuleRow(rule, idx, total) {
    const friendly = attributesOf(this.hass, rule.entity).friendly_name;
    const states = this._imageRuleStates(rule);
    const options = this._imageRuleStateOptions(rule);
    const shown = states.map((v) => (options.find((o) => o.value === v) || { label: v }).label);
    const when = shown.length ? shown.join(", ") : t("on, open, home or active");
    const picture = (field) => (rule[field] ? `background-image:url("${cssUrl(rule[field])}")` : "");
    const preview = (field) =>
      html`<div class="image-thumb-pic ${rule[field] ? "has" : ""}" style=${picture(field)}>${rule[field] ? "" : t("No image")}</div>`;
    const badgeField = rule.image_day ? "image_day" : "image_night";
    const data = { ...rule, state: states };
    const form = (schema) =>
      this._form(schema, {
        data,
        label: this._imageRuleLabel,
        helper: this._imageRuleHelper,
        change: (_, e) => this._onImageRuleChanged(idx, e),
      });
    return this._renderListRow({
      idx,
      total,
      expanded: this._expandedImageRule === idx,
      title: friendly || rule.entity || t("New image"),
      subtitle: rule.entity ? `${rule.attribute ? `${rule.attribute}: ` : ""}${when}` : t("Pick an entity"),
      badge: html`<span class="rule-thumb ${rule[badgeField] ? "has" : ""}" style=${picture(badgeField)}></span>`,
      body: html`${form(this._imageRuleSchema(rule))}
        <div class="image-thumbs rule-images">${preview("image_day")} ${preview("image_night")}</div>
        ${form(this.constructor._imageRuleImageSchema)}`,
      onToggle: () => (this._expandedImageRule = this._expandedImageRule === idx ? null : idx),
      onMove: (delta) => this._moveImageRule(idx, delta),
      onRemove: () => this._removeImageRule(idx),
    });
  }
  _onImageRuleChanged(idx, e) {
    e.stopPropagation();
    const list = this._getImageConditions();
    const old = list[idx] || {};
    // Two forms edit one entry: each sends only its own fields.
    const v = { ...old, state: this._imageRuleStates(old), ...((e.detail && e.detail.value) || {}) };
    const rule = {};
    const text = (x) => (typeof x === "string" ? x.trim() : "");
    if (text(v.entity)) rule.entity = text(v.entity);
    // Another entity: its attribute and states no longer fit.
    const sameEntity = rule.entity === old.entity;
    if (sameEntity && text(v.attribute)) rule.attribute = text(v.attribute);
    const states = sameEntity
      ? [].concat(v.state ?? []).map((x) => String(x).trim()).filter(Boolean)
      : [];
    if (states.length === 1) rule.state = states[0];
    else if (states.length > 1) rule.state = [...new Set(states)];
    for (const k of ["image_day", "image_night"]) if (text(v[k])) rule[k] = text(v[k]);
    list[idx] = rule;
    this._updateField("image_conditions", list);
  }
  _addImageRule() {
    const list = this._getImageConditions();
    list.push({});
    this._expandedImageRule = list.length - 1;
    this._updateField("image_conditions", list);
  }
  _moveImageRule(idx, delta) {
    const list = this._getImageConditions();
    if (this._moveEntry(list, idx, delta, "_expandedImageRule")) this._updateField("image_conditions", list);
  }
  _removeImageRule(idx) {
    const list = this._getImageConditions();
    this._removeEntry(list, idx, "_expandedImageRule");
    this._updateField("image_conditions", list.length ? list : undefined);
  }
  // Moving and removing works the same in the three lists of the editor. open
  // names the property with the index of the entry that is unfolded, so the
  // same entry stays open.
  _moveEntry(list, idx, delta, open) {
    const target = idx + delta;
    if (target < 0 || target >= list.length) return false;
    list.splice(target, 0, ...list.splice(idx, 1));
    if (this[open] === idx) this[open] = target;
    else if (this[open] === target) this[open] = idx;
    return true;
  }
  _removeEntry(list, idx, open) {
    list.splice(idx, 1);
    if (this[open] === idx) this[open] = null;
    else if (this[open] > idx) this[open] -= 1;
  }
  _imageStatusSchema() {
    const picture = (name) => ({ name, selector: { text: {} } });
    const entity = { name: "status_entity", selector: { entity: {} } };
    if (!this._formData.status_entity) return [entity];
    return [entity, { type: "grid", name: "", schema: ["status_day", "status_night"].map(picture) }];
  }
  _computeLabel = (schema) => (schema && schema.name ? t(LABELS[schema.name] || schema.name) : "");
  _computeHelper = (schema) => {
    if (!schema || !schema.name) return undefined;
    const own = HELPERS[schema.name] ? t(HELPERS[schema.name]) : undefined;
    if (!this._fromLayout(schema.name)) return own;
    const note = t("From the layout. Pick a value to set your own.");
    return own ? `${note} ${own}` : note;
  };
  _isValidCardHeight(value) {
    if (value === null || value === undefined) return true;
    const raw = String(value).trim();
    if (!raw) return true;
    if (raw.toLowerCase() === "auto") return true;
    if (/^-?\d+(?:\.\d+)?$/.test(raw)) return true;
    return /^-?\d+(?:\.\d+)?(px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|ch|ex|cm|mm|in|pt|pc)$/i.test(
      raw,
    );
  }
  _normalizeCardHeight(value) {
    if (value === null || value === undefined) return value;
    const raw = String(value).trim();
    if (!raw) return "";
    if (raw.toLowerCase() === "auto") return "auto";
    if (/^-?\d+(?:\.\d+)?$/.test(raw)) {
      const n = Number(raw);
      return Number.isFinite(n) ? n : "";
    }
    if (
      /^-?\d+(?:\.\d+)?(px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|ch|ex|cm|mm|in|pt|pc)$/i.test(
        raw,
      )
    )
      return raw;
    return this._config && this._config.card_height
      ? this._config.card_height
      : "";
  }
  // Width and height of a chip: a bare number is pixels, a size with its unit
  // stays as it is ("60%"), and text that is no size at all goes.
  _normalizeCssSizeValue(value) {
    if (value === null || value === undefined) return value;
    const size = cssSize(value);
    return /^-?[\d.]+(px|%|em|rem|ch|vw|vh|cqw|cqh|cqmin|cqmax)$|^(calc|min|max|clamp)\(.*\)$|^auto$/i.test(size) ? size : "";
  }
  _coerceNumberLike(value) {
    if (typeof value !== "string") return value;
    const raw = value.trim();
    if (!/^-?\d+(?:\.\d+)?$/.test(raw)) return value;
    const n = Number(raw);
    return Number.isFinite(n) ? n : value;
  }
  _coerceBooleanLike(value) {
    if (typeof value === "boolean") return value;
    if (typeof value !== "string") return value;
    const raw = value.trim().toLowerCase();
    if (raw === "true") return true;
    if (raw === "false") return false;
    return value;
  }
  _normalizeChipTypes(chip) {
    if (!chip || typeof chip !== "object" || Array.isArray(chip)) return chip;
    const out = { ...chip };
    for (const key of CHIP_NUMBER_FIELDS) {
      if (key in out) out[key] = this._coerceNumberLike(out[key]);
    }
    for (const key of CHIP_CSS_SIZE_FIELDS) {
      if (key in out) out[key] = this._normalizeCssSizeValue(out[key]);
    }
    for (const key of CHIP_BOOLEAN_FIELDS) {
      if (key in out) out[key] = this._coerceBooleanLike(out[key]);
    }
    for (const tKey of ["ring_thresholds", "bar_thresholds"]) {
      if (!Array.isArray(out[tKey])) continue;
      out[tKey] = out[tKey].map((t) => {
        if (!t || typeof t !== "object" || Array.isArray(t)) return t;
        const n = { ...t };
        if ("value" in n) n.value = this._coerceNumberLike(n.value);
        return n;
      });
    }
    return out;
  }
  _normalizeConfigTypes(obj) {
    if (!obj || typeof obj !== "object") return obj;
    for (const key of TOP_LEVEL_NUMBER_FIELDS) {
      if (key in obj) obj[key] = this._coerceNumberLike(obj[key]);
    }
    for (const key of TOP_LEVEL_BOOLEAN_FIELDS) {
      if (key in obj) obj[key] = this._coerceBooleanLike(obj[key]);
    }
    if ("card_height" in obj)
      obj.card_height = this._normalizeCardHeight(obj.card_height);
    if (Array.isArray(obj.chips))
      obj.chips = obj.chips.map((chip) => this._normalizeChipTypes(chip));
    return obj;
  }
  // A form sends all the values it shows, changed or not.
  _valueChanged(ev) {
    ev.stopPropagation();
    const before = this._config;
    if (!before) return;
    const { _color_mode: colorMode, ...values } = (ev.detail && ev.detail.value) || {};
    const remove = [];
    if (hasOwn(values, "card_height")) values.card_height = this._checkedHeight(values.card_height);
    if (COLOR_MODES[colorMode]) {
      const { stored, unused } = COLOR_MODES[colorMode];
      this._colorModeState = colorMode;
      remove.push(...unused);
      if (stored) values.card_color_mode = stored;
      const states = (this.hass && this.hass.states) || {};
      if (colorMode === "entity")
        values.theme_entity = values.theme_entity || values.sun_entity || ("sun.sun" in states ? "sun.sun" : "");
    }
    // The layout's values stay unsaved until you change them.
    for (const [option, value] of Object.entries(this._layoutValues()))
      if (values[option] === value && !hasOwn(before, option)) delete values[option];
    // A new status entity starts with the pictures the card has.
    if (values.status_entity && !before.status_entity)
      for (const time of ["day", "night"]) values[`status_${time}`] = values[`status_${time}`] || values[`image_${time}`];
    if (values.card_square === true && before.card_square !== true) remove.push("card_height");
    this._patch(values, { replace: true, strip: remove });
  }
  // The card height as it is saved. A value that is no height is reported below
  // the field and the last good one stays.
  _checkedHeight(value) {
    this._cardHeightError = this._isValidCardHeight(value) ? "" : t("Invalid height. Use auto, 160, 160px, 40vh, or 80%.");
    return this._normalizeCardHeight(value);
  }
  // Every change goes through here: changes on top of the config (or instead
  // of it, with replace), without the options in strip.
  _patch(changes, { replace = false, strip = [], layoutStep = false } = {}) {
    const next = { ...(replace ? null : this._config), ...changes };
    for (const option of strip) delete next[option];
    // Any change outside a layout step ends that step: its Undo would
    // otherwise take this change back too.
    if (!layoutStep) this._layoutSwitch = null;
    this._config = this._cleanConfig(next);
    this._emit();
  }
  // The config as it is saved: short and in a fixed order.
  _cleanConfig(config) {
    const out = this._normalizeConfigTypes({ ...config });
    delete out._color_mode;
    const isEmpty = (value) =>
      value === undefined || value === null || value === "" || (typeof value === "object" && !Object.keys(value).length);
    for (const option of Object.keys(out)) if (isEmpty(out[option])) delete out[option];
    // A value equal to the default goes, because the card falls back to the
    // default anyway. Not where the layout brings another value: there the
    // default is your choice against the layout (wind_compass: off in Home),
    // and without it the layout's value would come back.
    const look = layoutLook(out);
    for (const [option, usual] of Object.entries(CONFIG_DEFAULTS))
      if (out[option] === usual && (!hasOwn(look, option) || look[option] === usual)) delete out[option];
    // Settings without effect go, judged by what the card shows: the
    // layout's values under your own.
    const shown = { ...look, ...out };
    for (const [applies, ...unused] of WITHOUT_EFFECT) if (applies(shown)) for (const option of unused) delete out[option];
    const { custom_cards: cards, ...rest } = out;
    const place = (option) => (KEY_ORDER.includes(option) ? KEY_ORDER.indexOf(option) : KEY_ORDER.length);
    const sorted = Object.keys(rest).sort((a, b) => place(a) - place(b));
    return {
      ...Object.fromEntries(sorted.map((option) => [option, rest[option]])),
      ...(cards ? { custom_cards: cards } : {}),
    };
  }
  _emit() {
    const saved = { config: { ...this._config } };
    this.dispatchEvent(new CustomEvent("config-changed", { bubbles: true, composed: true, detail: saved }));
  }
  // An option as a text field shows it.
  _asText(field) {
    return String(this._formData[field] || "");
  }
  // Home Assistant's own form. change gets the new values and the event.
  _form(schema, { data, label = this._computeLabel, helper = this._computeHelper, change, style, disabled = false }) {
    return html`<ha-form
      style=${style || nothing}
      .hass=${this.hass}
      .data=${data}
      .schema=${schema}
      .computeLabel=${label}
      .computeHelper=${helper}
      .disabled=${disabled}
      @value-changed=${(e) => {
        e.stopPropagation();
        change((e.detail && e.detail.value) || {}, e);
      }}
    ></ha-form>`;
  }
  // The same for options of the card.
  _renderForm(schema, { disabled = false } = {}) {
    if (!schema || !schema.length) return "";
    return this._form(schema, { data: this._formData, disabled, change: (_, e) => this._valueChanged(e) });
  }
  _renderClearableText(name) {
    const field = this._renderForm([{ name, selector: { text: {} } }]);
    return box("clearable-field", field, this._asText(name) ? clearButton(() => this._updateField(name, ""), name) : "");
  }
  _ds(e, key) {
    return e.currentTarget && e.currentTarget.dataset
      ? e.currentTarget.dataset[key]
      : "";
  }
  _renderDisclosure(label, content) {
    return fold(label, content, label === "Advanced options" ? "mdi:cog-outline" : "");
  }
  // The place an option stands for, also while it is not set.
  _shownSpot(field) {
    const own = this._formData[field];
    if (own) return String(own);
    if (field !== "custom_cards_position") return USUAL_SPOTS[field] || "";
    // Embedded cards keep out of the way of the chips, at the bottom.
    const chips = this._shownSpot("chip_area_position");
    const side = chips.includes("left") ? "right" : chips.includes("right") ? "left" : "center";
    return `bottom-${side}`;
  }
  _renderPositionGrid(field) {
    return spotGrid(LABELS[field], this._shownSpot(field), (value) => this._setField(field, value), {
      field,
      helper: HELPERS[field],
    });
  }
  // Picking the active value again removes it.
  _setField(field, value) {
    this._updateField(field, (this._config || {})[field] === value ? undefined : value);
  }
  _updateField(field, value) {
    const next = field === "card_height" ? this._checkedHeight(value) : value;
    if (next === undefined || next === null || next === "") this._patch({}, { strip: [field] });
    else this._patch({ [field]: next });
  }
  _setCardStyle(value) {
    // Without the theme's card around it there is nothing to fade or widen.
    const immersiveOnly = ["card_full_width", "card_mask_vertical", "card_mask_horizontal"];
    this._patch({ card_style: value }, { strip: value === "standalone" ? immersiveOnly : [] });
  }
  _onPanelExpandedChanged(e) {
    const panel = this._ds(e, "panel");
    if (!panel) return;
    if (e.detail && e.detail.expanded) this._openPanel = panel;
    else if (this._openPanel === panel) this._openPanel = null;
  }
  // Picking a layout is one step you can take back as a whole. It drops your
  // own values for the settings the layout brings, so it looks as intended
  // (an old image_scale: 0 would hide the house), and with chips of your own
  // it asks what to do with them. Every pick starts from the card as it was
  // before the first one, so a second tile right after the first leaves
  // nothing of the first behind. Undo puts back exactly that card. Any other
  // change ends the step.
  _pickLayout(value) {
    const prev = this._config || {};
    const to = String(value || "").trim().toLowerCase();
    if (to === String(prev.card_layout || "").trim().toLowerCase()) return;
    const open = this._layoutSwitch;
    const start = open ? open.before : cloneConfig(prev);
    const base = layoutDefaults(to, start.weather_entity || "", start.sun_entity || "sun.sun");
    const keys = base
      ? [...new Set([...Object.keys(base), ...LAYOUT_LOOK_KEYS])].filter(
          (k) => k !== "chips" && Object.prototype.hasOwnProperty.call(start, k),
        )
      : [];
    const next = cloneConfig(start);
    for (const k of keys) delete next[k];
    if (to) next.card_layout = to;
    else delete next.card_layout;
    this._layoutSwitch = {
      layout: to,
      before: start,
      reset: keys.length,
      ask: to && Array.isArray(start.chips) && start.chips.length ? "keep" : null,
      chips: null,
    };
    this._patch(next, { replace: true, layoutStep: true });
    // The card right after the pick, before any chip answer: Change goes back here.
    if (this._layoutSwitch) this._layoutSwitch.afterPick = cloneConfig(this._config);
  }
  // Undo: the card as it was before the layout was picked.
  _undoLayoutSwitch() {
    const step = this._layoutSwitch;
    if (!step) return;
    this._layoutSwitch = null;
    this._patch(cloneConfig(step.before), { replace: true });
  }
  // What a layout shows besides its chips (the wind compass of Home). With
  // your own chips it stays as it was before the layout: your own compass,
  // or none.
  _ownContentPatch(step) {
    const look = layoutLook(this._config || {});
    const keys = Object.keys(look).filter((k) => k.startsWith("wind_compass"));
    const patch = {};
    for (const k of keys)
      patch[k] = Object.prototype.hasOwnProperty.call(step.before, k) ? step.before[k] : CONFIG_DEFAULTS[k];
    return patch;
  }
  // "Keep your chips?" No: the layout as it comes, with its chips.
  _dropOwnChips() {
    const step = this._layoutSwitch;
    if (!step) return;
    this._layoutSwitch = { ...step, ask: null, chips: "layout" };
    const next = cloneConfig(step.afterPick || this._config);
    delete next.chips;
    delete next.layout_chips;
    this._patch(next, { replace: true, layoutStep: true });
  }
  // Yes: your chips stay and the layout adds no chips or compass of its own.
  // Then the second question: arrange them or leave them where they are.
  _keepOwnChips() {
    const step = this._layoutSwitch;
    if (!step) return;
    this._layoutSwitch = { ...step, ask: "arrange", chips: "kept" };
    const patch = this._ownContentPatch(step);
    this._patch({ ...patch }, { strip: ["layout_chips"], layoutStep: true });
  }
  // "Arrange them?" No: your chips stay exactly as they are.
  _keepChipPositions() {
    const step = this._layoutSwitch;
    if (step) this._layoutSwitch = { ...step, ask: null, chips: "kept" };
  }
  // "Arrange them?" Yes: your chips move into the layout's chip row and take
  // its look (they lose their own place and look). No chips of the layout
  // are added.
  _arrangeOwnChips() {
    const step = this._layoutSwitch;
    if (!step) return;
    this._layoutSwitch = { ...step, ask: null, chips: "arranged" };
    const chips = arrangeChipsForLayout(this._ownChips(), []);
    this._patch(chips.length ? { chips } : {}, {
      strip: chips.length ? ["layout_chips"] : ["chips", "layout_chips"],
      layoutStep: true,
    });
  }
  // Change: back to the card right after the layout was picked, and the
  // question again. Outside a layout step it starts one, so Undo has a card
  // to go back to.
  _askAboutChips() {
    const c = this._config || {};
    const layout = String(c.card_layout || "");
    if (!layout) return;
    const step = this._layoutSwitch;
    if (!step) {
      this._layoutSwitch = { layout, before: cloneConfig(c), afterPick: cloneConfig(c), reset: 0, ask: "keep", chips: null };
      return;
    }
    const after = cloneConfig(step.afterPick || step.before);
    const hasOwn = Array.isArray(after.chips) && after.chips.length > 0;
    this._layoutSwitch = { ...step, ask: hasOwn ? "keep" : null, chips: null };
    this._patch(after, { replace: true, layoutStep: true });
  }
  _renderCardStyleSegmented() {
    const { card_square: isSquare, card_style: style = "standalone" } = this._formData;
    const options = asOptions({ immersive: "Immersive", standalone: "Standalone" });
    return html`<div class="grid-picker">
      ${choice(options, { current: style, pick: (value) => this._setCardStyle(value), label: LABELS.card_style })}
      <div class="composite-helper">
        ${style === "immersive"
          ? t("The card uses no background at all.")
          : t("Background color based on the weather.")}
      </div>
      <div class="compact-fields">
        ${isSquare === true ? "" : this._renderCompactField("card_height", "220 or auto")}
        ${this._renderCompactField("card_padding", "16px")}
      </div>
      ${style === "standalone"
        ? html`<div class="toggle-group">${this._renderSwitch("effect_text_scrim", true)}</div>`
        : ""}
    </div>`;
  }
  _renderCelestialOffsetPicker() {
    return this._offsetFields("Offset from edge", "celestial_x", "celestial_y");
  }
  // Two fields for how far something moves from its place.
  _offsetFields(label, xField, yField, helper) {
    const input = (axis, field) =>
      html`<span class="composite-unit">${axis}</span>
        <input
          type="text"
          class="composite-number"
          style="flex:1;min-width:0"
          placeholder="0"
          data-field=${field}
          .value=${this._asText(field)}
          @change=${({ target }) => this._updateField(field, target.value.trim())}
        />`;
    return html`<div class="composite">
      <div class="composite-label">${t(label)}</div>
      <div class="composite-row" style="flex-wrap:nowrap">${input("X", xField)} ${input("Y", yField)}</div>
      ${helper ? html`<div class="composite-helper">${t(helper)}</div>` : ""}
    </div>`;
  }
  // card_offset is a CSS margin: one to four values, clockwise from the top.
  _offsetParts() {
    const [top = 0, right = top, bottom = top, left = right] = trimmed(this._formData.card_offset)
      .split(/\s+/)
      .map((part) => parseInt(part, 10) || 0);
    return [top, right, bottom, left];
  }
  _setOffsetPart(side, value) {
    const parts = this._offsetParts();
    parts[side] = parseInt(value, 10) || 0;
    this._updateField("card_offset", parts.some(Boolean) ? parts.map((part) => `${part}px`).join(" ") : "");
  }
  _renderImageOffsetPicker() {
    const { image_day: day, image_night: night } = this._formData;
    if (!day && !night) return "";
    const helper = "Moves the picture a little: pixels like -20, or a share of the card like 10%.";
    return this._offsetFields("Image Offset", "image_x", "image_y", helper);
  }
  _renderOffsetPicker() {
    const names = ["Top", "Right", "Bottom", "Left"];
    const sides = this._offsetParts().map((pixels, i) => {
      const write = ({ target }) => this._setOffsetPart(i, target.value);
      return html`<label>${caption("", names[i])} <input step="1" type="number" .value=${`${pixels}`} @change=${write} /></label>`;
    });
    return box("composite", box("composite-label", t(LABELS.card_offset)), box("composite-grid-4", sides));
  }
  _renderCustomCardsEditor() {
    const cards = this._getCustomCards();
    if (this._openPanel === "cards" && this._cardEditorsReady === undefined) this._loadCardEditors();
    const picking = this._cardPickerOpen;
    return html`${cards.length
        ? cards.map((card, idx) => this._renderCardRow(card, idx, cards.length))
        : box("cards-empty", t("No cards yet."))}
      ${addButton(picking ? "Cancel" : "Add card", this._addBlankCard, { iconName: picking ? "mdi:close" : "mdi:plus" })}
      ${picking && this._cardEditorsReady
        ? html`<div class="card-picker-box">
            <hui-card-picker .hass=${this.hass} .lovelace=${this._lovelace()} @config-changed=${this._onCardPicked}></hui-card-picker>
          </div>`
        : ""}`;
  }
  // Home Assistant loads its card editors on demand. Creating a stack card
  // editor pulls in hui-card-picker and hui-card-element-editor.
  async _loadCardEditors() {
    if (this._cardEditorsLoading) return this._cardEditorsLoading;
    this._cardEditorsLoading = (async () => {
      try {
        if (!customElements.get("hui-card-element-editor")) {
          const helpers =
            typeof window.loadCardHelpers === "function"
              ? await window.loadCardHelpers()
              : null;
          const stack =
            helpers &&
            (await helpers.createCardElement({
              type: "vertical-stack",
              cards: [],
            }));
          const ctor = stack && stack.constructor;
          if (ctor && typeof ctor.getConfigElement === "function")
            await ctor.getConfigElement();
        }
        return (
          !!customElements.get("hui-card-element-editor") &&
          !!customElements.get("hui-card-picker")
        );
      } catch (e) {
        return false;
      }
    })();
    this._cardEditorsReady = await this._cardEditorsLoading;
    this.requestUpdate();
    return this._cardEditorsReady;
  }
  // The card picker needs the dashboard config. Home Assistant does not hand
  // it to card editors, so take it from the dashboard view (hui-root).
  _lovelace() {
    if (this.lovelace) return this.lovelace;
    if (this._foundLovelace) return this._foundLovelace;
    const find = (root, depth) => {
      if (!root || depth > 12) return null;
      for (const el of root.querySelectorAll("*")) {
        if (el.localName === "hui-root") return el;
        if (el.shadowRoot) {
          const hit = find(el.shadowRoot, depth + 1);
          if (hit) return hit;
        }
      }
      return null;
    };
    const root = typeof document !== "undefined" ? find(document, 0) : null;
    // The picker wants the dashboard config (with views), not the Lovelace object.
    const config = root && root.lovelace && root.lovelace.config;
    if (config) {
      this._foundLovelace = config;
      return config;
    }
    return { views: [] };
  }
  _onCardPicked(e) {
    e.stopPropagation();
    const config = e.detail && e.detail.config;
    if (!config || typeof config !== "object") return;
    this._cardPickerOpen = false;
    this._appendCard(config);
  }
  _appendCard(config) {
    const cards = this._getCustomCards();
    this._expandedCard = cards.length;
    this._updateField("custom_cards", cards.concat(config));
  }
  // One entry of a list: a head with title and buttons, and the body while it
  // is open.
  _renderListRow({ idx, total, expanded, title, subtitle, badge, body, onToggle, onMove, onRemove, onDuplicate }) {
    const line = (part, text) => (text ? html`<span class="card-row-${part}">${text}</span>` : "");
    const actions = [
      iconButton("Move up", "mdi:arrow-up", () => onMove(-1), { disabled: idx === 0 }),
      iconButton("Move down", "mdi:arrow-down", () => onMove(1), { disabled: idx === total - 1 }),
      onDuplicate ? iconButton("Duplicate", "mdi:content-copy", onDuplicate) : "",
      iconButton("Delete", "mdi:delete-outline", onRemove),
    ];
    // A click on a button is no click on the head around it.
    const keepOpen = (e) => e.stopPropagation();
    return box(
      `card-row ${expanded ? "expanded" : ""}`,
      html`<div class="card-row-head" @click=${onToggle}>
        ${haIcon("mdi:chevron-right", { className: "chevron" })} ${badge || ""} ${line("text", [line("title", title), line("sub", subtitle)])}
        <div @click=${keepOpen} class="card-row-actions">${actions}</div>
      </div>`,
      expanded ? box("card-row-body", body) : "",
    );
  }
  // The card config without our own size keys, for Home Assistant's editor.
  _innerCard(card) {
    const cache = this._innerCardCache || (this._innerCardCache = new WeakMap());
    if (cache.has(card)) return cache.get(card);
    const inner = { ...card };
    delete inner.custom_width;
    delete inner.custom_height;
    cache.set(card, inner);
    return inner;
  }
  _onCustomCardEditorChanged(idx, e) {
    e.stopPropagation();
    const config = e.detail && e.detail.config;
    if (!config || typeof config !== "object") return;
    // Home Assistant's editor does not know our two sizes.
    const { custom_width, custom_height } = this._getCustomCards()[idx] || {};
    const sizes = { ...(custom_width && { custom_width }), ...(custom_height && { custom_height }) };
    this._updateCardAt(idx, { ...config, ...sizes });
  }
  _renderCardRow(card, idx, total) {
    const own = card && typeof card === "object" ? card : {};
    const size = (label, key, placeholder) =>
      smallField(
        t(label),
        own[key],
        (value) => {
          const { [key]: _, ...rest } = own;
          this._updateCardAt(idx, value ? { ...rest, [key]: value } : rest);
        },
        { placeholder, cardKey: key },
      );
    const editor = () =>
      this._cardEditorsReady
        ? html`<hui-card-element-editor
            .hass=${this.hass}
            .lovelace=${this._lovelace()}
            .value=${this._innerCard(own)}
            @config-changed=${(e) => this._onCustomCardEditorChanged(idx, e)}
          ></hui-card-element-editor>`
        : this._form([{ name: "_card", selector: { object: {} } }], {
            data: { _card: card },
            label: () => "",
            change: (value) => this._updateCardAt(idx, value._card || {}),
          });
    const expanded = this._expandedCard === idx;
    return this._renderListRow({
      idx,
      total,
      expanded,
      title: own.type ? String(own.type).replace(/^custom:/, "") : "card",
      body: expanded
        ? html`<div class="card-size-row">
              ${size("Width", "custom_width", "140px")} ${size("Height", "custom_height", "110px")}
            </div>
            ${editor()}`
        : "",
      onToggle: () => (this._expandedCard = expanded ? null : idx),
      onRemove: () => this._removeCard(idx),
      onMove: (delta) => this._moveCard(idx, delta),
    });
  }
  _moveCard(idx, delta) {
    const cards = this._getCustomCards();
    if (this._moveEntry(cards, idx, delta, "_expandedCard")) this._updateField("custom_cards", cards);
  }
  _removeCard(idx) {
    const cards = this._getCustomCards();
    this._removeEntry(cards, idx, "_expandedCard");
    this._patch({ custom_cards: cards });
  }
  _updateCardAt(idx, card) {
    this._updateField("custom_cards", this._getCustomCards().map((old, i) => (i === idx ? card : old)));
  }
  _addBlankCard = () => {
    // Without Home Assistant's card picker a simple card to fill in.
    if (!this._cardEditorsReady) {
      this._appendCard({ type: "entity", entity: "", custom_width: "100%" });
      return;
    }
    this._cardPickerOpen = !this._cardPickerOpen;
    this._foundLovelace = null;
    this.requestUpdate();
  };
  // "Label — Room [attribute]", or "Home · Daily tomorrow [temperature]".
  _chipTitle(chip) {
    const { name, entity, attribute, forecast } = chip || {};
    const label = trimmed(name);
    const id = trimmed(entity);
    if (!id) return label || t("(choose an entity)");
    const what = trimmed(attribute) || (forecast ? "condition" : "");
    const reading = what ? this._readingName(id, what, forecast) : attributesOf(this.hass, id).friendly_name || id;
    return `${label || reading}${forecast ? ` · ${forecastWhen(chip)}` : ""}`;
  }
  // The second line: where the value comes from, and the value.
  _chipSource(chip) {
    const id = trimmed(chip && chip.entity);
    if (!id) return trimmed(chip && chip.name) ? t("(no entity)") : "";
    const entity = attributesOf(this.hass, id).friendly_name || id;
    const parts = [entity === this._chipTitle(chip) ? "" : entity, this._chipValuePreview(chip)];
    return parts.filter(Boolean).join(" · ");
  }
  // What a value is called in the language of the user.
  _readingName(id, attribute, forecast) {
    const known = forecast && FC_ATTRIBUTES.find(({ value }) => value === attribute);
    if (known) return t(known.label);
    const { states = {}, formatEntityAttributeName: nameOf } = this.hass || {};
    return (states[id] && typeof nameOf === "function" && nameOf(states[id], attribute)) || attribute;
  }
  // The live value shown under the chip title in the list.
  _chipValuePreview(chip) {
    if (!chip || !chip.entity) return "";
    if (chip.forecast) return t("Forecast");
    const st = this.hass && this.hass.states && this.hass.states[chip.entity];
    if (!st) return t("Entity not found");
    const { attribute } = chip;
    const raw = attribute ? (st.attributes || {})[attribute] : st.state;
    if (raw === undefined || raw === null || typeof raw === "object") return "";
    // Written the way Home Assistant writes it, as on the card.
    const { formatEntityState: stateText, formatEntityAttributeValue: attributeText } = this.hass;
    if (attribute) return String(typeof attributeText === "function" ? attributeText(st, attribute) : raw);
    if (typeof stateText === "function") return String(stateText(st));
    return [raw, (st.attributes || {}).unit_of_measurement].filter(Boolean).join(" ");
  }
  // What a chip without a choice of its own takes over from its area.
  _inheritedLook(chip) {
    const cfg = chipArea(chip) === 2 ? areaTwoConfig(this._formData) : this._formData;
    return {
      background: cfg.chip_area_background === true,
      icon_background: cfg.chip_icon_background === true,
      style: trimmed(cfg.chip_style || "inline").toLowerCase(),
      align: trimmed(cfg.chip_area_align || "start").toLowerCase(),
    };
  }
  // A chip as it is saved, without what has no effect on it.
  _cleanChip(chip) {
    const out = { ...chip };
    const drop = (...keys) => keys.forEach((key) => delete out[key]);
    const dropAll = (prefix) => drop(...Object.keys(out).filter((key) => key.startsWith(prefix)));
    if (!out.entity) drop("attribute", "forecast");
    if (!out.forecast) dropAll("forecast_");
    if (!out.forecast_offset) drop("forecast_offset");
    // Only the second area is written; a freely placed chip sits in none.
    if (Number(out.area) !== 2 || trimmed(out.position).toLowerCase() === "custom") drop("area");
    // The wind direction options go when the chip no longer shows one, but
    // stay while a sensor's state is not loaded yet. Degrees is the default.
    const isLoaded = !out.entity || !!out.attribute || !!(this.hass && this.hass.states && this.hass.states[out.entity]);
    if (isLoaded && !isBearingChip(out, this.hass)) dropAll("bearing_");
    if (out.bearing_format === "degrees") drop("bearing_format");
    // The speed comes from the weather entity next to wind_bearing.
    if (out.attribute !== "wind_bearing") drop("bearing_speed");
    if (!out.sub_value_entity && !out.sub_value_attribute)
      drop("sub_value_format", "sub_value_position", "sub_value_size", "sub_value_weight", "hide_sub_value");
    if (out.type !== "ring") dropAll("ring_");
    if (out.type !== "bar") dropAll("bar_");
    if (out.type !== "ring" && out.type !== "bar") dropAll("gauge_");
    // Empty values and switches that are off go. Some mean something, though:
    // no unit, a scale without a start, and a background switched off here
    // while the chip area has one.
    const keeps = { "": ["unit_format", "ring_min", "bar_min"], false: ["background", "icon_background"] };
    for (const [key, value] of Object.entries(out)) {
      const isEmpty = value === undefined || value === null;
      const isOff = value === "" || value === false;
      if (isEmpty || (isOff && !keeps[value].includes(key))) delete out[key];
    }
    return out;
  }
  _updateChipAt(idx, chip) {
    this._commitChips(this._getChips().map((old, i) => (i === idx ? this._cleanChip(chip) : old)));
  }
  _addChip = () => {
    const chips = [...this._getChips(), {}];
    this._expandedChip = chips.length - 1;
    this._commitChips(chips);
  };
  _moveChip(idx, delta) {
    const chips = [...this._getChips()];
    if (!this._moveEntry(chips, idx, delta, "_expandedChip")) return;
    // The open tab goes along with its chip.
    for (const open of [this._chipTabs, this._chipFolds])
      [open[idx], open[idx + delta]] = [open[idx + delta], open[idx]];
    this._commitChips(chips);
  }
  _removeChip(idx) {
    const chips = [...this._getChips()];
    this._removeEntry(chips, idx, "_expandedChip");
    for (const open of [this._chipTabs, this._chipFolds]) open.splice(idx, 1);
    this._commitChips(chips);
  }
  _duplicateChip(idx) {
    const chips = [...this._getChips()];
    chips.splice(idx + 1, 0, { ...chips[idx] });
    for (const open of [this._chipTabs, this._chipFolds]) open.splice(idx + 1, 0, open[idx]);
    this._expandedChip = idx + 1;
    this._commitChips(chips);
  }
  _commitChips(chips) {
    this._updateField("chips", chips.length ? chips : undefined);
  }
  // A chip whose value is a point in time, like the next sunrise.
  // A chip whose value is a point in time, like the next sunrise.
  _chipShowsTimestamp({ entity, attribute }) {
    const { state, attributes = {} } = (this.hass && this.hass.states && this.hass.states[entity]) || {};
    const value = attribute ? attributes[attribute] : state;
    return typeof value === "string" && /^\d{4}(-\d\d){2}T\d\d:\d\d/.test(value);
  }
  _chipLabel = (schema) => {
    if (!schema || !schema.name) return "";
    return t(CHIP_LABELS[schema.name] || schema.name);
  };
  _chipHelper = (schema) => {
    if (!schema || !schema.name) return undefined;
    return CHIP_HELPERS[schema.name] ? t(CHIP_HELPERS[schema.name]) : undefined;
  };
  /* ── Chip visibility ── */
  _visScreens(query) {
    const parts = String(query || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const found = parts.map((p) => VIS_SCREENS.find((s) => s.query === p));
    return found.every(Boolean) ? found.map((s) => s.value) : null;
  }
  // Form data for one condition: lists for the multi selects, is / is not.
  _visFormData(c) {
    const list = (v) => (v === undefined || v === null || v === "" ? [] : [].concat(v).map(String));
    if (c.condition === "state" || !("condition" in c))
      return {
        condition: "state",
        entity: c.entity || c.entity_id || "",
        attribute: c.attribute || "",
        match: c.state_not != null && c.state == null ? "not" : "is",
        state: list(c.state != null ? c.state : c.state_not),
      };
    if (c.condition === "screen")
      return { ...c, screens: this._visScreens(c.media_query) || [] };
    return { ...c, weekdays: list(c.weekdays), users: list(c.users) };
  }
  _visSchema(c) {
    const type = { name: "condition", selector: { select: { mode: "dropdown", options: tOpts(VIS_TYPES) } } };
    const entityFields = (data) => [
      { name: "entity", selector: { entity: {} } },
      ...(data.entity
        ? [{ name: "attribute", selector: { attribute: {} }, context: { filter_entity: "entity" } }]
        : []),
    ];
    const data = this._visFormData(c);
    switch (data.condition) {
      case "state":
        return [
          type,
          ...entityFields(data),
          ...(data.entity
            ? [
                {
                  name: "match",
                  selector: {
                    select: {
                      mode: "box",
                      options: tOpts(asOptions({ is: "Is", not: "Is not" })),
                    },
                  },
                },
                {
                  name: "state",
                  selector: {
                    select: {
                      multiple: true,
                      custom_value: true,
                      mode: "dropdown",
                      options: this._imageRuleStateOptions({ entity: data.entity, attribute: data.attribute, state: data.state }),
                    },
                  },
                },
              ]
            : []),
        ];
      case "numeric_state":
        return [
          type,
          ...entityFields(data),
          {
            type: "grid",
            name: "",
            schema: [
              { name: "above", selector: { number: { mode: "box", step: "any" } } },
              { name: "below", selector: { number: { mode: "box", step: "any" } } },
            ],
          },
        ];
      case "screen":
        return [
          type,
          { name: "screens", selector: { select: { multiple: true, mode: "list", options: tOpts(VIS_SCREENS) } } },
          { name: "media_query", selector: { text: {} } },
        ];
      case "time":
        return [
          type,
          {
            type: "grid",
            name: "",
            schema: [
              { name: "after", selector: { time: {} } },
              { name: "before", selector: { time: {} } },
            ],
          },
          { name: "weekdays", selector: { select: { multiple: true, mode: "list", options: tOpts(VIS_WEEKDAYS) } } },
        ];
      case "user":
        return [
          type,
          {
            name: "users",
            selector: {
              select: {
                multiple: true,
                mode: "list",
                options: this._visUserOptions(),
              },
            },
          },
        ];
      default:
        return [type];
    }
  }
  // Users come from Home Assistant (admins only); otherwise just you.
  _visUserOptions() {
    if (this._haUsers === undefined && this.hass && this.hass.callWS) {
      this._haUsers = null;
      this.hass
        .callWS({ type: "config/auth/list" })
        .then((users) => {
          this._haUsers = (Array.isArray(users) ? users : [])
            .filter((u) => u && !u.system_generated && u.is_active !== false)
            .map((u) => ({ value: u.id, label: u.name || u.username || u.id }));
          this.requestUpdate();
        })
        .catch(() => {
          this._haUsers = [];
          this.requestUpdate();
        });
    }
    const opts = [...(this._haUsers || [])];
    const me = this.hass && this.hass.user;
    if (me && me.id && !opts.some((o) => o.value === me.id))
      opts.unshift({ value: me.id, label: me.name || me.id });
    return opts;
  }
  // Back from the form: the condition as Home Assistant writes it.
  _visFromForm(old, v) {
    const text = (x) => (typeof x === "string" ? x.trim() : "");
    const type = v.condition || "state";
    const prevType = old.condition || "state";
    if (type !== prevType) return { condition: type };
    const out = { condition: type };
    if (type === "state" || type === "numeric_state") {
      if (text(v.entity)) out.entity = text(v.entity);
      const sameEntity = out.entity === (old.entity || old.entity_id || undefined);
      if (sameEntity && text(v.attribute)) out.attribute = text(v.attribute);
      if (type === "state") {
        const states = sameEntity
          ? [].concat(v.state ?? []).map((x) => String(x).trim()).filter(Boolean)
          : [];
        const key = v.match === "not" ? "state_not" : "state";
        if (states.length) out[key] = states.length === 1 ? states[0] : [...new Set(states)];
      } else {
        for (const k of ["above", "below"])
          if (v[k] !== undefined && v[k] !== null && v[k] !== "" && Number.isFinite(Number(v[k])))
            out[k] = Number(v[k]);
      }
    } else if (type === "screen") {
      const before = this._visScreens(old.media_query) || [];
      const picked = [].concat(v.screens || []);
      const changed = picked.length !== before.length || picked.some((x) => !before.includes(x));
      const query = changed
        ? VIS_SCREENS.filter((s) => picked.includes(s.value)).map((s) => s.query).join(", ")
        : text(v.media_query);
      if (query) out.media_query = query;
    } else if (type === "time") {
      // The time picker writes seconds; minutes are enough here.
      const hm = (x) => text(x).replace(/^(\d{1,2}:\d{2}):00$/, "$1");
      if (hm(v.after)) out.after = hm(v.after);
      if (hm(v.before)) out.before = hm(v.before);
      const days = VIS_WEEKDAYS.map((d) => d.value).filter((d) => [].concat(v.weekdays || []).includes(d));
      if (days.length) out.weekdays = days;
    } else if (type === "user") {
      const users = [].concat(v.users || []).filter(Boolean);
      if (users.length) out.users = users;
    } else return { ...old };
    return out;
  }
  _renderChipVisibility(chip, update) {
    const list = Array.isArray(chip.visibility) ? chip.visibility : [];
    const write = (next) => {
      const n = { ...chip };
      if (next.length) n.visibility = next;
      else delete n.visibility;
      update(n);
    };
    const shown = checkConditions(list, this.hass);
    const helpers = {
      media_query: "Filled in from the sizes above, or write your own CSS media query.",
      state: "Pick one or more states, or type any value.",
    };
    const form = (cond, i) =>
      this._form(this._visSchema(cond), {
        data: this._visFormData(cond),
        label: ({ name } = {}) => (name ? t(VIS_LABELS[name] || name) : ""),
        helper: ({ name } = {}) => (helpers[name] ? t(helpers[name]) : undefined),
        change: (values) => write(list.with(i, this._visFromForm(cond, values))),
      });
    const row = (raw, i) => {
      const cond = raw && typeof raw === "object" ? raw : {};
      const isGroup = ["and", "or", "not"].includes(cond.condition);
      const title = html`<span>${isGroup ? t("Group of conditions") : t("Visibility condition")} ${i + 1}</span>`;
      const remove = () => write(list.toSpliced(i, 1));
      return box(
        "vis-cond",
        box("vis-cond-head", title, iconButton("Remove", "mdi:delete-outline", remove, { className: "clear-btn" })),
        isGroup ? box("chip-nudge info", t("This group (and, or, not) can be changed in the YAML editor.")) : form(cond, i),
      );
    };
    // A new condition starts on the chip's own entity.
    const start = { condition: "state", ...(chip.entity && !chip.forecast ? { entity: chip.entity } : {}) };
    return html`${note("info", "mdi:eye-outline", t("Show this chip only when all conditions are met."))}
    ${list.length
      ? box(
          `vis-status ${shown ? "on" : "off"}`,
          haIcon(shown ? "mdi:eye" : "mdi:eye-off"),
          caption("", shown ? "Shown right now" : "Hidden right now"),
        )
      : ""}
    ${list.map(row)} ${addButton("Add condition", () => write([...list, start]))}`;
  }
  _renderChipRow(chip, idx, total) {
    const expanded = this._expandedChip === idx;
    const isFree = trimmed(chip.position).toLowerCase() === "custom";
    const area = chipArea(chip);
    // Where the chip sits: placed freely, or in an area. Its number only
    // shows while there are two of them.
    const mark = (kind, content, title = nothing) => html`<span title=${title} class="chip-badge-${kind}">${content}</span>`;
    let badge = mark("row", haIcon("mdi:view-grid-outline"));
    if (isFree) badge = mark("free", haIcon("mdi:cursor-move"));
    else if (this._hasAreaTwo()) badge = mark(`row chip-badge-area a${area}`, area, t("Chip area {n}", { n: area }));
    return this._renderListRow({
      idx,
      total,
      expanded,
      badge,
      title: this._chipTitle(chip),
      subtitle: this._chipSource(chip),
      body: expanded ? this._renderChipBody(this._chipEditing(chip, idx)) : "",
      onToggle: () => (this._expandedChip = expanded ? null : idx),
      onMove: (delta) => this._moveChip(idx, delta),
      onDuplicate: () => this._duplicateChip(idx),
      onRemove: () => this._removeChip(idx),
    });
  }
  // The open chip with everything its tabs need to show and change it. set
  // merges changes into the chip; undefined removes an option.
  _chipEditing(chip, idx) {
    const replace = (next) => this._updateChipAt(idx, next);
    const set = (changes) => replace({ ...chip, ...changes });
    const form = (schema, more) =>
      this._form(schema, { data: chip, label: this._chipLabel, helper: this._chipHelper, change: replace, ...more });
    const inherited = this._inheritedLook(chip);
    const look = (key) => chip[key] ?? inherited[key];
    return {
      // Switches for what the chip area decides, until the chip says otherwise.
      look,
      lookSwitch: (key, label) =>
        switchRow(label, look(key) === true, (on) => set({ [key]: on === inherited[key] ? undefined : on }), key),
      chip,
      idx,
      isForecast: !!chip.forecast,
      replace,
      set,
      form,
      // Another entity has other attributes, so the chosen one goes with it.
      entity: (key, attributeKey) =>
        form([{ name: key, selector: { entity: {} } }], {
          change: (next) => replace(next[key] === chip[key] ? next : { ...next, [attributeKey]: undefined }),
        }),
      attribute: (key, entityId) => form([{ name: key, selector: { attribute: { entity_id: entityId } } }]),
      // A value of the forecast entry. Only the main one cannot be emptied.
      forecastValue: (key, label = "Forecast attribute", value = chip[key] || "") =>
        form([{ name: key, selector: { select: { mode: "dropdown", options: tOpts(FC_ATTRIBUTES) } } }], {
          data: { [key]: value },
          label: () => t(label),
          change: (next) => {
            if (next[key] !== undefined || key !== "attribute") set({ [key]: next[key] });
          },
        }),
      dropdown: (key, options) =>
        form([{ name: key, selector: { select: { mode: "dropdown", options: tOpts(options) } } }]),
      typing: (key) => form([{ name: key, selector: { text: {} } }]),
      text: (key, label, placeholder = "auto") =>
        textField(label, chip[key], placeholder, (value) => set({ [key]: value.trim() || undefined })),
      toggle: (key, label) => switchRow(label, chip[key] === true, (on) => set({ [key]: on }), key),
      weight: (key) =>
        choice(WEIGHTS, { current: chip[key] || "", pick: (value) => set({ [key]: value }), label: "Weight", key, compact: true }),
      color: (key, label) => colorField(label, chip[key], (value) => set({ [key]: value })),
      slider: (key, options) => slider({ step: 1, whole: true, write: (value) => set({ [key]: value }), ...options }),
    };
  }
  _renderChipBody(editing) {
    const { chip, idx } = editing;
    const TABS = [
      { key: "data", title: "Data", render: this._chipDataTab },
      { key: "text", title: "Text", render: this._chipTextTab },
      { key: "icon", title: "Icon", render: this._chipIconTab },
      { key: "look", title: "Look", render: this._chipLookTab },
      { key: "position", title: "Position", render: this._chipPositionTab },
      { key: "tap", title: "Tap", render: ({ form }) => form([{ name: "tap_action", selector: { ui_action: {} } }]) },
      { key: "visibility", title: "Conditions", render: ({ replace }) => this._renderChipVisibility(chip, replace) },
    ];
    const active = TABS.find((tab) => tab.key === this._chipTabs[idx]) || TABS[0];
    const isStyled = CHIP_STYLE_OVERRIDE_KEYS.some((key) => chip[key] !== undefined && chip[key] !== "");
    const plain = () => editing.set(Object.fromEntries(CHIP_STYLE_OVERRIDE_KEYS.map((key) => [key, undefined])));
    const open = (key) => {
      this._chipTabs[idx] = key;
      this.requestUpdate();
    };
    return html`<div class="chip-tabs" role="tablist">
        ${TABS.map(
          (tab) => html`<button
            type="button"
            role="tab"
            class="chip-tab ${tab === active ? "active" : ""}"
            aria-selected=${tab === active ? "true" : "false"}
            data-acc-key=${tab.key}
            @click=${() => open(tab.key)}
          >
            ${t(tab.title)}
          </button>`,
        )}
      </div>
      <div class="chip-tab-body">
        ${this._renderIntro(`chip_${active.key}`, ...CHIP_TAB_HELP[active.key])}${active.render.call(this, editing)}
      </div>
      ${isStyled
        ? addButton("Reset all styles", plain, { iconName: "mdi:restore", className: "add-card-btn reset-styles" })
        : ""}`;
  }
  // Data: what the chip shows, live or from the forecast.
  _chipDataTab(editing) {
    const { chip, isForecast, set, form, entity, attribute } = editing;
    const id = trimmed(chip.entity);
    const isWeather = id.startsWith("weather.");
    const toForecast = () =>
      set({
        entity: isWeather ? id : (this._config && this._config.weather_entity) || id || undefined,
        forecast: "daily",
        attribute: "temperature",
        forecast_offset: 1,
      });
    const kind = (active, mode, iconName, name, text, pick) =>
      html`<button type="button" class="chip-type-btn ${active ? "active" : ""}" data-mode=${mode} @click=${pick}>
        <ha-icon class="chip-type-icon ${active ? "active-icon" : ""}" icon=${iconName}></ha-icon>
        <div class="chip-type-text">
          <span class="chip-type-name">${t(name)}</span><span class="chip-type-desc">${t(text)}</span>
        </div>
      </button>`;
    return html`<div class="chip-type-picker">
        ${kind(!isForecast, "sensor", "mdi:gauge", "Sensor", "Live entity value", () => set({ forecast: undefined }))}
        ${kind(isForecast, "forecast", "mdi:calendar-clock", "Forecast", "Weather forecast", toForecast)}
      </div>
      ${isForecast
        ? form([{ name: "entity", selector: { entity: { domain: "weather" } } }])
        : html`${entity("entity", "attribute")} ${id ? attribute("attribute", id) : ""}`}
      ${id ? "" : note("info", "mdi:information-outline", t("Pick an entity for this chip."))}
      ${isForecast && id && !isWeather
        ? note("warning", "mdi:alert-circle-outline", t("Forecast requires a weather entity."))
        : ""}
      ${isForecast && (isWeather || !id) ? this._chipForecastBox(editing) : ""}`;
  }
  _chipForecastBox({ chip, set, forecastValue, slider: range }) {
    const isHourly = chip.forecast === "hourly";
    const shown = chip.attribute || "condition";
    const types = asOptions({ daily: "Daily", hourly: "Hourly" });
    return html`<div class="chip-forecast-box">
      <div class="chip-forecast-header"><ha-icon icon="mdi:weather-partly-cloudy"></ha-icon> ${t("Forecast")}</div>
      <div class="chip-forecast-body">
        ${choice(types, {
          current: chip.forecast,
          pick: (forecast) => set({ forecast, forecast_offset: undefined }),
          label: "Forecast type",
          key: "forecast",
        })}
        ${range("forecast_offset", {
          label: isHourly ? "Hours ahead" : "Days ahead",
          min: 0,
          max: isHourly ? 23 : 6,
          value: parseInt(chip.forecast_offset, 10) || 0,
          helper: forecastWhen(chip),
        })}
        ${forecastValue("attribute", "Show", shown)}
        ${shown !== "condition" && !chip.hide_value
          ? range("forecast_precision", { label: "Decimal places", min: 0, max: 2, value: chip.forecast_precision ?? 1 })
          : ""}
      </div>
    </div>`;
  }
  // Text: label, value and second value, each in a fold of its own.
  _chipTextTab(editing) {
    const { chip, idx, toggle } = editing;
    const runs = [chip.overflow, chip.label_overflow, chip.sub_value_overflow].some(
      (mode) => trimmed(mode).toLowerCase() === "marquee",
    );
    const PARTS = [
      { key: "text_label", title: "Label", render: this._chipLabelPart },
      { key: "text_value", title: "Value", render: this._chipValuePart },
      { key: "text_sub", title: "Sub value", render: this._chipSubValuePart },
      runs && {
        key: "text_marquee",
        title: "Scrolling",
        render: () => html`${switches(toggle("marquee_rtl", "Right-to-left"))}
          ${editing.slider("marquee_speed", {
            label: "Scroll speed",
            min: 5,
            max: 100,
            step: 5,
            value: parseFloat(chip.marquee_speed) || 30,
            fallback: 30,
          })}`,
      },
    ].filter(Boolean);
    return PARTS.map(({ key, title, render }) => {
      const isOpen = this._chipFolds[idx] === key;
      const flip = () => {
        this._chipFolds[idx] = isOpen ? null : key;
        this.requestUpdate();
      };
      return box(
        "chip-accordion",
        html`<div data-acc-key=${key} class="chip-accordion-head ${isOpen ? "open" : ""}" @click=${flip}>
          ${caption("chip-accordion-title", title)} ${haIcon("mdi:chevron-right", { className: "chevron" })}
        </div>`,
        isOpen ? box("chip-accordion-body", render.call(this, editing)) : "",
      );
    });
  }
  _chipLabelPart({ chip, isForecast, toggle, typing, entity, attribute, forecastValue, text, weight, dropdown }) {
    const hide = switches(toggle("hide_label", "Hide"));
    if (chip.hide_label === true) return hide;
    const source = trimmed(chip.name_sensor);
    // Without a text of yours a forecast chip can take its label from the
    // forecast, and otherwise shows the day or the hour.
    const isAutomatic = isForecast && !chip.name && !source;
    return html`${hide} ${typing("name")} ${entity("name_sensor", "name_attribute")}
      ${source ? attribute("name_attribute", source) : ""}
      ${isAutomatic ? forecastValue("name_attribute") : ""}
      ${isAutomatic && !chip.name_attribute ? typing("date_format") : ""}
      ${fieldPair(text("label_size", "Size"))} ${weight("label_weight")}
      ${dropdown("label_overflow", OPT.chip_overflow)}`;
  }
  _chipValuePart(editing) {
    const { chip, isForecast, set, toggle, typing, text, weight, dropdown } = editing;
    const { temperature_unit, unit_of_measurement } = attributesOf(this.hass, chip.entity);
    const isTemperature = !isForecast && (temperature_unit || trimmed(unit_of_measurement).startsWith("°"));
    const isShown = chip.hide_value !== true;
    const head = switches(
      toggle("hide_value", "Hide"),
      isShown && isTemperature ? toggle("fancy_unit", "Fancy unit") : "",
    );
    if (!isShown) return head;
    const digits = parseInt(chip.value_precision, 10);
    const isAuto = !Number.isFinite(digits);
    const shownDigits = isAuto ? 1 : Math.min(Math.max(digits, 0), 2);
    return html`${head} ${isBearingChip(chip, this.hass) ? this._chipBearingFields(editing) : ""}
      ${typing(!isForecast && this._chipShowsTimestamp(chip) ? "date_format" : "unit_format")}
      ${!isForecast && chip.entity
        ? html`${switches(
              switchRow("Auto (Home Assistant)", isAuto, (on) => set({ value_precision: on ? undefined : shownDigits })),
            )}
            ${editing.slider("value_precision", {
              label: "Decimal places",
              min: 0,
              max: 2,
              value: shownDigits,
              auto: isAuto,
              canBeAuto: true,
              helper: isAuto ? "Follows the entity's setting in Home Assistant" : "Your own number of decimals",
            })}`
        : ""}
      ${fieldPair(text("text_size", "Size"))} ${weight("value_weight")} ${dropdown("overflow", OPT.chip_overflow)}`;
  }
  _chipBearingFields({ chip, set, form, toggle }) {
    const select = (name) => ({ name, selector: { select: { mode: "dropdown", options: tOpts(OPT[name]) } } });
    return html`${form([select("bearing_format"), select("bearing_icon")], {
      data: { bearing_format: chip.bearing_format || "degrees", bearing_icon: chip.bearing_icon || "icon" },
      change: ({ bearing_format, bearing_icon }) =>
        set({ bearing_format, bearing_icon: bearing_icon === "icon" ? undefined : bearing_icon }),
    })}
    ${chip.attribute === "wind_bearing" ? switches(toggle("bearing_speed", "Show wind speed")) : ""}`;
  }
  _chipSubValuePart({ chip, isForecast, set, toggle, entity, attribute, forecastValue, text, weight, dropdown }) {
    const source = trimmed(chip.sub_value_entity);
    const hasValue = !!(source || chip.sub_value_attribute);
    // Hide only means something once there is a second value: without one the
    // switch flipped back at once (the editor drops hide_sub_value then).
    const hide = hasValue ? switches(toggle("hide_sub_value", "Hide")) : "";
    if (chip.hide_sub_value === true) return hide;
    const places = asOptions({ below: "Below", beside: "Beside value" });
    return html`${hide} ${entity("sub_value_entity", "sub_value_attribute")}
      ${source ? attribute("sub_value_attribute", source) : isForecast ? forecastValue("sub_value_attribute") : ""}
      ${hasValue
        ? html`${fieldPair(text("sub_value_format", "Unit", ""), text("sub_value_size", "Size"))}
            ${weight("sub_value_weight")}
            ${choice(places, {
              current: chip.sub_value_position === "beside" ? "beside" : "below",
              pick: (value) => set({ sub_value_position: value === "beside" ? value : undefined }),
              label: "Position",
              key: "sub_value_position",
            })}
            ${dropdown("sub_value_overflow", OPT.chip_overflow)}`
        : ""}`;
  }
  _chipIconTab({ chip, isForecast, set, form, typing, text, toggle, color, look, lookSwitch }) {
    const hide = switches(toggle("hide_icon", "Hide icon"));
    if (chip.hide_icon) return hide;
    const button = (content, icon, title = nothing) =>
      html`<button title=${title} class="icon-weather-btn" type="button" @click=${() => set({ icon })}>${content}</button>`;
    const weatherIcon = (size, css) => haIcon("mdi:weather-partly-cloudy", { size, css });
    const isWeather = trimmed(chip.icon).toLowerCase() === "weather";
    const matches = isForecast ? "Matches forecast" : "Matches weather";
    const picker = isWeather
      ? box(
          "weather-icon-active",
          weatherIcon(20, ";color:var(--primary-color)"),
          box("weather-icon-active-text", caption("", "Weather icon"), caption("weather-icon-active-sub", matches)),
          button(t("Remove"), undefined),
        )
      : box(
          "icon-combo",
          form([{ name: "icon", selector: { icon: {} } }], {
            data: { icon: chip.icon || "" },
            label: () => "",
            helper: () => undefined,
            style: "flex:1;min-width:0",
            change: ({ icon }) => set({ icon }),
          }),
          button(weatherIcon(18), "weather", t("Use dynamic weather icon")),
        );
    const isFilled = look("icon_background") === true || !!chip.icon_background_color;
    return html`${hide} ${picker}
      <div class="clearable-field">
        ${typing("icon_path")} ${chip.icon_path ? clearButton(() => set({ icon_path: undefined })) : ""}
      </div>
      ${tip(html`${t("SVG icons:")} <a href="${DOCS_URL}docs/guides.html#weather-icons" target="_blank" rel="noopener">${t("How to add them")}</a>`)}
      ${fieldPair(text("icon_size", "Size"), text("icon_padding", "Padding"))}
      ${switches(lookSwitch("icon_background", "Icon background"))}
      ${isFilled ? color("icon_background_color", "Icon background color") : ""}`;
  }
  // Look: value, gauge or the arc of the sun, and the shape of the chip.
  _chipLookTab(editing) {
    const { chip, set, text, toggle, color, look, lookSwitch } = editing;
    const type = chip.type || "";
    const types = asOptions({ "": "Default", ring: "Ring", bar: "Bar" });
    // The sun's arc needs the sun's rising and setting times.
    if (type === "sun_path" || trimmed(chip.entity).startsWith("sun.")) types.push({ value: "sun_path", label: "Sun path" });
    // Ring and bar share scale and colors, so those move along.
    const pickType = (next) => {
      const shared = "min max color thresholds threshold_mode".split(" ");
      const areGauges = [type, next].every((name) => ["bar", "ring"].includes(name));
      const moved = areGauges ? shared.map((name) => [`${next}_${name}`, chip[`${type}_${name}`]]) : [];
      set({ ...Object.fromEntries(moved), type: next });
    };
    // A second click on the active button takes the choice back.
    const pickOrDrop = (key) => (value) => set({ [key]: chip[key] === value ? undefined : value });
    return html`${heading("Type")} ${choice(types, { current: type, pick: pickType, label: "Chip type", key: "type" })}
      ${type === "ring" || type === "bar" ? this._chipGaugeFields(editing, type) : ""} ${heading("Layout")}
      ${choice(CHIP_STYLES, { current: look("style"), pick: pickOrDrop("style"), label: "Chip layout", key: "style", name: chip.style ? "" : "inherited" })}
      ${heading("Alignment")}
      ${choice(OPT.chip_area_align, { current: look("align"), pick: pickOrDrop("align"), label: "Alignment", key: "align", name: chip.align ? "" : "inherited" })}
      ${switches(
        toggle("chip_round", "Round shape"),
        lookSwitch("background", "Background"),
      )}
      ${look("background") === true || chip.background_color ? color("background_color", "Background color") : ""}
      ${group(
        "Chip Layout",
        html`${fieldPair(text("width", "Width", "200px"), text("height", "Height", "40px"))}
        ${fieldPair(text("padding", "Padding"))}`,
      )}
      ${group("Gaps", fieldPair(text("inner_gap", "Icon/text gap"), text("text_gap", "Label/value gap")))}`;
  }
  _chipGaugeFields(editing, kind) {
    const { chip, isForecast, set, text, color, entity, attribute, forecastValue } = editing;
    const isRing = kind === "ring";
    const source = trimmed(chip.gauge_entity);
    const steps = Array.isArray(chip[`${kind}_thresholds`]) ? chip[`${kind}_thresholds`] : [];
    const setSteps = (next) => set({ [`${kind}_thresholds`]: next.length ? next : undefined });
    const change = (i, part) => setSteps(steps.with(i, { ...steps[i], ...part }));
    const modes = asOptions({ solid: "Solid", segments: "Segments", gradient: "Gradient" });
    const step = ({ value, color: own }, i) => {
      const typed = ({ target }) => change(i, { value: target.value.trim() });
      const { hex } = readColor(own) || { hex: "#ff0000" };
      return box(
        "ring-threshold-row",
        html`<span class="threshold-label">≥</span>`,
        html`<input placeholder=${t("value")} type="text" .value=${String(value ?? "")} @change=${typed} />`,
        colorSwatch(hex, (color) => change(i, { color })),
        html`<button title=${t("Remove")} class="ring-threshold-del" type="button" @click=${() => setSteps(steps.toSpliced(i, 1))}>
          ${haIcon("mdi:close", { size: 14 })}
        </button>`,
      );
    };
    const addStep = () => setSteps(steps.concat({ value: "", color: "#ff9800" }));
    return html`${fieldPair(text(`${kind}_min`, "Min", "0"), text(`${kind}_max`, "Max", "100"))}
      ${isRing
        ? fieldPair(text("ring_width", "Thickness", "4"), text("ring_gap", "Gap", "3"))
        : fieldPair(text("bar_height", "Thickness", "4"), text("bar_gap", "Gap", "4"))}
      ${color(`${kind}_color`, isRing ? "Ring color" : "Bar color")}
      ${fold(
        isRing ? "Ring entity" : "Bar entity",
        html`<div style="font-size:12px;color:var(--secondary-text-color);line-height:1.4">
            ${isRing
              ? t("The ring can follow another entity than the one the chip shows.")
              : t("The bar can follow another entity than the one the chip shows.")}
          </div>
          ${entity("gauge_entity", "gauge_attribute")}
          ${source ? attribute("gauge_attribute", source) : isForecast ? forecastValue("gauge_attribute") : ""}`,
        "mdi:cog-outline",
      )}
      ${fold(
        "Color thresholds",
        html`${choice(modes, {
            current: chip[`${kind}_threshold_mode`] || "solid",
            pick: (mode) => set({ [`${kind}_threshold_mode`]: mode === "solid" ? undefined : mode }),
            label: "Threshold mode",
            key: `${kind}_threshold_mode`,
          })}
          ${steps.map(step)}
          <button class="ring-threshold-add" type="button" @click=${addStep}>${haIcon("mdi:plus", { size: 14 })}${t("Add threshold")}</button>`,
        "mdi:cog-outline",
      )}`;
  }
  // Position: in the first or second chip area, or freely on the card.
  _chipPositionTab({ chip, set, toggle }) {
    const isFree = trimmed(chip.position).toLowerCase() === "custom";
    const anchor = chip.position_anchor || "top-left";
    const place = isFree ? "free" : String(chipArea(chip));
    const pickPlace = (value) =>
      set(
        value === "free"
          ? { position: "custom", position_anchor: anchor, area: undefined }
          : {
              ...{ position: undefined, position_anchor: undefined, position_x: undefined, position_y: undefined },
              area: value === "2" ? 2 : undefined,
            },
      );
    const PLACES = [
      { value: "1", label: "Chip area 1" },
      { value: "2", label: "Chip area 2" },
      { value: "free", label: "Free positioning" },
    ];
    const offset = (axis, key) =>
      smallField(axis, chip[key], (value) => set({ [key]: value }), { placeholder: "0", key });
    const spots = () =>
      spotButtons("anchor-grid", "Position", (spot) => ({
        look: "anchor-cell",
        isActive: anchor === spot,
        anchor: spot,
        pick: () => set({ position_anchor: spot }),
      }));
    return html`${group("Where the chip sits", choice(PLACES, { current: place, pick: pickPlace, label: "Where the chip sits", key: "place" }))}
      ${switches(toggle("behind_effects", "Behind animations"))}
      ${isFree
        ? box(
            "free-pos-layout",
            html`<div>${heading("Position")} ${spots()}</div>`,
            html`<div>${heading("Offset")} ${box("offset-fields", offset("X", "position_x"), offset("Y", "position_y"))}</div>`,
          )
        : ""}`;
  }
  _renderGlobalColorPicker(key, label) {
    return colorField(label, (this._config || {})[key], (value) => this._updateField(key, value));
  }
  _renderSlider(field, label, min, max, step, helper) {
    // Without a saved value the slider shows what the card uses.
    const known = [this._formData[field], perfPreset(this._config)[field], SLIDER_DEFAULTS[field], min];
    const value = parseFloat(known.find((v) => v !== undefined && v !== null));
    const control = slider({
      label,
      min,
      max,
      step,
      helper,
      value: Number.isFinite(value) ? value : min,
      write: (next) => this._updateField(field, next),
    });
    if (!this._fromLayout(field)) return control;
    return html`<div class="from-layout" title=${t("From the layout")}>${control}</div>`;
  }
  /* Shared range-slider markup for per-chip numeric fields (e.g. marquee
   * speed, forecast offset/precision). `val` and `fallback` are computed by
   * the caller so each field keeps its own default-value semantics. */
  _renderCompactField(field, placeholder) {
    const problem = field === "card_height" ? this._cardHeightError : "";
    return html`<div class="compact-field ${problem ? "invalid" : ""}">
      <span class="compact-field-label">${t(LABELS[field] || field)}</span>
      <input
        type="text"
        placeholder=${t(placeholder)}
        data-field=${field}
        .value=${this._asText(field)}
        @change=${({ target }) => this._updateField(field, target.value)}
      />
      ${problem ? html`<div class="compact-field-hint error">${problem}</div>` : ""}
    </div>`;
  }
  _renderChipsEditor() {
    const c = this._formData;
    const chips = this._getChips();
    const isOwn = this._ownChips().length > 0;
    const weather = (this._config && this._config.weather_entity) || "";
    const QUICK = [
      { label: "Temperature", chip: { attribute: "temperature", icon: "mdi:thermometer" } },
      { label: "Humidity", chip: { attribute: "humidity", icon: "mdi:water-percent" } },
      { label: "Wind", chip: { attribute: "wind_speed", icon: "mdi:weather-windy" } },
      {
        label: "Rain chance",
        chip: { forecast: "daily", attribute: "precipitation_probability", icon: "mdi:umbrella-outline" },
      },
      {
        label: "Tomorrow",
        chip: { forecast: "daily", forecast_offset: 1, attribute: "temperature", sub_value_attribute: "templow", icon: "weather" },
      },
    ];
    // With a layout: whose chips are these?
    let origin = "";
    if (c.card_layout && !chips.length) origin = html`<div class="info">${t("The card shows the chips of its layout.")}</div>`;
    else if (c.card_layout && !isOwn)
      origin = html`<div class="info layout-chips-list">${t("These are the chips of the layout. Your first change makes them your own chips.")}</div>`;
    else if (c.card_layout && c.layout_chips === true)
      origin = html`<div class="info">${t("The card also shows the chips of its layout, before your own.")}</div>`;
    const curve = [{ name: "forecast_curve", selector: { select: { mode: "dropdown", options: tOpts(OPT.forecast_curve) } } }];
    return html`${origin}
      <div class="sensor-list ${isOwn ? "" : "from-layout"}" title=${isOwn ? "" : t("From the layout")}>
        ${chips.map((chip, idx) => this._renderChipRow(chip, idx, chips.length))}
      </div>
      ${addButton("Add chip", this._addChip, { className: "add-chip-btn" })}
      ${weather
        ? html`<div class="quick-add">
            <span class="quick-add-label">${t("Quick add:")}</span>
            ${QUICK.map(
              ({ label, chip }) => html`<button
                type="button"
                class="quick-add-btn"
                @click=${() => this._addQuickChip({ name: t(label), entity: weather, ...chip })}
              >
                ${haIcon("mdi:plus")}${t(label)}
              </button>`,
            )}
          </div>`
        : ""}
      ${this._renderGroup(
        this._hasAreaTwo() ? "Chip area 1" : "Chip area",
        html`${this._renderIntro(
            "chip_area",
            "Where the chips sit and how they line up: in a row, in a grid with columns or as a strip that scrolls. Style, size and background apply to all chips; single chips can change them under Look.",
            "chips.html#row-options",
          )}${this._renderAreaOne()}`,
      )}
      ${this._hasAreaTwo()
        ? this._renderGroup(
            "Chip area 2",
            html`${this._renderIntro(
                "chip_area_2",
                "A second place for chips with its own position and layout, for example the values at the top and the forecast at the bottom. A chip moves here under Position.",
                "chips.html#chip-area-2",
              )}${this._renderAreaTwo()}`,
          )
        : addButton("Add second chip area", this._addAreaTwo, { className: "add-card-btn add-area-two" })}
      ${this._renderGroup(
        "Temperature curve",
        html`${this._renderIntro(
            "forecast_curve",
            "Draws the temperature as a curve over the forecast chips of a chip area that show the temperature, at least two of them.",
            "chips.html#forecast-curve",
          )}
          ${this._curveUsable()
            ? ""
            : box(
                "composite-helper curve-unused",
                t("Not shown on this card: the curve needs at least two forecast chips with the temperature in a chip row, like the next hours of the Panel layout."),
              )}
          ${this._curveUsable() || (this._config && this._config.forecast_curve) ? this._renderForm(curve) : ""}
          ${c.forecast_curve && this._curveUsable()
            ? this._renderSlider("forecast_curve_height", LABELS.forecast_curve_height, 24, 120, 2, HELPERS.forecast_curve_height)
            : ""}`,
      )}
      ${this._renderDisclosure("Fine tuning (gaps, sizes, colors)", this._renderChipDetails())}`;
  }
  // The way the first chip area lines up its chips.
  _areaLayout() {
    const layout = trimmed(this._formData.chip_area_layout || "wrap").toLowerCase();
    return { layout, scrolls: layout === "horizontal-scroll" || layout === "vertical-scroll" };
  }
  _renderAreaOne() {
    const c = this._formData;
    const { layout, scrolls } = this._areaLayout();
    const pickBackground = (value) =>
      this._patch(value === "off" ? { chip_area_background: false } : { chip_area_background: true, card_background_style: value });
    return html`<div class="chip-area-top">
        ${this._renderPositionGrid("chip_area_position")}
        ${layoutChoice(layout, (value) => this._updateField("chip_area_layout", value), { field: "chip_area_layout" })}
      </div>
      ${layout === "grid" ? this._renderSlider("chip_area_columns", LABELS.chip_area_columns, 1, 12, 1) : ""}
      ${scrolls ? this._renderSlider("chip_area_scroll_count", LABELS.chip_area_scroll_count, 1, 10, 1) : ""}
      ${group(
        LABELS.chip_style,
        choice(CHIP_STYLES, {
          current: trimmed(c.chip_style || "inline").toLowerCase(),
          pick: (value) => this._updateField("chip_style", value),
          label: "Chip style",
          field: "chip_style",
        }),
      )}
      ${group(
        "Chip background",
        html`${choice(BACKGROUNDS, {
            current: c.chip_area_background ? c.card_background_style || "frosted" : "off",
            pick: pickBackground,
            label: "Background",
          })}
          <div class="composite-helper">${t(HELPERS.card_background_style)}</div>`,
      )}`;
  }
  _renderChipDetails() {
    const c = this._formData;
    const { scrolls } = this._areaLayout();
    const text = (field, placeholder = "auto") =>
      textField(LABELS[field] || field, c[field] || "", placeholder, (value) => this._updateField(field, value), { field });
    const toggles = (...keys) => this._renderToggleGroup(keys.map((key) => ({ key, label: LABELS[key] })));
    const iconFills = [["Default"], ["On", true], ["Off", false]].map(([label, value]) => ({ label, value }));
    return html`${titled("Size", fieldPair(text("chip_area_width"), scrolls ? text("chip_area_height") : ""))}
      ${titled(
        "Arrangement",
        html`<div class="field-group">
            ${toggles("chip_area_grouped", ...(scrolls ? ["chip_area_full_width"] : []))}
            ${c.chip_area_grouped === true ? toggles("chip_area_separator") : ""}
          </div>
          <div class="settings-group-label">${t("Content alignment")}</div>
          ${choice(OPT.chip_area_align, {
            current: trimmed(c.chip_area_align || "start").toLowerCase(),
            pick: (value) => this._updateField("chip_area_align", value),
            label: "Content alignment",
            field: "chip_area_align",
            oneLine: true,
          })}`,
      )}
      ${titled(
        "Gaps",
        html`${fieldPair(text("chip_area_gap", "8px"), text("chip_area_padding", "0"))}
        ${fieldPair(text("chip_gap", "6px"), text("chip_text_gap", "0.35em"))}`,
      )}
      ${titled(
        "Sizes",
        html`${fieldPair(text("chip_text_size"), text("chip_label_size"))}
        ${fieldPair(text("chip_icon_size"), text("chip_icon_padding"))} ${fieldPair(text("chip_padding"))}`,
      )}
      ${titled(
        "Colors",
        html`<div class="settings-group-label">${t(LABELS.chip_icon_background)}</div>
          ${choice(iconFills, {
            current: c.chip_icon_background,
            pick: (value) => this._updateField("chip_icon_background", value),
            label: LABELS.chip_icon_background,
            field: "chip_icon_background",
          })}
          ${this._renderGlobalColorPicker("chip_background_color", "Background color (all chips)")}
          ${this._renderGlobalColorPicker("chip_icon_background_color", "Icon background color (all chips)")}
          ${c.chip_area_grouped === true && c.chip_area_background === true
            ? this._renderGlobalColorPicker("chip_area_background_color", "Container background color")
            : ""}`,
      )}`;
  }
  _addQuickChip(chip) {
    const next = [...this._getChips(), chip];
    this._expandedChip = null;
    this._commitChips(next);
  }
  _renderPerformancePanel() {
    const PRESETS = PERF_PRESETS;
    const cfg = this._config || {};
    const keys = [
      "perf_fps",
      "animation_speed",
      "bird_animation_speed",
      "star_animation_speed",
      "perf_cloud_quality",
      "perf_effects",
      "perf_fauna",
      "perf_dpr",
      "fauna_bird_density",
      "fauna_plane_density",
      "fauna_bird_flock_size",
      "fauna_birds_at_night",
    ];
    const presetName =
      typeof cfg.perf_mode === "string" && PRESETS[cfg.perf_mode]
        ? cfg.perf_mode
        : "default";
    const activePreset = PRESETS[presetName];
    const val = (k) => {
      const raw = cfg[k] !== undefined ? cfg[k] : activePreset[k];
      const num = typeof raw === "number" ? raw : parseFloat(raw);
      return Number.isFinite(num) ? num : activePreset[k];
    };
    const matched =
      ["low", "default", "ultra"].find((p) =>
        keys.every((k) => val(k) === PRESETS[p][k]),
      ) || "custom";
    // A preset writes only perf_mode; the card takes every value from it.
    // Own values are removed, and birds and planes come back on.
    const onPreset = (name) => {
      this._patch(
        { perf_mode: name },
        { strip: [...keys, "fauna_birds", "fauna_planes"] },
      );
    };
    const DESCS = {
      perf_fps: {
        20: "Battery saver",
        30: "Balanced",
        60: "Maximum smoothness",
      },
      perf_cloud_quality: {
        0.5: "Simple clouds",
        1: "Moderate detail",
        1.5: "Detailed clouds",
        2: "Maximum detail",
      },
      perf_effects: {
        0: "The weather only, without extra effects",
        1: "Haze, ground mist, sun rays, fog banks, shooting stars and comets",
        2: "Plus more comets, clouds lit by the sun and more wind lines",
      },
      perf_dpr: {
        0.5: "Low resolution",
        1: "Standard resolution",
        1.5: "Sharp rendering",
        2: "Native resolution",
      },
    };
    const perfButtons = (field, label, options) => {
      const v = val(field);
      const desc = (DESCS[field] && DESCS[field][v]) || "";
      const pick = (value) => this._updateField(field, value);
      return group(label, choice(options, { current: v, pick, label, field }), desc ? box("composite-helper", t(desc)) : "");
    };
    return html`${this._renderIntro(
        "performance",
        "“Low” saves battery and helps older tablets, “Ultra” shows everything at full quality. Every effect can be switched off on its own under Sky & weather; anything that is off costs nothing.",
        "effects.html#performance",
      )}
      <div class="grid-picker">
        <div class="grid-picker-label">${t(LABELS.perf_mode)}</div>
        ${choice(
          asOptions({ low: "Low", default: "Default", ultra: "Ultra" }),
          { current: matched, pick: onPreset, label: LABELS.perf_mode },
        )}
        <div class="composite-helper">
          ${matched === "custom"
            ? t("Custom: you changed values of the preset.")
            : t(HELPERS.perf_mode)}
        </div>
      </div>
      ${this._renderGroup(
        "Graphics",
        html`${perfButtons("perf_fps", LABELS.perf_fps, [
          { value: 20, label: "20" },
          { value: 30, label: "30" },
          { value: 60, label: "60" },
        ])}
        ${perfButtons("perf_cloud_quality", LABELS.perf_cloud_quality, [
          { value: 0.5, label: "Low" },
          { value: 1, label: "Medium" },
          { value: 1.5, label: "High" },
          { value: 2, label: "Ultra" },
        ])}
        ${perfButtons("perf_effects", LABELS.perf_effects, [
          { value: 0, label: "Off" },
          { value: 1, label: "Default" },
          { value: 2, label: "Ultra" },
        ])}
        ${perfButtons("perf_dpr", LABELS.perf_dpr, [
          { value: 0.5, label: "Low" },
          { value: 1, label: "Medium" },
          { value: 1.5, label: "High" },
          { value: 2, label: "Full" },
        ])}`,
      )}
      ${this._renderGroup(
        "Animation",
        this._renderSlider(
          "animation_speed",
          t(LABELS.animation_speed),
          0.0,
          3.0,
          0.1,
          t(HELPERS.animation_speed),
        ),
      )}`;
  }
  // Birds and planes: perf_fauna sets what may fly at all, fauna_birds and
  // fauna_planes switch each one off on its own.
  _onFaunaToggle(e) {
    const which = this._ds(e, "fauna");
    const on = e.target.checked === true;
    const cfg = this._config || {};
    const raw = parseInt(cfg.perf_fauna, 10);
    const level = Number.isFinite(raw) ? raw : perfPreset(cfg).perf_fauna;
    const birdsOn = level >= 1 && cfg.fauna_birds !== false;
    const changes = {},
      strip = [];
    if (which === "birds") {
      if (on) {
        strip.push("fauna_birds");
        if (level < 1) changes.perf_fauna = 1;
      } else changes.fauna_birds = false;
    } else if (which === "planes") {
      if (on) {
        strip.push("fauna_planes");
        if (level < 2) {
          changes.perf_fauna = 2;
          if (!birdsOn) changes.fauna_birds = false;
        }
      } else changes.fauna_planes = false;
    } else return;
    this._patch(changes, { strip });
  }
  _renderSwitch(key, defaultOn) {
    const v = this._formData[key];
    const checked = defaultOn ? v !== false : v === true;
    const helper = HELPERS[key];
    return html`<label class="toggle-row">
      <span class="toggle-text"
        ><span>${t(LABELS[key] || key)}</span>${helper
          ? html`<span class="toggle-helper">${t(helper)}</span>`
          : ""}</span
      >
      <ha-switch
        data-key=${key}
        .checked=${checked}
        @change=${this._onToggleGroupChange}
      ></ha-switch>
    </label>`;
  }
  /* ── Second chip area ── */
  // A copy: Home Assistant freezes the config it hands to the editor.
  _areaTwo() {
    const a = this._config && this._config.chip_area_2;
    return a && typeof a === "object" && !Array.isArray(a) ? { ...a } : {};
  }
  // forecast_curve only draws over a chip row with two forecast chips that
  // show the temperature (your own chips, or the layout's).
  _curveUsable() {
    return curveHasChips(applyCardLayout(this._config || {}).chips);
  }
  _hasAreaTwo() {
    if (this._config && this._config.chip_area_2) return true;
    // The layout's second area, while the layout's chips are in use.
    if (this._layoutValues().chip_area_2 && this._ownChips().length === 0) return true;
    return this._getChips().some(
      (c) => chipArea(c) === 2 && String(c.position || "").toLowerCase() !== "custom",
    );
  }
  // Changes options of the second area; undefined or "" removes one.
  _setAreaTwo(changes) {
    // The first own change starts from the layout's second area.
    const own = this._config && this._config.chip_area_2 ? this._areaTwo() : this._layoutValues().chip_area_2;
    const next = Object.entries({ ...own, ...changes }).filter(([, value]) => value !== undefined && value !== "");
    // Kept while chips use it, even with nothing set.
    this._patch({ chip_area_2: next.length ? Object.fromEntries(next) : { position: AREA2_DEFAULT_POSITION } });
  }
  _addAreaTwo = () => {
    this._patch({ chip_area_2: { position: AREA2_DEFAULT_POSITION } });
  };
  // Removes the second area; its chips go back to the first.
  _removeAreaTwo = () => {
    const chips = this._getChips().map((c) => {
      if (c.area === undefined) return c;
      const n = { ...c };
      delete n.area;
      return n;
    });
    this._patch(chips.length ? { chips } : {}, { strip: ["chip_area_2"] });
  };
  _renderAreaTwo() {
    const c = this._formData;
    const layoutArea = this._layoutValues().chip_area_2;
    const fromLayout = !(this._config && this._config.chip_area_2) && !!layoutArea;
    const area = fromLayout ? layoutArea : this._areaTwo();
    const layout = String(area.layout || CONFIG_DEFAULTS.chip_area_layout);
    const background = area.background_style || c.card_background_style || CONFIG_DEFAULTS.card_background_style;
    const text = (key, label, placeholder) =>
      textField(label, area[key], placeholder, (value) => this._setAreaTwo({ [key]: value.trim() }), { areaKey: key });
    const count = (key, label, placeholder) => {
      const write = (value) => this._setAreaTwo({ [key]: parseInt(value, 10) > 0 ? parseInt(value, 10) : undefined });
      return textField(label, area[key], placeholder, write, { type: "number", areaKey: key });
    };
    return html`<div class="composite-helper">
        ${t("Chips with Chip area 2 in their Position tab sit here, with this place and look.")}
        ${fromLayout ? html` ${t("Grey values come from the layout.")}` : ""}
      </div>
      <div class=${fromLayout ? "from-layout-area" : ""}>
        <div class="chip-area-top">
          ${spotGrid(
            LABELS.chip_area_position,
            String(area.position || AREA2_DEFAULT_POSITION),
            (position) => this._setAreaTwo({ position }),
            { name: "area-two-grid" },
          )}
          ${layoutChoice(
            layout,
            (value) => this._setAreaTwo({ layout: value === CONFIG_DEFAULTS.chip_area_layout ? undefined : value }),
            { name: "area-two-layout" },
          )}
        </div>
        ${fieldPair(
          layout === "grid" ? count("columns", "Columns", "1") : "",
          layout.endsWith("scroll") ? count("scroll_count", "Visible chips", "auto") : "",
          text("gap", "Gap", "8px"),
        )}
        ${group(
          LABELS.chip_style,
          choice(CHIP_STYLES, {
            current: String(area.style || c.chip_style || CONFIG_DEFAULTS.chip_style),
            pick: (style) => this._setAreaTwo({ style }),
            label: "Chip style",
            name: "area-two-style",
          }),
        )}
        ${group(
          "Chip background",
          choice(BACKGROUNDS, {
            current: area.background === true ? String(background) : "off",
            pick: (value) =>
              this._setAreaTwo(
                value === "off"
                  ? { background: undefined, background_style: undefined }
                  : { background: true, background_style: value },
              ),
            label: "Background",
            name: "area-two-bg",
          }),
        )}
      </div>
      ${addButton("Remove second chip area", this._removeAreaTwo, { iconName: "mdi:minus", className: "add-card-btn remove-area-two" })}`;
  }
  _renderGroup(title, body) {
    return html`<div class="editor-group">
      <div class="editor-group-title">${t(title)}</div>
      ${body}
    </div>`;
  }
  // A short help text behind an (i) button, with a link into the documentation.
  _renderIntro(id, text, anchor) {
    const open = !!(this._helpOpen && this._helpOpen[id]);
    return html`<div class="help-row">
        <button
          type="button"
          class="help-btn ${open ? "active" : ""}"
          data-help=${id}
          aria-expanded=${open ? "true" : "false"}
          @click=${this._onHelpToggle}
        >
          ${haIcon("mdi:information-outline")} ${caption("", "Help")}
        </button>
      </div>
      ${open
        ? html`<div class="help-box">
            ${t(text)}
            ${(Array.isArray(anchor) ? anchor : anchor ? [[anchor, "More in the docs"]] : []).map(
              ([href, label]) =>
                html` <a href="${DOCS_URL}docs/${href}" target="_blank" rel="noopener"
                    >${t(label)} →</a
                  >`,
            )}
          </div>`
        : ""}`;
  }
  _onHelpToggle(e) {
    const id = this._ds(e, "help");
    if (!id) return;
    this._helpOpen = { ...(this._helpOpen || {}), [id]: !this._helpOpen?.[id] };
    this.requestUpdate();
  }
  // A topic inside a panel: a row with icon, title and a line about what is
  // in it, open one at a time so the panel stays short.
  _section(id, icon, title, sub, body) {
    return html`<details
      class="section"
      data-section=${id}
      ?open=${this._openSection === id}
      @toggle=${this._onSectionToggle}
    >
      <summary>
        <span class="section-icon">${haIcon(icon)}</span>
        <span class="section-text">${caption("section-name", title)} ${caption("section-sub", sub)}</span>
        ${haIcon("mdi:chevron-down", { className: "chevron" })}
      </summary>
      <div class="section-body">
        ${SECTION_HELP[id] ? this._renderIntro(id, ...SECTION_HELP[id]) : ""}${body}
      </div>
    </details>`;
  }
  _onSectionToggle(e) {
    const id = this._ds(e, "section");
    if (!id) return;
    if (e.currentTarget.open) this._openSection = id;
    else if (this._openSection === id) this._openSection = null;
  }
  _renderLayoutsPanel() {
    const current = this._formData.card_layout || "";
    const TILES = [
      {
        value: "standard",
        title: "Standard",
        desc: "A big temperature, the condition and a quiet row with humidity, wind and tomorrow",
        art: svg`<rect class="lt-card" x="2" y="4" width="44" height="28" rx="4"/><circle class="lt-sun" cx="37" cy="11" r="3.5"/><rect x="7" y="9" width="14" height="6" rx="1.5"/><rect x="7" y="17" width="10" height="2.5" rx="1"/><rect x="7" y="25" width="9" height="3" rx="1.5"/><rect x="18" y="25" width="9" height="3" rx="1.5"/><rect x="29" y="25" width="9" height="3" rx="1.5"/>`,
      },
      {
        value: "compact",
        title: "Compact",
        desc: "One slim strip with the temperature, the condition and two values",
        art: svg`<rect class="lt-card" x="2" y="11" width="44" height="14" rx="4"/><circle class="lt-sun" cx="9" cy="18" r="3"/><rect x="15" y="15" width="10" height="6" rx="1.5"/><rect x="29" y="16.5" width="6" height="3" rx="1.5"/><rect x="37" y="16.5" width="6" height="3" rx="1.5"/>`,
      },
      {
        value: "wide",
        title: "Wide",
        desc: "The weather now on the left, values and tomorrow in two columns on the right. Needs a wide spot",
        art: svg`<rect class="lt-card" x="1" y="7" width="46" height="22" rx="4"/><circle class="lt-sun" cx="8" cy="13" r="2.5"/><rect x="5" y="18" width="11" height="5" rx="1.5"/><rect x="22" y="12" width="4" height="12" rx="1.5"/><rect x="28" y="12" width="4" height="12" rx="1.5"/><rect x="34" y="12" width="4" height="12" rx="1.5"/><rect x="40" y="12" width="4" height="12" rx="1.5"/>`,
      },
      {
        value: "home",
        title: "Home",
        desc: "A house with the weather beside it, the bundled one or yours, a wind ring and a frosted bar for values like your rooms",
        art: svg`<rect class="lt-card" x="2" y="4" width="44" height="28" rx="4"/><path class="lt-sun" d="M26 21 L33 14 L40 21 L40 27 L26 27 Z"/><circle cx="40" cy="9" r="3.2" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1 1"/><rect x="6" y="18" width="10" height="6" rx="1.5"/><rect x="6" y="26" width="7" height="2" rx="1"/><rect x="24" y="28.5" width="18" height="2.5" rx="1.25"/>`,
      },
      {
        value: "panel",
        title: "Panel",
        desc: "A tall card: the weather on top, tiles with values and the next hours under a soft curve. Needs a tall spot",
        art: svg`<rect class="lt-card" x="11" y="1" width="26" height="34" rx="3.5"/><rect x="14" y="4" width="7" height="4" rx="1"/><rect x="28" y="4" width="6" height="2" rx="1"/><rect x="14" y="11" width="9.5" height="5" rx="1.2"/><rect x="24.5" y="11" width="9.5" height="5" rx="1.2"/><rect x="14" y="17.5" width="9.5" height="5" rx="1.2"/><rect x="24.5" y="17.5" width="9.5" height="5" rx="1.2"/><path d="M15 27 Q20 25 24 27 T33 27" fill="none" stroke="currentColor" stroke-width="0.9"/><rect x="14" y="29.5" width="3" height="3" rx="1"/><rect x="19.5" y="29.5" width="3" height="3" rx="1"/><rect x="25" y="29.5" width="3" height="3" rx="1"/><rect x="30.5" y="29.5" width="3" height="3" rx="1"/>`,
      },
      {
        value: "",
        title: "Free",
        desc: "No finished look: you choose chips, sizes and positions yourself",
        art: svg`<rect class="lt-card lt-dashed" x="2" y="4" width="44" height="28" rx="4"/><rect x="10" y="11" width="28" height="2" rx="1"/><circle cx="17" cy="12" r="2.5"/><rect x="10" y="17" width="28" height="2" rx="1"/><circle cx="30" cy="18" r="2.5"/><rect x="10" y="23" width="28" height="2" rx="1"/><circle cx="22" cy="24" r="2.5"/>`,
      },
    ];
    return html`${this._renderIntro(
        "layouts",
        "Each layout is a finished look for one kind of spot: Standard for a normal column, Compact as a slim strip, Wide for a broad spot, Home with a house, the bundled one or yours, Panel as a tall wall panel with the next hours.",
        "appearance.html#card-layouts",
      )}
      <div class="layout-tiles" role="radiogroup" aria-label=${t(LABELS.card_layout)}>
        ${TILES.map(
          (o) =>
            html`<button
              type="button"
              role="radio"
              aria-checked=${current === o.value ? "true" : "false"}
              class="layout-tile ${current === o.value ? "active" : ""}"
              data-field="card_layout"
              data-value=${o.value}
              @click=${() => this._pickLayout(o.value)}
            >
              <span class="layout-art"
                ><svg viewBox="0 0 48 36" aria-hidden="true">${o.art}</svg></span
              >
              <span class="layout-text">
                <span class="layout-name">${t(o.title)}</span>
                <span class="layout-desc">${t(o.desc)}</span>
              </span>
              ${current === o.value ? haIcon("mdi:check-circle", { className: "layout-check" }) : ""}
            </button>`,
        )}
      </div>
      ${this._renderLayoutNotices(current)}
      ${tip(
        t(
          "Picking a layout resets your own values for its look: size, image placement and the chip row. Your chips stay. Values you change afterwards win over the layout.",
        ),
      )}`;
  }
  _renderLayoutNotices(current) {
    const s = this._layoutSwitch;
    const step = s && s.layout === current ? s : null;
    const c = this._config || {};
    // Own chips outside a layout step: offer the questions again.
    const ownChips = current && !step && this._ownChips().length > 0 && c.layout_chips !== true;
    const btn = (label, handler, secondary) =>
      html`<button type="button" class="inline-action-btn ${secondary ? "secondary" : ""}" @click=${handler}>
        ${t(label)}
      </button>`;
    const CHIP_NOTES = {
      arranged: "Your chips were arranged in the layout's chip row. The layout adds no chips of its own.",
      layout: "The card now shows the chips of the layout.",
      kept: "Your own chips stay as they are. The layout adds no chips of its own.",
    };
    const lines = [];
    if (step && step.reset === 1) lines.push(t("One own value was reset so the layout looks as intended."));
    else if (step && step.reset > 1)
      lines.push(t("{n} own values were reset so the layout looks as intended.", { n: step.reset }));
    if (step && step.chips) lines.push(t(CHIP_NOTES[step.chips]));
    // With your own chips the layout's compass stays away too.
    if (step && (step.chips === "kept" || step.chips === "arranged") && Object.keys(this._layoutValues()).some((k) => k.startsWith("wind_compass")))
      lines.push(t("The wind compass stays as it was before the layout."));
    return html`${lines.length
        ? html`<div class="info inline-action layout-reset">
            <span>${lines.map((l, i) => html`${i ? html`<br />` : ""}${l}`)}</span>
            <span class="inline-action-btns">
              ${btn("Undo", this._undoLayoutSwitch)} ${step.chips ? btn("Change", this._askAboutChips, true) : ""}
            </span>
          </div>`
        : ""}
      ${step && step.ask === "keep"
        ? html`<div class="info inline-action layout-ask" data-step="keep">
            <span>${t("Keep your own chips? With them the layout adds no chips or wind compass of its own. Without them the card shows the layout with its chips.")}</span>
            <span class="inline-action-btns">
              ${btn("Keep", this._keepOwnChips)} ${btn("Use the layout's chips", this._dropOwnChips, true)}
            </span>
          </div>`
        : ""}
      ${step && step.ask === "arrange"
        ? html`<div class="info inline-action layout-ask" data-step="arrange">
            <span
              >${t("Arrange them for the layout? Your chips move into the layout's chip row and take its look. Without arranging they stay exactly where they are.")}</span
            >
            <span class="inline-action-btns">
              ${btn("Arrange", this._arrangeOwnChips)} ${btn("Keep positions", this._keepChipPositions, true)}
            </span>
          </div>`
        : ""}
      ${ownChips
        ? html`<div class="info inline-action layout-chips">
            <span>${t("Your own chips replace the chips of this layout.")}</span>
            ${btn("Change", this._askAboutChips)}
          </div>`
        : ""}`;
  }
  _panel(id, icon, title, sub, body) {
    return html`<ha-expansion-panel
      outlined
      data-panel=${id}
      .expanded=${this._openPanel === id}
      @expanded-changed=${this._onPanelExpandedChanged}
    >
      <div class="panel-header" slot="header">${haIcon(icon)} ${box("panel-title", caption("", title), caption("panel-sub", sub))}</div>
      ${body}
    </ha-expansion-panel>`;
  }
  // Sensors that report a rain rate (mm/h or in/h). The picker shows only these.
  _precipitationSensors() {
    const states = (this.hass && this.hass.states) || {};
    const current = (this._config && this._config.precipitation_entity) || "";
    const cache = this._precipCache;
    if (cache && cache.states === states && cache.current === current)
      return cache.list;
    const list = Object.keys(states).filter(
      (id) =>
        id.startsWith("sensor.") &&
        isRainRateUnit(
          states[id] &&
            states[id].attributes &&
            states[id].attributes.unit_of_measurement,
        ),
    );
    if (current && !list.includes(current)) list.push(current);
    this._precipCache = { states, current, list };
    return list;
  }
  // Sensors that fit one of your own readings. The current choice always stays
  // in the list, so a sensor that changed its unit can still be cleared.
  _ownSensors(field) {
    const states = (this.hass && this.hass.states) || {};
    const current = (this._config && this._config[field]) || "";
    this._ownSensorCache = this._ownSensorCache || {};
    const cache = this._ownSensorCache[field];
    if (cache && cache.states === states && cache.current === current)
      return cache.list;
    const fits = OWN_SENSOR_FILTERS[field];
    const list = Object.keys(states).filter((id) => {
      if (!id.startsWith("sensor.")) return false;
      const a = (states[id] && states[id].attributes) || {};
      return fits(String(a.unit_of_measurement || "").trim(), a.device_class || "", states[id] && states[id].state);
    });
    if (current && !list.includes(current)) list.push(current);
    this._ownSensorCache[field] = { states, current, list };
    return list;
  }
  _renderOwnSensors() {
    const fields = ["precipitation_entity", ...Object.keys(OWN_SENSOR_FILTERS)];
    const picker = (name, include) => ({
      name,
      selector: { entity: { domain: "sensor", include_entities: include } },
    });
    // Closed when the editor opens, also with sensors set: most visits are a
    // quick change elsewhere. Once opened it stays open while you edit.
    const content = html`        ${this._renderIntro(
          "own_sensors",
          "Each sensor replaces one value of the weather entity: rain sets the amount of rain and snow, wind moves the sky and the compass, temperature, humidity and dew point bring mist, cloud cover and visibility shape the clouds and the haze.",
          "weather-data.html#your-own-sensors",
        )}
        <div class="info">
          ${t("Empty fields and unavailable sensors use the weather entity. The weather itself (sunny, rain, storm) always comes from it.")}
        </div>
        ${this._renderForm(
          fields.map((f) =>
            picker(f, f === "precipitation_entity" ? this._precipitationSensors() : this._ownSensors(f)),
          ),
        )}`;
    return fold("Your own sensors (optional)", content, "mdi:weather-cloudy-arrow-right", "own-sensors");
  }
  _setColorMode(mode) {
    this._valueChanged({
      stopPropagation() {},
      detail: { value: { ...this._formData, _color_mode: mode } },
    });
  }
  _renderSunMoonPanel() {
    const mode = this._formData.celestial_position || "fixed";
    return html`${this._renderIntro(
        "sun_moon",
        "The sun entity (sun.sun) decides between day and night and provides the elevation for twilight, blue hour and sun rays. With “Fixed” the sun or moon stays where you put it.",
        "appearance.html#sun--moon",
      )}
      ${this._renderForm([
        { name: "sun_entity", selector: { entity: { domain: "sun" } } },
        {
          name: "moon_phase_entity",
          selector: { entity: { domain: "sensor" } },
        },
      ])}
      ${this._renderGroup(
        "Position & size",
        html`<div class="settings-group">
            ${choice(
              asOptions({ fixed: "Fixed", dynamic_sun: "Moving sun", dynamic_both: "Moving sun & moon" }),
              { current: mode, pick: (value) => this._updateField("celestial_position", value), field: "celestial_position" },
            )}
            <div class="composite-helper">
              ${t(
                "“Moving” follows the real position of the sun throughout the day.",
              )}
            </div>
          </div>
          ${mode === "fixed" || mode === "dynamic_sun"
            ? html`<div class="field-group">
                ${this._renderPositionGrid("celestial_alignment")}
                ${this._renderCelestialOffsetPicker()}
              </div>`
            : ""}
          ${this._renderSlider(
            "celestial_size",
            t(LABELS.celestial_size),
            20,
            200,
            1,
          )}`,
      )}`;
  }
  _renderCardPanel() {
    const c = this._formData;
    const immersive = (c.card_style || "standalone") !== "standalone";
    return html`${this._section(
        "style",
        "mdi:card-outline",
        "Style & size",
        "With its own sky or as a header, height and padding",
        html`${this._renderIntro(
            "appearance",
            "In the “Immersive” style the card has no sky or background of its own and works as a dashboard header. Full width and edge fades are only available there.",
            "appearance.html#appearance",
          )}
          ${this._renderCardStyleSegmented()}
          ${this._renderToggleGroup([
            { key: "card_square", label: LABELS.card_square },
            { key: "card_hide_text", label: LABELS.card_hide_text },
          ])}`,
      )}
      ${this._section(
        "colors",
        "mdi:palette-outline",
        "Colors",
        "Light or dark look and color filters",
        html`${group(
            "Color mode",
            choice(
              Object.entries(COLOR_MODES).map(([value, { name }]) => ({ value, label: name })),
              { current: c._color_mode, pick: (mode) => this._setColorMode(mode), label: "Color mode" },
            ),
            box("composite-helper", t(COLOR_MODES[c._color_mode].about)),
          )}
          ${c._color_mode === "entity"
            ? this._renderForm([
                { name: "theme_entity", selector: { entity: {} } },
              ])
            : ""}
          ${this._renderForm([
            {
              name: "card_filter_clouds",
              selector: {
                select: { mode: "dropdown", options: tOpts(OPT.card_filter_clouds) },
              },
            },
            {
              name: "card_filter_sun",
              selector: {
                select: { mode: "dropdown", options: tOpts(OPT.card_filter_sun) },
              },
            },
          ])}`,
      )}
      ${this._section(
        "position",
        "mdi:arrange-bring-forward",
        "Position & layers",
        immersive
          ? "Full width, edge fades, stacking and offset"
          : "Stacking order and offset",
        html`${immersive
            ? this._renderToggleGroup([
                { key: "card_full_width", label: LABELS.card_full_width },
                { key: "card_mask_vertical", label: LABELS.card_mask_vertical },
                {
                  key: "card_mask_horizontal",
                  label: LABELS.card_mask_horizontal,
                },
              ])
            : ""}
          ${this._renderSlider(
            "card_stack_order",
            t(LABELS.card_stack_order),
            -10,
            10,
            1,
            t(HELPERS.card_stack_order),
          )}
          ${this._renderOffsetPicker()}`,
      )}
      ${this._section(
        "tap",
        "mdi:gesture-tap",
        "Tap action",
        "What a tap on the card opens or does",
        this._renderForm([
          { name: "card_tap_action", selector: { ui_action: {} } },
        ]),
      )}
      ${this._section(
        "css",
        "mdi:language-css3",
        "Own CSS",
        "Your own styles inside the card",
        html`${this._renderIntro(
            "css",
            "Works like card_mod, but built in: the styles go straight into the card. Use :host for the whole card, CSS variables such as --awc-bottom-font-size, or the parts like .chip and #chips-row.",
            "appearance.html#own-css",
          )}
          ${this._renderForm([
            { name: "css", selector: { text: { multiline: true } } },
          ])}`,
      )}`;
  }
  // Everything drawn in the sky, one section per topic.
  _renderSkyPanel() {
    const cfg = this._config || {};
    const c = this._formData;
    const preset = perfPreset(cfg);
    const num = (k) => {
      const n = typeof cfg[k] === "number" ? cfg[k] : parseFloat(cfg[k]);
      return Number.isFinite(n) ? n : preset[k];
    };
    const effectsOff = num("perf_effects") < 1;
    const fauna = num("perf_fauna");
    const birdsOn = fauna >= 1 && cfg.fauna_birds !== false;
    const planesOn = fauna >= 2 && cfg.fauna_planes !== false;
    return html`${this._section(
        "sun_moon",
        "mdi:theme-light-dark",
        "Sun & moon",
        "Day and night, moon phase, position and size",
        this._renderSunMoonPanel(),
      )}
      ${this._section(
        "light",
        "mdi:weather-sunset-up",
        "Light & clouds",
        "Blue and golden hour, sun rays, haze, mist and frost",
        html`${effectsOff
            ? box(
                "info",
                t(
                  "Effect Quality is Off: sun rays, haze, ground mist and frost are not drawn. Blue hour, golden hour and cloud amount still work.",
                ),
              )
            : ""}
          ${switches(
            ...["blue_hour", "golden_hour", "sun_rays", "haze", "ground_mist", "frost", "cloud_coverage"].map((name) =>
              this._renderSwitch(`effect_${name}`, true),
            ),
          )}`,
      )}
      ${this._section(
        "wind",
        "mdi:weather-windy",
        "Wind",
        "Wind lines, leaves and the compass",
        html`<div class="settings-group">
            ${heading(LABELS.wind_style)}
            ${choice(
              asOptions({ lines: "Wind lines", flow: "Flow field", leaves: "Leaves", off: "Off" }),
              {
                current: cfg.wind_style || "lines",
                pick: (value) => this._updateField("wind_style", value),
                label: LABELS.wind_style,
                field: "wind_style",
              },
            )}
            <div class="composite-helper">${t(HELPERS.wind_style)}</div>
          </div>
          ${cfg.wind_style === "leaves"
            ? html`<div class="indent">
                ${this._renderSlider(
                  "leaf_density",
                  t(LABELS.leaf_density),
                  0.25,
                  3,
                  0.25,
                )}
              </div>`
            : ""}
          ${this._renderForm([
            {
              name: "wind_compass",
              selector: {
                select: { mode: "dropdown", options: tOpts(OPT.wind_compass) },
              },
            },
            ...(cfg.wind_compass && cfg.wind_compass !== "off"
              ? [
                  {
                    name: "wind_compass_position",
                    selector: {
                      select: {
                        mode: "dropdown",
                        options: tOpts(OPT.wind_compass_position),
                      },
                    },
                  },
                ]
              : []),
          ])}
          ${cfg.wind_compass && cfg.wind_compass !== "off"
            ? html`<div class="toggle-group indent">
                ${this._renderSwitch("wind_compass_cardinal", true)}
                ${this._renderSwitch("wind_compass_degrees", false)}
                ${this._renderSwitch("wind_compass_speed", false)}
                ${cfg.wind_compass !== "pill"
                  ? this._renderSwitch("wind_compass_background", false)
                  : ""}
              </div>`
            : ""}
          <div class="composite-helper">
            ${t(
              "Wind direction chips can show the compass point too: open the chip under Chips, then Text ▸ Value ▸ Wind direction as.",
            )}
          </div>`,
      )}
      ${this._section(
        "precip",
        "mdi:weather-snowy-rainy",
        "Rain & snow",
        "How much falls, splashes and snow on the edge",
        html`${this._renderSlider(
            "rain_density",
            t(LABELS.rain_density),
            0.25,
            3,
            0.25,
            t(HELPERS.rain_density),
          )}
          <div class="toggle-group">
            ${this._renderSwitch("effect_rain_splash", true)}
          </div>
          ${this._renderSlider(
            "snow_density",
            t(LABELS.snow_density),
            0.25,
            3,
            0.25,
            t(HELPERS.snow_density),
          )}
          <div class="toggle-group">
            ${this._renderSwitch("effect_snow_edge", true)}
            ${this._renderSwitch("effect_spill", false)}
          </div>`,
      )}
      ${this._section(
        "night",
        "mdi:weather-night",
        "Night sky",
        "Stars, shooting stars and comets",
        html`${effectsOff ? box("info", t("Effect Quality is Off, so there are no shooting stars or comets.")) : ""}
          ${switches(this._renderSwitch("effect_shooting_stars", true))}
          ${c.effect_shooting_stars !== false
            ? html`<div class="indent">
                ${this._renderSlider(
                  "shooting_star_rate",
                  t(LABELS.shooting_star_rate),
                  0.25,
                  3,
                  0.25,
                )}
              </div>`
            : ""}
          <div class="toggle-group">
            ${this._renderSwitch("effect_comets", true)}
          </div>
          ${c.effect_comets !== false
            ? html`<div class="indent">
                ${this._renderSlider(
                  "comet_rate",
                  t(LABELS.comet_rate),
                  0.25,
                  3,
                  0.25,
                  t(HELPERS.comet_rate),
                )}
              </div>`
            : ""}
          ${this._renderSlider(
            "star_animation_speed",
            t(LABELS.star_animation_speed),
            0.0,
            2.0,
            0.1,
          )}`,
      )}
      ${this._section(
        "fauna",
        "mdi:bird",
        "Birds & planes",
        "How often they fly and how fast",
        html`<div class="sub-box">
            <label class="toggle-row sub-box-head">
              <span
                ><ha-icon icon="mdi:bird"></ha-icon> ${t("Birds")}</span
              >
              <ha-switch
                data-fauna="birds"
                .checked=${birdsOn}
                @change=${this._onFaunaToggle}
              ></ha-switch>
            </label>
            ${birdsOn
              ? html`${this._renderSlider(
                  "fauna_bird_density",
                  t("Frequency"),
                  0.5,
                  2.0,
                  0.1,
                )}
                ${this._renderSlider(
                  "bird_animation_speed",
                  t("Speed"),
                  0.0,
                  3.0,
                  0.1,
                  t(HELPERS.bird_animation_speed),
                )}
                ${this._renderSlider(
                  "fauna_bird_flock_size",
                  t("Birds per flock"),
                  1,
                  20,
                  1,
                )}
                <div class="toggle-group">
                  ${this._renderSwitch("fauna_birds_at_night", true)}
                </div>`
              : ""}
          </div>
          <div class="sub-box">
            <label class="toggle-row sub-box-head">
              <span
                ><ha-icon icon="mdi:airplane"></ha-icon> ${t("Planes")}</span
              >
              <ha-switch
                data-fauna="planes"
                .checked=${planesOn}
                @change=${this._onFaunaToggle}
              ></ha-switch>
            </label>
            ${planesOn
              ? html`${this._renderSlider(
                  "fauna_plane_density",
                  t("Frequency"),
                  0.5,
                  2.0,
                  0.1,
                )}
                ${this._renderSlider(
                  "fauna_plane_speed",
                  t("Speed"),
                  0.25,
                  3,
                  0.05,
                  t(HELPERS.fauna_plane_speed),
                )}`
              : ""}
          </div>`,
      )}
      ${this._section(
        "seasons",
        "mdi:pine-tree",
        "Seasons",
        "Christmas, New Year's Eve, Halloween and meteor nights",
        html`${this._renderForm([
            {
              name: "seasonal",
              selector: { select: { mode: "dropdown", options: tOpts(OPT.seasonal) } },
            },
          ])}
          ${c.seasonal && c.seasonal !== "off"
            ? html`${this._renderForm([
                  {
                    name: "seasonal_lights_style",
                    selector: {
                      select: { mode: "dropdown", options: tOpts(OPT.seasonal_lights_style) },
                    },
                  },
                ])}
                <div class="toggle-group">
                  ${[
                    "seasonal_lights",
                    "seasonal_flyovers",
                    "seasonal_star",
                    "seasonal_fireworks",
                    "seasonal_meteors",
                  ].map((k) => this._renderSwitch(k, true))}
                </div>
                ${c.seasonal_meteors !== false &&
                (c.effect_shooting_stars === false || effectsOff)
                  ? html`<div class="info">
                      ${t("Meteor nights need the shooting stars under Night sky, a dark theme and Effect Quality 1 or higher.")}
                    </div>`
                  : ""}`
            : ""}`,
      )}
`;
  }
  _renderImagePanel() {
    const c = this._formData;
    // image_day: none means no picture, not a file called none.
    const pic = (v) => (v && String(v).trim().toLowerCase() !== "none" ? v : "");
    const thumb = (field) =>
      html`<div class="image-thumb">
        <div
          class="image-thumb-pic ${pic(c[field]) ? "has" : ""}"
          style=${pic(c[field]) ? `background-image:url("${cssUrl(c[field])}")` : ""}
        >
          ${pic(c[field]) ? "" : t("No image")}
        </div>
        ${this._renderClearableText(field)}
      </div>`;
    const [v, h] = (c.image_alignment || "top-right").split("-");
    const vPos = v === "top" ? "top" : v === "bottom" ? "bottom" : "middle";
    const hPos = (h || v) === "left" ? "left" : (h || v) === "right" ? "right" : "center";
    const rawScale = parseFloat(c.image_scale);
    const scale = Math.max(0, Math.min(200, Number.isFinite(rawScale) ? rawScale : 100));
    // Home without an own picture shows the bundled house: its placement and
    // blend can be set like for an own picture.
    const src =
      pic(c.image_day) ||
      pic(c.image_night) ||
      (c.image_folder
        ? folderImageCandidates(c.image_folder, c.image_folder_type, "sunny", false)[0]
        : "") ||
      (usesBundledHouse(this._config) ? houseImages("").image_day : "");
    return html`${this._renderIntro(
        "image",
        "Put your images in /config/www/ and enter them as /local/house-day.png. Transparent PNGs look best. Without a night image the day image is used.",
        "images.html#custom-images",
      )}
      ${String(c.card_layout || "").toLowerCase() === "home" &&
      !hasOwnImage(c) &&
      String(c.image_day || "").trim().toLowerCase() !== "none"
        ? html`<div class="info">${t("Home shows the house that comes with the card, wet in the rain and snowy in the snow, until you enter your own picture. Enter none as the day image for no picture.")}</div>`
        : ""}
      <div class="image-thumbs">
        ${thumb("image_day")} ${thumb("image_night")}
      </div>
      ${src
        ? this._section(
            "image_time",
            "mdi:theme-light-dark",
            "Day & night",
            "When the night image shows, and the fade between images",
            html`${this._renderForm([
                {
                  name: "image_night_source",
                  selector: {
                    select: { mode: "dropdown", options: tOpts(OPT.image_night_source) },
                  },
                },
              ])}
              ${this._renderSlider(
                "image_transition",
                t(LABELS.image_transition),
                0,
                5,
                0.1,
                t(HELPERS.image_transition),
              )}`,
          )
        : ""}
      ${src
        ? this._section(
            "image_place",
            "mdi:image-move",
            "Placement",
            "Where the image sits and how big it is",
            html`<div class="image-place">
                ${this._renderPositionGrid("image_alignment")}
                <div class="image-preview" aria-hidden="true">
                  <div
                    class="image-preview-img v-${vPos} h-${hPos}"
                    style="height:${scale}%;background-image:url(&quot;${cssUrl(
                      src,
                    )}&quot;)"
                  ></div>
                </div>
              </div>
              ${this._renderSlider(
                "image_scale",
                t(LABELS.image_scale),
                0,
                200,
                1,
                t(HELPERS.image_scale),
              )}
              ${this._renderSlider(
                "image_max_width",
                t(LABELS.image_max_width),
                0,
                100,
                1,
                t(HELPERS.image_max_width),
              )}
              ${this._renderImageOffsetPicker()}`,
          )
        : ""}
      ${this._section(
        "image_folder",
        "mdi:folder-image",
        "Pictures by weather",
        "A folder with one picture per weather state",
        html`${this._renderIntro(
            "image_folder",
            "Name the pictures after the weather state: sunny, partlycloudy, cloudy, fog, rainy, pouring, lightning, lightning-rainy, snowy, snowy-rainy, hail, windy, clear-night, exceptional. Add -night for the night picture, like rainy-night. A missing picture falls back to a close one (pouring to rainy) and then to the images above. Every missing file shows once as a 404 in the browser console.",
            "images.html#image-folder",
          )}
          ${this._renderForm([
            { name: "image_folder", selector: { text: {} } },
            ...(c.image_folder
              ? [
                  {
                    name: "image_folder_type",
                    selector: { select: { mode: "dropdown", options: OPT.image_folder_type } },
                  },
                ]
              : []),
          ])}`,
      )}
      ${this._section(
        "image_states",
        "mdi:image-multiple-outline",
        "Images by state",
        "Other pictures for snow, rain or an open door",
        this._renderImageStatesPanel(),
      )}
`;
  }
  _renderImageStatesPanel() {
    const c = this._formData;
    // The older single status entity: only for cards that already use it.
    const legacy = c.status_entity
      ? this._renderGroup(
          "Status entity",
          html`<div class="status-sentence">
              ${t("When this entity is on, open or home, the card shows other images:")}
            </div>
            ${this._renderForm(this._imageStatusSchema())}
            <div class="composite-helper">
              ${t("Checked before the list below.")}
            </div>`,
        )
      : "";
    return html`${this._renderIntro(
        "image_states",
        "Show another picture while an entity has a certain state, for example snow on the roof, a wet house in the rain or the open garage door. The first entry that matches wins; without a match the normal images stay.",
        "images.html#image-conditions",
      )}
      ${legacy}
      ${this._renderImageConditions()}`;
  }
  _renderCardsPanel() {
    return html`${this._renderIntro(
        "cards",
        "Add any Home Assistant card, for example an entities or history card. The cards are shown on top of the sky. Grids and stacks work too.",
        "appearance.html#embedded-cards",
      )}
      ${this._renderPositionGrid("custom_cards_position")}
      ${this._renderCustomCardsEditor()}
      ${this._renderDisclosure(
        "Advanced options",
        this._renderClearableText("custom_cards_css_class"),
      )}`;
  }
  _renderChipsPanel() {
    const c = this._formData;
    if (c.card_hide_text === true)
      return html`<div class="info inline-action">
        <span
          >${t(
            "Chips are hidden by Hide all text under Card, Style & size. Your settings are kept.",
          )}</span
        >
        <button
          type="button"
          class="inline-action-btn"
          data-field="card_hide_text"
          @click=${() => this._updateField("card_hide_text", undefined)}
        >
          ${t("Show again")}
        </button>
      </div>`;
    return html`${this._renderIntro(
        "chips",
        "A chip shows one value, for example the temperature, the wind or tomorrow's forecast. All chips share one area whose position and layout you set below. Single chips can be placed freely.",
        "chips.html#chips-in-the-editor",
      )}
      ${this._renderChipsEditor()}`;
  }
  updated() {
    // Controls that show a layout's value turn grey.
    for (const el of this.renderRoot.querySelectorAll("[data-field]")) {
      const from = this._fromLayout(el.dataset.field);
      if (el.classList.contains("from-layout") !== from) el.classList.toggle("from-layout", from);
      if (from) el.title = el.title || t("From the layout");
    }
  }
  render() {
    if (!this.hass || !this._config) return html``;
    useLanguage(this.hass);
    return html`${this._renderForm([
        { name: "weather_entity", selector: { entity: { domain: "weather" } } },
      ])}
      ${this._renderOwnSensors()}
      ${this._panel(
        "layouts",
        "mdi:view-dashboard-outline",
        "Layouts",
        "A finished look with one tap",
        this._renderLayoutsPanel(),
      )}
      ${this._panel(
        "card",
        "mdi:card-outline",
        "Card",
        "Style, size, colors, position and tap action",
        this._renderCardPanel(),
      )}
      ${this._panel(
        "chips",
        "mdi:label-multiple-outline",
        "Chips",
        "Small info tiles with sensor values or the forecast",
        this._renderChipsPanel(),
      )}
      ${this._panel(
        "sky",
        "mdi:weather-partly-cloudy",
        "Sky & weather",
        "Sun, moon, wind, rain, night and seasons",
        this._renderSkyPanel(),
      )}
      ${this._panel(
        "image",
        "mdi:image-outline",
        "Images",
        "Your own picture for day and night, also by state",
        this._renderImagePanel(),
      )}
      ${this._panel(
        "cards",
        "mdi:card-multiple-outline",
        "Embedded cards",
        "Other Home Assistant cards inside this card",
        this._renderCardsPanel(),
      )}
      ${this._panel(
        "performance",
        "mdi:speedometer",
        "Performance",
        "Preset, frame rate, detail and speed",
        this._renderPerformancePanel(),
      )}`;
  }
}
// Every fixed text of the editor, for the translation tests.
export const EDITOR_TEXT_TABLES = Object.freeze({
  LABELS,
  HELPERS,
  CHIP_LABELS,
  CHIP_HELPERS,
  OPT,
  FC_ATTRIBUTES,
});
if (!customElements.get("atmo-weather-card-editor")) {
  customElements.define(
    "atmo-weather-card-editor",
    AtmoWeatherCardEditor,
  );
}
