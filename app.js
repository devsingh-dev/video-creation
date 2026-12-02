/* =========================================================
   RankExport Studio Pro — Clean Offline Engine
   + Blurred Backdrop Crossfade + MP3 BGM Audio Mixer
   ========================================================= */

const THEMES = {
  editorial: {
    bg1: "#f8fafc", bg2: "#eef3f9", veilRgb: "248, 250, 252",
    pattern: "rgba(15, 23, 42, 0.055)",
    cardBg: "rgba(255, 255, 255, 0.97)", cardBorder: "#dbe3ee", factBg: "#f1f5f9",
    thumbBg1: "#eff6ff", thumbBg2: "#dbeafe", trackBg: "#e2e8f0",
    accent: "#2563eb", accent2: "#60a5fa", accentText: "#ffffff",
    text: "#0f172a", muted: "#475569",
    shadow: "rgba(15, 23, 42, 0.12)", shadowFocus: "rgba(15, 23, 42, 0.22)", light: true
  },
  sage: {
    bg1: "#f4faf6", bg2: "#e8f3ec", veilRgb: "244, 250, 246",
    pattern: "rgba(21, 128, 61, 0.06)",
    cardBg: "rgba(255, 255, 255, 0.97)", cardBorder: "#d2e5d9", factBg: "#eef7f1",
    thumbBg1: "#ecfdf5", thumbBg2: "#d1fae5", trackBg: "#d8eadf",
    accent: "#15803d", accent2: "#34d399", accentText: "#ffffff",
    text: "#0f2419", muted: "#476656",
    shadow: "rgba(15, 36, 25, 0.11)", shadowFocus: "rgba(15, 36, 25, 0.22)", light: true
  },
  sky: {
    bg1: "#f3f8fd", bg2: "#e5eff9", veilRgb: "243, 248, 253",
    pattern: "rgba(2, 132, 199, 0.06)",
    cardBg: "rgba(255, 255, 255, 0.97)", cardBorder: "#d0e1f2", factBg: "#edf5fc",
    thumbBg1: "#e0f2fe", thumbBg2: "#bae6fd", trackBg: "#d4e5f5",
    accent: "#0284c7", accent2: "#38bdf8", accentText: "#ffffff",
    text: "#0c1f33", muted: "#47627d",
    shadow: "rgba(12, 31, 51, 0.11)", shadowFocus: "rgba(12, 31, 51, 0.22)", light: true
  },
  paper: {
    bg1: "#faf7f0", bg2: "#f0e8da", veilRgb: "250, 247, 240",
    pattern: "rgba(120, 82, 42, 0.06)",
    cardBg: "rgba(255, 253, 249, 0.97)", cardBorder: "#e2d6c3", factBg: "#f5efe4",
    thumbBg1: "#f7efe0", thumbBg2: "#ebdcc3", trackBg: "#e6dac7",
    accent: "#9a6324", accent2: "#c58b43", accentText: "#ffffff",
    text: "#292017", muted: "#685847",
    shadow: "rgba(41, 32, 23, 0.12)", shadowFocus: "rgba(41, 32, 23, 0.22)", light: true
  },
  slate: {
    bg1: "#181d26", bg2: "#202734", veilRgb: "18, 23, 33",
    pattern: "rgba(255, 255, 255, 0.045)",
    cardBg: "rgba(37, 46, 61, 0.95)", cardBorder: "#3b4961", factBg: "rgba(24, 30, 42, 0.88)",
    thumbBg1: "#2c3749", thumbBg2: "#212937", trackBg: "#1b222e",
    accent: "#60a5fa", accent2: "#34d399", accentText: "#0f172a",
    text: "#edf2f7", muted: "#b0bdd0",
    shadow: "rgba(0, 0, 0, 0.34)", shadowFocus: "rgba(0, 0, 0, 0.52)", light: false
  }
};

// Built-in Presets
function buildLanguagesPreset() {
  const list = [
    [30, "Hausa", "Nigeria / Niger", 85, "85 Million", "West Africa's most widely spoken trade language."],
    [29, "Bhojpuri", "India / Nepal", 86, "86 Million", "Also spoken across Mauritius, Fiji, and Suriname."],
    [28, "Thai", "Thailand", 88, "88 Million", "Features 44 consonants and 5 distinct vocal tones."],
    [27, "Italian", "Italy / Europe", 90, "90 Million", "Source of almost all standard classical music terms."],
    [26, "Korean", "South & North Korea", 92, "92 Million", "Hangul script is praised for its scientific phonetic design."],
    [25, "Vietnamese", "Vietnam", 95, "95 Million", "Uses a Latin-based alphabet paired with tone diacritics."],
    [24, "Telugu", "Andhra & Telangana", 96, "96 Million", "Historically nicknamed the 'Italian of the East'."],
    [23, "Tamil", "Tamil Nadu / Sri Lanka", 98, "98 Million", "One of the world's longest-surviving classical languages."],
    [22, "Turkish", "Turkey / Cyprus", 100, "100 Million", "Transitioned from Arabic to Latin script in 1928."],
    [21, "Marathi", "Maharashtra, India", 102, "102 Million", "Written in Devanagari script with rich literary roots."],
    [20, "Yue (Cantonese)", "Southern China / HK", 105, "105 Million", "The primary spoken language of Hong Kong cinema."],
    [19, "Wu Chinese", "Shanghai, China", 108, "108 Million", "Historic language family centered around Shanghai."],
    [18, "Persian (Farsi)", "Iran / Afghanistan", 112, "112 Million", "Contributed thousands of everyday words to Hindi & Urdu."],
    [17, "Swahili", "East Africa", 120, "120 Million", "Official working language of the African Union."],
    [16, "Japanese", "Japan", 126, "126 Million", "Combines three scripts: Hiragana, Katakana, and Kanji."],
    [15, "German", "Germany / Austria", 135, "135 Million", "Most widely spoken native language in the European Union."],
    [14, "Punjabi", "India / Pakistan", 150, "150 Million", "Has grown into the third most spoken language in Canada."],
    [13, "Indonesian", "Indonesia", 200, "200 Million", "Unites over 17,000 islands across the archipelago."],
    [12, "Urdu", "Pakistan / India", 238, "238 Million", "Celebrated worldwide for classical ghazals and poetry."],
    [11, "Russian", "Russia / Eurasia", 255, "255 Million", "Required working language aboard the Space Station."],
    [10, "Portuguese", "Brazil / Portugal", 264, "264 Million", "Most spoken language in the Southern Hemisphere."],
    [9, "Bengali", "Bangladesh / India", 278, "278 Million", "Asia's first Literature Nobel Prize was for Bengali work."],
    [8, "French", "France / Africa / Canada", 312, "312 Million", "Official language across 29 independent countries."],
    [7, "Arabic", "Middle East & N. Africa", 335, "335 Million", "Official language of 20+ nations, written right to left."],
    [6, "Spanish", "Spain / Latin America", 560, "560 Million", "Official language across 20 countries worldwide."],
    [5, "Hindi", "India / Global", 610, "610 Million", "Third largest language on Earth by native speakers."],
    [4, "Hindustani Group", "South Asia", 848, "848 Million", "Combined spoken continuum of Hindi and Urdu."],
    [3, "Mandarin Chinese", "China / Taiwan", 1140, "1.14 Billion", "Holds #1 globally for total native speakers."],
    [2, "Chinese Macro", "East Asia", 1320, "1.32 Billion", "Combines Mandarin, Cantonese, Wu, and regional varieties."],
    [1, "English", "Global", 1520, "1.52 Billion", "The #1 global language of science, business, and the web."]
  ];
  return {
    title: "Top 30 Most Spoken Languages in the World",
    subtitle: "Total Speakers (Native + Second Language)",
    source: "Source: Ethnologue / Global Estimates",
    theme: "editorial",
    prefix: "",
    unit: "M",
    maxValue: 1600,
    items: list.map(([rank, name, subtext, value, displayValue, fact]) => ({
      rank, name, subtext, value, displayValue, image: `${rank}.jpg`, fact
    }))
  };
}

