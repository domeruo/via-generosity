// =====================================================
//  PROJECTS — order here = order on the page
//  Every project gets a title page. Then one page per item in `media`.
//
//  media:     list of pages to explore, e.g.
//               { type: "image", file: "media/my-photo.jpg" }
//               { type: "video", file: "media/my-reel.mp4" }  (plays as the background, with its sound)
//               { type: "gallery", files: [ "a.jpg", "b.jpg" ] } (swipe sideways through photos)
//               { type: "split", file: "v.mp4", files: [ ... ] }  (video on top, photo carousel below)
//               { type: "explore", background: 0, items: [...] }  (players over a photo)
//             empty list [] = title page only, for now
//  soundFile: plays on all of this project's media pages (null = silent)
//  levelMax:  how loud counts as "100" for the color effect (lower = stronger)
// =====================================================
const projects = [
  {
    title: "Houses of Zodiac",
    artists: "Paola Prestini & Jeffrey Zeigler",
    description: "An album, film and immersive video installation that weaves spoken word, movement, music and image to explore where mind, body and nature meet.",
    soundFile: "media/houses-of-zodiac.m4a", // "Oceano" (starts 5 seconds in)
    levelMax: 0.15,
    media: [
      { type: "image", file: "media/houses-of-zodiac.jpg" },
      {
        type: "explore",
        background: 0, // keeps media[0] (the photo above) behind the players
        items: [
          {
            kind: "audio",
            label: "Paola Prestini on the Making of Houses of Zodiac",
            file: "media/houses-of-zodiac-podcast.mp3",       // <-- PODCAST
            transcript: "media/houses-of-zodiac-podcast.vtt", // <-- TRANSCRIPT (WebVTT)
            caption: "Listen to the never-before-released podcast recording on the making of Houses of Zodiac"
          },
          {
            kind: "video",
            label: "In the Catacombs of Green-Wood Cemetery",
            file: "media/houses-of-zodiac-catacombs.mp4", // <-- VIDEO
            poster: "media/houses-of-zodiac-catacombs.jpg", // still shown before it plays
            caption: "Performance footage at the catacombs of Green-Wood Cemetery"
          }
        ]
      }
    ],
    locations: [
      { venue: "MASS MoCA", place: "North Adams, MA, USA", lat: 42.7016, lon: -73.1152 },
      { venue: "The Broad", place: "Los Angeles, CA, USA", lat: 34.0544, lon: -118.2501 },
      { venue: "Death of Classical, Green-Wood Cemetery", place: "Brooklyn, NY, USA", lat: 40.6522, lon: -73.9903 },
      { venue: "Arizona Live Arts", place: "Tucson, AZ, USA", lat: 32.2319, lon: -110.9501 },
      { venue: "Romaeuropa Festival", place: "Rome, Italy", lat: 41.9028, lon: 12.4964 },
      { venue: null, place: "Dehradun, India", lat: 30.3165, lon: 78.0322 }
    ]
  },
  {
    title: "Sensorium Ex",
    artists: "Paola Prestini & Brenda Shaughnessy",
    description: "A new opera that brings artificial intelligence, disability and the arts together, first staged in May 2025.",
    soundFile: null, // the performance video below plays its own sound
    media: [
      { type: "video", file: "media/sensorium-ex-birdsong.mp4" }, // <-- PERFORMANCE (background, with sound)
      {
        type: "explore",
        background: 0, // the performance keeps playing behind the player
        items: [
          {
            kind: "video",
            label: "Talk",
            file: "media/sensorium-ex-jakob.mp4",      // <-- VIDEO
            poster: "media/sensorium-ex-jakob.jpg",
            caption: "Watch Jakob Nossell talk about what it means to have a voice at RBO Shift London"
          }
        ]
      }
    ],
    locations: [
      { venue: "Artscape", place: "Cape Town, South Africa", lat: -33.9180, lon: 18.4269 },
      { venue: "Common Senses Festival", place: "Omaha, NE, USA", lat: 41.2565, lon: -95.9345 },
      { venue: "Shift Festival", place: "London, UK", lat: 51.5074, lon: -0.1278 },
      { venue: "National Sawdust MakeMake Festival", place: "Brooklyn, NY, USA", lat: 40.7196, lon: -73.9590 }
    ]
  },
  {
    title: "Division of Time",
    artists: "",
    description: "",
    soundFile: null, // the reel below plays its own sound
    media: [
      { type: "video", file: "media/division-of-time-reel.mp4" }, // <-- REEL (background, with sound)
      {
        type: "explore",
        background: 0, // the reel keeps playing behind the player
        items: [
          {
            kind: "video",
            label: "Premiere",
            file: "media/division-of-time-premiere.mp4",   // <-- VIDEO
            poster: "media/division-of-time-premiere.jpg",
            caption: "Watch a snippet of the premiere at National Sawdust"
          }
        ]
      }
    ],
    locations: [
      { venue: "National Sawdust", place: "Brooklyn, NY, USA", lat: 40.7196, lon: -73.9590 },
      { venue: "Brown University", place: "Providence, RI, USA", lat: 41.8268, lon: -71.4025 }
    ]
  },
  {
    title: "Oceanic Verses",
    artists: "Paola Prestini & Donna Di Novelli",
    description: "A folk opera and song cycle with film, commissioned by Carnegie Hall.",
    soundFile: "media/oceanic-verses.m4a", // <-- SOUND (plays behind the photos, drives the color effect)
    levelMax: 0.07,
    media: [
      {
        type: "gallery", // photos side by side: swipe sideways to browse, scroll down to move on
        files: [
          "media/oceanic-verses-wedding-bow.jpg",    // <-- first photo
          "media/oceanic-verses-wedding-2.jpg",
          "media/oceanic-verses-wedding-line-3.jpg",
          "media/oceanic-verses-wedding-line-4.jpg",
          "media/oceanic-verses-arms.jpg",
          "media/oceanic-verses-fimmene.jpg",
          "media/oceanic-verses-hands-net.jpg",
          "media/oceanic-verses-dancers.jpg",
          "media/oceanic-verses-mass-moca.jpg",
          "media/oceanic-verses-barbican.jpg"
        ]
      }
    ],
    locations: [
      { venue: "MASS MoCA", place: "North Adams, MA, USA", lat: 42.7016, lon: -73.1152 },
      { venue: "The Kennedy Center", place: "Washington, DC, USA", lat: 38.8957, lon: -77.0557 },
      { venue: "National Sawdust", place: "Brooklyn, NY, USA", lat: 40.7196, lon: -73.9590 },
      { venue: "Barbican Centre", place: "London, UK", lat: 51.5202, lon: -0.0938 }
    ]
  },
  {
    title: "Old Man & the Sea",
    artists: "Karmina Šilec & Royce Vavrek",
    description: "An opera commissioned by Arizona State University and Carolina Performing Arts, developed at MASS MoCA and produced by Beth Morrison Projects.",
    soundFile: null, // the video below plays its own sound
    media: [
      { type: "video", file: "media/old-man-and-the-sea.mp4" } // <-- VIDEO (background, with sound)
    ],
    locations: [
      { venue: "ASU Gammage, Arizona State University", place: "Tempe, AZ, USA", lat: 33.4166, lon: -111.9381 },
      { venue: "Wexner Center for the Arts and Opera Columbus", place: "Columbus, OH, USA", lat: 39.9996, lon: -83.0087 },
      { venue: "PROTOTYPE Festival", place: "New York, NY, USA", lat: 40.7128, lon: -74.0060 },
      { venue: "LA Opera", place: "Los Angeles, CA, USA", lat: 34.0573, lon: -118.2483 }
    ]
  },
  {
    title: "Port(al)",
    artists: "Paola Prestini & Jad Abumrad",
    description: "A musical, poetic retelling of the Brooklyn Navy Yard's history, sung by the Brooklyn Youth Chorus.",
    soundFile: null, // the trailer below plays its own sound
    media: [
      { type: "video", file: "media/portal-trailer.mp4" } // <-- TRAILER (background, with sound)
    ],
    locations: [
      { venue: "Brooklyn Navy Yard", place: "Brooklyn, NY, USA", lat: 40.7003, lon: -73.9727 }
    ]
  },
  {
    title: "Primero Sueño",
    artists: "",
    description: "An opera that sets Sor Juana's own words to her tale of the soul's hard search for knowledge.",
    soundFile: null, // the ritual video below plays its own sound
    media: [
      { type: "video", file: "media/primero-sueno-ritual.mp4" } // <-- VIDEO (background, with sound)
      // the earlier photo + sound, if you want them back:
      // { type: "image", file: "media/primero-sueno.jpg" }  (and soundFile: "media/primero-sueno.m4a", levelMax: 0.065)
    ],
    locations: [
      { venue: null, place: "Puebla, Mexico", lat: 19.0414, lon: -98.2063 },
      { venue: null, place: "Mexico City, Mexico", lat: 19.4326, lon: -99.1332 },
      { venue: "Segerstrom Center for the Arts", place: "Costa Mesa, CA, USA", lat: 33.6913, lon: -117.8834 },
      { venue: "The Met Cloisters", place: "New York, NY, USA", lat: 40.8649, lon: -73.9319 },
      { venue: null, place: "Dehradun, India", lat: 30.3165, lon: 78.0322 }
    ]
  },
  {
    title: "We Were Fridays",
    artists: "Jeffrey Zeigler",
    description: "Cellist Jeffrey Zeigler's interdisciplinary music project, a personal exploration of cultural memory and diaspora.",
    soundFile: null, // the video below plays its own sound
    media: [
      {
        type: "split", // video on top, photo carousel underneath (swipe sideways while it plays)
        file: "media/we-were-fridays.mp4", // <-- VIDEO
        files: [                            // <-- PHOTOS, in order
          "media/we-were-fridays-1.jpg",
          "media/we-were-fridays-2.jpg",
          "media/we-were-fridays-3.jpg",
          "media/we-were-fridays-4.jpg",
          "media/we-were-fridays-5.jpg",
          "media/we-were-fridays-6.jpg",
          "media/we-were-fridays-7.jpg",
          "media/we-were-fridays-8.jpg"
        ]
      }
    ],
    locations: [
      { venue: "National Sawdust", place: "Brooklyn, NY, USA", lat: 40.7196, lon: -73.9590 },
      { venue: "Wexner Center for the Arts", place: "Columbus, OH, USA", lat: 39.9996, lon: -83.0087 },
      { venue: "Southern Exposure", place: "Columbia, SC, USA", lat: 34.0007, lon: -81.0348 }
    ]
  },
  {
    title: "New Opera",
    artists: "Robin Coste Lewis & Ava DuVernay",
    description: "",
    soundFile: null, // the video below plays its own sound
    media: [
      { type: "video", file: "media/new-opera-die-silent.mp4" } // <-- VIDEO (background, with sound)
    ],
    locations: [
      { venue: "Shangri La Museum of Islamic Art", place: "Honolulu, HI, USA", lat: 21.2580, lon: -157.7948 }
    ]
  }
];

