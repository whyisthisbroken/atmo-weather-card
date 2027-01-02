// Seasons, off unless `seasonal` is set:
// - Christmas: fairy lights along the top edge from 1 December to 6 January,
//   a sleigh with its reindeer across the moon until the night of 25 December,
//   the star on 24 and 25 December.
// - New Year's Eve: a few rockets from sunset, the show around midnight.
// - Halloween (25 to 31 October): pumpkin lanterns and a witch on her broom
//   with a green comet tail.
// - The nights of the big meteor showers: many more shooting stars, all
//   flying away from the shower's radiant.
// The date is read in the time zone Home Assistant shows.

import { readFlag } from "./atmo-weather-config.js";
import { timeZoneOf } from "./atmo-weather-conditions.js";
import { trailPoints } from "./atmo-weather-animations.js";

const TWO_PI = Math.PI * 2;

export const SEASONAL_MODES = Object.freeze(["off", "auto", "christmas", "new_year", "halloween", "meteors"]);
export const SEASONAL_PARTS = Object.freeze(["lights", "flyovers", "star", "fireworks", "meteors"]);

// Reads the seasonal options. Each part is on unless its switch is off.
export function seasonsConfig(config) {
  const raw = typeof config.seasonal === "string" ? config.seasonal.trim().toLowerCase() : "";
  const mode = SEASONAL_MODES.includes(raw) ? raw : "off";
  const parts = {};
  for (const p of SEASONAL_PARTS) parts[p] = readFlag(config["seasonal_" + p], true);
  return {
    mode,
    lightsStyle: config.seasonal_lights_style === "multi" ? "multi" : "warm",
    parts,
  };
}

// Takes the options over and starts the seasons afresh.
export function applySeasons(card, config) {
  const s = seasonsConfig(config);
  card._seasonal = s.mode;
  card._seasonLightsStyle = s.lightsStyle;
  card._seasonParts = s.parts;
  card._seasonLights = null;
  card._seasonAt = 0;
  card._season = null;
  card._meteorBoost = 1;
  card._meteorRadiant = null;
  if (s.mode === "off" || !s.parts.flyovers) card._sleigh = null;
  if (s.mode === "off" || !s.parts.fireworks) card._fw = null;
}

// ---------- calendar ----------

// Meteor showers: month, peak day, days around the peak, where the radiant
// stands on the card (x share, y share; negative y is above the card).
const SHOWERS = [
  { name: "Quadrantids", m: 1, d: 3, span: 1, rx: 0.15, ry: -0.4 },
  { name: "Lyrids", m: 4, d: 22, span: 1, rx: 0.8, ry: -0.3 },
  { name: "Eta Aquariids", m: 5, d: 6, span: 1, rx: 0.9, ry: -0.2 },
  { name: "Perseids", m: 8, d: 12, span: 2, rx: 0.2, ry: -0.5 },
  { name: "Orionids", m: 10, d: 21, span: 1, rx: 0.75, ry: -0.35 },
  { name: "Leonids", m: 11, d: 17, span: 1, rx: 0.7, ry: -0.4 },
  { name: "Geminids", m: 12, d: 14, span: 1, rx: 0.3, ry: -0.45 },
];

function dayOfYear(m, d) {
  return Math.round((Date.UTC(2001, m - 1, d) - Date.UTC(2001, 0, 1)) / 864e5);
}

// Month, day and hour of `date` in a time zone (undefined = the browser's).
const formatters = new Map();
export function datePartsAt(date, timeZone) {
  try {
    let f = formatters.get(timeZone || "");
    if (!f) {
      f = new Intl.DateTimeFormat("en-US", {
        timeZone: timeZone || undefined,
        hourCycle: "h23",
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
      formatters.set(timeZone || "", f);
    }
    const parts = f.formatToParts(date);
    const get = (type) => Number((parts.find((p) => p.type === type) || {}).value);
    return { m: get("month"), d: get("day"), hour: get("hour") + get("minute") / 60 + get("second") / 3600 };
  } catch (e) {
    return {
      m: date.getMonth() + 1,
      d: date.getDate(),
      hour: date.getHours() + date.getMinutes() / 60 + date.getSeconds() / 3600,
    };
  }
}

// What the date brings, in the given time zone.
export function seasonAt(date, mode, timeZone) {
  const none = { christmas: false, sleigh: false, eve: false, nye: 0, halloween: false, meteors: null };
  if (!mode || mode === "off") return none;
  const { m, d, hour } = datePartsAt(date, timeZone);
  // A night belongs to the evening it starts on: before 06:00 it is still
  // the night of the day before.
  const night = hour < 6 ? datePartsAt(new Date(date.getTime() - 864e5), timeZone) : { m, d };
  const nm = night.m,
    nd = night.d;
  if (mode === "christmas") return { ...none, christmas: true, sleigh: true, eve: true };
  if (mode === "new_year") return { ...none, christmas: true, nye: 1 };
  if (mode === "halloween") return { ...none, halloween: true };
  if (mode === "meteors") return { ...none, meteors: { ...SHOWERS[6], boost: 6 } };
  const christmas = m === 12 || (m === 1 && d <= 6);
  // The lights stay until Epiphany, Santa is done after Christmas night.
  const sleigh = nm === 12 && nd <= 25;
  const eve = nm === 12 && (nd === 24 || nd === 25);
  // Fireworks: a few rockets on the 31st as soon as it is night on the card,
  // so from sunset (14:00 is only the limit for the polar night), the show
  // from 23:45 to 00:30, then fewer and fewer until 02:00.
  let nye = 0;
  if (m === 12 && d === 31 && hour >= 14) nye = hour >= 23.75 ? 1 : 0.06;
  else if (m === 1 && d === 1 && hour < 2) nye = hour < 0.5 ? 1 : 0.9 * ((2 - hour) / 1.5) ** 2;
  // Halloween night lasts until the morning of 1 November.
  const halloween = nm === 10 && nd >= 25;
  let meteors = null;
  const today = dayOfYear(nm, nd);
  for (const sh of SHOWERS) {
    const off = Math.abs(today - dayOfYear(sh.m, sh.d));
    if (off <= sh.span) meteors = { ...sh, boost: off === 0 ? 6 : 3 };
  }
  return { christmas, sleigh, eve, nye, halloween, meteors };
}

// ---------- fairy lights ----------

const WARM = ["255,206,140"];
const MULTI = ["255,70,70", "80,220,120", "255,196,80", "90,160,255", "255,120,210"];

function glowSprite(rgb) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},0.95)`);
  grad.addColorStop(0.18, `rgba(${rgb},0.55)`);
  grad.addColorStop(0.5, `rgba(${rgb},0.14)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

