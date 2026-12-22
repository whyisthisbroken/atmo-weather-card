// The stylesheet of the visual editor. It is sorted by what a rule does
// (text, surfaces, rows, controls), not by component: a new part of the editor
// joins the lists it needs and brings only what is special about it.
import { unsafeCSS } from "lit";

// Colors come from the Home Assistant theme. tint() is the text color, very
// thin: it darkens a light theme and brightens a dark one.
const tint = (percent) => `color-mix(in srgb, var(--primary-text-color, #212121) ${percent}%, transparent)`;
const accent = (alpha) => `rgba(var(--rgb-primary-color, 0, 120, 212), ${alpha})`;
const TEXT = "var(--primary-text-color)";
const QUIET = "var(--secondary-text-color)";
const ACCENT = "var(--primary-color)";
const ON_ACCENT = "var(--text-primary-color, white)";
const LINE = "var(--divider-color)";
const PANEL = "var(--secondary-background-color)";
const DANGER = "var(--error-color)";
const danger = (alpha) => `rgba(var(--rgb-error-color, 211, 47, 47), ${alpha})`;
const warning = (alpha) => `rgba(var(--rgb-warning-color, 255, 152, 0), ${alpha})`;
const BOX_RADIUS = "10px";
const CONTROL_RADIUS = "8px";
const SMALL_RADIUS = "6px";
const fade = (...properties) => `transition: ${properties.map((name) => `${name} 150ms ease`).join(", ")};`;
const icon = (size) => `--mdc-icon-size: ${size}px;`;
const CUT_OFF = "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;";
const filled = (background, radius = BOX_RADIUS) => `background: ${background}; border-radius: ${radius};`;
const square = (size) => `height: ${size}px; width: ${size}px;`;
const columns = (template, gap = 8) => `display: grid; gap: ${gap}px; grid-template-columns: ${template};`;
const CENTERED = "align-items: center; justify-content: center;";
const LIFTED = "0 1px 4px rgba(0, 0, 0, 0.25)";
// The switch of Home Assistant: when off it has a visible edge, also on themes
// with dark panels. Older versions know it by the names in the last line.
const switchColors = Object.entries({
  "ha-switch-background-color": tint(12),
  "ha-switch-border-color": tint(45),
  "ha-switch-thumb-background-color": tint(60),
  "ha-switch-thumb-border-color": "transparent",
  "ha-switch-checked-background-color": ACCENT,
  "ha-switch-checked-border-color": "transparent",
  "ha-switch-checked-thumb-background-color": ON_ACCENT,
  "ha-switch-checked-thumb-border-color": "transparent",
  ...{ "switch-unchecked-button-color": tint(60), "switch-unchecked-track-color": tint(12) },
  ...{ "switch-checked-button-color": ON_ACCENT, "switch-checked-track-color": ACCENT },
})
  .map(([name, color]) => `--${name}: ${color};`)
  .join(" ");

