(() => {
  const categories = window.GUIDE_DATA || [];
  let activeCategoryId = categories[0]?.id || "";
  let activeCardId = null;
  let searchQuery = "";

  const navTabsEl = document.getElementById("nav-tabs");
  const heroEl = document.getElementById("hero-section");
  const mainEl = document.getElementById("main-content");
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  const brandLink = document.getElementById("brand-link");

  // Flatten all cards with parent metadata for search, routing & prev/next nav
  const allCards = [];
  for (const cat of categories) {
    for (const sub of cat.subsections) {
      for (const card of sub.cards) {
        allCards.push({
          ...card,
          categoryId: cat.id,
          categoryLabel: cat.label,
          subsectionTitle: sub.title
        });
      }
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderTabs() {
    navTabsEl.innerHTML = categories
      .map((cat) => {
        const isActive = !searchQuery && cat.id === activeCategoryId;
        return `
          <button
            type="button"
            class="nav-tab ${isActive ? "is-active" : ""}"
            data-category-id="${cat.id}"
            aria-pressed="${isActive}"
          >
            <i data-lucide="${cat.icon}" class="icon-sm"></i>
            <span>${escapeHtml(cat.label)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderCardHtml(card, showCrumb = false) {
    return `
      <button
        type="button"
        class="guide-card ${card.essential ? "is-essential" : ""}"
        data-card-id="${card.id}"
      >
        <div>
          <div class="card-top">
            <h4 class="card-title">${escapeHtml(card.title)}</h4>
            <i data-lucide="chevron-right" class="icon-sm card-chevron"></i>
          </div>
          <p class="card-excerpt">${escapeHtml(card.excerpt)}</p>
        </div>
        <div class="card-meta">
          ${showCrumb ? `<span class="card-tag">${escapeHtml(card.categoryLabel)} · ${escapeHtml(card.subsectionTitle)}</span>` : ""}
          ${card.essential ? `<span class="pill-essential">필수</span>` : ""}
          <span class="read-time">
            <i data-lucide="clock" class="icon-xs"></i>
            <span>${escapeHtml(card.readTime)} 읽기</span>
          </span>
        </div>
      </button>
    `;
  }

  function renderArticleView(card) {
    heroEl.hidden = true;

    const sameCatCards = allCards.filter((c) => c.categoryId === card.categoryId);
    const idx = sameCatCards.findIndex((c) => c.id === card.id);
    const prevCard = idx > 0 ? sameCatCards[idx - 1] : null;
    const nextCard = idx >= 0 && idx < sameCatCards.length - 1 ? sameCatCards[idx + 1] : null;

    mainEl.innerHTML = `
      <div class="article-view fade-up">
        <button type="button" class="back-btn" id="back-to-list">
          <i data-lucide="arrow-left" class="icon-sm"></i>
          <span>${escapeHtml(card.categoryLabel)} 목록으로 돌아가기</span>
        </button>

        <article class="article-card">
          ${card.banner ? `<img src="${escapeHtml(card.banner)}" alt="${escapeHtml(card.title)}" class="article-banner" />` : ""}
          <div class="article-inner">
            <div class="article-meta">
              <span class="article-crumb">${escapeHtml(card.categoryLabel)} · ${escapeHtml(card.subsectionTitle)}</span>
              ${card.essential ? `<span class="pill-essential">필수</span>` : ""}
              <span class="read-time">
                <i data-lucide="clock" class="icon-xs"></i>
                <span>${escapeHtml(card.readTime)} 읽기</span>
              </span>
            </div>
            <h1 class="article-title">${escapeHtml(card.title)}</h1>
            <p class="article-summary">${escapeHtml(card.excerpt)}</p>
            <div class="article-body">${card.content}</div>
          </div>
        </article>

        ${
          prevCard || nextCard
            ? `
          <div class="article-nav">
            ${
              prevCard
                ? `
              <button type="button" class="article-nav-btn" data-card-id="${prevCard.id}">
                <span class="article-nav-label">
                  <i data-lucide="arrow-left" class="icon-xs"></i> 이전 가이드
                </span>
                <span class="article-nav-title">${escapeHtml(prevCard.title)}</span>
              </button>
            `
                : `<div></div>`
            }
            ${
              nextCard
                ? `
              <button type="button" class="article-nav-btn is-next" data-card-id="${nextCard.id}">
                <span class="article-nav-label">
                  다음 가이드 <i data-lucide="arrow-right" class="icon-xs"></i>
                </span>
                <span class="article-nav-title">${escapeHtml(nextCard.title)}</span>
              </button>
            `
                : ``
            }
          </div>
        `
            : ``
        }
      </div>
    `;

    refreshIcons();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMain() {
    if (activeCardId) {
      const card = allCards.find((c) => c.id === activeCardId);
      if (card) {
        renderArticleView(card);
        return;
      }
      activeCardId = null;
    }

    heroEl.hidden = false;
    const query = searchQuery.trim().toLowerCase();

    if (query) {
      const matches = allCards.filter((card) => {
        const haystack = [
          card.title,
          card.excerpt,
          card.categoryLabel,
          card.subsectionTitle,
          ...(card.keywords || [])
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(query);
      });

      if (matches.length === 0) {
        mainEl.innerHTML = `
          <div class="fade-up">
            <div class="search-header">
              <span class="search-query-highlight">"${escapeHtml(searchQuery.trim())}"</span> 검색 결과 0건
            </div>
            <div class="empty-state">
              <i data-lucide="search-x"></i>
              <p>검색 결과가 없습니다. 다른 키워드로 찾아보세요.</p>
            </div>
          </div>
        `;
      } else {
        mainEl.innerHTML = `
          <div class="fade-up">
            <div class="search-header">
              <span class="search-query-highlight">"${escapeHtml(searchQuery.trim())}"</span> 검색 결과 ${matches.length}건
            </div>
            <div class="card-grid">
              ${matches.map((c) => renderCardHtml(c, true)).join("")}
            </div>
          </div>
        `;
      }
      refreshIcons();
      return;
    }

    const cat = categories.find((c) => c.id === activeCategoryId) || categories[0];
    if (!cat) return;

    mainEl.innerHTML = `
      <div class="fade-up">
        <div class="section-header">
          <div class="section-icon-box">
            <i data-lucide="${cat.icon}" class="icon-lg"></i>
          </div>
          <div>
            <h2 class="section-title">${escapeHtml(cat.label)}</h2>
            <p class="section-desc">${escapeHtml(cat.description)}</p>
          </div>
        </div>

        ${cat.introHtml ? `<div class="section-intro">${cat.introHtml}</div>` : ""}
        ${cat.customHtml ? cat.customHtml : ""}

        ${
          cat.subsections.length > 0
            ? `<div class="subsections">
          ${cat.subsections
            .map(
              (sub) => `
              <section>
                <div class="subsection-header">
                  <i data-lucide="${sub.icon}" class="icon-sm"></i>
                  <h3 class="subsection-title">${escapeHtml(sub.title)}</h3>
                </div>
                <div class="card-grid">
                  ${sub.cards.map((card) => renderCardHtml(card, false)).join("")}
                </div>
              </section>
            `
            )
            .join("")}
        </div>`
            : ""
        }
      </div>
    `;
    refreshIcons();
  }

  function openArticle(cardId, pushHash = true) {
    const card = allCards.find((c) => c.id === cardId);
    if (!card) return;
    activeCategoryId = card.categoryId;
    activeCardId = card.id;
    if (pushHash && window.location.hash !== `#${card.id}`) {
      window.location.hash = card.id;
    }
    renderTabs();
    renderMain();
  }

  function backToList(pushHash = true) {
    activeCardId = null;
    if (pushHash && window.location.hash) {
      history.pushState(null, "", window.location.pathname + window.location.search);
    }
    renderTabs();
    renderMain();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Events
  navTabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-tab");
    if (!btn) return;
    activeCategoryId = btn.dataset.categoryId;
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    backToList(true);
  });

  brandLink.addEventListener("click", (e) => {
    e.preventDefault();
    activeCategoryId = categories[0]?.id || "";
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    backToList(true);
  });

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    searchClear.hidden = searchQuery.length === 0;
    activeCardId = null;
    renderTabs();
    renderMain();
  });

  searchClear.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    searchClear.hidden = true;
    searchInput.focus();
    renderTabs();
    renderMain();
  });

  mainEl.addEventListener("click", (e) => {
    if (e.target.closest("#back-to-list")) {
      backToList(true);
      return;
    }
    const jumpCatBtn = e.target.closest("[data-jump-category]");
    if (jumpCatBtn) {
      activeCategoryId = jumpCatBtn.dataset.jumpCategory;
      searchQuery = "";
      searchInput.value = "";
      searchClear.hidden = true;
      backToList(true);
      return;
    }
    const cardBtn = e.target.closest("[data-card-id]");
    if (!cardBtn) return;
    openArticle(cardBtn.dataset.cardId, true);
  });

  window.addEventListener("hashchange", () => {
    const hashId = window.location.hash.replace(/^#/, "");
    if (hashId && allCards.some((c) => c.id === hashId)) {
      openArticle(hashId, false);
    } else {
      activeCardId = null;
      renderTabs();
      renderMain();
    }
  });

  // Initial load
  const initialHash = window.location.hash.replace(/^#/, "");
  if (initialHash && allCards.some((c) => c.id === initialHash)) {
    openArticle(initialHash, false);
  } else {
    renderTabs();
    renderMain();
  }

  window.addEventListener("load", refreshIcons);

  // Subtle falling snow effect with toggle
  const snowCanvas = document.getElementById("snow-canvas");
  const snowToggle = document.getElementById("snow-toggle");
  const snowToggleLabel = document.getElementById("snow-toggle-label");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let snowEnabled = localStorage.getItem("ignol-snow") !== "off" && !prefersReducedMotion;
  let snowAnimId = null;

  function updateSnowToggleUI() {
    if (!snowToggle) return;
    snowToggle.classList.toggle("is-on", snowEnabled);
    snowToggle.setAttribute("aria-pressed", String(snowEnabled));
    if (snowToggleLabel) snowToggleLabel.textContent = snowEnabled ? "눈 ON" : "눈 OFF";
  }

  if (snowCanvas) {
    const ctx = snowCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const flakes = [];
    const FLAKE_COUNT = 55;

    function resize() {
      width = snowCanvas.width = window.innerWidth;
      height = snowCanvas.height = window.innerHeight;
    }

    function createFlake(randomY = false) {
      const isCrystal = Math.random() < 0.32;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -12,
        r: isCrystal ? 3.2 + Math.random() * 2.8 : 1.1 + Math.random() * 2.1,
        speedY: 0.4 + Math.random() * 0.85,
        drift: (Math.random() - 0.5) * 0.4,
        phase: Math.random() * Math.PI * 2,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        isCrystal,
        opacity: isCrystal ? 0.28 + Math.random() * 0.35 : 0.22 + Math.random() * 0.45
      };
    }

    function drawCrystal(x, y, radius, angle, opacity) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.lineCap = "round";
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -radius);
        ctx.moveTo(0, -radius * 0.58);
        ctx.lineTo(-radius * 0.28, -radius * 0.78);
        ctx.moveTo(0, -radius * 0.58);
        ctx.lineTo(radius * 0.28, -radius * 0.78);
        ctx.stroke();
      }
      ctx.restore();
    }

    resize();
    for (let i = 0; i < FLAKE_COUNT; i++) flakes.push(createFlake(true));
    window.addEventListener("resize", resize);

    function animateSnow() {
      if (!snowEnabled) {
        ctx.clearRect(0, 0, width, height);
        snowAnimId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.012;
        f.angle += f.spin;
        f.y += f.speedY;
        f.x += f.drift + Math.sin(f.phase) * 0.35;

        if (f.y > height + 12) {
          Object.assign(f, createFlake(false));
        } else if (f.x < -12) {
          f.x = width + 12;
        } else if (f.x > width + 12) {
          f.x = -12;
        }

        if (f.isCrystal) {
          drawCrystal(f.x, f.y, f.r, f.angle, f.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
          ctx.fill();
        }
      }
      snowAnimId = requestAnimationFrame(animateSnow);
    }

    function startSnow() {
      if (!snowAnimId) snowAnimId = requestAnimationFrame(animateSnow);
    }

    if (snowToggle) {
      snowToggle.addEventListener("click", () => {
        snowEnabled = !snowEnabled;
        localStorage.setItem("ignol-snow", snowEnabled ? "on" : "off");
        updateSnowToggleUI();
        if (snowEnabled) {
          startSnow();
        } else if (snowAnimId) {
          cancelAnimationFrame(snowAnimId);
          snowAnimId = null;
          ctx.clearRect(0, 0, width, height);
        }
      });
    }

    updateSnowToggleUI();
    if (snowEnabled) startSnow();
  }
})();
