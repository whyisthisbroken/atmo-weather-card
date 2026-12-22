// Faults found by comparing the card with its version 2026.12 side by side.
import { afterEach, test } from "node:test";
import assert from "node:assert/strict";
import { errors, makeHass, mountCard, runFrames } from "./helpers/dom.js";

await import("../src/atmo-weather-card.js");
await import("../src/atmo-weather-card-editor.js");

afterEach(() => {
  document.body.replaceChildren();
  assert.deepEqual(errors.splice(0), []);
});

const forecast = (length = 6) =>
  Array.from({ length }, (_, i) => ({
    datetime: new Date(Date.now() + (i + 1) * 3600e3).toISOString(),
    condition: "rainy",
    temperature: 10 + i,
    wind_gust_speed: 30,
  }));
const withForecast = (hass, entries, counter = { open: 0 }) => {
  hass.connection.subscribeMessage = async (send) => {
    counter.open++;
    send({ forecast: entries });
    return () => counter.open--;
  };
  return hass;
};
const settle = () => new Promise((resolve) => setTimeout(resolve, 0));
const chip = (card, i = 0) => card.shadowRoot.querySelectorAll(".chip")[i];
const openEditor = async (config, state = {}) => {
  const editor = document.createElement("atmo-weather-card-editor");
  const saved = [];
  editor.addEventListener("config-changed", (e) => saved.push(e.detail.config));
  editor.hass = makeHass();
  editor.setConfig({ weather_entity: "weather.home", sun_entity: "sun.sun", ...config });
  document.body.append(editor);
  Object.assign(editor, state);
  editor.requestUpdate();
  await editor.updateComplete;
  return { editor, saved };
};

test("a gauge reads the value, not its text in the user's language", () => {
  // "1.234,5 W" in German: read as text the bar stood at 1.234.
  const hass = makeHass({ language: "de" });
  hass.states["sensor.power"] = { entity_id: "sensor.power", state: "1234.5", attributes: { unit_of_measurement: "W" } };
  hass.formatEntityState = (entity) => `${new Intl.NumberFormat("de").format(entity.state)} W`;
  const card = mountCard({ chips: [{ entity: "sensor.power", type: "bar", bar_max: 2469 }] }, hass);
  runFrames(2);
  assert.equal(card.shadowRoot.querySelector(".chip-bar-fill").style.getPropertyValue("--awc-bar-scale"), "0.5000");
});

test("a gauge with an entity of its own follows that entity", () => {
  const card = mountCard({ chips: [{ entity: "binary_sensor.door", type: "bar", gauge_entity: "sensor.temperature" }] });
  runFrames(2);
  const next = makeHass();
  next.states = { ...card._hass.states, "sensor.temperature": { ...card._hass.states["sensor.temperature"], state: "80" } };
  card.hass = next;
  runFrames(2);
  assert.equal(card.shadowRoot.querySelector(".chip-bar-fill").style.getPropertyValue("--awc-bar-scale"), "0.8000");
});

test("a gauge keeps its value when the row is drawn twice within one frame", () => {
  const config = { chips: [{ entity: "sensor.temperature", type: "bar" }, { entity: "binary_sensor.door" }] };
  const card = mountCard(config);
  const door = (state) => {
    const hass = makeHass();
    hass.states = { ...card._hass.states, "binary_sensor.door": { ...card._hass.states["binary_sensor.door"], state } };
    card.hass = hass;
  };
  card.setConfig({ weather_entity: "weather.home", chips: [{ ...config.chips[0], bar_max: 43 }, config.chips[1]] });
  door("off");
  runFrames(2);
  assert.equal(card.shadowRoot.querySelector(".chip-bar-fill").style.getPropertyValue("--awc-bar-scale"), "0.5000");
});

test("unit_format replaces the degree sign of a turning wind icon", () => {
  const card = mountCard({
    chips: [{ entity: "weather.home", attribute: "wind_bearing", bearing_icon: "arrow", unit_format: "°" }],
  });
  assert.equal(chip(card).querySelector(".chip-val").textContent.trim(), "90°");
});

test("a forecast of wind gusts has its unit", async () => {
  const chips = [{ entity: "weather.home", forecast: "hourly", attribute: "wind_gust_speed" }];
  const card = mountCard({ chips }, withForecast(makeHass(), forecast()));
  await settle();
  assert.equal(chip(card).querySelector(".chip-val").textContent.trim(), "30 km/h");
});