function buildMoviesPreset() {
  const list = [
    [15, "The Avengers", "2012 • Superhero", 1.519, "$1.519 Billion", "First superhero film to cross $1.5 billion worldwide."],
    [14, "The Lion King", "2019 • Animation", 1.657, "$1.657 Billion", "Photorealistic CGI remake of Disney's 1994 classic."],
    [13, "Jurassic World", "2015 • Sci-Fi", 1.672, "$1.672 Billion", "First movie ever to open above $500 million globally."],
    [12, "Inside Out 2", "2024 • Animation", 1.699, "$1.699 Billion", "Pixar's biggest hit, crossing $1B in just 19 days."],
    [11, "The Odyssey", "2026 • Epic / Action", 1.806, "$1.806 Billion", "2026's second biggest global IMAX blockbuster."],
    [10, "Zootopia 2", "2025 • Animation", 1.870, "$1.870 Billion", "Disney Animation's highest-grossing release ever."],
    [9, "Spider-Man: No Way Home", "2021 • Superhero", 1.923, "$1.923 Billion", "United three generations of Spider-Man actors on screen."],
    [8, "Avengers: Infinity War", "2018 • Superhero", 2.048, "$2.048 Billion", "First superhero film to cross the $2 billion mark."],
    [7, "Star Wars: Force Awakens", "2015 • Sci-Fi", 2.068, "$2.068 Billion", "Generated over $936 million in North America alone."],
    [6, "Ne Zha 2", "2025 • Animation", 2.218, "$2.218 Billion", "Highest-grossing animated and non-English film ever."],
    [5, "Titanic", "1997 • Romance", 2.258, "$2.258 Billion", "First movie to cross $1B and winner of 11 Oscars."],
    [4, "Avatar: Way of Water", "2022 • Sci-Fi", 2.334, "$2.334 Billion", "Pioneered underwater performance-capture cinema."],
    [3, "Spider-Man: Brand New Day", "2026 • Superhero", 2.524, "$2.524 Billion", "Sony's biggest hit and fastest Spider-Man to $2B."],
    [2, "Avatar", "2009 • Sci-Fi", 2.924, "$2.924 Billion", "Revolutionized 3D cinema and held #1 for years."],
    [1, "Avengers: Endgame", "2019 • Superhero", 2.943, "$2.943 Billion", "Reclaimed the all-time #1 global crown after re-releases."]
  ];
  return {
    title: "Top 15 Highest Grossing Movies of All Time",
    subtitle: "Worldwide Box Office Collection (2026 Updated)",
    source: "Source: Box Office Mojo",
    theme: "paper",
    prefix: "$",
    unit: "B",
    maxValue: 3.0,
    items: list.map(([rank, name, subtext, value, displayValue, fact]) => ({
      rank, name, subtext, value, displayValue, image: `${rank}.jpg`, fact
    }))
  };
}

function build100SamplePreset() {
  const items = [];
  for (let r = 100; r >= 1; r--) {
    const val = Math.round((101 - r) * 9.5 + 45);
    items.push({
      rank: r,
      name: `Sample Entry #${r}`,
      subtext: `Category ${((r % 5) + 1)} • 2026`,
      value: val,
      displayValue: `$${val} Million`,
      image: `${r}.jpg`,
      fact: `Rank ${r} ka short interesting fact yahan dikhega.`
    });
  }
  return {
    title: "Top 100 Global Ranking Showcase",
    subtitle: "Batch Export Ready (100 to 1)",
    source: "Source: Custom Dataset",
    theme: "sage",
    prefix: "$",
    unit: "M",
    maxValue: 1050,
    items
  };
}

// App State
const state = {
  data: buildLanguagesPreset(),
  activeItems: [],
  localImages: new Map(),
  urlImages: new Map(),
  blurCache: new WeakMap(),

  themeKey: "editorial",
  bgStyle: "dots",
  blurBg: true,
  kenBurns: true,
  blurPx: 20,
  veilPct: 56,
  speed: 240,
  topSlowMo: true,
  showIntro: true,
  sfxEnabled: true,
  showProgress: true,
  medals: true,

  // Background Music (MP3) State
  bgmBuffer: null,
  bgmSource: null,
  bgmGain: null,
  bgmVol: 0.25,
  bgmLoop: true,
  bgmFade: true,

  playing: false,
  exporting: false,
  elapsed: 0,
  totalDuration: 30,
  lastFrameTime: 0,
  lastFocusedRank: null,
  cardAnimMap: new Map(),
  mediaRecorder: null,
  cancelExport: false,

  audioCtx: null,
  audioDest: null
};

const $ = (id) => document.getElementById(id);
const canvas = $("stageCanvas");
const ctx = canvas.getContext("2d");

// Layout Constants (Virtual 1920x1080 space)
const VW = 1920;
const VH = 1080;
const CARD_W = 432;
const CARD_H = 665;
const CARD_GAP = 62;
const PITCH = CARD_W + CARD_GAP;
const INTRO_SEC = 3.0;
const END_HOLD_SEC = 2.4;

/* =========================================================
   Fast Pre-Blurred Backdrop Cache (Zero Lag on Export)
   ========================================================= */
function getBlurredBackdropCanvas(img) {
  if (!img) return null;
  const radius = state.blurPx;
  const cached = state.blurCache.get(img);
  if (cached && cached.radius === radius) return cached.canvas;

  const bw = 480, bh = 270;
  const off = document.createElement("canvas");
  off.width = bw;
  off.height = bh;
  const octx = off.getContext("2d");

  const pad = Math.ceil(radius * 0.9) + 12;
  const targetW = bw + pad * 2;
  const targetH = bh + pad * 2;
  const ir = img.width / img.height;
  const br = targetW / targetH;
  let dw = targetW, dh = targetH;
  if (ir > br) dw = targetH * ir;
  else dh = targetW / ir;

  octx.save();
  octx.filter = `blur(${Math.max(1, Math.round(radius * 0.45))}px)`;
  octx.drawImage(img, (bw - dw) / 2, (bh - dh) / 2, dw, dh);
  octx.restore();

  state.blurCache.set(img, { radius, canvas: off });
  return off;
}

function smoothstep(x) {
  const c = Math.max(0, Math.min(1, x));
  return c * c * (3 - 2 * c);
}

/* =========================================================
   Audio Engine (Web Audio SFX + MP3 BGM Mixer)
   ========================================================= */
function ensureAudio(forExport = false, forceCreate = false) {
  if (!forceCreate && !state.sfxEnabled && !state.bgmBuffer) return null;
  if (!state.audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    state.audioCtx = new AudioCtx();
  }
  if (state.audioCtx.state === "suspended") {
    state.audioCtx.resume();
  }
  if (forExport) {
    state.audioDest = state.audioCtx.createMediaStreamDestination();
  }
  return state.audioCtx;
}

