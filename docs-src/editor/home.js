// The home the editor runs in: weather, sun, sensors and a few devices, with
// everything the card and the editor ask Home Assistant for.
const EN = 0, DE = 1;
export const CONDITIONS = {
  sunny: ["Sunny", "Sonnig"], partlycloudy: ["Partly cloudy", "Teilweise bewölkt"], cloudy: ["Cloudy", "Bewölkt"], fog: ["Fog", "Nebel"],
  windy: ["Windy", "Windig"], rainy: ["Rainy", "Regnerisch"], pouring: ["Pouring", "Strömend"], "lightning-rainy": ["Thunderstorm", "Gewitter"],
  lightning: ["Lightning", "Blitze"], hail: ["Hail", "Hagel"], snowy: ["Snowy", "Verschneit"], "snowy-rainy": ["Sleet", "Schneeregen"],
  "clear-night": ["Clear night", "Klare Nacht"],
};
const STATES = {
  above_horizon: ["Above horizon", "Über dem Horizont"], below_horizon: ["Below horizon", "Unter dem Horizont"], waxing_gibbous: ["Waxing gibbous", "Zunehmender Mond"],
  home: ["Home", "Zuhause"], not_home: ["Away", "Abwesend"], on: ["On", "An"], off: ["Off", "Aus"],
};
const DOOR = { on: ["Open", "Offen"], off: ["Closed", "Geschlossen"] };
const ATTRIBUTES = {
  temperature: ["Temperature", "Temperatur"], apparent_temperature: ["Apparent temperature", "Gefühlte Temperatur"], humidity: ["Humidity", "Luftfeuchtigkeit"],
  dew_point: ["Dew point", "Taupunkt"], cloud_coverage: ["Cloud coverage", "Bewölkung"], visibility: ["Visibility", "Sichtweite"], pressure: ["Air pressure", "Luftdruck"],
  uv_index: ["UV index", "UV-Index"], wind_speed: ["Wind speed", "Windgeschwindigkeit"], wind_gust_speed: ["Wind gust speed", "Böengeschwindigkeit"],
  wind_bearing: ["Wind bearing", "Windrichtung"], elevation: ["Elevation", "Höhe"], azimuth: ["Azimuth", "Azimut"], rising: ["Rising", "Aufgehend"],
  next_rising: ["Next rising", "Nächster Aufgang"], next_setting: ["Next setting", "Nächster Untergang"], brightness: ["Brightness", "Helligkeit"],
};
const UNITS = { temperature: "°C", apparent_temperature: "°C", templow: "°C", dew_point: "°C", humidity: "%", cloud_coverage: "%", precipitation_probability: "%",
  wind_speed: "km/h", wind_gust_speed: "km/h", pressure: "hPa", visibility: "km", precipitation: "mm" };
// What the instruments show in each weather.
const READINGS = {
  //                  temp feels hum  dew  cloud vis  rain wind gust  hPa   uv
  sunny:             [22,  22,   48,  10,  5,    30,  0,   9,   16,   1022, 6],
  partlycloudy:      [18,  18,   58,  10,  40,   25,  0,   14,  24,   1018, 4],
  cloudy:            [14,  13,   70,  9,   90,   18,  0,   16,  28,   1012, 2],
  fog:               [6,   5,    98,  5.6, 80,   0.6, 0,   3,   6,    1020, 1],
  windy:             [13,  10,   62,  6,   55,   22,  0,   52,  78,   1004, 2],
  rainy:             [11,  9,    88,  9,   95,   9,   1.8, 20,  34,   1006, 1],
  pouring:           [10,  7,    95,  9,   100,  4,   9,   28,  46,   1001, 1],
  "lightning-rainy": [17,  17,   90,  15,  100,  6,   6,   35,  62,   999,  1],
  lightning:         [21,  22,   72,  16,  90,   14,  0,   26,  48,   1002, 1],
  hail:              [7,   4,    90,  5,   100,  5,   5,   30,  55,   1000, 1],
  snowy:             [-4,  -8,   92,  -5,  100,  3,   1.2, 14,  25,   1008, 1],
  "snowy-rainy":     [1,   -3,   94,  0,   100,  5,   2,   18,  32,   1005, 1],
};
// A standard day: sunrise 06:00, noon 12:00, sunset 18:00.
const DAY = { rise: 360, set: 1080, peak: 55, depth: 35 };
export const elevationAt = (m) => {
  if (m >= DAY.rise && m <= DAY.set) return DAY.peak * Math.sin((Math.PI * (m - DAY.rise)) / (DAY.set - DAY.rise));
  return -DAY.depth * Math.sin((Math.PI * ((m - DAY.set + 1440) % 1440)) / (1440 - (DAY.set - DAY.rise)));
};
export const isNight = (m) => elevationAt(m) < -0.833;