test("changing the config while a forecast is on its way subscribes once", async () => {
  const counter = { open: 0 };
  const chips = [{ entity: "weather.home", forecast: "hourly", attribute: "temperature" }];
  const card = mountCard({ chips }, withForecast(makeHass(), forecast(), counter));
  for (const padding of ["1px", "2px", "3px"]) card.setConfig({ weather_entity: "weather.home", card_padding: padding, chips });
  await settle();
  assert.equal(counter.open, 1);
  card.remove();
  await settle();
  assert.equal(counter.open, 0);
});

test("an emptied card_padding does not leave the old distance behind", () => {
  const card = mountCard({ card_padding: "30px" });
  const { style } = card.shadowRoot.querySelector("#card-root");
  assert.equal(style.getPropertyValue("--_awc-pad-h"), "30px");
  card.setConfig({ weather_entity: "weather.home" });
  assert.equal(style.getPropertyValue("--_awc-pad-h"), "");
});

test("wrong values in the YAML fall back instead of breaking the card", () => {
  for (const wrong of [
    { celestial_alignment: true },
    { celestial_position: 5 },
    { card_filter_clouds: true, card_filter_sun: 1 },
    { card_style: false },
    { chip_area_position: " " },
    { chip_area_position: "somewhere else" },
  ]) {
    const card = mountCard({ ...wrong, chips: [{ entity: "sensor.temperature" }] });
    runFrames(3);
    assert.ok(chip(card), JSON.stringify(wrong));
    assert.match(card.shadowRoot.querySelector("#chips-row").className, /\bpos-bottom-left\b/);
  }
});

// Home Assistant writes the attributes of a weather entity with their unit.
const likeHomeAssistant = (hass) => {
  const units = { humidity: " %", temperature: " °C", dew_point: " °C", pressure: " hPa" };
  hass.formatEntityAttributeValue = (entity, name) =>
    `${new Intl.NumberFormat("de").format(entity.attributes[name])}${units[name] || ""}`;
  return hass;
};
const values = (card) => [...card.shadowRoot.querySelectorAll(".chip-val")].map((el) => el.textContent.trim());

test("value_precision keeps the unit of a weather value", () => {
  const hass = likeHomeAssistant(makeHass({ language: "de" }));
  Object.assign(hass.states["weather.home"].attributes, { humidity: 65.4, dew_point: 9.26, pressure: 1013.25, uv_index: 3 });
  const shown = [["humidity", 0], ["dew_point", 1], ["pressure", 1], ["uv_index", 1], ["humidity", "auto"]];
  const chips = shown.map(([attribute, value_precision]) => ({ entity: "weather.home", attribute, value_precision }));
  chips.push({ entity: "weather.home", attribute: "humidity", value_precision: 0, unit_format: "rel." });
  const card = mountCard({ chips }, hass);
  runFrames(2);
  assert.deepEqual(values(card), ["65 %", "9,3 °C", "1.013,3 hPa", "3,0", "65,4 %", "65rel."]);
});

test("value_precision puts no unit behind a text", () => {
  const hass = makeHass();
  hass.states["sensor.temperature"] = { ...hass.states["sensor.temperature"], state: "unavailable" };
  hass.formatEntityState = () => "Unavailable";
  const card = mountCard({ chips: [{ entity: "sensor.temperature", value_precision: 1 }] }, hass);
  runFrames(2);
  assert.deepEqual(values(card), ["Unavailable"]);
});

test("a gauge takes 0 as its maximum, its gap and its thickness", () => {
  const hass = makeHass();
  hass.states["sensor.temperature"] = { ...hass.states["sensor.temperature"], state: "-5" };
  const gauge = { entity: "sensor.temperature" };
  const card = mountCard({ chips: [
    { ...gauge, type: "bar", bar_min: -20, bar_max: 0, bar_gap: 0 },
    { ...gauge, type: "ring", ring_min: "-20", ring_max: "0", ring_gap: "0", ring_width: 0 },
    { ...gauge, type: "ring", ring_gap: "" },
  ] }, hass);
  runFrames(2);
  const [bar] = card.shadowRoot.querySelectorAll(".chip-bar");
  const rings = card.shadowRoot.querySelectorAll(".chip-ring-wrap");
  assert.equal(bar.querySelector(".chip-bar-fill").style.getPropertyValue("--awc-bar-scale"), "0.7500");
  assert.equal(bar.style.getPropertyValue("--awc-bar-gap"), "0px");
  assert.equal(rings[0].style.getPropertyValue("--awc-ring-pct"), "75.0%");
  assert.equal(rings[0].style.getPropertyValue("--awc-ring-gap"), "0px");
  assert.equal(rings[0].style.getPropertyValue("--awc-ring-w"), "0px");
  assert.equal(rings[1].style.getPropertyValue("--awc-ring-gap"), "3px");
});

