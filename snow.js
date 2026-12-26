/* snow.js — lightweight canvas snowfall with an on/off toggle. */
(() => {
  'use strict';

  if (window.__snowToggleInstalled) return;
  window.__snowToggleInstalled = true;

  const STORAGE_KEY = 'snow-enabled';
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
  let width = 0;
  let height = 0;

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

  const context = canvas.getContext('2d');
  if (!context) return;

  function makeFlakes() {
    const count = Math.min(160, Math.max(60, Math.floor(width / 10)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + Math.random() * 2.6,
      speed: 0.45 + Math.random() * 1.25,
      drift: Math.random() * Math.PI * 2,
      driftSpeed: 0.004 + Math.random() * 0.012,
      opacity: 0.45 + Math.random() * 0.55
    }));
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * ratio);
    canvas.height = Math.floor(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    makeFlakes();
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = '#ffffff';

    for (const flake of flakes) {
      flake.y += flake.speed;
      flake.drift += flake.driftSpeed;
      flake.x += Math.sin(flake.drift) * 0.45;

      if (flake.y > height + flake.radius) {
        flake.y = -flake.radius;
        flake.x = Math.random() * width;
      }
      if (flake.x > width + flake.radius) flake.x = -flake.radius;
      if (flake.x < -flake.radius) flake.x = width + flake.radius;

      context.globalAlpha = flake.opacity;
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }

    context.globalAlpha = 1;
    animationFrame = window.requestAnimationFrame(draw);
  }

  function render() {
    button.textContent = enabled ? '\u2744 Snow: On' : '\u2744 Snow: Off';
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'Turn snow off' : 'Turn snow on');
    canvas.style.display = enabled ? 'block' : 'none';

    if (enabled && animationFrame === null) {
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

  function init() {
    document.body.append(canvas, button);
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
