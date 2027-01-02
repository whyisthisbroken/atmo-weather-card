import { errors, makeHass, mountCard, runFrames, seedRandom } from "./helpers/dom.js";
import { afterEach, test } from "node:test";
import assert from "node:assert/strict";

import "../src/atmo-weather-card.js";
import {
  applySeasons,
  datePartsAt,
  drawFireworks,
  drawSeasonAir,
  drawSeasonFront,
  drawSeasonSky,
  seasonAt,
  seasonsConfig,
} from "../src/atmo-weather-seasons.js";
import { timeZoneOf } from "../src/atmo-weather-conditions.js";
import { drawShootingStars } from "../src/atmo-weather-animations.js";
import { CONFIG_DEFAULTS, migrateConfig } from "../src/atmo-weather-config.js";

afterEach(() => {
  assert.deepEqual(errors.splice(0), []);
});

// A date in UTC, read in UTC, so the tests do not depend on the machine.
const at = (iso) => seasonAt(new Date(iso + "Z"), "auto", "UTC");

test("Christmas runs from 1 December to 6 January, the star on 24 and 25 December", () => {
  assert.equal(at("2026-11-30T20:00:00").christmas, false);
  assert.equal(at("2026-12-01T00:00:00").christmas, true);
  assert.equal(at("2027-01-06T22:00:00").christmas, true);
  assert.equal(at("2027-01-07T12:00:00").christmas, false);
  assert.equal(at("2026-12-23T22:00:00").eve, false);
  assert.equal(at("2026-12-24T18:00:00").eve, true);
  // The night of the 25th runs until 06:00 on the 26th.
  assert.equal(at("2026-12-26T03:00:00").eve, true);
  assert.equal(at("2026-12-26T20:00:00").eve, false);
});

test("the sleigh flies from 1 December through the night of the 25th, not at New Year", () => {
  assert.equal(at("2026-11-30T22:00:00").sleigh, false);
  assert.equal(at("2026-12-01T20:00:00").sleigh, true);
  assert.equal(at("2026-12-25T22:00:00").sleigh, true);
  assert.equal(at("2026-12-26T05:59:00").sleigh, true);
  for (const day of ["2026-12-26T06:00:00", "2026-12-26T20:00:00", "2026-12-31T22:00:00", "2027-01-01T20:00:00", "2027-01-06T20:00:00"]) {
    assert.equal(at(day).sleigh, false, day);
    assert.equal(at(day).christmas, true, day + ": the lights stay");
  }
  const july = new Date("2026-07-01T22:00:00Z");
  assert.equal(seasonAt(july, "christmas", "UTC").sleigh, true);
  assert.equal(seasonAt(july, "new_year", "UTC").sleigh, false);
});

test("New Year's Eve: a few rockets, the show from 23:45 to 00:30, faded out by 02:00", () => {
  assert.equal(at("2026-12-31T13:00:00").nye, 0);
  assert.equal(at("2026-12-31T15:30:00").nye, 0.06);
  assert.equal(at("2026-12-31T23:44:00").nye, 0.06);
  assert.equal(at("2026-12-31T23:45:00").nye, 1);
  assert.equal(at("2027-01-01T00:29:00").nye, 1);
  const fading = ["00:30", "00:45", "01:00", "01:30", "01:55"].map((t) => at("2027-01-01T" + t + ":00").nye);
  assert.ok(fading[0] < 1 && fading.at(-1) > 0, String(fading));
  assert.ok(fading.every((v, i) => !i || v < fading[i - 1]), "fewer and fewer: " + fading);
  assert.equal(at("2027-01-01T02:00:00").nye, 0);
  assert.equal(at("2027-01-01T20:00:00").nye, 0);
  assert.equal(at("2026-06-30T23:59:59").nye, 0);
});

test("Halloween runs from 25 October through the night of the 31st", () => {
  assert.equal(at("2026-10-24T22:00:00").halloween, false);
  assert.equal(at("2026-10-25T12:00:00").halloween, true);
  assert.equal(at("2026-10-31T23:00:00").halloween, true);
  assert.equal(at("2026-11-01T02:00:00").halloween, true);
  assert.equal(at("2026-11-01T12:00:00").halloween, false);
});

