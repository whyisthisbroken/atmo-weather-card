// Stand-ins for the parts of Home Assistant that the editor uses: icons, the
// switch, the expansion panel and the form with its selectors. They take the
// same properties and send the same events as the originals, so the editor
// runs here unchanged.
import { LitElement, css, html, nothing } from "lit";
import { live } from "lit/directives/live.js";
import YAML from "yaml";
import ICONS from "virtual:icons";

const define = (name, element) => customElements.get(name) || customElements.define(name, element);
const list = (v) => (v === undefined || v === null || v === "" ? [] : [].concat(v));

// The words of the stand-ins, in the language of the editor.
const DE = {
  "Search": "Suchen", "Nothing found": "Nichts gefunden", "Clear": "Leeren", "Choose an entity": "Entität auswählen",
  "Choose an attribute": "Attribut auswählen", "Choose an icon": "Icon auswählen", "Add": "Hinzufügen", "Use “{v}”": "„{v}“ verwenden",
  "Remove {v}": "{v} entfernen",
  "Default (more info)": "Standard (Details)", "More info": "Details anzeigen", "Toggle": "Umschalten", "Navigate": "Navigieren",
  "Open a URL": "URL öffnen", "Perform action": "Aktion ausführen", "Nothing": "Nichts", "Path": "Pfad", "URL": "URL", "Action": "Aktion",
  "This demo offers a small choice of icons. Home Assistant has all of them.": "Diese Demo bietet eine kleine Auswahl an Icons. Home Assistant kennt alle.",
  "In Home Assistant you pick the card from a list and get its own editor. Here you write its YAML.":
    "In Home Assistant wählst du die Karte aus einer Liste und bekommst ihren eigenen Editor. Hier schreibst du ihr YAML.",
};
const say = (hass, text, v) => {
  const german = String(hass?.locale?.language || hass?.language || "en").startsWith("de");
  return ((german && DE[text]) || text).replace("{v}", v ?? "");
};

// ── Icons ──
const path = (name) => ICONS[String(name || "").replace(/^mdi:/, "")] || ICONS["help-circle-outline"];
export const iconSvg = (name) =>
  `<svg viewBox="0 0 24 24" aria-hidden="true" style="width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px);display:block;fill:currentColor"><path d="${path(name)}"/></svg>`;
export const CONDITION_ICONS = {
  sunny: "mdi:weather-sunny", "clear-night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy",
  pouring: "mdi:weather-pouring", "lightning-rainy": "mdi:weather-lightning-rainy", lightning: "mdi:weather-lightning", snowy: "mdi:weather-snowy",
  "snowy-rainy": "mdi:weather-snowy-rainy", hail: "mdi:weather-hail", fog: "mdi:weather-fog", windy: "mdi:weather-windy",
};
const CLASS_ICONS = {
  temperature: "mdi:thermometer", humidity: "mdi:water-percent", wind_speed: "mdi:weather-windy", wind_direction: "mdi:compass-outline", distance: "mdi:eye",
  precipitation_intensity: "mdi:weather-pouring", atmospheric_pressure: "mdi:gauge", power: "mdi:flash", battery: "mdi:battery", pm25: "mdi:blur", door: "mdi:door-closed",
  timestamp: "mdi:clock-outline",
};
const DOMAIN_ICONS = { sun: "mdi:white-balance-sunny", person: "mdi:account", light: "mdi:lightbulb", binary_sensor: "mdi:radiobox-blank", sensor: "mdi:eye", weather: "mdi:weather-cloudy" };
export const entityIcon = (st) => {
  if (!st) return "mdi:help-circle-outline";
  const { icon, device_class: kind } = st.attributes || {};
  if (icon) return icon;
  const domain = st.entity_id.split(".")[0];
  if (domain === "weather") return CONDITION_ICONS[st.state] || DOMAIN_ICONS.weather;
  if (kind === "door" && st.state === "on") return "mdi:door-open";
  return CLASS_ICONS[kind] || DOMAIN_ICONS[domain] || "mdi:eye";
};
// The drawing goes into a shadow root, as in Home Assistant: children of its
// own would shift the nodes that the editor's templates count.
class IconElement extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }
  _show(name) {
    if (name === this._shown) return;
    this._shown = name;
    this.shadowRoot.innerHTML = `<style>:host{display:inline-flex;align-items:center;justify-content:center;vertical-align:middle}</style>${iconSvg(name)}`;
  }
}
define("ha-icon", class extends IconElement {
  static observedAttributes = ["icon"];
  get icon() { return this.getAttribute("icon"); }
  set icon(v) { this.setAttribute("icon", v ?? ""); }
  attributeChangedCallback() { this._show(this.getAttribute("icon")); }
});
define("ha-state-icon", class extends IconElement {
  set stateObj(o) { this._state = o; this._draw(); }
  get stateObj() { return this._state; }
  set icon(v) { this._icon = v; this._draw(); }
  set hass(_) {}
  _draw() { this._show(this._icon || entityIcon(this._state)); }
});