function stopBgm() {
  if (state.bgmSource) {
    try { state.bgmSource.stop(); } catch (_) {}
    try { state.bgmSource.disconnect(); } catch (_) {}
    state.bgmSource = null;
  }
  if (state.bgmGain) {
    try { state.bgmGain.disconnect(); } catch (_) {}
    state.bgmGain = null;
  }
}

function computeBgmTargetGain(timeSec) {
  let vol = state.bgmVol;
  if (state.bgmFade && state.totalDuration > 2.6) {
    const rem = Math.max(0, state.totalDuration - timeSec);
    if (rem < 2.2) {
      vol = state.bgmVol * (rem / 2.2);
    }
  }
  return Math.max(0, vol);
}

function updateBgmGain(timeSec) {
  if (!state.bgmGain || !state.audioCtx) return;
  const target = computeBgmTargetGain(timeSec);
  state.bgmGain.gain.setTargetAtTime(target, state.audioCtx.currentTime, 0.04);
}

function startBgm(offsetSec = 0, forExport = false) {
  stopBgm();
  if (!state.bgmBuffer || !state.audioCtx) return;
  const ac = state.audioCtx;
  const dur = state.bgmBuffer.duration || 1;
  if (!state.bgmLoop && offsetSec >= dur) return;

  const src = ac.createBufferSource();
  src.buffer = state.bgmBuffer;
  src.loop = state.bgmLoop;

  const gain = ac.createGain();
  gain.gain.setValueAtTime(computeBgmTargetGain(offsetSec), ac.currentTime);

  src.connect(gain);
  gain.connect(ac.destination);
  if (forExport && state.audioDest) {
    gain.connect(state.audioDest);
  }

  const startOffset = state.bgmLoop ? (offsetSec % dur) : offsetSec;
  src.start(0, Math.max(0, startOffset));
  state.bgmSource = src;
  state.bgmGain = gain;
}

function playCardSfx(rank) {
  if (!state.sfxEnabled || !state.audioCtx) return;
  const ac = state.audioCtx;
  const now = ac.currentTime;
  const out = state.exporting && state.audioDest ? state.audioDest : ac.destination;

  if (rank <= 3) {
    const freqs = rank === 1 ? [392.0, 493.88, 587.33, 783.99] : [392.0, 493.88, 587.33];
    freqs.forEach((f, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.05);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.05);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.05 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.05 + 0.5);
      osc.connect(gain);
      gain.connect(out);
      if (state.exporting && state.audioDest) gain.connect(ac.destination);
      osc.start(now + idx * 0.05);
      osc.stop(now + idx * 0.05 + 0.55);
    });
  } else {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.06);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    osc.connect(gain);
    gain.connect(out);
    if (state.exporting && state.audioDest) gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  }
}

/* =========================================================
   Data, Range & Timeline Calculation
   ========================================================= */
function syncInputsFromData() {
  $("inpTitle").value = state.data.title || "";
  $("inpSubtitle").value = state.data.subtitle || "";
  $("inpSource").value = state.data.source || "";
  if (THEMES[state.data.theme]) {
    state.themeKey = state.data.theme;
    $("selTheme").value = state.themeKey;
  } else {
    $("selTheme").value = state.themeKey;
  }
  $("txtJson").value = JSON.stringify(state.data, null, 2);

  const ranks = (state.data.items || []).map(i => Number(i.rank)).filter(Boolean);
  const maxR = ranks.length ? Math.max(...ranks) : 30;
  const minR = ranks.length ? Math.min(...ranks) : 1;
  $("inpRankFrom").value = maxR;
  $("inpRankTo").value = minR;
  rebuildActiveRange();
}

function rebuildActiveRange() {
  const fromR = Number($("inpRankFrom").value) || 100;
  const toR = Number($("inpRankTo").value) || 1;
  const hi = Math.max(fromR, toR);
  const lo = Math.min(fromR, toR);

  const items = (state.data.items || [])
    .filter(item => item.rank <= hi && item.rank >= lo)
    .sort((a, b) => b.rank - a.rank);

  state.activeItems = items.length ? items : [...(state.data.items || [])].sort((a, b) => b.rank - a.rank);
  recalcTimeline();
  resetPlayback();
  updateStatusBadge();
}

function getEffectiveSpeed(itemRank) {
  if (!state.topSlowMo) return state.speed;
  if (itemRank === 1) return state.speed * 0.48;
  if (itemRank <= 3) return state.speed * 0.58;
  if (itemRank <= 5) return state.speed * 0.72;
  return state.speed;
}

let segmentTimeline = [];
function recalcTimeline() {
  segmentTimeline = [];
  const intro = state.showIntro ? INTRO_SEC : 0;
  let t = intro;
  const startScroll = -360;
  let scroll = startScroll;

  const items = state.activeItems;
  if (!items.length) {
    state.totalDuration = 5;
    return;
  }

  segmentTimeline.push({ t: 0, scroll: startScroll });
  if (intro > 0) segmentTimeline.push({ t: intro, scroll: startScroll });

  const firstDist = 0 - startScroll;
  const firstSpeed = getEffectiveSpeed(items[0].rank);
  t += firstDist / firstSpeed;
  scroll = 0;
  segmentTimeline.push({ t, scroll });

  for (let i = 1; i < items.length; i++) {
    const spd = getEffectiveSpeed(items[i].rank);
    t += PITCH / spd;
    scroll = i * PITCH;
    segmentTimeline.push({ t, scroll });
  }

  t += END_HOLD_SEC;
  segmentTimeline.push({ t, scroll });
  state.totalDuration = t;
}

function getScrollAtTime(timeSec) {
  if (!segmentTimeline.length) return 0;
  if (timeSec <= 0) return segmentTimeline[0].scroll;
  const last = segmentTimeline[segmentTimeline.length - 1];
  if (timeSec >= last.t) return last.scroll;

  for (let i = 0; i < segmentTimeline.length - 1; i++) {
    const a = segmentTimeline[i];
    const b = segmentTimeline[i + 1];
    if (timeSec >= a.t && timeSec <= b.t) {
      const span = b.t - a.t || 1;
      const frac = (timeSec - a.t) / span;
      return a.scroll + (b.scroll - a.scroll) * frac;
    }
  }
  return last.scroll;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}

function updateStatusBadge() {
  const total = state.data.items.length;
  const active = state.activeItems.length;
  $("statusBadge").textContent = `Active: ${active}/${total} Cards • ${formatTime(state.totalDuration)}`;
}

/* =========================================================
   Image Resolver (Local Bulk Files + Safe Remote URLs)
   ========================================================= */
function resolveItemImage(item) {
  if (!item) return null;
  const keyRaw = (item.image || "").trim().toLowerCase();
  const keyNoExt = keyRaw.replace(/\.[^.]+$/, "");
  const rankKey = String(item.rank);

  if (keyRaw && state.localImages.has(keyRaw)) return state.localImages.get(keyRaw);
  if (keyNoExt && state.localImages.has(keyNoExt)) return state.localImages.get(keyNoExt);
  if (state.localImages.has(rankKey)) return state.localImages.get(rankKey);

  if (keyRaw.startsWith("http://") || keyRaw.startsWith("https://")) {
    const cached = state.urlImages.get(item.image);
    if (cached && cached !== "failed" && cached.complete) return cached;
    if (!cached) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onerror = () => state.urlImages.set(item.image, "failed");
      img.onload = () => { if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed); };
      img.src = item.image;
      state.urlImages.set(item.image, img);
    }
  }
  return null;
}

