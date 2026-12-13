import { test, afterEach } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { errors, makeHass, runFrames } from "./helpers/dom.js";

await import("../src/atmo-weather-card.js");
await import("../src/atmo-weather-card-editor.js");

afterEach(() => {
  document.body.replaceChildren();
  assert.deepEqual(errors.splice(0), []);
});

const FORECAST = { entity: "weather.home", forecast: "daily", attribute: "temperature" };
const CHIPS = {
  sensor: { entity: "sensor.temperature", name: "Room", icon: "mdi:home" },
  attribute: { entity: "weather.home", attribute: "humidity", sub_value_entity: "sensor.temperature" },
  forecast: { ...FORECAST, forecast_offset: 1, sub_value_attribute: "templow", sub_value_position: "beside" },
  hourly: { ...FORECAST, forecast: "hourly", icon: "weather", icon_path: "/local/icons/" },
  ring: { entity: "sensor.temperature", type: "ring", ring_min: 0, ring_max: 40, ring_thresholds: [{ value: 10, color: "red" }] },
  sunPath: { entity: "sun.sun", type: "sun_path", date_format: "%H:%M" },
  bar: { entity: "sensor.temperature", type: "bar", bar_color: "#ff0000", bar_threshold_mode: "gradient", bar_thresholds: [{ value: 10, color: "red" }] },
  custom: { entity: "sensor.time", position: "custom", position_anchor: "top-left", position_x: "pad", position_y: "16px", background: true, behind_effects: true, fancy_unit: true },
  styled: { entity: "binary_sensor.door", style: "stacked", align: "center", label_overflow: "marquee", overflow: "wrap", tap_action: { action: "toggle" }, background_color: "rgba(10,20,30,0.5)" },
};

async function mountEditor(config, hass = makeHass()) {
  const editor = document.createElement("atmo-weather-card-editor");
  const emitted = [];
  editor.addEventListener("config-changed", (event) => {
    emitted.push(event.detail.config);
    editor.setConfig(event.detail.config);
  });
  editor.hass = hass;
  editor.setConfig(config);
  document.body.append(editor);
  await editor.updateComplete;
  return { editor, emitted };
}

const settle = async (editor) => {
  await editor.updateComplete;
  await Promise.resolve();
};

function validate(config) {
  const card = document.createElement("atmo-weather-card");
  card.setConfig(config);
  document.body.append(card);
  card.hass = makeHass();
  runFrames(1);
  card.remove();
}

// scope: an optional CSS selector that limits poking to one part of the editor.
async function poke(editor, selector, act, scope) {
  const all = () => {
    const root = scope ? editor.shadowRoot.querySelector(scope) : editor.shadowRoot;
    return root ? root.querySelectorAll(selector) : [];
  };
  const count = all().length;
  for (let i = 0; i < count; i++) {
    const el = all()[i];
    if (!el) break;
    act(el);
    await settle(editor);
  }
  return count;
}

async function pokeEverything(editor, scope) {
  const p = (selector, act) => poke(editor, selector, act, scope);
  let total = 0;
  total += await p("ha-expansion-panel", (el) =>
    el.dispatchEvent(new CustomEvent("expanded-changed", { detail: { expanded: true }, bubbles: true })),
  );
  total += await p("details", (el) => {
    el.open = true;
    el.dispatchEvent(new Event("toggle"));
  });
  total += await p("ha-form", (el) =>
    el.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...el.data } }, bubbles: true })),
  );
  total += await p("input, textarea, select", (el) => {
    if (el.type === "color") el.value = "#112233";
    else if (el.type === "range") el.value = el.max || "1";
    else el.value = el.value || "12";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
  total += await p("button, [role=button], .segment, .grid-cell", (el) => el.click());
  // Switches last: "Hide" switches would hide the other controls first.
  total += await p("ha-switch", (el) => {
    el.checked = !el.checked;
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
  return total;
}

test("the editor renders nothing without hass", async () => {
  const editor = document.createElement("atmo-weather-card-editor");
  editor.setConfig({});
  document.body.append(editor);
  await editor.updateComplete;

  assert.equal(editor.shadowRoot.querySelector("ha-form"), null);
});

for (const openPanel of ["layouts", "card", "chips", "sky", "image", "cards", "performance"]) {
  test(`every control in panel ${openPanel} leaves a valid config`, async () => {
    const { editor, emitted } = await mountEditor({
      weather_entity: "weather.home",
      image_day: "/local/day.png",
      image_x: "4",
      status_entity: "binary_sensor.door",
      chip_area_background: true,
      card_stack_order: 1,
      custom_cards: [{ type: "markdown", content: "x" }, { type: "entities", entities: [] }],
      chips: Object.values(CHIPS),
    });
    editor._openPanel = openPanel;
    await settle(editor);

    // Each panel test pokes only its own panel; the others have their own test.
    const touched = await pokeEverything(editor, `ha-expansion-panel[data-panel="${openPanel}"]`);

    assert.ok(touched > 0);
    for (const config of emitted) validate(config);
  });
}

for (const [name, chip] of Object.entries(CHIPS)) {
  test(`every control of a ${name} chip leaves a valid config`, async () => {
    const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: [chip, CHIPS.sensor] });
    editor._openPanel = "chips";
    editor._expandedChip = 0;
    await settle(editor);

    for (const key of ["data", "text", "icon", "look", "position", "tap"]) {
      editor._acc_open_0 = key;
      editor._text_acc_0 = key === "text" ? "text_label" : null;
      editor.requestUpdate();
      await settle(editor);
      await poke(editor, "[data-acc-kind=text]", (el) => el.click());
      await pokeEverything(editor, ".chip-tab-body");
    }

    assert.equal(typeof editor._config, "object");
    for (const config of emitted) validate(config);
  });
}

test("emitted configs are stable when loaded again", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: Object.values(CHIPS) });
  editor._openPanel = "chips";
  await settle(editor);
  await pokeEverything(editor);

  assert.ok(emitted.length > 0);
  for (const config of emitted) assert.deepEqual(editor._cleanConfig(config), config);
});