const TEXTS = `
:host { display: block; }

/* 14 px: what an entry is called */
.card-row-title, .toggle-row > span, .section-name, .layout-name { font-size: 14px; color: ${TEXT}; }
.card-row-title, .section-name, .layout-name { font-weight: 500; }
.panel-header { font-size: 15px; font-weight: 500; color: ${TEXT}; }
.status-sentence { font-size: 14px; line-height: 1.5; margin-bottom: 8px; }

/* 13 px: what a field is called */
.grid-picker-label, .composite-label, details.disclosure > summary, .chip-color-label, .awc-slider-label,
.section-title, .chip-accordion-title, .weather-icon-active-text > :first-child {
  font-size: 13px; color: ${TEXT};
}
.grid-picker-label, .composite-label, details.disclosure > summary, .chip-accordion-title,
.weather-icon-active-text > :first-child, .chip-type-name, .vis-status { font-weight: 500; }
.grid-picker-label, .composite-label { display: block; margin-bottom: 8px; }
.section-title { font-weight: 600; margin-bottom: 8px; }
.awc-slider-label { font-weight: 400; }
.chip-type-name { font-size: 13px; line-height: 1.2; }
.vis-status { font-size: 13px; }
.composite-unit { font-size: 13px; color: ${QUIET}; }

/* 12 px: explanations */
.grid-helper, .composite-helper, .compact-field-label, .compact-field-hint, .css-field-label, .chip-nudge,
.weather-icon-active-sub, .chip-type-desc, .awc-slider-helper, .panel-sub, .section-sub, .layout-desc,
.toggle-helper, .card-row-sub, .tip-box, .quick-add-label, .image-thumb-pic, .vis-cond-head, .editor-group-title,
.composite-grid-4 label {
  font-size: 12px; color: ${QUIET};
}
.grid-helper, .composite-helper { margin-top: 8px; line-height: 1.5; }
.awc-slider-helper { margin-top: 4px; line-height: 1.4; }
.toggle-helper { margin-top: 2px; line-height: 1.35; }
.compact-field-hint { line-height: 1.3; }
.compact-field-hint.error { color: ${DANGER}; }
.chip-type-desc { line-height: 1.2; }
.css-field-label { font-weight: 500; ${CUT_OFF} }
.panel-sub { font-weight: 400; }
.quick-add-label { margin-right: 2px; }
.compact-field-label, .compact-field-hint, .css-field-label, .offset-field-label { padding-left: 2px; }
.card-row-title, .card-row-sub { ${CUT_OFF} }

/* 11 px: units, and the capitals above a group of fields */
.settings-group-label, .chip-forecast-header, .chip-color-opacity-label, .chip-color-opacity-val,
.offset-field-label, .threshold-label { font-size: 11px; color: ${QUIET}; }
.offset-field-label { font-weight: 500; }
.chip-color-opacity-label, .threshold-label { white-space: nowrap; }
.chip-color-opacity-val { flex-shrink: 0; width: 32px; text-align: right; }
.settings-group-label, .chip-forecast-header, .vis-cond-head, .editor-group-title { font-weight: 600; text-transform: uppercase; }
.settings-group-label { letter-spacing: 0.05em; margin-bottom: 8px; }
.editor-group-title { letter-spacing: 0.06em; margin-bottom: 8px; }
.vis-cond-head { letter-spacing: 0.04em; margin-bottom: 4px; }
.chip-forecast-header { letter-spacing: 0.04em; color: ${ACCENT}; }
`;

const SPACING = `
ha-form, ha-expansion-panel { display: block; }
ha-form + ha-form { margin-top: 4px; }
ha-expansion-panel { margin-top: 12px; --ha-card-border-radius: ${BOX_RADIUS}; }
ha-expansion-panel ha-form { margin-top: 8px; }
/* Fields below each other keep a distance, the first and the last none. */
:is(.chip-accordion-body, .settings-group, .disclosure-body) > * + * { margin-top: 8px; }
:is(.chip-accordion-body, .settings-group, .disclosure-body) > :first-child { margin-top: 0; }
.settings-group > :is(.settings-group-label, .section-title) + * { margin-top: 0; }
`;