function forecast(type) {
  const hourly = type === "hourly";
  const step = hourly ? 3600e3 : 86400e3;
  // Hourly entries come on the full hour.
  const start = hourly ? Math.floor(Date.now() / step) * step : Date.now();
  const days = ["partlycloudy", "rainy", "sunny", "cloudy", "snowy", "sunny", "lightning-rainy"];
  return Array.from({ length: hourly ? 24 : 7 }, (_, i) => {
    const at = new Date(start + i * step);
    let condition = days[i % 7];
    if (hourly && condition === "sunny" && isNight(at.getHours() * 60 + at.getMinutes())) condition = "clear-night";
    return { datetime: at.toISOString(), condition, temperature: 14 + ((i * 3) % 7), ...(hourly ? {} : { templow: 6 + (i % 4) }), humidity: 60 + (i % 5) * 4,
      precipitation: [0.2, 4.1, 0, 0.4, 3, 0, 7.5][i % 7], precipitation_probability: [20, 70, 5, 40, 80, 10, 60][i % 7], wind_speed: 10 + ((i * 5) % 22), wind_bearing: (220 + i * 15) % 360, uv_index: [4, 1, 6, 2, 1, 5, 2][i % 7] };
  });
}

const subscriptions = new Set();
const send = (sub) => subscriptions.has(sub) && sub.callback({ type: sub.type, forecast: forecast(sub.type) });
// A new forecast arrives when the time moves on.
export const refreshForecasts = () => subscriptions.forEach(send);
const connection = {
  subscribeMessage: async (callback, message) => {
    const sub = { callback, type: message.forecast_type };
    subscriptions.add(sub);
    setTimeout(() => send(sub), 0);
    return () => subscriptions.delete(sub);
  },
};