test("meteor nights: six times as many on the peak night, three times around it", () => {
  assert.equal(at("2026-08-12T23:00:00").meteors.name, "Perseids");
  assert.equal(at("2026-08-12T23:00:00").meteors.boost, 6);
  // 02:00 on the 13th is still the night of the 12th.
  assert.equal(at("2026-08-13T02:00:00").meteors.boost, 6);
  assert.equal(at("2026-08-10T23:00:00").meteors.boost, 3);
  assert.equal(at("2026-08-15T23:00:00").meteors, null);
  assert.equal(at("2026-12-14T22:00:00").meteors.name, "Geminids");
  assert.equal(at("2026-01-03T22:00:00").meteors.name, "Quadrantids");
  assert.equal(at("2026-07-01T22:00:00").meteors, null);
});

test("the date is read in Home Assistant's time zone", () => {
  const instant = new Date("2026-12-31T23:30:00Z");
  assert.equal(seasonAt(instant, "auto", "UTC").nye, 0.06);
  // Berlin is already in the new year, at 00:30.
  assert.equal(seasonAt(instant, "auto", "Europe/Berlin").nye, 0.9);
  assert.equal(seasonAt(instant, "auto", "America/New_York").nye, 0.06);
  // Tokyo: 08:30 on 1 January, the show is long over.
  assert.equal(seasonAt(instant, "auto", "Asia/Tokyo").nye, 0);
  assert.deepEqual(datePartsAt(instant, "Europe/Berlin"), { m: 1, d: 1, hour: 0.5 });
  // A time zone the browser does not know falls back to the local clock.
  assert.equal(typeof datePartsAt(instant, "Not/AZone").m, "number");
  // The server's zone only when the user picked it in the profile.
  assert.equal(timeZoneOf({ locale: { time_zone: "server" }, config: { time_zone: "Europe/Berlin" } }), "Europe/Berlin");
  assert.equal(timeZoneOf({ locale: { time_zone: "local" }, config: { time_zone: "Europe/Berlin" } }), undefined);
});

test("off shows nothing; one season can be shown whatever the date", () => {
  const july = new Date("2026-07-01T22:00:00Z");
  assert.deepEqual(seasonAt(july, "off", "UTC"), { christmas: false, sleigh: false, eve: false, nye: 0, halloween: false, meteors: null });
  assert.equal(seasonAt(july, "christmas", "UTC").christmas, true);
  assert.equal(seasonAt(july, "christmas", "UTC").eve, true);
  assert.equal(seasonAt(july, "new_year", "UTC").nye, 1);
  assert.equal(seasonAt(july, "halloween", "UTC").halloween, true);
  assert.equal(seasonAt(july, "meteors", "UTC").meteors.boost, 6);
});

test("seasonal options: off by default, wrong values fall back, every part on unless switched off", () => {
  assert.equal(CONFIG_DEFAULTS.seasonal, "off");
  assert.equal(seasonsConfig({}).mode, "off");
  assert.equal(seasonsConfig({ seasonal: " Auto " }).mode, "auto");
  assert.equal(seasonsConfig({ seasonal: "easter" }).mode, "off");
  assert.equal(seasonsConfig(migrateConfig({ seasonal: true })).mode, "off");
  assert.equal(seasonsConfig({ seasonal_lights_style: "multi" }).lightsStyle, "multi");
  assert.equal(seasonsConfig({ seasonal_lights_style: "neon" }).lightsStyle, "warm");
  const parts = seasonsConfig({ seasonal: "auto", seasonal_star: false, seasonal_fireworks: "off" }).parts;
  assert.deepEqual(parts, { lights: true, flyovers: true, star: false, fireworks: false, meteors: true });
});

// A canvas context that counts what is drawn.
function recorder() {
  const calls = {};
  const ctx = new Proxy(
    {},
    {
      get: (t, k) => {
        if (k in t) return t[k];
        if (k === "createRadialGradient" || k === "createLinearGradient") return () => ({ addColorStop() {} });
        return (...args) => {
          calls[k] = (calls[k] || 0) + 1;
          return args;
        };
      },
      set: (t, k, v) => {
        t[k] = v;
        return true;
      },
    },
  );
  return { ctx, calls };
}