test("sizes without a unit are pixels, 0 included", () => {
  const card = mountCard({
    chip_text_size: 15, chip_gap: 0, chip_area_gap: "0", chip_area_padding: "4 8", chip_area_scroll_count: 2, chip_area_layout: "scroll",
    chips: [{ entity: "sensor.temperature", text_size: 14, inner_gap: 0, padding: "0 6", value_weight: 600, icon_size: "calc(2px * 3 + 1px)" }],
  });
  runFrames(2);
  const own = (name) => chip(card).style.getPropertyValue(name);
  const root = card.shadowRoot.querySelector("#card-root").style;
  assert.equal(root.getPropertyValue("--awc-bottom-font-size"), "15px");
  assert.equal(root.getPropertyValue("--awc-chip-gap"), "0px");
  assert.equal(root.getPropertyValue("--awc-bottom-gap"), "0px");
  assert.equal(root.getPropertyValue("--awc-container-padding"), "4px 8px");
  assert.match(card.shadowRoot.querySelector("#chips-row").style.getPropertyValue("--awc-chip-basis"), /\* 0px/);
  assert.equal(own("--awc-bottom-font-size"), "14px");
  assert.equal(own("--awc-chip-gap"), "0px");
  assert.match(chip(card).getAttribute("style"), /padding:0px 6px/);
  assert.equal(own("--awc-chip-value-weight"), "600");
  assert.equal(own("--awc-icon-size"), "calc(2px * 3 + 1px)");
});

