"use strict";
/* ================= CONFIG — EDIT HERE ================= */
const CONFIG = {
  // Birthday girl's name
  name: "Urvi",
  // Automatic Lock: 7 Dec 2026, 9:59 PM IST
  lockAt: "2026-12-07T21:59:00+05:30",
  // Birthday: 17 Dec 2026, 12:00 AM midnight IST
  target: "2026-12-17T00:00:00+05:30",
  // Background music file (with gentle Web Audio fallback if file is absent)
  music: "assets/birthday-music.mp3",
  // Original photograph with Tiger (featured memory)
  featuredPhoto: {
    id: "featured-urvi-tiger",
    src: "assets/1000088172.jpg",
    title: "Urvi & Tiger 💜🐾",
    cap: "Someone has a favourite human... and Tiger knows exactly who that is! A heartwarming snapshot of pure happiness."
  },
  // Candidate paths to locate the existing photograph in the project folder without renaming/moving it
  photoCandidates: [
    "assets/1000088172.jpg",
    "1000088172.jpg",
    "./1000088172.jpg",
    "assets/1000088172.JPG",
    "1000088172.JPG",
    "assets/1000088172.jpeg",
    "1000088172.jpeg",
    "assets/1000088172.JPEG",
    "1000088172.JPEG",
    "assets/1000088172.png",
    "1000088172.png",
    "assets/1000088172.PNG",
    "1000088172.PNG",
    "assets/1000088172.webp",
    "1000088172.webp",
    "images/1000088172.jpg",
    "images/1000088172.JPG",
    "images/1000088172.jpeg",
    "images/1000088172.png",
    "img/1000088172.jpg",
    "img/1000088172.JPG",
    "photos/1000088172.jpg",
    "Assets/1000088172.jpg",
    "Assets/1000088172.JPG",
    "assets/urvi.jpg",
    "urvi.jpg",
    "assets/urvi-tiger.jpg",
    "urvi-tiger.jpg",
    "assets/tiger.jpg",
    "tiger.jpg"
  ],
  // Original photos array preserved for compatibility
  photos: [
    { src: "assets/1000088172.jpg", cap: "Urvi with Tiger 🐾💜" },
    { src: "assets/photo2.jpg", cap: "Add a caption" },
    { src: "assets/photo3.jpg", cap: "Add a caption" }
  ],
  // Heartfelt, natural, sister-like birthday messages for Urvi
  messages: [
    ["🎂", "A Special Birthday Wish", "Happy Birthday, Urvi! May your 17th of December sparkle with laughter, warmth, your favourite purple and light-blue vibes, and every little thing that makes your heart genuinely happy."],
    ["🌟", "Appreciating You, Urvi", "Having you as my class sister is something I truly appreciate. You bring such a calm, positive, and welcoming energy to class, and your kindness never goes unnoticed."],
    ["😊", "Never Lose That Smile", "Keep smiling just the way you do, Urvi—even on the tiring or hectic days. Your cheerfulness quietly brightens the room for everyone lucky enough to be around you."],
    ["🚀", "Success & Happiness", "I wish you tremendous success in every goal you chase, peaceful days, proud milestones, and the kind of lasting happiness that stays with you in every chapter ahead."],
    ["💜", "How Special You Are", "Sometimes people forget how meaningful their presence is. So here is a birthday reminder: you matter deeply, you deserve all good things, and you are truly one of a kind."],
    ["💌", "Your Emotional Letter", "I wrote a longer, heartfelt birthday letter just for you, Urvi. Tap 'OPEN YOUR SPECIAL LETTER 💌' right below to read every word."]
  ],
  // Complete heartfelt emotional letter for Urvi (class sister, non-romantic)
  letter: "Dear Urvi,\n\nHappy Birthday! 🎂💜💙\n\nToday is 17 December—your day—and I wanted to build something memorable just to celebrate you and say thank you for being such a wonderful class sister.\n\nNot everyone realizes how much a genuinely kind, warm-hearted person can make everyday life better, yet you do that effortlessly. Having a class sister like you makes ordinary days feel lighter, friendlier, and much more meaningful.\n\nAs you begin this new year of your life, my sincerest wish for you is that happiness finds you in both the big achievements and the quiet everyday moments. May your hard work always open the right doors, may your health stay strong, and may your mind always feel peaceful and proud of how far you have come.\n\nNever forget how special you are—not just today, on your birthday, but on every single day of the year. Keep your big heart, keep your bright smile, and always stay true to the wonderful person you are.\n\nOf course, I hope Tiger gives you the happiest birthday welcome too 🐾🐶—and I truly hope your day is overflowing with celebration, laughter, and unlimited chicken! 🍗✨\n\nWishing you the very happiest, brightest, most unforgettable birthday, Urvi.\n\nWith lots of warmth, gratitude, and respect,\nYour class brother 💜",
  // Seven birthday wishes for Urvi
  wishes: [
    ["😄", "Happiness", "May every single morning greet you with peace of mind and a genuine reason to smile, Urvi."],
    ["💪", "Good Health", "May you always stay healthy, energetic, strong, and full of vibrant life."],
    ["🏆", "Success", "May every effort you put into your dreams turn into proud achievements and well-earned success."],
    ["🌈", "New Opportunities", "May exciting new paths, inspiring experiences, and wonderful opportunities find their way to you."],
    ["📷", "Beautiful Memories", "May this year fill your days with unforgettable moments worth keeping on your Memory Wall forever."],
    ["✨", "Endless Smiles", "May laughter follow you wherever you go—at home, in class, and everywhere in between."],
    ["🌠", "A Wonderful Future", "May the road ahead be painted in deep purple, sky blue, and dreams brighter than you can imagine."]
  ]
};
/* ====================================================== */

const $ = (s, r = document) => r.querySelector(s);
const LOCK_TIME = Date.parse(CONFIG.lockAt);
const TARGET = Date.parse(CONFIG.target);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

const CELEBRATED_KEY = "urvi_bday_celebrated_2026";
const MEM_SEEDED_KEY = "urvi_memory_wall_seeded_v1";

/* ---------- Cached frequently accessed DOM elements ---------- */
const DOM = {
  fps: $("#fps"),
  pl: $("#pl"),
  mu: $("#mu"),
  intro: $("#intro"),
  introH: $("#introH"),
  main: $("#main"),
  heroH: $("#heroH"),
  countSub: $("#countSub"),
  bday: $("#bday"),
  bl: $("#bl"),
  lockScreen: $("#lockScreen"),
  lockProgressBar: $("#lockProgressBar"),
  midnightStage: $("#midnightStage"),
  toast: $("#toast"),
  lb: $("#lb"),
  lbImg: $("#lb img"),
  lbTitle: $("#lbTitle"),
  lbCap: $("#lb p"),
  lbDate: $("#lbDate"),
  lt: $("#lt"),
  ltBox: $("#ltBox"),
  gallery: $("#gallery"),
  memEmpty: $("#memEmptyState"),
  memCountBadge: $("#memCountBadge"),
  memAddModal: $("#memAddModal"),
  memEditModal: $("#memEditModal"),
  cdEls: {
    cd: $("#cd"), ch: $("#ch"), cm: $("#cm"), cs: $("#cs"),
    lcd: $("#lcd"), lch: $("#lch"), lcm: $("#lcm"), lcs: $("#lcs")
  }
};

/* ---------- Resilient Urvi & Tiger Photograph Resolver ---------- */
let resolvedUrviPhotoSrc = CONFIG.featuredPhoto.src;
let photoProbeStarted = false;
let photoProbePromise = null;

