// Translations. Keys are the English texts; a missing entry falls back to
// English, so there never is an empty label.

// The few words the card itself shows. The editor brings hundreds more
// (atmo-weather-i18n-strings.js) and adds them with addTranslations(), so a
// dashboard does not load them.
const TRANSLATIONS = {
  de: {
    Night: "Nacht",
    Daylight: "Tageslicht",
    Humidity: "Luftfeuchte",
    Wind: "Wind",
    Pressure: "Luftdruck",
    "UV index": "UV-Index",
    Rain: "Regen",
    Sunset: "Sonnenuntergang",
  },
};
// rows: [English, German]
export function addTranslations(rows) {
  Object.assign(TRANSLATIONS.de, Object.fromEntries(rows));
}

export const EDITOR_LANGUAGES = Object.freeze(["en", "de"]);

// Picks the editor language from Home Assistant ("de-CH" -> "de").
export function editorLanguage(hass) {
  const raw =
    (hass && ((hass.locale && hass.locale.language) || hass.language)) || "en";
  const base = String(raw).toLowerCase().split(/[-_]/)[0];
  return EDITOR_LANGUAGES.includes(base) ? base : "en";
}

// Tests collect every requested text here to check the translations.
export const textRecorder = { texts: null };

// Returns t(text, vars) for one language. {name} placeholders are filled from vars.
export function makeTranslator(lang) {
  const table = TRANSLATIONS[lang] || null;
  return (text, vars) => {
    if (textRecorder.texts && text) textRecorder.texts.add(text);
    let out = (table && table[text]) || text;
    if (vars) {
      for (const [k, v] of Object.entries(vars))
        out = out.split(`{${k}}`).join(String(v));
    }
    return out;
  };
}