/* =========================================================
   Minimalist Canvas Drawing + Blurred Backdrop Crossfade
   ========================================================= */
function roundRectPath(c, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rr, y);
  c.arcTo(x + w, y, x + w, y + h, rr);
  c.arcTo(x + w, y + h, x, y + h, rr);
  c.arcTo(x, y + h, x, y, rr);
  c.arcTo(x, y, x + w, y, rr);
  c.closePath();
}

function drawCoverImage(c, img, x, y, w, h, radius) {
  c.save();
  roundRectPath(c, x, y, w, h, radius);
  c.clip();
  const ir = img.width / img.height;
  const br = w / h;
  let dw = w, dh = h, dx = x, dy = y;
  if (ir > br) {
    dw = h * ir;
    dx = x - (dw - w) / 2;
  } else {
    dh = w / ir;
    dy = y - (dh - h) / 2;
  }
  c.drawImage(img, dx, dy, dw, dh);
  c.restore();
}

function drawWrappedText(c, text, x, y, maxW, lineH, maxLines = 2, align = "center") {
  c.textAlign = align;
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let current = "";

  for (const w of words) {
    const test = current ? `${current} ${w}` : w;
    if (c.measureText(test).width > maxW && current) {
      lines.push(current);
      current = w;
      if (lines.length === maxLines - 1) break;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  lines.slice(0, maxLines).forEach((line, idx) => {
    let out = line;
    if (idx === maxLines - 1 && c.measureText(out).width > maxW) {
      while (out.length > 3 && c.measureText(out + "...").width > maxW) {
        out = out.slice(0, -1);
      }
      out += "...";
    }
    c.fillText(out, x, y + idx * lineH);
  });
}

function getCardAccent(rank, theme) {
  if (state.medals && rank === 1) return { main: "#b47412", sub: "#e0a024", text: "#ffffff" };
  if (state.medals && rank === 2) return { main: "#475569", sub: "#94a3b8", text: "#ffffff" };
  if (state.medals && rank === 3) return { main: "#a85124", sub: "#d97745", text: "#ffffff" };
  return { main: theme.accent, sub: theme.accent2, text: theme.accentText };
}

function drawPatternFallback(c, t, w, h, theme) {
  if (state.bgStyle === "dots") {
    const step = 48;
    const ox = -((t * 34) % step);
    c.fillStyle = theme.pattern;
    for (let x = ox; x < w; x += step) {
      for (let y = 24; y < h; y += step) {
        c.beginPath();
        c.arc(x, y, 1.8, 0, Math.PI * 2);
        c.fill();
      }
    }
  } else if (state.bgStyle === "grid") {
    c.strokeStyle = theme.pattern;
    c.lineWidth = 1;
    const step = 72;
    const offsetX = -((t * 36) % step);
    c.beginPath();
    for (let x = offsetX; x < w; x += step) {
      c.moveTo(x, 0);
      c.lineTo(x, h);
    }
    for (let y = 0; y < h; y += step) {
      c.moveTo(0, y);
      c.lineTo(w, y);
    }
    c.stroke();
  }
}

function drawBlurredCanvasCover(c, bCan, w, h, alpha, zoom) {
  if (!bCan || alpha <= 0.01) return;
  const ir = bCan.width / bCan.height;
  const br = w / h;
  let dw = w * zoom, dh = h * zoom;
  if (ir > br) dw = dh * ir;
  else dh = dw / ir;
  c.save();
  c.globalAlpha = alpha;
  c.drawImage(bCan, (w - dw) / 2, (h - dh) / 2, dw, dh);
  c.restore();
}

function drawReadabilityVeil(c, w, h, theme) {
  const v = state.veilPct / 100;
  const veilGrad = c.createLinearGradient(0, 0, 0, h);
  veilGrad.addColorStop(0, `rgba(${theme.veilRgb}, ${Math.min(0.94, v + 0.14)})`);
  veilGrad.addColorStop(0.5, `rgba(${theme.veilRgb}, ${v})`);
  veilGrad.addColorStop(1, `rgba(${theme.veilRgb}, ${Math.min(0.94, v + 0.16)})`);
  c.fillStyle = veilGrad;
  c.fillRect(0, 0, w, h);
}

function drawBackground(c, t, scrollX, isIntro, theme) {
  const grad = c.createLinearGradient(0, 0, 0, VH);
  grad.addColorStop(0, theme.bg1);
  grad.addColorStop(1, theme.bg2);
  c.fillStyle = grad;
  c.fillRect(0, 0, VW, VH);

  let drewPhotoBackdrop = false;

  if (state.blurBg && !isIntro && state.activeItems.length) {
    const n = state.activeItems.length;
    const rawIdx = scrollX / PITCH;
    const clampedIdx = Math.max(0, Math.min(n - 1, rawIdx));
    const i0 = Math.floor(clampedIdx);
    const i1 = Math.min(n - 1, i0 + 1);
    const frac = smoothstep(clampedIdx - i0);
    const enterAlpha = scrollX < 0 ? smoothstep(Math.max(0, 1 + scrollX / 360)) : 1;

    const img0 = resolveItemImage(state.activeItems[i0]);
    const img1 = i1 !== i0 ? resolveItemImage(state.activeItems[i1]) : null;

    const drawLayer = (img, alpha, phase) => {
      const bCan = getBlurredBackdropCanvas(img);
      if (!bCan || alpha <= 0.01) return;
      const zoom = state.kenBurns ? (1.06 + 0.04 * Math.sin(t * 0.35 + phase)) : 1.04;
      drawBlurredCanvasCover(c, bCan, VW, VH, alpha, zoom);
      drewPhotoBackdrop = true;
    };

    if (img0 && img1) {
      drawLayer(img0, enterAlpha, i0 * 1.7);
      drawLayer(img1, frac * enterAlpha, i1 * 1.7);
    } else if (img0) {
      drawLayer(img0, (i1 !== i0 ? (1 - frac) : 1) * enterAlpha, i0 * 1.7);
    } else if (img1) {
      drawLayer(img1, frac * enterAlpha, i1 * 1.7);
    }

    if (drewPhotoBackdrop) {
      drawReadabilityVeil(c, VW, VH, theme);
    }
  }

  if (!drewPhotoBackdrop) {
    drawPatternFallback(c, t, VW, VH, theme);
  }
}

function drawSingleItemBackground(c, item, w, h, t, theme) {
  const grad = c.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, theme.bg1);
  grad.addColorStop(1, theme.bg2);
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);

  const img = state.blurBg ? resolveItemImage(item) : null;
  if (img) {
    const bCan = getBlurredBackdropCanvas(img);
    if (bCan) {
      drawBlurredCanvasCover(c, bCan, w, h, 1, 1.06);
      drawReadabilityVeil(c, w, h, theme);
      return;
    }
  }
  drawPatternFallback(c, t, w, h, theme);
}

