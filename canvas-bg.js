/**
 * Interactive Neural/Particle Canvas Background
 * High-performance, lightweight, dark-aesthetic canvas network
 */

(function () {
  'use strict';

  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;
  let particles = [];
  let mouse = { x: null, y: null, radius: 150 };

  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initParticles();
  }

  function initParticles() {
    particles = [];
    // Adjust density based on screen size (max ~60 on desktop for smooth 60fps)
    const particleCount = prefersReducedMotion ? 20 : Math.min(Math.floor((width * height) / 22000), 55);

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * (prefersReducedMotion ? 0.2 : 0.6),
        vy: (Math.random() - 0.5) * (prefersReducedMotion ? 0.2 : 0.6),
        radius: Math.random() * 1.8 + 1.0,
        baseAlpha: Math.random() * 0.4 + 0.2,
        color: Math.random() > 0.6 ? 'rgba(99, 102, 241,' : (Math.random() > 0.5 ? 'rgba(139, 92, 246,' : 'rgba(56, 189, 248,')
      });
    }
  }

  function drawParticles() {
    ctx.clearRect(0, 0, width, height);

    const maxDist = 130;
    const maxDistSq = maxDist * maxDist;

    // Draw connecting neural lines
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];

      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / maxDist) * 0.18;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      }

      // Draw particle node
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
      ctx.fillStyle = `${p1.color} ${p1.baseAlpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(99, 102, 241, 0.4)';
      ctx.fill();
      ctx.shadowBlur = 0;

      // Update positions
      if (!prefersReducedMotion) {
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Soft bounce on edges
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Subtle mouse interaction
        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p1.x - mouse.x;
          const mdy = p1.y - mouse.y;
          const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mDist < mouse.radius) {
            const force = (1 - mDist / mouse.radius) * 0.4;
            p1.x += (mdx / mDist) * force;
            p1.y += (mdy / mDist) * force;
          }
        }
      }
    }

    animationFrameId = requestAnimationFrame(drawParticles);
  }

  // Mouse move listener with passive flag
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Debounced resize
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(resizeCanvas, 150);
  }, { passive: true });

  // Pause when tab is not visible to save battery
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrameId);
    } else {
      drawParticles();
    }
  });

  // Initialize
  resizeCanvas();
  drawParticles();
})();