const SURFACES = `
.info, .cards-empty, .card-row, details.disclosure, .chip-accordion, .sub-box { background: ${PANEL}; border-radius: ${BOX_RADIUS}; }
/* The same box inside a box needs a tone of its own. */
details.disclosure :is(details.disclosure, .card-row) { background: linear-gradient(${tint(5)}, ${tint(5)}), ${PANEL}; }
:is(.composite, .grid-picker) { ${filled(tint(9))} margin: 12px 0 16px; padding: 12px 16px; }
:is(.composite, .grid-picker):last-child { margin-bottom: 0; }
.field-group, .awc-slider { ${filled(tint(5))} padding: 12px; }
.field-group { margin-top: 8px; }
.field-group .grid-picker { padding: 0; margin: 0; background: transparent; }
.toggle-group { ${filled(tint(6))} overflow: hidden; margin-block: 8px; }
.field-group > .toggle-group:last-child { margin-block-end: 0; }
.field-group > .toggle-group:first-child { margin-block-start: 0; }
.awc-slider { display: flex; flex-flow: column; gap: 4px; }
.vis-cond, .chip-color-box { border: 1px solid ${tint(10)}; border-radius: ${CONTROL_RADIUS}; background: ${tint(3)}; }
.vis-cond { margin: 8px 0; padding: 8px 12px 12px; }
.chip-color-box { margin-top: 8px; padding: 8px 12px; }
.cards-empty { padding: 16px; margin-bottom: 12px; font-size: 13px; text-align: center; color: ${QUIET}; }
.sub-box { padding: 0 12px 8px; margin-bottom: 8px; }
.weather-icon-active { border: 1px solid ${accent(0.18)}; border-radius: ${CONTROL_RADIUS}; background: ${accent(0.07)}; }
.chip-forecast-box { margin-top: 12px; overflow: hidden; border: 1px solid ${accent(0.18)}; border-radius: ${BOX_RADIUS}; }
.chip-forecast-header { padding: 4px 12px 0; }
.chip-forecast-body { padding: 8px 12px 12px; }
.chip-forecast-body > * + * { margin-top: 8px; }

/* Notes: plain, with a question or an action, and next to a chip */
.info { padding: 12px 16px; margin: 0 0 12px; font-size: 13px; line-height: 1.5; color: ${QUIET}; }
.info b { font-weight: 500; color: ${TEXT}; }
.info code { ${filled("var(--primary-background-color)", "4px")} padding: 1px 6px; font: 12px ui-monospace, Menlo, monospace; }
.info.inline-action { display: flex; gap: 12px; justify-content: space-between; align-items: center; }
.info.inline-action > span { flex: 1; }
.info.layout-ask {
  flex-wrap: wrap; color: ${TEXT}; border-radius: ${CONTROL_RADIUS};
  border: 1px solid color-mix(in srgb, ${ACCENT} 30%, transparent); background: color-mix(in srgb, ${ACCENT} 8%, transparent);
}
.chip-nudge { display: flex; align-items: flex-start; gap: 8px; margin: 4px 0; padding: 8px 12px; font-size: 12px; line-height: 1.5; border: 1px solid ${tint(9)}; border-radius: ${CONTROL_RADIUS}; background: ${tint(4)}; }
.chip-nudge.warning { border-color: ${warning(0.25)}; background: ${warning(0.1)}; }
.chip-nudge code { padding: 0 4px; border-radius: 3px; background: ${tint(8)}; }
`;

const ROWS = `
.panel-header, .section-title, .settings-group-label, .composite-row, .toggle-row, .card-row-head, .card-row-actions button,
details.disclosure > summary, .icon-combo, .weather-icon-active, .chip-type-btn, .chip-accordion-head, .vis-status,
.vis-cond-head, .chip-color-row, .chip-color-opacity-row, .awc-slider-head, .chip-forecast-header, .ring-threshold-row,
.tip-box, details.section > summary, .layout-tile, .quick-add { display: flex; align-items: center; }
.section-title, .settings-group-label, .icon-combo, .chip-forecast-header, .quick-add { gap: 4px; }
.panel-header, .composite-row, .card-row-head, details.disclosure > summary, .weather-icon-active, .chip-type-btn,
.chip-accordion-head, .vis-status, .chip-color-row, .chip-color-opacity-row, .awc-slider-head, .ring-threshold-row,
.tip-box { gap: 8px; }
.toggle-row, details.section > summary, .layout-tile { gap: 12px; }
.toggle-row, .vis-cond-head, .awc-slider-head { justify-content: space-between; }
.composite-row, .quick-add, .inline-action-btns, .grid-extras, .image-place, .chip-area-top, .chip-tabs { flex-wrap: wrap; }
/* One below the other */
.compact-field, .css-field, .offset-field, .composite-grid-4 label, .weather-icon-active-text, .chip-type-text, .panel-title,
.section-text, .layout-text, .toggle-text, .image-thumb, .card-row-text, .layout-tiles { display: flex; flex-direction: column; }
.panel-title, .section-text, .layout-text, .toggle-text, .image-thumb, .card-row-text { min-width: 0; }
.composite-grid-4 label { gap: 4px; }
.css-field, .offset-field { gap: 3px; }
.compact-field, .layout-tiles { gap: 2px; }
.weather-icon-active-text, .chip-type-text { gap: 1px; }
.panel-title { line-height: 1.25; }
.section-text, .layout-text { line-height: 1.3; text-align: start; }
.card-row-text, .card-row-title, .weather-icon-active-text, .chip-color-label, .awc-slider-label, .chip-accordion-title { flex: 1; }
/* Side by side in equal parts */
.card-size-row { ${columns("repeat(2, minmax(0, 1fr))")} }
.compact-fields, .chip-type-picker, .css-field-row, .offset-fields, .image-thumbs { ${columns("1fr 1fr")} }
.composite-grid-4 { ${columns("repeat(4, 1fr)")} }
.free-pos-layout { ${columns("auto 1fr", 12)} align-items: start; }
.compact-fields { margin: 12px 0; }
.css-field-row { margin-top: 8px; }
.chip-type-picker { margin-bottom: 12px; }
.inline-action-btns { display: flex; flex-shrink: 0; gap: 8px; }

/* Icons in a row: quiet, unless they stand for a choice */
.panel-header ha-icon, details.disclosure > summary ha-icon, .sub-box-head ha-icon, .card-row-head > .chevron,
.chip-accordion-head .chevron, .chip-type-icon, details.section > summary .chevron { color: ${QUIET}; }
.panel-header ha-icon, .card-row-head > .chevron, .section-icon ha-icon, details.section > summary .chevron { ${icon(20)} }
details.disclosure > summary ha-icon, .sub-box-head ha-icon, .card-row-actions ha-icon, .chip-type-icon { ${icon(18)} }
.chip-accordion-head .chevron, .tip-box ha-icon { ${icon(16)} flex-shrink: 0; }
.chip-forecast-header ha-icon { ${icon(13)} }
.chip-type-icon { flex-shrink: 0; }
.chip-type-icon.active-icon { color: ${ACCENT}; }
/* The arrow of everything that opens */
.chevron { ${fade("transform")} }
details.disclosure[open] > summary .chevron, .card-row.expanded .card-row-head > .chevron, .chip-accordion-head.open .chevron { transform: rotate(90deg); }
details.section[open] > summary .chevron { transform: rotate(180deg); }
`;