function drawSingleCard(c, item, cx, cy, scale, focus, animP, theme) {
  c.save();
  c.translate(cx, cy);
  c.scale(scale, scale);

  const x = -CARD_W / 2;
  const y = -CARD_H / 2;
  const col = getCardAccent(item.rank, theme);

  c.shadowColor = focus > 0.35 ? theme.shadowFocus : theme.shadow;
  c.shadowBlur = focus > 0.35 ? 34 : 16;
  c.shadowOffsetY = focus > 0.35 ? 11 : 6;

  roundRectPath(c, x, y, CARD_W, CARD_H, 24);
  c.fillStyle = theme.cardBg;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;

  c.save();
  roundRectPath(c, x, y, CARD_W, CARD_H, 24);
  c.clip();
  c.fillStyle = focus > 0.35 ? col.main : theme.cardBorder;
  c.fillRect(x, y, CARD_W, focus > 0.35 ? 6 : 4);
  c.restore();

  roundRectPath(c, x, y, CARD_W, CARD_H, 24);
  c.lineWidth = focus > 0.45 ? 2.2 : 1.5;
  c.strokeStyle = focus > 0.45 ? col.main : theme.cardBorder;
  c.stroke();

  const imgX = x + 22;
  const imgY = y + 24;
  const imgW = CARD_W - 44;
  const imgH = 286;
  const loadedImg = resolveItemImage(item);

  if (loadedImg) {
    drawCoverImage(c, loadedImg, imgX, imgY, imgW, imgH, 16);
  } else {
    roundRectPath(c, imgX, imgY, imgW, imgH, 16);
    const pg = c.createLinearGradient(imgX, imgY, imgX + imgW, imgY + imgH);
    pg.addColorStop(0, theme.thumbBg1);
    pg.addColorStop(1, theme.thumbBg2);
    c.fillStyle = pg;
    c.fill();

    c.fillStyle = col.main;
    c.globalAlpha = 0.28;
    c.font = "800 104px system-ui, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const initials = (item.name || "?").slice(0, 2).toUpperCase();
    c.fillText(initials, 0, imgY + imgH / 2 + 2);
    c.globalAlpha = 1;
    c.textBaseline = "alphabetic";
  }

  roundRectPath(c, imgX, imgY, imgW, imgH, 16);
  c.lineWidth = 1.5;
  c.strokeStyle = theme.cardBorder;
  c.stroke();

  const pillW = item.rank >= 100 ? 104 : 84;
  roundRectPath(c, imgX + 12, imgY + 12, pillW, 44, 11);
  c.fillStyle = col.main;
  c.fill();
  c.fillStyle = col.text;
  c.font = "800 23px system-ui, sans-serif";
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillText(`#${item.rank}`, imgX + 12 + pillW / 2, imgY + 35);
  c.textBaseline = "alphabetic";

  c.fillStyle = theme.text;
  c.font = "800 29px system-ui, sans-serif";
  drawWrappedText(c, item.name, 0, imgY + imgH + 44, CARD_W - 48, 34, 2, "center");

  c.fillStyle = theme.muted;
  c.font = "500 18.5px system-ui, sans-serif";
  drawWrappedText(c, item.subtext || "", 0, imgY + imgH + 112, CARD_W - 48, 24, 1, "center");

  const numVal = Number(item.value) || 0;
  let shownVal = item.displayValue || String(numVal);
  if (state.showProgress && animP < 0.99 && numVal > 0) {
    const cur = numVal * animP;
    const formatted = cur >= 100 ? Math.round(cur).toLocaleString() : cur.toFixed(2);
    shownVal = `${state.data.prefix || ""}${formatted}${state.data.unit ? " " + state.data.unit : ""}`;
  }

  c.fillStyle = col.main;
  c.font = "800 38px system-ui, sans-serif";
  c.textAlign = "center";
  c.fillText(shownVal, 0, imgY + imgH + 170);

  const barX = x + 32;
  const barY = imgY + imgH + 192;
  const barW = CARD_W - 64;
  const barH = 12;
  roundRectPath(c, barX, barY, barW, barH, 6);
  c.fillStyle = theme.trackBg;
  c.fill();

  const maxV = Number(state.data.maxValue) || Math.max(...state.activeItems.map(i => Number(i.value) || 1), 1);
  const ratio = Math.max(0.06, Math.min(1, numVal / maxV));
  const fillW = barW * ratio * (state.showProgress ? animP : 1);

  if (fillW > 2) {
    roundRectPath(c, barX, barY, fillW, barH, 6);
    const bg = c.createLinearGradient(barX, 0, barX + barW, 0);
    bg.addColorStop(0, col.main);
    bg.addColorStop(1, col.sub);
    c.fillStyle = bg;
    c.fill();
  }

  const factX = x + 22;
  const factY = barY + 26;
  const factW = CARD_W - 44;
  const factH = 92;
  roundRectPath(c, factX, factY, factW, factH, 14);
  c.fillStyle = theme.factBg;
  c.fill();

  c.fillStyle = theme.text;
  c.font = "500 18px system-ui, sans-serif";
  drawWrappedText(c, item.fact || "", 0, factY + 38, factW - 28, 25, 2, "center");

  c.restore();
}

function drawIntroOverlay(c, t, theme) {
  const frac = Math.min(1, t / INTRO_SEC);
  const fadeOut = frac > 0.8 ? 1 - (frac - 0.8) / 0.2 : 1;

  c.save();
  c.globalAlpha = fadeOut;

  const boxW = 620, boxH = 330;
  const bx = VW / 2 - boxW / 2, by = 330;
  c.shadowColor = theme.shadowFocus;
  c.shadowBlur = 32;
  c.shadowOffsetY = 12;
  roundRectPath(c, bx, by, boxW, boxH, 26);
  c.fillStyle = theme.cardBg;
  c.fill();
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;

  c.save();
  roundRectPath(c, bx, by, boxW, boxH, 26);
  c.clip();
  c.fillStyle = theme.accent;
  c.fillRect(bx, by, boxW, 6);
  c.restore();

  roundRectPath(c, bx, by, boxW, boxH, 26);
  c.lineWidth = 1.5;
  c.strokeStyle = theme.cardBorder;
  c.stroke();

  c.textAlign = "center";
  c.fillStyle = theme.accent;
  c.font = "800 96px system-ui, sans-serif";
  c.fillText("#1 ?", VW / 2, by + 138);

  c.fillStyle = theme.text;
  c.font = "800 28px system-ui, sans-serif";
  c.fillText("WHO TAKES THE TOP SPOT?", VW / 2, by + 206);

  c.fillStyle = theme.muted;
  c.font = "600 21px system-ui, sans-serif";
  const topR = state.activeItems[0]?.rank ?? "";
  const endR = state.activeItems[state.activeItems.length - 1]?.rank ?? "";
  c.fillText(`Countdown: #${topR} to #${endR}`, VW / 2, by + 252);

  const pw = 390;
  roundRectPath(c, VW / 2 - pw / 2, by + 286, pw, 8, 4);
  c.fillStyle = theme.trackBg;
  c.fill();
  roundRectPath(c, VW / 2 - pw / 2, by + 286, pw * frac, 8, 4);
  c.fillStyle = theme.accent;
  c.fill();

  c.restore();
}