// =====================================================
//  DESIGN
// =====================================================
const NAVY = "#112A39";
const CORAL = "#F64740";
const CREAM = "#F3EADB";
const FONT = "roca-one, Fraunces, Georgia, serif"; // same as --font in style.css

// =====================================================
//  GLOBALS
// =====================================================
let mapImg;
let slides = [];     // [map, title, image, title, image, ...]
let pins = [];       // one per place; a place can hold several projects
let current = 0;     // slide on screen
let stage;           // the <section id="stage"> the canvas scrolls inside
let card;            // hover card on the map
let hoverPin = -1;   // pin whose card is showing (-1 = none)
let mapX, mapY, mapW, mapH;
let activeAudioProject = -1;
let amp;
let veilLevel = 120;
let inStageNow = false; // is the canvas section on screen
let siteMuted = false;  // the sound button in the bottom right
let mapFilter = -1;     // -1 = all projects on the map, otherwise one project's places
const DARK = "#050F14"; // title pages + giving page   // how dark the photo gets behind explore pages
const FX_WIDTH = 400;  // pixel effect is computed on a 400px-wide copy
const LEVEL_MAX = 0.3; // default for projects without their own levelMax
const EFFECT_STRENGTH = 0.25; // how much the sound changes the photo: 1 = original pixelsound, 0 = off
let smoothLevel = 0;          // loudness, eased so the photo breathes instead of flickering

// =====================================================
//  PAGER — one scroll = one full page, never stops in between
// =====================================================
let pageIndex = 0;     // page on screen
let moving = false;    // true while the page is sliding
let moveDir = 0;       // direction of the current slide: 1 down, -1 up
let animId = 0;        // lets a new slide cancel the one in progress

// wheel gesture tracking
let gestureUsed = false;
let gestureDir = 0;
let gestureStart = 0;
let lastWheel = 0;
let lastAbs = 0;
let hGestureUsed = false, hGestureDir = 0, hGestureStart = 0, lastHWheel = 0, lastHAbs = 0; // sideways

// top of every page: the intro panels, then one per slide in the stage
function pageTops() {
  let H = window.innerHeight;
  let tops = [];
  // html panels (intro + the giving page); a panel taller than the screen gets a 2nd stop at its bottom
  for (let p of document.querySelectorAll(".panel")) {
    tops.push(p.offsetTop);
    if (p.offsetHeight > H + 10) tops.push(p.offsetTop + p.offsetHeight - H);
  }
  // one page per slide in the stage
  let st = document.getElementById("stage");
  let n = Math.round(st.offsetHeight / H);
  for (let i = 0; i < n; i++) tops.push(st.offsetTop + i * H);
  return tops.sort((a, b) => a - b);
}

function goToPage(i) {
  let tops = pageTops();
  i = Math.max(0, Math.min(tops.length - 1, i));
  if (i === pageIndex && Math.abs(window.scrollY - tops[i]) < 2) return;
  let jump = Math.max(1, Math.abs(i - pageIndex));
  moveDir = Math.sign(tops[i] - window.scrollY);
  pageIndex = i;
  slideTo(tops[i], Math.min(1600, 650 + 120 * (jump - 1))); // longer jumps take a bit longer
}

// animate the scroll ourselves so every move is one clean slide
function slideTo(target, duration) {
  let start = window.scrollY;
  let t0 = performance.now();
  let id = ++animId; // a newer slide stops this one
  moving = true;
  function frame(now) {
    if (id !== animId) return;
    let t = Math.min(1, (now - t0) / duration);
    let ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; // ease in-out
    window.scrollTo(0, start + (target - start) * ease);
    if (t < 1) requestAnimationFrame(frame);
    else moving = false;
  }
  requestAnimationFrame(frame);
}

// one step in a direction; changing direction is allowed even mid-slide
function pageStep(dir) {
  if (focus) { exitFocus(); return; } // first scroll leaves the video/podcast
  if (moving && dir === moveDir) return; // already going that way
  goToPage(pageIndex + dir);
}