const FOLDING = `
details > summary { list-style: none; user-select: none; cursor: pointer; }
details > summary::-webkit-details-marker { display: none; }
details.disclosure { margin-top: 12px; overflow: hidden; }
details.disclosure > summary { padding: 12px 16px; ${fade("background")} }
details.disclosure > summary:hover { background: ${LINE}; }
details.disclosure > .disclosure-body { padding: 16px 16px 12px; }
.disclosure-body > :last-child { margin-bottom: 0; }

.card-row { margin-bottom: 8px; overflow: hidden; }
.card-row-head { padding: 12px 16px; user-select: none; cursor: pointer; ${fade("background")} }
.card-row-head:hover { background: ${tint(5)}; }
.card-row-body { padding: 12px 16px 16px; background: ${tint(3)}; }
.sensor-list:empty { display: none; }
.card-row-actions { gap: 2px; display: flex; }

.settings-group { margin-top: 16px; }
.settings-group:first-child { margin-top: 0; }
.chip-accordion { overflow: hidden; margin-top: 8px; border: 1px solid ${tint(9)}; }
.chip-accordion + .chip-accordion { margin-top: 4px; }
.chip-accordion-head { padding: 8px 12px; user-select: none; -webkit-user-select: none; cursor: pointer; background: ${tint(3)}; }
.chip-accordion-head:hover { background: ${tint(6)}; }
.chip-accordion-body { padding: 12px; border-top: 1px solid ${tint(9)}; }
.chip-accordion-body .settings-group + .settings-group { margin-top: 12px; }

/* The sections of a panel */
details.section { border-radius: ${BOX_RADIUS}; }
details.section[open], details.section > summary:hover, .layout-tile:hover { background: ${tint(6)}; }
details.section + details.section { margin-top: 2px; }
details.section > summary { padding: 8px; border-radius: ${BOX_RADIUS}; }
details.section > summary .chevron { flex-shrink: 0; margin-left: auto; }
.section-body { padding: 4px 12px 12px; }
.section-body > * + * { margin-top: 8px; }
.section-body > .help-row:first-child { margin-top: 0; }
.section-icon, .layout-art {
  display: inline-flex; flex-shrink: 0; align-items: center; justify-content: center;
  border-radius: ${CONTROL_RADIUS}; color: ${ACCENT}; background: ${accent(0.12)};
}
.section-icon { width: 36px; height: 36px; }
.editor-group { margin-top: 16px; padding-top: 12px; border-top: 1px solid ${LINE}; }
.section-body .editor-group:first-child { margin-top: 0; padding-top: 0; border-top: 0; }
.indent { margin: 0 0 8px 12px; padding-left: 12px; border-left: 2px solid ${LINE}; }

/* Help */
.help-row { display: flex; justify-content: flex-end; margin: 0 0 8px; }
.help-box { margin: 0 0 12px; padding: 8px 12px; font-size: 13px; line-height: 1.5; color: ${TEXT}; border-left: 3px solid ${ACCENT}; border-radius: ${SMALL_RADIUS}; background: ${accent(0.08)}; }
.help-box a, .tip-box a { color: ${ACCENT}; }
.tip-box { margin-top: 12px; }
`;