// Both season layers of one frame: behind and in front of the clouds.
function drawSeason(card) {
  drawSeasonSky(card, recorder().ctx, 400, 200);
  drawSeasonAir(card, recorder().ctx, 400, 200);
}

function fakeCard(config, extra = {}) {
  const card = {
    _isTimeNight: true,
    _isThemeDark: true,
    _frameScale: 1,
    _animationSpeed: 1,
    _layerFadeProgress: { stars: 1 },
    _renderState: { isBadWeatherForComets: false, isSevereWeather: false },
    _getCelestialPosition: (w, h) => ({ x: w * 0.7, y: h * 0.3 }),
    _celestialSize: 62,
    ...extra,
  };
  applySeasons(card, config);
  return card;
}

test("Christmas lights hang along the top edge; with the switch off nothing is drawn", () => {
  const card = fakeCard({ seasonal: "christmas" });
  const sky = recorder();
  drawSeasonSky(card, sky.ctx, 400, 200);
  const front = recorder();
  drawSeasonFront(card, front.ctx, 400, 200);
  assert.ok(card._seasonLights.bulbs.length > 10);
  assert.ok(card._seasonLights.bulbs.every((b) => b.y < 20));
  assert.ok(front.calls.drawImage > 10, "glow of the bulbs");
  assert.ok(front.calls.ellipse > 10, "the bulbs");

  const off = fakeCard({ seasonal: "christmas", seasonal_lights: false });
  drawSeasonSky(off, recorder().ctx, 400, 200);
  const none = recorder();
  drawSeasonFront(off, none.ctx, 400, 200);
  assert.deepEqual(none.calls, {});
});

test("Halloween hangs pumpkins instead of bulbs, whatever the light style", () => {
  const card = fakeCard({ seasonal: "halloween", seasonal_lights_style: "multi" });
  drawSeasonSky(card, recorder().ctx, 400, 200);
  drawSeasonFront(card, recorder().ctx, 400, 200);
  assert.equal(card._seasonLights.style, "pumpkin");
  // The chosen style stays for Christmas.
  assert.equal(card._seasonLightsStyle, "multi");
});

test("the sleigh flies at night across the moon and is gone by day", () => {
  seedRandom(3);
  const card = fakeCard({ seasonal: "christmas" });
  card._forceSleigh = true;
  drawSeason(card);
  assert.equal(card._sleigh.kind, "sleigh");
  // The moon stands right of the middle: it comes in on the right, passes
  // the moon first and then crosses the open sky to the left.
  assert.equal(card._sleigh.dir, -1);
  for (let i = 0; i < 20; i++) drawSeason(card);
  assert.ok(card._sleigh.x < 400 + 80);
  card._isTimeNight = false;
  drawSeason(card);
  assert.equal(card._sleigh, null);
});

test("the witch trails a green comet tail and has glowing eyes", () => {
  const card = fakeCard({ seasonal: "halloween" });
  card._forceSleigh = true;
  for (let i = 0; i < 40; i++) drawSeason(card);
  assert.equal(card._sleigh.kind, "witch");
  assert.ok(card._sleigh.puffs.length > 40, "puffs of the tail");
  assert.ok(card._sleigh.dust.some((d) => d.green), "green sparks");
  // No flyover with the switch off.
  const off = fakeCard({ seasonal: "halloween", seasonal_flyovers: false });
  off._forceSleigh = true;
  drawSeason(off);
  assert.ok(!off._sleigh);
});

test("on New Year's Eve the first rockets come with sunset, whatever the clock says", () => {
  seedRandom(7);
  const card = fakeCard({ seasonal: "auto" }, { _isTimeNight: false });
  // 16:10 on 31 December, the sun still up for a moment, then below the horizon.
  const twoMinutes = () => {
    let rockets = 0;
    for (let i = 0; i < 3600; i++) {
      Object.assign(card, { _season: at("2026-12-31T16:10:00"), _seasonAt: performance.now() });
      drawSeason(card);
      rockets += card._fw.rockets.length;
    }
    return rockets;
  };
  assert.equal(twoMinutes(), 0, "none by day");
  card._isTimeNight = true;
  assert.ok(twoMinutes() > 0, "rockets after sunset");
});