// mouse wheel / trackpad: one gesture = one page
window.addEventListener("wheel", e => {
  if (document.fullscreenElement) return; // video is full screen
  let card = e.target.closest && e.target.closest("#card");
  if (card && card.scrollHeight > card.clientHeight) return; // let a long card scroll

  e.preventDefault();
  let now = performance.now();

  // sideways swipe: flip through a gallery
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    let g = currentGallery();
    let hAbs = Math.abs(e.deltaX);
    let hDir = Math.sign(e.deltaX);
    let newSwipe = now - lastHWheel > 350 || hDir !== hGestureDir ||
                   (hAbs > lastHAbs * 1.8 && hAbs > 15 && now - hGestureStart > 250);
    lastHWheel = now;
    lastHAbs = hAbs;
    if (newSwipe) { hGestureUsed = false; hGestureDir = hDir; hGestureStart = now; }
    if (!g || moving || hGestureUsed || hAbs < 4) return;
    hGestureUsed = true;
    galleryGo(g, hDir);
    return;
  }

  let abs = Math.abs(e.deltaY);
  let dir = Math.sign(e.deltaY);
  if (abs < 4) { lastWheel = now; lastAbs = abs; return; }

  // a new gesture starts after a pause, on a change of direction,
  // or when a fresh swipe kicks in while the last one's momentum is fading
  let newGesture =
    now - lastWheel > 350 ||
    dir !== gestureDir ||
    (abs > lastAbs * 1.8 && abs > 15 && now - gestureStart > 250);
  lastWheel = now;
  lastAbs = abs;

  if (newGesture) {
    gestureUsed = false;
    gestureDir = dir;
    gestureStart = now;
  }
  if (gestureUsed) return;
  gestureUsed = true;
  pageStep(dir);
}, { passive: false });

// keyboard
window.addEventListener("keydown", e => {
  if (e.key === "Escape" && focus) { exitFocus(); return; }
  // a focused button or player keeps only the keys it needs; up/down always move pages
  let t = e.target.closest ? e.target : document.body;
  let inMedia = t.closest("audio, video");
  let inButton = t.closest("button");
  if ((inMedia || inButton) && (e.key === " " || e.key === "Enter")) return; // press / play-pause
  if (inMedia && ["ArrowLeft", "ArrowRight"].includes(e.key)) return;      // seek
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); pageStep(1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); pageStep(-1); }
  if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
    let g = currentGallery();
    if (g) { e.preventDefault(); galleryGo(g, e.key === "ArrowRight" ? 1 : -1); }
  }
});

// touch: swipe up / down
let touchY = null, touchX = null;
window.addEventListener("touchstart", e => { touchY = e.touches[0].clientY; touchX = e.touches[0].clientX; }, { passive: true });
window.addEventListener("touchmove", e => {
  if (!(e.target.closest && e.target.closest("#card"))) e.preventDefault();
}, { passive: false });
window.addEventListener("touchend", e => {
  if (touchY === null) return;
  let dy = touchY - e.changedTouches[0].clientY;
  let dx = touchX - e.changedTouches[0].clientX;
  touchY = null;
  let g = currentGallery();
  if (g && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 40) { galleryGo(g, Math.sign(dx)); return; } // sideways
  if (Math.abs(dy) > 40) pageStep(Math.sign(dy));
});

// if the page lands between pages (scrollbar drag, resize), settle on the nearest one
let settleTimer;
window.addEventListener("scroll", () => {
  if (moving) return;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    let tops = pageTops();
    let nearest = 0;
    tops.forEach((t, i) => { if (Math.abs(t - window.scrollY) < Math.abs(tops[nearest] - window.scrollY)) nearest = i; });
    pageIndex = nearest;
    if (Math.abs(tops[nearest] - window.scrollY) > 2) slideTo(tops[nearest], 400);
  }, 150);
});

// =====================================================
//  INTRO BUTTONS (plain HTML, work before p5 starts)
// =====================================================
document.getElementById("start").addEventListener("click", () => {
  enableAudio();
  goToPage(1);
});

document.querySelectorAll(".care-btn").forEach(btn => {
  btn.addEventListener("click", () => btn.classList.toggle("on"));
});

// =====================================================
//  SETUP
// =====================================================
async function setup() {
  stage = select("#stage");
  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent("canvas-holder");

  mapImg = await loadImage("map.webp");
  for (let p of projects) {
    for (let m of p.media) {
      if (m.type === "image") {
        m.img = await loadImage(m.file);
        prepareEffect(m);
      }
      if (m.type === "gallery") {
        m.photos = [];
        for (let f of m.files) {
          let ph = { img: await loadImage(f) };
          prepareEffect(ph);
          // square or tall photos are shown whole, over a blurred copy of themselves
          if (ph.img.width / ph.img.height < 1.2) ph.backdrop = makeBackdrop(ph.img);
          m.photos.push(ph);
        }
        m.index = 0; // photo showing
        m.pos = 0;   // eased position, for the sideways slide
      }
      if (m.type === "split") {
        m.photos = [];
        for (let f of m.files) m.photos.push({ img: await loadImage(f) });
        m.index = 0;
        m.pos = 0;
      }
      if (m.type === "video" || m.type === "split") {
        m.vid = createVideo(m.file);
        m.vid.hide(); // drawn onto the canvas instead
        m.vid.elt.loop = true;
        m.vid.elt.playsInline = true;
        m.vid.elt.preload = "metadata"; // only a peek; the full video loads when the visitor gets close
        m.blur = createGraphics(160, 100); // small blurred copy, stretched = soft backdrop
        m.blur.drawingContext.filter = "blur(6px)";
      }
    }
  }
  amp = new p5.Amplitude();

  // slides: map, then for each project its title page + one page per media item
  slides.push({ type: "map" });
  projects.forEach((p, i) => {
    p.number = i + 1;
    p.slideIndex = slides.length; // its title page
    slides.push({ type: "title", project: i });
    p.media.forEach((m, j) => slides.push({ type: "media", project: i, item: j }));
  });

  // explore pages get an HTML layer (players, arrows, captions) over the canvas
  slides.forEach(s => {
    if (s.type !== "media") return;
    let m = projects[s.project].media[s.item];
    if (m.type === "explore") s.el = buildExplore(m, s.project);
    if (m.type === "gallery" || m.type === "split") s.ui = buildGalleryUI(m);
  });

  buildPins();
  resizeStage();

  card = createDiv();
  card.id("card");
  card.hide();

  buildTOC();
  buildMapUI();
  buildDock();
}

// group locations that share coordinates into one pin
function buildPins() {
  projects.forEach((p, i) => {
    for (let loc of p.locations) {
      let pin = pins.find(q => q.lat === loc.lat && q.lon === loc.lon);
      if (!pin) {
        pin = { lat: loc.lat, lon: loc.lon, place: loc.place, entries: [] };
        pins.push(pin);
      }
      pin.entries.push({ project: i, venue: loc.venue });
    }
  });
}

// =====================================================
//  DRAW
// =====================================================
function draw() {
  let top = stage.elt.offsetTop;
  let bottom = top + (slides.length - 1) * windowHeight;
  let inStage = window.scrollY >= top - 2 && window.scrollY <= bottom + 2; // canvas is pinned on screen
  inStageNow = inStage;

  // scroll inside the stage, measured in slides (2.4 = 40% from slide 2 to 3)
  let pos = constrain((window.scrollY - top) / windowHeight, 0, slides.length - 1);
  let i = floor(pos);
  let t = pos - i;
  current = round(pos);
  preloadNearby(current);
  updateProjectAudio(inStage ? current : -1);

  background(NAVY);
  drawSlide(slides[i], 1);
  if (t > 0 && slides[i + 1]) drawSlide(slides[i + 1], t);
  updateOverlays(pos);

  updateCard(inStage);
  updateTOC();
  updateMapUI(pos, inStage);
  updateDock();
}