const FIELDS = `
.composite-number, .composite-grid-4 input, .compact-field input, .css-field input, .offset-field input, .ring-threshold-row input[type="text"] {
  box-sizing: border-box; padding: 8px 12px;
  border: 1px solid transparent; border-radius: ${CONTROL_RADIUS}; background: ${tint(7)};
  color: ${TEXT}; font-size: 14px; ${fade("border-color")}
}
:is(.composite-number, .composite-grid-4 input, .compact-field input, .css-field input, .offset-field input, .ring-threshold-row input[type="text"]):focus {
  border-color: ${ACCENT}; outline: none;
}
.composite-grid-4 input, .compact-field input, .css-field input, .offset-field input { width: 100%; }
.composite-grid-4 input, .compact-field input, .ring-threshold-row input[type="text"] { min-width: 0; }
.composite-grid-4 input { flex: none; }
.composite-number { min-width: 120px; flex: 1; }
:is(.css-field, .offset-field) input { font-family: inherit; background: ${tint(6)}; border-color: ${tint(18)}; padding: 0 10px; height: 36px; }
:is(.css-field, .offset-field) input::placeholder { color: ${QUIET}; opacity: 0.7; }
.ring-threshold-row input[type="text"] { font-family: inherit; padding: 0 8px; height: 30px; flex: 1; }
.compact-field.invalid input { border-color: ${DANGER}; }
.ring-threshold-row { padding: 8px 0; }
.ring-threshold-row + .ring-threshold-row, .toggle-row + .toggle-row { border-top: 1px solid ${tint(6)}; }

.toggle-row { box-sizing: border-box; padding: 10px 8px 10px 12px; cursor: pointer; }
.sub-box-head { padding-inline: 0; }
.sub-box-head > span { display: inline-flex; align-items: center; gap: 8px; font-weight: 500; }
.toggle-row ha-switch { ${switchColors} padding: 0; margin: 0; flex-shrink: 0; }

/* Sliders. The filled part is a background, --awc-slider-pct long. */
.awc-slider-head { margin-bottom: 4px; }
.awc-slider-num {
  flex-shrink: 0; width: 48px; padding: 0; border: none; outline: none; background: none;
  color: ${ACCENT}; font-family: inherit; font-size: 13px; font-weight: 600; text-align: right; -moz-appearance: textfield;
}
.awc-slider-num::-webkit-inner-spin-button, .awc-slider-num::-webkit-outer-spin-button { -webkit-appearance: none; }
.awc-slider-range, .chip-color-opacity { height: 4px; accent-color: ${ACCENT}; cursor: pointer; }
.chip-color-opacity { flex: 1; }
.awc-slider-range {
  display: block; width: 100%; border: none; border-radius: 2px; outline: none; -webkit-appearance: none; appearance: none;
  background: linear-gradient(to right, ${ACCENT} 0%, ${ACCENT} var(--awc-slider-pct, 50%), ${tint(18)} var(--awc-slider-pct, 50%));
}
${["-webkit-slider-thumb", "-moz-range-thumb"]
  .map((thumb) => `.awc-slider-range::${thumb} { ${filled(ACCENT, "50%")} ${square(16)} appearance: none; border: none; box-shadow: ${LIFTED}; cursor: pointer; }`)
  .join("\n")}
.chip-color-opacity-row { margin-top: 8px; }
.chip-color-swatch { flex-shrink: 0; width: 36px; height: 28px; padding: 1px 2px; border: 1px solid ${tint(18)}; border-radius: ${SMALL_RADIUS}; background: none; cursor: pointer; }
.ring-threshold-row .chip-color-swatch { width: 28px; height: 22px; }
.clearable-field { position: relative; }
.clearable-field ha-form { padding-right: 0; }
`;

