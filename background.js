/**
 * Living Background Engine:
 * 1. Interactive Canvas Constellation + Floating Energy Orbs + Click Pulse Waves
 * 2. Cursor Spotlight Grid Reveal
 * 3. Smooth Scroll & Mouse Parallax for Ornaments
 */
(function initLivingBackground() {
  const canvas = document.getElementById("bgCanvas");
  const spotlight = document.getElementById("cursorSpotlight");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
  const particles = [];
  const ripples = [];
  const palette = ["#38bdf8", "#818cf8", "#2dd4bf", "#c084fc"];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seedParticles();
  }

  function seedParticles() {
    particles.length = 0;
    const count = Math.min(Math.max(Math.floor((width * height) / 17000), 42), 95);
    for (let i = 0; i < count; i++) {
      const baseRadius = Math.random() * 2 + 0.9;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: baseRadius,
        color: palette[i % palette.length],
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.02
      });
    }
  }

  function updateOrnamentsParallax(clientX, clientY) {
    const ornaments = document.querySelectorAll(".ornament-parallax");
    const cx = (clientX - width / 2) || 0;
    const cy = (clientY - height / 2) || 0;
    ornaments.forEach((el) => {
      const speed = parseFloat(el.dataset.speed || "0.03");
      const scrollOffset = window.scrollY * speed * 1.4;
      el.style.transform = `translate3d(${cx * speed}px, ${cy * speed - scrollOffset}px, 0)`;
    });
  }

  window.addEventListener("mousemove", (e) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
    mouse.active = true;
    if (spotlight) {
      spotlight.style.opacity = "1";
      spotlight.style.background = `radial-gradient(520px circle at ${e.clientX}px ${e.clientY}px, rgba(56, 189, 248, 0.13), rgba(168, 85, 247, 0.05) 45%, transparent 72%)`;
    }
    updateOrnamentsParallax(e.clientX, e.clientY);
  });

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
    if (spotlight) spotlight.style.opacity = "0";
  });

  window.addEventListener("click", (e) => {
    if (prefersReducedMotion) return;
    ripples.push({
      x: e.clientX,
      y: e.clientY,
      radius: 4,
      maxRadius: 110,
      alpha: 0.5
    });
  });

  window.addEventListener("scroll", () => {
    updateOrnamentsParallax(mouse.tx > 0 ? mouse.tx : width / 2, mouse.ty > 0 ? mouse.ty : height / 2);
  }, { passive: true });

  let time = 0;

  function drawFlowingRibbons() {
    ctx.save();
    for (let r = 0; r < 2; r++) {
      ctx.beginPath();
      const baseY = height * (0.34 + r * 0.32);
      const amp = 34 + r * 16;
      const freq = 0.0028 + r * 0.0011;
      for (let x = 0; x <= width; x += 28) {
        const y =
          baseY +
          Math.sin(x * freq + time * (0.6 + r * 0.25)) * amp +
          Math.cos(x * 0.0014 - time * 0.4) * 18;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = r === 0 ? "rgba(56, 189, 248, 0.07)" : "rgba(192, 132, 252, 0.06)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    time += 0.014;

    if (mouse.active) {
      mouse.x += (mouse.tx - mouse.x) * 0.14;
      mouse.y += (mouse.ty - mouse.y) * 0.14;
    }

    drawFlowingRibbons();

    // Update and draw particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.speed;

      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }

      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;
      if (p.y < -20) p.y = height + 20;
      if (p.y > height + 20) p.y = -20;

      // Gentle cursor interaction
      let glowBoost = 0;
      if (mouse.active) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 170 && dist > 1) {
          const force = (170 - dist) / 170;
          glowBoost = force * 0.65;
          p.x += (dx / dist) * force * 0.85;
          p.y += (dy / dist) * force * 0.85;
        }
      }

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 125) {
          const alpha = (1 - dist / 125) * 0.16;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Connect particle to cursor
      if (mouse.active) {
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 165) {
          const alpha = (1 - mDist / 165) * 0.34;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      const pulse = (Math.sin(p.phase) + 1) * 0.5;
      const r = p.radius + pulse * 0.7 + glowBoost * 1.4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.32 + pulse * 0.35 + glowBoost * 0.3;
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Click ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.radius += 3.2;
      rp.alpha *= 0.94;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(45, 212, 191, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      if (rp.alpha < 0.02 || rp.radius >= rp.maxRadius) {
        ripples.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener("resize", resize);
  resize();
  animate();
})();