function drawSlide(s, a) {
  if (s.type === "map") drawMap(a);
  else if (s.type === "title") drawTitle(s.project, a);
  else if (s.type === "media") drawMediaSlide(s.project, s.item, a);
}

// see-through only while fading between pages (tint is slow, so skip it at full strength)
function fade(a) {
  if (a < 0.999) tint(255, a * 255);
  else noTint();
}

// =====================================================
//  MAP SLIDE
// =====================================================
function drawMap(a) {
  mapW = min(width, height * 2);
  mapH = mapW / 2;
  mapX = (width - mapW) / 2;
  mapY = (height - mapH) / 2;

  fade(a);
  image(mapImg, mapX, mapY, mapW, mapH);
  noTint();

  let c = color(CORAL);
  c.setAlpha(a * 255);
  let outline = color(CREAM);
  outline.setAlpha(a * 255);
  for (let i = 0; i < pins.length; i++) {
    if (!pinShown(pins[i])) continue; // filtered out by the project buttons
    let pos = pinPos(pins[i]);
    fill(c);
    stroke(outline); // thin cream ring so overlapping dots stay readable
    strokeWeight(i === hoverPin ? 1.6 : 1);
    circle(pos.x, pos.y, i === hoverPin ? 12 : 7);
  }
  noStroke();
}

function pinShown(pin) {
  return mapFilter === -1 || pin.entries.some(e => e.project === mapFilter);
}

function pinPos(p) {
  return {
    x: map(p.lon, -180, 180, mapX, mapX + mapW),
    y: map(p.lat, 90, -90, mapY, mapY + mapH)
  };
}

// =====================================================
//  HOVER CARD
// =====================================================
function updateCard(inStage) {
  if (!inStage || current !== 0) { hideCard(); return; }

  // nearest pin under the mouse
  let found = -1;
  let best = 12;
  for (let i = 0; i < pins.length; i++) {
    if (!pinShown(pins[i])) continue;
    let pos = pinPos(pins[i]);
    let d = dist(mouseX, mouseY, pos.x, pos.y);
    if (d < best) { best = d; found = i; }
  }

  if (found !== -1) {
    if (found !== hoverPin) showCard(found);
  } else if (hoverPin !== -1) {
    let pos = pinPos(pins[hoverPin]);
    let onCard = card.elt.matches(":hover");
    if (!onCard && dist(mouseX, mouseY, pos.x, pos.y) > 40) hideCard();
  }
}

function showCard(i) {
  hoverPin = i;
  let pin = pins[i];

  let html = `<p class="place">${pin.place}</p>`;
  for (let e of pin.entries) {
    if (mapFilter !== -1 && e.project !== mapFilter) continue; // only the chosen project
    let p = projects[e.project];
    html += `<div class="entry">`;
    if (e.venue) html += `<p class="venue">${e.venue}</p>`;
    html += `<h2>${p.title}</h2>`;
    if (p.description) html += `<p>${p.description}</p>`;
    html += `<button data-slide="${p.slideIndex}">Enter</button>`;
    html += `</div>`;
  }
  card.html(html);

  card.elt.querySelectorAll("button").forEach(b => {
    b.onclick = () => {
      enableAudio();
      goToSlide(Number(b.dataset.slide));
    };
  });

  // next to the pin, kept inside the screen
  card.show();
  let pos = pinPos(pin);
  let w = card.elt.offsetWidth;
  let h = card.elt.offsetHeight;
  let x = pos.x + 14;
  if (x + w > width - 10) x = pos.x - 14 - w; // flip to the left side
  card.style("left", x + "px");
  card.style("top", constrain(pos.y - 20, 10, height - h - 10) + "px");
}

function hideCard() {
  hoverPin = -1;
  card.hide();
}

// =====================================================
//  TABLE OF CONTENTS — left edge, highlights where you are, click to jump
// =====================================================
let toc, tocEntries = [], tocNow = -1;

function buildTOC() {
  tocEntries = [
    { label: "Start", el: "enter" },
    { label: "About VIA", el: "about" },
    { label: "What We Care About", el: "care" },
    { label: "Where We've Been", el: "next" },
    { label: "VIA on the Map", slide: 0 },
    ...projects.map(p => ({ label: p.title, slide: p.slideIndex })),
    { label: "Support VIA", el: "give" }
  ];
  toc = document.createElement("nav");
  toc.id = "toc";
  toc.setAttribute("aria-label", "Contents");
  toc.innerHTML = "<ol>" + tocEntries.map((e, k) => `
    <li><a href="#" data-k="${k}">
      <span class="tick"></span>
      <span class="lbl">${e.label}</span>
    </a></li>`).join("") + "</ol>";
  document.body.appendChild(toc);

  toc.querySelectorAll("a").forEach(a => a.addEventListener("click", ev => {
    ev.preventDefault();
    if (!toc.classList.contains("open")) { toc.classList.add("open"); return; } // 1st click/tap opens it
    toc.classList.remove("open");
    a.blur();
    tocJump(tocEntries[Number(a.dataset.k)]);
  }));
  // click/tap anywhere else, or Esc, closes it
  document.addEventListener("pointerdown", ev => { if (!toc.contains(ev.target)) toc.classList.remove("open"); });
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") toc.classList.remove("open"); });
}

function tocY(e) {
  return e.el ? document.getElementById(e.el).offsetTop : stage.elt.offsetTop + e.slide * windowHeight;
}

function tocJump(e) {
  exitFocus(); // leave a playing video/podcast first
  let y = tocY(e);
  let tops = pageTops();
  let k = 0;
  tops.forEach((t, i) => { if (Math.abs(t - y) < Math.abs(tops[k] - y)) k = i; });
  goToPage(k);
}

// highlight the section on screen (the last one that starts above the middle of the screen)
function updateTOC() {
  let mid = window.scrollY + windowHeight / 2;
  let now = 0;
  tocEntries.forEach((e, k) => { if (tocY(e) <= mid) now = k; });
  if (now === tocNow) return;
  tocNow = now;
  toc.querySelectorAll("a").forEach((a, k) => a.classList.toggle("now", k === now));
}

// =====================================================
//  MAP FILTER — project buttons under the map
// =====================================================
let mapUI;

function buildMapUI() {
  mapUI = createDiv();
  mapUI.id("mapui");
  mapUI.parent("canvas-holder");
  mapUI.html(`
    <p class="m-title">VIA on the Map</p>
    <div class="m-chips">
      <button data-p="-1" class="on">All projects</button>
      ${projects.map((p, i) => `<button data-p="${i}">${p.title}</button>`).join("")}
    </div>`);
  mapUI.elt.querySelectorAll("button").forEach(b => b.addEventListener("click", () => {
    let k = Number(b.dataset.p);
    mapFilter = (k === mapFilter) ? -1 : k; // clicking the chosen one again shows all
    mapUI.elt.querySelectorAll("button").forEach(x => x.classList.toggle("on", Number(x.dataset.p) === mapFilter));
    hideCard();
  }));
}

function updateMapUI(pos, inStage) {
  let o = inStage ? constrain(1 - pos * 2, 0, 1) : 0; // only on the map page
  mapUI.style("opacity", o);
  mapUI.style("visibility", o > 0 ? "visible" : "hidden");
}

