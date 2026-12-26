/* snow.js - Claude-style snowfall.
   Warm ivory flakes and clay starbursts drift over a soft cream drift,
   in the spirit of Claude: quiet, warm, and unhurried.
   Move to stir the air, click or tap for a small burst of sparks.
   The on/off toggle and reduced-motion preference are respected. */
(() => {
  'use strict';

  if (window.__snowToggleInstalled) return;
  window.__snowToggleInstalled = true;

  const STORAGE_KEY = 'snow-enabled';
  const IVORY = '250, 249, 245';
  const SAND = '232, 224, 208';
  const CLAY = '217, 119, 87';
  const CHARCOAL = '#141413';
  const COLUMN_WIDTH = 10;
  const MAX_GROUND_HEIGHT = 34;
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
  let sparks = [];
  let ground = [];
  let width = 0;
  let height = 0;
  let lastTime = 0;
  const pointer = { x: -999, y: -999, active: false };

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
    padding: '9px 16px',
    border: '1px solid rgba(20, 20, 19, 0.14)',
    borderRadius: '999px',
    background: '#faf9f5',
    color: CHARCOAL,
    font: '500 14px/1.2 ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    letterSpacing: '0.01em',
    cursor: 'pointer',
    boxShadow: '0 6px 24px rgba(20, 20, 19, 0.28)',
    transition: 'transform 160ms ease, box-shadow 160ms ease'
  });

  const hint = document.createElement('div');
  hint.id = 'snow-hint';
  hint.setAttribute('aria-hidden', 'true');
  hint.textContent = 'A quiet snowfall - move gently, click for a sparkle';
  Object.assign(hint.style, {
    position: 'fixed',
    left: '148px',
    bottom: '16px',
    zIndex: '9999',
    maxWidth: 'calc(100vw - 32px)',
    padding: '9px 14px',
    border: '1px solid rgba(250, 249, 245, 0.22)',
    borderRadius: '999px',
    background: 'rgba(20, 20, 19, 0.72)',
    color: '#f0eee6',
    font: 'italic 500 13.5px/1.2 Georgia, "Times New Roman", serif',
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

  function groundIndex(x) {
    return clamp(Math.floor(x / COLUMN_WIDTH), 0, Math.max(0, ground.length - 1));
  }

  function groundHeightAt(x) {
    return ground.length ? ground[groundIndex(x)] : 0;
  }

  function addToGround(x, amount) {
    if (!ground.length) return;
    const center = groundIndex(x);
    const weights = [0.25, 0.6, 1, 0.6, 0.25];
    for (let offset = -2; offset <= 2; offset += 1) {
      const index = center + offset;
      if (index >= 0 && index < ground.length) {
        ground[index] = Math.min(MAX_GROUND_HEIGHT, ground[index] + amount * weights[offset + 2]);
      }
    }
  }

  function makeFlake(initial) {
    const depth = Math.random();
    const sparkle = Math.random() < 0.12;
    return {
      x: Math.random() * width,
      y: initial ? Math.random() * height : -10 - Math.random() * 36,
      depth: depth,
      radius: sparkle ? 3.2 + depth * 3.4 : 0.8 + depth * 2.4,
      speed: 16 + depth * 52,
      phase: Math.random() * Math.PI * 2,
      sway: 8 + Math.random() * 18,
      opacity: 0.35 + depth * 0.6,
      sparkle: sparkle,
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.7,
      pushX: 0,
      pushY: 0
    };
  }

  function makeFlakes() {
    const count = clamp(Math.floor((width * height) / 15000), 70, 160);
    flakes = Array.from({ length: count }, () => makeFlake(true));
  }

  function layoutHint() {
    if (width < 640) {
      hint.style.left = '16px';
      hint.style.bottom = '64px';
    } else {
      hint.style.left = '148px';
      hint.style.bottom = '16px';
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
    makeFlakes();
    layoutHint();
  }

  function drawStarburst(x, y, radius, rotation, color, alpha) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.globalAlpha = alpha;
    context.strokeStyle = color;
    context.lineCap = 'round';
    context.lineWidth = Math.max(1, radius * 0.3);
    context.beginPath();
    for (let ray = 0; ray < 8; ray += 1) {
      const angle = (ray / 8) * Math.PI * 2;
      const inner = radius * 0.18;
      const outer = radius * (ray % 2 === 0 ? 1 : 0.72);
      context.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
      context.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    }
    context.stroke();
    context.restore();
  }

  function drawGround() {
    if (!ground.some((value) => value > 0.4)) return;
    const gradient = context.createLinearGradient(0, height - MAX_GROUND_HEIGHT, 0, height);
    gradient.addColorStop(0, 'rgba(' + IVORY + ', 0.92)');
    gradient.addColorStop(1, 'rgba(' + SAND + ', 0.78)');
    context.beginPath();
    context.moveTo(0, height);
    context.lineTo(0, height - ground[0]);
    for (let index = 1; index < ground.length; index += 1) {
      const x = index * COLUMN_WIDTH;
      const y = height - ground[index];
      const previousX = (index - 1) * COLUMN_WIDTH;
      const previousY = height - ground[index - 1];
      context.quadraticCurveTo(previousX, previousY, (previousX + x) / 2, (previousY + y) / 2);
    }
    context.lineTo(width, height);
    context.closePath();
    context.fillStyle = gradient;
    context.fill();
  }

  function burst(x, y) {
    for (let index = 0; index < 22; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const velocity = 40 + Math.random() * 150;
      sparks.push({
        x: x,
        y: y,
        velocityX: Math.cos(angle) * velocity,
        velocityY: Math.sin(angle) * velocity - 40,
        radius: 2.4 + Math.random() * 3.6,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 4,
        life: 1,
        clay: Math.random() < 0.65
      });
    }
  }

  function draw(now) {
    animationFrame = window.requestAnimationFrame(draw);
    if (document.hidden) {
      lastTime = now;
      return;
    }
    const delta = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
    lastTime = now;
    context.clearRect(0, 0, width, height);

    const gust = Math.sin(now * 0.00013) * 14 + Math.sin(now * 0.000041) * 9;

    for (let index = 0; index < ground.length; index += 1) {
      ground[index] = Math.max(0, ground[index] - delta * 0.05);
    }

    for (const flake of flakes) {
      flake.phase += delta * (0.5 + flake.depth * 0.7);
      flake.rotation += flake.spin * delta;
      flake.pushX *= Math.exp(-delta * 2.4);
      flake.pushY *= Math.exp(-delta * 2.4);

      if (pointer.active) {
        const dx = flake.x - pointer.x;
        const dy = flake.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const radius = 115;
        if (distance > 1 && distance < radius) {
          const influence = 1 - distance / radius;
          flake.pushX += ((dx / distance) * 130 - (dy / distance) * 55) * influence * delta;
          flake.pushY += ((dy / distance) * 70 + (dx / distance) * 35) * influence * delta;
        }
      }

      flake.x += (Math.sin(flake.phase) * flake.sway + gust * flake.depth + flake.pushX * 60) * delta;
      flake.y += (flake.speed + flake.pushY * 60) * delta;

      if (flake.x > width + 12) flake.x = -12;
      if (flake.x < -12) flake.x = width + 12;

      if (flake.y >= height - groundHeightAt(flake.x) - flake.radius) {
        addToGround(flake.x, 0.16 + flake.depth * 0.3);
        Object.assign(flake, makeFlake(false));
        continue;
      }

      const twinkle = 0.82 + 0.18 * Math.sin(now * 0.002 + flake.phase * 3);
      const alpha = clamp(flake.opacity * twinkle, 0, 1);
      if (flake.sparkle) {
        drawStarburst(flake.x, flake.y, flake.radius, flake.rotation,
          'rgba(' + CLAY + ', 1)', alpha);
      } else {
        const tone = flake.depth > 0.55 ? IVORY : SAND;
        context.globalAlpha = alpha;
        context.fillStyle = 'rgba(' + tone + ', 1)';
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalAlpha = 1;

    for (let index = sparks.length - 1; index >= 0; index -= 1) {
      const spark = sparks[index];
      spark.life -= delta * 0.9;
      if (spark.life <= 0) {
        sparks.splice(index, 1);
        continue;
      }
      spark.velocityY += 150 * delta;
      spark.velocityX *= Math.exp(-delta * 1.6);
      spark.x += spark.velocityX * delta;
      spark.y += spark.velocityY * delta;
      spark.rotation += spark.spin * delta;
      drawStarburst(spark.x, spark.y, spark.radius * spark.life, spark.rotation,
        'rgba(' + (spark.clay ? CLAY : IVORY) + ', 1)', spark.life);
    }

    drawGround();
  }

  function render() {
    button.innerHTML = '<span style="color:#d97757" aria-hidden="true">\u2733</span> Snow: ' +
      (enabled ? 'On' : 'Off');
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'Turn snow off' : 'Turn snow on');
    canvas.style.display = enabled ? 'block' : 'none';
    hint.style.display = enabled ? 'block' : 'none';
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

  button.addEventListener('click', () => {
    enabled = !enabled;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(enabled));
    } catch (error) {
      /* Storage is optional; the toggle still works for this visit. */
    }
    render();
  });
  button.addEventListener('mouseenter', () => {
    button.style.transform = 'translateY(-1px)';
    button.style.boxShadow = '0 10px 28px rgba(217, 119, 87, 0.35)';
  });
  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
    button.style.boxShadow = '0 6px 24px rgba(20, 20, 19, 0.28)';
  });

  window.addEventListener('pointermove', (event) => {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  window.addEventListener('pointerdown', (event) => {
    if (!enabled) return;
    const target = event.target;
    if (target && target.closest &&
        target.closest('a, button, input, textarea, select, label, [role="button"]')) {
      return;
    }
    burst(event.clientX, event.clientY);
  }, { passive: true });
  window.addEventListener('blur', () => {
    pointer.active = false;
  });
  document.addEventListener('mouseleave', () => {
    pointer.active = false;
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