function renderFrame(targetCtx, outW, outH, timeSec, triggerSfx = false) {
  const scaleX = outW / VW;
  const scaleY = outH / VH;
  targetCtx.setTransform(scaleX, 0, 0, scaleY, 0, 0);

  const theme = THEMES[state.themeKey] || THEMES.editorial;
  const isIntro = state.showIntro && timeSec < INTRO_SEC;
  const scrollX = getScrollAtTime(timeSec);

  drawBackground(targetCtx, timeSec, scrollX, isIntro, theme);

  targetCtx.textAlign = "center";
  targetCtx.textBaseline = "alphabetic";
  targetCtx.fillStyle = theme.text;
  targetCtx.font = "800 46px system-ui, sans-serif";
  targetCtx.fillText(state.data.title || "Top Ranking", VW / 2, 74);

  targetCtx.fillStyle = theme.muted;
  targetCtx.font = "500 22px system-ui, sans-serif";
  targetCtx.fillText(state.data.subtitle || "", VW / 2, 114);

  if (isIntro) {
    drawIntroOverlay(targetCtx, timeSec, theme);
  } else {
    const items = state.activeItems;
    let closestItem = null;
    let closestDist = Infinity;

    items.forEach((item, i) => {
      const cx = VW / 2 + i * PITCH - scrollX;
      if (cx < -CARD_W || cx > VW + CARD_W) return;

      const dist = Math.abs(cx - VW / 2);
      const focus = Math.max(0, 1 - dist / 480);
      const scale = 0.94 + focus * 0.12;

      let animP = 1;
      if (state.showProgress) {
        const approach = Math.max(0, Math.min(1, (VW * 0.78 - cx) / 420));
        const prev = state.cardAnimMap.get(item.rank) || 0;
        animP = Math.max(prev, 1 - Math.pow(1 - approach, 3));
        state.cardAnimMap.set(item.rank, animP);
      }

      drawSingleCard(targetCtx, item, cx, 555, scale, focus, animP, theme);

      if (dist < closestDist) {
        closestDist = dist;
        closestItem = item;
      }
    });

    if (triggerSfx && closestItem && closestDist < 90 && state.lastFocusedRank !== closestItem.rank) {
      state.lastFocusedRank = closestItem.rank;
      playCardSfx(closestItem.rank);
    }
  }

  const overallFrac = Math.min(1, Math.max(0, timeSec / (state.totalDuration || 1)));
  targetCtx.fillStyle = theme.trackBg;
  targetCtx.fillRect(0, VH - 6, VW, 6);
  targetCtx.fillStyle = theme.accent;
  targetCtx.fillRect(0, VH - 6, VW * overallFrac, 6);

  if (state.data.source) {
    targetCtx.textAlign = "right";
    targetCtx.fillStyle = theme.muted;
    targetCtx.font = "500 18px system-ui, sans-serif";
    targetCtx.fillText(state.data.source, VW - 32, VH - 24);
  }
}

/* =========================================================
   Playback Loop
   ========================================================= */
function updatePlaybackUI() {
  const ratio = state.totalDuration ? state.elapsed / state.totalDuration : 0;
  $("timelineSlider").value = Math.round(ratio * 1000);
  $("timeLabel").textContent = `${formatTime(state.elapsed)} / ${formatTime(state.totalDuration)}`;
}

function resetPlayback() {
  state.playing = false;
  stopBgm();
  state.elapsed = 0;
  state.lastFocusedRank = null;
  state.cardAnimMap.clear();
  $("btnPlay").textContent = "▶ Play Preview";
  updatePlaybackUI();
  renderFrame(ctx, canvas.width, canvas.height, 0, false);
}

function tick(now) {
  if (!state.playing) return;
  const dt = Math.min(0.05, (now - state.lastFrameTime) / 1000);
  state.lastFrameTime = now;
  state.elapsed += dt;

  if (state.elapsed >= state.totalDuration) {
    state.elapsed = state.totalDuration;
    stopBgm();
    renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
    updatePlaybackUI();
    state.playing = false;
    $("btnPlay").textContent = "▶ Play Preview";
    return;
  }

  updateBgmGain(state.elapsed);
  renderFrame(ctx, canvas.width, canvas.height, state.elapsed, true);
  updatePlaybackUI();
  requestAnimationFrame(tick);
}

/* =========================================================
   Direct Video Export (Video + SFX + MP3 BGM Mixed)
   ========================================================= */
async function exportVideo() {
  if (state.exporting || !state.activeItems.length) return;
  state.playing = false;
  stopBgm();
  state.exporting = true;
  state.cancelExport = false;
  state.cardAnimMap.clear();
  state.lastFocusedRank = null;

  const res = Number($("selResolution").value);
  const fps = Number($("selFps").value);
  const outW = res === 1080 ? 1920 : 1280;
  const outH = res === 1080 ? 1080 : 720;

  canvas.width = outW;
  canvas.height = outH;

  const wrap = $("exportProgressWrap");
  const fill = $("exportProgressFill");
  const txt = $("exportProgressText");
  wrap.classList.remove("hidden");
  fill.style.width = "0%";
  txt.textContent = `Recording ${outW}×${outH} @ ${fps}fps... Tab khula rakhein.`;
  $("btnExportVideo").disabled = true;
  $("btnExportZip").disabled = true;
  $("btnStopExport").disabled = false;

  const hasAudio = state.sfxEnabled || Boolean(state.bgmBuffer);
  if (hasAudio) ensureAudio(true, true);

  const videoStream = canvas.captureStream(fps);
  const tracks = [...videoStream.getVideoTracks()];
  if (hasAudio && state.audioDest) {
    tracks.push(...state.audioDest.stream.getAudioTracks());
  }
  const combinedStream = new MediaStream(tracks);

  const mimeCandidates = [
    "video/mp4;codecs=avc1.42E01E,mp4a.40.2",
    "video/mp4",
    "video/webm;codecs=vp9,opus",
    "video/webm;codecs=vp8,opus",
    "video/webm"
  ];
  const mimeType = mimeCandidates.find(m => MediaRecorder.isTypeSupported(m)) || "";
  const chunks = [];

  const recorder = new MediaRecorder(combinedStream, {
    mimeType: mimeType || undefined,
    videoBitsPerSecond: res === 1080 ? 8_000_000 : 4_500_000
  });
  state.mediaRecorder = recorder;

  recorder.ondataavailable = (e) => { if (e.data && e.data.size > 0) chunks.push(e.data); };

  const finished = new Promise((resolve) => {
    recorder.onstop = () => resolve();
  });

  if (state.bgmBuffer) {
    startBgm(0, true);
  }
  recorder.start(250);
  const startWall = performance.now();

  await new Promise((resolve) => {
    function step(now) {
      if (state.cancelExport) return resolve();
      const t = (now - startWall) / 1000;
      const clampedT = Math.min(t, state.totalDuration);
      const pct = Math.min(100, Math.round((t / state.totalDuration) * 100));
      fill.style.width = `${pct}%`;
      txt.textContent = `Recording Video: ${pct}% (${formatTime(t)} / ${formatTime(state.totalDuration)})`;

      updateBgmGain(clampedT);
      renderFrame(ctx, outW, outH, clampedT, true);
      state.elapsed = clampedT;
      updatePlaybackUI();

      if (t >= state.totalDuration) return resolve();
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });

  stopBgm();
  if (recorder.state !== "inactive") recorder.stop();
  await finished;

  if (!state.cancelExport && chunks.length) {
    const ext = mimeType.includes("mp4") ? "mp4" : "webm";
    const blob = new Blob(chunks, { type: mimeType || "video/webm" });
    const hi = state.activeItems[0]?.rank ?? "start";
    const lo = state.activeItems[state.activeItems.length - 1]?.rank ?? "end";
    triggerDownload(blob, `ranking_${hi}_to_${lo}_${res}p.${ext}`);
    txt.textContent = `Done! Video saved as .${ext} (${(blob.size / 1048576).toFixed(1)} MB)`;
  } else {
    txt.textContent = "Export cancelled.";
  }

  canvas.width = 1280;
  canvas.height = 720;
  state.exporting = false;
  $("btnExportVideo").disabled = false;
  $("btnExportZip").disabled = false;
  $("btnStopExport").disabled = true;
  renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
}

/* =========================================================
   100% Offline Pure-JS ZIP Builder + Bulk PNG Exporter
   ========================================================= */
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function buildOfflineZip(files) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const data = f.data;
    const crc = crc32(data);
    const size = data.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lh.buffer);
    lv.setUint32(0, 0x04034b50, true);
    lv.setUint16(4, 20, true);
    lv.setUint32(14, crc, true);
    lv.setUint32(18, size, true);
    lv.setUint32(22, size, true);
    lv.setUint16(26, nameBytes.length, true);
    lh.set(nameBytes, 30);
    localParts.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cv = new DataView(ch.buffer);
    cv.setUint32(0, 0x02014b50, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint32(16, crc, true);
    cv.setUint32(20, size, true);
    cv.setUint32(24, size, true);
    cv.setUint16(28, nameBytes.length, true);
    cv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centralParts.push(ch);

    offset += lh.length + size;
  }

  const cdSize = centralParts.reduce((s, a) => s + a.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(8, files.length, true);
  ev.setUint16(10, files.length, true);
  ev.setUint32(12, cdSize, true);
  ev.setUint32(16, offset, true);

  return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
}