// ── Switch ── A label around it switches it too, like the original.
define("ha-switch", class extends LitElement {
  static formAssociated = true;
  static properties = { checked: { type: Boolean, reflect: true }, disabled: { type: Boolean, reflect: true } };
  static styles = css`
    :host { display: inline-block; flex: none; width: 44px; height: 24px; box-sizing: border-box; border-radius: 999px; cursor: pointer; position: relative;
      background: var(--ha-switch-background-color); border: 2px solid var(--ha-switch-border-color); transition: background 0.15s, border-color 0.15s; }
    :host([checked]) { background: var(--ha-switch-checked-background-color); border-color: var(--ha-switch-checked-background-color); }
    :host([disabled]) { opacity: 0.4; pointer-events: none; }
    :host(:focus-visible) { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    i { position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--ha-switch-thumb-background-color); transition: transform 0.15s, background 0.15s; }
    :host([checked]) i { transform: translateX(20px); background: var(--ha-switch-checked-thumb-background-color); }
    @media (prefers-reduced-motion: reduce) { :host, i { transition: none; } }
  `;
  constructor() {
    super();
    this.checked = false;
    this._internals = this.attachInternals();
    this._internals.role = "switch";
    this.addEventListener("click", () => this._flip());
    this.addEventListener("keydown", (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      this._flip();
    });
  }
  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute("tabindex")) this.tabIndex = 0;
  }
  _flip() {
    if (this.disabled) return;
    this.checked = !this.checked;
    this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
  }
  updated() { this._internals.ariaChecked = String(!!this.checked); }
  render() { return html`<i></i>`; }
});

// ── Expansion panel ──
define("ha-expansion-panel", class extends LitElement {
  static properties = { expanded: { type: Boolean, reflect: true }, outlined: { type: Boolean, reflect: true } };
  static styles = css`
    :host { display: block; }
    :host([outlined]) { border: 1px solid var(--divider-color); border-radius: 12px; }
    button { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 8px; width: 100%; min-height: 48px; padding: 4px 12px; cursor: pointer; border-radius: 11px; }
    button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    ::slotted([slot="header"]) { flex: 1; min-width: 0; }
    svg { width: 24px; height: 24px; flex: none; fill: var(--secondary-text-color); transition: transform 0.15s; }
    :host([expanded]) svg { transform: rotate(180deg); }
    .body { padding: 0 12px 12px; }
    .body[hidden] { display: none; }
    @media (prefers-reduced-motion: reduce) { svg { transition: none; } }
  `;
  _toggle() {
    this.expanded = !this.expanded;
    this.dispatchEvent(new CustomEvent("expanded-changed", { detail: { expanded: this.expanded }, bubbles: true, composed: true }));
  }
  render() {
    return html`<button type="button" aria-expanded=${this.expanded ? "true" : "false"} aria-controls="body" @click=${this._toggle}>
        <slot name="header"></slot><svg viewBox="0 0 24 24" aria-hidden="true"><path d=${path("mdi:chevron-down")}></path></svg>
      </button>
      <div class="body" id="body" ?hidden=${!this.expanded}><slot></slot></div>`;
  }
});

