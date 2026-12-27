(() => {
  'use strict';

  const P = {
    ink: '#1c1916',
    paper: '#f7f1e3',
    paperDark: '#e2d4ba',
    cream: '#fcf8ef',
    brick: '#d34e2a',
    brickDark: '#9e381c',
    brickLight: '#e46a45',
    teal: '#284e54',
    tealDark: '#1b3539',
    tealSky: '#213f45',
    nightSky: '#15272b',
    ochre: '#d9a134',
    windowGlow: '#f0be5b',
    asphalt: '#2f2d2a',
    sidewalk: '#bdb09a',
    wood: '#7d5434',
    woodDark: '#593a22',
    slateBird: '#6a7d84',
    roofRed: '#a8442a'
  };

  // Web Audio basit gitar akor sentezleyici (MP3 kapalıyken de gitar hissi verir)
  let audioCtx = null;
  function playGuitarChord(idx) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const chords = [
        [164.81, 246.94, 329.63], // Em
        [196.0, 246.94, 293.66],  // G
        [220.0, 329.63, 440.0],   // A
        [146.83, 220.0, 293.66]   // D
      ];
      const freqs = chords[idx % chords.length];
      const now = audioCtx.currentTime;
      freqs.forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = i === 0 ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(f, now + i * 0.025);
        gain.gain.setValueAtTime(0.001, now + i * 0.025);
        gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.025 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.025 + 0.42);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.025);
        osc.stop(now + i * 0.025 + 0.46);
      });
    } catch {
      // Ses kapalıysa sessiz geç
    }
  }

  function playMetroChime() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      [523.25, 659.25].forEach((f, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + i * 0.22);
        gain.gain.setValueAtTime(0.001, now + i * 0.22);
        gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.22 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.22 + 0.45);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + i * 0.22);
        osc.stop(now + i * 0.22 + 0.48);
      });
    } catch {
      // yoksay
    }
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function createSim(callbacks) {
    // callbacks: { getSize(), addScore(n), getScore(), getLives(), damage(msg), isGod(), triggerFail(msg), updateHud(extra) }
    const sim = {
      scene: 'kizilay', // 'kizilay' | 'apartment' | 'terrace' | 'ankaray' | 'ride' | 'maltepe' | 'roof'
      worldW: 2200,
      camX: 0,
      px: 220,
      facing: 1,
      walkCycle: 0,
      floor: 0, // Barlar apartmanı katı: 0=Zemin, 1=1.Kat, 2=2.Kat, 3=Teras Çıkışı
      terraceDone: false,
      barVibe: 0,
      drinks: 0,
      milk: 100,
      riffsPlayed: 0,
      stageActive: false,
      chordCooldown: 0,
      rideProgress: 0,
      trainX: -360,
      trainState: 'arriving', // 'arriving' | 'boarding'
      climbProgress: 0,
      inHomeLadder: false,
      fireCooldown: 0,
      spawnTimer: 0.4,
      elapsed: 0,
      birds: [],
      shots: [],
      particles: [],
      floatTexts: [],
      npcs: [],
      toast: '',
      toastTimer: 0,
      prompt: null, // { label, action, x, y }
      keys: { left: false, right: false, up: false, down: false, fire: false },
      pointerDown: false,
      pointerX: 0,
      dialogue: '',
      dialogueTimer: 0,
      activeChordIdx: 0,
      lastFloorTalk: -1
    };

    function showToast(msg, dur = 3.2) {
      sim.toast = msg;
      sim.toastTimer = dur;
    }

    function showDialogue(msg, dur = 2.8) {
      sim.dialogue = msg;
      sim.dialogueTimer = dur;
    }

    function burst(x, y, color, count = 8, speed = 150) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const mag = rand(speed * 0.35, speed);
        sim.particles.push({
          x,
          y,
          vx: Math.cos(ang) * mag,
          vy: Math.sin(ang) * mag - rand(15, 70),
          size: rand(3, 6),
          color,
          life: rand(0.28, 0.55),
          maxLife: 0.55
        });
      }
    }

    function popText(x, y, text, color = P.ochre) {
      sim.floatTexts.push({ x, y, text, color, life: 0.85, maxLife: 0.85 });
    }

    function seedStreetNPCs(count, maxW, seedOffset = 0) {
      const list = [];
      const coats = ['#5c3d2e', '#354f52', '#7a4430', '#4a4e69', '#8a6b32'];
      for (let i = 0; i < count; i++) {
        list.push({
          x: 180 + ((i * 230 + seedOffset) % (maxW - 320)),
          vx: (i % 2 === 0 ? 1 : -1) * rand(28, 52),
          color: coats[i % coats.length],
          phase: rand(0, Math.PI * 2)
        });
      }
      return list;
    }

    function enterScene(name, startX = null) {
      sim.scene = name;
      sim.birds = [];
      sim.shots = [];
      sim.prompt = null;
      sim.stageActive = false;
      sim.inHomeLadder = false;
      sim.dialogue = '';
      sim.dialogueTimer = 0;

      if (name === 'kizilay') {
        sim.worldW = 2200;
        sim.px = startX !== null ? startX : 210;
        sim.npcs = seedStreetNPCs(8, sim.worldW, 40);
        if (!sim.terraceDone) {
          showToast('Kızılay’dasın! Sağdaki Barlar Apartmanı’na gir.');
        } else {
          showToast('Teras bitti! Ankaray Kızılay girişinden Maltepe’ye dön.');
        }
      } else if (name === 'apartment') {
        sim.worldW = 900;
        sim.px = startX !== null ? startX : 190;
        if (startX === null) sim.floor = sim.terraceDone ? 3 : 0;
        sim.npcs = [];
        showToast('Barlar Apartmanı — W/S veya E ile kat çık/in.');
      } else if (name === 'terrace') {
        sim.worldW = 1520;
        sim.px = startX !== null ? startX : 180;
        sim.npcs = [
          { x: 540, color: '#354f52', name: 'Efe', line: 'Abi Kızılay’ın en iyi terası burası.' },
          { x: 660, color: '#7a4430', name: 'Selin', line: 'Süt içmeden çatıya çıkma sakın!' },
          { x: 1090, color: '#5c3d2e', name: 'Bar', line: '' }
        ];
        showToast('Teras Bar! Sahnede gitar çal (1-4 / Boşluk) ve bardan süt al (E).');
      } else if (name === 'ankaray') {
        sim.worldW = 1280;
        sim.px = 220;
        sim.trainX = -560;
        sim.trainState = 'arriving';
        sim.npcs = seedStreetNPCs(3, 1100, 110);
        showToast('Ankaray Kızılay Peronu — Tren geliyor, Maltepe’ye bineceğiz.');
      } else if (name === 'ride') {
        sim.worldW = 1200;
        sim.rideProgress = 0;
        playMetroChime();
        showToast('Ankaray: Kızılay → Maltepe');
      } else if (name === 'maltepe') {
        sim.worldW = 1800;
        sim.px = 210;
        sim.npcs = seedStreetNPCs(4, sim.worldW, 75);
        showToast('Maltepe’desin! Sağdaki apartmana girip çatıya çık.');
      } else if (name === 'roof') {
        sim.worldW = callbacks.getSize().width;
        sim.px = sim.worldW / 2;
        sim.elapsed = 0;
        sim.spawnTimer = 0.45;
        showToast('Çatıdasın! Bacak aralarından süt atarak kuşlardan çatıyı koru!');
      }
      updateHudLabel();
    }

    function updateHudLabel() {
      const names = {
        kizilay: 'Kızılay Sokakları',
        apartment: `Barlar Apt. · ${sim.floor === 3 ? 'Teras Katı' : sim.floor + '. Kat'}`,
        terrace: 'Kızılay Teras Bar',
        ankaray: 'Ankaray · Kızılay',
        ride: 'Ankaray → Maltepe',
        maltepe: 'Maltepe · Eve Dönüş',
        roof: 'Maltepe Çatısı'
      };
      const status =
        sim.scene === 'terrace'
          ? `Keyif: %${Math.min(100, Math.round(sim.barVibe))} · Süt: %${sim.milk}`
          : sim.scene === 'ride'
          ? `Yol: %${Math.round(sim.rideProgress)}`
          : sim.scene === 'roof'
          ? callbacks.isGod()
            ? 'Can: Sınırsız'
            : `Can: ${callbacks.getLives()}/3`
          : sim.terraceDone
          ? 'Hedef: Maltepe Çatı'
          : 'Hedef: Teras Bar';
      callbacks.updateHud({
        name: names[sim.scene] || 'Ankara Gecesi',
        status,
        hint: sim.prompt
          ? `[E] / Tıkla: ${sim.prompt.label} · A-D: yürü · Esc: çık`
          : sim.scene === 'roof'
          ? 'A-D / Fare: hareket · Boşluk / Tıkla: bacak arasından süt at · Esc: çık'
          : sim.scene === 'terrace'
          ? 'A-D: yürü · E: etkileşim · Sahnede 1-4 / Boşluk: gitar çal · Esc: çık'
          : 'A-D / ←-→: yürü · E: etkileşim · W-S: kat değiştir · Esc: çık'
      });
    }

    function reset() {
      sim.terraceDone = false;
      sim.barVibe = 0;
      sim.drinks = 0;
      sim.milk = 100;
      sim.riffsPlayed = 0;
      sim.floor = 0;
      sim.climbProgress = 0;
      sim.particles = [];
      sim.floatTexts = [];
      sim.keys = { left: false, right: false, up: false, down: false, fire: false };
      sim.pointerDown = false;
      enterScene('kizilay', 200);
    }

    function fireRoofMilk() {
      if (sim.fireCooldown > 0) return;
      const { height } = callbacks.getSize();
      const baseY = height - 98;
      sim.shots.push({
        x: sim.px,
        y: baseY + 6,
        vx: rand(-22, 22),
        vy: -780,
        r: 9
      });
      burst(sim.px, baseY + 8, P.cream, 4, 90);
      sim.fireCooldown = 0.12;
    }

    function strumGuitar(chordIdx) {
      if (sim.scene !== 'terrace' || sim.chordCooldown > 0) return;
      const onStage = sim.px >= 1220 && sim.px <= 1455;
      if (!onStage) return;
      sim.activeChordIdx = chordIdx;
      sim.chordCooldown = 0.24;
      sim.riffsPlayed += 1;
      sim.barVibe = Math.min(100, sim.barVibe + 16);
      callbacks.addScore(15);
      playGuitarChord(chordIdx);
      const chordNames = ['Em', 'G', 'A', 'D'];
      const { height } = callbacks.getSize();
      burst(sim.px, height - 150, P.ochre, 9, 150);
      popText(sim.px, height - 185, `♪ ${chordNames[chordIdx % 4]}`, P.ochre);
      if (sim.barVibe >= 100 && !sim.terraceDone) {
        sim.terraceDone = true;
        showToast('Harika konser! Şimdi soldan inip Ankaray ile Maltepe’ye dön.', 4.5);
        callbacks.addScore(50);
      }
      updateHudLabel();
    }

    function interact() {
      if (sim.scene === 'roof') {
        fireRoofMilk();
        return;
      }
      if (sim.scene === 'terrace' && sim.px >= 1220 && sim.px <= 1455) {
        strumGuitar(sim.activeChordIdx + 1);
        return;
      }
      if (sim.prompt && typeof sim.prompt.action === 'function') {
        sim.prompt.action();
      }
    }

    function computePrompt() {
      sim.prompt = null;
      const { px, scene } = sim;

      if (scene === 'kizilay') {
        if (Math.abs(px - 520) < 70) {
          sim.prompt = {
            label: 'Simit al (+10 puan)',
            x: 520,
            action: () => {
              callbacks.addScore(10);
              popText(520, callbacks.getSize().height - 150, '+10 Simit!', P.ochre);
              showDialogue('Sıcak Ankara simidi, süper!');
            }
          };
        } else if (Math.abs(px - 1030) < 88) {
          sim.prompt = {
            label: sim.terraceDone ? 'Ankaray’a in (Maltepe)' : 'Ankaray (Önce teras bara çık)',
            x: 1030,
            action: () => {
              if (!sim.terraceDone) {
                showDialogue('Önce Konur’daki teras bara gidip gitar çalayım!');
              } else {
                enterScene('ankaray');
              }
            }
          };
        } else if (Math.abs(px - 1720) < 110) {
          sim.prompt = {
            label: 'Barlar Apartmanı’na gir',
            x: 1720,
            action: () => {
              sim.floor = 0;
              enterScene('apartment', 180);
            }
          };
        }
      } else if (scene === 'apartment') {
        if (sim.floor === 0 && px < 220) {
          sim.prompt = {
            label: 'Kızılay sokağına çık',
            x: 130,
            action: () => enterScene('kizilay', 1710)
          };
        } else if (Math.abs(px - 450) < 88) {
          if (sim.floor < 3) {
            sim.prompt = {
              label: `Asansörle ${sim.floor + 1}. kata çık`,
              x: 450,
              action: () => {
                sim.floor += 1;
                updateHudLabel();
              }
            };
          } else {
            sim.prompt = {
              label: '2. kata in',
              x: 450,
              action: () => {
                sim.floor -= 1;
                updateHudLabel();
              }
            };
          }
        } else if (sim.floor === 3 && px > 650) {
          sim.prompt = {
            label: 'Teras Bara çık',
            x: 740,
            action: () => enterScene('terrace', 180)
          };
        } else if (sim.floor > 0 && sim.floor < 3 && px > 610) {
          const lines = [
            '1. Kat Pub: "Üst katta açık hava teras bar var!"',
            '2. Kat Metal Mahzeni: "Gitarın hazır mı abi? Teras seni bekliyor."'
          ];
          sim.prompt = {
            label: 'Mekana selam ver',
            x: 680,
            action: () => showDialogue(lines[sim.floor - 1])
          };
        }
      } else if (scene === 'terrace') {
        if (px < 180) {
          sim.prompt = {
            label: 'Apartmandan aşağı in',
            x: 120,
            action: () => {
              sim.floor = 3;
              enterScene('apartment', 660);
            }
          };
        } else if (Math.abs(px - 540) < 75) {
          sim.prompt = {
            label: 'Efe ile konuş',
            x: 540,
            action: () => showDialogue('Efe: "Kanka Ankara’nın en güzel terası burası, biraz çal!"')
          };
        } else if (Math.abs(px - 660) < 75) {
          sim.prompt = {
            label: 'Selin ile konuş',
            x: 660,
            action: () => showDialogue('Selin: "Dönüşte Ankaray’la Maltepe’ye geç, çatıya dikkat!"')
          };
        } else if (Math.abs(px - 980) < 95) {
          sim.prompt = {
            label: 'Bardan süt al (+Keyif)',
            x: 980,
            action: () => {
              sim.drinks += 1;
              sim.milk = 100;
              sim.barVibe = Math.min(100, sim.barVibe + 24);
              callbacks.addScore(15);
              popText(980, callbacks.getSize().height - 170, 'Süt +Keyif!', P.cream);
              showDialogue('Barmen: "Taze süt geldi, çatıdaki kuşlar düşünsün!"');
              if (sim.barVibe >= 100 && !sim.terraceDone) {
                sim.terraceDone = true;
                showToast('Keyif tamam! Soldan aşağı inip Ankaray’a geç.', 4.5);
                callbacks.addScore(50);
              }
              updateHudLabel();
            }
          };
        } else if (px >= 1220 && px <= 1455) {
          sim.prompt = {
            label: 'Gitar çal (1-4 / Boşluk)',
            x: 1330,
            action: () => strumGuitar(sim.activeChordIdx + 1)
          };
        }
      } else if (scene === 'ankaray') {
        if (sim.trainState === 'boarding' && Math.abs(px - 620) < 230) {
          sim.prompt = {
            label: 'Ankaray’a bin (Maltepe)',
            x: 620,
            action: () => enterScene('ride')
          };
        }
      } else if (scene === 'maltepe') {
        if (Math.abs(px - 1420) < 110) {
          sim.prompt = {
            label: 'Eve gir ve çatıya çık',
            x: 1420,
            action: () => {
              sim.inHomeLadder = true;
              sim.climbProgress = 0;
              showToast('Merdivenden çatıya çıkıyorsun...');
            }
          };
        } else if (px < 190) {
          sim.prompt = {
            label: 'Maltepe Ankaray Çıkışı',
            x: 130,
            action: () => showDialogue('Ankaray’dan çıktım, sağdaki bizim apartman.')
          };
        }
      }
    }

    function update(dt) {
      const { width, height } = callbacks.getSize();
      if (sim.toastTimer > 0) sim.toastTimer = Math.max(0, sim.toastTimer - dt);
      if (sim.dialogueTimer > 0) sim.dialogueTimer = Math.max(0, sim.dialogueTimer - dt);
      if (sim.chordCooldown > 0) sim.chordCooldown = Math.max(0, sim.chordCooldown - dt);

      // Parçacıklar ve yüzen yazılar
      for (let i = sim.particles.length - 1; i >= 0; i--) {
        const p = sim.particles[i];
        p.life -= dt;
        p.vy += 380 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.life <= 0) sim.particles.splice(i, 1);
      }
      for (let i = sim.floatTexts.length - 1; i >= 0; i--) {
        const f = sim.floatTexts[i];
        f.life -= dt;
        f.y -= 36 * dt;
        if (f.life <= 0) sim.floatTexts.splice(i, 1);
      }

      // Metro yolculuğu (otomatik kısa sahne)
      if (sim.scene === 'ride') {
        sim.rideProgress = Math.min(100, sim.rideProgress + dt * 26);
        updateHudLabel();
        if (sim.rideProgress >= 100) {
          playMetroChime();
          enterScene('maltepe', 220);
        }
        return;
      }

      // Maltepe merdiven tırmanışı
      if (sim.scene === 'maltepe' && sim.inHomeLadder) {
        const boost = sim.keys.up || sim.keys.fire || sim.pointerDown ? 35 : 0;
        sim.climbProgress += (38 + boost) * dt;
        sim.walkCycle += dt * 10;
        if (sim.climbProgress >= 100) {
          enterScene('roof');
        }
        return;
      }

      // Hareket
      const moveSpeed = sim.scene === 'roof' ? 430 : 320;
      let moving = false;
      if (sim.keys.left) {
        sim.px -= moveSpeed * dt;
        sim.facing = -1;
        moving = true;
      }
      if (sim.keys.right) {
        sim.px += moveSpeed * dt;
        sim.facing = 1;
        moving = true;
      }
      const maxPx = sim.scene === 'roof' ? width - 38 : sim.worldW - 60;
      sim.px = clamp(sim.px, 44, maxPx);
      if (moving) sim.walkCycle += dt * 11;

      // Kamera takibi
      const targetCam = sim.scene === 'roof' ? 0 : clamp(sim.px - width / 2, 0, Math.max(0, sim.worldW - width));
      sim.camX += (targetCam - sim.camX) * Math.min(1, dt * 8);

      // Sokak NPC'leri yürüyüşü
      if (sim.scene === 'kizilay' || sim.scene === 'maltepe' || sim.scene === 'ankaray') {
        sim.npcs.forEach((n) => {
          n.x += n.vx * dt;
          n.phase += dt * 6;
          if (n.x < 100 || n.x > sim.worldW - 120) n.vx *= -1;
        });
      }

      // Ankaray treni giriş animasyonu
      if (sim.scene === 'ankaray' && sim.trainState === 'arriving') {
        sim.trainX += 460 * dt;
        if (sim.trainX >= 220) {
          sim.trainX = 220;
          sim.trainState = 'boarding';
          playMetroChime();
          showToast('Ankaray geldi! Kapılara yaklaşıp [E] ile bin.');
        }
      }

      // Çatı savunması
      if (sim.scene === 'roof') {
        sim.elapsed += dt;
        const roofY = height - 76;
        if (sim.pointerDown || sim.keys.fire) fireRoofMilk();
        sim.fireCooldown = Math.max(0, sim.fireCooldown - dt);

        const diff = Math.min(sim.elapsed / 65, 1);
        sim.spawnTimer -= dt;
        if (sim.spawnTimer <= 0) {
          const isBig = Math.random() < 0.24 + diff * 0.2;
          sim.birds.push({
            x: rand(46, width - 46),
            y: -36,
            vx: rand(-38, 38),
            vy: isBig ? rand(72, 102) + diff * 50 : rand(110, 152) + diff * 95,
            hp: isBig ? 2 : 1,
            maxHp: isBig ? 2 : 1,
            size: isBig ? 28 : 20,
            flap: rand(0, Math.PI * 2),
            kind: isBig ? 'gull' : 'pigeon'
          });
          sim.spawnTimer = Math.max(0.28, rand(0.6, 1.05) - diff * 0.42);
        }

        for (let i = sim.shots.length - 1; i >= 0; i--) {
          const s = sim.shots[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.y < -24) sim.shots.splice(i, 1);
        }

        for (let i = sim.birds.length - 1; i >= 0; i--) {
          const b = sim.birds[i];
          b.flap += dt * 11;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.x < 30 || b.x > width - 30) b.vx *= -1;

          let dead = false;
          for (let si = sim.shots.length - 1; si >= 0; si--) {
            const s = sim.shots[si];
            const dx = s.x - b.x;
            const dy = s.y - b.y;
            const hr = b.size + s.r + 6;
            if (dx * dx + dy * dy <= hr * hr) {
              sim.shots.splice(si, 1);
              b.hp -= 1;
              burst(s.x, s.y, P.cream, b.hp <= 0 ? 13 : 6, 170);
              if (b.hp <= 0) {
                sim.birds.splice(i, 1);
                const pts = b.maxHp === 2 ? 25 : 10;
                callbacks.addScore(pts);
                popText(b.x, b.y - 10, `+${pts}`, P.ochre);
                dead = true;
              }
              break;
            }
          }
          if (dead) continue;

          if (b.y + b.size * 0.6 >= roofY) {
            sim.birds.splice(i, 1);
            burst(b.x, roofY, P.brickLight, 10, 150);
            callbacks.damage('Maltepe çatısını kuşlar bastı!');
          }
        }
        updateHudLabel();
        return;
      }

      computePrompt();
      updateHudLabel();
    }

    // --- ÇİZİM YARDIMCILARI ---

    function drawAtakule(ctx, x, baseY, s = 1) {
      ctx.save();
      ctx.translate(x, baseY);
      ctx.scale(s, s);
      ctx.fillStyle = P.tealDark;
      ctx.beginPath();
      ctx.moveTo(-12, 0);
      ctx.lineTo(-7, -110);
      ctx.lineTo(7, -110);
      ctx.lineTo(12, 0);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, -118, 22, 11, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(240, 190, 91, 0.78)';
      ctx.fillRect(-15, -121, 30, 4);
      ctx.fillStyle = P.tealDark;
      ctx.fillRect(-1.5, -148, 3, 22);
      ctx.fillStyle = P.brickLight;
      ctx.beginPath();
      ctx.arc(0, -150, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function drawSign(ctx, x, y, text, bg = P.paper, fg = P.ink) {
      ctx.save();
      ctx.font = '700 13px "IBM Plex Mono", monospace';
      const w = ctx.measureText(text).width + 18;
      ctx.fillStyle = bg;
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2;
      ctx.fillRect(x - w / 2, y - 13, w, 26);
      ctx.strokeRect(x - w / 2, y - 13, w, 26);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, x, y);
      ctx.restore();
    }

    function drawPlayer(ctx, x, y, stance = 'walk') {
      ctx.save();
      ctx.translate(x, y);
      if (stance !== 'roof') ctx.scale(sim.facing, 1);
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2.5;

      const moving = sim.keys.left || sim.keys.right;
      const bob = moving ? Math.sin(sim.walkCycle) * 2.5 : 0;

      if (stance === 'roof') {
        ctx.fillStyle = '#2d3436';
        ctx.beginPath();
        ctx.moveTo(-12, -16);
        ctx.lineTo(-28, 22);
        ctx.lineTo(-14, 24);
        ctx.lineTo(-4, -8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(12, -16);
        ctx.lineTo(28, 22);
        ctx.lineTo(14, 24);
        ctx.lineTo(4, -8);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        if (sim.pointerDown || sim.keys.fire) {
          ctx.fillStyle = P.cream;
          ctx.beginPath();
          ctx.arc(0, 6, 8, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else {
        const swing = moving ? Math.sin(sim.walkCycle) * 8 : 0;
        ctx.fillStyle = '#2d3436';
        ctx.fillRect(-9 + swing * 0.35, -14, 8, 28);
        ctx.strokeRect(-9 + swing * 0.35, -14, 8, 28);
        ctx.fillRect(1 - swing * 0.35, -14, 8, 28);
        ctx.strokeRect(1 - swing * 0.35, -14, 8, 28);
      }

      // Deri ceket
      ctx.fillStyle = '#262320';
      ctx.beginPath();
      ctx.roundRect(-15, -48 + bob, 30, 36, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = P.brick;
      ctx.fillRect(-5, -46 + bob, 10, 15);

      // Kafa
      ctx.fillStyle = '#f2c9a0';
      ctx.beginPath();
      ctx.arc(0, -61 + bob, 12.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Rockçı saç & gözlük
      ctx.fillStyle = P.ink;
      ctx.beginPath();
      ctx.arc(0, -64 + bob, 12.5, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(-13, -64 + bob, 4, 15);
      ctx.fillRect(9, -64 + bob, 4, 15);
      ctx.fillRect(-8, -64 + bob, 6, 4);
      ctx.fillRect(2, -64 + bob, 6, 4);

      // Çapraz gitar
      ctx.save();
      ctx.translate(2, -30 + bob);
      ctx.rotate(-0.46);
      ctx.fillStyle = P.ochre;
      ctx.beginPath();
      ctx.ellipse(-6, 0, 11, 7.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = P.woodDark;
      ctx.fillRect(4, -2.5, 22, 5);
      ctx.strokeRect(4, -2.5, 22, 5);
      ctx.restore();

      ctx.restore();
    }

    function drawNPC(ctx, x, y, color, phase = 0) {
      ctx.save();
      ctx.translate(x, y);
      const step = Math.sin(phase) * 3;
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2;
      ctx.fillStyle = '#3c3935';
      ctx.fillRect(-7, -14 + step * 0.3, 6, 26);
      ctx.strokeRect(-7, -14 + step * 0.3, 6, 26);
      ctx.fillRect(1, -14 - step * 0.3, 6, 26);
      ctx.strokeRect(1, -14 - step * 0.3, 6, 26);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-12, -44, 24, 32, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e5bc96';
      ctx.beginPath();
      ctx.arc(0, -55, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawBird(ctx, b) {
      ctx.save();
      ctx.translate(b.x, b.y);
      const wingY = Math.sin(b.flap) * (b.size * 0.55);
      const col = b.kind === 'gull' ? P.cream : P.slateBird;
      ctx.strokeStyle = P.ink;
      ctx.fillStyle = col;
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
      ctx.beginPath();
      ctx.ellipse(0, 2, b.size * 0.62, b.size * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = P.ochre;
      ctx.beginPath();
      ctx.moveTo(-5, b.size * 0.25);
      ctx.lineTo(5, b.size * 0.25);
      ctx.lineTo(0, b.size * 0.72);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    function drawPrompt(ctx, worldX, groundY) {
      if (!sim.prompt) return;
      const sx = worldX - sim.camX;
      ctx.save();
      ctx.font = '700 13px "IBM Plex Mono", monospace';
      const txt = `[E] ${sim.prompt.label}`;
      const w = ctx.measureText(txt).width + 22;
      const y = groundY - 126;
      ctx.fillStyle = P.ochre;
      ctx.strokeStyle = P.ink;
      ctx.lineWidth = 2.5;
      ctx.fillRect(sx - w / 2, y - 16, w, 30);
      ctx.strokeRect(sx - w / 2, y - 16, w, 30);
      ctx.fillStyle = P.ink;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(txt, sx, y - 1);
      ctx.restore();
    }

    function drawBanner(ctx, width) {
      if (sim.toastTimer > 0 && sim.toast) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, sim.toastTimer);
        ctx.font = '700 14px "IBM Plex Mono", monospace';
        const w = Math.min(width - 28, ctx.measureText(sim.toast).width + 32);
        const x = (width - w) / 2;
        ctx.fillStyle = P.paper;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 2.5;
        ctx.fillRect(x, 66, w, 36);
        ctx.strokeRect(x, 66, w, 36);
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sim.toast, width / 2, 84);
        ctx.restore();
      }
      if (sim.dialogueTimer > 0 && sim.dialogue) {
        ctx.save();
        ctx.font = '600 14px "IBM Plex Sans", sans-serif';
        const w = Math.min(width - 36, ctx.measureText(sim.dialogue).width + 30);
        const x = (width - w) / 2;
        ctx.fillStyle = P.cream;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 2.5;
        ctx.fillRect(x, 112, w, 38);
        ctx.strokeRect(x, 112, w, 38);
        ctx.fillStyle = P.ink;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(sim.dialogue, width / 2, 131);
        ctx.restore();
      }
    }

    function render(ctx) {
      const { width, height } = callbacks.getSize();
      const groundY = height - 86;

      if (sim.scene === 'kizilay') {
        ctx.fillStyle = P.tealSky;
        ctx.fillRect(0, 0, width, height);

        // Paralaks Atakule
        drawAtakule(width * 0.72 - sim.camX * 0.14, groundY - 120, 0.9);

        ctx.save();
        ctx.translate(-sim.camX, 0);

        // Arka binalar
        for (let x = 0; x < sim.worldW; x += 170) {
          const bh = 160 + ((x * 19) % 120);
          ctx.fillStyle = x > 1480 ? P.brickDark : P.tealDark;
          ctx.fillRect(x, groundY - bh, 162, bh);
          ctx.strokeStyle = P.ink;
          ctx.lineWidth = 2;
          ctx.strokeRect(x, groundY - bh, 162, bh);
          for (let wy = groundY - bh + 24; wy < groundY - 40; wy += 36) {
            for (let wx = x + 18; wx < x + 140; wx += 36) {
              ctx.fillStyle = (wx + wy) % 72 === 0 ? P.windowGlow : 'rgba(247,241,227,0.12)';
              ctx.fillRect(wx, wy, 18, 22);
            }
          }
        }

        // Güvenpark & Kızılay tabelası
        drawSign(ctx, 250, groundY - 150, 'GÜVENPARK · KIZILAY', P.ochre, P.ink);

        // Simitçi tezgâhı
        ctx.fillStyle = P.brick;
        ctx.fillRect(475, groundY - 56, 90, 56);
        ctx.strokeRect(475, groundY - 56, 90, 56);
        ctx.fillStyle = P.paper;
        ctx.fillRect(482, groundY - 82, 76, 26);
        ctx.strokeRect(482, groundY - 82, 76, 26);
        drawSign(ctx, 520, groundY - 102, 'SİMİTÇİ', P.cream, P.ink);

        // Ankaray Kızılay girişi
        ctx.fillStyle = P.ink;
        ctx.fillRect(940, groundY - 88, 180, 88);
        ctx.fillStyle = P.ochre;
        ctx.fillRect(940, groundY - 118, 180, 30);
        ctx.strokeRect(940, groundY - 118, 180, 30);
        ctx.fillStyle = P.ink;
        ctx.font = '700 14px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('ANKARAY · KIZILAY', 1030, groundY - 98);

        // Sokak lambaları
        for (let lx = 140; lx < sim.worldW; lx += 320) {
          ctx.fillStyle = P.ink;
          ctx.fillRect(lx, groundY - 165, 5, 165);
          ctx.fillStyle = P.windowGlow;
          ctx.beginPath();
          ctx.arc(lx + 2.5, groundY - 168, 9, 0, Math.PI * 2);
          ctx.fill();
        }

        // Barlar Apartmanı (sağda yüksek apartman)
        const bx = 1580;
        const bw = 300;
        const bh = 370;
        ctx.fillStyle = '#47362e';
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 3;
        ctx.fillRect(bx, groundY - bh, bw, bh);
        ctx.strokeRect(bx, groundY - bh, bw, bh);
        drawSign(ctx, bx + bw / 2, groundY - bh - 18, 'BARLAR APARTMANI · TERAS', P.ochre, P.ink);
        drawSign(ctx, bx + bw / 2, groundY - 260, '3. KAT · TERAS BAR', P.brick, P.cream);
        drawSign(ctx, bx + bw / 2, groundY - 195, '2. KAT · METAL MAHZEN', P.paper, P.ink);
        drawSign(ctx, bx + bw / 2, groundY - 130, '1. KAT · AKUSTİK PUB', P.paper, P.ink);
        // Kapı
        ctx.fillStyle = P.ink;
        ctx.fillRect(bx + 112, groundY - 76, 76, 76);

        // Kaldırım ve asfalt
        ctx.fillStyle = P.sidewalk;
        ctx.fillRect(0, groundY, sim.worldW, 24);
        ctx.fillStyle = P.asphalt;
        ctx.fillRect(0, groundY + 24, sim.worldW, height - groundY);
        ctx.fillStyle = P.paper;
        for (let sx = 0; sx < sim.worldW; sx += 90) {
          ctx.fillRect(sx, groundY + 52, 42, 4);
        }

        // NPC'ler ve oyuncu
        sim.npcs.forEach((n) => drawNPC(ctx, n.x, groundY - 12, n.color, n.phase));
        drawPlayer(ctx, sim.px, groundY - 12, 'walk');

        ctx.restore();
        drawPrompt(ctx, sim.prompt ? sim.prompt.x : sim.px, groundY);
        drawBanner(ctx, width);
        return;
      }

      if (sim.scene === 'apartment') {
        ctx.fillStyle = P.nightSky;
        ctx.fillRect(0, 0, width, height);

        const wallW = Math.min(820, width - 40);
        const wallX = (width - wallW) / 2;
        const floorY = height - 92;

        ctx.fillStyle = '#3b2e2a';
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 3;
        ctx.fillRect(wallX, 70, wallW, floorY - 70);
        ctx.strokeRect(wallX, 70, wallW, floorY - 70);

        const floorLabels = [
          'ZEMİN · GİRİŞ / ROCK BAR',
          '1. KAT · AKUSTİK PUB',
          '2. KAT · METAL MAHZEN',
          '3. KAT · TERAS BAR ÇIKIŞI'
        ];
        drawSign(ctx, width / 2, 108, floorLabels[sim.floor], P.ochre, P.ink);

        // Asansör kapısı
        ctx.save();
        ctx.translate(-sim.camX, 0);
        ctx.fillStyle = P.teal;
        ctx.fillRect(405, floorY - 118, 90, 118);
        ctx.strokeRect(405, floorY - 118, 90, 118);
        ctx.fillStyle = P.ink;
        ctx.fillRect(449, floorY - 118, 2, 118);
        drawSign(ctx, 450, floorY - 134, 'ASANSÖR', P.paper, P.ink);

        if (sim.floor === 0) {
          drawSign(ctx, 130, floorY - 94, '← SOKAĞA ÇIK', P.cream, P.ink);
        }
        if (sim.floor === 3) {
          ctx.fillStyle = P.brick;
          ctx.fillRect(700, floorY - 112, 92, 112);
          ctx.strokeRect(700, floorY - 112, 92, 112);
          drawSign(ctx, 746, floorY - 128, 'TERAS BAR →', P.brick, P.cream);
        }

        // Zemin
        ctx.fillStyle = P.woodDark;
        ctx.fillRect(0, floorY, sim.worldW, height - floorY);
        drawPlayer(ctx, sim.px, floorY - 12, 'walk');
        ctx.restore();

        drawPrompt(ctx, sim.prompt ? sim.prompt.x : sim.px, floorY);
        drawBanner(ctx, width);
        return;
      }

      if (sim.scene === 'terrace') {
        const floorY = height - 86;
        ctx.fillStyle = P.tealSky;
        ctx.fillRect(0, 0, width, height);
        drawAtakule(width * 0.68 - sim.camX * 0.16, floorY - 70, 1.05);

        ctx.save();
        ctx.translate(-sim.camX, 0);

        // Teras ışık zinciri
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, 110);
        ctx.quadraticCurveTo(sim.worldW / 2, 180, sim.worldW, 110);
        ctx.stroke();
        for (let lx = 80; lx < sim.worldW; lx += 120) {
          ctx.fillStyle = lx % 240 === 0 ? P.ochre : P.cream;
          ctx.beginPath();
          ctx.arc(lx, 145, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Teras korkuluğu
        ctx.fillStyle = P.paperDark;
        ctx.fillRect(0, floorY - 52, sim.worldW, 6);
        for (let rx = 0; rx < sim.worldW; rx += 54) {
          ctx.fillRect(rx, floorY - 52, 4, 52);
        }

        // Aşağı iniş kapısı
        ctx.fillStyle = P.brickDark;
        ctx.fillRect(72, floorY - 110, 74, 110);
        ctx.strokeRect(72, floorY - 110, 74, 110);
        drawSign(ctx, 109, floorY - 128, '← AŞAĞI İN', P.paper, P.ink);

        // Bar tezgâhı
        ctx.fillStyle = P.wood;
        ctx.fillRect(900, floorY - 58, 220, 58);
        ctx.strokeRect(900, floorY - 58, 220, 58);
        drawSign(ctx, 1010, floorY - 120, 'TERAS BAR · SÜT & İÇECEK', P.brick, P.cream);
        // Şişeler
        for (let i = 0; i < 4; i++) {
          ctx.fillStyle = i % 2 === 0 ? P.cream : P.ochre;
          ctx.fillRect(940 + i * 38, floorY - 82, 14, 24);
          ctx.strokeRect(940 + i * 38, floorY - 82, 14, 24);
        }

        // Sahne platformu
        ctx.fillStyle = P.ink;
        ctx.fillRect(1220, floorY - 26, 235, 26);
        drawSign(ctx, 1337, floorY - 140, 'CANLI SAHNE · GİTAR [1-4]', P.ochre, P.ink);
        // Amfi
        ctx.fillStyle = '#252320';
        ctx.fillRect(1400, floorY - 96, 44, 70);
        ctx.strokeRect(1400, floorY - 96, 44, 70);

        // Ahşap zemin
        ctx.fillStyle = P.woodDark;
        ctx.fillRect(0, floorY, sim.worldW, height - floorY);

        // Arkadaşlar ve barmen
        sim.npcs.forEach((n) => {
          drawNPC(ctx, n.x, floorY - 12 - (n.name === 'Bar' ? 14 : 0), n.color, 0);
        });

        drawPlayer(ctx, sim.px, floorY - 12 - (sim.px >= 1220 && sim.px <= 1455 ? 26 : 0), 'walk');
        ctx.restore();

        drawPrompt(ctx, sim.prompt ? sim.prompt.x : sim.px, floorY);
        drawBanner(ctx, width);
        return;
      }

      if (sim.scene === 'ankaray') {
        const floorY = height - 88;
        ctx.fillStyle = '#2b2d2f';
        ctx.fillRect(0, 0, width, height);

        ctx.save();
        ctx.translate(-sim.camX, 0);
        // Metro fayans duvar
        ctx.fillStyle = '#d8cfb8';
        ctx.fillRect(0, 140, sim.worldW, floorY - 140);
        ctx.fillStyle = P.brick;
        ctx.fillRect(0, 190, sim.worldW, 20);
        drawSign(ctx, 560, 170, 'ANKARAY · KIZILAY İSTASYONU → MALTEPE', P.ink, P.ochre);

        // Ankaray treni
        const tx = sim.trainX;
        const ty = floorY - 118;
        ctx.fillStyle = '#d9a134';
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 3;
        ctx.fillRect(tx, ty, 640, 108);
        ctx.strokeRect(tx, ty, 640, 108);
        ctx.fillStyle = P.brick;
        ctx.fillRect(tx, ty + 62, 640, 18);
        // Pencereler & kapı
        for (let wx = tx + 28; wx < tx + 600; wx += 96) {
          ctx.fillStyle = P.tealSky;
          ctx.fillRect(wx, ty + 18, 68, 36);
          ctx.strokeRect(wx, ty + 18, 68, 36);
        }
        ctx.fillStyle = '#1b1a17';
        ctx.fillRect(tx + 280, ty + 18, 56, 86);

        // Peron zemini + sarı çizgi
        ctx.fillStyle = '#999284';
        ctx.fillRect(0, floorY, sim.worldW, height - floorY);
        ctx.fillStyle = P.ochre;
        ctx.fillRect(0, floorY + 2, sim.worldW, 6);

        sim.npcs.forEach((n) => drawNPC(ctx, n.x, floorY - 12, n.color, n.phase));
        drawPlayer(ctx, sim.px, floorY - 12, 'walk');
        ctx.restore();

        drawPrompt(ctx, sim.prompt ? sim.prompt.x : sim.px, floorY);
        drawBanner(ctx, width);
        return;
      }

      if (sim.scene === 'ride') {
        ctx.fillStyle = '#141312';
        ctx.fillRect(0, 0, width, height);
        // Hızlı geçen tünel ışıkları
        const off = (Date.now() * 0.65) % 240;
        ctx.fillStyle = P.windowGlow;
        for (let x = -off; x < width + 240; x += 240) {
          ctx.fillRect(x, height * 0.25, 72, 10);
        }

        // Vagon penceresi & yol haritası
        const boxW = Math.min(540, width - 48);
        const boxX = (width - boxW) / 2;
        const boxY = height / 2 - 90;
        ctx.fillStyle = P.paper;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 4;
        ctx.fillRect(boxX, boxY, boxW, 180);
        ctx.strokeRect(boxX, boxY, boxW, 180);

        ctx.fillStyle = P.ink;
        ctx.font = '700 22px "Oswald", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ANKARAY · MALTEPE YÖNÜ', width / 2, boxY + 46);

        // Hat çizgisi
        const lx1 = boxX + 64;
        const lx2 = boxX + boxW - 64;
        const ly = boxY + 105;
        ctx.strokeStyle = P.brick;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(lx1, ly);
        ctx.lineTo(lx2, ly);
        ctx.stroke();

        const dotX = lx1 + (lx2 - lx1) * (sim.rideProgress / 100);
        ctx.fillStyle = P.ochre;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(dotX, ly, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = P.ink;
        ctx.font = '700 13px "IBM Plex Mono", monospace';
        ctx.fillText('KIZILAY', lx1, ly + 30);
        ctx.fillText('MALTEPE', lx2, ly + 30);
        drawBanner(ctx, width);
        return;
      }

      if (sim.scene === 'maltepe') {
        if (sim.inHomeLadder) {
          ctx.fillStyle = P.nightSky;
          ctx.fillRect(0, 0, width, height);
          const wallW = Math.min(340, width - 60);
          const wallX = (width - wallW) / 2;
          ctx.fillStyle = P.roofRed;
          ctx.strokeStyle = P.ink;
          ctx.lineWidth = 3;
          ctx.fillRect(wallX, 0, wallW, height);
          ctx.strokeRect(wallX, 0, wallW, height);

          const lx = width / 2 - 42;
          ctx.fillStyle = P.ochre;
          ctx.fillRect(lx, 0, 8, height);
          ctx.fillRect(lx + 76, 0, 8, height);
          const off = (sim.climbProgress * 12) % 44;
          for (let y = off; y < height; y += 44) {
            ctx.fillRect(lx, y, 84, 7);
            ctx.strokeRect(lx, y, 84, 7);
          }
          const cy = height - 90 - (sim.climbProgress / 100) * (height - 200);
          drawPlayer(ctx, width / 2, cy, 'walk');
          drawBanner(ctx, width);
          return;
        }

        const floorY = height - 86;
        ctx.fillStyle = P.nightSky;
        ctx.fillRect(0, 0, width, height);

        ctx.save();
        ctx.translate(-sim.camX, 0);
        drawSign(ctx, 180, floorY - 126, 'ANKARAY · MALTEPE ÇIKIŞI', P.ochre, P.ink);

        for (let x = 280; x < sim.worldW; x += 220) {
          const isHome = x > 1300 && x < 1520;
          ctx.fillStyle = isHome ? P.roofRed : '#36393b';
          ctx.strokeStyle = P.ink;
          ctx.lineWidth = 2.5;
          ctx.fillRect(x, floorY - 260, 190, 260);
          ctx.strokeRect(x, floorY - 260, 190, 260);
          if (isHome) {
            drawSign(ctx, x + 95, floorY - 278, 'BİZİM APARTMAN · ÇATI', P.ochre, P.ink);
            ctx.fillStyle = P.ink;
            ctx.fillRect(x + 62, floorY - 82, 66, 82);
          }
        }

        ctx.fillStyle = P.sidewalk;
        ctx.fillRect(0, floorY, sim.worldW, 24);
        ctx.fillStyle = P.asphalt;
        ctx.fillRect(0, floorY + 24, sim.worldW, height - floorY);

        sim.npcs.forEach((n) => drawNPC(ctx, n.x, floorY - 12, n.color, n.phase));
        drawPlayer(ctx, sim.px, floorY - 12, 'walk');
        ctx.restore();

        drawPrompt(ctx, sim.prompt ? sim.prompt.x : sim.px, floorY);
        drawBanner(ctx, width);
        return;
      }

      // scene === 'roof'
      const roofY = height - 76;
      ctx.fillStyle = P.tealSky;
      ctx.fillRect(0, 0, width, height);
      drawAtakule(width * 0.16, roofY, 0.85);
      // Hilal
      ctx.fillStyle = P.cream;
      ctx.beginPath();
      ctx.arc(width * 0.8, 120, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = P.tealSky;
      ctx.beginPath();
      ctx.arc(width * 0.8 + 12, 112, 26, 0, Math.PI * 2);
      ctx.fill();
      // Kiremit çatı
      ctx.fillStyle = P.ink;
      ctx.fillRect(0, roofY - 3, width, 4);
      ctx.fillStyle = P.roofRed;
      ctx.fillRect(0, roofY, width, height - roofY);
      ctx.fillStyle = P.ochre;
      ctx.fillRect(0, roofY + 1, width, 4);

      // Süt atışları
      sim.shots.forEach((s) => {
        ctx.fillStyle = P.cream;
        ctx.strokeStyle = P.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(s.x, s.y, s.r * 0.78, s.r * 1.45, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      sim.birds.forEach((b) => drawBird(ctx, b));
      drawPlayer(ctx, sim.px, roofY - 22, 'roof');

      // Parçacık & yazılar
      sim.particles.forEach((p) => {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      });
      ctx.globalAlpha = 1;
      ctx.font = '700 17px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      sim.floatTexts.forEach((f) => {
        ctx.globalAlpha = Math.max(0, f.life / f.maxLife);
        ctx.fillStyle = f.color;
        ctx.fillText(f.text, f.x, f.y);
      });
      ctx.globalAlpha = 1;
      drawBanner(ctx, width);
    }

    return {
      reset,
      update,
      render,
      interact,
      strumGuitar,
      setKey(code, isDown) {
        const k = code.toLowerCase();
        if (k === 'arrowleft' || k === 'a') sim.keys.left = isDown;
        if (k === 'arrowright' || k === 'd') sim.keys.right = isDown;
        if (k === 'arrowup' || k === 'w') {
          sim.keys.up = isDown;
          if (isDown && sim.scene === 'apartment' && sim.floor < 3 && Math.abs(sim.px - 450) < 95) {
            sim.floor += 1;
            updateHudLabel();
          }
        }
        if (k === 'arrowdown' || k === 's') {
          sim.keys.down = isDown;
          if (isDown && sim.scene === 'apartment' && sim.floor > 0 && Math.abs(sim.px - 450) < 95) {
            sim.floor -= 1;
            updateHudLabel();
          }
        }
        if (k === ' ' || k === 'space') {
          sim.keys.fire = isDown;
          if (isDown && sim.scene === 'terrace') strumGuitar(sim.activeChordIdx + 1);
          if (isDown && sim.scene === 'roof') fireRoofMilk();
        }
        if (isDown && k === 'e') interact();
        if (isDown && sim.scene === 'terrace' && ['1', '2', '3', '4'].includes(k)) {
          strumGuitar(Number(k) - 1);
        }
      },
      onPointerDown(x) {
        sim.pointerDown = true;
        sim.pointerX = x;
        if (sim.scene === 'roof') {
          sim.px = clamp(x, 38, callbacks.getSize().width - 38);
          fireRoofMilk();
        } else if (sim.prompt) {
          interact();
        }
      },
      onPointerMove(x) {
        sim.pointerX = x;
        if (sim.scene === 'roof') {
          sim.px = clamp(x, 38, callbacks.getSize().width - 38);
        }
      },
      onPointerUp() {
        sim.pointerDown = false;
      }
    };
  }

  window.AnkaraSim = { createSim };
})();