test("chips can be moved, duplicated and removed", async () => {
  const { editor, emitted } = await mountEditor({
    weather_entity: "weather.home",
    chips: [{ entity: "sensor.temperature" }, { entity: "sensor.time" }, { entity: "sensor.moon" }],
  });
  const entities = () => emitted.at(-1).chips.map((chip) => chip.entity);

  editor._moveChip(0, 1);
  assert.deepEqual(entities(), ["sensor.time", "sensor.temperature", "sensor.moon"]);

  const before = emitted.length;
  editor._moveChip(0, -1);
  assert.equal(emitted.length, before);

  editor._duplicateChip(1);
  assert.deepEqual(entities(), ["sensor.time", "sensor.temperature", "sensor.temperature", "sensor.moon"]);
  assert.equal(editor._expandedChip, 2);

  editor._removeChip(2);
  assert.deepEqual(entities(), ["sensor.time", "sensor.temperature", "sensor.moon"]);
  assert.equal(editor._expandedChip, null);
});

test("the card style switch writes immersive and removes the default", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });

  editor._setCardStyle("immersive");
  assert.equal(emitted.at(-1).card_style, "immersive");

  editor._setCardStyle("standalone");
  assert.ok(!("card_style" in emitted.at(-1)));
});

test("a hass update re-renders once and stops when removed", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });

  editor.hass = makeHass({ weather: "rainy" });
  assert.equal(editor._hassThrottle, true);

  editor.remove();
  assert.equal(editor._hassThrottleTimer ?? null, null);
});

test("the wind display style can be picked in the editor", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", sun_entity: "sun.sun" });
  const button = (value) => editor.shadowRoot.querySelector(`button[data-field="wind_style"][data-value="${value}"]`);

  assert.ok(button("lines").classList.contains("active"));
  button("flow").click();
  await settle(editor);

  assert.equal(emitted.at(-1).wind_style, "flow");
  assert.ok(button("flow").classList.contains("active"));
  button("lines").click();
  await settle(editor);
  // The default is not saved.
  assert.ok(!("wind_style" in emitted.at(-1)));
});

test("the layout picker writes a layout and Free removes it", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "layouts";
  await settle(editor);
  const button = (value) => editor.shadowRoot.querySelector(`button[data-field="card_layout"][data-value="${value}"]`);

  assert.ok(button("").classList.contains("active"));
  for (const layout of ["standard", "compact", "wide", "home", "panel"]) {
    button(layout).click();
    await settle(editor);
    assert.equal(emitted.at(-1).card_layout, layout);
    assert.ok(button(layout).classList.contains("active"), layout);
    validate(emitted.at(-1));
  }
  button("").click();
  await settle(editor);
  assert.ok(!("card_layout" in emitted.at(-1)));
});

test("leaves can be picked as wind style and bring their density slider", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", sun_entity: "sun.sun" });
  editor._openPanel = "sky";
  await settle(editor);
  editor.shadowRoot.querySelector('button[data-field="wind_style"][data-value="leaves"]').click();
  await settle(editor);
  assert.equal(emitted.at(-1).wind_style, "leaves");
  assert.match(editor.shadowRoot.textContent, /Amount of leaves/);
  validate(emitted.at(-1));
});

test("rain and snow switches save only the changed value", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "sky";
  await settle(editor);
  const sw = (key) => editor.shadowRoot.querySelector(`ha-switch[data-key="${key}"]`);
  for (const [key, def] of [["effect_rain_splash", true], ["effect_snow_edge", true], ["effect_spill", false]]) {
    assert.equal(sw(key).checked, def, key);
    sw(key).checked = !def;
    sw(key).dispatchEvent(new Event("change", { bubbles: true }));
    await settle(editor);
    assert.equal(emitted.at(-1)[key], !def, key);
    sw(key).checked = def;
    sw(key).dispatchEvent(new Event("change", { bubbles: true }));
    await settle(editor);
    assert.ok(!(key in emitted.at(-1)), key);
  }
});

test("the precipitation sensor picker lists only rain rate sensors", async () => {
  const rate = (unit) => ({ state: "0.4", attributes: { unit_of_measurement: unit } });
  const hass = makeHass({
    states: {
      "sensor.radar_now": rate("mm/h"),
      "sensor.us_rain": rate("in/h"),
      "sensor.rain_today": rate("mm"),
      "sensor.rain_5min": rate("mm/5min"),
    },
  });
  const { editor } = await mountEditor({ weather_entity: "weather.home" }, hass);
  const form = [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) =>
    (f.schema || []).some((field) => field.name === "precipitation_entity"),
  );

  assert.ok(form, "field rendered");
  const field = form.schema.find((x) => x.name === "precipitation_entity");
  assert.deepEqual(field.selector, {
    entity: { domain: "sensor", include_entities: ["sensor.radar_now", "sensor.us_rain"] },
  });
  // It sits with your own sensors, below the weather entity.
  assert.ok(form.closest("details.own-sensors"));
  assert.equal(form.computeLabel(field), "Precipitation Sensor");
});

test("your own sensors: each picker lists only fitting sensors", async () => {
  const s = (unit, device_class) => ({ state: "1", attributes: { unit_of_measurement: unit, ...(device_class ? { device_class } : {}) } });
  const hass = makeHass({
    states: {
      "sensor.station_wind": s("km/h", "wind_speed"),
      "sensor.station_gust_mph": s("mph"),
      "sensor.station_dir": s("°", "wind_direction"),
      "sensor.station_temp": s("°C", "temperature"),
      "sensor.station_humidity": s("%", "humidity"),
      "sensor.battery": s("%", "battery"),
      "sensor.clouds": s("%"),
      "sensor.visibility": s("km", "distance"),
      "sensor.power": s("W", "power"),
    },
  });
  const { editor } = await mountEditor({ weather_entity: "weather.home" }, hass);
  const group = editor.shadowRoot.querySelector("details.own-sensors");
  // Closed when the editor opens.
  assert.equal(group.open, false);
  const form = group.querySelector("ha-form");
  // Only the sensors of this test; the test Home Assistant brings a few more.
  const list = (name) =>
    form.schema.find((x) => x.name === name).selector.entity.include_entities.filter((id) => id in hass.states && /station|battery|clouds|visibility|power/.test(id));
  assert.deepEqual(list("wind_speed_entity"), ["sensor.station_wind", "sensor.station_gust_mph"]);
  assert.deepEqual(list("wind_bearing_entity"), ["sensor.station_dir"]);
  assert.deepEqual(list("temperature_entity"), ["sensor.station_temp"]);
  assert.deepEqual(list("dew_point_entity"), ["sensor.station_temp"]);
  assert.deepEqual(list("humidity_entity"), ["sensor.station_humidity"]);
  assert.deepEqual(list("cloud_coverage_entity"), ["sensor.clouds"]);
  assert.deepEqual(list("visibility_entity"), ["sensor.visibility"]);
  // Closed too with sensors set, so a quick change elsewhere is not in the way.
  const set = await mountEditor({ weather_entity: "weather.home", wind_speed_entity: "sensor.station_wind" }, hass);
  assert.equal(set.editor.shadowRoot.querySelector("details.own-sensors").open, false);
  const rain = await mountEditor({ weather_entity: "weather.home", precipitation_entity: "sensor.rain_rate" }, hass);
  const rainGroup = rain.editor.shadowRoot.querySelector("details.own-sensors");
  assert.equal(rainGroup.open, false);
  // Opened by hand, it stays open when the config changes.
  rainGroup.open = true;
  rain.editor.setConfig({ weather_entity: "weather.home", precipitation_entity: "sensor.rain_rate", rain_density: 2 });
  await rain.editor.updateComplete;
  assert.equal(rain.editor.shadowRoot.querySelector("details.own-sensors").open, true);
});