// ── A field that opens a list to search in (entity, attribute, icon) ──
const FIELD = css`
  :host { display: block; }
  * { box-sizing: border-box; }
  .field { position: relative; display: flex; align-items: center; min-height: 56px; border-radius: 4px 4px 0 0; background: var(--secondary-background-color);
    border-bottom: 1px solid var(--secondary-text-color); color: var(--primary-text-color); }
  .field:hover { border-bottom-color: var(--primary-text-color); }
  .field:focus-within { border-bottom-color: var(--primary-color); box-shadow: 0 1px 0 0 var(--primary-color); }
  .name { display: block; font-size: 12px; line-height: 1.3; color: var(--secondary-text-color); }
  .field:focus-within .name { color: var(--primary-color); }
  input, select, textarea, button { font: inherit; color: inherit; }
  .round { all: unset; box-sizing: border-box; flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; color: var(--secondary-text-color); --mdc-icon-size: 20px; }
  .round:hover { color: var(--primary-text-color); background: var(--divider-color); }
  .round:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
`;
class DemoPicker extends LitElement {
  static properties = {
    hass: { attribute: false }, items: { attribute: false }, value: {}, label: {}, placeholder: {}, hint: {}, custom: { type: Boolean },
    multiple: { type: Boolean }, disabled: { type: Boolean }, _query: { state: true }, _active: { state: true }, _open: { state: true },
  };
  static styles = [FIELD, css`
    .open { all: unset; box-sizing: border-box; flex: 1; min-width: 0; display: flex; align-items: center; gap: 12px; min-height: 55px; padding: 6px 4px 6px 12px; cursor: pointer; }
    .text { flex: 1; min-width: 0; }
    .value, .sub, .label { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .value { font-size: 15px; line-height: 1.35; }
    .value.empty, .sub { color: var(--secondary-text-color); }
    .sub { font-size: 12px; line-height: 1.3; }
    .arrow { flex: none; margin-right: 8px; color: var(--secondary-text-color); --mdc-icon-size: 22px; pointer-events: none; }
    [popover] { position: fixed; inset: auto; margin: 0; padding: 0; border: 1px solid var(--divider-color); border-radius: 12px; overflow: hidden;
      background: var(--card-background-color); color: var(--primary-text-color); box-shadow: 0 12px 36px rgba(0, 0, 0, 0.35); }
    [popover]:popover-open { display: flex; flex-direction: column; }
    .search { padding: 8px; border-bottom: 1px solid var(--divider-color); }
    .search input { width: 100%; padding: 9px 12px; border: 0; border-radius: 8px; background: var(--secondary-background-color); font-size: 16px; }
    .search input:focus-visible { outline: 2px solid var(--primary-color); }
    .options { overflow-y: auto; overscroll-behavior: contain; padding: 4px; }
    .option { display: flex; align-items: center; gap: 12px; padding: 7px 10px; border-radius: 8px; cursor: pointer; font-size: 14px; }
    .option ha-icon { color: var(--secondary-text-color); }
    .option.active { background: var(--secondary-background-color); }
    .option[aria-selected="true"] .label { color: var(--primary-color); font-weight: 600; }
    .none { padding: 14px; font-size: 14px; color: var(--secondary-text-color); }
    .hint { padding: 8px 12px; border-top: 1px solid var(--divider-color); font-size: 12px; line-height: 1.4; color: var(--secondary-text-color); }
  `];
  constructor() {
    super();
    this.items = [];
    this._query = "";
    this._active = 0;
  }
  get _shown() {
    const words = this._query.toLowerCase().split(/\s+/).filter(Boolean);
    const hits = this.items.filter((o) => words.every((w) => `${o.label} ${o.value}`.toLowerCase().includes(w)));
    const typed = this._query.trim();
    if (this.custom && typed && !this.items.some((o) => o.value === typed)) hits.push({ value: typed, label: say(this.hass, "Use “{v}”", typed) });
    return hits.slice(0, 200);
  }
  _place = () => {
    const box = this.renderRoot.querySelector("[popover]");
    const { left, width, top, bottom } = this.getBoundingClientRect();
    const below = innerHeight - bottom, above = top;
    const up = below < 260 && above > below;
    const wide = Math.min(Math.max(width, 280), innerWidth - 16);
    Object.assign(box.style, {
      width: `${wide}px`, left: `${Math.max(8, Math.min(left, innerWidth - wide - 8))}px`,
      top: up ? "auto" : `${bottom + 4}px`, bottom: up ? `${innerHeight - top + 4}px` : "auto",
      maxHeight: `${Math.max(160, Math.min(380, (up ? above : below) - 16))}px`,
    });
  };
  _onToggle(e) {
    const open = e.newState === "open";
    this._open = open;
    const listen = open ? addEventListener : removeEventListener;
    listen("scroll", this._place, true);
    listen("resize", this._place);
    if (!open) {
      this._query = "";
      // Back to the field, unless a click has moved the focus on.
      if (!document.activeElement || document.activeElement === document.body || this.renderRoot.activeElement) this.renderRoot.getElementById("open").focus({ preventScroll: true });
    }
  }
  _beforeToggle(e) {
    if (e.newState !== "open") return;
    this._open = true;
    this._place();
    this._active = Math.max(0, this._shown.findIndex((o) => o.value === this.value));
    this.updateComplete.then(() => this._showActive());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    removeEventListener("scroll", this._place, true);
    removeEventListener("resize", this._place);
  }
  _showActive() { this.renderRoot.querySelector(".option.active")?.scrollIntoView({ block: "nearest" }); }
  _pick(value) {
    this.renderRoot.querySelector("[popover]").hidePopover();
    this._send(value);
  }
  _send(value) { this.dispatchEvent(new CustomEvent("picked", { detail: value })); }
  _onKey(e) {
    const shown = this._shown;
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      this._active = (this._active + step + shown.length) % Math.max(1, shown.length);
      this.updateComplete.then(() => this._showActive());
    } else if (e.key === "Enter" && shown[this._active]) {
      e.preventDefault();
      this._pick(shown[this._active].value);
    }
  }
  render() {
    const { hass, value } = this;
    const chosen = this.items.find((o) => o.value === value) || (value ? { value, label: value } : null);
    const shown = this._open ? this._shown : [];
    return html`<div class="field">
        <button class="open" id="open" type="button" popovertarget="list" ?disabled=${this.disabled} aria-haspopup="listbox">
          ${chosen?.icon ? html`<ha-icon icon=${chosen.icon}></ha-icon>` : nothing}
          <span class="text">
            <span class="name">${this.label}</span>
            <span class="value ${chosen ? "" : "empty"}">${chosen ? chosen.label : this.placeholder}</span>
            ${chosen?.sub ? html`<span class="sub">${chosen.sub}</span>` : nothing}
          </span>
        </button>
        ${chosen
          ? html`<button class="round" type="button" title=${say(hass, "Clear")} aria-label="${say(hass, "Clear")}: ${this.label}" @click=${() => this._send(undefined)}><ha-icon icon="mdi:close"></ha-icon></button>`
          : nothing}
        <ha-icon class="arrow" icon=${this.multiple ? "mdi:plus" : "mdi:menu-down"}></ha-icon>
      </div>
      <div popover id="list" @beforetoggle=${this._beforeToggle} @toggle=${this._onToggle}>
        <div class="search">
          <input type="text" autofocus role="combobox" aria-expanded="true" aria-controls="options" aria-activedescendant="o${this._active}" autocomplete="off" spellcheck="false"
            aria-label=${this.label} placeholder=${say(hass, "Search")} .value=${live(this._query)}
            @input=${(e) => { this._query = e.target.value; this._active = 0; }} @keydown=${this._onKey} />
        </div>
        <div class="options" id="options" role="listbox">
          ${shown.length
            ? shown.map((o, i) => html`<div class="option ${i === this._active ? "active" : ""}" id="o${i}" role="option" aria-selected=${o.value === value ? "true" : "false"}
                @pointermove=${() => (this._active = i)} @click=${() => this._pick(o.value)}>
                ${o.icon ? html`<ha-icon icon=${o.icon}></ha-icon>` : nothing}
                <span class="text"><span class="label">${o.label}</span>${o.sub ? html`<span class="sub">${o.sub}</span>` : nothing}</span>
              </div>`)
            : html`<div class="none">${say(hass, "Nothing found")}</div>`}
        </div>
        ${this.hint ? html`<div class="hint">${this.hint}</div>` : nothing}
      </div>`;
  }
}
define("demo-picker", DemoPicker);

