/**
 * Main CV App Controller:
 * - Render seluruh data CV (Profil, Pengalaman, Keahlian, Proyek, Pendidikan, Kontak)
 * - Slide Interaktif Pengalaman Kerja + Nested "Slide Terbaru" per pengalaman
 * - Filter Proyek, Form Kontak, Kustomisasi CV Langsung, & Scroll Reveal
 */
(function initApp() {
  let cvData = loadCvData();
  let activeProjectCategory = "Semua";

  // State Slide Pengalaman
  let currentExpIndex = 0;
  let currentSubSlideIndex = 0;
  let touchStartX = 0;

  // Toast helper
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  window.showToast = function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  };

  function getMonogram(name) {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || "")
      .join("") || "CV";
  }

  function renderProfile() {
    const p = cvData.profile;
    document.getElementById("navBrandName").textContent = p.brand || "CV.DEV";
    document.getElementById("heroName").textContent = p.name;
    document.getElementById("heroRole").textContent = p.role;
    document.getElementById("heroSummary").textContent = p.summary;
    document.getElementById("heroAvailability").textContent = p.availability;
    document.getElementById("heroLocation").textContent = p.location;
    document.getElementById("heroFocus").textContent = p.focus;
    document.getElementById("heroStatusBadge").textContent = p.statusBadge;
    document.getElementById("avatarMonogram").textContent = getMonogram(p.name);
    document.getElementById("footerName").textContent = p.name;
    document.getElementById("footerYear").textContent = new Date().getFullYear();

    // Stats
    const statsEl = document.getElementById("heroStats");
    statsEl.innerHTML = p.stats
      .map(
        (s) => `
      <div class="stat-item" data-cursor="spark" data-cursor-text="STAT">
        <span class="stat-val">${s.value}</span>
        <span class="stat-lbl">${s.label}</span>
      </div>`
      )
      .join("");

    // About section
    document.getElementById("aboutBio1").textContent = p.bio1;
    document.getElementById("aboutBio2").textContent = p.bio2;

    document.getElementById("aboutHighlights").innerHTML = p.highlights
      .map(
        (h) => `
      <div class="highlight-chip">
        <strong>✦ ${h.label}</strong>
        <span>${h.desc}</span>
      </div>`
      )
      .join("");

    const infoItems = p.personalInfo.map((item) =>
      item.label === "Email" ? { ...item, value: p.email } : item
    );
    document.getElementById("personalInfoList").innerHTML = infoItems
      .map(
        (item) => `
      <li>
        <span class="info-key">${item.label}</span>
        <span class="info-val">${item.value}</span>
      </li>`
      )
      .join("");

    document.getElementById("languagePills").innerHTML = p.languages
      .map(
        (l) => `
      <span class="lang-pill">
        <strong>${l.name}</strong> · ${l.level}
      </span>`
      )
      .join("");

    // Contact Channels
    const channels = p.socials.map((s) =>
      s.label === "Email" ? { ...s, value: p.email, href: `mailto:${p.email}` } : s
    );
    document.getElementById("contactChannels").innerHTML = channels
      .map((c) =>
        c.copyable
          ? `<button class="channel-item" type="button" data-copy="${c.value}" data-cursor="spark" data-cursor-text="SALIN">
               <span class="channel-lbl">${c.label}</span>
               <span class="channel-val">${c.value}</span>
               <span class="channel-action">Salin ❐</span>
             </button>`
          : `<a class="channel-item" href="${c.href}" target="_blank" rel="noopener noreferrer" data-cursor="pointer">
               <span class="channel-lbl">${c.label}</span>
               <span class="channel-val">${c.value}</span>
               <span class="channel-action">Buka ↗</span>
             </a>`
      )
      .join("");

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(btn.dataset.copy);
          window.showToast(`Email ${btn.dataset.copy} disalin ke clipboard!`);
        } catch {
          window.showToast(`Email: ${btn.dataset.copy}`);
        }
      });
    });
  }

  function renderExperiences() {
    const container = document.getElementById("experienceTimeline");
    container.innerHTML = cvData.experiences
      .map((exp, idx) => {
        const latestSub = exp.slides[0];
        return `
        <article class="exp-card glass-card reveal ${exp.isLatest ? "is-latest-card" : ""}"
                 tabindex="0"
                 role="button"
                 data-exp-index="${idx}"
                 data-cursor="slide"
                 data-cursor-text="${exp.isLatest ? "SLIDE TERBARU ↗" : "BUKA SLIDE ↗"}">
          <div class="exp-node" aria-hidden="true"><span></span></div>
          <div class="exp-card-top">
            <div>
              <div class="exp-badges">
                <span class="badge-period">${exp.period}</span>
                ${exp.isLatest ? '<span class="badge-latest">✦ TERBARU</span>' : ""}
                <span class="badge-type">${exp.location}</span>
              </div>
              <h3 class="exp-role">${exp.role}</h3>
              <p class="exp-company">${exp.company} · <span>${exp.type}</span></p>
            </div>
            <span class="exp-slide-cta">
              Lihat ${exp.slides.length} Slide Terbaru →
            </span>
          </div>

          <p class="exp-summary">${exp.summary}</p>

          ${
            latestSub
              ? `<div class="exp-preview-strip">
                   <span class="preview-tag">${latestSub.tag}</span>
                   <span class="preview-title">${latestSub.title}</span>
                 </div>`
              : ""
          }

          <div class="tech-tags">
            ${exp.tech.slice(0, 5).map((t) => `<span class="tech-tag">${t}</span>`).join("")}
            ${exp.tech.length > 5 ? `<span class="tech-tag">+${exp.tech.length - 5}</span>` : ""}
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll(".exp-card").forEach((card) => {
      const openHandler = () => {
        const idx = parseInt(card.dataset.expIndex, 10);
        openExperienceSlide(idx, 0);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  function renderSkills() {
    const container = document.getElementById("skillsContainer");
    container.innerHTML = cvData.skills
      .map(
        (group) => `
      <div class="glass-card ornamental-card skill-group reveal" data-cursor="pointer">
        <span class="corner tl"></span><span class="corner br"></span>
        <div class="skill-group-head">
          <span class="skill-icon">${group.icon}</span>
          <h3>${group.category}</h3>
        </div>
        <div class="skill-bars">
          ${group.items
            .map(
              (skill) => `
            <div class="skill-item">
              <div class="skill-meta">
                <span>${skill.name}</span>
                <span class="skill-pct">${skill.level}%</span>
              </div>
              <div class="skill-track">
                <div class="skill-fill" style="--target-width: ${skill.level}%"></div>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>`
      )
      .join("");
  }

  function renderProjects() {
    const filtersEl = document.getElementById("projectFilters");
    const gridEl = document.getElementById("projectsGrid");

    const categories = ["Semua", ...new Set(cvData.projects.map((p) => p.category))];
    filtersEl.innerHTML = categories
      .map(
        (cat) => `
      <button class="filter-pill ${cat === activeProjectCategory ? "active" : ""}"
              type="button"
              data-cat="${cat}"
              data-cursor="pointer">
        ${cat}
      </button>`
      )
      .join("");

    filtersEl.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectCategory = btn.dataset.cat;
        renderProjects();
        observeReveals();
      });
    });

    const filtered =
      activeProjectCategory === "Semua"
        ? cvData.projects
        : cvData.projects.filter((p) => p.category === activeProjectCategory);

    gridEl.innerHTML = filtered
      .map(
        (proj) => `
      <article class="project-card glass-card reveal" data-cursor="view" data-cursor-text="PROYEK ✦">
        <div class="project-top">
          <span class="project-cat">${proj.category}</span>
          <span class="project-year">${proj.year}</span>
        </div>
        <h3>${proj.title}</h3>
        <p>${proj.desc}</p>
        <div class="project-highlight">✦ ${proj.highlight}</div>
        <div class="tech-tags">
          ${proj.tags.map((t) => `<span class="tech-tag">${t}</span>`).join("")}
        </div>
      </article>`
      )
      .join("");
  }

  function renderEducationAndCerts() {
    document.getElementById("educationList").innerHTML = cvData.education
      .map(
        (edu) => `
      <div class="glass-card ornamental-card reveal" data-cursor="text">
        <span class="corner tl"></span><span class="corner br"></span>
        <span class="badge-period">${edu.period}</span>
        <h3 class="edu-degree">${edu.degree}</h3>
        <p class="edu-school">${edu.school}</p>
        <p class="edu-detail">${edu.detail}</p>
      </div>`
      )
      .join("");

    document.getElementById("certificationList").innerHTML = cvData.certifications
      .map(
        (cert) => `
      <div class="glass-card cert-item reveal" data-cursor="spark" data-cursor-text="SERTIFIKAT">
        <div>
          <h4>${cert.title}</h4>
          <p>${cert.issuer}</p>
        </div>
        <span class="cert-year">${cert.year}</span>
      </div>`
      )
      .join("");
  }

  // =========================================================
  // EXPERIENCE INTERACTIVE SLIDE DRAWER + NESTED LATEST SLIDES
  // =========================================================
  const overlay = document.getElementById("expSlideOverlay");
  const slideViewport = document.getElementById("slideViewport");
  const subSlideCard = document.getElementById("subSlideCard");

  function openExperienceSlide(expIdx = 0, subIdx = 0) {
    currentExpIndex = Math.max(0, Math.min(expIdx, cvData.experiences.length - 1));
    currentSubSlideIndex = subIdx;
    renderSlideModal("in");
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeExperienceSlide() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderSubSlide(direction = "next") {
    const exp = cvData.experiences[currentExpIndex];
    const slides = exp.slides || [];
    if (!slides.length) return;

    if (currentSubSlideIndex < 0) currentSubSlideIndex = slides.length - 1;
    if (currentSubSlideIndex >= slides.length) currentSubSlideIndex = 0;

    const item = slides[currentSubSlideIndex];
    subSlideCard.classList.remove("slide-anim-next", "slide-anim-prev");
    void subSlideCard.offsetWidth; // trigger reflow
    subSlideCard.classList.add(direction === "prev" ? "slide-anim-prev" : "slide-anim-next");

    subSlideCard.innerHTML = `
      <div class="subslide-top">
        <span class="subslide-badge">${item.tag}</span>
        <span class="subslide-date">${item.date}</span>
      </div>
      <h3 class="subslide-title">${item.title}</h3>
      <p class="subslide-desc">${item.description}</p>
      <div class="subslide-impact">
        <strong>Dampak Terukur:</strong> ${item.impact}
      </div>
      <div class="subslide-chips">
        ${item.highlights.map((h) => `<span>✦ ${h}</span>`).join("")}
      </div>
    `;

    document.getElementById("subSlideCounter").textContent = `${currentSubSlideIndex + 1} / ${slides.length}`;

    const dotsEl = document.getElementById("subSlideDots");
    dotsEl.innerHTML = slides
      .map(
        (_, i) => `
      <button class="sub-dot ${i === currentSubSlideIndex ? "active" : ""}"
              type="button"
              aria-label="Slide highlight ${i + 1}"
              data-sub-dot="${i}"
              data-cursor="pointer"></button>`
      )
      .join("");

    dotsEl.querySelectorAll("[data-sub-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        const nextIdx = parseInt(dot.dataset.subDot, 10);
        const dir = nextIdx >= currentSubSlideIndex ? "next" : "prev";
        currentSubSlideIndex = nextIdx;
        renderSubSlide(dir);
      });
    });
  }

  function renderSlideModal(animDir = "next") {
    const exp = cvData.experiences[currentExpIndex];

    // Company quick tabs
    const tabsEl = document.getElementById("slideCompanyTabs");
    tabsEl.innerHTML = cvData.experiences
      .map(
        (item, idx) => `
      <button class="slide-tab ${idx === currentExpIndex ? "active" : ""}"
              type="button"
              data-tab-exp="${idx}"
              data-cursor="pointer">
        ${item.isLatest ? "✦ " : ""}${item.company}
      </button>`
      )
      .join("");

    tabsEl.querySelectorAll("[data-tab-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextIdx = parseInt(btn.dataset.tabExp, 10);
        const dir = nextIdx >= currentExpIndex ? "next" : "prev";
        currentExpIndex = nextIdx;
        currentSubSlideIndex = 0;
        renderSlideModal(dir);
      });
    });

    slideViewport.classList.remove("panel-anim-next", "panel-anim-prev");
    void slideViewport.offsetWidth;
    if (animDir === "next" || animDir === "prev") {
      slideViewport.classList.add(animDir === "prev" ? "panel-anim-prev" : "panel-anim-next");
    }

    document.getElementById("slidePeriod").textContent = exp.period;
    const latestBadge = document.getElementById("slideLatestBadge");
    latestBadge.style.display = exp.isLatest ? "inline-flex" : "none";
    document.getElementById("slideWorkType").textContent = `${exp.location} · ${exp.type}`;
    document.getElementById("slideModalTitle").textContent = exp.role;
    document.getElementById("slideCompanyLine").textContent = `${exp.company} — ${exp.summary}`;

    document.getElementById("slideAchievements").innerHTML = exp.achievements
      .map((a) => `<li>${a}</li>`)
      .join("");

    document.getElementById("slideTechTags").innerHTML = exp.tech
      .map((t) => `<span class="tech-tag">${t}</span>`)
      .join("");

    document.getElementById("slideMetrics").innerHTML = exp.metrics
      .map(
        (m) => `
      <div class="metric-pill">
        <strong>${m.value}</strong>
        <span>${m.label}</span>
      </div>`
      )
      .join("");

    const expDotsEl = document.getElementById("expSlideDots");
    expDotsEl.innerHTML = cvData.experiences
      .map(
        (_, i) => `
      <button class="exp-dot ${i === currentExpIndex ? "active" : ""}"
              type="button"
              aria-label="Pengalaman ${i + 1}"
              data-exp-dot="${i}"
              data-cursor="pointer"></button>`
      )
      .join("");

    expDotsEl.querySelectorAll("[data-exp-dot]").forEach((dot) => {
      dot.addEventListener("click", () => {
        const idx = parseInt(dot.dataset.expDot, 10);
        const dir = idx >= currentExpIndex ? "next" : "prev";
        currentExpIndex = idx;
        currentSubSlideIndex = 0;
        renderSlideModal(dir);
      });
    });

    document.getElementById("btnExpPrev").disabled = currentExpIndex === 0;
    document.getElementById("btnExpNext").disabled = currentExpIndex === cvData.experiences.length - 1;

    renderSubSlide("next");
  }

  // Slide button bindings
  document.getElementById("btnLatestSlideHero").addEventListener("click", () => openExperienceSlide(0, 0));
  document.getElementById("btnOpenLatestExp").addEventListener("click", () => openExperienceSlide(0, 0));
  document.getElementById("btnCloseSlide").addEventListener("click", closeExperienceSlide);
  document.getElementById("slideBackdrop").addEventListener("click", closeExperienceSlide);

  document.getElementById("btnJumpLatest").addEventListener("click", () => {
    currentExpIndex = 0;
    currentSubSlideIndex = 0;
    renderSlideModal("prev");
    window.showToast("Menampilkan Slide Pengalaman Terbaru!");
  });

  document.getElementById("btnSubPrev").addEventListener("click", () => {
    currentSubSlideIndex -= 1;
    renderSubSlide("prev");
  });

  document.getElementById("btnSubNext").addEventListener("click", () => {
    currentSubSlideIndex += 1;
    renderSubSlide("next");
  });

  document.getElementById("btnExpPrev").addEventListener("click", () => {
    if (currentExpIndex > 0) {
      currentExpIndex -= 1;
      currentSubSlideIndex = 0;
      renderSlideModal("prev");
    }
  });

  document.getElementById("btnExpNext").addEventListener("click", () => {
    if (currentExpIndex < cvData.experiences.length - 1) {
      currentExpIndex += 1;
      currentSubSlideIndex = 0;
      renderSlideModal("next");
    }
  });

  // Touch swipe inside sub-slide
  const subWrapper = document.getElementById("subSlideWrapper");
  subWrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  subWrapper.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(diff) > 40) {
      if (diff < 0) {
        currentSubSlideIndex += 1;
        renderSubSlide("next");
      } else {
        currentSubSlideIndex -= 1;
        renderSubSlide("prev");
      }
    }
  }, { passive: true });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") closeExperienceSlide();
    if (e.key === "ArrowRight") {
      currentSubSlideIndex += 1;
      renderSubSlide("next");
    }
    if (e.key === "ArrowLeft") {
      currentSubSlideIndex -= 1;
      renderSubSlide("prev");
    }
  });

  // =========================================================
  // QUICK CV PROFILE CUSTOMIZER MODAL
  // =========================================================
  const editorModal = document.getElementById("editorModal");
  const editorForm = document.getElementById("editorForm");

  function openEditor() {
    const p = cvData.profile;
    document.getElementById("editName").value = p.name;
    document.getElementById("editBrand").value = p.brand;
    document.getElementById("editRole").value = p.role;
    document.getElementById("editLocation").value = p.location;
    document.getElementById("editEmail").value = p.email;
    document.getElementById("editStatus").value = p.availability;
    document.getElementById("editSummary").value = p.summary;
    editorModal.classList.add("open");
    editorModal.setAttribute("aria-hidden", "false");
  }

  function closeEditor() {
    editorModal.classList.remove("open");
    editorModal.setAttribute("aria-hidden", "true");
  }

  document.getElementById("btnOpenEditor").addEventListener("click", openEditor);
  document.getElementById("btnCloseEditor").addEventListener("click", closeEditor);
  document.getElementById("editorBackdrop").addEventListener("click", closeEditor);

  editorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const overrides = {
      name: document.getElementById("editName").value.trim(),
      brand: document.getElementById("editBrand").value.trim(),
      role: document.getElementById("editRole").value.trim(),
      location: document.getElementById("editLocation").value.trim(),
      email: document.getElementById("editEmail").value.trim(),
      availability: document.getElementById("editStatus").value.trim(),
      summary: document.getElementById("editSummary").value.trim()
    };
    localStorage.setItem(CV_STORAGE_KEY, JSON.stringify(overrides));
    cvData = loadCvData();
    renderProfile();
    closeEditor();
    window.showToast("Data CV berhasil diperbarui & disimpan!");
  });

  document.getElementById("btnResetCv").addEventListener("click", () => {
    localStorage.removeItem(CV_STORAGE_KEY);
    cvData = loadCvData();
    renderProfile();
    closeEditor();
    window.showToast("Data CV dikembalikan ke pengaturan awal.");
  });

  // Contact form
  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const sender = document.getElementById("senderName").value.trim();
    e.target.reset();
    window.showToast(`Terima kasih ${sender || "rekan"}! Pesan Anda siap diteruskan.`);
  });

  // Print CV PDF
  document.getElementById("btnPrintCv").addEventListener("click", () => {
    window.print();
  });

  // Scroll Reveal Observer
  function observeReveals() {
    const items = document.querySelectorAll(".reveal:not(.visible)");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((el) => observer.observe(el));
  }

  // Initial Render
  renderProfile();
  renderExperiences();
  renderSkills();
  renderProjects();
  renderEducationAndCerts();
  observeReveals();
})();