test("your own sensors: a wind direction that reports a compass point can be picked", async () => {
  const hass = makeHass({
    states: {
      "sensor.station_dir_text": { state: "NW", attributes: {} },
      "sensor.station_status": { state: "online", attributes: {} },
      "sensor.station_gust_bft": { state: "4", attributes: { unit_of_measurement: "Beaufort" } },
    },
  });
  const { editor } = await mountEditor({ weather_entity: "weather.home" }, hass);
  const form = editor.shadowRoot.querySelector("details.own-sensors ha-form");
  const list = (name) => form.schema.find((x) => x.name === name).selector.entity.include_entities;
  assert.ok(list("wind_bearing_entity").includes("sensor.station_dir_text"));
  assert.ok(!list("wind_bearing_entity").includes("sensor.station_status"));
  assert.ok(list("wind_speed_entity").includes("sensor.station_gust_bft"));
});

test("a chosen precipitation sensor stays in the list", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home", precipitation_entity: "sensor.temperature" });
  assert.deepEqual(editor._precipitationSensors(), ["sensor.temperature"]);
});

test("effect switches save only when turned off", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "sky";
  await settle(editor);
  const sw = (key) => editor.shadowRoot.querySelector(`ha-switch[data-key="${key}"]`);
  for (const key of [
    "effect_blue_hour",
    "effect_golden_hour",
    "effect_sun_rays",
    "effect_haze",
    "effect_ground_mist",
    "effect_cloud_coverage",
    "effect_shooting_stars",
    "effect_comets",
  ]) {
    assert.equal(sw(key).checked, true, key);
    sw(key).checked = false;
    sw(key).dispatchEvent(new Event("change", { bubbles: true }));
    await settle(editor);
    assert.equal(emitted.at(-1)[key], false, key);
    sw(key).checked = true;
    sw(key).dispatchEvent(new Event("change", { bubbles: true }));
    await settle(editor);
    assert.ok(!(key in emitted.at(-1)), key);
  }
});

test("the frequency sliders follow their switches", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home", effect_comets: false });
  editor._openPanel = "sky";
  await settle(editor);
  const labels = [...editor.shadowRoot.querySelectorAll(".indent .awc-slider-label")].map((el) => el.textContent);
  assert.deepEqual(labels, ["Frequency"]);
});

test("birds and planes switch on and off on their own", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  const toggle = (which, on) =>
    editor._onFaunaToggle({ currentTarget: { dataset: { fauna: which } }, target: { checked: on } });

  toggle("birds", false);
  assert.equal(emitted.at(-1).fauna_birds, false);
  toggle("planes", false);
  assert.equal(emitted.at(-1).fauna_planes, false);
  toggle("birds", true);
  assert.ok(!("fauna_birds" in emitted.at(-1)));

  // From "no fauna at all", planes alone can be turned on.
  editor.setConfig({ weather_entity: "weather.home", perf_fauna: 0 });
  toggle("planes", true);
  assert.equal(emitted.at(-1).perf_fauna, 2);
  assert.equal(emitted.at(-1).fauna_birds, false);
  assert.ok(!("fauna_planes" in emitted.at(-1)));
});

test("a preset turns birds and planes back on", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", fauna_birds: false, fauna_planes: false });
  editor._openPanel = "performance";
  await settle(editor);
  const ultra = [...editor.shadowRoot.querySelectorAll(".grid-picker .segmented button")].find(
    (b) => b.textContent.trim() === "Ultra",
  );
  ultra.click();
  await settle(editor);
  assert.equal(emitted.at(-1).perf_mode, "ultra");
  assert.ok(!("fauna_birds" in emitted.at(-1)));
  assert.ok(!("fauna_planes" in emitted.at(-1)));
});

test("a preset writes only perf_mode and removes own values", async () => {
  const { editor, emitted } = await mountEditor({
    weather_entity: "weather.home",
    perf_fps: 60,
    fauna_bird_density: 0.7,
    perf_fauna: 1,
  });
  editor._openPanel = "performance";
  await settle(editor);
  const button = (label) =>
    [...editor.shadowRoot.querySelectorAll(".grid-picker .segmented button")].find(
      (b) => b.textContent.trim() === label,
    );
  const perfKeys = (cfg) => Object.keys(cfg).filter((k) => k !== "perf_mode" && /^(perf_|fauna_|animation_speed|bird_|star_)/.test(k));
  button("Low").click();
  await settle(editor);
  assert.equal(emitted.at(-1).perf_mode, "low");
  assert.deepEqual(perfKeys(emitted.at(-1)), []);
  // The editor still shows the preset as chosen, not as custom.
  assert.ok(button("Low").classList.contains("active"));
  button("Default").click();
  await settle(editor);
  assert.ok(!("perf_mode" in emitted.at(-1)));
  assert.deepEqual(perfKeys(emitted.at(-1)), []);
});

