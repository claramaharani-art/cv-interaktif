/**
 * Morphing Custom Cursor Engine:
 * - Berubah bentuk otomatis saat menyentuh elemen dengan [data-cursor]
 *   (default, pointer, slide, text, view, spark)
 * - Efek magnetic pull halus pada tombol [.magnetic]
 * - Jejak partikel mikro & ripple saat klik
 * - Mode gaya kursor dapat diganti (Aura -> Neon -> Minimal) lewat tombol navbar
 */
(function initMorphingCursor() {
  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  const label = document.getElementById("cursorLabel");
  const styleBtn = document.getElementById("btnCursorStyle");
  const styleNameEl = document.getElementById("cursorModeName");

  if (!dot || !ring || isTouchDevice) {
    document.body.classList.remove("cursor-enabled");
    if (dot) dot.style.display = "none";
    if (ring) ring.style.display = "none";
    return;
  }

  const cursorThemes = [
    { id: "aura", name: "Aura" },
    { id: "neon", name: "Neon" },
    { id: "minimal", name: "Minimal" }
  ];
  let themeIndex = 0;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;
  let dotX = mouseX;
  let dotY = mouseY;
  let planeAngle = -35;
  let targetAngle = -35;
  let currentMode = "default";
  let lastTrailTime = 0;

  function applyTheme(idx) {
    const theme = cursorThemes[idx];
    document.body.dataset.cursorTheme = theme.id;
    if (styleNameEl) styleNameEl.textContent = theme.name;
  }

  applyTheme(themeIndex);

  if (styleBtn) {
    styleBtn.addEventListener("click", () => {
      themeIndex = (themeIndex + 1) % cursorThemes.length;
      applyTheme(themeIndex);
      if (window.showToast) {
        window.showToast(`Gaya kursor diubah ke mode ${cursorThemes[themeIndex].name}`);
      }
    });
  }

  function setCursorState(mode, text = "") {
    if (currentMode === mode && label.textContent === text) return;
    currentMode = mode;
    ring.dataset.state = mode;
    dot.dataset.state = mode;
    label.textContent = text;
  }

  function spawnTrailParticle(x, y) {
    const now = performance.now();
    if (now - lastTrailTime < 34) return;
    lastTrailTime = now;

    const particle = document.createElement("span");
    particle.className = "cursor-trail-dot";
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    document.body.appendChild(particle);

    setTimeout(() => {
      particle.remove();
    }, 480);
  }

  window.addEventListener("mousemove", (e) => {
    const dx = e.clientX - mouseX;
    const dy = e.clientY - mouseY;
    if (Math.hypot(dx, dy) > 2.2) {
      targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    }

    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.opacity = "1";
    ring.style.opacity = "1";

    if (document.body.dataset.cursorTheme !== "minimal") {
      spawnTrailParticle(mouseX, mouseY);
    }

    const target = e.target.closest("[data-cursor]");
    if (target) {
      const mode = target.dataset.cursor || "pointer";
      const customText = target.dataset.cursorText || "";
      setCursorState(mode, customText);
    } else if (e.target.closest("a, button, input, textarea, select")) {
      setCursorState("pointer", "");
    } else {
      setCursorState("default", "");
    }
  });

  window.addEventListener("mouseleave", () => {
    dot.style.opacity = "0";
    ring.style.opacity = "0";
  });

  window.addEventListener("mousedown", () => {
    ring.classList.add("is-pressed");
    dot.classList.add("is-pressed");
  });

  window.addEventListener("mouseup", () => {
    ring.classList.remove("is-pressed");
    dot.classList.remove("is-pressed");
  });

  // Magnetic hover attachment (delegated for dynamic elements)
  document.addEventListener("mousemove", (e) => {
    const mag = e.target.closest(".magnetic");
    if (!mag) return;
    const rect = mag.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
    mag.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  });

  document.addEventListener("mouseout", (e) => {
    const mag = e.target.closest(".magnetic");
    if (mag && !mag.contains(e.relatedTarget)) {
      mag.style.transform = "";
    }
  });

  function shortestAngleDiff(from, to) {
    let diff = ((to - from + 180) % 360) - 180;
    if (diff < -180) diff += 360;
    return diff;
  }

  function loop() {
    dotX += (mouseX - dotX) * 0.45;
    dotY += (mouseY - dotY) * 0.45;
    ringX += (mouseX - ringX) * 0.17;
    ringY += (mouseY - ringY) * 0.17;

    planeAngle += shortestAngleDiff(planeAngle, targetAngle) * 0.22;

    const ringOffsetY = currentMode === "slide" || currentMode === "view" || currentMode === "spark" ? -30 : 0;
    dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) rotate(${planeAngle.toFixed(1)}deg)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY + ringOffsetY}px, 0) translate(-50%, -50%)`;

    requestAnimationFrame(loop);
  }

  loop();
})();