// ── The form ── One entry of SELECTORS per selector the editor asks for.
const ACTIONS = [
  ["", "Default (more info)"], ["more-info", "More info"], ["toggle", "Toggle"], ["navigate", "Navigate"], ["url", "Open a URL"],
  ["perform-action", "Perform action"], ["none", "Nothing"],
];
// The value an action needs besides its name.
const ACTION_FIELDS = { navigate: ["navigation_path", "Path", "/lovelace/0"], url: ["url_path", "URL", "https://…"], "perform-action": ["perform_action", "Action", "light.toggle"] };
const asOptions = (options) => (options || []).map((o) => (typeof o === "object" ? o : { value: o, label: o }));

const textInput = ({ label, value, write, type = "text", placeholder = "", multiline = false, step, disabled }) =>
  html`<label class="field text-field">
    <span class="name">${label}</span>
    ${multiline
      ? html`<textarea rows="5" spellcheck="false" .value=${live(value)} ?disabled=${disabled} @input=${(e) => write(e.target.value)}></textarea>`
      : html`<input type=${type} step=${step || nothing} placeholder=${placeholder} .value=${live(value)} ?disabled=${disabled} @input=${(e) => write(e.target.value)} />`}
  </label>`;
const selectInput = ({ label, value, options, write, disabled }) =>
  html`<label class="field select-field">
    <span class="name">${label}</span>
    <select ?disabled=${disabled} @change=${(e) => write(e.target.value)}>
      ${options.some((o) => o.value === value) ? nothing : html`<option value="" .selected=${true}></option>`}
      ${options.map((o) => html`<option value=${o.value} .selected=${live(o.value === value)}>${o.label}</option>`)}
    </select>
    <ha-icon icon="mdi:menu-down"></ha-icon>
  </label>`;