// =====================================================
//  DOCK — bottom right: video controls (when a video is the background) + sound bars / mute
// =====================================================
let dock, dockVideo = null;

const ICON_PLAY = `<svg viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z"/></svg>`;
const ICON_PAUSE = `<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>`;
const ICON_BACK = `<svg viewBox="0 0 24 24"><path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/><text x="12" y="16" text-anchor="middle" font-size="6.5">10</text></svg>`;

function buildDock() {
  dock = document.createElement("div");
  dock.id = "dock";
  dock.innerHTML = `
    <div class="d-video">
      <button class="d-back" aria-label="Back 10 seconds">${ICON_BACK}</button>
      <button class="d-play" aria-label="Pause">${ICON_PAUSE}</button>
      <div class="d-time" aria-label="Video progress"><span></span></div>
    </div>
    <button class="d-sound" aria-label="Mute sound"><i></i><i></i><i></i></button>`;
  document.body.appendChild(dock);

  dock.querySelector(".d-sound").addEventListener("click", () => {
    siteMuted = !siteMuted;
    dock.classList.toggle("muted", siteMuted);
    dock.querySelector(".d-sound").setAttribute("aria-label", siteMuted ? "Turn sound on" : "Mute sound");
    applyMute();
    enableAudio();
  });
  dock.querySelector(".d-play").addEventListener("click", () => {
    if (!dockVideo) return;
    let v = dockVideo.vid.elt;
    if (v.paused) { dockVideo.userPaused = false; fadeInEl(v, 600); v.play().catch(() => {}); }
    else { dockVideo.userPaused = true; v.pause(); }
  });
  dock.querySelector(".d-back").addEventListener("click", () => {
    if (dockVideo) dockVideo.vid.elt.currentTime = Math.max(0, dockVideo.vid.elt.currentTime - 10);
  });
  dock.querySelector(".d-time").addEventListener("click", ev => {
    if (!dockVideo) return;
    let v = dockVideo.vid.elt;
    let r = ev.currentTarget.getBoundingClientRect();
    if (v.duration) v.currentTime = ((ev.clientX - r.left) / r.width) * v.duration;
  });
}

// the background video on screen, if any
function currentBgVideo() {
  if (!inStageNow || focus) return null;
  let s = slides[current];
  if (!s || s.type !== "media") return null;
  let m = projects[s.project].media[s.item];
  if (m.vid) return m;
  if (m.type === "explore") {
    let bg = projects[s.project].media[m.background];
    if (bg.vid) return bg;
  }
  return null;
}

function updateDock() {
  dockVideo = currentBgVideo();
  dock.classList.toggle("has-video", !!dockVideo);
  if (dockVideo) {
    let v = dockVideo.vid.elt;
    let btn = dock.querySelector(".d-play");
    let want = v.paused ? "play" : "pause";
    if (btn.dataset.icon !== want) {
      btn.dataset.icon = want;
      btn.innerHTML = want === "play" ? ICON_PLAY : ICON_PAUSE;
      btn.setAttribute("aria-label", want === "play" ? "Play" : "Pause");
    }
    dock.querySelector(".d-time span").style.width = (v.duration ? (v.currentTime / v.duration) * 100 : 0) + "%";
  }

  // sound bars: real loudness for the photo sounds, a gentle pulse while a video/podcast plays
  let level = 0;
  let p = projects[activeAudioProject];
  if (p && p.soundReady && p.sound.isPlaying()) level = constrain(amp.getLevel() / (p.levelMax || LEVEL_MAX), 0, 1);
  else if ([...document.querySelectorAll("video, audio")].some(el => !el.paused && !el.muted)) level = 0.6;
  if (siteMuted) level = 0;
  dock.querySelectorAll(".d-sound i").forEach((bar, k) => {
    let wobble = level ? 0.35 + 0.65 * noise(frameCount * 0.08 + k * 10) : 0;
    let h = 0.2 + 0.8 * level * wobble;
    bar.style.transform = `scaleY(${h.toFixed(2)})`;
  });
}

// smooth scroll = "speeding through the slides"
function goToSlide(n) {
  let target = stage.elt.offsetTop + n * windowHeight;
  goToPage(pageTops().findIndex(t => Math.abs(t - target) < 2));
}

// =====================================================
//  AUDIO
// =====================================================
function enableAudio() {
  if (siteMuted) return; // stay silent until the visitor turns sound back on
  if (typeof userStartAudio === "function") {
    Promise.resolve(userStartAudio()).catch(err => console.error("Audio blocked:", err));
  }
}

// a project's sound plays across all of its media pages
function updateProjectAudio(slideIndex) {
  const slide = slides[slideIndex];
  const next = slide && slide.type === "media" ? slide.project : -1;
  if (next === activeAudioProject) return;

  if (activeAudioProject !== -1) {
    const old = projects[activeAudioProject];
    if (old.soundReady) old.sound.stop();
    stopProjectVideos(activeAudioProject);
  }
  activeAudioProject = next;
  if (next === -1) return;

  startProjectVideos(next);
  const p = projects[next];
  if (!p.soundFile) return;

  if (!p.soundReady && !p.soundLoading && !p.soundFailed) {
    p.soundLoading = true;

    const onLoaded = sound => {
      if (p.soundReady) return;
      p.sound = sound;
      sound.connect(amp); // let amp hear it (same as pixelsound)
      p.soundReady = true;
      p.soundLoading = false;
      playProjectAudio(next);
    };
    const onFailed = err => {
      p.soundLoading = false;
      p.soundFailed = true;
      console.error(`Could not load audio for "${p.title}":`, err);
    };

    // newer p5.sound returns a promise, older versions use callbacks — handle both
    const result = loadSound(p.soundFile, onLoaded, onFailed);
    if (result && typeof result.then === "function") result.then(onLoaded, onFailed);
  }

  if (p.soundReady) playProjectAudio(next);
}

function playProjectAudio(i) {
  const s = projects[i].sound;
  if (projects[i].held) return; // a podcast or video is playing
  if (activeAudioProject === i && s && !s.isPlaying()) {
    setSoundVol(s, 0);              // start silent...
    s.loop();                       // older p5.sound: starts looping
    if (!s.isPlaying()) s.play();   // newer p5.sound: loop() only sets the flag
    setSoundVol(s, siteMuted ? 0 : 1, 1.5); // ...and ease in over 1.5 s
  }
}

// volume for p5 sounds (old and new p5.sound name it differently)
function setSoundVol(snd, v, ramp = 0) {
  v = Math.max(v, 0.0001);
  if (snd.setVolume) snd.setVolume(v, ramp);
  else if (snd.amp) snd.amp(v, ramp);
}

