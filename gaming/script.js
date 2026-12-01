/* ==========================================================================
   Configuration facile à personnaliser par Mehdi & Imen
   ========================================================================== */
const WEDDING_CONFIG = {
  targetDateISO: '2026-12-20T20:00:00+01:00',
  venueName: 'Dream Palace',
  lat: 35.6339782,
  lng: 10.7693756,
  googleMapsUrl: 'https://maps.app.goo.gl/ANz21geCaE8eVjgw6',
  langStorageKey: 'mehdi_imen_lang_2026',
};

const TRANSLATIONS = {
  en: {
    pageTitle: 'Mehdi & Imen — Wedding Invitation • December 20, 2026',
    videoKicker: 'The adventure begins',
    gateKicker: 'WEDDING INVITATION · DUO QUEUE FOR LIFE',
    gateSub: 'December 20, 2026 · Dream Palace, Jemmal',
    gateLoading: '✦ PREPARING ENTRANCE… ✦',
    gateStatus: '✦ WELCOME TO SUMMONER’S RIFT… ✦',
    gateWaitTap: 'TAP TO START THE ENTRANCE SOUND',
    gateOpenBtn: 'OPEN INVITATION · ♪ WITH SOUND',
    skipIntro: 'Skip intro ▸',
    navHome: 'Invitation',
    navCountdown: 'Countdown',
    navChampions: 'Champions',
    navQuest: 'The Quest',
    navVenue: 'Venue',
    soundPrompt: '♪ Enable sound',
    heroBadge: '✦ Duo Queue for Life ✦',
    heroInvite: 'WE JOYFULLY INVITE YOU TO CELEBRATE OUR WEDDING',
    scratchDate: 'SUNDAY, DECEMBER 20, 2026',
    scratchFoil: '✦  SCRATCH HERE  ✦',
    scratchHint: '✦ SCRATCH TO REVEAL THE DATE ✦',
    scratchDone: '✦ SAVE THE DATE! ✦',
    scratchReveal: 'or click to reveal',
    heroVenueLine: 'Dream Palace · Jemmal, Tunisia · 8:00 PM',
    replayGate: '↺ Replay gate entrance',
    cardCaption: 'Our Official Save The Date',
    scrollPrompt: 'SCROLL TO DISCOVER',
    introEyebrow: 'WE ARE GETTING MARRIED',
    introTitle1: 'Two families,',
    introTitle2: 'one shared joy',
    introBody:
      'After sharing countless adventures, laughter, and unforgettable victories side by side, we are uniting our lives surrounded by the people we love most. Your presence is our greatest gift.',
    quoteText:
      '“Among the greatest bonds are two hearts that choose to walk the same lane together—with patience, tenderness, and loyalty for a lifetime.”',
    quoteSource: 'MEHDI & IMEN · DUO QUEUE FOR ETERNITY',
    ribbonText: 'SAVE THE DATE • DECEMBER 20, 2026 • THE HEXTECH VOW',
    cdEyebrow: 'THE BIG DAY IS APPROACHING',
    cdDate: 'Sunday, December 20, 2026',
    cdTime: '8:00 PM — Late Night',
    cdTitle: 'Countdown',
    cdDays: 'DAYS',
    cdHours: 'HOURS',
    cdMin: 'MIN',
    cdSec: 'SEC',
    cdDone: 'Today is the big day! ✦ Victory of Love ✦',
    champEyebrow: 'CHAMPION SELECT',
    champTitle: 'Bride & Groom',
    champSub: 'Every legend needs the perfect duo partner. Meet the two champions locking in forever.',
    mehdiRole: 'Devoted Support',
    mehdiEpithet: '“Guardian of Smiles”',
    mehdiBio:
      'Always on the front line to protect the people he loves, make Imen laugh in every situation, and keep the team spirit shining at its brightest.',
    mehdiStat1: 'Patience & Kindness',
    mehdiRank1: 'Mastery 7 · S+',
    mehdiStat2: 'Humor & Wit',
    mehdiStat3: 'Botlane Devotion',
    mehdiRank3: 'Infinite',
    mehdiSpell1: '✦ R: Eternal Promise',
    mehdiSpell2: '♥ Passive: Heart of Gold',
    synergyValue: '100%<br />Synergy',
    synergyNote: 'Duo Locked In',
    imenRole: 'Carry of His Heart',
    imenEpithet: '“Light of the Rift”',
    imenBio:
      'Graceful, radiant, and a brilliant strategist—she illuminates every chapter of their journey together with warmth, joy, and a critical-strike smile.',
    imenStat1: 'Charm & Elegance',
    imenRank1: 'Mastery 7 · S+',
    imenStat2: 'Critical Smile',
    imenStat3: 'Team Spirit',
    imenSpell1: '✦ R: Endless Love',
    imenSpell2: '✿ Passive: Floral Grace',
    questEyebrow: 'QUEST LOG',
    questTitle: 'Wedding Schedule',
    questSub: 'Five chapters to celebrate our union, from guest arrival to the final dance.',
    q1Time: '8:00 PM',
    q1Tag: 'Phase 1 · Lobby',
    q1Title: 'Guest Welcome',
    q1Desc: 'Warm welcome, refreshing drinks, and joyful reunions set to soft music.',
    q2Time: '9:00 PM',
    q2Tag: 'Phase 2 · The Vow',
    q2Title: 'Ceremony & Ring Exchange',
    q2Desc: 'The heartfelt moment when Mehdi & Imen say “I Do” for life.',
    q3Time: '10:30 PM',
    q3Tag: 'Phase 3 · Joy Buff',
    q3Title: 'Cocktail & Photo Session',
    q3Desc: 'Appetizers, laughter, and keepsake portraits with the whole squad together.',
    q4Time: '12:00 AM',
    q4Tag: 'Phase 4 · Grand Banquet',
    q4Title: 'Gala Dinner & Wedding Cake',
    q4Desc: 'A festive dinner shared together, followed by cutting the wedding cake and toasts.',
    q5Time: '2:00 AM',
    q5Tag: 'Phase 5 · Pentakill',
    q5Title: 'First Dance & Celebration Party',
    q5Desc: 'Hit the dance floor and celebrate this victory late into the night!',
    venueEyebrow: 'WHERE TO FIND US',
    venueTitle: 'The Venue',
    venueAddress: 'JQM9+9JH, Jemmal, Tunisia',
    btnDirections: 'DIRECTIONS',
    btnAppleMaps: 'OPEN IN MAPS',
    btnCalendar: 'ADD TO CALENDAR',
    info1Title: 'Dress Code',
    info1Line1: 'Elegant evening attire.',
    info1Line2: 'A touch of gold, ivory, or soft peach will blend wonderfully with the celebration.',
    info2Title: 'Arrival & Notes',
    info2Line1: 'Doors open at 8:00 PM at Dream Palace.',
    info2Line2: 'Your smile and good vibes are the greatest buffs for this special evening!',
    footerNote: 'Duo Queue for Life',
  },
  fr: {
    pageTitle: 'Mehdi & Imen — Invitation au Mariage • 20 Décembre 2026',
    videoKicker: 'L’aventure commence',
    gateKicker: 'INVITATION DE MARIAGE · DUO QUEUE POUR LA VIE',
    gateSub: '20 Décembre 2026 · Dream Palace, Jemmal',
    gateLoading: '✦ PRÉPARATION DE L’ENTRÉE… ✦',
    gateStatus: '✦ BIENVENUE DANS LA FAILLE… ✦',
    gateWaitTap: 'CLIQUEZ POUR LANCER LE SON D’ENTRÉE',
    gateOpenBtn: 'OUVRIR L’INVITATION · ♪ AVEC SON',
    skipIntro: 'Passer l’intro ▸',
    navHome: 'Faire-part',
    navCountdown: 'Compte à rebours',
    navChampions: 'Champions',
    navQuest: 'La Quête',
    navVenue: 'Le Lieu',
    soundPrompt: '♪ Activer le son',
    heroBadge: '✦ Duo Queue pour la Vie ✦',
    heroInvite: 'NOUS AVONS L’IMMENSE JOIE DE VOUS INVITER À CÉLÉBRER NOTRE MARIAGE',
    scratchDate: 'DIMANCHE 20 DÉCEMBRE 2026',
    scratchFoil: '✦  GRATTEZ ICI  ✦',
    scratchHint: '✦ GRATTEZ POUR DÉCOUVRIR LA DATE ✦',
    scratchDone: '✦ À VOS AGENDAS ! ✦',
    scratchReveal: 'ou cliquez pour révéler',
    heroVenueLine: 'Dream Palace · Jemmal, Tunisie · 20h00',
    replayGate: '↺ Revoir l’ouverture des portes',
    cardCaption: 'Notre Save The Date Officiel',
    scrollPrompt: 'FAITES DÉFILER POUR DÉCOUVRIR',
    introEyebrow: 'NOUS NOUS MARIONS',
    introTitle1: 'Deux familles,',
    introTitle2: 'une même joie',
    introBody:
      'Après mille aventures, des fous rires et de belles victoires partagés côte à côte, nous unissons nos vies entourés de celles et ceux qui nous sont les plus chers. Votre présence est notre plus précieux des cadeaux.',
    quoteText:
      '« Parmi les plus belles alliances, il y a deux cœurs qui choisissent de marcher ensemble sur la même voie, avec patience, tendresse et loyauté pour toute une vie. »',
    quoteSource: 'MEHDI & IMEN · DUO QUEUE POUR L’ÉTERNITÉ',
    ribbonText: 'SAVE THE DATE • 20 DÉCEMBRE 2026 • LE SERMENT HEXTECH',
    cdEyebrow: 'LE GRAND JOUR APPROCHE',
    cdDate: 'Dimanche 20 Décembre 2026',
    cdTime: '20h00 — Soirée',
    cdTitle: 'Compte à rebours',
    cdDays: 'JOURS',
    cdHours: 'HEURES',
    cdMin: 'MIN',
    cdSec: 'SEC',
    cdDone: 'C’est le grand jour ! ✦ Victoire de l’Amour ✦',
    champEyebrow: 'SÉLECTION DES CHAMPIONS',
    champTitle: 'Les Mariés',
    champSub:
      'Chaque légende a besoin de son partenaire idéal. Découvrez les deux champions qui verrouillent leur duo pour toujours.',
    mehdiRole: 'Support Dévoué',
    mehdiEpithet: '« Le Gardien du Sourire »',
    mehdiBio:
      'Toujours en première ligne pour protéger les siens, faire rire Imen dans toutes les situations et garder le moral de l’équipe au sommet.',
    mehdiStat1: 'Patience & Bienveillance',
    mehdiRank1: 'Maîtrise 7 · S+',
    mehdiStat2: 'Humour & Répartie',
    mehdiStat3: 'Dévouement en Botlane',
    mehdiRank3: 'Infini',
    mehdiSpell1: '✦ R : Promesse Éternelle',
    mehdiSpell2: '♥ Passif : Cœur d’Or',
    synergyValue: 'Synergie<br />100%',
    synergyNote: 'Duo Verrouillé',
    imenRole: 'Carry du Cœur',
    imenEpithet: '« La Lumière de la Faille »',
    imenBio:
      'Élégante, rayonnante et stratège hors pair : elle illumine chaque étape de leur aventure commune avec douceur, tendresse et un sourire critique.',
    imenStat1: 'Charme & Élégance',
    imenRank1: 'Maîtrise 7 · S+',
    imenStat2: 'Sourire Critique',
    imenStat3: 'Esprit d’Équipe',
    imenSpell1: '✦ R : Amour Infini',
    imenSpell2: '✿ Passif : Grâce Florale',
    questEyebrow: 'JOURNAL DE QUÊTE',
    questTitle: 'Le Programme',
    questSub: 'Cinq chapitres pour célébrer notre union, de l’accueil jusqu’au dernier pas de danse.',
    q1Time: '20h00',
    q1Tag: 'Phase 1 · Lobby',
    q1Title: 'Accueil des Invités',
    q1Desc: 'Arrivée chaleureuse, rafraîchissements de bienvenue et retrouvailles en musique douce.',
    q2Time: '21h00',
    q2Tag: 'Phase 2 · Le Serment',
    q2Title: 'Cérémonie & Échange des Alliances',
    q2Desc: 'Le moment solennel et émouvant où Mehdi & Imen disent « Oui » pour la vie.',
    q3Time: '22h30',
    q3Tag: 'Phase 3 · Buff de Joie',
    q3Title: 'Cocktail & Séance Photos',
    q3Desc: 'Mises en bouche, rires et photos souvenirs pour immortaliser toute l’équipe réunie.',
    q4Time: '00h00',
    q4Tag: 'Phase 4 · Grand Banquet',
    q4Title: 'Dîner de Gala & Pièce Montée',
    q4Desc: 'Un repas festif partagé ensemble, suivi de la découpe du gâteau et des vœux.',
    q5Time: '02h00',
    q5Tag: 'Phase 5 · Pentakill',
    q5Title: 'Ouverture de Bal & Soirée Dansante',
    q5Desc: 'Place à la piste de danse pour célébrer cette victoire jusqu’au bout de la nuit !',
    venueEyebrow: 'OÙ NOUS RETROUVER',
    venueTitle: 'Le Lieu',
    venueAddress: 'JQM9+9JH, Jemmal, Tunisie',
    btnDirections: 'ITINÉRAIRE',
    btnAppleMaps: 'OUVRIR DANS PLANS',
    btnCalendar: 'AJOUTER AU CALENDRIER',
    info1Title: 'Tenue Souhaitée',
    info1Line1: 'Tenue de soirée élégante et chic.',
    info1Line2: 'Une touche dorée, ivoire ou pêche s’harmonisera à merveille avec la soirée.',
    info2Title: 'Accueil & Conseils',
    info2Line1: 'Ouverture des portes dès 20h00 à Dream Palace.',
    info2Line2: 'Votre sourire et votre bonne humeur sont les meilleurs buffs pour cette soirée !',
    footerNote: 'Duo Queue pour la Vie',
  },
};