function applyResolvedPhotoToDom(url) {
  resolvedUrviPhotoSrc = url;
  CONFIG.featuredPhoto.src = url;
  document.querySelectorAll("img.urvi-photo").forEach(im => {
    if (im.dataset.resolvedSrc !== url) {
      im.dataset.resolvedSrc = url;
      im.src = url;
    }
    if (im.complete && im.naturalWidth > 0) im.classList.add("loaded");
  });
  const featTileImg = document.querySelector('#gallery figure[data-id="' + CONFIG.featuredPhoto.id + '"] img');
  if (featTileImg && !featTileImg.dataset.isBlob) {
    featTileImg.src = url;
    featTileImg.closest("figure")?.classList.remove("empty");
  }
}

function resolveUrviPhotoPath() {
  if (photoProbePromise) return photoProbePromise;
  photoProbeStarted = true;
  photoProbePromise = new Promise(resolve => {
    const list = CONFIG.photoCandidates;
    let idx = 0;
    function tryNext() {
      if (idx >= list.length) {
        resolve(CONFIG.featuredPhoto.src);
        return;
      }
      const candidate = list[idx++];
      const probe = new Image();
      probe.onload = () => {
        if (probe.naturalWidth > 0) {
          applyResolvedPhotoToDom(candidate);
          resolve(candidate);
        } else {
          tryNext();
        }
      };
      probe.onerror = tryNext;
      probe.src = candidate;
    }
    tryNext();
  });
  return photoProbePromise;
}

function attachPhotoLoad(im) {
  if (!im || im.dataset.photoBound) return;
  im.dataset.photoBound = "1";
  const ok = () => {
    im.classList.add("loaded");
    im.closest("figure")?.classList.remove("empty");
  };
  const onErr = () => {
    if (im.classList.contains("urvi-photo") || im.dataset.isFeatured === "1") {
      resolveUrviPhotoPath().then(url => {
        if (url && im.getAttribute("src") !== url) {
          im.src = url;
        }
      });
    }
  };
  if (im.complete && im.naturalWidth > 0) {
    ok();
  } else if (im.complete && im.naturalWidth === 0) {
    onErr();
  }
  im.addEventListener("load", ok);
  im.addEventListener("error", onErr);
}

/* ---------- Toast helper ---------- */
let toastTimer = 0;
function showToast(msg, ms = 3200) {
  const el = DOM.toast;
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), ms);
}

/* ---------- Audio (synth sfx + optional music file + gentle fallback melody) ---------- */
let ac, muted = false, synthBgmTimer = 0, synthBgmPlaying = false;
function tone(f, d, w = 0, type = "sine", v = .08) {
  if (muted) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume().catch(() => {});
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + w;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(.001, t + d);
    o.connect(g); g.connect(ac.destination);
    o.start(t); o.stop(t + d);
  } catch (e) {}
}
const sfx = {
  open: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, .4, i * .1)),
  gift: () => [392, 523, 659, 784, 1047, 1318].forEach((f, i) => tone(f, .5, i * .11, "triangle", .09)),
  blow: () => { for (let i = 0; i < 6; i++) tone(300 - i * 30, .12, i * .05, "sawtooth", .03); },
  party: () => [523, 523, 587, 523, 698, 659, 523, 523, 587, 523, 784, 698].forEach((f, i) => tone(f, .35, i * .26, "triangle", .085))
};

const music = new Audio(CONFIG.music);
music.loop = true;
music.volume = .5;
let musicFileFailed = false;
music.addEventListener("error", () => { musicFileFailed = true; });

const BGM_NOTES = [
  [392, .35], [392, .35], [440, .6], [392, .6], [523, .6], [494, 1.0],
  [392, .35], [392, .35], [440, .6], [392, .6], [587, .6], [523, 1.0],
  [392, .35], [392, .35], [784, .6], [659, .6], [523, .6], [494, .6], [440, .9],
  [698, .35], [698, .35], [659, .6], [523, .6], [587, .6], [523, 1.1]
];
let bgmStep = 0;
function startSynthBgm() {
  if (synthBgmPlaying) return;
  synthBgmPlaying = true;
  DOM.pl.textContent = "⏸️";
  const next = () => {
    if (!synthBgmPlaying) return;
    if (!document.hidden && !muted) {
      const [freq, dur] = BGM_NOTES[bgmStep % BGM_NOTES.length];
      tone(freq, dur * .9, 0, "sine", .045);
      tone(freq / 2, dur * .9, 0, "triangle", .02);
      bgmStep++;
      synthBgmTimer = setTimeout(next, dur * 680);
    } else {
      synthBgmTimer = setTimeout(next, 500);
    }
  };
  next();
}
function stopSynthBgm() {
  synthBgmPlaying = false;
  clearTimeout(synthBgmTimer);
}
function playMusic() {
  if (musicFileFailed) { startSynthBgm(); return; }
  music.play().then(() => {
    stopSynthBgm();
    DOM.pl.textContent = "⏸️";
  }).catch(() => {
    startSynthBgm();
  });
}
function pauseAllMusic() {
  music.pause();
  stopSynthBgm();
  DOM.pl.textContent = "🎵";
}
DOM.pl.onclick = () => {
  if (music.paused && !synthBgmPlaying) playMusic();
  else pauseAllMusic();
};
DOM.mu.onclick = () => {
  muted = !muted;
  music.muted = muted;
  DOM.mu.textContent = muted ? "🔇" : "🔊";
};

/* ---------- High-Efficiency Particle Engine (Strict 40 FPS Target + Offscreen Sprite Cache + Pooling) ---------- */
const cv = $("#bg"), cx = cv.getContext("2d", { alpha: true });
const FPS_CAP = 40, INTERVAL = 1000 / FPS_CAP; // 25ms target update interval
const COLS = ["#8fdcff", "#c4a6ff", "#ffffff", "#7c3aed", "#4fb8ff", "#ff9ee0", "#a78bfa", "#bae6fd"];

let W = 0, H = 0, lastResizeW = 0, lastResizeH = 0;
let bgp = [], fx = [], fxPool = [], trails = [];
let last = 0, raf = 0, frames = 0, fpsT = 0, lastReportedFps = -1;
let ptrX = 0, ptrY = 0, curPtrX = 0, curPtrY = 0;

/* Pre-rendered offscreen sprite atlas (identical visual quality, far lower per-frame CPU cost) */
const SPRITES = { bokeh: {}, heart: {}, star: {}, sparkle: {}, dust: {} };
function makeSprite(size, paintFn) {
  const c = document.createElement("canvas");
  c.width = size; c.height = size;
  const g = c.getContext("2d");
  paintFn(g, size / 2, size);
  return c;
}
function buildSpriteCache() {
  for (let i = 0; i < COLS.length; i++) {
    const col = COLS[i];
    SPRITES.bokeh[col] = makeSprite(64, (g, mid) => {
      const grad = g.createRadialGradient(mid, mid, 2, mid, mid, mid - 2);
      grad.addColorStop(0, col);
      grad.addColorStop(0.72, col);
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.beginPath(); g.arc(mid, mid, mid - 2, 0, 6.283); g.fill();
    });
    SPRITES.heart[col] = makeSprite(36, (g, mid) => {
      const s = 10;
      g.fillStyle = col;
      g.beginPath(); g.moveTo(mid, mid - 4 + s * .3);
      g.bezierCurveTo(mid, mid - 4 - s * .2, mid - s, mid - 4 - s * .2, mid - s, mid - 4 + s * .35);
      g.bezierCurveTo(mid - s, mid - 4 + s * .9, mid, mid - 4 + s * 1.1, mid, mid - 4 + s * 1.4);
      g.bezierCurveTo(mid, mid - 4 + s * 1.1, mid + s, mid - 4 + s * .9, mid + s, mid - 4 + s * .35);
      g.bezierCurveTo(mid + s, mid - 4 - s * .2, mid, mid - 4 - s * .2, mid, mid - 4 + s * .3);
      g.fill();
    });
    SPRITES.star[col] = makeSprite(24, (g, mid) => {
      g.fillStyle = col;
      g.fillRect(2, mid - 1, 20, 2);
      g.fillRect(mid - 1, 2, 2, 20);
    });
    SPRITES.sparkle[col] = makeSprite(32, (g, mid) => {
      const r = 13;
      g.fillStyle = col;
      g.beginPath();
      g.moveTo(mid, mid - r); g.lineTo(mid + r * .28, mid - r * .28);
      g.lineTo(mid + r, mid); g.lineTo(mid + r * .28, mid + r * .28);
      g.lineTo(mid, mid + r); g.lineTo(mid - r * .28, mid + r * .28);
      g.lineTo(mid - r, mid); g.lineTo(mid - r * .28, mid - r * .28);
      g.closePath(); g.fill();
    });
    SPRITES.dust[col] = makeSprite(16, (g, mid) => {
      g.fillStyle = col;
      g.beginPath(); g.arc(mid, mid, 5, 0, 6.283); g.fill();
    });
  }
}
buildSpriteCache();