const SELECTORS = {
  text: ({ selector, value, ...field }) => textInput({ ...field, value: String(value ?? ""), multiline: selector.multiline }),
  number: ({ selector, value, write, ...field }) =>
    textInput({ ...field, value: String(value ?? ""), type: "number", step: selector.step || 1, write: (v) => write(v === "" ? undefined : Number(v)) }),
  time: ({ value, write, ...field }) =>
    textInput({ ...field, value: String(value ?? "").slice(0, 5), type: "time", write: (v) => write(v ? `${v}:00` : undefined) }),
  select: (field) => {
    const { selector, value, write, label, hass, disabled } = field;
    const options = asOptions(selector.options);
    if (selector.multiple && selector.mode === "list") {
      const chosen = list(value);
      return html`<fieldset ?disabled=${disabled}><legend>${label}</legend>
        ${options.map((o) => html`<label class="check"><input type="checkbox" .checked=${live(chosen.includes(o.value))}
          @change=${(e) => write(e.target.checked ? [...chosen, o.value] : chosen.filter((v) => v !== o.value))} /> ${o.label}</label>`)}
      </fieldset>`;
    }
    if (selector.multiple) {
      const chosen = list(value);
      const name = (v) => options.find((o) => o.value === v)?.label || v;
      return html`${chosen.length
          ? html`<div class="chosen">${chosen.map((v) => html`<span class="tag">${name(v)}<button class="round" type="button" aria-label=${say(hass, "Remove {v}", name(v))}
              @click=${() => write(chosen.filter((x) => x !== v))}><ha-icon icon="mdi:close"></ha-icon></button></span>`)}</div>`
          : nothing}
        <demo-picker multiple ?custom=${selector.custom_value} .hass=${hass} .label=${label} .placeholder=${say(hass, "Add")} .disabled=${disabled}
          .items=${options.filter((o) => !chosen.includes(o.value))} @picked=${(e) => e.detail && write([...chosen, e.detail])}></demo-picker>`;
    }
    if (selector.mode === "box")
      return html`<fieldset class="boxes" ?disabled=${disabled}><legend>${label}</legend>
        ${options.map((o) => html`<label class="check"><input type="radio" name=${field.name} .checked=${live(o.value === value)} @change=${() => write(o.value)} /> ${o.label}</label>`)}
      </fieldset>`;
    return selectInput({ label, value: value ?? "", options, write: (v) => write(v === "" && !options.some((o) => o.value === "") ? undefined : v), disabled });
  },
  entity: ({ selector, value, hass, ...field }) => {
    const domains = list(selector.domain);
    const kinds = list(selector.device_class);
    const items = Object.values(hass?.states || {})
      .filter((st) => !domains.length || domains.includes(st.entity_id.split(".")[0]))
      .filter((st) => !kinds.length || kinds.includes(st.attributes.device_class))
      .filter((st) => !selector.include_entities || selector.include_entities.includes(st.entity_id))
      .map((st) => ({ value: st.entity_id, label: st.attributes.friendly_name || st.entity_id, sub: st.entity_id, icon: entityIcon(st) }));
    return html`<demo-picker custom .hass=${hass} .label=${field.label} .items=${items} .value=${value} .disabled=${field.disabled}
      .placeholder=${say(hass, "Choose an entity")} @picked=${(e) => field.write(e.detail)}></demo-picker>`;
  },
  attribute: ({ selector, value, hass, context, ...field }) => {
    const st = hass?.states?.[selector.entity_id || context.filter_entity];
    const hidden = ["friendly_name", "icon", "device_class", "options", "supported_features", "attribution"];
    const items = Object.keys(st?.attributes || {})
      .filter((a) => !hidden.includes(a) && !/_unit$/.test(a))
      .map((a) => ({ value: a, label: hass.formatEntityAttributeName(st, a), sub: hass.formatEntityAttributeValue(st, a) }));
    return html`<demo-picker custom .hass=${hass} .label=${field.label} .items=${items} .value=${value} .disabled=${field.disabled || !st}
      .placeholder=${say(hass, "Choose an attribute")} @picked=${(e) => field.write(e.detail)}></demo-picker>`;
  },
  icon: ({ value, hass, ...field }) => {
    const items = Object.keys(ICONS).map((n) => ({ value: `mdi:${n}`, label: `mdi:${n}`, icon: `mdi:${n}` }));
    return html`<demo-picker custom .hass=${hass} .label=${field.label} .items=${items} .value=${value} .disabled=${field.disabled} .placeholder=${say(hass, "Choose an icon")}
      .hint=${say(hass, "This demo offers a small choice of icons. Home Assistant has all of them.")} @picked=${(e) => field.write(e.detail)}></demo-picker>`;
  },
  ui_action: ({ value, hass, write, label, disabled }) => {
    const action = value?.action || "";
    const extra = ACTION_FIELDS[action];
    return html`${selectInput({
      label, disabled, value: action, options: ACTIONS.map(([v, text]) => ({ value: v, label: say(hass, text) })),
      write: (v) => write(v ? { action: v } : undefined),
    })}
    ${extra ? textInput({ label: say(hass, extra[1]), placeholder: extra[2], value: String(value[extra[0]] ?? ""), write: (v) => write({ ...value, [extra[0]]: v }) }) : nothing}`;
  },
  object: ({ value, hass, write }) => html`<demo-yaml .value=${value} @changed=${(e) => write(e.detail)}></demo-yaml>
    <p class="helper">${say(hass, "In Home Assistant you pick the card from a list and get its own editor. Here you write its YAML.")}</p>`,
};