const PUMPKIN = ["255,150,40"];

function buildLights(w, style) {
  const palette = style === "multi" ? MULTI : style === "pumpkin" ? PUMPKIN : WARM;
  const swags = Math.max(2, Math.round(w / 170));
  const inset = 10;
  const span = (w - inset * 2) / swags;
  const sag = Math.min(16, 7 + span * 0.045);
  const bulbs = [];
  const perSwag = Math.max(5, Math.round(span / 24));
  let n = 0;
  for (let s = 0; s < swags; s++) {
    const x0 = inset + s * span;
    for (let i = 0; i < perSwag; i++) {
      const t = (i + 0.5) / perSwag;
      const x = x0 + t * span;
      const y = 2 + sag * 4 * t * (1 - t);
      // The wire's slope, so the bulb hangs a little off true.
      const slope = sag * 4 * (1 - 2 * t) / span;
      bulbs.push({
        x,
        y,
        tilt: Math.atan(slope) * 0.6 + (((n * 7919) % 13) / 13 - 0.5) * 0.5,
        rgb: palette[n % palette.length],
        phase: (n * 2.399) % TWO_PI,
        speed: 0.6 + ((n * 37) % 11) / 22,
      });
      n++;
    }
  }
  return {
    w,
    style,
    swags,
    span,
    sag,
    inset,
    bulbs,
    sprites: Object.fromEntries(palette.map((rgb) => [rgb, glowSprite(rgb)])),
  };
}

export function drawLights(card, ctx, w, h, t) {
  const style = card._seasonLightsStyle || "warm";
  let L = card._seasonLights;
  if (!L || L.w !== w || L.style !== style) L = card._seasonLights = buildLights(w, style);
  const night = card._isTimeNight;
  const dark = card._isThemeDark;
  ctx.save();
  // The wire.
  ctx.strokeStyle = dark ? "rgba(20,30,24,0.85)" : "rgba(40,52,44,0.75)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  for (let s = 0; s < L.swags; s++) {
    const x0 = L.inset + s * L.span,
      x1 = x0 + L.span;
    ctx.moveTo(x0, 2);
    ctx.quadraticCurveTo((x0 + x1) / 2, 2 + L.sag * 2, x1, 2);
  }
  ctx.stroke();
  // A little hook where two swags meet.
  ctx.fillStyle = ctx.strokeStyle;
  for (let s = 0; s <= L.swags; s++) {
    ctx.beginPath();
    ctx.arc(L.inset + s * L.span, 2, 1.4, 0, TWO_PI);
    ctx.fill();
  }
  // Glow first, additive, then the glass on top.
  const glowScale = night ? 1 : 0.45;
  ctx.globalCompositeOperation = "lighter";
  for (let bi = 0; bi < L.bulbs.length; bi++) {
    const b = L.bulbs[bi];
    const bright = 0.72 + 0.28 * Math.sin(t * b.speed + b.phase);
    if (style === "pumpkin" && bi % 2) { b._bright = bright; continue; }
    b._bright = bright;
    const r = (night ? 15 : 9) * (0.85 + 0.15 * bright) * (style === "pumpkin" ? 1.25 : 1);
    const drop = style === "pumpkin" ? 6.4 : 4.5;
    const bx = b.x + Math.sin(b.tilt) * drop,
      by = b.y + Math.cos(b.tilt) * drop;
    ctx.globalAlpha = bright * glowScale;
    ctx.drawImage(L.sprites[b.rgb], bx - r, by - r, r * 2, r * 2);
  }
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = 1;
  if (style === "pumpkin") {
    drawPumpkins(ctx, L, night, dark);
    ctx.restore();
    return;
  }
  for (const b of L.bulbs) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.tilt);
    // Socket.
    ctx.fillStyle = dark ? "rgb(28,40,32)" : "rgb(46,60,50)";
    ctx.fillRect(-1.3, 0, 2.6, 2.4);
    // Bulb.
    const lit = 0.55 + 0.45 * b._bright;
    ctx.fillStyle = `rgba(${b.rgb},${(night ? 0.9 : 0.8) * lit + 0.1})`;
    ctx.beginPath();
    ctx.ellipse(0, 4.6, 2.1, 2.9, 0, 0, TWO_PI);
    ctx.fill();
    // Hot core.
    ctx.fillStyle = `rgba(255,250,235,${0.65 * lit})`;
    ctx.beginPath();
    ctx.ellipse(-0.4, 4.0, 0.8, 1.2, 0, 0, TWO_PI);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