// ease a <video>/<audio> in from silence so nothing starts loud
function fadeInEl(el, dur = 1500) {
  let id = (el._fadeId = (el._fadeId || 0) + 1);
  let t0 = performance.now();
  el.volume = 0;
  let step = now => {
    if (el._fadeId !== id) return;
    let t = Math.min(1, (now - t0) / dur);
    el.volume = t * t;
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// the mute button: silences everything the site plays
function applyMute() {
  // 1. p5 sounds (photo soundtracks) all run through one audio engine: pause it
  let ctx = typeof getAudioContext === "function" ? getAudioContext() : null;
  if (ctx) (siteMuted ? ctx.suspend() : ctx.resume()).catch(() => {});
  // 2. every <video> and <audio> on the page (background videos, players, podcast)
  document.querySelectorAll("video, audio").forEach(el => { el.muted = siteMuted; });
  // background videos stay quiet while a player is open over them
  projects.forEach(p => { for (let m of p.media) if (m.vid) m.vid.elt.muted = siteMuted || !!p.held; });
}

// =====================================================
//  TITLE SLIDE
// =====================================================
function drawTitle(i, a) {
  let p = projects[i];
  let cream = color(CREAM);
  cream.setAlpha(a * 255);
  let soft = color(CREAM);
  soft.setAlpha(a * 180);

  // dark background with the map faded to 10%, like the giving page
  let bg = color(DARK);
  bg.setAlpha(a * 255);
  noStroke();
  fill(bg);
  rect(0, 0, width, height);
  let ms = max(width / mapImg.width, height / mapImg.height);
  tint(255, 0.1 * 255 * a);
  image(mapImg, (width - mapImg.width * ms) / 2, (height - mapImg.height * ms) / 2, mapImg.width * ms, mapImg.height * ms);
  noTint();

  // measure everything first so the block sits in the middle of the screen
  textFont(FONT);
  textStyle(NORMAL);
  let boxW = min(640, width - 80);
  let titleSize = min(48, width / 14);
  let artistSize = min(26, width / 22);
  let descSize = min(21, width / 26);
  let placeSize = min(15, width / 34);

  textSize(titleSize);
  let titleLines = wrapLines(p.title.toUpperCase(), boxW);
  textSize(descSize);
  let descLines = p.description ? wrapLines(p.description, boxW) : [];
  textSize(placeSize);
  let placeLines = wrapItems(placesOf(p), "  ·  ", boxW); // never splits a city from its state

  let h = 90 + 30 + titleLines.length * titleSize * 1.15
        + (p.artists ? 14 + artistSize * 1.3 : 0)
        + (descLines.length ? 26 + descLines.length * descSize * 1.5 : 0)
        + 22 + placeLines.length * placeSize * 1.6;
  let y = max(30, (height - h) / 2);

  // number in a cream circle
  textAlign(CENTER, CENTER);
  fill(cream);
  circle(width / 2, y + 45, 90);
  fill(color(NAVY));
  textSize(44);
  text(p.number, width / 2, y + 42);
  y += 90 + 30;

  // title + artists
  fill(cream);
  textAlign(CENTER, TOP);
  textSize(titleSize);
  for (let l of titleLines) { text(l, width / 2, y); y += titleSize * 1.15; }
  if (p.artists) {
    y += 14;
    textSize(artistSize);
    text(p.artists, width / 2, y);
    y += artistSize * 1.3;
  }

  // description
  if (descLines.length) {
    y += 26;
    textSize(descSize);
    for (let l of descLines) { text(l, width / 2, y); y += descSize * 1.5; }
  }

  // where it's been: smaller, lighter
  y += 22;
  fill(soft);
  textSize(placeSize);
  for (let l of placeLines) { text(l, width / 2, y); y += placeSize * 1.6; }
}

// every city a project has been to, once each: ["North Adams, MA", "Rome, Italy", ...]
function placesOf(p) {
  return [...new Set(p.locations.map(l => l.place.replace(/, USA$/, "")))];
}

// like wrapLines, but keeps each item whole
function wrapItems(items, sep, maxW) {
  let lines = [];
  let line = "";
  for (let it of items) {
    let test = line ? line + sep + it : it;
    if (textWidth(test) > maxW && line) { lines.push(line); line = it; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// split text into lines that fit a width (uses the current text size)
function wrapLines(str, maxW) {
  let lines = [];
  let line = "";
  for (let w of str.split(" ")) {
    let test = line ? line + " " + w : w;
    if (textWidth(test) > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

// =====================================================
//  MEDIA PAGES (only images for now — video, text etc. can be added here)
// =====================================================
function drawMediaSlide(i, j, a) {
  let m = projects[i].media[j];
  if (m.type === "image") drawImageSlide(i, m, a);
  if (m.type === "video") drawVideoSlide(m, a);
  if (m.type === "gallery") drawGallerySlide(i, m, a);
  if (m.type === "split") drawSplitSlide(m, a);
  if (m.type === "explore") {
    let bg = projects[i].media[m.background]; // same photo or reel stays behind
    if (bg.type === "image") drawImageSlide(i, bg, a);
    if (bg.type === "video") drawVideoSlide(bg, a);
    let target = !focus ? 120 : focus.mode === "watching" ? 235 : 215; // darker while watching/listening
    veilLevel = lerp(veilLevel, target, 0.08);
    let veil = color(NAVY);
    veil.setAlpha(veilLevel * a); // darken it so the players stand out
    noStroke();
    fill(veil);
    rect(0, 0, width, height);
  }
}

// =====================================================
//  GALLERY PAGE — photos side by side, swipe sideways to browse
// =====================================================
function drawGallerySlide(i, m, a) {
  m.pos = lerp(m.pos, m.index, 0.14); // glide toward the chosen photo
  if (abs(m.pos - m.index) < 0.001) m.pos = m.index;
  m.photos.forEach((ph, k) => {
    let dx = (k - m.pos) * width;
    if (abs(dx) < width) drawImageSlide(i, ph, a, dx); // only the ones on screen
  });
}

function buildGalleryUI(m) {
  let ui = createDiv();
  ui.addClass("gallery-ui");
  if (m.type === "split") ui.addClass("split"); // controls sit on the lower half
  ui.parent("canvas-holder");
  ui.html(`
    <button class="g-prev" aria-label="Previous photo"></button>
    <button class="g-next" aria-label="Next photo"></button>
    <div class="g-bottom">
      <p class="g-hint">Swipe to see more</p>
      <div class="g-dots">${m.photos.map(() => "<span></span>").join("")}</div>
    </div>`);
  ui.elt.querySelector(".g-prev").addEventListener("click", () => galleryGo(m, -1));
  ui.elt.querySelector(".g-next").addEventListener("click", () => galleryGo(m, 1));
  m.ui = ui;
  updateGalleryUI(m);
  return ui;
}

function galleryGo(m, dir) {
  let last = m.maxIndex ?? m.photos.length - 1; // split strips stop when the last photo is in view
  let next = constrain(m.index + dir, 0, last);
  if (next === m.index) return;
  m.index = next;
  m.ui.addClass("used"); // hide the hint once they've found it
  updateGalleryUI(m);
}

function updateGalleryUI(m) {
  let last = m.maxIndex ?? m.photos.length - 1;
  m.ui.elt.querySelectorAll(".g-dots span").forEach((d, k) => {
    d.classList.toggle("now", k === m.index);
    d.style.display = k > last ? "none" : ""; // one dot per stop
  });
  m.ui.elt.querySelector(".g-prev").classList.toggle("off", m.index === 0);
  m.ui.elt.querySelector(".g-next").classList.toggle("off", m.index === (m.maxIndex ?? m.photos.length - 1));
}

// the gallery on screen right now, if any
function currentGallery() {
  if (!inStageNow || focus) return null;
  let s = slides[current];
  if (!s || s.type !== "media") return null;
  let m = projects[s.project].media[s.item];
  return m.type === "gallery" || m.type === "split" ? m : null;
}

// =====================================================
//  VIDEO PAGE — reel plays as the background
//  whole video in the middle, a soft blurred copy fills the rest of the screen
// =====================================================
function drawVideoSlide(m, a) {
  drawVideoIn(m, a, 0, 0, width, height);
}

// =====================================================
//  SPLIT PAGE — video on top, photo strip underneath
// =====================================================
const SPLIT = 0.52; // share of the screen for the video

function drawSplitSlide(m, a) {
  let topH = height * SPLIT;
  drawVideoIn(m, a, 0, 0, width, topH);

  // photo strip: edge to edge, right under the video, down to the bottom of the screen
  let y = topH;
  let h = height - topH;
  let ws = m.photos.map(ph => ph.img.width * (h / ph.img.height));
  let lefts = [];
  let run = 0;
  ws.forEach(w => { lefts.push(run); run += w; });

  // the last stop is the one that lines the final photo up with the right edge
  let maxIndex = lefts.findIndex(l => l >= run - width);
  if (maxIndex === -1) maxIndex = ws.length - 1;
  if (m.maxIndex !== maxIndex) { m.maxIndex = maxIndex; m.index = min(m.index, maxIndex); updateGalleryUI(m); }

  m.pos = lerp(m.pos, m.index, 0.14);
  if (abs(m.pos - m.index) < 0.001) m.pos = m.index;

  // the chosen photo starts at the left edge
  let k = floor(m.pos), f = m.pos - k;
  let x0 = lefts[k];
  let x1 = k + 1 < ws.length ? lefts[k + 1] : x0;
  let shift = max(-lerp(x0, x1, f), width - run); // never leave a gap on the right

  fade(a);
  m.photos.forEach((ph, j) => {
    let x = lefts[j] + shift;
    if (x + ws[j] < 0 || x > width) return; // off screen
    image(ph.img, x, y, ws[j], h);
  });
  noTint();
}

// draw a video inside a box: whole video in the middle, soft blurred copy filling the box
function drawVideoIn(m, a, bx, by, bw, bh) {
  let v = m.vid.elt;
  if (!v.videoWidth) return; // not loaded yet

  // blurred backdrop: draw tiny, then stretch to the whole screen
  let bs = max(m.blur.width / v.videoWidth, m.blur.height / v.videoHeight) * 1.2; // a bit larger: no dark edges
  m.blur.image(m.vid, (m.blur.width - v.videoWidth * bs) / 2, (m.blur.height - v.videoHeight * bs) / 2,
               v.videoWidth * bs, v.videoHeight * bs);
  drawingContext.imageSmoothingQuality = "high";
  fade(a);
  image(m.blur, bx, by, bw, bh);
  let veil = color(NAVY);
  veil.setAlpha(110 * a);
  noStroke();
  fill(veil);
  rect(bx, by, bw, bh);

  // the video itself, whole, centered in the box
  let s = min(bw / v.videoWidth, bh / v.videoHeight);
  let w = v.videoWidth * s;
  let h = v.videoHeight * s;
  image(m.vid, bx + (bw - w) / 2, by + (bh - h) / 2, w, h);
  noTint();
}

// start downloading background videos only when they're 2 pages away or closer
function preloadNearby(c) {
  for (let k = max(0, c - 1); k <= min(slides.length - 1, c + 2); k++) {
    let s = slides[k];
    if (s.type !== "media") continue;
    let m = projects[s.project].media[s.item];
    if (m.vid && m.vid.elt.preload !== "auto") {
      m.vid.elt.preload = "auto";
      if (m.vid.elt.paused) m.vid.elt.load(); // never interrupt one that's already playing
    }
  }
}

// background videos play only while their project is on screen
function startProjectVideos(i) {
  let p = projects[i];
  for (let m of p.media) {
    if (!m.vid) continue; // background videos (and the top of split pages)
    let v = m.vid.elt;
    v.muted = !!p.held || siteMuted;
    m.userPaused = false;
    fadeInEl(v); // ease into the sound
    let playing = v.play();
    // browsers may refuse sound before the visitor has clicked: play silently instead
    if (playing && playing.catch) playing.catch(() => { v.muted = true; v.play().catch(() => {}); });
  }
}

function stopProjectVideos(i) {
  for (let m of projects[i].media) if (m.vid) m.vid.elt.pause();
}

function muteProjectVideos(i, muted) {
  for (let m of projects[i].media) if (m.vid) m.vid.elt.muted = muted || siteMuted;
}

// =====================================================
//  EXPLORE PAGES — players slide up over the photo
// =====================================================
const ARROW = `<svg class="ex-arrow" viewBox="0 0 140 60" aria-hidden="true">
  <path d="M4 40 C 40 8, 92 6, 128 30" />
  <path d="M112 16 L 129 31 L 108 38" />
</svg>`;

function buildExplore(m, projectIndex) {
  let el = createDiv();
  el.addClass("explore");
  el.parent("canvas-holder");

  let html = "";
  m.items.forEach((it, k) => {
    let player = it.kind === "video"
      ? `<div class="ex-video">
           <video src="${it.file}" ${it.poster ? `poster="${it.poster}"` : ""} playsinline preload="none"></video>
           <span class="ex-play" aria-hidden="true"></span>
         </div>`
      : `<audio src="${it.file}" controls preload="metadata">
           ${it.transcript ? `<track kind="subtitles" srclang="en" src="${it.transcript}" default>` : ""}
         </audio>`;
    html += `
      <div class="ex-row kind-${it.kind} ${k % 2 ? "flip" : ""}">
        <p class="ex-note">${it.caption}</p>
        ${ARROW}
        <div class="ex-card">
          <p class="ex-label">${it.label}</p>
          ${player}
          <p class="ex-missing">File coming soon</p>
        </div>
      </div>`;
  });

  // listening mode: transcript + "keep scrolling" arrow (hidden until the podcast plays)
  html += `
    <div class="ex-listen">
      <div class="ex-transcript"><div class="ex-lines"></div></div>
    </div>
    <button class="ex-down">Keep scrolling<span class="ex-chevron" aria-hidden="true"></span></button>`;
  el.html(html);

  // playing a podcast/video pauses the project's sound; stopping resumes it
  el.elt.querySelectorAll("audio, video").forEach(media => {
    media.addEventListener("play", () => {
      media.muted = siteMuted;
      fadeInEl(media, 900); // no sudden start
      holdProjectSound(projectIndex, media);
    });
    media.addEventListener("pause", () => releaseProjectSound(projectIndex));
    media.addEventListener("ended", () => releaseProjectSound(projectIndex));
    media.addEventListener("error", () => media.closest(".ex-card").classList.add("missing"));
  });

  // VIDEO: click -> fills the page and plays (watching mode)
  el.elt.querySelectorAll(".ex-video").forEach(box => {
    let video = box.querySelector("video");
    box.addEventListener("click", () => {
      if (focus && focus.media === video) return; // already watching: let the controls work
      enterFocus(el, video, "watching");
      video.controls = true;
      let playing = video.play();
      if (playing && playing.catch) playing.catch(() => {});
    });
  });

  // AUDIO: play -> listening mode with the transcript
  el.elt.querySelectorAll("audio").forEach(audio => {
    audio.addEventListener("play", () => enterFocus(el, audio, "listening"));
    setupTranscript(el, audio);
  });
  el.elt.querySelector(".ex-down").addEventListener("click", exitFocus);

  return el;
}

// ---------- watching / listening: the media takes over the page ----------
let focus = null; // { el, media, mode } while a video or podcast fills the page

function enterFocus(el, media, mode) {
  if (focus && focus.media !== media) exitFocus();
  focus = { el, media, mode };
  el.addClass(mode); // "watching" or "listening"
  media.closest(".ex-row").classList.add("active"); // only this one stays on screen
}

// back to the page with both boxes
function exitFocus() {
  if (!focus) return;
  focus.media.pause();
  if (focus.mode === "watching") focus.media.controls = false;
  focus.el.removeClass(focus.mode);
  focus.media.closest(".ex-row").classList.remove("active");
  focus = null;
}

// read the .vtt file through a <track> and follow along as the audio plays
function setupTranscript(el, audio) {
  let lines = el.elt.querySelector(".ex-lines");
  let box = el.elt.querySelector(".ex-transcript");
  let trackEl = audio.querySelector("track");
  if (!trackEl) { lines.innerHTML = `<p class="ex-none">Transcript coming soon</p>`; return; }

  let track = trackEl.track;
  track.mode = "hidden"; // load the cues, but we draw them ourselves

  let fill = () => {
    let cues = [...(track.cues || [])];
    if (!cues.length) { lines.innerHTML = `<p class="ex-none">Transcript coming soon</p>`; return; }
    lines.innerHTML = cues.map((c, k) => `<p data-k="${k}">${escapeHTML(c.text)}</p>`).join("");
    // click a line to jump there
    lines.querySelectorAll("p").forEach((p, k) => {
      p.addEventListener("click", () => { audio.currentTime = cues[k].startTime; audio.play(); });
    });
  };
  trackEl.addEventListener("load", fill);
  trackEl.addEventListener("error", () => { lines.innerHTML = `<p class="ex-none">Transcript coming soon</p>`; });
  if (trackEl.readyState === 2) fill();

  track.addEventListener("cuechange", () => {
    let active = track.activeCues && track.activeCues[0];
    if (!active) return;
    let k = [...track.cues].indexOf(active);
    lines.querySelectorAll("p.now").forEach(p => p.classList.remove("now"));
    let line = lines.querySelector(`p[data-k="${k}"]`);
    if (!line) return;
    line.classList.add("now");
    // keep the current line in the middle of the transcript area
    let offset = line.offsetTop + line.offsetHeight / 2 - box.clientHeight / 2;
    lines.style.transform = `translateY(${-Math.max(0, offset)}px)`;
  });
}

function escapeHTML(t) {
  return t.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// slide each explore layer with the scroll: from below, into place, then up and away
function updateOverlays(pos) {
  slides.forEach((s, k) => {
    if (s.ui) { // gallery buttons: fade in on their page
      let o = constrain(1 - Math.abs(pos - k) * 2, 0, 1);
      s.ui.style("opacity", o);
      s.ui.style("pointer-events", o > 0.5 ? "auto" : "none");
    }
    if (!s.el) return;
    let local = pos - k; // -1 = one page below, 0 = on screen, 1 = one page above
    if (Math.abs(local) < 1) {
      s.el.addClass("on");
      s.el.style("transform", `translateY(${-local * 100}%)`);
    } else if (s.el.hasClass("on")) {
      if (focus && focus.el === s.el) exitFocus();
      s.el.removeClass("on");
      s.el.elt.querySelectorAll("audio, video").forEach(x => x.pause()); // stop when leaving
    }
  });
}

function extraMediaPlaying() {
  return [...document.querySelectorAll(".explore audio, .explore video")].some(x => !x.paused);
}

function holdProjectSound(i, media) {
  // only one podcast/video at a time
  document.querySelectorAll(".explore audio, .explore video").forEach(x => { if (x !== media) x.pause(); });
  let p = projects[i];
  p.held = true;
  if (p.soundReady && p.sound.isPlaying()) p.sound.pause();
  muteProjectVideos(i, true); // reel keeps moving, silently
}

function releaseProjectSound(i) {
  if (extraMediaPlaying()) return;
  projects[i].held = false;
  playProjectAudio(i);
  if (activeAudioProject === i) muteProjectVideos(i, false);
}

// =====================================================
//  IMAGE PAGE + PIXEL EFFECT (from pixelsound)
// =====================================================
function drawImageSlide(i, m, a, dx = 0) {
  let p = projects[i];

  // photos with a backdrop are shown whole; the others fill the screen ("cover")
  if (m.backdrop) {
    fade(a);
    image(m.backdrop, dx, 0, width, height);
    let veil = color(NAVY);
    veil.setAlpha(110 * a);
    noStroke();
    fill(veil);
    rect(dx, 0, width, height);
  }
  let s = m.backdrop
    ? min(width / m.img.width, height / m.img.height)
    : max(width / m.img.width, height / m.img.height);
  let w = m.img.width * s;
  let h = m.img.height * s;
  let x = (width - w) / 2 + dx; // dx slides it sideways (galleries)
  let y = (height - h) / 2;

  fade(a);
  image(m.img, x, y, w, h);

  if (i === activeAudioProject && p.soundReady && p.sound.isPlaying()) {
    let raw = constrain(map(amp.getLevel(), 0, p.levelMax || LEVEL_MAX, 0, 100), 0, 100);
    smoothLevel = lerp(smoothLevel, raw, 0.15);
    let level = smoothLevel;
    updateEffect(m, level);
    blendMode(ADD);
    image(m.fx, x, y, w, h);
    blendMode(BLEND);
  }
  noTint();
}

// small blurred copy of a photo, stretched behind it as a soft backdrop
function makeBackdrop(img) {
  let g = createGraphics(160, 100);
  g.drawingContext.filter = "blur(6px)";
  let s = max(g.width / img.width, g.height / img.height) * 1.2;
  g.image(img, (g.width - img.width * s) / 2, (g.height - img.height * s) / 2, img.width * s, img.height * s);
  return g;
}

// once per image: sort every pixel into dark / mid / bright
function prepareEffect(p) {
  let small = p.img.get();
  small.resize(FX_WIDTH, 0);
  small.loadPixels();

  p.band = new Uint8Array(small.width * small.height); // 0 dark, 1 mid, 2 bright
  for (let i = 0; i < p.band.length; i++) {
    let k = i * 4;
    let bn = Math.max(small.pixels[k], small.pixels[k + 1], small.pixels[k + 2]) / 255 * 100;
    p.band[i] = bn < 33 ? 0 : bn < 66 ? 1 : 2;
  }
  p.fx = createImage(small.width, small.height);
}

// every frame: louder sound -> brighter pixels react
function updateEffect(p, level) {
  let band = -1;
  let add = 0;
  if (level >= 1 && level < 33) { band = 0; add = 10; }       // quiet  -> dark pixels
  else if (level >= 33 && level < 66) { band = 1; add = 30; } // medium -> mid pixels
  else if (level >= 66) { band = 2; add = 80; }               // loud   -> bright pixels
  add *= 2.55 * EFFECT_STRENGTH;

  p.fx.loadPixels();
  let px = p.fx.pixels;
  for (let i = 0; i < p.band.length; i++) {
    let k = i * 4;
    let r = 0, g = 0, b = 0; // black = no change in ADD mode
    if (p.band[i] === band) {
      r = add; g = add; b = add;
      if (band === 1) r += Math.random() * 255 * EFFECT_STRENGTH * 0.3; // faint warm shimmer on mid-tones
      if (band === 2) g += Math.random() * 10 * EFFECT_STRENGTH;        // faint flicker on highlights
    }
    px[k] = r;
    px[k + 1] = g;
    px[k + 2] = b;
    px[k + 3] = 255;
  }
  p.fx.updatePixels();
}

// =====================================================
//  RESIZE
// =====================================================
function resizeStage() {
  stage.style("height", slides.length * windowHeight + "px");
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  resizeStage();
  window.scrollTo(0, pageTops()[pageIndex]); // stay on the same page
}