let currentLang = 'en';
let isScratchRevealed = false;
let repaintScratchFoil = null;

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ==========================================================================
   0. Gestion bilingue EN (par défaut) / FR + Bouton Toggle
   ========================================================================== */
function applyLanguage(lang) {
  currentLang = lang === 'fr' ? 'fr' : 'en';
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;
  document.title = dict.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key || dict[key] === undefined) return;
    if (key === 'synergyValue') {
      el.innerHTML = dict[key];
    } else if (key === 'scratchHint' && isScratchRevealed) {
      el.textContent = dict.scratchDone;
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-toggle .lang-opt').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === currentLang);
  });

  if (!isScratchRevealed && typeof repaintScratchFoil === 'function') {
    repaintScratchFoil();
  }

  try {
    localStorage.setItem(WEDDING_CONFIG.langStorageKey, currentLang);
  } catch {
    // Ignore storage errors
  }
}

function initLanguageToggle() {
  let saved = 'en';
  try {
    const stored = localStorage.getItem(WEDDING_CONFIG.langStorageKey);
    if (stored === 'fr' || stored === 'en') saved = stored;
  } catch {
    // Default EN
  }

  applyLanguage(saved);

  document.querySelectorAll('.lang-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'fr' : 'en');
    });
  });
}

/* ==========================================================================
   1. Application de la configuration du lieu
   ========================================================================== */
