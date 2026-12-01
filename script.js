/* ==========================================================================
   Mehdi & Imen — Classic Ivory, Blush & Champagne Gold Wedding Edition
   Default language: French (with FR / EN toggle)
   Music: assets/intro_song_classic.mp3 looping throughout visit
   ========================================================================== */
const WEDDING_CONFIG = {
  targetDateISO: "2026-12-20T16:30:00+01:00",
  venueName: "Dream Palace",
  lat: 35.6339782,
  lng: 10.7693756,
  googleMapsUrl: "https://maps.app.goo.gl/ANz21geCaE8eVjgw6",
  langStorageKey: "mehdi_imen_classic_lang_v2",
  musicSrc: "assets/intro_song_classic.mp3",
};

const TRANSLATIONS = {
  fr: {
    pageTitle: "Mehdi & Imen — Dimanche 20 Décembre 2026",
    gateOpenBtn: "OUVRIR L’INVITATION",
    gateMusicNote: "♪ AVEC MUSIQUE",
    skipIntro: "Passer ▸",
    navVenue: "LIEU",
    heroInvite:
      "NOUS AVONS L’IMMENSE JOIE DE VOUS INVITER À CÉLÉBRER NOTRE MARIAGE",
    scratchDate: "DIMANCHE 20 DÉCEMBRE 2026",
    scratchFoil: "✦  GRATTEZ ICI  ✦",
    scratchHint: "✦ GRATTEZ POUR DÉCOUVRIR LA DATE ✦",
    scratchDone: "✦ À VOS AGENDAS ! ✦",
    scratchReveal: "ou cliquez pour révéler",
    heroVenueLine: "Dream Palace · Jemmal, Tunisie",
    scrollPrompt: "FAITES DÉFILER POUR DÉCOUVRIR",
    storyEyebrow: "NOUS NOUS MARIONS",
    storyTitle1: "Deux familles,",
    storyTitle2: "une même joie",
    storyBody:
      "Après tant de beaux moments partagés, nous unirons nos vies entourés de celles et ceux qui nous sont chers. Votre présence est le plus précieux des cadeaux.",
    cdEyebrow: "LE GRAND JOUR APPROCHE",
    cdDate: "Dimanche 20 Décembre 2026",
    cdTime: "16:30",
    cdTitle: "Compte à rebours",
    cdDays: "JOURS",
    cdHours: "HEURES",
    cdMin: "MIN",
    cdSec: "SEC",
    cdDone: "C’est le grand jour ! ✦",
    venueEyebrow: "OÙ NOUS RETROUVER",
    venueTitle: "Le lieu",
    venueAddress: "Jemmal, Tunisie",
    btnDirections: "ITINÉRAIRE",
    btnAppleMaps: "OUVRIR DANS PLANS",
  },
  en: {
    pageTitle: "Mehdi & Imen — December 20, 2026",
    gateOpenBtn: "OPEN INVITATION",
    gateMusicNote: "♪ WITH MUSIC",
    skipIntro: "Skip ▸",
    navVenue: "VENUE",
    heroInvite: "WE JOYFULLY INVITE YOU TO CELEBRATE OUR WEDDING",
    scratchDate: "SUNDAY, DECEMBER 20, 2026",
    scratchFoil: "✦  SCRATCH HERE  ✦",
    scratchHint: "✦ SCRATCH TO REVEAL THE DATE ✦",
    scratchDone: "✦ SAVE THE DATE! ✦",
    scratchReveal: "or click to reveal",
    heroVenueLine: "Dream Palace · Jemmal, Tunisia",
    scrollPrompt: "SCROLL TO DISCOVER",
    storyEyebrow: "WE ARE GETTING MARRIED",
    storyTitle1: "Two families,",
    storyTitle2: "one shared joy",
    storyBody:
      "After sharing so many wonderful moments together, we are uniting our lives surrounded by those we hold dearest. Your presence is the most precious gift of all.",
    cdEyebrow: "THE BIG DAY IS APPROACHING",
    cdDate: "Sunday, December 20, 2026",
    cdTime: "16:30",
    cdTitle: "Countdown",
    cdDays: "DAYS",
    cdHours: "HOURS",
    cdMin: "MIN",
    cdSec: "SEC",
    cdDone: "Today is the big day! ✦",
    venueEyebrow: "WHERE TO FIND US",
    venueTitle: "The Venue",
    venueAddress: "Jemmal, Tunisia",
    btnDirections: "DIRECTIONS",
    btnAppleMaps: "OPEN IN MAPS",
  },
};