/* Preserved helper for compatibility */
function heart(x, y, s) {
  cx.beginPath(); cx.moveTo(x, y + s * .3);
  cx.bezierCurveTo(x, y - s * .2, x - s, y - s * .2, x - s, y + s * .35);
  cx.bezierCurveTo(x - s, y + s * .9, x, y + s * 1.1, x, y + s * 1.4);
  cx.bezierCurveTo(x, y + s * 1.1, x + s, y + s * .9, x + s, y + s * .35);
  cx.bezierCurveTo(x + s, y - s * .2, x, y - s * .2, x, y + s * .3);
  cx.fill();
}

function allocFx(k, x, y, vx, vy, g, dr, rot, vr, s, c, life, max, ch) {
  const f = fxPool.length ? fxPool.pop() : {};
  f.k = k; f.x = x; f.y = y; f.px = x; f.py = y;
  f.vx = vx; f.vy = vy; f.g = g; f.dr = dr;
  f.rot = rot; f.vr = vr; f.s = s; f.c = c;
  f.life = life; f.max = max; f.ch = ch || "";
  fx.push(f);
}

function resize(force) {
  const nw = innerWidth, nh = innerHeight;
  // Ignore tiny mobile browser address-bar height jitters during scroll
  if (!force && nw === lastResizeW && Math.abs(nh - lastResizeH) < 110) return;
  lastResizeW = nw; lastResizeH = nh;
  W = nw; H = nh;
  // Smart DPR scaling: crisp on Retina & mobile while keeping 4K fill-rate smooth
  const rawDpr = devicePixelRatio || 1;
  const r = (W * H > 2100000) ? Math.min(rawDpr, 1.5) : Math.min(rawDpr, 2);
  cv.width = Math.round(W * r);
  cv.height = Math.round(H * r);
  cx.setTransform(r, 0, 0, r, 0, 0);

  const density = reduce ? 40 : Math.min(340, Math.max(130, Math.floor(W * H / 4200)));
  if (bgp.length === density) {
    for (let i = 0; i < bgp.length; i++) {
      if (bgp[i].x > W) bgp[i].x = rand(0, W);
      if (bgp[i].y > H) bgp[i].y = rand(0, H);
    }
    return;
  }
  bgp = Array.from({ length: density }, () => {
    const k = pick(["star", "star", "star", "heart", "bokeh", "dust", "dust", "diamond", "sparkle"]);
    const z = rand(.25, 1.1);
    const col = pick(COLS);
    return {
      k,
      x: rand(0, W),
      y: rand(0, H),
      z,
      r: k === "bokeh" ? rand(10, 34) * z : (k === "diamond" ? rand(3, 7) * z : rand(1.4, 5.5) * z),
      vy: -rand(5, 26) * z,
      vx: rand(-8, 8) * z,
      ph: rand(0, 6.283),
      rot: rand(0, 6.283),
      vr: rand(-1.2, 1.2),
      c: col,
      spr: SPRITES[k] ? SPRITES[k][col] : null
    };
  });
}

function spawnShootingStar() {
  const fromLeft = Math.random() > .5;
  trails.push({
    x: fromLeft ? rand(0, W * .4) : rand(W * .6, W),
    y: rand(0, H * .35),
    vx: (fromLeft ? 1 : -1) * rand(280, 480),
    vy: rand(120, 260),
    life: rand(.65, 1.15),
    max: 1.15,
    c: pick(["#8fdcff", "#d8b4fe", "#ffffff"])
  });
}

function update(dt, t) {
  const pLerp = dt * 4 > 1 ? 1 : dt * 4;
  curPtrX += (ptrX - curPtrX) * pLerp;
  curPtrY += (ptrY - curPtrY) * pLerp;

  if (!reduce && trails.length < 4 && Math.random() < dt * .75) spawnShootingStar();

  const tSinBase = t * 0.0006667;
  for (let i = 0, len = bgp.length; i < len; i++) {
    const p = bgp[i];
    p.x += (p.vx + Math.sin(tSinBase + p.ph) * 10 * p.z) * dt;
    p.y += p.vy * dt;
    p.rot += p.vr * dt;
    if (p.y < -48) { p.y = H + 48; p.x = rand(0, W); }
    if (p.x < -48) p.x = W + 48;
    else if (p.x > W + 48) p.x = -48;
  }

  for (let i = trails.length - 1; i >= 0; i--) {
    const tr = trails[i];
    tr.x += tr.vx * dt;
    tr.y += tr.vy * dt;
    tr.life -= dt;
    if (tr.life <= 0) {
      trails[i] = trails[trails.length - 1];
      trails.pop();
    }
  }

  const tRib = t * 0.004545;
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i];
    f.px = f.x; f.py = f.y;
    f.vy += f.g * dt;
    f.vx *= f.dr;
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.rot += f.vr * dt;
    f.life -= dt;
    if (f.k === "ribbon") f.x += Math.sin(tRib + f.rot) * 45 * dt;
    if (f.life <= 0 || f.y > H + 80) {
      if (fxPool.length < 900) fxPool.push(f);
      fx[i] = fx[fx.length - 1];
      fx.pop();
    }
  }
}

