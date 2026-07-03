/* =========================================================================
   ROMANTIC PROPOSAL WEBSITE — SCRIPT
   Sections:
     1. Utilities
     2. Wax seal entrance
     3. Ambient background (floating heart particles on canvas)
     4. Falling rose petals (CSS layer, spawned from JS)
     5. Cursor heart trail
     6. Evasive NO button
     7. YES celebration (confetti, bursting hearts, message sequence)
     8. Music toggle
     9. Random easter egg messages
   ========================================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const rand = (min, max) => Math.random() * (max - min) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* =======================================================================
     1. WAX SEAL ENTRANCE
     ======================================================================= */
  const sealOverlay = document.getElementById('seal-overlay');
  const seal = document.getElementById('seal');
  const mainStage = document.getElementById('main-stage');

  function openSeal() {
    if (seal.classList.contains('cracking')) return;
    seal.classList.add('cracking');
    setTimeout(() => {
      sealOverlay.classList.add('opened');
      mainStage.classList.remove('hidden-stage');
      mainStage.classList.add('revealed');
      startAmbientEffects();
    }, 550);
  }

  seal.addEventListener('click', openSeal);
  seal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openSeal(); }
  });
  seal.setAttribute('tabindex', '0');
  seal.setAttribute('role', 'button');
  seal.setAttribute('aria-label', 'Open the invitation');

  /* Auto-open after a while in case the user doesn't notice the seal */
  const autoOpenTimer = setTimeout(openSeal, 9000);
  seal.addEventListener('click', () => clearTimeout(autoOpenTimer));

  /* =======================================================================
     2. AMBIENT BACKGROUND — floating heart particles on canvas
     ======================================================================= */
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let ambientStarted = false;
  let rafId = null;

  function resizeCanvas() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function createParticle() {
    return {
      x: rand(0, window.innerWidth),
      y: window.innerHeight + rand(0, 200),
      size: rand(6, 16),
      speed: rand(0.3, 1.1),
      drift: rand(-0.4, 0.4),
      sway: rand(0, Math.PI * 2),
      opacity: rand(0.15, 0.55),
      hue: pick(['#ff6f91', '#ff9db8', '#d9a860'])
    };
  }

  function initParticles() {
    const count = window.innerWidth < 600 ? 16 : 28;
    particles = Array.from({ length: count }, createParticle);
  }

  function drawHeart(x, y, size, color, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.scale(size / 20, size / 20);
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.bezierCurveTo(0, -2, -10, -2, -10, 6);
    ctx.bezierCurveTo(-10, 14, 0, 18, 0, 24);
    ctx.bezierCurveTo(0, 18, 10, 14, 10, 6);
    ctx.bezierCurveTo(10, -2, 0, -2, 0, 4);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.restore();
  }

  function animateParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    particles.forEach((p) => {
      p.y -= p.speed;
      p.sway += 0.01;
      p.x += Math.sin(p.sway) * 0.3 + p.drift * 0.15;
      if (p.y < -30) {
        Object.assign(p, createParticle(), { y: window.innerHeight + 20 });
      }
      drawHeart(p.x, p.y, p.size, p.hue, p.opacity);
    });
    rafId = requestAnimationFrame(animateParticles);
  }

  function startAmbientEffects() {
    if (ambientStarted) return;
    ambientStarted = true;
    if (!prefersReducedMotion) {
      initParticles();
      animateParticles();
      startPetals();
    }
  }

  /* =======================================================================
     3. FALLING ROSE PETALS
     ======================================================================= */
  const petalLayer = document.getElementById('petal-layer');
  const petalEmojis = ['🌸', '🌹', '🌷', '💮'];
  let petalInterval = null;

  function spawnPetal() {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = pick(petalEmojis);
    petal.style.left = rand(0, 100) + 'vw';
    petal.style.setProperty('--drift', rand(-60, 60) + 'px');
    petal.style.fontSize = rand(1, 1.8) + 'rem';
    const duration = rand(9, 16);
    petal.style.animationDuration = duration + 's';
    petalLayer.appendChild(petal);
    setTimeout(() => petal.remove(), duration * 1000);
  }

  function startPetals() {
    petalInterval = setInterval(spawnPetal, 1400);
  }

  /* =======================================================================
     4. CURSOR HEART TRAIL
     ======================================================================= */
  const trailLayer = document.getElementById('cursor-trail');
  let lastTrailTime = 0;

  function spawnTrailHeart(x, y) {
    const now = Date.now();
    if (now - lastTrailTime < 60) return; // throttle
    lastTrailTime = now;
    const heart = document.createElement('span');
    heart.className = 'trail-heart';
    heart.textContent = pick(['❤️', '💕', '✨']);
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';
    trailLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 950);
  }

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', (e) => spawnTrailHeart(e.clientX, e.clientY));
  }

  /* =======================================================================
     5. EVASIVE "NO" BUTTON
     ======================================================================= */
  const noBtn = document.getElementById('no-btn');
  const buttonRow = document.getElementById('button-row');
  const yesBtn = document.getElementById('yes-btn');
  let noBtnPlaced = false;
  let dodgeCooldown = false;

  function getSafeBounds() {
    const margin = 16;
    const btnW = noBtn.offsetWidth || 120;
    const btnH = noBtn.offsetHeight || 50;
    return {
      minX: margin,
      minY: margin,
      maxX: window.innerWidth - btnW - margin,
      maxY: window.innerHeight - btnH - margin,
      btnW, btnH
    };
  }

  function placeNoButtonRandomly() {
    const { minX, minY, maxX, maxY } = getSafeBounds();
    const x = rand(minX, Math.max(minX, maxX));
    const y = rand(minY, Math.max(minY, maxY));
    noBtn.style.left = x + 'px';
    noBtn.style.top = y + 'px';
  }

  function initNoButtonPosition() {
    // Start it inline next to YES, then it becomes fixed/roaming on first threat
    const rect = yesBtn.getBoundingClientRect();
    noBtn.style.position = 'fixed';
    noBtn.style.left = (rect.right + 22) + 'px';
    noBtn.style.top = rect.top + 'px';
    noBtnPlaced = true;
  }

  function randomWiggle() {
    const rot = rand(-14, 14);
    const scale = rand(0.85, 1.05);
    noBtn.style.transform = `rotate(${rot}deg) scale(${scale})`;
  }

  function dodge() {
    if (dodgeCooldown) return;
    dodgeCooldown = true;
    placeNoButtonRandomly();
    randomWiggle();
    noBtn.classList.add('roaming');
    setTimeout(() => { dodgeCooldown = false; }, 420);
  }

  function distance(ax, ay, bx, by) {
    return Math.hypot(ax - bx, ay - by);
  }

  function proximityCheck(clientX, clientY) {
    if (!noBtnPlaced) return;
    const rect = noBtn.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const threshold = window.innerWidth < 600 ? 90 : 130;
    if (distance(clientX, clientY, cx, cy) < threshold) {
      dodge();
    }
  }

  window.addEventListener('pointermove', (e) => proximityCheck(e.clientX, e.clientY));
  window.addEventListener('touchstart', (e) => {
    const t = e.touches[0];
    if (t) proximityCheck(t.clientX, t.clientY);
  }, { passive: true });

  // Occasional autonomous mischief: shrink / rotate / jump every few seconds
  function autonomousMischief() {
    if (noBtnPlaced && Math.random() < 0.7) {
      dodge();
    }
    setTimeout(autonomousMischief, rand(2600, 4600));
  }

  // If somehow clicked (e.g. keyboard tab + enter), show "Nice try" and flee
  noBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showNiceTry(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
    dodge();
  });

  function showNiceTry(x, y) {
    const tip = document.createElement('div');
    tip.className = 'nice-try';
    tip.textContent = 'Nice try 😝';
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
    document.body.appendChild(tip);
    setTimeout(() => tip.remove(), 1450);
  }

  window.addEventListener('resize', () => {
    if (noBtnPlaced) {
      const { maxX, maxY } = getSafeBounds();
      const rect = noBtn.getBoundingClientRect();
      noBtn.style.left = Math.min(rect.left, Math.max(16, maxX)) + 'px';
      noBtn.style.top = Math.min(rect.top, Math.max(16, maxY)) + 'px';
    }
  });

  /* =======================================================================
     6. YES CELEBRATION
     ======================================================================= */
  const questionScene = document.getElementById('question-scene');
  const celebrationScene = document.getElementById('celebration-scene');
  const confettiLayer = document.getElementById('confetti-layer');
  const msg1 = document.getElementById('msg-1');
  const msg2 = document.getElementById('msg-2');
  const msg3 = document.getElementById('msg-3');
  const finalRose = document.querySelector('.final-rose');

  const confettiColors = ['#ff6f91', '#ff9db8', '#d9a860', '#eccb95', '#fff8f3', '#c2185b'];
  const confettiShapes = ['❤️', '💕', '🌸', '✨', '🌹'];

  function spawnConfettiBurst(total = 90) {
    for (let i = 0; i < total; i++) {
      setTimeout(() => {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.style.left = rand(0, 100) + 'vw';
        piece.style.setProperty('--drift', rand(-120, 120) + 'px');
        piece.style.animationDuration = rand(3, 6) + 's';

        if (Math.random() < 0.5) {
          piece.textContent = pick(confettiShapes);
          piece.style.fontSize = rand(0.9, 1.6) + 'rem';
        } else {
          piece.style.width = rand(6, 11) + 'px';
          piece.style.height = piece.style.width;
          piece.style.background = pick(confettiColors);
          piece.style.borderRadius = Math.random() < 0.5 ? '50%' : '2px';
        }
        confettiLayer.appendChild(piece);
        setTimeout(() => piece.remove(), 6500);
      }, i * 22);
    }
  }

  function spawnHeartBurstFrom(x, y) {
    const count = 22;
    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'burst-heart';
      heart.textContent = pick(['❤️', '💖', '💕', '🌹']);
      const angle = (Math.PI * 2 * i) / count + rand(-0.2, 0.2);
      const dist = rand(120, 340);
      heart.style.setProperty('--bx', Math.cos(angle) * dist + 'px');
      heart.style.setProperty('--by', Math.sin(angle) * dist + 'px');
      heart.style.left = x + 'px';
      heart.style.top = y + 'px';
      heart.style.fontSize = rand(1, 2) + 'rem';
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1200);
    }
  }

  function revealMessagesSequentially() {
    setTimeout(() => msg1.classList.add('shown'), 200);
    setTimeout(() => { msg2.classList.remove('hidden-msg'); msg2.classList.add('shown'); }, 1800);
    setTimeout(() => { msg3.classList.remove('hidden-msg'); msg3.classList.add('shown'); }, 3400);
    setTimeout(() => finalRose.classList.add('bloom'), 3800);
  }

  function celebrate(originX, originY) {
    // Swap scenes
    questionScene.classList.remove('active-scene');
    questionScene.style.display = 'none';
    celebrationScene.classList.add('active-scene');
    celebrationScene.style.display = 'flex';

    // Background transforms into a richer pink glow
    document.body.style.transition = 'background 1800ms ease';
    document.body.style.background =
      'radial-gradient(ellipse 130% 100% at 50% 10%, #5c1330 0%, #2b0a19 60%, #14060c 100%)';

    if (!prefersReducedMotion) {
      spawnConfettiBurst(110);
      spawnHeartBurstFrom(originX, originY);
      // A second gentle burst for extra magic
      setTimeout(() => spawnConfettiBurst(50), 900);
    }

    revealMessagesSequentially();

    // Try to play music automatically at this emotional peak (best effort;
    // browsers may block autoplay until user gesture — click IS the gesture)
    if (!musicPlaying) toggleMusic();
  }

  yesBtn.addEventListener('click', (e) => {
    const rect = yesBtn.getBoundingClientRect();
    celebrate(rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  /* =======================================================================
     7. MUSIC TOGGLE
     ======================================================================= */
  const musicToggle = document.getElementById('music-toggle');
  const musicIcon = musicToggle.querySelector('.music-icon');
  const musicLabel = musicToggle.querySelector('.music-label');
  const bgMusic = document.getElementById('bg-music');
  let musicPlaying = false;

  function toggleMusic() {
    if (musicPlaying) {
      bgMusic.pause();
      musicIcon.textContent = '🔇';
      musicLabel.textContent = 'Play Music';
      musicToggle.setAttribute('aria-pressed', 'false');
      musicPlaying = false;
    } else {
      bgMusic.volume = 0.45;
      bgMusic.play().catch(() => {
        /* Autoplay may be blocked silently; user can press the button again */
      });
      musicIcon.textContent = '🔊';
      musicLabel.textContent = 'Stop Music';
      musicToggle.setAttribute('aria-pressed', 'true');
      musicPlaying = true;
    }
  }

  musicToggle.addEventListener('click', toggleMusic);

  /* =======================================================================
     8. RANDOM EASTER EGG MESSAGES
     ======================================================================= */
  const easterMessages = [
    'You look beautiful today ❤️',
    'You make my world brighter 🌸',
    'My heart chose you ❤️',
    'I hope you say yes 🌹',
  ];
  const toast = document.getElementById('easter-toast');
  let lastEasterIndex = -1;

  function showEasterEgg() {
    if (celebrationScene.classList.contains('active-scene')) return; // stop after YES
    let idx = Math.floor(Math.random() * easterMessages.length);
    if (idx === lastEasterIndex) idx = (idx + 1) % easterMessages.length;
    lastEasterIndex = idx;
    toast.textContent = easterMessages[idx];
    toast.classList.add('visible');
    setTimeout(() => toast.classList.remove('visible'), 3200);
  }

  function scheduleEasterEggs() {
    setTimeout(() => {
      showEasterEgg();
      scheduleEasterEggs();
    }, rand(7000, 13000));
  }

  /* =======================================================================
     9. INIT
     ======================================================================= */
  window.addEventListener('load', () => {
    initNoButtonPosition();
    setTimeout(autonomousMischief, 3000);
    setTimeout(scheduleEasterEggs, 6000);
  });

  // In case 'load' already fired before script executed
  if (document.readyState === 'complete') {
    initNoButtonPosition();
    setTimeout(autonomousMischief, 3000);
    setTimeout(scheduleEasterEggs, 6000);
  }

})();