define("ha-form", class extends LitElement {
  static properties = {
    hass: { attribute: false }, data: { attribute: false }, schema: { attribute: false }, disabled: { type: Boolean },
    computeLabel: { attribute: false }, computeHelper: { attribute: false },
  };
  static styles = [FIELD, css`
    .form { display: grid; gap: 16px; }
    .grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }
    .entry { min-width: 0; }
    .entry > * + * { margin-top: 8px; }
    .text-field, .select-field { flex-direction: column; align-items: stretch; justify-content: center; padding: 7px 12px 6px; }
    .text-field input, .text-field textarea, select { width: 100%; padding: 1px 0 0; border: 0; background: none; outline: none; font-size: 16px; line-height: 1.4; }
    textarea { resize: vertical; font-family: ui-monospace, Consolas, monospace; font-size: 13px; }
    ::placeholder { color: var(--secondary-text-color); opacity: 0.8; }
    select { appearance: none; cursor: pointer; padding-right: 26px; text-overflow: ellipsis; }
    option { background: var(--card-background-color); color: var(--primary-text-color); }
    .select-field ha-icon { position: absolute; right: 8px; bottom: 7px; color: var(--secondary-text-color); pointer-events: none; --mdc-icon-size: 22px; }
    .helper { margin: 4px 12px 0; font-size: 12px; line-height: 1.4; color: var(--secondary-text-color); }
    fieldset { margin: 0; padding: 0; border: 0; display: grid; gap: 2px; }
    fieldset.boxes { grid-template-columns: 1fr 1fr; gap: 8px; }
    legend { padding: 0; margin-bottom: 6px; font-size: 13px; }
    .check { display: flex; align-items: center; gap: 10px; min-height: 36px; font-size: 14px; cursor: pointer; }
    .boxes .check { padding: 0 12px; min-height: 44px; border: 1px solid var(--divider-color); border-radius: 8px; }
    .boxes .check:has(:checked) { border-color: var(--primary-color); }
    .check input { width: 18px; height: 18px; margin: 0; accent-color: var(--primary-color); }
    .chosen { display: flex; flex-wrap: wrap; gap: 6px; }
    .tag { display: inline-flex; align-items: center; padding-left: 12px; border-radius: 999px; background: var(--secondary-background-color); font-size: 13px; }
    .tag .round { width: 32px; height: 32px; --mdc-icon-size: 16px; }
  `];
  _write(name, value) {
    this.data = { ...this.data, [name]: value };
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: this.data }, bubbles: true, composed: true }));
  }
  _entry = (schema) => {
    if (schema.type === "grid") return html`<div class="grid">${schema.schema.map(this._entry)}</div>`;
    const [kind] = Object.keys(schema.selector || {});
    const draw = SELECTORS[kind];
    if (!draw) {
      console.error(`Editor demo: no stand-in for the selector "${kind}" (${schema.name})`);
      return nothing;
    }
    const data = this.data || {};
    const helper = this.computeHelper?.(schema);
    const context = Object.fromEntries(Object.entries(schema.context || {}).map(([key, field]) => [key, data[field]]));
    // An emptied field has no value, as in Home Assistant.
    const write = (value) => this._write(schema.name, value === "" && kind !== "select" ? undefined : value);
    const field = { name: schema.name, label: this.computeLabel?.(schema, data) ?? schema.name, selector: schema.selector[kind] || {}, value: data[schema.name],
      hass: this.hass, disabled: this.disabled, context, write };
    return html`<div class="entry" data-name=${schema.name}>${draw(field)} ${helper ? html`<div class="helper">${helper}</div>` : nothing}</div>`;
  };
  render() { return html`<div class="form">${(this.schema || []).map(this._entry)}</div>`; }
});