function draw(t) {
  cx.clearRect(0, 0, W, H);
  const tTw = t * 0.001818;
  const parX = curPtrX * 22;
  const parY = curPtrY * 18;

  for (let i = 0, len = bgp.length; i < len; i++) {
    const p = bgp[i];
    const px = p.x + parX * p.z;
    const py = p.y + parY * p.z;
    const tw = .5 + .5 * Math.sin(tTw + p.ph);

    if (p.k === "bokeh") {
      cx.globalAlpha = .08 + .09 * tw;
      const d = p.r * 2;
      cx.drawImage(p.spr, px - p.r, py - p.r, d, d);
    } else if (p.k === "heart") {
      cx.globalAlpha = .32 + .36 * tw;
      const sz = p.r * 3.8;
      cx.drawImage(p.spr, px - sz * .5, py - sz * .5, sz, sz);
    } else if (p.k === "star") {
      cx.globalAlpha = .3 + .7 * tw;
      const sz = p.r * 2.4;
      cx.drawImage(p.spr, px - sz * .5, py - sz * .5, sz, sz);
    } else if (p.k === "sparkle") {
      cx.globalAlpha = .35 + .65 * tw;
      const sz = p.r * (2.3 + .7 * tw);
      cx.drawImage(p.spr, px - sz * .5, py - sz * .5, sz, sz);
    } else if (p.k === "diamond") {
      cx.globalAlpha = .2 + .35 * tw;
      cx.save(); cx.translate(px, py); cx.rotate(p.rot);
      cx.strokeStyle = p.c; cx.lineWidth = 1.2;
      cx.strokeRect(-p.r * .6, -p.r * .6, p.r * 1.2, p.r * 1.2);
      cx.restore();
    } else {
      cx.globalAlpha = .24 + .34 * tw;
      const sz = p.r * 1.9;
      cx.drawImage(p.spr, px - sz * .5, py - sz * .5, sz, sz);
    }
  }

  for (let i = 0, len = trails.length; i < len; i++) {
    const tr = trails[i];
    const a = tr.life / tr.max;
    cx.globalAlpha = a > 0 ? a * .85 : 0;
    cx.strokeStyle = tr.c;
    cx.lineWidth = 2.2;
    cx.beginPath();
    cx.moveTo(tr.x, tr.y);
    cx.lineTo(tr.x - tr.vx * .14, tr.y - tr.vy * .14);
    cx.stroke();
    cx.fillStyle = "#fff";
    cx.beginPath(); cx.arc(tr.x, tr.y, 2.5, 0, 6.283); cx.fill();
  }

  let curFontSize = -1;
  for (let i = 0, len = fx.length; i < len; i++) {
    const f = fx[i];
    const alpha = f.life / f.max * 1.5;
    cx.globalAlpha = alpha > 1 ? 1 : (alpha < 0 ? 0 : alpha);
    const k = f.k;
    if (k === "spark") {
      cx.strokeStyle = f.c;
      cx.lineWidth = f.s || 2;
      cx.beginPath(); cx.moveTo(f.px, f.py); cx.lineTo(f.x, f.y); cx.stroke();
    } else if (k === "ring") {
      const prog = 1 - f.life / f.max;
      cx.strokeStyle = f.c;
      cx.lineWidth = 2.5 * (1 - prog);
      cx.beginPath(); cx.arc(f.x, f.y, f.s * prog, 0, 6.283); cx.stroke();
    } else if (k === "conf") {
      cx.fillStyle = f.c;
      cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot);
      cx.scale(1, Math.cos(f.rot * 2));
      cx.fillRect(-f.s, -f.s * .5, f.s * 2, f.s);
      cx.restore();
    } else if (k === "ribbon") {
      cx.fillStyle = f.c;
      cx.save(); cx.translate(f.x, f.y); cx.rotate(f.rot);
      cx.fillRect(-f.s * .35, -f.s * 1.4, f.s * .7, f.s * 2.8);
      cx.restore();
    } else if (k === "rise") {
      cx.fillStyle = f.c;
      cx.beginPath(); cx.arc(f.x, f.y, 2.4, 0, 6.283); cx.fill();
    } else {
      const fs = Math.round(f.s);
      if (fs !== curFontSize) {
        cx.font = fs + "px serif";
        cx.textAlign = "center";
        curFontSize = fs;
      }
      cx.fillText(f.ch, f.x, f.y);
    }
  }
  cx.globalAlpha = 1;
}

function loop(t) {
  raf = requestAnimationFrame(loop);
  const el = t - last;
  // Strict 40 FPS frame limiter (~25ms target interval)
  if (el < INTERVAL - 1.2) return;
  last = t - Math.min(Math.max(0, el - INTERVAL), INTERVAL);
  update(Math.min(el, 100) * 0.001, t);
  draw(t);
  frames++;
  const fpsElapsed = t - fpsT;
  if (fpsElapsed >= 1000) {
    const actualFps = Math.round(frames * 1000 / fpsElapsed);
    if (actualFps !== lastReportedFps) {
      lastReportedFps = actualFps;
      DOM.fps.textContent = "FPS: " + actualFps;
    }
    frames = 0;
    fpsT = t;
  }
}

function startLoop() {
  if (raf) return; // Prevent duplicate animation loops
  last = fpsT = performance.now();
  frames = 0;
  raf = requestAnimationFrame(loop);
}
function stopLoop() {
  if (!raf) return;
  cancelAnimationFrame(raf);
  raf = 0;
}

let resizeTimer = 0;
addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => resize(false), 120);
}, { passive: true });
addEventListener("orientationchange", () => setTimeout(() => resize(true), 180), { passive: true });
addEventListener("pointermove", e => {
  if (e.pointerType === "touch") return;
  ptrX = (e.clientX / Math.max(1, W) - .5) * 2;
  ptrY = (e.clientY / Math.max(1, H) - .5) * 2;
}, { passive: true });

resize(true);
startLoop();

/* ---------- Celebration & Particle Effects (Pooled) ---------- */
function confetti(x = W / 2, y = H / 3, n = 150) {
  const cap = reduce ? Math.min(40, n) : n;
  for (let i = 0; i < cap; i++) {
    const a = rand(0, 6.283), s = rand(150, 680);
    allocFx("conf", x, y, Math.cos(a) * s, Math.sin(a) * s - 260, 500, .97, rand(0, 6), rand(-9, 9), rand(4, 9), pick(COLS), rand(2.5, 4.8), 4.8);
  }
}
function ribbons(n = 36) {
  const cap = reduce ? 10 : n;
  for (let i = 0; i < cap; i++) {
    allocFx("ribbon", rand(0, W), -rand(10, 180), rand(-30, 30), rand(90, 210), 12, 1, rand(0, 6.283), rand(-4, 4), rand(6, 11), pick(COLS), rand(3.5, 6), 6);
  }
}
function firework(x = rand(W * .15, W * .85), y = rand(H * .12, H * .48)) {
  const c = pick(COLS), c2 = pick(COLS);
  allocFx("ring", x, y, 0, 0, 0, 1, 0, 0, rand(70, 140), c, .65, .65);
  const sparks = reduce ? 36 : 96;
  for (let i = 0; i < sparks; i++) {
    const a = i / sparks * 6.283, s = rand(110, 410) * (i % 2 ? 1 : .58);
    allocFx("spark", x, y, Math.cos(a) * s, Math.sin(a) * s, 165, .96, 0, 0, i % 4 === 0 ? 2.8 : 2, i % 3 ? c : c2, rand(1.0, 2.0), 2.0);
  }
  tone(rand(220, 440), .28, 0, "square", .02);
}
function emoji(x, y, ch, n = 12) {
  const cap = reduce ? Math.min(5, n) : n;
  for (let i = 0; i < cap; i++) {
    allocFx("emo", x, y, rand(-170, 170), rand(-390, -130), 220, .98, 0, 0, rand(20, 34), "#fff", rand(1.6, 2.7), 2.7, ch);
  }
}
function balloons(n = 16) {
  const cap = reduce ? 6 : n;
  for (let i = 0; i < cap; i++) {
    allocFx("emo", rand(0, W), H + 40, rand(-22, 22), -rand(95, 200), 0, 1, 0, 0, rand(30, 52), "#fff", 9.2, 9.2, pick(["🎈", "💜", "💙", "✨", "🎉"]));
  }
}
const center = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

/* ---------- Typing letter ---------- */
let typeTok = 0;
function typeText(el, text, speed = 28) {
  const tok = ++typeTok;
  el.textContent = "";
  let i = 0;
  (function step() {
    if (tok !== typeTok) return;
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(step, speed);
  })();
}

/* ---------- Build content ---------- */
const name = CONFIG.name;
const words = (name + "'s Birthday Is Here!").split(" ");
DOM.introH.innerHTML = words.map((w, i) => `<span style="animation-delay:${.2 + i * .15}s">${w}</span>`).join(" ");
DOM.heroH.textContent = name + "'s Birthday Is Here!";
DOM.bl.textContent = CONFIG.letter;