test("quick add puts a ready chip for the weather entity", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "chips";
  await settle(editor);
  const buttons = () => [...editor.shadowRoot.querySelectorAll(".quick-add-btn")];
  assert.equal(buttons().length, 5);
  buttons()[0].click();
  await settle(editor);
  buttons()[4].click();
  await settle(editor);
  const [temp, tomorrow] = emitted.at(-1).chips;
  assert.deepEqual(temp, { entity: "weather.home", attribute: "temperature", icon: "mdi:thermometer", name: "Temperature" });
  assert.equal(tomorrow.forecast, "daily");
  assert.equal(tomorrow.forecast_offset, 1);
  for (const config of emitted) validate(config);
});

test("a chip row shows the live value of its entity", async () => {
  const { editor } = await mountEditor({
    weather_entity: "weather.home",
    chips: [{ entity: "sensor.temperature" }, { entity: "weather.home", attribute: "humidity" }, { entity: "sensor.gone" }],
  });
  editor._openPanel = "chips";
  await settle(editor);
  const subs = [...editor.shadowRoot.querySelectorAll(".card-row-sub")].map((el) => el.textContent);
  assert.deepEqual(subs, ["21.5 °C", "80", "Entity not found"]);
});

test("the help button shows the explanation with a link to the docs", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "performance";
  await settle(editor);
  const button = editor.shadowRoot.querySelector('.help-btn[data-help="performance"]');
  assert.equal(editor.shadowRoot.querySelector(".help-box"), null);
  button.click();
  await settle(editor);
  const box = editor.shadowRoot.querySelector(".help-box");
  assert.match(box.querySelector("a").href, /#performance$/);
});

test("embedded cards use the Home Assistant card editor when it loads", async () => {
  const { editor, emitted } = await mountEditor({
    weather_entity: "weather.home",
    custom_cards: [{ type: "markdown", content: "x", custom_width: "50%" }],
  });
  // Outside Home Assistant the YAML field stays.
  editor._openPanel = "cards";
  editor._expandedCard = 0;
  editor.requestUpdate();
  await settle(editor);
  await editor._cardEditorsLoading;
  await settle(editor);
  assert.equal(editor._cardEditorsReady, false);
  assert.ok(editor.shadowRoot.querySelector(".card-row-body ha-form"));

  // With the editor available, changes keep our own size keys.
  editor._cardEditorsReady = true;
  editor.requestUpdate();
  await settle(editor);
  const cardEditor = editor.shadowRoot.querySelector("hui-card-element-editor");
  assert.deepEqual(cardEditor.value, { type: "markdown", content: "x" });
  cardEditor.dispatchEvent(new CustomEvent("config-changed", { detail: { config: { type: "markdown", content: "y" } } }));
  assert.deepEqual(emitted.at(-1).custom_cards, [{ type: "markdown", content: "y", custom_width: "50%" }]);

  // Adding a card opens Home Assistant's card picker.
  editor.shadowRoot.querySelector('ha-expansion-panel[data-panel="cards"] .add-card-btn').click();
  await settle(editor);
  const picker = editor.shadowRoot.querySelector("hui-card-picker");
  picker.dispatchEvent(new CustomEvent("config-changed", { detail: { config: { type: "entities", entities: [] } } }));
  assert.equal(emitted.at(-1).custom_cards.length, 2);
  assert.equal(editor._cardPickerOpen, false);
});

test("embedded cards can be edited when Home Assistant freezes the config", async () => {
  const cards = Object.freeze([Object.freeze({ type: "markdown", content: "x" }), Object.freeze({ type: "entities", entities: [] })]);
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", custom_cards: cards });
  editor._config = Object.freeze({ ...editor._config, custom_cards: cards });
  editor._updateCardAt(0, { type: "markdown", content: "y" });
  assert.equal(emitted.at(-1).custom_cards[0].content, "y");
  editor._config = Object.freeze({ ...editor._config, custom_cards: cards });
  editor._moveCard(0, 1);
  assert.equal(emitted.at(-1).custom_cards[0].type, "entities");
  editor._config = Object.freeze({ ...editor._config, custom_cards: cards });
  editor._removeCard(0);
  assert.equal(emitted.at(-1).custom_cards.length, 1);
});

test("sliders without a saved value show what the card uses", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  const value = async (panel, label) => {
    editor._openPanel = panel;
    editor.requestUpdate();
    await settle(editor);
    const slider = [...editor.shadowRoot.querySelectorAll(".awc-slider")].find(
      (el) => el.querySelector(".awc-slider-label").textContent.trim() === label,
    );
    return Number(slider.querySelector(".awc-slider-num").value);
  };
  assert.equal(await value("sky", "Size (px)"), 62);
  // The card sits at z-index 1 without card_stack_order.
  assert.equal(await value("card", "Layer Order"), 1);
  assert.match(readFileSync(new URL("../src/atmo-weather-styles.js", import.meta.url), "utf8"),/#card-root \{[^}]*z-index: var\(--awc-stack-order, 1\)/);
  assert.equal(await value("sky", "Star Twinkle Speed"), 0.5);
  assert.equal(await value("performance", "Animation Speed"), 1);
});

test("birds can be turned on from a low preset written in YAML", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", perf_mode: "low" });
  const toggle = (which, on) =>
    editor._onFaunaToggle({ currentTarget: { dataset: { fauna: which } }, target: { checked: on } });
  toggle("birds", true);
  assert.equal(emitted.at(-1).perf_fauna, 1);
  toggle("planes", true);
  assert.equal(emitted.at(-1).perf_fauna, 2);
});

test("effect sliders show the values of the chosen preset", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home", perf_mode: "ultra" });
  editor._openPanel = "performance";
  await settle(editor);
  const value = (label) =>
    Number(
      [...editor.shadowRoot.querySelectorAll(".awc-slider")]
        .find((el) => el.querySelector(".awc-slider-label").textContent.trim() === label)
        .querySelector(".awc-slider-num").value,
    );
  assert.equal(value("Birds per flock"), 12);
});

test("Effect Quality Off explains which effects still work", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home", perf_effects: 0 });
  editor._openPanel = "performance";
  await settle(editor);
  const notes = [...editor.shadowRoot.querySelectorAll(".info")].map((el) => el.textContent.trim());
  assert.ok(notes.some((n) => n.includes("Blue hour, golden hour and cloud amount still work")));
  assert.ok(notes.some((n) => n.includes("no shooting stars or comets")));
});