export function buildHass({ condition, minutes, language, dark, doorOpen }) {
  const lang = language === "de" ? DE : EN;
  const night = isNight(minutes);
  const height = Math.round(elevationAt(minutes) * 10) / 10;
  const now = Date.now();
  const next = (m) => new Date(now + ((m > minutes ? m : m + 1440) - minutes) * 60e3).toISOString();
  const [temp, feels, humidity, dew, cloud, visibility, rain, wind, gust, pressure, uv] = READINGS[condition];
  const cooler = night ? -5 : 0;
  const shown = condition === "sunny" && night ? "clear-night" : condition;
  const states = {};
  const add = (id, state, name, attributes = {}) => {
    const at = new Date(now - 240e3).toISOString();
    states[id] = { entity_id: id, state: String(state), last_changed: at, last_updated: at, attributes: { ...attributes, friendly_name: name[lang] } };
  };
  const sensor = (id, state, name, unit, device_class) =>
    add(`sensor.${id}`, state, name, { state_class: "measurement", ...(unit && { unit_of_measurement: unit }), ...(device_class && { device_class }) });
  add("weather.home", shown, ["Home", "Zuhause"], {
    temperature: temp + cooler, apparent_temperature: feels + cooler, dew_point: Math.min(dew, temp + cooler), humidity, cloud_coverage: cloud, visibility, pressure, uv_index: night ? 0 : uv,
    wind_speed: wind, wind_gust_speed: gust, wind_bearing: 250,
    temperature_unit: "°C", wind_speed_unit: "km/h", pressure_unit: "hPa", visibility_unit: "km", precipitation_unit: "mm", supported_features: 3,
  });
  add("weather.cabin", "snowy", ["Mountain cabin", "Berghütte"], {
    temperature: -7, humidity: 88, pressure: 1009, wind_speed: 22, wind_bearing: 320, temperature_unit: "°C", wind_speed_unit: "km/h", pressure_unit: "hPa", visibility_unit: "km", precipitation_unit: "mm", supported_features: 3,
  });
  add("sun.sun", night ? "below_horizon" : "above_horizon", ["Sun", "Sonne"], {
    elevation: height, azimuth: Math.round((minutes / 1440) * 360), rising: minutes < 720, next_rising: next(DAY.rise), next_setting: next(DAY.set),
  });
  add("sensor.moon_phase", "waxing_gibbous", ["Moon phase", "Mondphase"], { device_class: "enum", icon: "mdi:moon-waxing-gibbous" });
  sensor("outdoor_temperature", temp + cooler + 0.4, ["Outdoor temperature", "Außentemperatur"], "°C", "temperature");
  sensor("outdoor_humidity", humidity, ["Outdoor humidity", "Außenluftfeuchte"], "%", "humidity");
  sensor("dew_point", Math.min(dew, temp + cooler), ["Dew point", "Taupunkt"], "°C", "temperature");
  sensor("wind_speed", wind, ["Wind speed", "Windgeschwindigkeit"], "km/h", "wind_speed");
  sensor("wind_direction", 250, ["Wind direction", "Windrichtung"], "°", "wind_direction");
  sensor("rain_rate", rain, ["Rain rate", "Regenrate"], "mm/h", "precipitation_intensity");
  sensor("cloud_cover", cloud, ["Cloud cover", "Wolkendecke"], "%");
  sensor("visibility", visibility, ["Visibility", "Sichtweite"], "km", "distance");
  sensor("living_room_temperature", 21.4, ["Living room", "Wohnzimmer"], "°C", "temperature");
  sensor("bedroom_temperature", 18.6, ["Bedroom", "Schlafzimmer"], "°C", "temperature");
  sensor("living_room_humidity", 47, ["Living room humidity", "Luftfeuchte Wohnzimmer"], "%", "humidity");
  sensor("pm25", 8, ["Fine dust", "Feinstaub"], "µg/m³", "pm25");
  sensor("solar_power", height > 0 ? Math.round(68 * height * (1 - cloud / 130)) : 0, ["Solar power", "Solarleistung"], "W", "power");
  sensor("home_battery", 76, ["Home battery", "Hausspeicher"], "%", "battery");
  add("binary_sensor.front_door", doorOpen ? "on" : "off", ["Front door", "Haustür"], { device_class: "door" });
  add("light.living_room", height < 2 ? "on" : "off", ["Living room light", "Wohnzimmerlicht"], height < 2 ? { brightness: 180 } : {});
  add("person.anna", "home", ["Anna", "Anna"]);
  add("person.ben", "not_home", ["Ben", "Ben"]);

  const number = (v, unit) => {
    const text = typeof v === "number" || (v !== "" && !Number.isNaN(Number(v))) ? Number(v).toLocaleString(language, { useGrouping: false }) : String(v);
    return unit ? `${text}${unit === "%" && lang === EN ? "" : " "}${unit}` : text;
  };
  const stateText = (st, state = st.state) => {
    const words = (st.attributes.device_class === "door" && DOOR[state]) || CONDITIONS[state] || STATES[state];
    return words ? words[lang] : number(state, st.attributes.unit_of_measurement);
  };
  return {
    states, language, connection, connected: true, user: { id: "demo", name: "Demo", is_admin: true, is_owner: true },
    locale: { language, time_format: "24", number_format: "language", first_weekday: "monday" },
    themes: { darkMode: dark, themes: {}, theme: "default" }, selectedTheme: { dark },
    config: { latitude: 52.15, longitude: 7.32, time_zone: Intl.DateTimeFormat().resolvedOptions().timeZone, state: "RUNNING",
      unit_system: { temperature: "°C", wind_speed: "km/h", length: "km", pressure: "hPa", accumulated_precipitation: "mm" } },
    localize: (key) => CONDITIONS[/^component\.weather\.entity_component\._\.state\.(.+)$/.exec(key)?.[1]]?.[lang] || "",
    formatEntityState: stateText,
    formatEntityAttributeName: (_, a) => ATTRIBUTES[a]?.[lang] || (a[0].toUpperCase() + a.slice(1)).replace(/_/g, " "),
    formatEntityAttributeValue: (st, a, value = st.attributes[a]) => (value === undefined || value === null ? "" : number(value, UNITS[a])),
    callWS: async ({ type }) => (type === "config/auth/list" ? [{ id: "demo", name: "Demo", is_active: true }, { id: "anna", name: "Anna", is_active: true }] : {}),
    callApi: async () => [], callService: async () => ({}),
  };
}