async function exportPngZip() {
  if (state.exporting || !state.activeItems.length) return;
  state.exporting = true;

  const mode = $("selPngMode").value;
  const wrap = $("exportProgressWrap");
  const fill = $("exportProgressFill");
  const txt = $("exportProgressText");
  wrap.classList.remove("hidden");
  $("btnExportVideo").disabled = true;
  $("btnExportZip").disabled = true;

  const offCanvas = document.createElement("canvas");
  const octx = offCanvas.getContext("2d");
  const theme = THEMES[state.themeKey] || THEMES.editorial;
  const zipFiles = [];

  if (mode === "card") {
    offCanvas.width = 900;
    offCanvas.height = 1200;
  } else {
    offCanvas.width = 1920;
    offCanvas.height = 1080;
  }

  for (let i = 0; i < state.activeItems.length; i++) {
    const item = state.activeItems[i];
    const pct = Math.round(((i + 1) / state.activeItems.length) * 100);
    fill.style.width = `${pct}%`;
    txt.textContent = `Generating PNG ${i + 1}/${state.activeItems.length} (Rank #${item.rank})...`;

    if (mode === "card") {
      octx.setTransform(1, 0, 0, 1, 0, 0);
      drawSingleItemBackground(octx, item, 900, 1200, i * 0.5, theme);
      drawSingleCard(octx, item, 450, 600, 1.62, 1, 1, theme);
    } else {
      octx.setTransform(1, 0, 0, 1, 0, 0);
      drawSingleItemBackground(octx, item, VW, VH, i * 0.5, theme);
      octx.textAlign = "center";
      octx.textBaseline = "alphabetic";
      octx.fillStyle = theme.text;
      octx.font = "800 46px system-ui, sans-serif";
      octx.fillText(state.data.title || "", VW / 2, 74);
      octx.fillStyle = theme.muted;
      octx.font = "500 22px system-ui, sans-serif";
      octx.fillText(state.data.subtitle || "", VW / 2, 114);
      drawSingleCard(octx, item, VW / 2, 565, 1.18, 1, 1, theme);
      if (state.data.source) {
        octx.textAlign = "right";
        octx.fillStyle = theme.muted;
        octx.font = "500 18px system-ui, sans-serif";
        octx.fillText(state.data.source, VW - 32, VH - 24);
      }
    }

    const blob = await new Promise(res => offCanvas.toBlob(res, "image/png"));
    const buf = new Uint8Array(await blob.arrayBuffer());
    const safeName = (item.name || "card").replace(/[^a-z0-9]/gi, "_").slice(0, 24);
    const rankPad = String(item.rank).padStart(3, "0");
    zipFiles.push({ name: `rank_${rankPad}_${safeName}.png`, data: buf });

    if (i % 4 === 0) await new Promise(r => setTimeout(r, 10));
  }

  txt.textContent = "Packing ZIP archive...";
  const zipBlob = buildOfflineZip(zipFiles);
  const hi = state.activeItems[0]?.rank ?? "start";
  const lo = state.activeItems[state.activeItems.length - 1]?.rank ?? "end";
  triggerDownload(zipBlob, `cards_${hi}_to_${lo}_${mode}.zip`);

  txt.textContent = `Done! ${zipFiles.length} PNGs downloaded in ZIP (${(zipBlob.size / 1048576).toFixed(1)} MB)`;
  state.exporting = false;
  $("btnExportVideo").disabled = false;
  $("btnExportZip").disabled = false;
}