test("no sleigh takes off at New Year", () => {
  const card = fakeCard({ seasonal: "new_year" });
  card._forceSleigh = true;
  for (let i = 0; i < 5; i++) drawSeason(card);
  assert.ok(!card._sleigh);
});

test("a flight cut short by the end of its season does not go on in the next", () => {
  const card = fakeCard({ seasonal: "halloween" });
  card._forceSleigh = true;
  for (let i = 0; i < 30; i++) drawSeason(card);
  assert.equal(card._sleigh.kind, "witch");
  // 1 November, 06:00: Halloween is over while she is still in the air.
  const during = (season) => Object.assign(card, { _season: { ...seasonAt(new Date(), "off"), ...season }, _seasonAt: performance.now() });
  during({});
  drawSeason(card);
  assert.equal(card._sleigh, null);
  during({ halloween: true });
  card._forceSleigh = true;
  drawSeason(card);
  during({ christmas: true, sleigh: true });
  drawSeason(card);
  assert.notEqual(card._sleigh && card._sleigh.kind, "witch", "no witch at Christmas");
});

test("the sleigh and the witch come in and leave without a jump, whatever the moon's size", () => {
  for (const seasonal of ["christmas", "halloween"])
    for (const size of [40, 62, 120, 200])
      for (const moonX of [0.3, 0.7]) {
        const name = seasonal + ", " + size + " px, moon at " + moonX;
        const card = fakeCard({ seasonal }, { _celestialSize: size, _getCelestialPosition: () => ({ x: 400 * moonX, y: 60 }) });
        card._forceSleigh = true;
        drawSeason(card);
        const first = card._sleigh;
        const tip = (seasonal === "halloween" ? 16 * 1.15 : 65) * first.s;
        assert.ok(first.dir > 0 ? first.x + tip < 2 : first.x - tip > 398, name + ": starts off the card");
        for (let i = 0; i < 5000 && card._sleigh === first; i++) drawSeason(card);
        assert.notEqual(card._sleigh, first, name + ": leaves");
        const left = [...first.dust, ...(first.puffs || [])].filter((p) => p.x > 0 && p.x < 400);
        assert.equal(left.length, 0, name + ": nothing of the trail is cut off");
      }
});

test("hat and antlers stay below the lights, or on the card without them", () => {
  for (const seasonal of ["christmas", "halloween"])
    for (const seasonal_lights of [true, false])
      for (const size of [40, 62, 120])
        for (const moon of [{ x: 31, y: 31 }, { x: 369, y: 31 }, { x: 200, y: 20 }, { x: 120, y: 120 }]) {
          const card = fakeCard({ seasonal, seasonal_lights }, { _celestialSize: size, _getCelestialPosition: () => moon });
          card._forceSleigh = true;
          let top = Infinity;
          const frame = () => {
            const { ctx } = recorder();
            ctx.translate = (x, y) => {
              if (card._sleigh && x === card._sleigh.x && x > 0 && x < 400) top = Math.min(top, y - 19 * card._sleigh.s);
            };
            drawSeasonSky(card, recorder().ctx, 400, 200);
            drawSeasonAir(card, ctx, 400, 200);
          };
          frame();
          for (const first = card._sleigh; card._sleigh === first; ) frame();
          const name = [seasonal, seasonal_lights, size, moon.x, moon.y].join(", ");
          assert.ok(top >= (seasonal_lights ? 22 : 2), name + ": " + top);
        }
});

test("the witch's tail is as long and as dense at every frame rate", () => {
  const tail = (fps) => {
    seedRandom(5);
    const card = fakeCard({ seasonal: "halloween" }, { _frameScale: 30 / fps, _perfFps: fps });
    card._forceSleigh = true;
    for (let i = 0; i < fps * 6; i++) drawSeason(card);
    const { core, puffs } = card._sleigh;
    return { length: Math.abs(core.at(-2) - core[0]), puffs: puffs.length };
  };
  const base = tail(30);
  for (const fps of [15, 20, 60]) {
    const other = tail(fps);
    assert.ok(Math.abs(other.length / base.length - 1) < 0.1, fps + " fps: core " + other.length + " / " + base.length);
    assert.ok(Math.abs(other.puffs / base.puffs - 1) < 0.15, fps + " fps: puffs " + other.puffs + " / " + base.puffs);
  }
});