const cardsFrag = document.createDocumentFragment();
CONFIG.messages.forEach((m, i) => {
  const c = document.createElement("div");
  c.className = "card";
  c.setAttribute("role", "button");
  c.setAttribute("tabindex", "0");
  c.innerHTML = `<div class="ci"><div class="fa glass"><i>${m[0]}</i><span>${m[1]}</span><small>Tap to flip</small></div><div class="bk glass">${m[2]}</div></div>`;
  const toggleCard = () => { c.classList.toggle("f"); tone(660 + i * 40, .2); };
  c.onclick = toggleCard;
  c.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCard(); } };
  cardsFrag.append(c);
});
$("#cards").append(cardsFrag);

const wishesFrag = document.createDocumentFragment();
CONFIG.wishes.forEach(w => {
  const d = document.createElement("div");
  d.className = "glass wc rev";
  d.innerHTML = `<i>${w[0]}</i><h4>${w[1]}</h4><p>${w[2]}</p>`;
  wishesFrag.append(d);
});
$("#wishes").append(wishesFrag);

document.querySelectorAll("img.photo").forEach(attachPhotoLoad);
resolveUrviPhotoPath();

/* ---------- Reveal on scroll + 3D tilt (Desktop hover + touch-safe) ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .08 });
document.querySelectorAll(".rev").forEach(el => io.observe(el));

const hasFinePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
function bindTilt(el) {
  if (!hasFinePointer || el.dataset.tiltBound) return;
  el.dataset.tiltBound = "1";
  let tiltRaf = 0, lastE = null;
  el.addEventListener("pointermove", e => {
    if (e.pointerType === "touch") return;
    lastE = e;
    if (tiltRaf) return;
    tiltRaf = requestAnimationFrame(() => {
      tiltRaf = 0;
      if (!lastE) return;
      const r = el.getBoundingClientRect();
      const x = (lastE.clientX - r.left) / r.width - .5;
      const y = (lastE.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg) scale(1.03)`;
    });
  }, { passive: true });
  el.addEventListener("pointerleave", () => {
    lastE = null;
    if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
    el.style.transform = "";
  }, { passive: true });
}
document.querySelectorAll(".tilt").forEach(bindTilt);

/* ---------- Lightbox ---------- */
function openLightbox(src, title, caption, dateStr) {
  DOM.lbImg.src = src;
  DOM.lbImg.alt = title || caption || "Urvi memory";
  DOM.lbTitle.textContent = title || "";
  DOM.lbCap.textContent = caption || "";
  DOM.lbDate.textContent = dateStr ? "Saved on " + dateStr : "";
  DOM.lb.classList.add("show");
}
function closeLightbox() { DOM.lb.classList.remove("show"); }
DOM.lb.onclick = e => { if (e.target.id === "lb" || e.target.id === "lbClose") closeLightbox(); };
$("#lbClose").onclick = closeLightbox;

/* ---------- Intro ---------- */
$("#openBtn").onclick = e => {
  sfx.open(); playMusic();
  DOM.intro.classList.add("go");
  DOM.main.classList.add("on");
  confetti(e.clientX || W / 2, e.clientY || H / 2, 120);
  balloons(10);
  ribbons(18);
  setTimeout(() => { if (DOM.intro) DOM.intro.classList.add("hidden"); }, 1300);
};

/* ---------- Interactions ---------- */
let petClicks = 0;
$("#pet").onclick = e => {
  petClicks++;
  const [x, y] = center(e.currentTarget);
  emoji(x, y, "🐾", 10); emoji(x, y, "💜", 10); emoji(x, y, "🐶", 5);
  tone(880, .15); tone(1100, .2, .12);
  $("#petCount").textContent = petClicks === 1
    ? "Tiger wagged his tail! (1 happy hug sent 🐾)"
    : `Tiger is glowing with joy! (${petClicks} birthday hugs sent 🐾💜)`;
};

const CHICKEN_QUIPS = [
  "Certified rule of 17 December: Extra leg pieces are strictly mandatory for Urvi! 😋",
  "Breaking news: Birthday calories officially do not exist today! 🍗✨",
  "Chef's special for Urvi: Unlimited crispy, spicy, delicious chicken! 🔥🍗",
  "One does not simply stop at one serving on Urvi's birthday! 😄🍗",
  "Official birthday forecast: 100% chance of happiness and unlimited chicken! 💜🍗"
];
let chickenServes = 0;
function serveChicken(x, y, amount) {
  chickenServes++;
  emoji(x, y, "🍗", amount);
  emoji(x, y, "✨", 6);
  tone(440 + (chickenServes % 5) * 45, .18, 0, "triangle");
  $("#chickenQuip").textContent = CHICKEN_QUIPS[chickenServes % CHICKEN_QUIPS.length];
  $("#chickenCount").textContent = `Plates served to Urvi: ${chickenServes} 🍗`;
}
$("#chBtn").onclick = e => { const [x, y] = center(e.currentTarget); serveChicken(x, y, 16); };
$("#chick").onclick = e => {
  const [cxp, cyp] = e.clientX ? [e.clientX, e.clientY] : center(e.currentTarget);
  serveChicken(cxp, cyp, 8);
};
$("#chick").onkeydown = e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); const [x, y] = center(e.currentTarget); serveChicken(x, y, 8); }
};

$("#letterBtn").onclick = () => {
  DOM.lt.classList.add("show");
  typeText(DOM.ltBox, CONFIG.letter, 24);
};
function closeLetterModal() { DOM.lt.classList.remove("show"); typeTok++; }
DOM.lt.onclick = e => { if (e.target.id === "lt") closeLetterModal(); };
$("#ltClose").onclick = closeLetterModal;

let blown = false;
function blowCandles() {
  if (blown) return;
  blown = true;
  $("#cake").classList.add("out");
  sfx.blow();
  setTimeout(() => {
    confetti(W / 2, H / 2, 200);
    balloons(12);
    ribbons(20);
    $("#cakeMsg").textContent = "Your wish is on its way, Urvi! Happy Birthday! 🎂💜";
    $("#relight").classList.remove("hidden");
  }, 480);
  $("#blow").textContent = "Wish made! ✨";
}
$("#blow").onclick = blowCandles;
$("#cake").onclick = blowCandles;
$("#cake").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); blowCandles(); } };
$("#relight").onclick = () => {
  blown = false;
  $("#cake").classList.remove("out");
  $("#blow").textContent = "Blow out the candles 💨";
  $("#relight").classList.add("hidden");
  $("#cakeMsg").textContent = "Candles relit — make another sweet wish, Urvi! ✨";
  tone(720, .2, 0, "sine");
};

let opened = false;
function openGiftBox() {
  if (opened) return;
  opened = true;
  const g = $("#gift");
  g.classList.add("shake");
  tone(330, .14, 0, "triangle", .05);
  setTimeout(() => {
    g.classList.remove("shake");
    g.classList.add("open");
    $(".gift-stage").classList.add("opened");
    sfx.gift();
  }, 680);
  setTimeout(() => {
    const [x, y] = center(g);
    confetti(x, y - 60, 190);
    emoji(x, y - 60, "✨", 14);
    emoji(x, y - 60, "💜", 10);
    $("#giftMsg").textContent = "Surprise unlocked! You are appreciated more than you know, Urvi. Happy Birthday! 💜";
    $("#giftRevealCard").classList.remove("hidden");
  }, 1420);
}
$("#gift").onclick = openGiftBox;
$("#gift").onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGiftBox(); } };

$("#finalFireworksBtn").onclick = () => {
  sfx.party();
  confetti(W / 2, H / 3, 220);
  balloons(12);
  ribbons(24);
  for (let i = 0; i < 6; i++) setTimeout(firework, i * 340);
};