test("the image preview follows the image scale", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home", image_day: "/local/a.png", image_scale: 150 });
  editor._openPanel = "image";
  await settle(editor);
  assert.match(editor.shadowRoot.querySelector(".image-preview-img").getAttribute("style"), /height:150%/);
});

test("the fade time slider shows 1 s by default and keeps 0", async () => {
  const fadeSlider = (editor) =>
    [...editor.shadowRoot.querySelectorAll(".awc-slider")].find((s) => s.textContent.includes("Fade time"));
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", image_day: "/local/a.png" });
  editor._openPanel = "image";
  await settle(editor);
  const range = fadeSlider(editor).querySelector(".awc-slider-range");
  assert.equal(range.value, "1");
  range.value = "0";
  range.dispatchEvent(new Event("change"));
  await settle(editor);
  assert.equal(emitted.at(-1).image_transition, 0);
  // 1 s is the default, so it is not saved.
  const num = fadeSlider(editor).querySelector(".awc-slider-num");
  num.value = "1";
  num.dispatchEvent(new Event("change"));
  await settle(editor);
  assert.ok(!("image_transition" in emitted.at(-1)));
  // Without an image there is nothing to blend.
  const bare = await mountEditor({ weather_entity: "weather.home" });
  bare.editor._openPanel = "image";
  await settle(bare.editor);
  assert.equal(fadeSlider(bare.editor), undefined);
});

test("home with the bundled house offers its placement, smaller and lower than an own picture", async () => {
  const slider = (editor, label) =>
    [...editor.shadowRoot.querySelectorAll(".awc-slider")].find((s) => s.textContent.includes(label));
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", card_layout: "home" });
  editor._openPanel = "image";
  await settle(editor);
  // The preview shows the house, the sliders the values the card uses.
  assert.match(editor.shadowRoot.querySelector(".image-preview-img").getAttribute("style"), /house-day.webp/);
  assert.equal(slider(editor, "Image Scale").querySelector(".awc-slider-range").value, "55");
  assert.equal(slider(editor, "Max width").querySelector(".awc-slider-range").value, "58");
  assert.ok(slider(editor, "Fade time"));
  // Making it bigger saves the own value.
  const range = slider(editor, "Image Scale").querySelector(".awc-slider-range");
  range.value = "70";
  range.dispatchEvent(new Event("change"));
  await settle(editor);
  assert.equal(emitted.at(-1).image_scale, 70);
  // An own picture: the layout values for own pictures.
  const own = await mountEditor({ weather_entity: "weather.home", card_layout: "home", image_day: "/local/a.png" });
  own.editor._openPanel = "image";
  await settle(own.editor);
  assert.equal(slider(own.editor, "Image Scale").querySelector(".awc-slider-range").value, "70");
  // image_day: none: no picture, nothing to place.
  const none = await mountEditor({ weather_entity: "weather.home", card_layout: "home", image_day: "none" });
  none.editor._openPanel = "image";
  await settle(none.editor);
  assert.equal(slider(none.editor, "Image Scale"), undefined);
});

// Images by state: a hass whose formatEntityState names the state it is given, like Home Assistant.
const ruleHass = () => {
  const hass = makeHass({ states: { "sensor.depth": { entity_id: "sensor.depth", state: "ok", attributes: { depth: 4, friendly_name: "Depth" } } } });
  const NAMES = { rainy: "Rainy", pouring: "Pouring", on: "Wet", off: "Dry" };
  hass.formatEntityState = (entity, state = entity.state) => NAMES[state] || state;
  return hass;
};
const RULES = [
  { entity: "binary_sensor.door", image_day: "/local/open.png" },
  { entity: "weather.home", state: ["rainy", "pouring"], image_day: "/local/rain.png", image_night: "/local/rain-night.png" },
];
const ruleEvent = (value) => ({ stopPropagation() {}, detail: { value } });
const openStates = async (config) => {
  const mounted = await mountEditor({ weather_entity: "weather.home", ...config }, ruleHass());
  mounted.editor._openPanel = "image";
  mounted.editor._openSection = "image_states";
  await settle(mounted.editor);
  return mounted;
};

test("images by state have a section of their own with one row per entry", async () => {
  const { editor } = await openStates({ image_conditions: RULES });
  const panel = editor.shadowRoot.querySelector('details.section[data-section="image_states"]');
  const rows = [...panel.querySelectorAll(".card-row")].map((r) => r.querySelector(".card-row-text").textContent.replace(/\s+/g, " ").trim());
  assert.deepEqual(rows, ["Dooron, open, home or active", "HomeRainy, Pouring"]);
  assert.ok(panel.querySelectorAll(".rule-thumb.has").length === 2);
  // The state images sit in their own section, apart from the placement.
  assert.ok(!editor.shadowRoot.querySelector('details.section[data-section="image_place"] .card-row'));
  assert.ok(panel.open);
  // Open entry: previews for day and night above the image fields.
  editor._expandedImageRule = 1;
  await settle(editor);
  const pics = [...panel.querySelectorAll(".card-row.expanded .rule-images .image-thumb-pic")];
  assert.deepEqual(pics.map((p) => p.classList.contains("has")), [true, true]);
  assert.match(pics[1].getAttribute("style"), /rain-night\.png/);
});