function applyVenueConfig() {
  const nameEl = document.getElementById('venue-name');
  const iframe = document.getElementById('venue-map-iframe');
  const gMaps = document.getElementById('google-maps-btn');
  const aMaps = document.getElementById('apple-maps-btn');

  if (nameEl) nameEl.textContent = WEDDING_CONFIG.venueName;

  const coords = `${WEDDING_CONFIG.lat},${WEDDING_CONFIG.lng}`;
  const encodedLabel = encodeURIComponent(WEDDING_CONFIG.venueName);
  if (iframe) iframe.src = `https://maps.google.com/maps?q=${coords}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
  if (gMaps) gMaps.href = WEDDING_CONFIG.googleMapsUrl;
  if (aMaps) aMaps.href = `https://maps.apple.com/?ll=${coords}&q=${encodedLabel}`;
}

/* ==========================================================================
   2. Audio League of Legends : Entrée "Welcome to Summoner's Rift" -> Boucle Champion Select
   ========================================================================== */
const WeddingAudio = (() => {
  const entryAudio = new Audio('assets/welcome-to-summoner-s-rift.mp3');
  entryAudio.preload = 'auto';
  entryAudio.volume = 0.78;

  const bgAudio = new Audio(
    'assets/4-classic-summoner-s-rift-champion-select-blind-pick-from-league-of-legends-season-1.mp3'
  );
  bgAudio.preload = 'auto';
  bgAudio.loop = true;
  bgAudio.volume = 0.48;

  let playing = false;
  let entryDone = false;
  let userMuted = false;

  function updateUI(showPrompt = false) {
    const btn = document.getElementById('bouton-musique');
    const promptBtn = document.getElementById('son-invite');
    if (btn) {
      btn.classList.toggle('barre', !playing);
      btn.setAttribute('aria-pressed', String(playing));
    }
    if (promptBtn) {
      promptBtn.hidden = !showPrompt;
    }
  }

  function startBackgroundLoop() {
    if (userMuted) return;
    entryDone = true;
    bgAudio
      .play()
      .then(() => {
        playing = true;
        updateUI(false);
      })
      .catch(() => {
        playing = false;
        updateUI(true);
      });
  }

  entryAudio.addEventListener('ended', startBackgroundLoop);

  function playSequence(forceReplayEntry = false, onEntryPlaying = null, onEntryBlocked = null) {
    if (userMuted && !forceReplayEntry) return;
    userMuted = false;

    if (forceReplayEntry) {
      bgAudio.pause();
      bgAudio.currentTime = 0;
      entryAudio.currentTime = 0;
      entryDone = false;
    }

    if (!entryDone) {
      let handled = false;
      const handlePlaying = () => {
        if (handled) return;
        handled = true;
        playing = true;
        updateUI(false);
        if (typeof onEntryPlaying === 'function') onEntryPlaying();
      };

      entryAudio.addEventListener('playing', handlePlaying, { once: true });
      entryAudio.addEventListener(
        'error',
        () => {
          if (handled) return;
          handled = true;
          if (typeof onEntryPlaying === 'function') onEntryPlaying();
        },
        { once: true }
      );

      entryAudio
        .play()
        .then(() => {
          if (!entryAudio.paused && entryAudio.readyState >= 2) {
            handlePlaying();
          }
        })
        .catch(() => {
          entryAudio.removeEventListener('playing', handlePlaying);
          playing = false;
          updateUI(true);
          if (typeof onEntryBlocked === 'function') onEntryBlocked();
        });
    } else {
      startBackgroundLoop();
      if (typeof onEntryPlaying === 'function') onEntryPlaying();
    }
  }

  function pauseAll() {
    userMuted = true;
    playing = false;
    entryAudio.pause();
    bgAudio.pause();
    updateUI(false);
  }

  function toggle() {
    if (playing) {
      pauseAll();
    } else {
      userMuted = false;
      playSequence(false);
    }
  }

  function unlockOnGesture() {
    if (playing || userMuted) return;
    playSequence(false);
  }

  return { playSequence, toggle, unlockOnGesture };
})();