test("text on the theme's own fill has the theme's text color", () => {
  // Under a dark sky the text is white, and so is the fill of a light theme.
  const card = mountCard({ card_background_style: "theme", chip_area_background: true, chips: [{ entity: "sensor.temperature" }] });
  runFrames(2);
  const css = [...card.shadowRoot.querySelectorAll("style")].map((el) => el.textContent).join("\n");
  const rule = css.split("}").find((part) => part.includes("color: var(--_theme-text)"));
  for (const surface of [".chip.with-bg.theme", ".chip.has-icon-bg.theme .chip-icon", ".with-bg.theme > "]) assert.ok(rule.includes(surface), surface);
  assert.equal(css.match(/--_theme-text: var\(--awc-text-(day|night|storm), var\(--primary-text-color/g).length, 3);
  assert.ok(chip(card).matches(".chip.with-bg.theme"));
});

test("the editor keeps the unit of a chip's width", async () => {
  const chips = [{ entity: "sensor.temperature", width: "60%", height: 40 }];
  const { editor, saved } = await openEditor({ chips });
  editor._updateField("card_padding", "9px");
  assert.equal(saved.at(-1).chips[0].width, "60%");
  assert.equal(saved.at(-1).chips[0].height, "40px");
});

test("the chip's background switch shows what the chip has, and changes it", async () => {
  // It stood on "on" without a background, and could not give a chip one.
  const chips = [{ entity: "sensor.temperature" }];
  const look = async (config) => {
    const { editor, saved } = await openEditor({ chips, ...config }, { _openPanel: "chips", _expandedChip: 0, _chipTabs: ["look"] });
    const control = editor.shadowRoot.querySelector('ha-switch[data-key="background"]');
    const flip = () => {
      control.checked = !control.checked;
      control.dispatchEvent(new Event("change"));
      return saved.at(-1).chips[0].background;
    };
    return { isOn: control.checked, flip };
  };
  const plain = await look({});
  assert.equal(plain.isOn, false);
  assert.equal(plain.flip(), true);
  const area = await look({ chip_area_background: true });
  assert.equal(area.isOn, true);
  assert.equal(area.flip(), false);
  const second = await look({ chip_area_2: { background: true }, chips: [{ ...chips[0], area: 2 }] });
  assert.equal(second.isOn, true);
  const back = await look({ chips: [{ ...chips[0], background: true }] });
  assert.equal(back.flip(), undefined);
});

test("a position grid marks the place in use before one is chosen", async () => {
  const marked = async (config, panel, field) => {
    const { editor } = await openEditor(config, { _openPanel: panel, _openSection: "sun_moon" });
    return editor.shadowRoot.querySelector(`.grid-cell.active[data-field="${field}"]`)?.dataset.value;
  };
  const chips = [{ entity: "sensor.temperature" }];
  assert.equal(await marked({ chips }, "chips", "chip_area_position"), "bottom-left");
  assert.equal(await marked({ chips, chip_area_position: "top-right" }, "chips", "chip_area_position"), "top-right");
  assert.equal(await marked({ chips }, "sky", "celestial_alignment"), "top-left");
  assert.equal(await marked({ chips }, "cards", "custom_cards_position"), "bottom-right");
  assert.equal(await marked({ chips, chip_area_position: "right" }, "cards", "custom_cards_position"), "bottom-left");
});

test("the chip list writes values and names like Home Assistant", async () => {
  const { editor } = await openEditor({ chips: [] });
  const hass = likeHomeAssistant(makeHass({ language: "de" }));
  hass.formatEntityAttributeName = (_, name) => ({ humidity: "Luftfeuchtigkeit" })[name];
  hass.states["weather.home"].attributes.humidity = 64;
  editor._hass = hass;
  const humidity = { entity: "weather.home", attribute: "humidity" };
  assert.equal(editor._chipValuePreview(humidity), "64 %");
  hass.states["weather.home"].attributes.friendly_name = "Zuhause";
  const row = (chip) => [editor._chipTitle(chip), editor._chipSource(chip)];
  assert.deepEqual(row(humidity), ["Luftfeuchtigkeit", "Zuhause · 64 %"]);
  assert.deepEqual(row({ ...humidity, name: "Feuchte" }), ["Feuchte", "Zuhause · 64 %"]);
  const [title, source] = row({ entity: "weather.home", forecast: "daily", attribute: "templow", forecast_offset: 1 });
  assert.match(title, /^Temperat\S* .* · (Tomorrow|Morgen)$/);
  assert.match(source, /^Zuhause · \S+$/);
  assert.equal(row({ name: "Leer" })[0], "Leer");
});

test("a chip shows the style and alignment it takes over from its area", async () => {
  const chips = [{ entity: "sensor.temperature" }, { entity: "sensor.temperature", style: "stacked" }];
  const active = async (idx) => {
    const { editor, saved } = await openEditor({ chips, chip_style: "vertical", chip_area_align: "center" }, { _openPanel: "chips", _expandedChip: idx, _chipTabs: Array(2).fill("look") });
    const button = (key) => editor.shadowRoot.querySelector(`.segmented button.active[data-key="${key}"]`);
    const look = (key) => [button(key).dataset.value, button(key).parentElement.classList.contains("inherited")];
    return { style: look("style"), align: look("align"), press: (key) => (button(key).click(), saved.at(-1).chips[idx][key]) };
  };
  const plain = await active(0);
  assert.deepEqual([plain.style, plain.align], [["vertical", true], ["center", true]]);
  // A click makes it the chip's own, a click on its own one gives it back.
  assert.equal(plain.press("style"), "vertical");
  const own = await active(1);
  assert.deepEqual(own.style, ["stacked", false]);
  assert.equal(own.press("style"), undefined);
});

test("the open tab goes along when a chip moves", async () => {
  const chips = [{ entity: "sensor.temperature" }, { entity: "sensor.moon" }, { entity: "sensor.time" }];
  const { editor } = await openEditor({ chips }, { _openPanel: "chips", _expandedChip: 0 });
  editor._chipTabs[0] = "look";
  editor._moveChip(0, 1);
  assert.equal(editor._expandedChip, 1);
  assert.equal(editor._chipTabs[1], "look");
  editor._removeChip(0);
  assert.equal(editor._expandedChip, 0);
  assert.equal(editor._chipTabs[0], "look");
});

test("the editor reads every way to write a color", async () => {
  const open = async (background_color) => {
    const { editor } = await openEditor(
      { chips: [{ entity: "sensor.temperature", background_color }] },
      { _openPanel: "chips", _expandedChip: 0, _chipTabs: ["look"] },
    );
    const box = [...editor.shadowRoot.querySelectorAll(".chip-tab-body .chip-color-box")].at(-1);
    const alpha = box.querySelector(".chip-color-opacity");
    return [box.querySelector(".chip-color-swatch").value, alpha && alpha.value];
  };
  assert.deepEqual(await open("#fa0"), ["#ffaa00", "1"]);
  assert.deepEqual(await open("#ffaa0080"), ["#ffaa00", "0.5"]);
  assert.deepEqual(await open("rgba(255, 170, 0, 0.25)"), ["#ffaa00", "0.25"]);
  assert.deepEqual(await open("rgb(255 170 0 / 0.25)"), ["#ffaa00", "0.25"]);
  assert.equal((await open("red"))[1], null);
});