test("adding, editing, moving and removing images by state", async () => {
  const { editor, emitted } = await openStates({ image_conditions: RULES });
  const list = () => emitted.at(-1).image_conditions;
  [...editor.shadowRoot.querySelectorAll(".add-card-btn")].find((b) => b.textContent.includes("Add image")).click();
  await settle(editor);
  assert.deepEqual(list()[2], {});
  assert.equal(editor._expandedImageRule, 2);
  // First form: entity and states. One state is saved as text, more as a list.
  editor._onImageRuleChanged(2, ruleEvent({ entity: "sensor.depth", state: [] }));
  editor._onImageRuleChanged(2, ruleEvent({ entity: "sensor.depth", attribute: "depth", state: ["4"] }));
  assert.deepEqual(list()[2], { entity: "sensor.depth", attribute: "depth", state: "4" });
  // Second form: only the images; entity, attribute and state stay.
  editor._onImageRuleChanged(2, ruleEvent({ image_day: " /local/deep.png ", image_night: "" }));
  assert.deepEqual(list()[2], { entity: "sensor.depth", attribute: "depth", state: "4", image_day: "/local/deep.png" });
  // Another entity: attribute and states of the old one go.
  editor._onImageRuleChanged(2, ruleEvent({ entity: "binary_sensor.door", attribute: "depth", state: ["4"] }));
  assert.deepEqual(list()[2], { entity: "binary_sensor.door", image_day: "/local/deep.png" });
  editor._moveImageRule(2, -1);
  assert.deepEqual(list().map((r) => r.image_day), ["/local/open.png", "/local/deep.png", "/local/rain.png"]);
  assert.equal(editor._expandedImageRule, 1);
  editor._moveImageRule(0, -1);
  assert.equal(list().length, 3);
  editor._removeImageRule(0);
  editor._removeImageRule(0);
  editor._removeImageRule(0);
  assert.ok(!("image_conditions" in emitted.at(-1)));
});

test("the state choices fit the entity", async () => {
  const { editor } = await openStates({});
  const values = (rule) => editor._imageRuleStateOptions(rule).map((o) => o.value);
  const weather = editor._imageRuleStateOptions({ entity: "weather.home", state: "my-own" });
  assert.ok(["rainy", "snowy", "sunny", "my-own"].every((v) => weather.some((o) => o.value === v)));
  assert.equal(weather.find((o) => o.value === "rainy").label, "Rainy");
  assert.deepEqual(values({ entity: "binary_sensor.door" }), ["on", "off"]);
  // With an attribute: its current value, no state names.
  assert.deepEqual(editor._imageRuleStateOptions({ entity: "sensor.depth", attribute: "depth" }), [{ value: "4", label: "4" }]);
  assert.deepEqual(values({ entity: "sensor.none" }), []);
});

test("the status entity block shows only for cards that already use it", async () => {
  const without = await openStates({});
  const panel = (e) => e.shadowRoot.querySelector('details.section[data-section="image_states"]');
  assert.ok(!panel(without.editor).textContent.includes("Status entity"));
  assert.ok(panel(without.editor).textContent.includes("No images by state yet."));
  const legacy = await openStates({ status_entity: "binary_sensor.door", status_day: "/local/open.png" });
  assert.ok(panel(legacy.editor).textContent.includes("Status entity"));
  assert.ok(panel(legacy.editor).textContent.includes("Checked before the list below."));
});

test("the card picker gets the dashboard config, or an empty one", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  assert.deepEqual(editor._lovelace(), { views: [] });
  const root = document.createElement("hui-root");
  root.lovelace = { config: { views: [{ cards: [] }] } };
  document.body.append(root);
  assert.deepEqual(editor._lovelace(), { views: [{ cards: [] }] });
  root.remove();
});

test("Home Assistant's card editors load through a stack card editor", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  let loaded = false;
  window.loadCardHelpers = async () => ({
    createCardElement: async () => {
      const el = document.createElement("div");
      el.constructor.getConfigElement = async () => {
        if (!customElements.get("hui-card-element-editor"))
          customElements.define("hui-card-element-editor", class extends HTMLElement {});
        if (!customElements.get("hui-card-picker")) customElements.define("hui-card-picker", class extends HTMLElement {});
        loaded = true;
      };
      return el;
    },
  });
  try {
    assert.equal(await editor._loadCardEditors(), true);
    assert.equal(loaded, true);
    assert.equal(editor._cardEditorsReady, true);
  } finally {
    delete window.loadCardHelpers;
    delete HTMLDivElement.getConfigElement;
  }
});

test("the panels come in a fixed order, from layouts to performance", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  const ids = [...editor.shadowRoot.querySelectorAll("ha-expansion-panel")].map((p) => p.dataset.panel);
  assert.deepEqual(ids, ["layouts", "card", "chips", "sky", "image", "cards", "performance"]);
});

test("layout tiles show the current layout with a check mark", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", card_layout: "compact" });
  editor._openPanel = "layouts";
  await settle(editor);
  const tiles = [...editor.shadowRoot.querySelectorAll(".layout-tile")];
  assert.deepEqual(tiles.map((t) => t.dataset.value), ["standard", "compact", "wide", "home", "panel", ""]);
  const active = tiles.filter((t) => t.classList.contains("active"));
  assert.equal(active.length, 1);
  assert.equal(active[0].dataset.value, "compact");
  assert.equal(active[0].getAttribute("aria-checked"), "true");
  assert.ok(active[0].querySelector(".layout-check"));
  assert.ok(tiles.every((t) => t.querySelector("svg") && t.querySelector(".layout-desc").textContent.trim()));
  tiles[2].click();
  await settle(editor);
  assert.equal(emitted.at(-1).card_layout, "wide");
});

test("only one section is open at a time, and it stays open on re-render", async () => {
  const { editor } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "sky";
  await settle(editor);
  const section = (id) => editor.shadowRoot.querySelector(`details.section[data-section="${id}"]`);
  const ids = [...editor.shadowRoot.querySelectorAll('ha-expansion-panel[data-panel="sky"] details.section')].map((d) => d.dataset.section);
  assert.deepEqual(ids, ["sun_moon", "light", "wind", "precip", "night", "fauna", "seasons"]);
  assert.ok(ids.every((id) => !section(id).open));

  section("wind").open = true;
  section("wind").dispatchEvent(new Event("toggle"));
  await settle(editor);
  assert.equal(editor._openSection, "wind");
  section("night").open = true;
  section("night").dispatchEvent(new Event("toggle"));
  await settle(editor);
  assert.ok(section("night").open);
  assert.ok(!section("wind").open);
  // The closed one reports its toggle late; the open one stays.
  section("wind").dispatchEvent(new Event("toggle"));
  await settle(editor);
  assert.equal(editor._openSection, "night");
  editor.requestUpdate();
  await settle(editor);
  assert.ok(section("night").open);
  section("night").open = false;
  section("night").dispatchEvent(new Event("toggle"));
  await settle(editor);
  assert.equal(editor._openSection, null);
});