/* ---------- INTERACTIVE MEMORY WALL (IndexedDB Persistence + Delegated Events) ---------- */
const DB_NAME = "UrviMemoryWallDB";
const DB_VERSION = 1;
const STORE_NAME = "memories";
const VALID_MIME = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_IMAGE_BYTES = 18 * 1024 * 1024;

let memDbPromise = null;
let memObjectUrls = [];
let memCache = [];
let pendingUploadFiles = [];
let editingMemoryId = null;
let pendingReplaceBlob = null;
let pendingReplacePreviewUrl = null;

function openMemoryDB() {
  if (memDbPromise) return memDbPromise;
  memDbPromise = new Promise((resolve, reject) => {
    if (!("indexedDB" in window)) {
      reject(new Error("IndexedDB is not supported in this browser."));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = e => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Could not open local memory storage."));
  });
  return memDbPromise;
}

function dbGetAllMemories() {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  }));
}

function dbPutMemory(record) {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => reject(tx.error || new Error("Failed to save memory."));
    tx.onabort = () => reject(tx.error || new Error("Storage quota exceeded or write aborted."));
  }));
}

function dbDeleteMemory(id) {
  return openMemoryDB().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  }));
}

function clearMemoryObjectUrls() {
  for (let i = 0; i < memObjectUrls.length; i++) {
    try { URL.revokeObjectURL(memObjectUrls[i]); } catch (e) {}
  }
  memObjectUrls = [];
}

function formatMemDate(ts) {
  try {
    return new Date(ts).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  } catch (e) { return ""; }
}

