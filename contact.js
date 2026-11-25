/* A slowly moving, regularly sampled surface for the contact section. */
(() => {
  'use strict';

  function mountContactField() {
    const section = document.getElementById('contact');
    const canvas = document.getElementById('contact-field');
    if (!section || !canvas || canvas.dataset.fieldMounted === 'true') return;

    let context;
    try { context = canvas.getContext('2d', { alpha: true }); } catch (_) { return; }
    if (!context) return;
    canvas.dataset.fieldMounted = 'true';

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const palette = Array.from({ length: 48 }, (_, index) => {
      const fraction = index / 47;
      // Violet through magenta, with restrained warm highlights at the right.
      const hue = fraction < 0.62
        ? 261 + (fraction / 0.62) * 62
        : 323 + ((fraction - 0.62) / 0.38) * 64;
      return `hsl(${hue % 360} 82% ${53 + fraction * 10}%)`;
    });

    let width = 1;
    let height = 1;
    let points = [];
    let frame = null;
    let lastFrameTime = null;
    let lastTickTime = null;
    let time = 0;
    let isVisible = false;
    let paused = document.body.classList.contains('motion-paused');
    let reduce = reducedMotion.matches;
    let sectionRect = null;
    const pointer = { x: 0, y: 0, target: 0, strength: 0 };
    const frameInterval = 1000 / 30;

    function canAnimate() {
      return isVisible && !document.hidden && !paused && !reduce;
    }

    function measure() {
      sectionRect = section.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(sectionRect.width));
      const nextHeight = Math.max(1, Math.round(sectionRect.height));
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      const pixelWidth = Math.round(nextWidth * pixelRatio);
      const pixelHeight = Math.round(nextHeight * pixelRatio);
      if (width === nextWidth && height === nextHeight &&
          canvas.width === pixelWidth && canvas.height === pixelHeight) return;

      width = nextWidth;
      height = nextHeight;
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const pointBudget = width < 600 ? 2300 : 5400;
      const spacing = Math.max(width < 600 ? 12 : 13, Math.sqrt(width * height / pointBudget));
      const columns = Math.ceil(width / spacing) + 12;
      const rows = Math.ceil(height / spacing) + 12;
      points = [];
      for (let row = 0; row <= rows; row += 1) {
        for (let column = 0; column <= columns; column += 1) {
          points.push({
            u: (column / columns) * 2.34 - 1.17,
            v: (row / rows) * 2.34 - 1.17,
            glint: (column * 7 + row * 11) % 19 === 0,
          });
        }
      }
      draw();
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      const phase = time * 0.115;
      const rippleRadius = Math.min(width, height) * 0.31;
      const halfWidth = width * 0.5;
      const halfHeight = height * 0.5;

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        const { u, v } = point;
        const wave = Math.sin(u * 3.1 + v * 2.4 + phase);
        const crossingWave = Math.cos(v * 4.25 - u * 1.15 - phase * 0.72);
        const depth = wave * 0.67 + crossingWave * 0.33;
        let x = halfWidth + u * halfWidth + Math.sin(v * 3 + phase * 0.6) * width * 0.043;
        let y = halfHeight + v * halfHeight + depth * height * 0.09;

        if (pointer.strength > 0.002) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const envelope = Math.max(0, 1 - distance / rippleRadius);
          const displacement = Math.sin(distance * 0.027 - phase * 3) * envelope * envelope * pointer.strength * 7;
          x += dx / (distance || 1) * displacement;
          y += dy / (distance || 1) * displacement;
        }
        if (x < -5 || x > width + 5 || y < -5 || y > height + 5) continue;

        const nx = (x - halfWidth) / (width * 0.34);
        const ny = (y - height * 0.49) / (height * 0.31);
        const centreDistance = Math.sqrt(nx * nx + ny * ny);
        const quietCentre = Math.min(1, Math.max(0.018, (centreDistance - 0.35) / 0.82));
        const edgeDistance = Math.min(x, width - x, y, height - y);
        const edgeFade = Math.min(1, Math.max(0, edgeDistance / 45));
        const ridge = (depth + 1) * 0.5;
        const alpha = (0.28 + ridge * 0.62) * quietCentre * edgeFade;
        if (alpha < 0.009) continue;

        const colourIndex = Math.round(Math.max(0, Math.min(1, x / width * 0.79 + ridge * 0.21)) * (palette.length - 1));
        const radius = (width < 600 ? 0.85 : 0.95) + ridge * 0.85;
        context.fillStyle = palette[colourIndex];
        if (point.glint && ridge > 0.55) {
          context.globalAlpha = alpha * 0.2;
          context.beginPath();
          context.arc(x, y, radius * 3.8, 0, Math.PI * 2);
          context.fill();
        }
        context.globalAlpha = alpha;
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalAlpha = 1;
    }

    function tick(timestamp) {
      frame = null;
      if (!canAnimate()) return;
      // Advance the surface clock from real RAF deltas, independently of the
      // render throttle. This never recounts a throttle's carried remainder.
      const elapsedTick = lastTickTime === null ? 0 : timestamp - lastTickTime;
      time += Math.min(elapsedTick, 100) / 1000;
      lastTickTime = timestamp;
      if (lastFrameTime === null || timestamp - lastFrameTime >= frameInterval - 0.0001) {
        lastFrameTime = timestamp;
        pointer.strength += (pointer.target - pointer.strength) * 0.075;
        draw();
      }
      frame = window.requestAnimationFrame(tick);
    }

    function updatePlayback() {
      if (canAnimate()) {
        if (frame === null) {
          lastFrameTime = null;
          lastTickTime = null;
          frame = window.requestAnimationFrame(tick);
        }
      } else {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        lastFrameTime = null;
        lastTickTime = null;
        if (paused || reduce) {
          pointer.strength = 0;
          draw();
        }
      }
    }

    section.addEventListener('pointerenter', () => {
      sectionRect = section.getBoundingClientRect();
    }, { passive: true });
    section.addEventListener('pointermove', (event) => {
      if (!canAnimate() || event.pointerType === 'touch' || !sectionRect) return;
      pointer.x = event.clientX - sectionRect.left;
      pointer.y = event.clientY - sectionRect.top;
      pointer.target = 1;
    }, { passive: true });
    section.addEventListener('pointerleave', () => { pointer.target = 0; }, { passive: true });
    window.addEventListener('scroll', () => {
      if (isVisible) sectionRect = section.getBoundingClientRect();
    }, { passive: true });
    document.addEventListener('visibilitychange', updatePlayback);
    window.addEventListener('ambient-motion-change', (event) => {
      if (typeof event.detail?.paused !== 'boolean') return;
      paused = event.detail.paused;
      updatePlayback();
    });
    const onMotionPreference = (event) => {
      reduce = event.matches;
      updatePlayback();
    };
    if (reducedMotion.addEventListener) reducedMotion.addEventListener('change', onMotionPreference);
    else reducedMotion.addListener(onMotionPreference);

    measure();
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(section);
    else window.addEventListener('resize', measure, { passive: true });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        isVisible = entries[0].isIntersecting;
        if (isVisible) sectionRect = section.getBoundingClientRect();
        updatePlayback();
      }, { threshold: 0 }).observe(section);
    } else {
      isVisible = true;
      updatePlayback();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountContactField, { once: true });
  } else mountContactField();
})();
