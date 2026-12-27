(() => {
  'use strict';

  const VIDEOS = ['deniz1.mp4', 'deniz2.mp4', 'deniz3.mp4', 'deniz4.mp4'];
  const HIGH_SCORE_KEY = 'denizArcade.highScores.v2';
  const ADMIN_PASS = 'admin';

  const PALETTE = {
    ink: '#1c1916',
    paper: '#f7f1e3',
    paperDark: '#e2d4ba',
    cream: '#fcf8ef',
    brick: '#d34e2a',
    brickLight: '#e46a45',
    teal: '#284e54',
    tealDark: '#1b3539',
    tealSky: '#213f45',
    ochre: '#d9a134',
    slateBird: '#6a7d84',
    roofRed: '#a8442a',
    windowGlow: '#f0be5b'
  };

  const ICONS = {
    pick: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21c-2.5-2.6-7.5-7.4-7.5-11.5C4.5 5.4 7.8 3 12 3s7.5 2.4 7.5 6.5C19.5 13.6 14.5 18.4 12 21Z"/><path d="M9.5 9.5h5"/></svg>`,
    flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3c2 3.2 5.5 5.8 5.5 10a5.5 5.5 0 0 1-11 0c0-2.4 1.2-4.4 2.5-5.8.2 1.8 1.2 2.8 2 3.1-.4-2.6.2-5 1-7.3Z"/></svg>`,
    drum: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><ellipse cx="12" cy="9" rx="8" ry="3.5"/><path d="M4 9v6c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V9"/><path d="M7 12v6M12 12.5v6M17 12v6"/></svg>`,
    vinyl: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2.5"/><path d="M12 6.5a5.5 5.5 0 0 1 5.5 5.5"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/></svg>`,
    guitar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m14.5 9.5 6-6"/><path d="m19 2 3 3"/><path d="M12.8 11.2c-1.8-.9-4.1-.4-5.4 1.3-1 1.3-.9 3.1-1.9 4.2-1.4 1.5-1.5 3.6-.1 4.9 1.3 1.3 3.4 1.2 4.8-.2 1.1-1 2.9-.9 4.2-1.9 1.7-1.3 2.2-3.6 1.3-5.4"/><circle cx="9.2" cy="15.8" r="1.2"/></svg>`
  };

  const GAMES = [
    {
      id: 'cayci',
      name: 'Çaycı',
      kind: 'Savunma',
      desc: 'Çatıdan sapanla süt fırlat, inen martı ve güvercinleri durdur.',
      hint: 'Fare / sürükle: hedefle · Tıkla / Boşluk: fırlat · Esc: çık',
      accent: 'brick',
      featured: true
    },
    {
      id: 'ankara',
      name: 'Ankara Gecesi',
      kind: 'Simülasyon',
      desc: 'Kızılay sokaklarında dolaş, barlar apartmanının terasına çıkıp gitar çal, Ankaray ile Maltepe’ye dön ve çatıyı süt atarak koru.',
      hint: 'A-D / ←-→: yürü · E: etkileşim · W-S: kat değiştir · 1-4 / Boşluk: gitar & süt · Esc: çık',
      accent: 'brick',
      icon: 'guitar'
    },
    {
      id: 'pena',
      name: 'Pena Avı',
      kind: 'Yakalama',
      desc: 'Düşen penaları topla, sahneden kopan ağır hoparlörlerden uzak dur.',
      hint: 'Fare / sürükle veya A-D / ok tuşları: hareket · Esc: çık',
      accent: 'ochre',
      icon: 'pick'
    },
    {
      id: 'sahne',
      name: 'Alevden Kaç',
      kind: 'Kaçış',
      desc: 'Hızlanan sahne alevleri ve düşen spot ışıklarının arasından sıyrıl.',
      hint: 'Fare / sürükle veya A-D / ok tuşları: kaç · Esc: çık',
      accent: 'brick',
      icon: 'flame'
    },
    {
      id: 'bateri',
      name: 'Bateri Ritmi',
      kind: 'Ritim',
      desc: 'Dört şeritten inen vuruşları çizgiye denk geldiğinde zamanında yakala.',
      hint: 'A / S / D / F tuşları veya şeritlere dokun · Esc: çık',
      accent: 'teal',
      icon: 'drum'
    },
    {
      id: 'plak',
      name: 'Plak Seçimi',
      kind: 'Refleks',
      desc: 'Sağlam plakları kasaya topla, kırmızı çatlak plaklara sakın dokunma.',
      hint: 'Fare / sürükle veya A-D / ok tuşları: seç · Esc: çık',
      accent: 'teal',
      icon: 'vinyl'
    },
    {
      id: 'solo',
      name: 'Hedef Vur',
      kind: 'İsabet',
      desc: 'Sahnede beliren ziller sönmeden doğrudan tıkla ya da dokun.',
      hint: 'Hedeflere doğrudan tıkla / dokun · Esc: çık',
      accent: 'ochre',
      icon: 'target'
    }
  ];

  const dom = {
    mainUI: document.getElementById('mainUI'),
    gameGrid: document.getElementById('gameGrid'),
    cayciBest: document.getElementById('cayciBest'),
    gameScreen: document.getElementById('gameScreen'),
    canvas: document.getElementById('gameCanvas'),
    hudGameName: document.getElementById('hudGameName'),
    hudScore: document.getElementById('hudScore'),
    hudLives: document.getElementById('hudLives'),
    hudGodBadge: document.getElementById('hudGodBadge'),
    hudHint: document.getElementById('hudHint'),
    hudMusicBtn: document.getElementById('hudMusicBtn'),
    musicBtn: document.getElementById('musicBtn'),
    exitBtn: document.getElementById('exitBtn'),
    bgMusic: document.getElementById('bgMusic'),
    videoOverlay: document.getElementById('videoOverlay'),
    failMsg: document.getElementById('failMsg'),
    failStats: document.getElementById('failStats'),
    denizVideo: document.getElementById('denizVideo'),
    retryBtn: document.getElementById('retryBtn'),
    menuBtn: document.getElementById('menuBtn'),
    adminOpenBtn: document.getElementById('adminOpenBtn'),
    adminOverlay: document.getElementById('adminOverlay'),
    adminLoginView: document.getElementById('adminLoginView'),
    adminPanelView: document.getElementById('adminPanelView'),
    adminForm: document.getElementById('adminForm'),
    adminPassInput: document.getElementById('adminPassInput'),
    adminError: document.getElementById('adminError'),
    adminCloseBtn: document.getElementById('adminCloseBtn'),
    godModeBtn: document.getElementById('godModeBtn'),
    addScoreBtn: document.getElementById('addScoreBtn'),
    clearScreenBtn: document.getElementById('clearScreenBtn'),
    adminResetScoresBtn: document.getElementById('adminResetScoresBtn'),
    playCayciBtn: document.getElementById('playCayciBtn'),
    cayciHeroCard: document.getElementById('cayciHeroCard')
  };

  const ctx = dom.canvas.getContext('2d');

  // Kalıcı en iyi skorlar
  function loadScores() {
    try {
      const raw = localStorage.getItem(HIGH_SCORE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveScore(gameId, value) {
    const scores = loadScores();
    if ((scores[gameId] || 0) < value) {
      scores[gameId] = value;
      try {
        localStorage.setItem(HIGH_SCORE_KEY, JSON.stringify(scores));
      } catch {
        // Depolama kapalıysa sessiz geç
      }
      return { best: value, isNew: true };
    }
    return { best: scores[gameId] || 0, isNew: false };
  }

  // Kartları ve skorları çiz
  function renderMenu() {
    const scores = loadScores();
    dom.cayciBest.textContent = scores.cayci || 0;
    dom.gameGrid.innerHTML = '';

    GAMES.filter((g) => !g.featured).forEach((game) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'game-card';
      btn.dataset.accent = game.accent;
      btn.dataset.gameId = game.id;
      btn.innerHTML = `
        <div class="game-card-top">
          <div class="game-icon" aria-hidden="true">${ICONS[game.icon]}</div>
          <span class="game-kind">${game.kind}</span>
        </div>
        <h3 class="game-name">${game.name}</h3>
        <p class="game-desc">${game.desc}</p>
        <div class="game-foot">
          <span>En iyi</span>
          <strong>${scores[game.id] || 0}</strong>
        </div>
      `;
      btn.addEventListener('click', () => startGame(game.id));
      dom.gameGrid.appendChild(btn);
    });
  }

  // Müzik durumu
  let musicEnabled = true;

  function syncMusicButtons() {
    const label = musicEnabled ? 'Müzik: Açık' : 'Müzik: Kapalı';
    [dom.musicBtn, dom.hudMusicBtn].forEach((btn) => {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(musicEnabled));
      const span = btn.querySelector('.music-label');
      if (span) span.textContent = label;
      else btn.textContent = label;
    });
  }

  function tryPlayMusic() {
    if (!musicEnabled) return;
    dom.bgMusic.play().catch(() => {
      // Tarayıcı otomatik oynatmayı engellerse sessiz geç
    });
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    if (musicEnabled && (state.active || !dom.videoOverlay.classList.contains('active'))) {
      if (state.active) tryPlayMusic();
    } else {
      dom.bgMusic.pause();
    }
    syncMusicButtons();
  }

  // Oyun durumu
  const state = {
    active: false,
    mode: null,
    rafId: null,
    lastTime: 0,
    elapsed: 0,
    score: 0,
    lives: 3,
    maxLives: 3,
    combo: 0,
    godMode: false,
    width: window.innerWidth,
    height: window.innerHeight,
    playerX: window.innerWidth / 2,
    playerY: window.innerHeight - 100,
    pointerDown: false,
    keys: { left: false, right: false, fire: false },
    fireCooldown: 0,
    spawnTimer: 0,
    shake: 0,
    entities: [],
    projectiles: [],
    particles: [],
    feedbacks: [],
    laneFlash: [0, 0, 0, 0],
    lastVideoIndex: -1,
    ankara: {
      phase: 'terrace',
      vibe: 0,
      climb: 0,
      banner: '',
      bannerTimer: 0,
      walkCycle: 0
    }
  };
  let ankaraSim = null;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    dom.canvas.width = Math.floor(state.width * dpr);
    dom.canvas.height = Math.floor(state.height * dpr);
    dom.canvas.style.width = `${state.width}px`;
    dom.canvas.style.height = `${state.height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    state.playerX = clamp(state.playerX, 36, state.width - 36);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function updateHud() {
    dom.hudScore.textContent = `Skor: ${state.score}`;
    if (state.mode && state.mode.id === 'sahne') {
      dom.hudLives.textContent = state.godMode ? 'Can: Sınırsız' : `Süre: ${Math.floor(state.elapsed)} sn`;
    } else if (state.mode && state.mode.id === 'ankara') {
      if (state.ankara.phase === 'terrace') {
        dom.hudLives.textContent = `Teras Keyfi: %${Math.min(100, Math.round(state.ankara.vibe))}`;
      } else if (state.ankara.phase === 'climb') {
        dom.hudLives.textContent = `Çatıya Çıkış: %${Math.min(100, Math.round(state.ankara.climb))}`;
      } else {
        dom.hudLives.textContent = state.godMode ? 'Can: Sınırsız' : `Can: ${state.lives}/${state.maxLives}`;
      }
    } else {
      dom.hudLives.textContent = state.godMode ? 'Can: Sınırsız' : `Can: ${state.lives}/${state.maxLives}`;
    }
    dom.hudGodBadge.hidden = !state.godMode;
  }

  function spawnParticles(x, y, color, count, speed = 170) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const mag = rand(speed * 0.35, speed);
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * mag,
        vy: Math.sin(angle) * mag - rand(20, 80),
        size: rand(3, 7),
        color,
        life: rand(0.28, 0.55),
        maxLife: 0.55
      });
    }
  }

  function pushFeedback(x, y, text, color) {
    state.feedbacks.push({ x, y, text, color, life: 0.65, maxLife: 0.65 });
  }

  function damage(reason) {
    if (state.godMode) return;
    state.lives -= 1;
    state.combo = 0;
    state.shake = 0.25;
    updateHud();
    if (state.lives <= 0) {
      triggerFail(reason);
    }
  }

  // Oyunu başlat / durdur
  function startGame(gameId) {
    const mode = GAMES.find((g) => g.id === gameId);
    if (!mode) return;

    if (state.rafId) cancelAnimationFrame(state.rafId);

    state.mode = mode;
    state.active = true;
    state.elapsed = 0;
    state.score = 0;
    state.combo = 0;
    state.maxLives = mode.id === 'sahne' ? 1 : 3;
    state.lives = state.maxLives;
    state.playerX = window.innerWidth / 2;
    state.pointerDown = false;
    state.keys.left = false;
    state.keys.right = false;
    state.keys.fire = false;
    state.fireCooldown = 0;
    state.spawnTimer = 0.2;
    state.shake = 0;
    state.entities = [];
    state.projectiles = [];
    state.particles = [];
    state.feedbacks = [];
    state.laneFlash = [0, 0, 0, 0];
    state.ankara = {
      phase: 'terrace',
      vibe: 0,
      climb: 0,
      banner: '1. Ankara Teras Bar — Nota ve süt topla!',
      bannerTimer: 2.8,
      walkCycle: 0
    };

    dom.videoOverlay.classList.remove('active');
    dom.denizVideo.pause();
    document.body.classList.add('in-game');
    window.scrollTo(0, 0);
    dom.mainUI.hidden = true;
    dom.gameScreen.classList.add('active');
    dom.hudGameName.textContent = mode.name;
    dom.hudHint.textContent = mode.hint;

    resize();
    updateHud();

    dom.bgMusic.currentTime = 0;
    tryPlayMusic();

    state.lastTime = performance.now();
    state.rafId = requestAnimationFrame(loop);
  }

  function exitToMenu() {
    state.active = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    dom.bgMusic.pause();
    dom.denizVideo.pause();
    dom.videoOverlay.classList.remove('active');
    dom.gameScreen.classList.remove('active');
    document.body.classList.remove('in-game');
    dom.mainUI.hidden = false;
    window.scrollTo(0, 0);
    renderMenu();
  }

  function pickRandomVideo() {
    let idx = Math.floor(Math.random() * VIDEOS.length);
    if (VIDEOS.length > 1 && idx === state.lastVideoIndex) {
      idx = (idx + 1) % VIDEOS.length;
    }
    state.lastVideoIndex = idx;
    return VIDEOS[idx];
  }

  function triggerFail(reason) {
    if (state.godMode || !state.active) return;
    state.active = false;
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = null;
    }
    dom.bgMusic.pause();

    const { best, isNew } = saveScore(state.mode.id, state.score);
    dom.failMsg.textContent = reason;
    dom.failStats.innerHTML = `Skor: <strong>${state.score}</strong> · En iyi: <strong>${best}</strong>${isNew ? ' · Yeni rekor!' : ''}`;

    dom.denizVideo.src = pickRandomVideo();
    dom.videoOverlay.classList.add('active');
    dom.denizVideo.currentTime = 0;
    dom.denizVideo.play().catch(() => {
      // Kullanıcı oynat tuşuna basabilir
    });
  }

  // Bateri şerit yerleşimi
  function getDrumLayout() {
    const laneCount = 4;
    const totalW = Math.min(state.width - 40, 480);
    const laneW = totalW / laneCount;
    const startX = (state.width - totalW) / 2;
    const hitY = state.height - 96;
    return { laneCount, totalW, laneW, startX, hitY };
  }

  function hitDrumLane(lane) {
    if (!state.active || !state.mode || state.mode.id !== 'bateri') return;
    const { laneW, startX, hitY } = getDrumLayout();
    state.laneFlash[lane] = 1;
    const cx = startX + lane * laneW + laneW / 2;

    let bestIdx = -1;
    let bestDist = Infinity;
    for (let i = 0; i < state.entities.length; i++) {
      const e = state.entities[i];
      if (e.lane !== lane) continue;
      const d = Math.abs(e.y - hitY);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }

    if (bestIdx !== -1 && bestDist <= 68) {
      const perfect = bestDist <= 26;
      const pts = perfect ? 2 : 1;
      state.entities.splice(bestIdx, 1);
      state.score += pts;
      state.combo += 1;
      spawnParticles(cx, hitY, perfect ? PALETTE.ochre : PALETTE.paper, perfect ? 12 : 7, 150);
      pushFeedback(cx, hitY - 26, perfect ? 'TAM!' : 'İYİ', perfect ? PALETTE.ochre : PALETTE.cream);
      updateHud();
    } else {
      pushFeedback(cx, hitY - 24, 'BOŞ', PALETTE.brickLight);
      damage('Ritim kaçtı.');
    }
  }

  // Hedef Vur tıklama
  function hitSoloTarget(x, y) {
    if (!state.active || !state.mode || state.mode.id !== 'solo') return;
    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i];
      const dx = x - e.x;
      const dy = y - e.y;
      if (dx * dx + dy * dy <= (e.r + 14) * (e.r + 14)) {
        state.entities.splice(i, 1);
        state.score += 1;
        state.combo += 1;
        spawnParticles(e.x, e.y, e.color, 12, 180);
        pushFeedback(e.x, e.y - 16, `+1`, PALETTE.cream);
        updateHud();
        return;
      }
    }
  }

  // Çaycı ateş etme
  function fireMilk() {
    if (state.fireCooldown > 0) return;
    const launcherY = state.height - 98;
    state.projectiles.push({
      x: state.playerX,
      y: launcherY - 22,
      vy: -760,
      r: 7
    });
    spawnParticles(state.playerX, launcherY - 26, PALETTE.cream, 3, 70);
    state.fireCooldown = 0.14;
  }

  // --- GÜNCELLEME FONKSİYONLARI ---

  function updateCayci(dt) {
    const roofY = state.height - 76;
    if (state.pointerDown || state.keys.fire) fireMilk();
    state.fireCooldown = Math.max(0, state.fireCooldown - dt);

    const diff = Math.min(state.elapsed / 50, 1);
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const isBig = Math.random() < 0.22 + diff * 0.18;
      state.entities.push({
        x: rand(44, state.width - 44),
        y: -36,
        vx: rand(-35, 35),
        vy: isBig ? rand(68, 98) + diff * 48 : rand(105, 148) + diff * 95,
        hp: isBig ? 2 : 1,
        maxHp: isBig ? 2 : 1,
        size: isBig ? 28 : 20,
        flap: rand(0, Math.PI * 2),
        kind: isBig ? 'gull' : 'pigeon'
      });
      state.spawnTimer = rand(0.62, 1.08) - diff * 0.42;
      if (state.spawnTimer < 0.28) state.spawnTimer = 0.28;
    }

    // Mermiler
    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.y += p.vy * dt;
      if (p.y < -20) state.projectiles.splice(i, 1);
    }

    // Kuşlar ve çarpışma
    for (let i = state.entities.length - 1; i >= 0; i--) {
      const b = state.entities[i];
      b.flap += dt * 11;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < 30 || b.x > state.width - 30) b.vx *= -1;

      let removed = false;
      for (let pi = state.projectiles.length - 1; pi >= 0; pi--) {
        const p = state.projectiles[pi];
        const dx = p.x - b.x;
        const dy = p.y - b.y;
        const hitR = b.size + p.r + 4;
        if (dx * dx + dy * dy <= hitR * hitR) {
          state.projectiles.splice(pi, 1);
          b.hp -= 1;
          spawnParticles(p.x, p.y, PALETTE.cream, b.hp <= 0 ? 12 : 6, 170);
          if (b.hp <= 0) {
            state.entities.splice(i, 1);
            const pts = b.maxHp === 2 ? 2 : 1;
            state.score += pts;
            pushFeedback(b.x, b.y - 10, `+${pts}`, PALETTE.ochre);
            updateHud();
            removed = true;
          } else {
            b.y -= 10;
          }
          break;
        }
      }
      if (removed) continue;

      if (b.y + b.size * 0.6 >= roofY) {
        state.entities.splice(i, 1);
        spawnParticles(b.x, roofY, PALETTE.brickLight, 10, 150);
        damage('Kuşlar çatıya indi.');
      }
    }
  }

  function updatePena(dt) {
    const playerY = state.height - 82;
    const diff = Math.min(state.elapsed / 55, 1);
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const isHazard = Math.random() < 0.28 + diff * 0.12;
      state.entities.push({
        x: rand(36, state.width - 36),
        y: -34,
        vy: isHazard ? rand(230, 320) + diff * 120 : rand(190, 260) + diff * 110,
        r: isHazard ? 24 : 18,
        hazard: isHazard,
        rot: rand(0, Math.PI * 2),
        vrot: rand(-2.5, 2.5)
      });
      state.spawnTimer = Math.max(0.32, rand(0.55, 0.92) - diff * 0.3);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i];
      e.y += e.vy * dt;
      e.rot += e.vrot * dt;
      const dx = e.x - state.playerX;
      const dy = e.y - playerY;
      if (Math.abs(dx) < e.r + 32 && Math.abs(dy) < e.r + 20) {
        state.entities.splice(i, 1);
        if (e.hazard) {
          spawnParticles(e.x, e.y, PALETTE.brick, 14, 190);
          damage('Hoparlör kafana düştü.');
        } else {
          state.score += 1;
          spawnParticles(e.x, e.y, PALETTE.ochre, 9, 140);
          pushFeedback(e.x, e.y - 14, '+1', PALETTE.ochre);
          updateHud();
        }
        continue;
      }

      if (e.y > state.height + 30) {
        state.entities.splice(i, 1);
        if (!e.hazard) {
          damage('Penayı kaçırdın.');
        }
      }
    }
  }

  function updateSahne(dt) {
    const playerY = state.height - 82;
    const diff = Math.min(state.elapsed / 50, 1);
    state.score = Math.floor(state.elapsed * 10);
    updateHud();

    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const isSpot = Math.random() < 0.32;
      state.entities.push({
        x: rand(30, state.width - 30),
        y: -40,
        vx: isSpot ? 0 : rand(-40, 40),
        vy: rand(260, 380) + diff * 210,
        r: isSpot ? 22 : 18,
        kind: isSpot ? 'spot' : 'flame',
        phase: rand(0, Math.PI * 2)
      });
      state.spawnTimer = Math.max(0.16, rand(0.28, 0.54) - diff * 0.24);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i];
      e.phase += dt * 10;
      e.x += e.vx * dt;
      e.y += e.vy * dt;
      const dx = e.x - state.playerX;
      const dy = e.y - playerY;
      const hitR = e.r + 18;
      if (dx * dx + dy * dy <= hitR * hitR) {
        spawnParticles(state.playerX, playerY, PALETTE.brick, 20, 230);
        triggerFail('Sahne alevine yakalandın.');
        return;
      }
      if (e.y > state.height + 50) state.entities.splice(i, 1);
    }
  }

  function updateBateri(dt) {
    const { hitY } = getDrumLayout();
    const diff = Math.min(state.elapsed / 60, 1);

    for (let i = 0; i < 4; i++) {
      state.laneFlash[i] = Math.max(0, state.laneFlash[i] - dt * 5);
    }

    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const lane = Math.floor(Math.random() * 4);
      state.entities.push({
        lane,
        y: -30,
        vy: 230 + diff * 170
      });
      state.spawnTimer = Math.max(0.32, 0.72 - diff * 0.34);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const n = state.entities[i];
      n.y += n.vy * dt;
      if (n.y > hitY + 62) {
        state.entities.splice(i, 1);
        damage('Vuruşu kaçırdın.');
      }
    }
  }

  function updatePlak(dt) {
    const playerY = state.height - 82;
    const diff = Math.min(state.elapsed / 55, 1);
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const cracked = Math.random() < 0.36;
      state.entities.push({
        x: rand(38, state.width - 38),
        y: -36,
        vy: rand(175, 255) + diff * 120,
        r: 23,
        cracked,
        rot: rand(0, Math.PI * 2)
      });
      state.spawnTimer = Math.max(0.36, rand(0.62, 0.98) - diff * 0.3);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i];
      e.y += e.vy * dt;
      e.rot += dt * (e.cracked ? -1.4 : 2.2);
      const dx = e.x - state.playerX;
      const dy = e.y - playerY;
      if (Math.abs(dx) < e.r + 36 && Math.abs(dy) < e.r + 18) {
        state.entities.splice(i, 1);
        if (e.cracked) {
          spawnParticles(e.x, e.y, PALETTE.brick, 14, 190);
          damage('Çatlak plak aldın.');
        } else {
          state.score += 1;
          spawnParticles(e.x, e.y, PALETTE.ochre, 8, 140);
          pushFeedback(e.x, e.y - 14, '+1', PALETTE.cream);
          updateHud();
        }
        continue;
      }

      if (e.y > state.height + 34) {
        state.entities.splice(i, 1);
        if (!e.cracked) {
          damage('Sağlam plak kırıldı.');
        }
      }
    }
  }

  function updateSolo(dt) {
    const diff = Math.min(state.elapsed / 55, 1);
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0 && state.entities.length < 5) {
      const padX = Math.max(60, state.width * 0.08);
      const life = Math.max(1.05, 2.05 - diff * 0.85);
      const colors = [PALETTE.brick, PALETTE.ochre, PALETTE.paper];
      state.entities.push({
        x: rand(padX, state.width - padX),
        y: rand(110, state.height - 96),
        r: rand(26, 36),
        life,
        maxLife: life,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
      state.spawnTimer = Math.max(0.42, 0.96 - diff * 0.44);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const e = state.entities[i];
      e.life -= dt;
      if (e.life <= 0) {
        state.entities.splice(i, 1);
        damage('Zil zamanında vurulmadı.');
      }
    }
  }

  // --- ÇİZİM FONKSİYONLARI ---

  function drawRoofBackdrop() {
    const w = state.width;
    const h = state.height;
    const roofY = h - 76;

    // Düz risograph gece gökyüzü
    ctx.fillStyle = PALETTE.tealSky;
    ctx.fillRect(0, 0, w, h);

    // Hafif noktalı gökyüzü
    ctx.fillStyle = 'rgba(247, 241, 227, 0.08)';
    for (let gx = 20; gx < w; gx += 48) {
      for (let gy = 24; gy < roofY - 40; gy += 48) {
        ctx.fillRect(gx, gy, 2, 2);
      }
    }

    // Hilal ay
    const moonX = w * 0.8;
    const moonY = Math.min(130, h * 0.2);
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 32, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.tealSky;
    ctx.beginPath();
    ctx.arc(moonX + 12, moonY - 8, 28, 0, Math.PI * 2);
    ctx.fill();

    // Uzak İstanbul silüeti
    ctx.fillStyle = PALETTE.tealDark;
    const step = 92;
    for (let x = 0; x < w + step; x += step) {
      const bh = 42 + ((x * 37) % 68);
      ctx.fillRect(x, roofY - bh, step - 6, bh);
      // Küçük baca
      if ((x / step) % 2 === 0) {
        ctx.fillRect(x + 14, roofY - bh - 18, 12, 18);
      }
      // Sıcak pencere
      if ((x / step) % 3 !== 1) {
        ctx.fillStyle = 'rgba(240, 190, 91, 0.5)';
        ctx.fillRect(x + 18, roofY - bh + 14, 10, 14);
        ctx.fillRect(x + 42, roofY - bh + 14, 10, 14);
        ctx.fillStyle = PALETTE.tealDark;
      }
    }

    // Ön plan çatı kenarı (kiremit)
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(0, roofY - 3, w, 4);
    ctx.fillStyle = PALETTE.roofRed;
    ctx.fillRect(0, roofY, w, h - roofY);

    ctx.fillStyle = 'rgba(28, 25, 22, 0.25)';
    for (let tx = 0; tx < w; tx += 34) {
      ctx.fillRect(tx, roofY + 8, 2, h - roofY);
    }
    ctx.fillStyle = PALETTE.ochre;
    ctx.fillRect(0, roofY + 1, w, 4);
  }

  function drawBird(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    const wingY = Math.sin(b.flap) * (b.size * 0.55);
    const bodyColor = b.kind === 'gull' ? PALETTE.cream : PALETTE.slateBird;

    // Kanatlar
    ctx.strokeStyle = PALETTE.ink;
    ctx.fillStyle = bodyColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-4, 0);
    ctx.quadraticCurveTo(-b.size * 0.9, -wingY - 12, -b.size * 1.45, -wingY);
    ctx.quadraticCurveTo(-b.size * 0.65, 8, -4, 4);
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.quadraticCurveTo(b.size * 0.9, -wingY - 12, b.size * 1.45, -wingY);
    ctx.quadraticCurveTo(b.size * 0.65, 8, 4, 4);
    ctx.fill();
    ctx.stroke();

    // Gövde
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.ellipse(0, 2, b.size * 0.62, b.size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Gaga
    ctx.fillStyle = PALETTE.ochre;
    ctx.beginPath();
    ctx.moveTo(-5, b.size * 0.25);
    ctx.lineTo(5, b.size * 0.25);
    ctx.lineTo(0, b.size * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gözler
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(-5, -2, 2.2, 0, Math.PI * 2);
    ctx.arc(5, -2, 2.2, 0, Math.PI * 2);
    ctx.fill();

    // İri martı can göstergesi
    if (b.maxHp > 1 && b.hp > 0) {
      ctx.fillStyle = b.hp === 2 ? PALETTE.ochre : PALETTE.brick;
      ctx.fillRect(-14, -b.size - 10, 28 * (b.hp / b.maxHp), 5);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-14, -b.size - 10, 28, 5);
    }

    ctx.restore();
  }

  function drawMilkLauncher(x, y) {
    ctx.save();
    ctx.translate(x, y);

    // Ahşap taban
    ctx.fillStyle = '#b47b3d';
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;
    ctx.fillRect(-26, 8, 52, 12);
    ctx.strokeRect(-26, 8, 52, 12);

    // Süt şişesi
    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.roundRect(-12, -26, 24, 34, 6);
    ctx.fill();
    ctx.stroke();

    // Boyun
    ctx.fillRect(-7, -36, 14, 12);
    ctx.strokeRect(-7, -36, 14, 12);

    // Etiket bandı
    ctx.fillStyle = PALETTE.brick;
    ctx.fillRect(-12, -10, 24, 10);
    ctx.strokeRect(-12, -10, 24, 10);

    // Süt kapağı
    ctx.fillStyle = PALETTE.ochre;
    ctx.fillRect(-9, -40, 18, 6);
    ctx.strokeRect(-9, -40, 18, 6);

    ctx.restore();
  }

  function drawStageBackdrop() {
    const w = state.width;
    const h = state.height;
    ctx.fillStyle = '#1b1a17';
    ctx.fillRect(0, 0, w, h);

    // Sahne spot konileri
    ctx.fillStyle = 'rgba(217, 161, 52, 0.08)';
    ctx.beginPath();
    ctx.moveTo(w * 0.18, 0);
    ctx.lineTo(w * 0.02, h);
    ctx.lineTo(w * 0.34, h);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(w * 0.82, 0);
    ctx.lineTo(w * 0.66, h);
    ctx.lineTo(w * 0.98, h);
    ctx.closePath();
    ctx.fill();

    // Zemin çizgisi
    ctx.fillStyle = PALETTE.brick;
    ctx.fillRect(0, h - 54, w, 4);
    ctx.fillStyle = '#282520';
    ctx.fillRect(0, h - 50, w, 50);
  }

  function drawGuitarPlayer(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;

    // Kasa / toplayıcı gitar gövdesi
    ctx.fillStyle = PALETTE.ochre;
    ctx.beginPath();
    ctx.roundRect(-34, -12, 68, 24, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = PALETTE.cream;
    ctx.fillRect(-20, -6, 40, 12);
    ctx.strokeRect(-20, -6, 40, 12);

    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(-8, 0, 3, 0, Math.PI * 2);
    ctx.arc(8, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawPick(x, y, r, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = PALETTE.ochre;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, r);
    ctx.bezierCurveTo(-r * 1.15, 0, -r * 0.9, -r, 0, -r);
    ctx.bezierCurveTo(r * 0.9, -r, r * 1.15, 0, 0, r);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawSpeaker(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = PALETTE.brick;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.strokeRect(-r, -r, r * 2, r * 2);

    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(0, 2, r * 0.56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.paperDark;
    ctx.beginPath();
    ctx.arc(0, 2, r * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawVinyl(e) {
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.rotate(e.rot);
    ctx.fillStyle = PALETTE.ink;
    ctx.beginPath();
    ctx.arc(0, 0, e.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(247, 241, 227, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, e.r * 0.72, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = e.cracked ? PALETTE.brick : PALETTE.ochre;
    ctx.beginPath();
    ctx.arc(0, 0, e.r * 0.36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PALETTE.cream;
    ctx.beginPath();
    ctx.arc(0, 0, 3, 0, Math.PI * 2);
    ctx.fill();

    if (e.cracked) {
      ctx.strokeStyle = PALETTE.cream;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-e.r * 0.85, -e.r * 0.3);
      ctx.lineTo(-4, 0);
      ctx.lineTo(4, -5);
      ctx.lineTo(e.r * 0.85, e.r * 0.4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function render() {
    ctx.save();
    if (state.shake > 0) {
      const mag = state.shake * 22;
      ctx.translate(rand(-mag, mag), rand(-mag, mag));
    }

    const id = state.mode.id;

    if (id === 'cayci') {
      drawRoofBackdrop();
      // Süt mermileri
      state.projectiles.forEach((p) => {
        ctx.fillStyle = PALETTE.cream;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r * 0.8, p.r * 1.3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      state.entities.forEach(drawBird);
      drawMilkLauncher(state.playerX, state.height - 96);
    } else if (id === 'pena') {
      drawStageBackdrop();
      state.entities.forEach((e) => {
        if (e.hazard) drawSpeaker(e.x, e.y, e.r);
        else drawPick(e.x, e.y, e.r, e.rot);
      });
      drawGuitarPlayer(state.playerX, state.height - 82);
    } else if (id === 'sahne') {
      drawStageBackdrop();
      state.entities.forEach((e) => {
        ctx.save();
        ctx.translate(e.x, e.y);
        if (e.kind === 'flame') {
          const wob = Math.sin(e.phase) * 4;
          ctx.fillStyle = PALETTE.brick;
          ctx.strokeStyle = PALETTE.ink;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, -e.r - 8 + wob);
          ctx.quadraticCurveTo(e.r + 4, 0, 0, e.r);
          ctx.quadraticCurveTo(-e.r - 4, 0, 0, -e.r - 8 + wob);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = PALETTE.ochre;
          ctx.beginPath();
          ctx.arc(0, 4, e.r * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = PALETTE.paper;
          ctx.strokeStyle = PALETTE.ink;
          ctx.lineWidth = 2.5;
          ctx.fillRect(-e.r, -e.r * 0.65, e.r * 2, e.r * 1.3);
          ctx.strokeRect(-e.r, -e.r * 0.65, e.r * 2, e.r * 1.3);
        }
        ctx.restore();
      });
      // Kaçan oyuncu
      ctx.save();
      ctx.translate(state.playerX, state.height - 82);
      ctx.fillStyle = PALETTE.teal;
      ctx.strokeStyle = PALETTE.paper;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE.ochre;
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (id === 'bateri') {
      const { laneCount, totalW, laneW, startX, hitY } = getDrumLayout();
      const labels = ['A', 'S', 'D', 'F'];
      const laneColors = [PALETTE.brick, PALETTE.ochre, PALETTE.teal, PALETTE.brickLight];

      ctx.fillStyle = PALETTE.paperDark;
      ctx.fillRect(0, 0, state.width, state.height);

      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(startX - 4, 0, totalW + 8, state.height);

      for (let i = 0; i < laneCount; i++) {
        const lx = startX + i * laneW;
        ctx.fillStyle = state.laneFlash[i] > 0 ? '#3a342c' : '#24211d';
        ctx.fillRect(lx + 2, 0, laneW - 4, state.height);

        // Vuruş hedefi
        ctx.strokeStyle = laneColors[i];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(lx + laneW / 2, hitY, 26, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = PALETTE.paper;
        ctx.font = '700 18px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(labels[i], lx + laneW / 2, hitY);
      }

      // Vuruş çizgisi
      ctx.fillStyle = 'rgba(247, 241, 227, 0.25)';
      ctx.fillRect(startX, hitY - 1, totalW, 2);

      // İnen notalar
      state.entities.forEach((n) => {
        const cx = startX + n.lane * laneW + laneW / 2;
        ctx.fillStyle = laneColors[n.lane];
        ctx.strokeStyle = PALETTE.cream;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx, n.y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    } else if (id === 'plak') {
      ctx.fillStyle = PALETTE.tealDark;
      ctx.fillRect(0, 0, state.width, state.height);
      ctx.fillStyle = PALETTE.paperDark;
      ctx.fillRect(0, state.height - 54, state.width, 54);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(0, state.height - 56, state.width, 3);

      state.entities.forEach(drawVinyl);

      // Plak kasası
      ctx.save();
      ctx.translate(state.playerX, state.height - 82);
      ctx.fillStyle = PALETTE.ochre;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      ctx.fillRect(-38, -14, 76, 28);
      ctx.strokeRect(-38, -14, 76, 28);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(-16, -6, 32, 6);
      ctx.restore();
    } else if (id === 'solo') {
      ctx.fillStyle = '#223b40';
      ctx.fillRect(0, 0, state.width, state.height);

      // Hafif çizgi doku
      ctx.strokeStyle = 'rgba(247, 241, 227, 0.06)';
      ctx.lineWidth = 1;
      for (let y = 80; y < state.height; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(state.width, y);
        ctx.stroke();
      }

      state.entities.forEach((e) => {
        const ratio = Math.max(0, e.life / e.maxLife);
        ctx.save();
        ctx.translate(e.x, e.y);

        // Kalan süre halkası
        ctx.strokeStyle = PALETTE.cream;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, e.r + 7, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio);
        ctx.stroke();

        // Zil
        ctx.fillStyle = e.color;
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, e.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = PALETTE.ink;
        ctx.beginPath();
        ctx.arc(0, 0, e.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    } else if (id === 'ankara') {
      if (ankaraSim) ankaraSim.render(ctx);
      else drawAnkara();
    }

    // Parçacıklar
    state.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    });
    ctx.globalAlpha = 1;

    // Kısa puan geri bildirimleri
    ctx.font = '700 18px "IBM Plex Mono", monospace';
    ctx.textAlign = 'center';
    state.feedbacks.forEach((f) => {
      ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
    });
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  // --- ANKARA GECESİ SİMÜLASYONU ---

  function fireLegMilk() {
    if (state.fireCooldown > 0) return;
    const baseY = state.height - 102;
    const spawnX = state.playerX;
    const spawnY = baseY + 6;
    state.projectiles.push({
      x: spawnX,
      y: spawnY,
      vx: rand(-24, 24),
      vy: -780,
      r: 9
    });
    spawnParticles(spawnX, spawnY, PALETTE.cream, 4, 95);
    state.fireCooldown = 0.12;
  }

  function updateAnkara(dt) {
    const a = state.ankara;
    a.walkCycle += dt * (state.keys.left || state.keys.right || state.pointerDown ? 10 : 3);
    if (a.bannerTimer > 0) a.bannerTimer = Math.max(0, a.bannerTimer - dt);

    if (a.phase === 'terrace') {
      const floorY = state.height - 92;
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        const isMilk = Math.random() < 0.42;
        state.entities.push({
          x: rand(44, state.width - 44),
          y: -30,
          vy: rand(145, 225),
          r: 18,
          kind: isMilk ? 'milk' : 'note',
          sway: rand(0, Math.PI * 2)
        });
        state.spawnTimer = rand(0.42, 0.78);
      }

      for (let i = state.entities.length - 1; i >= 0; i--) {
        const e = state.entities[i];
        e.sway += dt * 4;
        e.x += Math.sin(e.sway) * 28 * dt;
        e.y += e.vy * dt;

        if (Math.abs(e.x - state.playerX) < 42 && Math.abs(e.y - (floorY - 26)) < 48) {
          state.entities.splice(i, 1);
          if (e.kind === 'milk') {
            a.vibe += 22;
            state.score += 15;
            spawnParticles(e.x, e.y, PALETTE.cream, 10, 150);
            pushFeedback(e.x, e.y - 16, 'SÜT +22%', PALETTE.cream);
          } else {
            a.vibe += 14;
            state.score += 10;
            spawnParticles(e.x, e.y, PALETTE.ochre, 9, 140);
            pushFeedback(e.x, e.y - 16, 'RİFF +14%', PALETTE.ochre);
          }
          updateHud();
          if (a.vibe >= 100) {
            a.phase = 'climb';
            a.climb = 0;
            a.banner = '2. Dönüş yolu — Çatıya tırman!';
            a.bannerTimer = 2.6;
            state.entities = [];
            state.projectiles = [];
            state.spawnTimer = 0.2;
            updateHud();
            return;
          }
          continue;
        }

        if (e.y > state.height + 30) state.entities.splice(i, 1);
      }
      return;
    }

    if (a.phase === 'climb') {
      const boost = state.pointerDown || state.keys.fire ? 24 : 0;
      a.climb += (26 + boost) * dt;
      updateHud();

      if (a.climb >= 100) {
        a.phase = 'roof';
        a.climb = 100;
        a.banner = '3. Çatı Savunması — Bacak arasından süt at!';
        a.bannerTimer = 3.0;
        state.entities = [];
        state.projectiles = [];
        state.spawnTimer = 0.35;
        state.lives = 3;
        state.maxLives = 3;
        updateHud();
      }
      return;
    }

    // phase === 'roof'
    const roofY = state.height - 76;
    if (state.pointerDown || state.keys.fire) fireLegMilk();
    state.fireCooldown = Math.max(0, state.fireCooldown - dt);

    const diff = Math.min(state.elapsed / 65, 1);
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      const isBig = Math.random() < 0.24 + diff * 0.2;
      state.entities.push({
        x: rand(44, state.width - 44),
        y: -36,
        vx: rand(-38, 38),
        vy: isBig ? rand(72, 102) + diff * 50 : rand(110, 152) + diff * 95,
        hp: isBig ? 2 : 1,
        maxHp: isBig ? 2 : 1,
        size: isBig ? 28 : 20,
        flap: rand(0, Math.PI * 2),
        kind: isBig ? 'gull' : 'pigeon'
      });
      state.spawnTimer = Math.max(0.28, rand(0.6, 1.05) - diff * 0.42);
    }

    for (let i = state.projectiles.length - 1; i >= 0; i--) {
      const p = state.projectiles[i];
      p.x += (p.vx || 0) * dt;
      p.y += p.vy * dt;
      if (p.y < -24) state.projectiles.splice(i, 1);
    }

    for (let i = state.entities.length - 1; i >= 0; i--) {
      const b = state.entities[i];
      b.flap += dt * 11;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < 30 || b.x > state.width - 30) b.vx *= -1;

      let removed = false;
      for (let pi = state.projectiles.length - 1; pi >= 0; pi--) {
        const p = state.projectiles[pi];
        const dx = p.x - b.x;
        const dy = p.y - b.y;
        const hitR = b.size + p.r + 6;
        if (dx * dx + dy * dy <= hitR * hitR) {
          state.projectiles.splice(pi, 1);
          b.hp -= 1;
          spawnParticles(p.x, p.y, PALETTE.cream, b.hp <= 0 ? 14 : 6, 180);
          if (b.hp <= 0) {
            state.entities.splice(i, 1);
            const pts = b.maxHp === 2 ? 25 : 10;
            state.score += pts;
            pushFeedback(b.x, b.y - 10, `+${pts}`, PALETTE.ochre);
            updateHud();
            removed = true;
          } else {
            b.y -= 10;
          }
          break;
        }
      }
      if (removed) continue;

      if (b.y + b.size * 0.6 >= roofY) {
        state.entities.splice(i, 1);
        spawnParticles(b.x, roofY, PALETTE.brickLight, 10, 150);
        damage('Ankara çatısını kuşlar bastı!');
      }
    }
  }

  function drawAtakule(x, baseY, scale = 1) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    ctx.fillStyle = PALETTE.tealDark;
    // Gövde
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.lineTo(-7, -110);
    ctx.lineTo(7, -110);
    ctx.lineTo(12, 0);
    ctx.closePath();
    ctx.fill();
    // Dönen kubbe
    ctx.beginPath();
    ctx.ellipse(0, -118, 22, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(240, 190, 91, 0.72)';
    ctx.fillRect(-15, -121, 30, 4);
    // Anten
    ctx.fillStyle = PALETTE.tealDark;
    ctx.fillRect(-1.5, -148, 3, 22);
    ctx.fillStyle = PALETTE.brickLight;
    ctx.beginPath();
    ctx.arc(0, -150, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawGuitaristCharacter(x, y, mode) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;

    const bob = mode === 'terrace' ? Math.sin(state.ankara.walkCycle) * 3 : 0;

    if (mode === 'roof') {
      // Geniş bacak açılı savunma duruşu
      ctx.fillStyle = '#2d3436';
      // Sol bacak
      ctx.beginPath();
      ctx.moveTo(-12, -16);
      ctx.lineTo(-28, 22);
      ctx.lineTo(-14, 24);
      ctx.lineTo(-4, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Sağ bacak
      ctx.beginPath();
      ctx.moveTo(12, -16);
      ctx.lineTo(28, 22);
      ctx.lineTo(14, 24);
      ctx.lineTo(4, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Bacak arası süt çıkış ağzı efekti
      if (state.pointerDown || state.keys.fire) {
        ctx.fillStyle = PALETTE.cream;
        ctx.beginPath();
        ctx.arc(0, 6, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      // Normal yürüyüş / tırmanış bacakları
      const step = Math.sin(state.ankara.walkCycle) * (mode === 'climb' ? 7 : 6);
      ctx.fillStyle = '#2d3436';
      ctx.fillRect(-10, -12 + step * 0.4, 8, 28);
      ctx.strokeRect(-10, -12 + step * 0.4, 8, 28);
      ctx.fillRect(2, -12 - step * 0.4, 8, 28);
      ctx.strokeRect(2, -12 - step * 0.4, 8, 28);
    }

    // Gövde (deri ceket havası)
    ctx.fillStyle = '#262320';
    ctx.beginPath();
    ctx.roundRect(-16, -48 + bob, 32, 36, 6);
    ctx.fill();
    ctx.stroke();

    // Kırmızı tişört yaka
    ctx.fillStyle = PALETTE.brick;
    ctx.fillRect(-6, -46 + bob, 12, 16);

    // Kafa
    ctx.fillStyle = '#f2c9a0';
    ctx.beginPath();
    ctx.arc(0, -61 + bob, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Uzun rockçı saç
    ctx.fillStyle = '#1c1916';
    ctx.beginPath();
    ctx.arc(0, -64 + bob, 13, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-14, -64 + bob, 5, 16);
    ctx.fillRect(9, -64 + bob, 5, 16);

    // Gözlük
    ctx.fillStyle = PALETTE.ink;
    ctx.fillRect(-9, -64 + bob, 7, 4);
    ctx.fillRect(2, -64 + bob, 7, 4);

    // Gitar (göğüste çapraz)
    ctx.save();
    ctx.translate(2, -30 + bob);
    ctx.rotate(-0.48);
    ctx.fillStyle = PALETTE.ochre;
    ctx.beginPath();
    ctx.ellipse(-6, 0, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#704923';
    ctx.fillRect(4, -2.5, 24, 5);
    ctx.strokeRect(4, -2.5, 24, 5);
    ctx.restore();

    ctx.restore();
  }

  function drawAnkaraBanner() {
    const a = state.ankara;
    if (a.bannerTimer <= 0 || !a.banner) return;
    ctx.save();
    const alpha = Math.min(1, a.bannerTimer);
    ctx.globalAlpha = alpha;
    ctx.font = '700 18px "IBM Plex Mono", monospace';
    const textW = ctx.measureText(a.banner).width;
    const boxW = Math.min(state.width - 32, textW + 40);
    const boxX = (state.width - boxW) / 2;
    const boxY = 76;
    ctx.fillStyle = PALETTE.paper;
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2.5;
    ctx.fillRect(boxX, boxY, boxW, 40);
    ctx.strokeRect(boxX, boxY, boxW, 40);
    ctx.fillStyle = PALETTE.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(a.banner, state.width / 2, boxY + 20);
    ctx.restore();
  }

  function drawAnkara() {
    const w = state.width;
    const h = state.height;
    const a = state.ankara;

    if (a.phase === 'terrace') {
      const floorY = h - 76;
      // Ankara akşam gökyüzü
      ctx.fillStyle = PALETTE.tealSky;
      ctx.fillRect(0, 0, w, h);

      // Uzak tepeler & Atakule
      drawAtakule(w * 0.78, floorY - 36, Math.min(1.15, Math.max(0.75, h / 650)));

      // Binalar
      ctx.fillStyle = PALETTE.tealDark;
      for (let x = 0; x < w + 80; x += 84) {
        const bh = 38 + ((x * 29) % 72);
        ctx.fillRect(x, floorY - 36 - bh, 76, bh + 36);
        if ((x / 84) % 2 === 0) {
          ctx.fillStyle = 'rgba(240, 190, 91, 0.45)';
          ctx.fillRect(x + 14, floorY - 26 - bh, 10, 12);
          ctx.fillRect(x + 38, floorY - 26 - bh, 10, 12);
          ctx.fillStyle = PALETTE.tealDark;
        }
      }

      // Teras ampul dizisi
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 118);
      ctx.quadraticCurveTo(w / 2, 168, w, 118);
      ctx.stroke();
      for (let i = 1; i < 10; i++) {
        const t = i / 10;
        const bx = w * t;
        const by = (1 - t) * (1 - t) * 118 + 2 * (1 - t) * t * 168 + t * t * 118;
        ctx.fillStyle = i % 2 === 0 ? PALETTE.ochre : PALETTE.cream;
        ctx.beginPath();
        ctx.arc(bx, by + 4, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Teras korkuluk & ahşap zemin
      ctx.fillStyle = PALETTE.paperDark;
      ctx.fillRect(0, floorY - 40, w, 6);
      ctx.fillStyle = '#8b5e3c';
      ctx.fillRect(0, floorY, w, h - floorY);
      ctx.fillStyle = PALETTE.ink;
      ctx.fillRect(0, floorY - 2, w, 3);

      // Düşen notalar & süt şişeleri
      state.entities.forEach((e) => {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.strokeStyle = PALETTE.ink;
        ctx.lineWidth = 2;
        if (e.kind === 'milk') {
          ctx.fillStyle = PALETTE.cream;
          ctx.beginPath();
          ctx.roundRect(-10, -14, 20, 28, 4);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = PALETTE.brick;
          ctx.fillRect(-10, -4, 20, 8);
          ctx.fillStyle = PALETTE.ochre;
          ctx.fillRect(-7, -20, 14, 6);
          ctx.strokeRect(-7, -20, 14, 6);
        } else {
          ctx.fillStyle = PALETTE.ochre;
          ctx.beginPath();
          ctx.ellipse(-4, 6, 9, 7, -0.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = PALETTE.ink;
          ctx.fillRect(3, -18, 3, 24);
          ctx.fillRect(3, -18, 12, 5);
        }
        ctx.restore();
      });

      drawGuitaristCharacter(state.playerX, floorY - 24, 'terrace');
      drawAnkaraBanner();
      return;
    }

    if (a.phase === 'climb') {
      ctx.fillStyle = PALETTE.tealSky;
      ctx.fillRect(0, 0, w, h);

      // Tuğla duvar ve merdiven
      const wallW = Math.min(340, w - 60);
      const wallX = (w - wallW) / 2;
      ctx.fillStyle = PALETTE.roofRed;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 3;
      ctx.fillRect(wallX, 0, wallW, h);
      ctx.strokeRect(wallX, 0, wallW, h);

      // Hareket eden merdiven basamakları
      const ladderX = w / 2 - 42;
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(ladderX, 0, 8, h);
      ctx.fillRect(ladderX + 76, 0, 8, h);
      const offset = (a.climb * 12) % 44;
      for (let y = offset; y < h; y += 44) {
        ctx.fillRect(ladderX, y, 84, 7);
        ctx.strokeRect(ladderX, y, 84, 7);
      }

      // Çatı kapağı üstte
      if (a.climb > 72) {
        ctx.fillStyle = PALETTE.ink;
        ctx.fillRect(wallX - 18, 0, wallW + 36, 26);
      }

      const climberY = h - 90 - (a.climb / 100) * (h - 210);
      drawGuitaristCharacter(w / 2, climberY, 'climb');

      // İlerleme çubuğu
      const barW = Math.min(360, w - 60);
      const barX = (w - barW) / 2;
      ctx.fillStyle = PALETTE.paperDark;
      ctx.fillRect(barX, h - 52, barW, 18);
      ctx.fillStyle = PALETTE.ochre;
      ctx.fillRect(barX, h - 52, barW * (a.climb / 100), 18);
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(barX, h - 52, barW, 18);

      drawAnkaraBanner();
      return;
    }

    // phase === 'roof'
    drawRoofBackdrop();
    drawAtakule(w * 0.16, h - 76, 0.85);

    // Bacak arasından çıkan süt atışları
    state.projectiles.forEach((p) => {
      ctx.fillStyle = PALETTE.cream;
      ctx.strokeStyle = PALETTE.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.r * 0.78, p.r * 1.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    state.entities.forEach(drawBird);
    drawGuitaristCharacter(state.playerX, h - 98, 'roof');
    drawAnkaraBanner();
  }

  function loop(now) {
    if (!state.active) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - state.lastTime) / 1000));
    state.lastTime = now;
    state.elapsed += dt;
    state.shake = Math.max(0, state.shake - dt);

    // Klavye hareketi
    const moveSpeed = 540;
    if (state.keys.left) state.playerX -= moveSpeed * dt;
    if (state.keys.right) state.playerX += moveSpeed * dt;
    state.playerX = clamp(state.playerX, 34, state.width - 34);

    // Mod güncelleme
    switch (state.mode.id) {
      case 'cayci':
        updateCayci(dt);
        break;
      case 'ankara':
        if (ankaraSim) ankaraSim.update(dt);
        else updateAnkara(dt);
        break;
      case 'pena':
        updatePena(dt);
        break;
      case 'sahne':
        updateSahne(dt);
        break;
      case 'bateri':
        updateBateri(dt);
        break;
      case 'plak':
        updatePlak(dt);
        break;
      case 'solo':
        updateSolo(dt);
        break;
    }

    if (!state.active) return;

    // Parçacıkları ve yazıları ilerlet
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= dt;
      p.vy += 420 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.life <= 0) state.particles.splice(i, 1);
    }

    for (let i = state.feedbacks.length - 1; i >= 0; i--) {
      const f = state.feedbacks[i];
      f.life -= dt;
      f.y -= 42 * dt;
      if (f.life <= 0) state.feedbacks.splice(i, 1);
    }

    render();
    state.rafId = requestAnimationFrame(loop);
  }

  // --- GİRDİLER ---

  function pointerCoords(e) {
    const rect = dom.canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  dom.canvas.addEventListener('pointerdown', (e) => {
    if (!state.active) return;
    const { x, y } = pointerCoords(e);
    state.pointerDown = true;
    state.playerX = clamp(x, 34, state.width - 34);

    if (state.mode.id === 'ankara' && ankaraSim) {
      ankaraSim.onPointerDown(x, y);
      return;
    }

    if (state.mode.id === 'bateri') {
      const { laneCount, laneW, startX } = getDrumLayout();
      const lane = Math.floor((x - startX) / laneW);
      if (lane >= 0 && lane < laneCount) hitDrumLane(lane);
    } else if (state.mode.id === 'solo') {
      hitSoloTarget(x, y);
    } else if (state.mode.id === 'cayci') {
      fireMilk();
    } else if (state.mode.id === 'ankara' && state.ankara.phase === 'roof') {
      fireLegMilk();
    }
  });

  dom.canvas.addEventListener('pointermove', (e) => {
    if (!state.active) return;
    const { x } = pointerCoords(e);
    state.playerX = clamp(x, 34, state.width - 34);
    if (state.mode.id === 'ankara' && ankaraSim) {
      ankaraSim.onPointerMove(x);
    }
  });

  window.addEventListener('pointerup', () => {
    state.pointerDown = false;
    if (state.active && state.mode && state.mode.id === 'ankara' && ankaraSim) {
      ankaraSim.onPointerUp();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (dom.adminOverlay.classList.contains('active')) {
        closeAdmin();
      } else if (state.active) {
        exitToMenu();
      }
      return;
    }

    if (!state.active) return;
    const k = e.key.toLowerCase();

    if (state.mode.id === 'ankara' && ankaraSim) {
      if ([' ', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault();
      }
      if (!e.repeat || ['a', 'd', 'arrowleft', 'arrowright', 'w', 's', 'arrowup', 'arrowdown', ' '].includes(k)) {
        ankaraSim.setKey(e.key, true);
      }
      return;
    }

    if (state.mode.id === 'bateri') {
      const map = { a: 0, s: 1, d: 2, f: 3 };
      if (k in map && !e.repeat) {
        hitDrumLane(map[k]);
      }
      return;
    }

    if (e.key === 'ArrowLeft' || k === 'a') state.keys.left = true;
    if (e.key === 'ArrowRight' || k === 'd') state.keys.right = true;
    if (e.key === ' ' || e.key === 'ArrowUp' || k === 'w') {
      e.preventDefault();
      state.keys.fire = true;
    }
  });

  window.addEventListener('keyup', (e) => {
    if (state.active && state.mode && state.mode.id === 'ankara' && ankaraSim) {
      ankaraSim.setKey(e.key, false);
      return;
    }
    const k = e.key.toLowerCase();
    if (e.key === 'ArrowLeft' || k === 'a') state.keys.left = false;
    if (e.key === 'ArrowRight' || k === 'd') state.keys.right = false;
    if (e.key === ' ' || e.key === 'ArrowUp' || k === 'w') state.keys.fire = false;
  });

  window.addEventListener('resize', () => {
    if (state.active) resize();
  });

  // --- YÖNETİCİ PANELİ ---

  let adminUnlocked = false;

  function openAdmin() {
    dom.adminError.textContent = '';
    dom.adminPassInput.value = '';
    dom.adminLoginView.hidden = adminUnlocked;
    dom.adminPanelView.hidden = !adminUnlocked;
    dom.adminOverlay.classList.add('active');
    if (!adminUnlocked) {
      setTimeout(() => dom.adminPassInput.focus(), 40);
    }
  }

  function closeAdmin() {
    dom.adminOverlay.classList.remove('active');
  }

  function syncGodModeBtn() {
    dom.godModeBtn.textContent = `Ölümsüzlük: ${state.godMode ? 'Açık' : 'Kapalı'}`;
    dom.godModeBtn.classList.toggle('btn-dark', state.godMode);
  }

  dom.adminOpenBtn.addEventListener('click', openAdmin);
  dom.adminCloseBtn.addEventListener('click', closeAdmin);
  dom.adminOverlay.addEventListener('click', (e) => {
    if (e.target === dom.adminOverlay) closeAdmin();
  });

  dom.adminForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (dom.adminPassInput.value === ADMIN_PASS) {
      adminUnlocked = true;
      dom.adminLoginView.hidden = true;
      dom.adminPanelView.hidden = false;
      dom.adminError.textContent = '';
    } else {
      dom.adminError.textContent = 'Şifre yanlış.';
    }
  });

  dom.godModeBtn.addEventListener('click', () => {
    state.godMode = !state.godMode;
    syncGodModeBtn();
    updateHud();
  });

  dom.addScoreBtn.addEventListener('click', () => {
    if (!state.active) return;
    state.score += 1000;
    updateHud();
  });

  dom.clearScreenBtn.addEventListener('click', () => {
    state.entities = [];
    state.projectiles = [];
  });

  dom.adminResetScoresBtn.addEventListener('click', () => {
    try {
      localStorage.removeItem(HIGH_SCORE_KEY);
    } catch {
      // yoksay
    }
    renderMenu();
    closeAdmin();
  });

  // --- DİĞER OLAYLAR ---

  dom.playCayciBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startGame('cayci');
  });
  dom.cayciHeroCard.addEventListener('click', () => startGame('cayci'));
  dom.musicBtn.addEventListener('click', toggleMusic);
  dom.hudMusicBtn.addEventListener('click', toggleMusic);
  dom.exitBtn.addEventListener('click', exitToMenu);

  dom.retryBtn.addEventListener('click', () => {
    if (state.mode) startGame(state.mode.id);
    else exitToMenu();
  });

  dom.menuBtn.addEventListener('click', exitToMenu);
  dom.videoOverlay.addEventListener('click', (e) => {
    if (e.target === dom.videoOverlay) exitToMenu();
  });

  // İlk açılış
  syncMusicButtons();
  syncGodModeBtn();
  renderMenu();
})();