/* ==========================================================================
   3. Particules Hextech cyan/or & pétales pêche sur canvas
   ========================================================================== */
const PetalsFX = (() => {
  const canvas = document.getElementById('petals-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const particles = [];
  let running = false;

  function resize() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle(burst = false, x = null, y = null) {
    const roll = Math.random();
    const kind = roll < 0.35 ? 'cyan' : roll < 0.72 ? 'gold' : 'petal';
    return {
      x: x !== null ? x : Math.random() * window.innerWidth,
      y: y !== null ? y : -12,
      vx: burst ? (Math.random() - 0.5) * 4.5 : (Math.random() - 0.5) * 0.55,
      vy: burst ? Math.random() * -3.8 - 0.6 : Math.random() * 0.85 + 0.4,
      size: kind === 'petal' ? Math.random() * 5 + 4 : Math.random() * 3.2 + 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.05,
      alpha: burst ? 0.95 : 0.55,
      life: burst ? 110 : 9999,
      kind,
      burst,
    };
  }

  function burst(count = 28, x = window.innerWidth / 2, y = window.innerHeight / 2) {
    if (prefersReducedMotion || !ctx) return;
    for (let i = 0; i < count; i += 1) {
      particles.push(createParticle(true, x, y));
    }
    ensureLoop();
  }

  function ensureLoop() {
    if (running || !ctx || prefersReducedMotion) return;
    running = true;
    requestAnimationFrame(tick);
  }

  function tick() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (particles.length < 15 && Math.random() < 0.045) {
      particles.push(createParticle(false));
    }

    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.burst) p.vy += 0.09;
      p.rot += p.vRot;
      p.life -= 1;

      if (p.y > canvas.height + 20 || p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = p.burst ? Math.min(1, p.life / 35) : p.alpha;

      if (p.kind === 'petal') {
        ctx.fillStyle = '#F3D5C0';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.kind === 'cyan' ? '#0AC8B9' : '#E3C875';
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size * 0.72, 0);
        ctx.lineTo(0, p.size);
        ctx.lineTo(-p.size * 0.72, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }

  function init() {
    if (!canvas || prefersReducedMotion) return;
    resize();
    window.addEventListener('resize', resize);
    ensureLoop();
  }

  return { init, burst };
})();

/* ==========================================================================
   4. Porte League of Legends + Vidéo réelle intro_1.mp4 (#ouverture)
   ========================================================================== */
function initIntroGateAndVideo() {
  const overlay = document.getElementById('ouverture');
  const gateStatusEl = document.getElementById('ouverture-statut');
  const gateOpenBtn = document.getElementById('ouvrir-son-btn');
  const videoEl = document.getElementById('ouverture-video');
  const videoCanvas = document.getElementById('ouverture-video-canvas');
  const skipBtn = document.getElementById('skip-intro-btn');
  const replayBtn = document.getElementById('replay-gate-btn');
  const musicBtn = document.getElementById('bouton-musique');
  const soundPromptBtn = document.getElementById('son-invite');

  if (musicBtn) {
    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      WeddingAudio.toggle();
    });
  }

  if (soundPromptBtn) {
    soundPromptBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      WeddingAudio.playSequence(false);
    });
  }

  if (!overlay || !videoCanvas) return;

  const ctx = videoCanvas.getContext('2d');
  const heroImg = new Image();
  heroImg.src = 'assets/wedding-hero.jpg';

  let rafId = null;
  let openTimerId = null;
  let finishTimerId = null;
  // State machine: 'idle' | 'arming' | 'waiting_tap' | 'opening' | 'done'
  let gateState = 'idle';

  function resizeCanvas() {
    videoCanvas.width = window.innerWidth;
    videoCanvas.height = window.innerHeight;
  }

  function drawCoverImage(img, scale, glowAlpha) {
    const w = videoCanvas.width;
    const h = videoCanvas.height;
    ctx.clearRect(0, 0, w, h);

    if (img.complete && img.naturalWidth > 0) {
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const winRatio = w / h;
      let drawW;
      let drawH;
      if (winRatio > imgRatio) {
        drawW = w * scale;
        drawH = drawW / imgRatio;
      } else {
        drawH = h * scale;
        drawW = drawH * imgRatio;
      }
      const dx = (w - drawW) / 2;
      const dy = (h - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    } else {
      ctx.fillStyle = '#091428';
      ctx.fillRect(0, 0, w, h);
    }

    const grad = ctx.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, Math.max(w, h) * 0.72);
    grad.addColorStop(0, `rgba(10, 200, 185, ${glowAlpha * 0.25})`);
    grad.addColorStop(0.55, `rgba(9, 20, 40, ${0.42 + glowAlpha * 0.12})`);
    grad.addColorStop(1, 'rgba(5, 11, 24, 0.88)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
  }

  function closeGateNow() {
    if (gateState === 'done') return;
    gateState = 'done';
    if (rafId) cancelAnimationFrame(rafId);
    if (openTimerId) clearTimeout(openTimerId);
    if (finishTimerId) clearTimeout(finishTimerId);
    if (videoEl) videoEl.pause();
    overlay.classList.add('fermee');
    PetalsFX.burst(28);
  }

  function startCanvasFallback() {
    if (gateState !== 'opening') return;
    if (videoEl) videoEl.hidden = true;
    resizeCanvas();
    const startTime = performance.now();
    const duration = 3400;

    function renderFrame(now) {
      if (gateState !== 'opening') return;
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      drawCoverImage(heroImg, 1.48 - eased * 0.41, 1 - eased * 0.8);
      if (t < 1) rafId = requestAnimationFrame(renderFrame);
    }

    rafId = requestAnimationFrame(renderFrame);
    finishTimerId = window.setTimeout(closeGateNow, 2900);
  }

  function startVideoFlyThrough() {
    if (gateState === 'opening' || gateState === 'done') return;
    gateState = 'opening';

    overlay.classList.add('portes-ouvertes');
    overlay.classList.add('en-video');

    if (!videoEl) {
      startCanvasFallback();
      return;
    }

    videoEl.hidden = false;
    videoEl.currentTime = 0;

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        startCanvasFallback();
      });
    }

    finishTimerId = window.setTimeout(closeGateNow, 15000);
  }

  if (videoEl) {
    videoEl.addEventListener('timeupdate', () => {
      if (gateState !== 'opening' || videoEl.seeking || !videoEl.duration || Number.isNaN(videoEl.duration)) return;
      if (videoEl.duration > 1.2 && videoEl.currentTime >= videoEl.duration - 0.85) {
        closeGateNow();
      }
    });
    videoEl.addEventListener('ended', closeGateNow);
    videoEl.addEventListener('error', () => {
      if (gateState === 'opening') startCanvasFallback();
    });
  }

  function showGateWaitingForTap() {
    if (gateState === 'opening' || gateState === 'done') return;
    gateState = 'waiting_tap';
    if (gateStatusEl) {
      gateStatusEl.setAttribute('data-i18n', 'gateWaitTap');
      gateStatusEl.textContent = TRANSLATIONS[currentLang].gateWaitTap;
    }
    if (gateOpenBtn) gateOpenBtn.hidden = false;
  }

  function beginGateWithSound(forceReplay = false) {
    if (gateState === 'arming' || gateState === 'opening' || gateState === 'done') return;
    gateState = 'arming';

    if (openTimerId) clearTimeout(openTimerId);
    if (gateOpenBtn) gateOpenBtn.hidden = true;
    if (gateStatusEl) {
      gateStatusEl.setAttribute('data-i18n', 'gateLoading');
      gateStatusEl.textContent = TRANSLATIONS[currentLang].gateLoading;
    }

    WeddingAudio.playSequence(
      forceReplay,
      () => {
        if (gateState !== 'arming') return;
        if (gateStatusEl) {
          gateStatusEl.setAttribute('data-i18n', 'gateStatus');
          gateStatusEl.textContent = TRANSLATIONS[currentLang].gateStatus;
        }
        openTimerId = window.setTimeout(startVideoFlyThrough, 950);
      },
      showGateWaitingForTap
    );
  }

  function runEntranceSequence(forceReplay = false) {
    if (prefersReducedMotion) {
      gateState = 'done';
      overlay.classList.add('fermee');
      return;
    }
    if (openTimerId) clearTimeout(openTimerId);
    if (finishTimerId) clearTimeout(finishTimerId);
    if (rafId) cancelAnimationFrame(rafId);
    gateState = 'idle';

    if (videoEl) {
      videoEl.pause();
      videoEl.currentTime = 0;
    }

    // Snap doors cleanly to closed before fading overlay back in (prevents open -> close -> open flicker)
    overlay.classList.add('instant-reset');
    overlay.classList.remove('fermee', 'portes-ouvertes', 'en-video');
    void overlay.offsetWidth;
    overlay.classList.remove('instant-reset');

    window.scrollTo({ top: 0, behavior: 'instant' });
    beginGateWithSound(forceReplay);
  }

  window.addEventListener('resize', resizeCanvas);
  if (skipBtn) skipBtn.addEventListener('click', (e) => { e.stopPropagation(); closeGateNow(); });
  if (gateOpenBtn) gateOpenBtn.addEventListener('click', (e) => { e.stopPropagation(); beginGateWithSound(false); });
  overlay.addEventListener('click', () => {
    if (gateState === 'waiting_tap') beginGateWithSound(false);
  });
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      runEntranceSequence(true);
    });
  }

  function onFirstUserGesture(e) {
    if (e && e.target && e.target.closest && e.target.closest('#skip-intro-btn')) return;
    ['pointerdown', 'touchstart', 'keydown'].forEach((evtName) => {
      document.removeEventListener(evtName, onFirstUserGesture);
    });
    if (gateState === 'waiting_tap') {
      beginGateWithSound(false);
    } else if (gateState === 'done' || gateState === 'opening') {
      WeddingAudio.unlockOnGesture();
    }
  }

  ['pointerdown', 'touchstart', 'keydown'].forEach((evtName) => {
    document.addEventListener(evtName, onFirstUserGesture, { passive: true });
  });

  runEntranceSequence(false);
}