function saveSnapshot() {
  const off = document.createElement("canvas");
  off.width = 1920;
  off.height = 1080;
  renderFrame(off.getContext("2d"), 1920, 1080, state.elapsed, false);
  off.toBlob(blob => triggerDownload(blob, `cards_frame_${Math.round(state.elapsed)}s.png`), "image/png");
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/* =========================================================
   Excel / CSV Parser & Event Bindings
   ========================================================= */
function parseSheetText(raw) {
  const lines = raw.trim().split(/\r?\n/).filter(Boolean);
  const items = [];

  for (const line of lines) {
    const delim = line.includes("\t") ? "\t" : ",";
    const cols = line.split(delim).map(s => s.trim().replace(/^"|"$/g, ""));
    const rank = Number(cols[0]);
    if (!Number.isFinite(rank) || rank <= 0) continue;

    const name = cols[1] || `Item #${rank}`;
    const subtext = cols[2] || "";
    const value = Number(String(cols[3] || "0").replace(/[^0-9.-]/g, "")) || 0;
    const displayValue = cols[4] || String(value);
    const image = cols[5] || `${rank}.jpg`;
    const fact = cols[6] || "";
    items.push({ rank, name, subtext, value, displayValue, image, fact });
  }
  return items;
}

function bindEvents() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      btn.classList.add("active");
      $(`tab-${btn.dataset.tab}`).classList.add("active");
    });
  });

  $("btnPlay").addEventListener("click", () => {
    if (state.exporting) return;
    if (state.playing) {
      state.playing = false;
      stopBgm();
      $("btnPlay").textContent = "▶ Play Preview";
    } else {
      ensureAudio(false);
      if (state.elapsed >= state.totalDuration - 0.05) {
        state.elapsed = 0;
        state.cardAnimMap.clear();
        state.lastFocusedRank = null;
      }
      state.playing = true;
      state.lastFrameTime = performance.now();
      startBgm(state.elapsed, false);
      $("btnPlay").textContent = "⏸ Pause";
      requestAnimationFrame(tick);
    }
  });

  $("btnReset").addEventListener("click", () => {
    if (!state.exporting) resetPlayback();
  });

  $("timelineSlider").addEventListener("input", (e) => {
    if (state.exporting) return;
    state.elapsed = (Number(e.target.value) / 1000) * state.totalDuration;
    state.cardAnimMap.clear();
    updatePlaybackUI();
    renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });

  $("timelineSlider").addEventListener("change", () => {
    if (state.exporting) return;
    if (state.playing && state.bgmBuffer) {
      startBgm(state.elapsed, false);
    }
  });

  const liveRedraw = () => {
    state.data.title = $("inpTitle").value;
    state.data.subtitle = $("inpSubtitle").value;
    state.data.source = $("inpSource").value;
    state.themeKey = $("selTheme").value;
    state.data.theme = state.themeKey;
    state.bgStyle = $("selBgStyle").value;
    $("txtJson").value = JSON.stringify(state.data, null, 2);
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  };

  ["inpTitle", "inpSubtitle", "inpSource", "selTheme", "selBgStyle"].forEach(id => {
    $(id).addEventListener("input", liveRedraw);
    $(id).addEventListener("change", liveRedraw);
  });

  // Blurred Backdrop Controls
  $("chkBlurBg").addEventListener("change", (e) => {
    state.blurBg = e.target.checked;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });
  $("chkKenBurns").addEventListener("change", (e) => {
    state.kenBurns = e.target.checked;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });
  $("inpBlur").addEventListener("input", (e) => {
    state.blurPx = Number(e.target.value);
    $("valBlur").textContent = `${state.blurPx} px`;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });
  $("inpVeil").addEventListener("input", (e) => {
    state.veilPct = Number(e.target.value);
    $("valVeil").textContent = `${state.veilPct}%`;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });

  // MP3 Background Music Controls
  $("inpBgm").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopBgm();
    $("bgmStatus").textContent = "Decoding audio...";
    try {
      const ac = ensureAudio(false, true);
      if (!ac) throw new Error("Browser mein Web Audio support nahi mila.");
      const arrBuf = await file.arrayBuffer();
      const decoded = await ac.decodeAudioData(arrBuf.slice(0));
      state.bgmBuffer = decoded;
      const shortName = file.name.length > 22 ? file.name.slice(0, 19) + "..." : file.name;
      $("bgmStatus").textContent = `${shortName} (${formatTime(decoded.duration)})`;
      if (state.playing) startBgm(state.elapsed, false);
    } catch (err) {
      state.bgmBuffer = null;
      $("bgmStatus").textContent = "Audio load failed";
      alert("Audio file decode nahi ho payi. Valid MP3 ya WAV file try karein.\n" + err.message);
    }
  });

  $("btnClearBgm").addEventListener("click", () => {
    stopBgm();
    state.bgmBuffer = null;
    $("inpBgm").value = "";
    $("bgmStatus").textContent = "No music loaded";
  });

  $("inpBgmVol").addEventListener("input", (e) => {
    const pct = Number(e.target.value);
    state.bgmVol = pct / 100;
    $("valBgmVol").textContent = `${pct}%`;
    updateBgmGain(state.elapsed);
  });

  $("chkBgmLoop").addEventListener("change", (e) => {
    state.bgmLoop = e.target.checked;
    if (state.bgmSource) state.bgmSource.loop = state.bgmLoop;
  });

  $("chkBgmFade").addEventListener("change", (e) => {
    state.bgmFade = e.target.checked;
    updateBgmGain(state.elapsed);
  });

  $("inpSpeed").addEventListener("input", (e) => {
    state.speed = Number(e.target.value);
    $("valSpeed").textContent = `${state.speed} px/s`;
    recalcTimeline();
    updateStatusBadge();
    updatePlaybackUI();
  });

  $("chkTopSlowMo").addEventListener("change", (e) => {
    state.topSlowMo = e.target.checked;
    recalcTimeline();
    updateStatusBadge();
  });
  $("chkIntro").addEventListener("change", (e) => {
    state.showIntro = e.target.checked;
    recalcTimeline();
    resetPlayback();
  });
  $("chkSfx").addEventListener("change", (e) => { state.sfxEnabled = e.target.checked; });
  $("chkProgress").addEventListener("change", (e) => {
    state.showProgress = e.target.checked;
    state.cardAnimMap.clear();
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });
  $("chkMedals").addEventListener("change", (e) => {
    state.medals = e.target.checked;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });

  $("btnLoadPreset").addEventListener("click", () => {
    const val = $("selPreset").value;
    if (val === "movies") state.data = buildMoviesPreset();
    else if (val === "sample100") state.data = build100SamplePreset();
    else state.data = buildLanguagesPreset();
    syncInputsFromData();
  });

  $("inpImages").addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []);
    let loaded = 0;
    for (const file of files) {
      const img = await new Promise((resolve) => {
        const url = URL.createObjectURL(file);
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => resolve(null);
        el.src = url;
      });
      if (img) {
        const lower = file.name.toLowerCase();
        const noExt = lower.replace(/\.[^.]+$/, "");
        state.localImages.set(lower, img);
        state.localImages.set(noExt, img);
        loaded++;
      }
    }
    const uniqueCount = new Set(state.localImages.values()).size;
    $("imgMatchStatus").textContent = `${uniqueCount} local photos ready (+${loaded} added)`;
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });

  $("btnClearImages").addEventListener("click", () => {
    state.localImages.clear();
    $("inpImages").value = "";
    $("imgMatchStatus").textContent = "0 local photos loaded";
    if (!state.playing) renderFrame(ctx, canvas.width, canvas.height, state.elapsed, false);
  });

  $("btnConvertCsv").addEventListener("click", () => {
    const parsed = parseSheetText($("txtCsv").value);
    if (!parsed.length) {
      alert("Valid rows nahi mile! Format check karein: rank, name, subtext, value, displayValue, image, fact");
      return;
    }
    const maxVal = Math.max(...parsed.map(p => p.value), 1) * 1.08;
    state.data.items = parsed;
    state.data.maxValue = Math.round(maxVal * 100) / 100;
    syncInputsFromData();
    alert(`${parsed.length} cards successfully load ho gaye!`);
  });

  $("btnApplyJson").addEventListener("click", () => {
    try {
      const parsed = JSON.parse($("txtJson").value);
      if (!Array.isArray(parsed.items)) throw new Error("'items' array missing hai.");
      state.data = parsed;
      syncInputsFromData();
    } catch (err) {
      alert("JSON Error: " + err.message);
    }
  });

  $("btnDownloadJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: "application/json" });
    triggerDownload(blob, "ranking_data.json");
  });

  $("inpJsonFile").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!Array.isArray(parsed.items)) throw new Error("Invalid JSON structure.");
      state.data = parsed;
      syncInputsFromData();
    } catch (err) {
      alert("JSON file error: " + err.message);
    }
  });

  $("inpRankFrom").addEventListener("change", rebuildActiveRange);
  $("inpRankTo").addEventListener("change", rebuildActiveRange);

  document.querySelectorAll(".batch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mode === "all") {
        const ranks = state.data.items.map(i => i.rank);
        $("inpRankFrom").value = Math.max(...ranks);
        $("inpRankTo").value = Math.min(...ranks);
      } else {
        $("inpRankFrom").value = btn.dataset.from;
        $("inpRankTo").value = btn.dataset.to;
      }
      rebuildActiveRange();
    });
  });

  $("btnExportVideo").addEventListener("click", exportVideo);
  $("btnStopExport").addEventListener("click", () => { state.cancelExport = true; });
  $("btnExportZip").addEventListener("click", exportPngZip);
  $("btnSnap").addEventListener("click", saveSnapshot);
}

// Init
bindEvents();
syncInputsFromData();