// ── YAML to type in ── It keeps the text while it is typed and sends only what can be read.
// Home Assistant reads dashboards in YAML mode by the rules of YAML 1.1, where a
// bare on or 08:00 is no text, so those get their quotes.
export const toYaml = (value) => YAML.stringify(value, { lineWidth: 0, version: "1.1" });
define("demo-yaml", class extends LitElement {
  static properties = { value: { attribute: false }, rows: { type: Number }, label: {}, _error: { state: true } };
  static styles = css`
    :host { display: block; }
    textarea { box-sizing: border-box; width: 100%; min-height: 120px; padding: 12px 14px; border: 1px solid var(--divider-color); border-radius: 8px; resize: vertical;
      background: var(--code-background, var(--secondary-background-color)); color: var(--primary-text-color); font: 13px/1.6 ui-monospace, "SFMono-Regular", "Cascadia Mono", Consolas, monospace; tab-size: 2; white-space: pre; }
    textarea:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -1px; }
    .error { margin: 6px 0 0; font-size: 13px; color: var(--error-color); }
  `;
  get text() { return this._text ?? ""; }
  willUpdate(changed) {
    if (!changed.has("value")) return;
    const sent = JSON.stringify(this.value);
    if (sent === this._sent) return;
    // Never under the hands of someone typing: the editor adds missing options.
    if (this.renderRoot?.activeElement) return;
    this._rewrite();
  }
  _rewrite() {
    this._sent = JSON.stringify(this.value);
    this._text = toYaml(this.value ?? {});
    this._error = null;
  }
  // Left the field: show what the card has now. Text with an error stays.
  _onBlur() {
    if (this._error || JSON.stringify(this.value) === this._sent) return;
    this._rewrite();
    this.requestUpdate();
  }
  _onInput(e) {
    this._text = e.target.value;
    try {
      const value = YAML.parse(this._text);
      if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("This is no card configuration.");
      this._error = null;
      this._sent = JSON.stringify(value);
      this.dispatchEvent(new CustomEvent("changed", { detail: value }));
    } catch (error) {
      this._error = String(error.message).split("\n")[0];
    }
  }
  render() {
    return html`<textarea rows=${this.rows || 6} spellcheck="false" autocapitalize="off" aria-label=${this.label || "YAML"} aria-invalid=${this._error ? "true" : "false"}
        .value=${live(this._text ?? "")} @input=${this._onInput} @blur=${this._onBlur}></textarea>
      ${this._error ? html`<p class="error" role="alert">${this._error}</p>` : nothing}`;
  }
});