/* ==========================================================================
   5. Date interactive à gratter (#gratter-canvas)
   ========================================================================== */
function initScratchCard() {
  const canvas = document.getElementById('gratter-canvas');
  const aide = document.getElementById('gratter-aide');
  const revealBtn = document.getElementById('reveler-date-btn');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let isDrawing = false;
  let strokeCount = 0;

  function paintGoldFoil() {
    if (isScratchRevealed) return;
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#E3C875');
    grad.addColorStop(0.5, '#C89B3C');
    grad.addColorStop(1, '#785A28');

    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#091428';
    ctx.font = '700 13px Jost, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(TRANSLATIONS[currentLang].scratchFoil, canvas.width / 2, canvas.height / 2);
  }

  repaintScratchFoil = paintGoldFoil;

  function finishReveal() {
    if (isScratchRevealed) return;
    isScratchRevealed = true;
    canvas.classList.add('revele');
    if (aide) aide.textContent = TRANSLATIONS[currentLang].scratchDone;
    if (revealBtn) revealBtn.hidden = true;

    const rect = canvas.getBoundingClientRect();
    PetalsFX.burst(22, rect.left + rect.width / 2, rect.top + rect.height / 2);
  }

  function checkClearedRatio() {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      if (pixels[i] < 128) transparent += 1;
    }
    const totalSampled = pixels.length / (4 * step);
    if (transparent / totalSampled > 0.42) {
      finishReveal();
    }
  }

  function scratchAt(clientX, clientY) {
    if (isScratchRevealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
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

  canvas.addEventListener('pointerdown', (e) => {
    isDrawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing) return;
    scratchAt(e.clientX, e.clientY);
  });

  canvas.addEventListener('pointerup', () => {
    isDrawing = false;
    checkClearedRatio();
  });

  if (revealBtn) {
    revealBtn.addEventListener('click', finishReveal);
  }
}