let currentLang = "fr";
let isScratchRevealed = false;
let repaintScratchFoil = null;
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || dict[key] === undefined) return;
    if (key === "scratchHint" && isScratchRevealed) {
      el.textContent = dict.scratchDone;
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-toggle .lang-opt").forEach((opt) => {
    opt.classList.toggle(
      "active",
      opt.getAttribute("data-lang") === currentLang,
    );
  });

  if (!isScratchRevealed && typeof repaintScratchFoil === "function") {
    repaintScratchFoil();
  }

  try {
    localStorage.setItem(WEDDING_CONFIG.langStorageKey, currentLang);
  } catch {
    // Ignore storage errors
  }
}

function initLanguageToggle() {
  let saved = "fr";
  try {
    const stored = localStorage.getItem(WEDDING_CONFIG.langStorageKey);
    if (stored === "en" || stored === "fr") saved = stored;
  } catch {
    // Default FR
  }
  applyLanguage(saved);

  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(currentLang === "fr" ? "en" : "fr");
    });
  });
}

function applyVenueConfig() {
  const nameEl = document.getElementById("venue-name");
  const iframe = document.getElementById("venue-map-iframe");
  const gMaps = document.getElementById("google-maps-btn");
  const aMaps = document.getElementById("apple-maps-btn");

  if (nameEl) nameEl.textContent = WEDDING_CONFIG.venueName;
  const coords = `${WEDDING_CONFIG.lat},${WEDDING_CONFIG.lng}`;
  const encodedLabel = encodeURIComponent(WEDDING_CONFIG.venueName);
  if (iframe)
    iframe.src = `https://maps.google.com/maps?q=${coords}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  if (gMaps) gMaps.href = WEDDING_CONFIG.googleMapsUrl;
  if (aMaps)
    aMaps.href = `https://maps.apple.com/?ll=${coords}&q=${encodedLabel}`;
}

/* ==========================================================================
   Wedding Music: assets/intro_song_classic.mp3 (loops throughout whole visit)
   ========================================================================== */
const ClassicMusic = (() => {
  const audio = new Audio(WEDDING_CONFIG.musicSrc);
  audio.preload = "auto";
  audio.loop = true;
  audio.volume = 0.4;

  let playing = false;
  let userMuted = false;

  function updateBtn() {
    const btn = document.getElementById("bouton-musique");
    if (!btn) return;
    btn.classList.toggle("barre", !playing);
    btn.setAttribute("aria-pressed", String(playing));
  }

  function start() {
    if (userMuted || playing) return;
    audio
      .play()
      .then(() => {
        playing = true;
        updateBtn();
      })
      .catch(() => {
        playing = false;
        updateBtn();
      });
  }

  function stop() {
    playing = false;
    audio.pause();
    updateBtn();
  }

  function toggle() {
    if (playing) {
      userMuted = true;
      stop();
    } else {
      userMuted = false;
      start();
    }
  }

  return { start, stop, toggle };
})();

/* ==========================================================================
   Gate + Video Entrance -> Freezes & Blurs Last Frame Into Hero
   ========================================================================== */
function initEntrance() {
  const overlay = document.getElementById("ouverture");
  const openBtn = document.getElementById("ouvrir-btn");
  const skipBtn = document.getElementById("skip-intro-btn");
  const videoEl = document.getElementById("ouverture-video");
  const musicBtn = document.getElementById("bouton-musique");

  if (musicBtn) {
    musicBtn.addEventListener("click", () => ClassicMusic.toggle());
  }

  if (!overlay) return;

  const isPortraitMobile = window.matchMedia(
    "(max-width: 768px) and (orientation: portrait)",
  );
  if (videoEl) {
    const desiredSrc = isPortraitMobile.matches
      ? "assets/intro_wedding_mobile.mp4"
      : "assets/intro_wedding.mp4";
    if (videoEl.getAttribute("src") !== desiredSrc) {
      videoEl.src = desiredSrc;
      videoEl.load();
    }
  }

  let gateState = "closed";
  let finishTimerId = null;

  function finishToBlurredHero() {
    if (gateState === "done") return;
    gateState = "done";
    if (finishTimerId) clearTimeout(finishTimerId);
    if (videoEl) videoEl.pause();
    overlay.classList.add("fermee");
  }

  function openInvitation() {
    if (gateState !== "closed") return;
    gateState = "opening";
    ClassicMusic.start();
    overlay.classList.add("portes-ouvertes");
    if (skipBtn) skipBtn.hidden = false;

    if (!videoEl) {
      finishToBlurredHero();
      return;
    }

    videoEl.currentTime = 0;
    videoEl.muted = true;
    videoEl.play().catch(finishToBlurredHero);

    finishTimerId = window.setTimeout(finishToBlurredHero, 12000);
  }

  if (videoEl) {
    videoEl.addEventListener("ended", finishToBlurredHero);
    videoEl.addEventListener("error", finishToBlurredHero);
  }

  if (prefersReducedMotion) {
    overlay.classList.add("fermee");
    return;
  }

  if (openBtn) openBtn.addEventListener("click", openInvitation);
  if (skipBtn) skipBtn.addEventListener("click", finishToBlurredHero);
}