test("the sleigh and the witch fly in front of the clouds in any weather", () => {
  const moonlit = { sun: "below_horizon", dark: true };
  for (const [seasonal, kind] of [["christmas", "sleigh"], ["halloween", "witch"]])
    for (const weather of ["clear-night", "partlycloudy", "cloudy", "fog", "windy", "rainy", "pouring", "lightning-rainy", "snowy", "hail"]) {
      const card = mountCard({ perf_mode: "ultra", seasonal }, makeHass({ weather, ...moonlit }));
      runFrames(60);
      card._sleigh = null;
      card._forceSleigh = true;
      runFrames(1);
      assert.equal(card._sleigh && card._sleigh.kind, kind, weather + ": takes off");
      // Its shape lands on the cloud layer, after the last cloud.
      const { bg, mid } = card._ctxs;
      const log = [];
      const clouds = new Set([...card._clouds, ...card._fgClouds].map((c) => c._bakedCanvas).filter(Boolean));
      mid.drawImage = (image) => clouds.has(image) && log.push("cloud");
      mid.translate = (x) => x === card._sleigh.x && log.push("flyer");
      bg.translate = (x) => x === card._sleigh.x && log.push("behind");
      runFrames(1);
      assert.ok(log.includes("flyer"), weather + ": drawn");
      assert.ok(!log.includes("behind"), weather + ": not behind the clouds");
      assert.equal(log.lastIndexOf("cloud") < log.indexOf("flyer"), true, weather + ": no cloud covers it");
      card.remove();
    }
});

test("the Christmas star shows at night only, and only with its switch on", () => {
  const night = recorder();
  drawSeasonSky(fakeCard({ seasonal: "christmas" }), night.ctx, 400, 200);
  assert.ok(night.calls.arc >= 1);
  const day = recorder();
  drawSeasonSky(fakeCard({ seasonal: "christmas" }, { _isTimeNight: false }), day.ctx, 400, 200);
  assert.equal(day.calls.arc, undefined);
  const off = recorder();
  drawSeasonSky(fakeCard({ seasonal: "christmas", seasonal_star: false }), off.ctx, 400, 200);
  assert.equal(off.calls.arc, undefined);
});

test("fireworks: rockets climb, burst into sparks and the sky empties again", () => {
  seedRandom(5);
  const card = fakeCard({ seasonal: "new_year" });
  let sparks = 0;
  for (let i = 0; i < 200; i++) {
    drawSeasonSky(card, recorder().ctx, 400, 200);
    drawSeasonAir(card, recorder().ctx, 400, 200);
    sparks = Math.max(sparks, card._fw.sparks.length);
  }
  assert.ok(sparks > 50, "bursts happened");
  assert.ok(card._fw.sparks.length <= 650 + 120, "spark cap");
  // By day the show stops launching; what is in the air burns out.
  card._isTimeNight = false;
  for (let i = 0; i < 400; i++) drawFireworks(card, recorder().ctx, 400, 200, 1);
  assert.equal(card._fw.rockets.length + card._fw.sparks.length, 0);
});