const BUTTONS = `
/* Bare buttons: no frame, the background shows the state */
.inline-action-btn, .grid-cell, .grid-extra, .segmented button, .card-row-actions button, .icon-weather-btn,
.chip-color-clear, .ring-threshold-del, .clear-btn, .help-btn, .chip-tab { border: 0; cursor: pointer; }
.segmented button, .card-row-actions button, .ring-threshold-del, .clearable-field .clear-btn, .chip-type-btn, .anchor-cell { background: transparent; }
.vis-cond-head .clear-btn, .help-btn, .chip-tab, .layout-tile, .layout-picker button { background: none; }

/* A choice out of several, the chosen one in the accent color */
.segmented { ${filled(tint(7), CONTROL_RADIUS)} display: flex; flex-flow: wrap; gap: 1px; box-sizing: border-box; width: 100%; padding: 0; }
.composite-row .segmented { min-width: 0; flex: 1; }
.segmented button { ${fade("background", "color")} color: ${TEXT}; font-size: 14px; text-align: center; padding: 8px 12px; min-width: 52px; flex: 1 1 auto; border-radius: ${CONTROL_RADIUS}; }
.segmented button:hover { background: ${tint(7)}; }
/* Pale: taken over from the chip area, not chosen for this chip */
.segmented.inherited button.active { color: ${TEXT}; background: ${accent(0.16)}; box-shadow: inset 0 0 0 1px ${accent(0.5)}; }
.segmented.segmented-compact button { min-width: 0; padding: 8px 4px; font-size: 12px; }
.grid-extra { flex: 1; min-width: 100px; padding: 8px 12px; border-radius: ${SMALL_RADIUS}; font-size: 13px; color: ${TEXT}; background: ${PANEL}; ${fade("background", "color")} }
.grid-extra:hover { background: ${LINE}; }
.grid-extras { display: flex; gap: 4px; margin-top: 8px; }
.grid-extra.active, .segmented button.active { background: ${ACCENT}; color: ${ON_ACCENT}; }
.grid-3x3 { ${columns("repeat(3, 1fr)", 4)} aspect-ratio: 1; width: 144px; }
.grid-cell { padding: 0; border-radius: ${SMALL_RADIUS}; background: ${tint(16)}; ${fade("background")} }
.grid-cell:hover { background: ${tint(28)}; }
.grid-cell.active { background: ${ACCENT}; }
.anchor-grid { ${columns("repeat(3, 30px)", 4)} }
.anchor-cell { ${square(30)} ${fade("border-color", "background")} cursor: pointer; border: 1.5px solid ${tint(15)}; border-radius: ${CONTROL_RADIUS}; }
.anchor-cell:hover { border-color: ${ACCENT}; background: ${accent(0.07)}; }
.anchor-cell.active { border-color: ${ACCENT}; background: ${ACCENT}; }
.chip-type-btn { padding: 8px 12px; border: 1.5px solid ${tint(12)}; border-radius: ${BOX_RADIUS}; text-align: left; color: ${TEXT}; cursor: pointer; ${fade("border-color", "background")} }
.chip-type-btn:hover { border-color: ${ACCENT}; background: ${accent(0.05)}; }
.chip-type-btn.active { border-color: ${ACCENT}; background: ${accent(0.08)}; }
.layout-picker { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; }
.layout-picker button { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 2px; border: 1px solid ${LINE}; border-radius: ${CONTROL_RADIUS}; font-size: 12px; color: ${TEXT}; cursor: pointer; }
.layout-picker button.active { border-color: ${ACCENT}; background: ${accent(0.1)}; }
.layout-picker svg { width: 44px; height: 24px; fill: currentColor; opacity: 0.7; }
/* All tabs stay in sight: on a narrow editor they wrap to a second line
   instead of scrolling behind the edge. */
.chip-tabs { display: flex; gap: 2px; margin-bottom: 12px; border-bottom: 1px solid ${LINE}; }
.chip-tab { flex: 1 0 auto; padding: 8px 6px; border-bottom: 2px solid transparent; font-size: 13px; color: ${QUIET}; }
.chip-tab.active { color: ${ACCENT}; border-bottom-color: ${ACCENT}; }

/* Buttons that do something */
.inline-action-btn { flex-shrink: 0; padding: 8px 12px; border-radius: ${CONTROL_RADIUS}; font-size: 13px; font-weight: 500; white-space: nowrap; color: ${ON_ACCENT}; background: ${ACCENT}; ${fade("opacity")} }
.inline-action-btn:hover { opacity: 0.85; }
.inline-action-btn.secondary { color: ${ACCENT}; background: transparent; box-shadow: inset 0 0 0 1px ${ACCENT}; }
.add-card-btn, .add-chip-btn, .ring-threshold-add {
  display: flex; ${CENTERED} gap: 8px; width: 100%;
  background: ${accent(0.06)}; border: 1.5px solid ${accent(0.4)}; color: ${ACCENT};
  font-weight: 500; cursor: pointer; ${fade("background", "border-color")}
}
.add-card-btn, .add-chip-btn { padding: 12px; border-radius: ${BOX_RADIUS}; font-size: 14px; }
.ring-threshold-add { padding: 8px; margin-top: 8px; border-radius: ${CONTROL_RADIUS}; font-size: 13px; }
:is(.add-card-btn, .add-chip-btn, .ring-threshold-add):hover { border-color: ${ACCENT}; background: ${accent(0.12)}; }
.add-card-btn.reset-styles { margin-top: 12px; border: 1.5px solid ${danger(0.35)}; color: ${DANGER}; }
:is(.add-card-btn, .add-chip-btn) ha-icon { ${icon(20)} }
.ring-threshold-add ha-icon { ${icon(16)} }
.quick-add { margin-top: 8px; }
.add-card-btn.add-area-two { margin-top: 16px; }
/* Headings between the fields of a chip tab */
.chip-tab-body > .segmented + .segmented { margin-top: 8px; }
.chip-tab-body > .tip-box { margin-block: 8px 16px; }
.chip-tab-body > :not(.help-row, .help-box) + .settings-group-label { margin-top: 16px; }
.quick-add-btn { display: inline-flex; align-items: center; gap: 2px; padding: 4px 10px 4px 6px; border: 1px solid ${LINE}; border-radius: 999px; font-size: 12px; color: ${TEXT}; background: ${PANEL}; cursor: pointer; }
.quick-add-btn:hover { border-color: ${ACCENT}; }
.quick-add-btn ha-icon { ${icon(14)} color: ${ACCENT}; }
.help-btn { display: inline-flex; align-items: center; gap: 4px; padding: 2px 4px; border-radius: ${SMALL_RADIUS}; font-size: 12px; color: ${ACCENT}; }
.help-btn:is(:hover, .active) { background: ${accent(0.1)}; }
.help-btn ha-icon { ${icon(16)} }

/* Small icon buttons */
.card-row-actions button { justify-content: center; width: 32px; height: 32px; border-radius: ${SMALL_RADIUS}; color: ${QUIET}; ${fade("background", "color")} }
.card-row-actions button:hover { color: ${TEXT}; background: ${tint(7)}; }
.card-row-actions button:disabled { opacity: 0.3; cursor: not-allowed; color: ${QUIET}; background: transparent; }
.chip-color-clear, .ring-threshold-del, .clearable-field .clear-btn { display: flex; flex-shrink: 0; align-items: center; justify-content: center; padding: 0; border-radius: 50%; color: ${QUIET}; }
.chip-color-clear { width: 24px; height: 24px; background: ${tint(8)}; ${fade("background")} }
.chip-color-clear:hover { color: ${DANGER}; background: ${danger(0.15)}; }
.ring-threshold-del { width: 22px; height: 22px; ${fade("background", "color")} }
.ring-threshold-del:hover { color: ${DANGER}; background: ${danger(0.12)}; }
.clearable-field .clear-btn { position: absolute; z-index: 1; top: 8px; right: 4px; width: 24px; height: 24px; margin: 0; opacity: 0.6; ${fade("opacity", "color")} }
.clearable-field .clear-btn:hover { opacity: 1; }
.clear-btn:hover { color: ${DANGER}; }
.clearable-field .clear-btn ha-icon { ${icon(16)} }
.vis-cond-head .clear-btn { display: inline-flex; padding: 4px; border-radius: 50%; color: ${QUIET}; ${icon(18)} }
.icon-weather-btn { ${filled(tint(9), CONTROL_RADIUS)} ${fade("background", "color")} color: ${TEXT}; font-size: 12px; padding: 8px 12px; flex-shrink: 0; }
.icon-weather-btn:hover { background: ${tint(16)}; }
.weather-icon-active { padding: 8px 12px; }
.weather-icon-active .icon-weather-btn { padding: 4px 8px; ${fade("background")} }
`;