/* ==========================================================================
   Gold Scratch-Off Pill
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById("gratter-canvas");
  const aide = document.getElementById("gratter-aide");
  const revealBtn = document.getElementById("reveler-date-btn");
  if (!canvas) return;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  let isDrawing = false;
  let strokeCount = 0;

  function paintGoldFoil() {
    if (isScratchRevealed) return;
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#E3C875");
    grad.addColorStop(0.5, "#C89B3C");
    grad.addColorStop(1, "#A27722");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 12px Jost, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(
      TRANSLATIONS[currentLang].scratchFoil,
      canvas.width / 2,
      canvas.height / 2,
    );
  }

  repaintScratchFoil = paintGoldFoil;

  function finishReveal() {
    if (isScratchRevealed) return;
    isScratchRevealed = true;
    canvas.classList.add("revele");
    if (aide) aide.textContent = TRANSLATIONS[currentLang].scratchDone;
    if (revealBtn) revealBtn.hidden = true;
  }

  function checkClearedRatio() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] < 128) transparent += 1;
    }
    if (transparent / (pixels.length / (4 * step)) > 0.42) {
      finishReveal();
    }
  }

  function scratchAt(clientX, clientY) {
    if (isScratchRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    strokeCount += 1;
    if (strokeCount % 6 === 0) checkClearedRatio();
  }

  if (prefersReducedMotion) {
    finishReveal();
    return;
  }

  paintGoldFoil();

  canvas.addEventListener("pointerdown", (e) => {
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (isDrawing) scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener("pointerup", () => {
    isDrawing = false;
    checkClearedRatio();
  });
  if (revealBtn) revealBtn.addEventListener("click", finishReveal);
}

/* ==========================================================================
   Countdown
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const containerEl = document.getElementById("compteur");
  const doneEl = document.getElementById("compteur-termine");
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetMs = new Date(WEDDING_CONFIG.targetDateISO).getTime();

  function setWithTick(el, val) {
    if (el.textContent === val) return;
    el.textContent = val;
    el.classList.remove("tic");
    void el.offsetWidth;
    el.classList.add("tic");
  }

  function update() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (containerEl) containerEl.hidden = true;
      if (doneEl) doneEl.hidden = false;
      return;
    }
    const sec = Math.floor(diff / 1000);
    setWithTick(daysEl, String(Math.floor(sec / 86400)).padStart(2, "0"));
    setWithTick(
      hoursEl,
      String(Math.floor((sec % 86400) / 3600)).padStart(2, "0"),
    );
    setWithTick(minsEl, String(Math.floor((sec % 3600) / 60)).padStart(2, "0"));
    setWithTick(secsEl, String(sec % 60).padStart(2, "0"));
  }

  update();
  window.setInterval(update, 1000);
}

/* ==========================================================================
   Sticky Nav & Scroll Progress
   ========================================================================== */
function initScrollUI() {
  const nav = document.getElementById("site-nav");
  const progressBar = document.getElementById("nav-progression");
  const hero = document.getElementById("accueil");
  const motif = document.getElementById("fond-motif");

  function onScroll() {
    const y = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio =
      maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;
    if (progressBar) progressBar.style.width = `${ratio}%`;
    if (nav && hero)
      nav.classList.toggle("visible", y > hero.offsetHeight * 0.85);
    if (motif && !prefersReducedMotion) {
      motif.style.transform = `translate3d(0, ${-((y * 0.08) % 72)}px, 0)`;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   Scroll Reveal
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal, .reveal-opacite");
  if (!targets.length) return;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter((c) =>
            c.classList.contains("reveal"),
          );
          const idx = siblings.indexOf(entry.target);
          if (idx > 0)
            entry.target.style.transitionDelay = `${Math.min(idx * 100, 300)}ms`;
        }
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 },
  );

  targets.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  applyVenueConfig();
  initScratchCard();
  initLanguageToggle();
  initEntrance();
  initCountdown();
  initScrollUI();
  initScrollReveal();
});