/* ==========================================================================
   6. Compte à rebours jusqu'au 20 décembre 2026
   ========================================================================== */
function initCountdown() {
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minsEl = document.getElementById('cd-minutes');
  const secsEl = document.getElementById('cd-seconds');
  const containerEl = document.getElementById('compteur');
  const doneEl = document.getElementById('compteur-termine');

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetMs = new Date(WEDDING_CONFIG.targetDateISO).getTime();

  function setWithTick(el, nextValue) {
    if (el.textContent === nextValue) return;
    el.textContent = nextValue;
    el.classList.remove('tic');
    void el.offsetWidth;
    el.classList.add('tic');
  }

  function update() {
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      if (containerEl) containerEl.hidden = true;
      if (doneEl) doneEl.hidden = false;
      return;
    }

    const totalSec = Math.floor(diff / 1000);
    const days = Math.floor(totalSec / 86400);
    const hours = Math.floor((totalSec % 86400) / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;

    setWithTick(daysEl, String(days).padStart(2, '0'));
    setWithTick(hoursEl, String(hours).padStart(2, '0'));
    setWithTick(minsEl, String(mins).padStart(2, '0'));
    setWithTick(secsEl, String(secs).padStart(2, '0'));
  }

  update();
  window.setInterval(update, 1000);
}

