/* snow.js — interactive snowfall: move to catch flakes in cupped hands,
   watch the pile grow, then click/tap to drop it onto the ground pile.
   The on/off toggle and reduced-motion preference are respected. */
(() => {
  'use strict';

  if (window.__snowToggleInstalled) return;
  window.__snowToggleInstalled = true;

  const STORAGE_KEY = 'snow-enabled';
  const COLUMN_WIDTH = 8;
  const MAX_CAUGHT = 120;
  const MAX_GROUND_HEIGHT = 52;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let stored = null;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    stored = null;
  }

  let enabled = stored === null ? !prefersReducedMotion : stored === 'true';
  let animationFrame = null;
  let flakes = [];
  let caught = [];
  let ground = [];
  let width = 0;
  let height = 0;
  let lastTime = 0;

  const hand = {
    x: -999,
    y: -999,
    velocityX: 0,
    velocityY: 0,
    tilt: 0,
    active: false,
    lastSeen: 0
  };

  const canvas = document.createElement('canvas');
  canvas.id = 'snow-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'fixed',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: '9998'
  });

  const button = document.createElement('button');
  button.id = 'snow-toggle';
  button.type = 'button';
  Object.assign(button.style, {
    position: 'fixed',
    left: '16px',
    bottom: '16px',
    zIndex: '9999',
    padding: '8px 14px',
    border: '1px solid rgba(255, 255, 255, 0.35)',
    borderRadius: '999px',
    background: 'rgba(10, 18, 32, 0.82)',
    color: '#ffffff',
    font: '600 14px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif',
    cursor: 'pointer',
    backdropFilter: 'blur(6px)'
  });

  const hint = document.createElement('div');
  hint.id = 'snow-hint';
  hint.setAttribute('aria-hidden', 'true');
  Object.assign(hint.style, {
    position: 'fixed',
    left: '152px',
    bottom: '16px',
    zIndex: '9999',
    maxWidth: 'calc(100vw - 32px)',
    padding: '8px 12px',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    borderRadius: '999px',
    background: 'rgba(10, 18, 32, 0.62)',
    color: '#ffffff',
    font: '500 13px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif',
    pointerEvents: 'none',
    backdropFilter: 'blur(6px)',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis'
  });

  const context = canvas.getContext('2d');
  if (!context) return;

  function clamp(value, minimum, maximum) {
    return Math.max(minimum, Math.min(maximum, value));
  }

  function pileHeight() {
    return caught.length ? Math.min(34, 5 + caught.length * 0.32) : 0;
  }

  function pileHalfWidth() {
    return Math.min(54, 28 + caught.length * 0.24);
  }

  function groundIndex(x) {
    return clamp(Math.floor(x / COLUMN_WIDTH), 0, Math.max(0, ground.length - 1));
  }

  function groundHeightAt(x) {
    return ground.length ? ground[groundIndex(x)] : 0;
  }

  function addToGround(x, amount) {
    if (!ground.length) return;
    const center = groundIndex(x);
    const weights = [0.22, 0.58, 1, 0.58, 0.22];
    for (let offset = -2; offset <= 2; offset += 1) {
      const index = center + offset;
      if (index >= 0 && index < ground.length) {
        ground[index] = Math.min(MAX_GROUND_HEIGHT, ground[index] + amount * weights[offset + 2]);
      }
    }
  }

  function makeFlake(initial) {
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : -8 - Math.random() * 32,
      radius: 1 + Math.random() * 2.7,
      speed: 36 + Math.random() * 82,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.45 + Math.random() * 1.05,
      opacity: 0.45 + Math.random() * 0.55,
      velocityX: 0,
      velocityY: 0,
      falling: false
    };
  }

  function resetFlake(flake) {
    Object.assign(flake, makeFlake(false));
  }

  function makeFlakes() {
    const count = Math.min(150, Math.max(60, Math.floor(width / 9)));
    flakes = Array.from({ length: count }, () => makeFlake(true));
  }

  function layoutHint() {
    if (width < 640) {
      hint.style.left = '16px';
      hint.style.bottom = '62px';
    } else {
      hint.style.left = '152px';
      hint.style.bottom = '16px';
    }
  }

  function updateHint() {
    hint.style.display = enabled ? 'block' : 'none';
    if (!enabled) return;
    if (caught.length >= MAX_CAUGHT) {
      hint.textContent = '\uD83E\uDD32 Pile full (' + caught.length + ') \u2014 click to drop it';
    } else if (caught.length) {
      hint.textContent = '\uD83E\uDD32 Caught ' + caught.length + ' \u2014 click to drop the pile';
    } else {
      hint.textContent = '\uD83E\uDD32 Move to catch snow in your hands';
    }
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const oldGround = ground;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columns = Math.ceil(width / COLUMN_WIDTH) + 1;
    ground = new Array(columns).fill(0);
    if (oldGround.length) {
      for (let index = 0; index < columns; index += 1) {
        const oldIndex = Math.floor((index / columns) * oldGround.length);
        ground[index] = oldGround[oldIndex] || 0;
      }
    }
    if (!flakes.length) makeFlakes();
    layoutHint();
  }

  function catchFlake(flake) {
    caught.push({
      offset: clamp((flake.x - hand.x) / 48, -1, 1),
      depth: Math.random(),
      radius: flake.radius,
      opacity: flake.opacity
    });
    updateHint();
  }

  function dropPile() {
    if (!caught.length) return;
    const halfWidth = pileHalfWidth();
    const moundHeight = pileHeight();
    for (const snow of caught) {
      flakes.push({
        x: hand.x + snow.offset * halfWidth * 0.9,
        y: hand.y - moundHeight * (1 - Math.abs(snow.offset)) * 0.7,
        radius: snow.radius,
        speed: 0,
        drift: Math.random() * Math.PI * 2,
        driftSpeed: 0.5,
        opacity: snow.opacity,
        velocityX: snow.offset * 62 + (Math.random() - 0.5) * 34,
        velocityY: 24 + Math.random() * 46,
        falling: true
      });
    }
    caught = [];
    updateHint();
  }

  function drawGround() {
    if (!ground.some((value) => value > 0.4)) return;
    context.beginPath();
    context.moveTo(0, height);
    for (let index = 0; index < ground.length; index += 1) {
      context.lineTo(index * COLUMN_WIDTH, height - ground[index]);
    }
    context.lineTo(width, height);
    context.closePath();
    context.fillStyle = 'rgba(255, 255, 255, 0.94)';
    context.fill();
    context.strokeStyle = 'rgba(186, 220, 255, 0.85)';
    context.lineWidth = 1.5;
    context.stroke();
  }

  function drawHand(now) {
    if (!hand.active) return;
    const idle = now - hand.lastSeen;
    if (idle > 4000 && !caught.length) return;

    const alpha = caught.length || idle < 3000 ? 1 : 1 - (idle - 3000) / 1000;
    const targetTilt = clamp(hand.velocityX / 1100, -0.28, 0.28);
    hand.tilt += (targetTilt - hand.tilt) * 0.12;

    context.save();
    context.globalAlpha = clamp(alpha, 0, 1);
    context.translate(hand.x, hand.y + 18);
    context.rotate(hand.tilt);
    context.font = '54px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.shadowColor = 'rgba(0, 0, 0, 0.35)';
    context.shadowBlur = 8;
    context.shadowOffsetY = 3;
    context.fillText('\uD83E\uDD32', 0, 10);
    context.shadowColor = 'transparent';
    context.shadowBlur = 0;
    context.shadowOffsetY = 0;

    if (caught.length) {
      const halfWidth = pileHalfWidth();
      const moundHeight = pileHeight();
      context.beginPath();
      context.moveTo(-halfWidth, -10);
      context.bezierCurveTo(
        -halfWidth * 0.55, -10 - moundHeight,
        halfWidth * 0.55, -10 - moundHeight,
        halfWidth, -10
      );
      context.quadraticCurveTo(0, -1, -halfWidth, -10);
      context.closePath();
      context.fillStyle = 'rgba(255, 255, 255, 0.97)';
      context.fill();
      context.strokeStyle = 'rgba(186, 220, 255, 0.9)';
      context.lineWidth = 1.25;
      context.stroke();

      context.fillStyle = '#ffffff';
      for (const snow of caught) {
        const x = snow.offset * halfWidth * 0.88;
        const surface = (1 - snow.offset * snow.offset) * moundHeight;
        const y = -10 - surface * (0.3 + snow.depth * 0.62);
        context.globalAlpha = clamp(alpha, 0, 1) * snow.opacity;
        context.beginPath();
        context.arc(x, y, Math.max(1, snow.radius * 0.72), 0, Math.PI * 2);
        context.fill();
      }
    }
    context.restore();
    context.globalAlpha = 1;
  }

  function draw(now) {
    const delta = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    context.clearRect(0, 0, width, height);

    const handIsFresh = hand.active && now - hand.lastSeen < 4000;
    const catchY = hand.y + 2 - pileHeight() * 0.75;
    const catchHalfWidth = Math.max(42, pileHalfWidth() + 8);
    hand.velocityX *= Math.exp(-delta * 5);
    hand.velocityY *= Math.exp(-delta * 5);

    for (let index = 0; index < ground.length; index += 1) {
      ground[index] = Math.max(0, ground[index] - delta * 0.045);
    }

    context.fillStyle = '#ffffff';
    for (let index = flakes.length - 1; index >= 0; index -= 1) {
      const flake = flakes[index];
      const previousY = flake.y;

      if (flake.falling) {
        flake.velocityY += 540 * delta;
        flake.x += flake.velocityX * delta;
        flake.y += flake.velocityY * delta;
      } else {
        flake.drift += flake.driftSpeed * delta;
        flake.x += Math.sin(flake.drift) * 17 * delta;
        flake.y += flake.speed * delta;

        if (handIsFresh) {
          const dx = flake.x - hand.x;
          const dy = flake.y - hand.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 1 && distance < 125) {
            const influence = 1 - distance / 125;
            flake.x += hand.velocityX * delta * 0.2 * influence;
            flake.x += (dx / distance) * 15 * delta * influence;
            flake.y += hand.velocityY * delta * 0.045 * influence;
          }
        }
      }

      if (flake.x > width + flake.radius) flake.x = -flake.radius;
      if (flake.x < -flake.radius) flake.x = width + flake.radius;

      const caughtByHand = !flake.falling && handIsFresh &&
        caught.length < MAX_CAUGHT &&
        previousY <= catchY && flake.y >= catchY &&
        Math.abs(flake.x - hand.x) <= catchHalfWidth;

      if (caughtByHand) {
        catchFlake(flake);
        resetFlake(flake);
        continue;
      }

      if (flake.y >= height - groundHeightAt(flake.x) - flake.radius) {
        addToGround(flake.x, flake.falling ? 1.05 : 0.5 + flake.radius * 0.24);
        if (flake.falling) {
          flakes.splice(index, 1);
          continue;
        }
        resetFlake(flake);
        continue;
      }

      context.globalAlpha = flake.opacity;
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }

    context.globalAlpha = 1;
    drawGround();
    drawHand(now);
    animationFrame = window.requestAnimationFrame(draw);
  }

  function render() {
    button.textContent = enabled ? '\u2744 Snow: On' : '\u2744 Snow: Off';
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'Turn snow off' : 'Turn snow on');
    canvas.style.display = enabled ? 'block' : 'none';
    updateHint();

    if (enabled && animationFrame === null) {
      lastTime = 0;
      animationFrame = window.requestAnimationFrame(draw);
    }
    if (!enabled && animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
      context.clearRect(0, 0, width, height);
    }
  }

  function updateHand(event) {
    if (!enabled) return;
    const now = window.performance.now();
    const nextX = event.clientX;
    const nextY = event.clientY - (event.pointerType === 'touch' ? 76 : 0);
    const elapsed = (now - hand.lastSeen) / 1000;

    if (hand.active && elapsed > 0.008 && elapsed < 0.25) {
      const instantX = clamp((nextX - hand.x) / elapsed, -1700, 1700);
      const instantY = clamp((nextY - hand.y) / elapsed, -1700, 1700);
      hand.velocityX = hand.velocityX * 0.55 + instantX * 0.45;
      hand.velocityY = hand.velocityY * 0.55 + instantY * 0.45;
    } else {
      hand.velocityX = 0;
      hand.velocityY = 0;
    }

    hand.x = nextX;
    hand.y = nextY;
    hand.active = true;
    hand.lastSeen = now;
  }

  button.addEventListener('click', () => {
    enabled = !enabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch (error) {
      /* Storage is optional; the toggle still works for this visit. */
    }
    render();
  });

  window.addEventListener('pointermove', updateHand, { passive: true });
  window.addEventListener('pointerdown', (event) => {
    updateHand(event);
    if (!enabled || !caught.length) return;
    const target = event.target;
    if (target && target.closest &&
        target.closest('a, button, input, textarea, select, label, [role="button"]')) {
      return;
    }
    dropPile();
  }, { passive: true });
  window.addEventListener('blur', () => {
    hand.active = false;
  });

  function init() {
    document.body.append(canvas, hint, button);
    resize();
    render();
    window.addEventListener('resize', resize, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