test("fireworks burst in front of the clouds in any weather and light them up", () => {
  for (const weather of ["clear-night", "partlycloudy", "cloudy", "rainy", "pouring", "snowy", "fog", "lightning-rainy", "windy", "hail"]) {
    const card = mountCard(
      { perf_mode: "ultra", seasonal: "new_year" },
      makeHass({ weather, sun: "below_horizon", dark: true }),
    );
    // What the sky and the cloud layer draw in a frame, in order.
    const log = { bg: [], mid: [] };
    for (const layer of ["bg", "mid"]) {
      const ctx = card._ctxs[layer];
      ctx.drawImage = (image) => log[layer].push({ image, mode: ctx.globalCompositeOperation });
    }
    runFrames(1);
    card._fw.rockets.push({ x: 200, y: 80, vx: 0, vy: -0.3, g: 0.06, kind: "peony", colors: ["255,80,80", "255,190,150"], trail: [] });
    runFrames(1);
    assert.ok(card._fw.sparks.length > 0, weather + ": the rocket bursts");
    log.bg.length = log.mid.length = 0;
    runFrames(1);
    const light = log.mid.findIndex((d) => d.mode === "color-dodge");
    assert.ok(light >= 0, weather + ": its light falls on the clouds");
    assert.ok(log.mid.length > light + 50, weather + ": the sparks follow");
    const clouds = new Set([...card._clouds, ...card._fgClouds].map((c) => c._bakedCanvas).filter(Boolean));
    if (weather === "rainy") assert.ok(clouds.size > 0, "clouds are there");
    assert.ok(log.mid.slice(light).every((d) => !clouds.has(d.image)), weather + ": no cloud covers them");
    assert.ok(log.bg.every((d) => d.mode !== "color-dodge"), weather + ": nothing behind the clouds");
    card.remove();
  }
});

test("no fireworks with the switch or the seasons off", () => {
  for (const config of [{ seasonal: "new_year", seasonal_fireworks: false }, { seasonal: "off" }]) {
    const card = fakeCard(config);
    card._forceFirework = true;
    const { ctx, calls } = recorder();
    drawSeasonSky(card, ctx, 400, 200);
    drawSeasonAir(card, ctx, 400, 200);
    assert.ok(!card._fw);
  }
});

test("the fireworks button queues a few rockets without timers", () => {
  const card = fakeCard({ seasonal: "christmas" });
  card._forceFirework = true;
  const realNow = performance.now;
  let now = 1000;
  performance.now = () => now;
  try {
    drawFireworks(card, recorder().ctx, 400, 200, 0);
    const queued = card._fw.queue.length;
    assert.ok(queued >= 1 && queued <= 3);
    now += 2000;
    for (let i = 0; i < 4; i++) drawFireworks(card, recorder().ctx, 400, 200, 0);
    assert.equal(card._fw.queue.length, 0);
  } finally {
    performance.now = realNow;
  }
});

test("meteor nights raise the rate and send every meteor away from the radiant", () => {
  const card = fakeCard({ seasonal: "meteors" });
  drawSeasonSky(card, recorder().ctx, 400, 200);
  assert.equal(card._meteorBoost, 6);
  assert.equal(card._meteorRadiant.name, "Geminids");
  // A shooting star of this night flies straight away from the radiant.
  Object.assign(card, {
    _shootingStars: [],
    _forceShootingStar: true,
    _cachedDimensions: { dpr: 1 },
    _perfEffects: 2,
  });
  drawShootingStars(card, recorder().ctx, 400, 200, { MAX_SHOOTING_STARS: 2 }, 10);
  const m = card._shootingStars[0];
  assert.ok(m._shower);
  const rx = 400 * card._meteorRadiant.rx,
    ry = 200 * card._meteorRadiant.ry;
  const out = (m.x - rx) * m.vx + (m.y - ry) * m.vy;
  assert.ok(out > 0, "moves away from the radiant");
  // With the switch off the night is an ordinary one.
  const off = fakeCard({ seasonal: "meteors", seasonal_meteors: false });
  drawSeasonSky(off, recorder().ctx, 400, 200);
  assert.equal(off._meteorBoost, 1);
  assert.equal(off._meteorRadiant, null);
});

test("the card: seasons off draw nothing, switching them on and off again clears them", () => {
  const card = mountCard({ seasonal: "christmas" }, makeHass({ sun: "below_horizon", dark: true }));
  runFrames(5);
  assert.equal(card._seasonal, "christmas");
  assert.ok(card._season && card._season.christmas);
  assert.ok(card._seasonLights);
  card._forceSleigh = true;
  runFrames(3);
  assert.ok(card._sleigh);
  card.setConfig({ weather_entity: "weather.home", sun_entity: "sun.sun" });
  runFrames(3);
  assert.equal(card._seasonal, "off");
  assert.equal(card._sleigh, null);
  assert.equal(card._seasonLights, null);
  assert.equal(card._meteorBoost, 1);
  card.remove();
});