const PICTURES = `
/* Where a chip sits: the number of its area, or free */
:is(.chip-badge-row, .chip-badge-free) { ${square(18)} ${icon(13)} display: inline-flex; ${CENTERED} flex-shrink: 0; border-radius: 4px; }
.chip-badge-row { color: ${QUIET}; background: ${tint(10)}; }
.chip-badge-free { color: #fff; background: var(--primary-color, rgba(76, 140, 110, 0.85)); }
.chip-badge-area { font-size: 11px; font-weight: 700; }
.chip-badge-area.a1 { color: var(--primary-color, #03a9f4); background: color-mix(in srgb, var(--primary-color, #03a9f4) 18%, transparent); }
.chip-badge-area.a2 { color: var(--warning-color, #ff9800); background: color-mix(in srgb, var(--warning-color, #ff9800) 22%, transparent); }
.vis-status { margin: 8px 0; ${icon(18)} }
.vis-status.on { color: var(--success-color, #43a047); }
.vis-status.off { color: ${QUIET}; }

/* The layouts with a small drawing of each */
.layout-tiles { margin-top: 8px; }
.layout-tiles + .tip-box { margin-bottom: 8px; }
.layout-tile { width: 100%; padding: 8px; border: 1px solid transparent; border-radius: ${BOX_RADIUS}; color: inherit; font: inherit; cursor: pointer; }
.layout-tile.active { border-color: ${ACCENT}; background: ${accent(0.08)}; }
.layout-art { width: 56px; height: 42px; }
.layout-art svg { width: 44px; height: 33px; fill: currentColor; }
.layout-art .lt-card { fill: currentColor; fill-opacity: 0.14; stroke: currentColor; stroke-opacity: 0.5; stroke-width: 1; }
.layout-art .lt-dashed { fill-opacity: 0; stroke-dasharray: 3 2; }
.layout-art .lt-sun { fill: #f5b000; }
.layout-check { flex-shrink: 0; margin-left: auto; color: ${ACCENT}; ${icon(20)} }
.chip-area-top { display: flex; align-items: flex-start; gap: 12px; }
.chip-area-layout { flex: 1; min-width: 180px; }
.chip-area-top .grid-picker, .image-place .grid-picker { margin: 0; }

/* Your pictures: previews, and the spot in the card */
.image-thumb-pic, .rule-thumb { border: 1px dashed ${LINE}; background: center / contain no-repeat ${tint(4)}; }
.image-thumb-pic.has, .rule-thumb.has { border-style: solid; }
.image-thumb-pic { display: grid; place-items: center; height: 72px; margin-bottom: 4px; border-radius: ${CONTROL_RADIUS}; }
.rule-thumb { flex: none; width: 36px; height: 28px; border-radius: 6px; }
.rule-images { margin-top: 12px; }
.image-place { display: flex; align-items: stretch; gap: 12px; }
.image-preview { position: relative; flex: 1; min-width: 160px; min-height: 96px; overflow: hidden; border-radius: ${BOX_RADIUS}; background: linear-gradient(#5b9fd6, #a9d2ef); }
.image-preview-img { position: absolute; aspect-ratio: 1; background: center / contain no-repeat; }
.image-preview-img.v-top { top: 6%; }
.image-preview-img.v-middle { top: 50%; transform: translateY(-50%); }
.image-preview-img.v-bottom { bottom: 0; }
.image-preview-img.h-left { left: 4%; }
.image-preview-img.h-center { left: 50%; translate: -50% 0; }
.image-preview-img.h-right { right: 4%; }
.card-picker-box { max-height: 520px; margin-top: 8px; padding: 8px; overflow: auto; border: 1px solid ${LINE}; border-radius: ${BOX_RADIUS}; }
`;

const FROM_LAYOUT = `
/* Grey: the value of the layout, not one of yours. */
.from-layout, .from-layout-area { opacity: 0.55; transition: opacity 0.15s; }
.from-layout:is(:hover, :focus-within), .from-layout-area:hover { opacity: 0.9; }
`;

export const editorStyles = unsafeCSS([TEXTS, SPACING, SURFACES, ROWS, FIELDS, BUTTONS, FOLDING, PICTURES, FROM_LAYOUT].join(""));