function escapeHtml(str) {
  return String(str || "").replace(/[&<>"']/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]));
}

function renderMemoryWall(memories) {
  clearMemoryObjectUrls();
  memCache = memories.slice().sort((a, b) => {
    if (a.isFeatured && !b.isFeatured) return -1;
    if (!a.isFeatured && b.isFeatured) return 1;
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  const grid = DOM.gallery;
  const emptyBox = DOM.memEmpty;
  const badge = DOM.memCountBadge;
  grid.innerHTML = "";

  badge.textContent = memCache.length === 1
    ? "1 Cherished Memory 💜"
    : `${memCache.length} Cherished Memories 💜`;

  if (memCache.length === 0) {
    emptyBox.classList.remove("hidden");
    return;
  }
  emptyBox.classList.add("hidden");

  const frag = document.createDocumentFragment();
  memCache.forEach(mem => {
    let imgSrc = mem.isFeatured && !mem.blob ? resolvedUrviPhotoSrc : (mem.defaultSrc || "");
    const isBlob = mem.blob instanceof Blob;
    if (isBlob) {
      imgSrc = URL.createObjectURL(mem.blob);
      memObjectUrls.push(imgSrc);
    }

    const fig = document.createElement("figure");
    fig.className = "tile tilt rev in";
    fig.dataset.id = mem.id;
    fig.dataset.src = imgSrc;
    const safeTitle = escapeHtml(mem.title || "Sweet Memory");
    const safeCap = escapeHtml(mem.caption || "");

    fig.innerHTML = `
      ${mem.isFeatured ? '<span class="mem-badge">⭐ Featured</span>' : ""}
      <div class="mem-actions">
        <button type="button" class="mem-icon-btn edit-mem-btn" title="Edit title, caption or replace photo" aria-label="Edit memory">✏️</button>
        <button type="button" class="mem-icon-btn del-mem-btn" title="Delete memory" aria-label="Delete memory">🗑️</button>
      </div>
      <img class="photo${mem.isFeatured && !isBlob ? " urvi-photo" : ""}" loading="${mem.isFeatured ? "eager" : "lazy"}" decoding="async" alt="${safeTitle}" src="${imgSrc}" width="300" height="400">
      <figcaption>
        <span class="mem-cap-title">${safeTitle}</span>
        <span class="mem-cap-text">${safeCap || "Tap to view full memory 💜"}</span>
      </figcaption>
    `;

    const im = $("img", fig);
    if (isBlob) im.dataset.isBlob = "1";
    if (mem.isFeatured && !isBlob) im.dataset.isFeatured = "1";
    attachPhotoLoad(im);
    bindTilt(fig);
    frag.append(fig);
  });
  grid.append(frag);
}

/* Event delegation on Memory Wall grid (zero per-card listener leaks) */
DOM.gallery.addEventListener("click", e => {
  const fig = e.target.closest("figure.tile");
  if (!fig) return;
  const id = fig.dataset.id;
  const mem = memCache.find(m => m.id === id);
  if (!mem) return;
  const imgEl = $("img", fig);
  const currentSrc = (imgEl && imgEl.currentSrc) || (imgEl && imgEl.src) || fig.dataset.src || "";

  if (e.target.closest(".edit-mem-btn")) {
    e.stopPropagation();
    openEditMemoryModal(id, currentSrc);
    return;
  }
  if (e.target.closest(".del-mem-btn")) {
    e.stopPropagation();
    confirmDeleteMemory(id, mem.title);
    return;
  }
  if (!fig.classList.contains("empty")) {
    openLightbox(currentSrc, mem.title, mem.caption, formatMemDate(mem.createdAt));
  }
});

async function initMemoryWall() {
  const resolvedSrc = await resolveUrviPhotoPath();
  try {
    let items = await dbGetAllMemories();
    const seeded = localStorage.getItem(MEM_SEEDED_KEY) === "1";
    if (!seeded && items.length === 0) {
      const featured = {
        id: CONFIG.featuredPhoto.id,
        title: CONFIG.featuredPhoto.title,
        caption: CONFIG.featuredPhoto.cap,
        defaultSrc: resolvedSrc,
        blob: null,
        isFeatured: true,
        createdAt: Date.now(),
        updatedAt: Date.now()
      };
      await dbPutMemory(featured);
      localStorage.setItem(MEM_SEEDED_KEY, "1");
      items = [featured];
    } else {
      // Keep previously seeded featured memory synced with resolved working photo path
      for (let i = 0; i < items.length; i++) {
        if (items[i].isFeatured && !items[i].blob && items[i].defaultSrc !== resolvedSrc) {
          items[i].defaultSrc = resolvedSrc;
          dbPutMemory(items[i]).catch(() => {});
        }
      }
    }
    renderMemoryWall(items);
  } catch (err) {
    const fallback = [{
      id: CONFIG.featuredPhoto.id,
      title: CONFIG.featuredPhoto.title,
      caption: CONFIG.featuredPhoto.cap,
      defaultSrc: resolvedSrc,
      blob: null,
      isFeatured: true,
      createdAt: Date.now()
    }];
    renderMemoryWall(fallback);
    showToast("Local storage is restricted in this browser mode — photos may not persist after reload.", 4500);
  }
}

/* --- Add Memory Modal --- */
function clearPendingUploads() {
  pendingUploadFiles.forEach(item => {
    try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
  });
  pendingUploadFiles = [];
  $("#memPreviewList").innerHTML = "";
  $("#memFileInput").value = "";
  $("#memTitleInput").value = "";
  $("#memCaptionInput").value = "";
  $("#memAddError").classList.add("hidden");
  $("#memSingleMeta").classList.remove("hidden");
}

function openAddMemoryModal() {
  clearPendingUploads();
  DOM.memAddModal.classList.add("show");
}
function closeAddMemoryModal() {
  DOM.memAddModal.classList.remove("show");
  clearPendingUploads();
}

function validateImageFile(file) {
  const extOk = /\.(jpe?g|png|webp)$/i.test(file.name || "");
  if (!VALID_MIME.includes(file.type) && !extOk) {
    return `"${file.name}" is not a supported image format. Please use JPG, JPEG, PNG, or WEBP.`;
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `"${file.name}" is very large (over 18 MB). Please pick a slightly smaller image.`;
  }
  return null;
}

function renderUploadPreviews() {
  const list = $("#memPreviewList");
  list.innerHTML = "";
  const multi = pendingUploadFiles.length > 1;
  $("#memSingleMeta").classList.toggle("hidden", multi);

  const frag = document.createDocumentFragment();
  pendingUploadFiles.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = "mem-preview-item";
    div.innerHTML = `
      <button type="button" class="mem-preview-remove" aria-label="Remove photo">✕</button>
      <img src="${item.previewUrl}" alt="Preview">
      ${multi ? `<input type="text" class="multi-title" maxlength="80" placeholder="Title..." value="${escapeHtml(item.title)}"><input type="text" class="multi-cap" maxlength="200" placeholder="Caption..." value="${escapeHtml(item.caption)}">` : ""}
    `;
    $(".mem-preview-remove", div).onclick = () => {
      try { URL.revokeObjectURL(item.previewUrl); } catch (e) {}
      pendingUploadFiles.splice(idx, 1);
      renderUploadPreviews();
    };
    if (multi) {
      $(".multi-title", div).oninput = e => { item.title = e.target.value; };
      $(".multi-cap", div).oninput = e => { item.caption = e.target.value; };
    }
    frag.append(div);
  });
  list.append(frag);
}

function handleSelectedUploadFiles(fileList) {
  const errEl = $("#memAddError");
  errEl.classList.add("hidden");
  const errors = [];
  Array.from(fileList || []).forEach(file => {
    const err = validateImageFile(file);
    if (err) { errors.push(err); return; }
    const baseName = (file.name || "Sweet Memory").replace(/\.[^/.]+$/, "").replace(/[_-]+/g, " ").trim();
    pendingUploadFiles.push({
      file,
      previewUrl: URL.createObjectURL(file),
      title: baseName || "Birthday Memory",
      caption: ""
    });
  });
  if (errors.length) {
    errEl.textContent = errors[0];
    errEl.classList.remove("hidden");
  }
  if (pendingUploadFiles.length === 1 && !$("#memTitleInput").value.trim()) {
    $("#memTitleInput").value = pendingUploadFiles[0].title;
  }
  renderUploadPreviews();
}

$("#addMemoryBtn").onclick = openAddMemoryModal;
$("#addFirstMemoryBtn").onclick = openAddMemoryModal;
$("#memAddClose").onclick = closeAddMemoryModal;
$("#memAddCancel").onclick = closeAddMemoryModal;
DOM.memAddModal.onclick = e => { if (e.target.id === "memAddModal") closeAddMemoryModal(); };
$("#memFileInput").onchange = e => { handleSelectedUploadFiles(e.target.files); e.target.value = ""; };

const dz = $("#memDropzone");
dz.addEventListener("dragover", e => { e.preventDefault(); dz.classList.add("dragover"); });
dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
dz.addEventListener("drop", e => {
  e.preventDefault();
  dz.classList.remove("dragover");
  handleSelectedUploadFiles(e.dataTransfer.files);
});

$("#memSaveBtn").onclick = async () => {
  const errEl = $("#memAddError");
  errEl.classList.add("hidden");
  if (!pendingUploadFiles.length) {
    errEl.textContent = "Please choose at least one photograph to add to your Memory Wall.";
    errEl.classList.remove("hidden");
    return;
  }
  const btn = $("#memSaveBtn");
  btn.disabled = true;
  btn.textContent = "Saving... ✨";
  try {
    const single = pendingUploadFiles.length === 1;
    const now = Date.now();
    for (let i = 0; i < pendingUploadFiles.length; i++) {
      const item = pendingUploadFiles[i];
      const title = single
        ? ($("#memTitleInput").value.trim() || item.title || "Birthday Memory 💜")
        : (item.title.trim() || "Birthday Memory 💜");
      const caption = single
        ? $("#memCaptionInput").value.trim()
        : item.caption.trim();
      const record = {
        id: "mem-" + now + "-" + Math.random().toString(36).slice(2, 8) + "-" + i,
        title,
        caption,
        blob: item.file,
        defaultSrc: null,
        isFeatured: false,
        createdAt: now + i,
        updatedAt: now + i
      };
      await dbPutMemory(record);
    }
    localStorage.setItem(MEM_SEEDED_KEY, "1");
    const updated = await dbGetAllMemories();
    renderMemoryWall(updated);
    closeAddMemoryModal();
    confetti(W / 2, H / 2, 90);
    tone(784, .22); tone(1047, .28, .12);
    showToast("Memory saved to Urvi's Memory Wall! 💜📸");
  } catch (err) {
    errEl.textContent = "Could not save photo — your browser's local storage may be full or restricted. Try a smaller image.";
    errEl.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "Save Memory 💜";
  }
};

/* --- Edit / Replace / Delete Memory Modal --- */
function cleanupEditPreview() {
  if (pendingReplacePreviewUrl) {
    try { URL.revokeObjectURL(pendingReplacePreviewUrl); } catch (e) {}
    pendingReplacePreviewUrl = null;
  }
  pendingReplaceBlob = null;
  $("#memReplaceInput").value = "";
  $("#memEditError").classList.add("hidden");
}

function openEditMemoryModal(id, currentSrc) {
  const mem = memCache.find(m => m.id === id);
  if (!mem) return;
  cleanupEditPreview();
  editingMemoryId = id;
  $("#memEditPreview").src = currentSrc || mem.defaultSrc || resolvedUrviPhotoSrc;
  $("#memEditTitle").value = mem.title || "";
  $("#memEditCaption").value = mem.caption || "";
  DOM.memEditModal.classList.add("show");
}

function closeEditMemoryModal() {
  DOM.memEditModal.classList.remove("show");
  editingMemoryId = null;
  cleanupEditPreview();
}

$("#memReplaceInput").onchange = e => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const errEl = $("#memEditError");
  errEl.classList.add("hidden");
  const err = validateImageFile(file);
  if (err) {
    errEl.textContent = err;
    errEl.classList.remove("hidden");
    return;
  }
  if (pendingReplacePreviewUrl) {
    try { URL.revokeObjectURL(pendingReplacePreviewUrl); } catch (ex) {}
  }
  pendingReplaceBlob = file;
  pendingReplacePreviewUrl = URL.createObjectURL(file);
  $("#memEditPreview").src = pendingReplacePreviewUrl;
};

$("#memEditSaveBtn").onclick = async () => {
  const mem = memCache.find(m => m.id === editingMemoryId);
  if (!mem) return;
  const errEl = $("#memEditError");
  errEl.classList.add("hidden");
  const btn = $("#memEditSaveBtn");
  btn.disabled = true;
  btn.textContent = "Saving...";
  try {
    const updatedRecord = {
      ...mem,
      title: $("#memEditTitle").value.trim() || "Birthday Memory 💜",
      caption: $("#memEditCaption").value.trim(),
      blob: pendingReplaceBlob ? pendingReplaceBlob : mem.blob,
      defaultSrc: pendingReplaceBlob ? null : mem.defaultSrc,
      updatedAt: Date.now()
    };
    await dbPutMemory(updatedRecord);
    const items = await dbGetAllMemories();
    renderMemoryWall(items);
    closeEditMemoryModal();
    tone(880, .2);
    showToast("Memory updated! ✨");
  } catch (err) {
    errEl.textContent = "Unable to save changes — storage may be full or unavailable.";
    errEl.classList.remove("hidden");
  } finally {
    btn.disabled = false;
    btn.textContent = "Save Changes ✨";
  }
};

async function confirmDeleteMemory(id, title) {
  const label = title ? `"${title}"` : "this memory";
  if (!confirm(`Remove ${label} from Urvi's Memory Wall?`)) return;
  try {
    await dbDeleteMemory(id);
    localStorage.setItem(MEM_SEEDED_KEY, "1");
    const items = await dbGetAllMemories();
    renderMemoryWall(items);
    if (editingMemoryId === id) closeEditMemoryModal();
    showToast("Memory removed from Memory Wall.");
  } catch (err) {
    showToast("Could not delete memory. Please try again.");
  }
}

$("#memDeleteBtn").onclick = () => {
  const mem = memCache.find(m => m.id === editingMemoryId);
  if (mem) confirmDeleteMemory(mem.id, mem.title);
};
$("#memEditClose").onclick = closeEditMemoryModal;
$("#memEditCancel").onclick = closeEditMemoryModal;
DOM.memEditModal.onclick = e => { if (e.target.id === "memEditModal") closeEditMemoryModal(); };
window.addEventListener("beforeunload", clearMemoryObjectUrls);

/* ---------- THREE-STATE SYSTEM + EXACT IST COUNTDOWN (Independent of Animation Loop) ---------- */
let currentSiteState = null;
let celebrated = false;
let celebrationInterval = 0;
let lastProgressPct = "";
const last4 = {};
const popToggle = {};

function getSiteState(nowMs) {
  if (nowMs < LOCK_TIME) return "PREVIEW";
  if (nowMs < TARGET) return "LOCKED";
  return "BIRTHDAY";
}

/* Zero-reflow alternating pop animation (eliminates forced synchronous layout) */
function setN(id, v) {
  const el = DOM.cdEls[id];
  if (!el) return;
  const s = String(v).padStart(2, "0");
  if (last4[id] !== s) {
    last4[id] = s;
    el.textContent = s;
    popToggle[id] = !popToggle[id];
    el.classList.toggle("pop-a", popToggle[id]);
    el.classList.toggle("pop-b", !popToggle[id]);
  }
}

function closeAllModals() {
  closeLightbox();
  closeLetterModal();
  if (DOM.memAddModal.classList.contains("show")) closeAddMemoryModal();
  if (DOM.memEditModal.classList.contains("show")) closeEditMemoryModal();
}

function applySiteState(nextState, fromState) {
  if (currentSiteState === nextState) return;
  currentSiteState = nextState;

  const html = document.documentElement;
  const body = document.body;
  const lockEl = DOM.lockScreen;

  html.classList.remove("state-preview", "state-locked", "state-birthday");
  body.classList.remove("state-preview", "state-locked", "state-birthday");

  if (nextState === "PREVIEW") {
    html.classList.add("state-preview");
    body.classList.add("state-preview");
    lockEl.setAttribute("aria-hidden", "true");
    lockEl.classList.remove("lock-enter", "lock-exit");
    DOM.heroH.textContent = name + "'s Birthday Is Here!";
  } else if (nextState === "LOCKED") {
    closeAllModals();
    clearInterval(celebrationInterval);
    body.classList.remove("birthday");
    html.classList.add("state-locked");
    body.classList.add("state-locked");
    lockEl.setAttribute("aria-hidden", "false");
    lockEl.classList.remove("lock-exit");
    if (fromState === "PREVIEW") {
      lockEl.classList.add("lock-enter");
    }
  } else if (nextState === "BIRTHDAY") {
    html.classList.add("state-birthday");
    body.classList.add("state-birthday", "birthday");
    DOM.heroH.textContent = "Happy Birthday, " + name + "! 🎂💜";
    DOM.countSub.textContent = "It's 17 December — Happy Birthday, Urvi! 🎉💜";
    DOM.intro.classList.add("hidden");
    DOM.main.classList.add("on");

    if (fromState === "LOCKED") {
      lockEl.classList.add("lock-exit");
      setTimeout(() => {
        lockEl.classList.remove("lock-exit", "lock-enter");
        lockEl.setAttribute("aria-hidden", "true");
      }, 1150);
    } else {
      lockEl.setAttribute("aria-hidden", "true");
      lockEl.classList.remove("lock-enter", "lock-exit");
    }

    const alreadyDone = localStorage.getItem(CELEBRATED_KEY) === "1";
    const arrivedLate = (Date.now() - TARGET > 15000) && fromState !== "LOCKED";
    celebrate(alreadyDone || arrivedLate);
  }
}

function dismissMidnightStage() {
  const stage = DOM.midnightStage;
  if (!stage.classList.contains("show")) return;
  stage.classList.add("leave");
  setTimeout(() => {
    stage.classList.remove("show", "leave");
    stage.setAttribute("aria-hidden", "true");
    DOM.bday.scrollIntoView({ behavior: "smooth" });
  }, 900);
}
$("#enterBdayBtn").onclick = dismissMidnightStage;

function launchCelebrationVisuals(showStage) {
  sfx.party();
  confetti(W / 2, H / 2, 320);
  balloons(22);
  ribbons(44);
  for (let k = 0; k < 3; k++) setTimeout(() => firework(), k * 220);

  if (showStage) {
    const stage = DOM.midnightStage;
    stage.setAttribute("aria-hidden", "false");
    stage.classList.remove("leave");
    stage.classList.add("show");
  }

  clearInterval(celebrationInterval);
  let n = 0;
  celebrationInterval = setInterval(() => {
    if (document.hidden) return;
    firework();
    if (n % 4 === 0) confetti(rand(W * .2, W * .8), rand(H * .15, H * .45), 90);
    if (++n > 22) clearInterval(celebrationInterval);
  }, 450);
}

function celebrate(instant) {
  if (celebrated) return;
  celebrated = true;
  document.body.classList.add("birthday");
  try { localStorage.setItem(CELEBRATED_KEY, "1"); } catch (e) {}

  if (instant) {
    DOM.bl.textContent = CONFIG.letter;
    return;
  }
  typeText(DOM.bl, CONFIG.letter, 32);
  launchCelebrationVisuals(true);
}

function tick() {
  const now = Date.now();
  const prevState = currentSiteState;
  const state = getSiteState(now);
  if (state !== prevState) {
    applySiteState(state, prevState);
  }

  const diff = Math.max(0, TARGET - now);
  const s = Math.floor(diff / 1000);
  const days = Math.floor(s / 86400);
  const hours = Math.floor(s % 86400 / 3600);
  const mins = Math.floor(s % 3600 / 60);
  const secs = s % 60;

  if (state === "LOCKED") {
    setN("lcd", days); setN("lch", hours); setN("lcm", mins); setN("lcs", secs);
    if (DOM.lockProgressBar && TARGET > LOCK_TIME) {
      const pct = Math.max(2, Math.min(100, ((now - LOCK_TIME) / (TARGET - LOCK_TIME)) * 100)).toFixed(2) + "%";
      if (pct !== lastProgressPct) {
        lastProgressPct = pct;
        DOM.lockProgressBar.style.width = pct;
      }
    }
  } else {
    setN("cd", days); setN("ch", hours); setN("cm", mins); setN("cs", secs);
  }

  if (diff === 0 && !celebrated && state === "BIRTHDAY") {
    celebrate(Date.now() - TARGET > 15000);
  }
}

$("#preview").onclick = () => {
  document.body.classList.add("birthday");
  launchCelebrationVisuals(true);
  typeText(DOM.bl, CONFIG.letter, 22);
};

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    if (DOM.midnightStage.classList.contains("show")) dismissMidnightStage();
    else closeAllModals();
  }
});

/* Single unified visibilitychange handler (prevents duplicate listeners) */
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopLoop();
  } else {
    startLoop();
    tick();
  }
});
window.addEventListener("focus", tick, { passive: true });
window.addEventListener("pageshow", tick, { passive: true });

// Initialize everything
initMemoryWall();
tick();
setInterval(tick, 250);