/* ==========================================================================
   7. Navigation collante, progression de scroll & parallaxe motif
   ========================================================================== */
function initScrollUI() {
  const nav = document.getElementById('site-nav');
  const progressBar = document.getElementById('nav-progression');
  const hero = document.getElementById('accueil');
  const motif = document.getElementById('fond-motif');
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('ouvert');
      navToggle.setAttribute('aria-expanded', String(open));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('ouvert');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function onScroll() {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(100, Math.max(0, (y / maxScroll) * 100)) : 0;

    if (progressBar) progressBar.style.width = `${ratio}%`;

    if (nav && hero) {
      const trigger = hero.offsetHeight * 0.78;
      nav.classList.toggle('visible', y > trigger);
    }

    if (motif && !prefersReducedMotion) {
      const offset = (y * 0.08) % 72;
      motif.style.transform = `translate3d(0, ${-offset}px, 0)`;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ==========================================================================
   8. Apparition douce au défilement avec léger décalage (stagger)
   ========================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal, .reveal-opacite');
  if (!targets.length) return;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const parent = entry.target.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter((c) => c.classList.contains('reveal'));
          const idx = siblings.indexOf(entry.target);
          if (idx > 0) entry.target.style.transitionDelay = `${Math.min(idx * 90, 360)}ms`;
        }
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   9. Export calendrier (.ics) pour le 20/12/2026
   ========================================================================== */
function initCalendarDownload() {
  const btn = document.getElementById('add-calendar-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const isFr = currentLang === 'fr';
    const summary = isFr ? 'Mariage de Mehdi & Imen' : 'Wedding of Mehdi & Imen';
    const desc = isFr
      ? 'Célébration du mariage de Mehdi & Imen — Duo Queue pour la Vie !'
      : 'Wedding celebration of Mehdi & Imen — Duo Queue for Life!';
    const addr = TRANSLATIONS[currentLang].venueAddress;

    const icsLines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Mehdi et Imen//Wedding 2026//EN',
      'BEGIN:VEVENT',
      'UID:wedding-mehdi-imen-20261220@invitation',
      'DTSTAMP:20261201T120000Z',
      'DTSTART:20261220T153000Z',
      'DTEND:20261220T230000Z',
      `SUMMARY:${summary}`,
      `LOCATION:${WEDDING_CONFIG.venueName} - ${addr}`,
      `DESCRIPTION:${desc}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wedding-mehdi-imen-2026.ics';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });
}

/* ==========================================================================
   Initialisation globale
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  applyVenueConfig();
  PetalsFX.init();
  initScratchCard();
  initLanguageToggle();
  initIntroGateAndVideo();
  initCountdown();
  initScrollUI();
  initScrollReveal();
  initCalendarDownload();
});