test("a chip showing a point in time offers a date format instead of a unit", async () => {
  const hass = makeHass();
  hass.states["sun.sun"].attributes.next_rising = new Date().toISOString();
  const { editor, emitted } = await mountEditor(
    { weather_entity: "weather.home", chips: [{ entity: "sun.sun", attribute: "next_rising" }, { entity: "sensor.temperature" }, { ...FORECAST, forecast_offset: 1 }] },
    hass,
  );
  editor._openPanel = "chips";
  const names = async (idx) => {
    editor._expandedChip = idx;
    editor[`_acc_open_${idx}`] = "text";
    editor[`_text_acc_${idx}`] = "text_value";
    await settle(editor);
    const forms = [...editor.shadowRoot.querySelectorAll("ha-form")].flatMap((f) => (f.schema || []).map((s) => s.name));
    return forms;
  };
  assert.ok((await names(0)).includes("date_format"));
  assert.ok(!(await names(0)).includes("unit_format"));
  assert.ok((await names(1)).includes("unit_format"));
  assert.ok(!(await names(1)).includes("date_format"));
  // A forecast chip offers it for its day label.
  editor._expandedChip = 2;
  editor._acc_open_2 = "text";
  editor._text_acc_2 = "text_label";
  await settle(editor);
  const form = [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => (f.schema || []).some((s) => s.name === "date_format"));
  assert.ok(form);
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, date_format: "%a %-d." } }, bubbles: true }));
  await settle(editor);
  assert.equal(emitted.at(-1).chips[2].date_format, "%a %-d.");
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, date_format: "" } }, bubbles: true }));
  await settle(editor);
  assert.ok(!("date_format" in emitted.at(-1).chips[2]));
  validate(emitted.at(-1));
});

test("the chip type offers Sun path for sun entities and leaves no gauge keys behind", async () => {
  const typeButtons = (editor) => [...editor.shadowRoot.querySelectorAll(".chip-tab-body .segmented[aria-label='Chip type'] button")].map((b) => b.textContent.trim());
  let { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: [{ entity: "sun.sun", type: "ring", ring_min: 0, ring_max: 10 }] });
  editor._openPanel = "chips";
  editor._expandedChip = 0;
  editor._acc_open_0 = "look";
  await settle(editor);
  assert.ok(typeButtons(editor).includes("Sun path"));
  [...editor.shadowRoot.querySelectorAll(".chip-tab-body .segmented[aria-label='Chip type'] button")].find((b) => b.textContent.trim() === "Sun path").click();
  await settle(editor);
  const chip = emitted.at(-1).chips[0];
  assert.equal(chip.type, "sun_path");
  assert.deepEqual(Object.keys(chip).filter((k) => k.startsWith("sun_path_")), []);
  document.body.replaceChildren();
  ({ editor } = await mountEditor({ weather_entity: "weather.home", chips: [{ entity: "sensor.temperature" }] }));
  editor._openPanel = "chips";
  editor._expandedChip = 0;
  editor._acc_open_0 = "look";
  await settle(editor);
  assert.deepEqual(typeButtons(editor), ["Default", "Ring", "Bar"]);
});

test("the visibility tab writes Home Assistant conditions for a chip", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: [{ entity: "sensor.temperature" }] });
  editor._openPanel = "chips";
  editor._expandedChip = 0;
  editor._acc_open_0 = "visibility";
  await settle(editor);
  const visForm = () => [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => (f.schema || []).some((s) => s.name === "condition"));
  const send = async (value) => {
    const form = visForm();
    form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, ...value } }, bubbles: true }));
    await settle(editor);
    return emitted.at(-1).chips[0].visibility;
  };
  assert.equal(visForm(), undefined);
  const add = [...editor.shadowRoot.querySelectorAll(".add-card-btn")].find((b) => b.textContent.includes("Add condition"));
  add.click();
  await settle(editor);
  // A new condition starts on the chip's own entity.
  assert.deepEqual(emitted.at(-1).chips[0].visibility, [{ condition: "state", entity: "sensor.temperature" }]);
  assert.deepEqual(await send({ state: ["21.5"] }), [{ condition: "state", entity: "sensor.temperature", state: "21.5" }]);
  assert.deepEqual(await send({ match: "not", state: ["1", "2"] }), [{ condition: "state", entity: "sensor.temperature", state_not: ["1", "2"] }]);
  // Another type starts empty.
  assert.deepEqual(await send({ condition: "numeric_state" }), [{ condition: "numeric_state" }]);
  assert.deepEqual(await send({ entity: "sensor.temperature", above: 3, below: "" }), [{ condition: "numeric_state", entity: "sensor.temperature", above: 3 }]);
  await send({ condition: "screen" });
  assert.deepEqual(await send({ screens: ["mobile", "wide"] }), [{ condition: "screen", media_query: "(max-width: 767px), (min-width: 1280px)" }]);
  assert.deepEqual(visForm().data.screens, ["mobile", "wide"]);
  assert.deepEqual(await send({ media_query: "(orientation: portrait)" }), [{ condition: "screen", media_query: "(orientation: portrait)" }]);
  await send({ condition: "time" });
  assert.deepEqual(await send({ after: "08:00:00", before: "18:30:00", weekdays: ["sat", "mon"] }), [{ condition: "time", after: "08:00", before: "18:30", weekdays: ["mon", "sat"] }]);
  await send({ condition: "user" });
  assert.deepEqual(await send({ users: ["u1"] }), [{ condition: "user", users: ["u1"] }]);
  validate(emitted.at(-1));
  // Removing the last condition removes the key.
  editor.shadowRoot.querySelector(".vis-cond-head .clear-btn").click();
  await settle(editor);
  assert.ok(!("visibility" in emitted.at(-1).chips[0]));
});

test("an and/or/not group stays as it is and points to YAML", async () => {
  const group = { condition: "or", conditions: [{ condition: "user", users: ["u1"] }] };
  const { editor } = await mountEditor({ weather_entity: "weather.home", chips: [{ entity: "sensor.temperature", visibility: [group] }] });
  editor._openPanel = "chips";
  editor._expandedChip = 0;
  editor._acc_open_0 = "visibility";
  await settle(editor);
  assert.ok(editor.shadowRoot.textContent.includes("YAML editor"));
  assert.ok(editor.shadowRoot.querySelector(".vis-status"));
});