// Little jack-o'-lanterns instead of bulbs: an orange gourd with ribs, a
// stem, and a face that glows from inside.
function drawPumpkins(ctx, L, night, dark) {
  for (let i = 0; i < L.bulbs.length; i++) {
    // Every second bulb place, so the gourds have room.
    if (i % 2) continue;
    const b = L.bulbs[i];
    const lit = 0.55 + 0.45 * b._bright;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.tilt * 0.5);
    ctx.scale(1.3, 1.3);
    ctx.strokeStyle = dark ? "rgb(28,40,32)" : "rgb(46,60,50)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 2.2);
    ctx.stroke();
    // Stem.
    ctx.fillStyle = "rgb(70,95,40)";
    ctx.fillRect(-0.7, 1.6, 1.4, 1.6);
    // Body: three overlapping lobes.
    const body = night ? "rgb(214,104,22)" : "rgb(232,122,30)";
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.ellipse(-1.7, 6.4, 2.4, 3.1, 0, 0, TWO_PI);
    ctx.ellipse(1.7, 6.4, 2.4, 3.1, 0, 0, TWO_PI);
    ctx.fill();
    ctx.fillStyle = night ? "rgb(232,120,30)" : "rgb(246,140,44)";
    ctx.beginPath();
    ctx.ellipse(0, 6.4, 2.2, 3.3, 0, 0, TWO_PI);
    ctx.fill();
    // Face: two triangle eyes and a jagged grin.
    ctx.fillStyle = night ? `rgba(255,226,120,${0.65 + 0.35 * lit})` : "rgba(80,40,10,0.85)";
    ctx.beginPath();
    ctx.moveTo(-2.0, 5.8); ctx.lineTo(-0.7, 5.8); ctx.lineTo(-1.35, 4.7); ctx.closePath();
    ctx.moveTo(2.0, 5.8); ctx.lineTo(0.7, 5.8); ctx.lineTo(1.35, 4.7); ctx.closePath();
    ctx.moveTo(-2.2, 7.0); ctx.lineTo(2.2, 7.0); ctx.lineTo(1.4, 8.4); ctx.lineTo(0.6, 7.7);
    ctx.lineTo(0, 8.5); ctx.lineTo(-0.6, 7.7); ctx.lineTo(-1.4, 8.4); ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// ---------- the Christmas star ----------

export function drawStar(card, ctx, w, h, t) {
  const fade = card._layerFadeProgress ? card._layerFadeProgress.stars : 1;
  if (!card._isTimeNight || fade <= 0.05) return;
  // Opposite the moon, high up.
  const moon = card._getCelestialPosition(w, h);
  const x = moon.x > w / 2 ? w * 0.22 : w * 0.78;
  const y = h * 0.22;
  const tw = 0.85 + 0.15 * Math.sin(t * 1.7) * Math.sin(t * 0.53 + 1);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = fade * tw;
  const g = ctx.createRadialGradient(x, y, 0, x, y, 26);
  g.addColorStop(0, "rgba(255,248,225,0.9)");
  g.addColorStop(0.12, "rgba(255,236,190,0.45)");
  g.addColorStop(1, "rgba(255,220,160,0)");
  ctx.fillStyle = g;
  ctx.fillRect(x - 26, y - 26, 52, 52);
  // Four long rays and four short ones.
  const ray = (len, width, angle, a) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const lg = ctx.createLinearGradient(0, -len, 0, len);
    lg.addColorStop(0, "rgba(255,244,215,0)");
    lg.addColorStop(0.5, `rgba(255,250,235,${a})`);
    lg.addColorStop(1, "rgba(255,244,215,0)");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, -len);
    ctx.lineTo(width, 0);
    ctx.lineTo(0, len);
    ctx.lineTo(-width, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  ray(30 * tw, 1.3, 0, 0.9);
  ray(22 * tw, 1.2, Math.PI / 2, 0.85);
  ray(9, 0.8, Math.PI / 4, 0.6);
  ray(9, 0.8, -Math.PI / 4, 0.6);
  ctx.fillStyle = "rgba(255,255,250,1)";
  ctx.beginPath();
  ctx.arc(x, y, 1.8, 0, TWO_PI);
  ctx.fill();
  ctx.restore();
}

// ---------- the sleigh ----------

function reindeer(ctx, x, y, s, phase) {
  // Body, neck, head and antlers, facing right; legs gallop.
  ctx.beginPath();
  ctx.ellipse(x, y, 5.2 * s, 2.1 * s, -0.08, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 3.6 * s, y - 1.0 * s);
  ctx.lineTo(x + 5.8 * s, y - 4.4 * s);
  ctx.lineTo(x + 7.4 * s, y - 4.0 * s);
  ctx.lineTo(x + 5.4 * s, y + 0.2 * s);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(x + 7.2 * s, y - 4.6 * s, 1.9 * s, 1.0 * s, 0.25, 0, TWO_PI);
  ctx.fill();
  ctx.lineWidth = 0.7 * s;
  ctx.beginPath();
  ctx.moveTo(x + 6.4 * s, y - 5.3 * s);
  ctx.lineTo(x + 5.6 * s, y - 8.4 * s);
  ctx.moveTo(x + 5.9 * s, y - 7.0 * s);
  ctx.lineTo(x + 4.4 * s, y - 7.8 * s);
  ctx.moveTo(x + 5.75 * s, y - 7.7 * s);
  ctx.lineTo(x + 6.9 * s, y - 9.0 * s);
  ctx.stroke();
  // Tail.
  ctx.beginPath();
  ctx.moveTo(x - 5 * s, y - 0.6 * s);
  ctx.lineTo(x - 6.6 * s, y - 1.6 * s);
  ctx.stroke();
  // Legs: front pair reaches forward, back pair kicks back.
  const a = Math.sin(phase),
    b = Math.sin(phase + Math.PI * 0.85);
  ctx.lineWidth = 0.85 * s;
  ctx.beginPath();
  ctx.moveTo(x + 3.2 * s, y + 1.2 * s);
  ctx.lineTo(x + (4.6 + 2.6 * a) * s, y + (4.8 - Math.abs(a)) * s);
  ctx.moveTo(x + 2.4 * s, y + 1.4 * s);
  ctx.lineTo(x + (3.2 + 2.0 * b) * s, y + (5.0 - Math.abs(b)) * s);
  ctx.moveTo(x - 3.2 * s, y + 1.2 * s);
  ctx.lineTo(x + (-5.2 - 2.4 * a) * s, y + (4.6 - Math.abs(a)) * s);
  ctx.moveTo(x - 2.4 * s, y + 1.4 * s);
  ctx.lineTo(x + (-4.2 - 2.0 * b) * s, y + (4.9 - Math.abs(b)) * s);
  ctx.stroke();
}

function sleighShape(ctx, x, y, s) {
  // Runner with a curl at the front, the box, Santa and his sack.
  ctx.lineWidth = 0.9 * s;
  ctx.beginPath();
  ctx.moveTo(x - 9 * s, y + 4.2 * s);
  ctx.lineTo(x + 6 * s, y + 4.2 * s);
  ctx.quadraticCurveTo(x + 10 * s, y + 4.2 * s, x + 9.4 * s, y + 0.8 * s);
  ctx.quadraticCurveTo(x + 8.6 * s, y - 1 * s, x + 7.6 * s, y + 0.6 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 6 * s, y + 4.2 * s);
  ctx.lineTo(x - 6 * s, y + 2.6 * s);
  ctx.moveTo(x + 3.5 * s, y + 4.2 * s);
  ctx.lineTo(x + 3.5 * s, y + 2.6 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 8.6 * s, y - 2.8 * s);
  ctx.quadraticCurveTo(x - 9.2 * s, y + 2.8 * s, x - 5 * s, y + 2.8 * s);
  ctx.lineTo(x + 5.4 * s, y + 2.8 * s);
  ctx.quadraticCurveTo(x + 7.6 * s, y + 2.4 * s, x + 7.2 * s, y - 0.4 * s);
  ctx.lineTo(x + 3 * s, y - 0.4 * s);
  ctx.lineTo(x + 1.6 * s, y - 2.0 * s);
  ctx.closePath();
  ctx.fill();
  // Sack.
  ctx.beginPath();
  ctx.ellipse(x - 5.6 * s, y - 4.0 * s, 3.0 * s, 2.8 * s, -0.3, 0, TWO_PI);
  ctx.fill();
  // Santa: body, head, hat with its tip.
  ctx.beginPath();
  ctx.ellipse(x - 0.6 * s, y - 3.4 * s, 2.6 * s, 3.2 * s, 0.1, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x + 0.2 * s, y - 7.4 * s, 1.6 * s, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 1.4 * s, y - 8.1 * s);
  ctx.lineTo(x + 1.8 * s, y - 8.4 * s);
  ctx.lineTo(x - 2.6 * s, y - 10.6 * s);
  ctx.closePath();
  ctx.fill();
  // Reins to the team.
  ctx.lineWidth = 0.45 * s;
  ctx.beginPath();
  ctx.moveTo(x + 1.4 * s, y - 4.6 * s);
  ctx.quadraticCurveTo(x + 8 * s, y - 2.5 * s, x + 14 * s, y - 1.2 * s);
  ctx.stroke();
}

function witchShape(ctx, s, phase) {
  // Broom: a long handle and a fan of bristles at the back.
  ctx.lineWidth = 0.9 * s;
  ctx.beginPath();
  ctx.moveTo(-14 * s, 1.6 * s);
  ctx.lineTo(16 * s, -0.6 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-12 * s, 1.2 * s);
  ctx.lineTo(-21 * s, -1.6 * s);
  ctx.lineTo(-22 * s, 2.2 * s);
  ctx.lineTo(-21 * s, 5.4 * s);
  ctx.closePath();
  ctx.fill();
  // Cape blowing back, moving a little.
  const flap = Math.sin(phase * 0.5) * 1.2 * s;
  ctx.beginPath();
  ctx.moveTo(1.5 * s, -7.5 * s);
  ctx.quadraticCurveTo(-6 * s, -6 * s + flap, -11 * s, -3.5 * s + flap);
  ctx.lineTo(-6 * s, -1.2 * s);
  ctx.lineTo(2 * s, 0.4 * s);
  ctx.closePath();
  ctx.fill();
  // Body leaning forward, legs down along the broom.
  ctx.beginPath();
  ctx.ellipse(1.2 * s, -4 * s, 2.6 * s, 4 * s, 0.35, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(4.5 * s, 3 * s);
  ctx.lineTo(6.5 * s, 2.8 * s);
  ctx.lineTo(2 * s, -1 * s);
  ctx.closePath();
  ctx.fill();
  // Head with a long nose, and the pointed hat with its brim.
  ctx.beginPath();
  ctx.arc(3.6 * s, -9 * s, 1.8 * s, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(5 * s, -9.4 * s);
  ctx.lineTo(7 * s, -8.6 * s);
  ctx.lineTo(5 * s, -8.4 * s);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0.4 * s, -10.2 * s);
  ctx.lineTo(7.4 * s, -10.9 * s);
  ctx.lineTo(6.6 * s, -11.6 * s);
  ctx.lineTo(1 * s, -11.4 * s);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(2 * s, -11.2 * s);
  ctx.lineTo(5.6 * s, -11.5 * s);
  ctx.quadraticCurveTo(2.4 * s, -14 * s, -1.6 * s, -16.4 * s);
  ctx.closePath();
  ctx.fill();
  // An arm forward to the broom.
  ctx.lineWidth = 1.1 * s;
  ctx.beginPath();
  ctx.moveTo(2.4 * s, -5.6 * s);
  ctx.lineTo(7.5 * s, -1.6 * s);
  ctx.stroke();
  // The cat on the back of the broom.
  ctx.beginPath();
  ctx.ellipse(-8.5 * s, -0.6 * s, 1.9 * s, 1.4 * s, 0, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-7.2 * s, -2.4 * s, 1.1 * s, 0, TWO_PI);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-7.9 * s, -3.1 * s); ctx.lineTo(-7.8 * s, -4.3 * s); ctx.lineTo(-7.3 * s, -3.3 * s);
  ctx.moveTo(-6.9 * s, -3.2 * s); ctx.lineTo(-6.5 * s, -4.3 * s); ctx.lineTo(-6.3 * s, -3.1 * s);
  ctx.fill();
  ctx.lineWidth = 0.6 * s;
  ctx.beginPath();
  ctx.moveTo(-10.2 * s, -0.8 * s);
  ctx.quadraticCurveTo(-12.5 * s, -2 * s, -11.6 * s, -4.4 * s);
  ctx.stroke();
}

// Calls `add` `rate` times on average, also for more than one per frame.
function emit(rate, add) {
  for (let n = rate; n > 0; n--) if (Math.random() < n) add();
}

// Green comet tail from the bristles, like the sleigh's glitter but brighter:
// soft green puffs are left behind at the broom, grow and fade, so the tail
// widens and dims towards its end; a short bright core sits at the broom and
// green sparks drift down from it.
let TAIL_SPRITE = null;
function tailSprite() {
  if (TAIL_SPRITE) return TAIL_SPRITE;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(190,255,190,1)");
  g.addColorStop(0.3, "rgba(110,255,140,0.55)");
  g.addColorStop(1, "rgba(60,255,110,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 64, 64);
  TAIL_SPRITE = c;
  return c;
}

function drawWitchTail(card, ctx, sl, y, fade, fs) {
  const s2 = sl.s * 1.15;
  const bx = sl.x - sl.dir * 21.5 * s2;
  const by = y + 1.8 * s2;
  if (!sl.puffs) sl.puffs = [];
  if (!sl.core) sl.core = [];
  const P = sl.puffs;
  // Two puffs per frame at 30 fps; they hang back a little and spread slowly.
  emit(2 * fs, () =>
    P.push({
      x: bx + (Math.random() - 0.5) * 2 * s2,
      y: by + (Math.random() - 0.5) * 2 * s2,
      vx: -sl.dir * (0.05 + Math.random() * 0.25),
      vy: (Math.random() - 0.5) * 0.14 + 0.02,
      life: 1,
      decay: 0.0075 + Math.random() * 0.003,
    }));
  emit(0.6 * fs, () =>
    sl.dust.push({ x: bx - sl.dir * Math.random() * 40 * s2, y: by + (Math.random() - 0.5) * 6 * s2, life: 1, vy: 0.06 + Math.random() * 0.16, green: true }));
  sl.core.push(bx, by);
  const cap = 2 * trailPoints(card, 20);
  if (sl.core.length > cap) sl.core.splice(0, sl.core.length - cap);

  const spr = tailSprite();
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = P.length - 1; i >= 0; i--) {
    const p = P[i];
    p.life -= p.decay * fs;
    if (p.life <= 0) {
      P.splice(i, 1);
      continue;
    }
    p.x += p.vx * fs;
    p.y += p.vy * fs;
    const r = (2.2 + (1 - p.life) * 6.5) * s2; // grows as it fades
    ctx.globalAlpha = Math.pow(p.life, 1.4) * 0.16 * fade;
    ctx.drawImage(spr, p.x - r, p.y - r, 2 * r, 2 * r);
  }
  // Short bright core right behind the bristles.
  const C = sl.core;
  const n = C.length / 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgb(215,255,210)";
  for (let i = 1; i < n; i++) {
    const k = i / (n - 1);
    ctx.globalAlpha = k * k * 0.5 * fade;
    ctx.lineWidth = (0.3 + 1.4 * k) * s2;
    ctx.beginPath();
    ctx.moveTo(C[i * 2 - 2], C[i * 2 - 1]);
    ctx.lineTo(C[i * 2], C[i * 2 + 1]);
    ctx.stroke();
  }
  ctx.restore();
}

// Small glowing eyes for the witch and her cat, they flicker a little.
function witchEyes(ctx, s, t, fade) {
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const a = (0.8 + 0.2 * Math.sin(t * 7)) * fade;
  for (const [x, y, r] of [[4.6, -9.5, 1.1], [-6.75, -2.55, 0.75], [-7.6, -2.55, 0.75]]) {
    const g = ctx.createRadialGradient(x * s, y * s, 0, x * s, y * s, r * s);
    g.addColorStop(0, "rgba(235,255,150," + a + ")");
    g.addColorStop(0.35, "rgba(170,255,90," + 0.45 * a + ")");
    g.addColorStop(1, "rgba(120,255,60,0)");
    ctx.fillStyle = g;
    ctx.fillRect((x - r) * s, (y - r) * s, 2 * r * s, 2 * r * s);
  }
  ctx.restore();
}

// Gone once the flyer and everything it trails have left the card, so the
// tail does not vanish while its end is still in view.
function flownOut(card, sl, w) {
  const out = 30 * sl.s + 40 * (card._animationSpeed || 1);
  if (sl.dir > 0 ? sl.x < w + out : sl.x > -out) return false;
  const edge = 10 * sl.s;
  const inView = (p) => p.x > -edge && p.x < w + edge;
  return !sl.dust.some(inView) && !(sl.puffs || []).some(inView);
}

export function drawSleigh(card, ctx, w, h, t) {
  const night = card._isTimeNight;
  const fade = card._layerFadeProgress ? card._layerFadeProgress.stars : 1;
  const fs = card._frameScale || 1;
  if (
    !card._sleigh &&
    night &&
    fade > 0.3 &&
    (card._forceSleigh || Math.random() < 0.00012 * fs)
  ) {
    card._forceSleigh = false;
    const moon = card._getCelestialPosition(w, h);
    const r = (card._celestialSize ? card._celestialSize / 2 : 31) * 0.85;
    const dir = moon.x > w / 2 ? -1 : 1; // fly towards the open side first
    const kind = card._season && card._season.halloween ? "witch" : "sleigh";
    const s = Math.max(1, r / 19);
    // Off the card up to the tip: the broom handle, or Rudolph's nose.
    const lead = (kind === "witch" ? 20 : 66) * s;
    const startX = dir > 0 ? -lead : w + lead;
    // Hat and antlers reach about 19 units above the middle: they stay below
    // the lights, or on the card without them. With a high moon the flight
    // starts lower and climbs less, in one straight line.
    const lights = card._seasonParts && card._seasonParts.lights;
    const highest = Math.min(h * 0.7, 19 * s + (lights ? 24 : 4));
    // Through the lower half of the moon, rising gently.
    const baseY = Math.max(moon.y + r * 0.18, highest);
    const ahead = Math.max(1, dir > 0 ? w - moon.x : moon.x);
    card._sleigh = {
      kind,
      x: startX,
      dir,
      baseY,
      moonX: moon.x,
      climb: -Math.min(0.05, (baseY - highest) / ahead),
      s,
      phase: 0,
      dust: [],
    };
  }
  if (card._sleigh && !night) card._sleigh = null;
  const sl = card._sleigh;
  if (!sl) return;
  const speed = 1.25 * (card._animationSpeed || 1) * fs;
  sl.x += sl.dir * speed;
  sl.phase += 0.32 * fs;
  const y = sl.baseY + (sl.x - sl.moonX) * sl.climb * sl.dir + Math.sin(sl.phase * 0.18) * 1.2;
  if (sl.kind === "witch" && card._witchTrail !== false) drawWitchTail(card, ctx, sl, y, fade, fs);
  // A faint trail of glitter behind the sleigh.
  if (sl.kind === "sleigh")
    emit(0.7 * fs, () =>
      sl.dust.push({ x: sl.x - sl.dir * 10 * sl.s, y: y + 4 * sl.s, life: 1, vy: 0.08 + Math.random() * 0.12 }));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = sl.dust.length - 1; i >= 0; i--) {
    const d = sl.dust[i];
    d.life -= 0.012 * fs;
    d.y += d.vy * fs;
    if (d.life <= 0) {
      sl.dust.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = d.life * (d.green ? 0.8 : 0.55) * fade;
    ctx.fillStyle = d.green ? "rgb(160,255,170)" : "rgb(255,226,160)";
    ctx.fillRect(d.x - 0.6, d.y - 0.6, 1.2, 1.2);
  }
  ctx.restore();
  ctx.save();
  ctx.globalAlpha = fade;
  ctx.fillStyle = "rgb(14,18,28)";
  ctx.strokeStyle = "rgb(14,18,28)";
  ctx.lineCap = "round";
  ctx.translate(sl.x, y);
  ctx.scale(sl.dir, 1);
  ctx.rotate(-0.06);
  const s = sl.s;
  if (sl.kind === "witch") {
    ctx.rotate(0.03);
    witchShape(ctx, s * 1.15, sl.phase);
    if (card._witchEyes !== false) witchEyes(ctx, s * 1.15, t, fade);
    ctx.restore();
    if (flownOut(card, sl, w)) card._sleigh = null;
    return;
  }
  sleighShape(ctx, 0, 0, s);
  // Four reindeer in two pairs, the lead pair slightly higher.
  for (let i = 0; i < 4; i++) {
    const rx = (19 + i * 11) * s,
      ry = (-1.5 - i * 1.1) * s;
    reindeer(ctx, rx, ry, s, sl.phase + i * 0.9);
  }
  // Traces between the deer.
  ctx.lineWidth = 0.4 * s;
  ctx.beginPath();
  ctx.moveTo(14 * s, -1.2 * s);
  ctx.lineTo(56 * s, -6.2 * s);
  ctx.stroke();
  // Rudolph's nose on the lead deer.
  const nx = (52 + 9) * s,
    ny = (-1.5 - 3 * 1.1 - 4.5) * s;
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = fade * (0.75 + 0.25 * Math.sin(t * 6));
  const g = ctx.createRadialGradient(nx, ny, 0, nx, ny, 4 * s);
  g.addColorStop(0, "rgba(255,80,60,1)");
  g.addColorStop(1, "rgba(255,40,30,0)");
  ctx.fillStyle = g;
  ctx.fillRect(nx - 4 * s, ny - 4 * s, 8 * s, 8 * s);
  ctx.restore();
  if (flownOut(card, sl, w)) card._sleigh = null;
}

// ---------- fireworks ----------

const FW_COLORS = [
  ["255,80,80", "255,190,150"],
  ["110,190,255", "220,240,255"],
  ["255,205,80", "255,245,200"],
  ["130,255,140", "225,255,215"],
  ["205,120,255", "245,215,255"],
  ["255,140,50", "255,225,170"],
  ["255,255,255", "190,220,255"],
];
const KINDS = ["peony", "peony", "chrysanthemum", "ring", "willow", "crackle", "double"];
const HIST = 6; // points of each spark's trail
const HIST_WILLOW = 14;

const fwSprites = new Map();
function fwSprite(rgb) {
  let c = fwSprites.get(rgb);
  if (c) return c;
  c = document.createElement("canvas");
  c.width = c.height = 32;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.15, `rgba(${rgb},0.9)`);
  grad.addColorStop(0.45, `rgba(${rgb},0.25)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  fwSprites.set(rgb, c);
  return c;
}

function launch(card, w, h) {
  const kind = KINDS[Math.floor(Math.random() * KINDS.length)];
  const x = w * (0.08 + Math.random() * 0.84);
  const apex = h * (0.14 + Math.random() * 0.34);
  const g = 0.06;
  const vy = -Math.sqrt(2 * g * (h + 6 - apex));
  card._fw.rockets.push({
    x,
    y: h + 6,
    vx: (Math.random() - 0.5) * 0.6,
    vy,
    g,
    kind,
    colors: FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)],
    trail: [],
  });
}

function burst(card, r, unit) {
  const fw = card._fw;
  if (fw.sparks.length > 650) return;
  const n = { willow: 80, ring: 60, double: 110, chrysanthemum: 120, crackle: 90 }[r.kind] || 95;
  const power = (2.6 + Math.random() * 1.0) * unit;
  const tilt = Math.random() * Math.PI;
  for (let i = 0; i < n; i++) {
    let a, sp;
    if (r.kind === "ring") {
      a = (i / n) * TWO_PI;
      sp = power * 1.05;
    } else {
      a = Math.random() * TWO_PI;
      // A shell is a sphere: seen from the side most stars sit near the rim.
      sp = power * Math.pow(Math.random(), 0.35);
    }
    let vx = Math.cos(a) * sp,
      vy = Math.sin(a) * sp;
    if (r.kind === "ring") {
      vy *= 0.42;
      const c = Math.cos(tilt),
        s = Math.sin(tilt);
      [vx, vy] = [vx * c - vy * s, vx * s + vy * c];
    }
    const inner = r.kind === "double" && i % 2 === 0;
    const willow = r.kind === "willow";
    const cap = willow || r.kind === "chrysanthemum" ? HIST_WILLOW : HIST;
    const hist = new Float32Array(cap * 2);
    for (let k = 0; k < cap; k++) {
      hist[k * 2] = r.x;
      hist[k * 2 + 1] = r.y;
    }
    fw.sparks.push({
      x: r.x,
      y: r.y,
      vx: inner ? vx * 0.48 : vx,
      vy: inner ? vy * 0.48 : vy,
      hist,
      cap,
      head: 0,
      life: 1,
      decay: willow ? 0.0085 + Math.random() * 0.002 : 0.0095 + Math.random() * 0.005,
      rgb: willow ? "255,190,100" : inner ? r.colors[1] : r.colors[0],
      kind: r.kind,
      drag: willow ? 0.972 : 0.958,
      g: willow ? 0.024 : 0.032,
    });
  }
  const light = deepTone(r.kind === "willow" ? "255,200,120" : r.colors[0]);
  fw.flashes.push({ x: r.x, y: r.y, life: 1, glow: 1, light, unit });
}

// The light of the bursts on the clouds: a flash that dies down with the
// sparks. All of them share one small canvas, soft light needs no detail, so
// a big show costs no more than a single rocket.
const LIGHT_SCALE = 1 / 8;
function lightClouds(card, ctx, w, h) {
  const fw = card._fw;
  const cw = Math.max(1, Math.ceil(w * LIGHT_SCALE)),
    ch = Math.max(1, Math.ceil(h * LIGHT_SCALE));
  const c = (fw.light ??= document.createElement("canvas"));
  if (c.width !== cw || c.height !== ch) {
    c.width = cw;
    c.height = ch;
  }
  const l = c.getContext("2d");
  l.globalCompositeOperation = "source-over";
  l.clearRect(0, 0, cw, ch);
  l.globalCompositeOperation = "lighter";
  // A clear sky has less to light up than clouds or fog.
  const p = card._params || {};
  const haze = p.overcast || p.type === "fog" ? 1 : 0.6;
  const R = Math.max(h * 1.5, w * 0.42) * LIGHT_SCALE;
  for (const f of fw.flashes) {
    const light = (f.glow * 0.36 + f.life * 0.06) * haze;
    const x = f.x * LIGHT_SCALE,
      y = f.y * LIGHT_SCALE;
    const g = l.createRadialGradient(x, y, 0, x, y, R);
    for (const [stop, part] of [[0, 1], [0.25, 0.62], [0.55, 0.22], [1, 0]])
      g.addColorStop(stop, `rgba(${f.light},${light * part})`);
    l.fillStyle = g;
    l.fillRect(0, 0, cw, ch);
  }
  // Dodging keeps the shape of the clouds, bright parts take more light; the
  // second pass is the colour that hangs in the haze.
  ctx.globalCompositeOperation = "color-dodge";
  ctx.globalAlpha = 1;
  ctx.drawImage(c, 0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  ctx.globalAlpha = 0.3;
  ctx.drawImage(c, 0, 0, w, h);
}

// A deeper tone than the sparks, or the grey clouds wash it out.
function deepTone(rgb) {
  const c = rgb.split(",").map(Number);
  const low = Math.min(...c) * 0.8;
  return c.map((v) => Math.round(((v - low) * 255) / (255 - low))).join(",");
}

export function drawFireworks(card, ctx, w, h, intensity) {
  if (!card._fw) card._fw = { rockets: [], sparks: [], flashes: [] };
  const fw = card._fw;
  const fs = card._frameScale || 1;
  const night = card._isTimeNight;
  // Rockets per second: the show around midnight, now and then in the evening.
  if (night && intensity > 0 && fw.rockets.length < 5) {
    const perSecond = intensity >= 1 ? 1.1 : intensity * 1.2;
    if (Math.random() < (perSecond / 30) * fs) launch(card, w, h);
  }
  // A few rockets on request (the demo's button), 350 ms apart.
  const now = performance.now();
  if (card._forceFirework) {
    card._forceFirework = false;
    const k = 2 + Math.floor(Math.random() * 3);
    fw.queue = Array.from({ length: k }, (_, i) => now + i * 350);
  }
  if (fw.queue && fw.queue.length && now >= fw.queue[0]) {
    fw.queue.shift();
    launch(card, w, h);
  }
  if (!fw.rockets.length && !fw.sparks.length && !fw.flashes.length) return;
  const unit = Math.max(0.85, Math.min(1.7, h / 190));
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  if (fw.flashes.length) lightClouds(card, ctx, w, h);
  // Each burst has a white core for a moment.
  for (let i = fw.flashes.length - 1; i >= 0; i--) {
    const f = fw.flashes[i];
    if (f.life > 0.55) {
      const cr = 26 * f.unit * (1.2 - f.life);
      ctx.globalAlpha = (f.life - 0.55) * 2;
      ctx.drawImage(fwSprite("255,250,235"), f.x - cr, f.y - cr, cr * 2, cr * 2);
    }
    f.life = Math.max(0, f.life - 0.07 * fs);
    f.glow -= 0.022 * fs;
    if (f.glow <= 0) fw.flashes.splice(i, 1);
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  // Rockets: a sparkling trail upwards.
  for (let i = fw.rockets.length - 1; i >= 0; i--) {
    const r = fw.rockets[i];
    r.x += r.vx * fs;
    r.y += r.vy * fs;
    r.vy += r.g * fs;
    r.trail.push(r.x + (Math.random() - 0.5) * 0.8, r.y);
    if (r.trail.length > 24) r.trail.splice(0, 2);
    for (let j = 2; j < r.trail.length; j += 2) {
      ctx.globalAlpha = (j / r.trail.length) * 0.55;
      ctx.strokeStyle = "rgb(255,214,160)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(r.trail[j - 2], r.trail[j - 1]);
      ctx.lineTo(r.trail[j], r.trail[j + 1]);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.9;
    ctx.drawImage(fwSprite("255,220,170"), r.x - 5, r.y - 5, 10, 10);
    if (r.vy >= -0.35) {
      burst(card, r, unit);
      fw.rockets.splice(i, 1);
    }
  }
  // Stars of the shells: a curved trail behind each, a glow at the head.
  for (let i = fw.sparks.length - 1; i >= 0; i--) {
    const s = fw.sparks[i];
    const drag = Math.pow(s.drag, fs);
    s.vx *= drag;
    s.vy = s.vy * drag + s.g * fs;
    s.x += s.vx * fs;
    s.y += s.vy * fs;
    s.head = (s.head + 1) % s.cap;
    s.hist[s.head * 2] = s.x;
    s.hist[s.head * 2 + 1] = s.y;
    s.life -= s.decay * fs;
    if (s.life <= 0 || s.y > h + 20) {
      fw.sparks.splice(i, 1);
      continue;
    }
    let a = Math.min(1, s.life * 1.5);
    if (s.kind === "crackle" && s.life < 0.5) a *= Math.random() < 0.45 ? 1.5 : 0.05;
    a = Math.min(1, a);
    // Trail, oldest to newest, fading.
    ctx.strokeStyle = `rgb(${s.rgb})`;
    ctx.lineWidth = s.kind === "willow" ? 1.1 : 1.5;
    // Two strokes: the older half faint, the newer half brighter.
    const half = s.cap >> 1;
    for (let part = 0; part < 2; part++) {
      ctx.globalAlpha = a * (part ? 0.75 : 0.25);
      ctx.beginPath();
      for (let k = part ? half : 0; k <= (part ? s.cap - 1 : half); k++) {
        const idx = (s.head + 1 + k) % s.cap;
        if (k === (part ? half : 0)) ctx.moveTo(s.hist[idx * 2], s.hist[idx * 2 + 1]);
        else ctx.lineTo(s.hist[idx * 2], s.hist[idx * 2 + 1]);
      }
      ctx.stroke();
    }
    const gr = (s.kind === "willow" ? 3 : 4.5) * (0.6 + 0.4 * s.life);
    ctx.globalAlpha = a;
    ctx.drawImage(fwSprite(s.rgb), s.x - gr, s.y - gr, gr * 2, gr * 2);
  }
  ctx.restore();
}

// ---------- the frame ----------

// Once a second is enough to follow the date.
function refreshSeason(card) {
  const now = performance.now();
  if (!card._season || !card._seasonAt || now - card._seasonAt > 1000) {
    card._season = seasonAt(new Date(), card._seasonal, card._hass ? timeZoneOf(card._hass) : undefined);
    card._seasonAt = now;
    // Meteor nights: more shooting stars, all from one radiant.
    const m = card._season.meteors;
    card._meteorBoost = m && card._seasonParts.meteors ? m.boost : 1;
    card._meteorRadiant = m && card._seasonParts.meteors ? m : null;
  }
  return card._season;
}

// Behind the clouds: the star.
export function drawSeasonSky(card, ctx, w, h) {
  const mode = card._seasonal;
  if (!mode || mode === "off") {
    card._meteorBoost = 1;
    card._meteorRadiant = null;
    return;
  }
  const s = refreshSeason(card);
  const p = card._seasonParts;
  const t = performance.now() / 1000;
  if (s.eve && p.star) drawStar(card, ctx, w, h, t);
}

// In front of the clouds and in any weather: the sleigh or witch, fireworks.
export function drawSeasonAir(card, ctx, w, h) {
  const mode = card._seasonal;
  if (!mode || mode === "off" || !card._season) return;
  const s = card._season;
  const p = card._seasonParts;
  const flyer = s.halloween ? "witch" : s.sleigh ? "sleigh" : null;
  // A flight cut short by the end of its season must not go on in the next.
  if (card._sleigh && card._sleigh.kind !== flyer) card._sleigh = null;
  if (flyer && p.flyovers) drawSleigh(card, ctx, w, h, performance.now() / 1000);
  if (p.fireworks) drawFireworks(card, ctx, w, h, s.nye);
}

// In front of everything but the text: the lights.
export function drawSeasonFront(card, ctx, w, h) {
  const mode = card._seasonal;
  if (!mode || mode === "off" || !card._season) return;
  const s = card._season;
  const p = card._seasonParts;
  const t = performance.now() / 1000;
  if (!p.lights) return;
  if (s.halloween) {
    const keep = card._seasonLightsStyle;
    card._seasonLightsStyle = "pumpkin";
    drawLights(card, ctx, w, h, t);
    card._seasonLightsStyle = keep;
  } else if (s.christmas) drawLights(card, ctx, w, h, t);
}