test("own CSS sits in the card panel and writes the css option", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home" });
  editor._openPanel = "card";
  editor._openSection = "css";
  await settle(editor);
  const form = [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => (f.schema || []).some((s) => s.name === "css"));
  assert.ok(form);
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, css: ".chip { color: red; }" } }, bubbles: true }));
  await settle(editor);
  assert.equal(emitted.at(-1).css, ".chip { color: red; }");
  validate(emitted.at(-1));
});

test("the temperature curve is picked in the chips panel, its height only with a curve", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: [{ ...FORECAST, forecast_offset: 1 }], forecast_curve: "line", forecast_curve_height: 60 });
  editor._openPanel = "chips";
  await settle(editor);
  const form = [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => (f.schema || []).some((s) => s.name === "forecast_curve"));
  assert.ok(form);
  assert.deepEqual(form.schema[0].selector.select.options.map((o) => o.value), ["off", "line", "soft", "band", "color"]);
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, forecast_curve: "color" } }, bubbles: true }));
  await settle(editor);
  assert.equal(emitted.at(-1).forecast_curve, "color");
  assert.equal(emitted.at(-1).forecast_curve_height, 60);
  validate(emitted.at(-1));
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, forecast_curve: "" } }, bubbles: true }));
  await settle(editor);
  // Without a curve its height goes too.
  assert.ok(!("forecast_curve" in emitted.at(-1)));
  assert.ok(!("forecast_curve_height" in emitted.at(-1)));
});

test("a chip moves between the two chip areas and free positioning", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chips: [{ entity: "sensor.temperature" }, { entity: "weather.home", attribute: "humidity" }] });
  editor._openPanel = "chips";
  editor._expandedChip = 0;
  editor._acc_open_0 = "position";
  await settle(editor);
  const pick = async (place) => {
    editor.shadowRoot.querySelector(`[data-place="${place}"]`).click();
    await settle(editor);
    return emitted.at(-1).chips[0];
  };
  // Without a second area the list shows the grid icon, and a button adds the area.
  assert.ok(editor.shadowRoot.querySelector(".add-area-two"));
  assert.ok(!editor.shadowRoot.querySelector(".chip-badge-area"));
  assert.deepEqual(await pick("2"), { entity: "sensor.temperature", area: 2 });
  assert.deepEqual([...editor.shadowRoot.querySelectorAll(".chip-badge-area")].map((b) => b.textContent.trim()), ["2", "1"]);
  assert.ok(!editor.shadowRoot.querySelector(".add-area-two"));
  const free = await pick("free");
  assert.equal(free.position, "custom");
  assert.ok(!("area" in free));
  assert.deepEqual(await pick("1"), { entity: "sensor.temperature" });
  validate(emitted.at(-1));
});

test("the second chip area has its own place, layout, style and background", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", chip_area_background: true, chips: [{ entity: "sensor.temperature", area: 2 }] });
  editor._openPanel = "chips";
  await settle(editor);
  const area = () => emitted.at(-1).chip_area_2;
  const cell = editor.shadowRoot.querySelector('.area-two-grid [data-value="bottom-right"]');
  cell.click();
  await settle(editor);
  assert.deepEqual(area(), { position: "bottom-right" });
  editor.shadowRoot.querySelector('.area-two-layout [data-value="grid"]').click();
  await settle(editor);
  const cols = editor.shadowRoot.querySelector('[data-area-key="columns"]');
  cols.value = "5";
  cols.dispatchEvent(new Event("change"));
  await settle(editor);
  editor.shadowRoot.querySelector('.area-two-style [data-value="vertical"]').click();
  await settle(editor);
  editor.shadowRoot.querySelector('.area-two-bg [data-value="contrast"]').click();
  await settle(editor);
  assert.deepEqual(area(), { position: "bottom-right", layout: "grid", columns: 5, style: "vertical", background: true, background_style: "contrast" });
  editor.shadowRoot.querySelector('.area-two-bg [data-value="off"]').click();
  await settle(editor);
  assert.ok(!("background" in area()));
  validate(emitted.at(-1));
  // Removing the area puts its chips back into the first one.
  editor.shadowRoot.querySelector(".remove-area-two").click();
  await settle(editor);
  assert.ok(!("chip_area_2" in emitted.at(-1)));
  assert.deepEqual(emitted.at(-1).chips, [{ entity: "sensor.temperature" }]);
});

test("the editor shows a layout's values grey and saves only your own", async () => {
  const { editor, emitted } = await mountEditor({ weather_entity: "weather.home", card_layout: "panel" });
  editor._openPanel = "chips";
  await settle(editor);
  // Shown: the layout's grid with two columns, marked as coming from the layout.
  assert.equal(editor._formData.chip_area_layout, "grid");
  const gridBtn = editor.shadowRoot.querySelector('button[data-field="chip_area_layout"][data-value="grid"]');
  assert.ok(gridBtn.classList.contains("active"));
  assert.ok(gridBtn.classList.contains("from-layout"));
  // The layout's second area shows as well, grey.
  assert.ok(editor.shadowRoot.querySelector(".from-layout-area"));
  // A form that sends all its values back saves only the changed one.
  const form = [...editor.shadowRoot.querySelectorAll("ha-form")].find((f) => (f.schema || []).some((s) => s.name === "forecast_curve"));
  assert.equal(form.data.forecast_curve, "soft");
  assert.match(editor._computeHelper({ name: "forecast_curve" }), /From the layout/);
  form.dispatchEvent(new CustomEvent("value-changed", { detail: { value: { ...form.data, forecast_curve: "line" } }, bubbles: true }));
  await settle(editor);
  const saved = emitted.at(-1);
  assert.equal(saved.forecast_curve, "line");
  for (const k of ["chip_area_layout", "chip_area_columns", "card_height", "chip_area_2", "chip_style"]) assert.ok(!(k in saved), k);
  // Your own value is no longer grey.
  assert.ok(!editor._fromLayout("forecast_curve"));
  // A change to the layout's second area keeps the rest of it.
  editor.shadowRoot.querySelector('.area-two-style [data-value="inline"]').click();
  await settle(editor);
  assert.deepEqual(emitted.at(-1).chip_area_2, { position: "bottom-left", layout: "grid", columns: 5, width: "100%", gap: "4px", style: "inline" });
  validate(emitted.at(-1));
});
