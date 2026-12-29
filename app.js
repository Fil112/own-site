(function () {
  const cfg = window.SITE_CONFIG;
  if (!cfg) {
    console.error("Не найден config.js");
    return;
  }

  const ICONS = {
    globe: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 8.5 4.9v10.2L12 22l-8.5-4.9V6.9L12 2z"/><path d="m3.5 6.9 8.5 5 8.5-5M12 11.9V22"/></svg>`,
    phone: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M12 18h.01"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M7 7h10v10"/></svg>`
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    try {
      const parsed = new URL(url, window.location.origin);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch (_) {}
    return "#";
  }

  function getHost(url) {
    try {
      return new URL(url).hostname;
    } catch (_) {
      return url;
    }
  }

  // Hero & navbar
  const profile = cfg.profile;
  document.title = `${profile.nickname} · ${profile.domain} — ${profile.studio || "MT Studio"}`;
  document.getElementById("nav-domain").textContent = profile.domain;
  document.getElementById("domain-badge").textContent = `● ${profile.domain}`;
  document.getElementById("studio-badge").textContent = profile.studio || "MT Studio";
  document.getElementById("nickname").textContent = profile.nickname;
  document.getElementById("handle").textContent = profile.handle || "";
  document.getElementById("role").textContent = profile.role;
  document.getElementById("about").textContent = profile.about;

  // Social buttons
  const socialsBox = document.getElementById("socials");
  profile.socials.forEach((item, idx) => {
    const a = document.createElement("a");
    a.href = safeUrl(item.url);
    a.target = "_blank";
    a.rel = "noopener";
    a.className = idx === 0 ? "btn primary" : "btn";
    a.innerHTML = `${escapeHtml(item.title)} ${ICONS.arrow}`;
    socialsBox.appendChild(a);
  });

  const jumpBtn = document.createElement("a");
  jumpBtn.href = "#projects";
  jumpBtn.className = "btn";
  jumpBtn.textContent = "Проекты ↓";
  socialsBox.appendChild(jumpBtn);

  // Code preview card
  const mcCount = cfg.projects.filter((p) =>
    (p.stack || []).some((t) => t.toLowerCase() === "minecraft")
  ).length;
  const appCount = cfg.projects.length - mcCount;

  document.getElementById("code-preview").innerHTML = `{
  <span class="tok-key">"author"</span>: <span class="tok-str">"${escapeHtml(profile.nickname)}"</span>,
  <span class="tok-key">"handle"</span>: <span class="tok-str">"${escapeHtml(profile.handle || "Fil112")}"</span>,
  <span class="tok-key">"studio"</span>: <span class="tok-str">"${escapeHtml(profile.studio || "MT Studio")}"</span>,
  <span class="tok-key">"projects"</span>: <span class="tok-num">${cfg.projects.length}</span>,
  <span class="tok-key">"sites"</span>: <span class="tok-num">${cfg.sites.length}</span>,
  <span class="tok-key">"stack"</span>: [<span class="tok-arr">"Java"</span>, <span class="tok-arr">"Kotlin"</span>, <span class="tok-arr">"C#"</span>, <span class="tok-arr">"JS"</span>],
  <span class="tok-key">"status"</span>: <span class="tok-ok">"online"</span>
}`;

  // Stats strip
  const stats = [
    { value: cfg.sites.length, label: "Сайта и площадки" },
    { value: cfg.projects.length, label: "Проектов в хабе" },
    { value: mcCount, label: "Плагинов Minecraft" },
    { value: appCount || 1, label: "Игры / Android" }
  ];
  document.getElementById("stats-strip").innerHTML = stats
    .map(
      (s) => `
      <div class="stat-card">
        <span class="stat-value">${escapeHtml(s.value)}</span>
        <span class="stat-label">${escapeHtml(s.label)}</span>
      </div>`
    )
    .join("");

  // Sites
  const statusLabels = { online: "online", dev: "in dev", archived: "archived" };
  const sitesBox = document.getElementById("sites-list");
  document.getElementById("sites-count").textContent = `${cfg.sites.length} шт.`;

  cfg.sites.forEach((site) => {
    const card = document.createElement("article");
    card.className = "card spotlight";
    const statusClass = ["online", "dev", "archived"].includes(site.status) ? site.status : "online";
    const safeSiteUrl = safeUrl(site.url);

    card.innerHTML = `
      <div class="card-body">
        <div class="card-top">
          <div class="card-title-wrap">
            <span class="card-icon web">${ICONS.globe}</span>
            <div>
              <div class="card-title">${escapeHtml(site.name)}</div>
              <span class="card-host">${escapeHtml(getHost(site.url))}</span>
            </div>
          </div>
          <span class="status ${statusClass}">${escapeHtml(statusLabels[statusClass])}</span>
        </div>
        <p class="card-desc">${escapeHtml(site.description)}</p>
      </div>
      <div class="card-links">
        <a class="link-pill" href="${safeSiteUrl}" target="_blank" rel="noopener">Открыть сайт ${ICONS.arrow}</a>
        ${
          site.repo
            ? `<a class="link-pill" href="${safeUrl(site.repo)}" target="_blank" rel="noopener">GitHub ${ICONS.arrow}</a>`
            : ""
        }
      </div>
    `;
    bindSpotlight(card);
    sitesBox.appendChild(card);
  });

  // Projects: filters + search
  const categories = [
    { key: "all", label: "Все" },
    { key: "minecraft", label: "Minecraft" },
    { key: "android", label: "Android / Игры" },
    { key: "web", label: "Web" }
  ];

  function getProjectCategory(proj) {
    const s = (proj.stack || []).map((t) => t.toLowerCase());
    if (s.includes("minecraft") || s.includes("plugin")) return "minecraft";
    if (s.includes("android") || s.includes("game") || s.includes("kotlin")) return "android";
    if (s.includes("web") || s.includes("html") || s.includes("javascript")) return "web";
    return "other";
  }

  let activeFilter = "all";
  let searchQuery = "";

  const filtersBox = document.getElementById("project-filters");
  const projectsBox = document.getElementById("projects-list");
  const emptyBox = document.getElementById("projects-empty");
  const projectsCount = document.getElementById("projects-count");
  const searchInput = document.getElementById("project-search");

  const availableCategories = categories.filter(
    (c) => c.key === "all" || cfg.projects.some((p) => getProjectCategory(p) === c.key)
  );

  function renderFilters() {
    filtersBox.innerHTML = "";
    availableCategories.forEach((cat) => {
      const count =
        cat.key === "all"
          ? cfg.projects.length
          : cfg.projects.filter((p) => getProjectCategory(p) === cat.key).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${activeFilter === cat.key ? " active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(activeFilter === cat.key));
      btn.innerHTML = `${escapeHtml(cat.label)} <span class="filter-count">${count}</span>`;
      btn.addEventListener("click", () => {
        activeFilter = cat.key;
        renderFilters();
        renderProjects();
      });
      filtersBox.appendChild(btn);
    });
  }

  function renderProjects() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = cfg.projects.filter((proj) => {
      const catMatch = activeFilter === "all" || getProjectCategory(proj) === activeFilter;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = `${proj.name} ${proj.description} ${(proj.stack || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    projectsCount.textContent = `${filtered.length} из ${cfg.projects.length}`;
    projectsBox.innerHTML = "";
    emptyBox.hidden = filtered.length > 0;

    filtered.forEach((proj) => {
      const cat = getProjectCategory(proj);
      const iconClass = cat === "minecraft" ? "mc" : cat === "android" ? "app" : "web";
      const iconSvg = cat === "minecraft" ? ICONS.cube : cat === "android" ? ICONS.phone : ICONS.globe;

      const card = document.createElement("article");
      card.className = "card spotlight";

      const tagsHtml = (proj.stack || [])
        .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
        .join("");

      const linksHtml = (proj.links || [])
        .filter((item) => item.url && item.url.trim() !== "")
        .map(
          (item) =>
            `<a class="link-pill" href="${safeUrl(item.url)}" target="_blank" rel="noopener">${escapeHtml(item.label)} ${ICONS.arrow}</a>`
        )
        .join("");

      card.innerHTML = `
        <div class="card-body">
          <div class="card-top">
            <div class="card-title-wrap">
              <span class="card-icon ${iconClass}">${iconSvg}</span>
              <div class="card-title">${escapeHtml(proj.name)}</div>
            </div>
          </div>
          <p class="card-desc">${escapeHtml(proj.description)}</p>
          <div class="tags">${tagsHtml}</div>
        </div>
        <div class="card-links">${linksHtml}</div>
      `;
      bindSpotlight(card);
      projectsBox.appendChild(card);
    });
  }

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderProjects();
  });

  // Press "/" to focus search
  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement.tagName !== "INPUT" && document.activeElement.tagName !== "TEXTAREA") {
      e.preventDefault();
      searchInput.focus();
    }
  });

  renderFilters();
  renderProjects();

  // Stack section
  const stackBox = document.getElementById("stack-list");
  (cfg.stack || []).forEach((group) => {
    const card = document.createElement("div");
    card.className = "stack-card";
    const items = (group.items || [])
      .map((item) => `<span class="stack-pill">${escapeHtml(item)}</span>`)
      .join("");
    card.innerHTML = `<h3>${escapeHtml(group.title)}</h3><div class="stack-items">${items}</div>`;
    stackBox.appendChild(card);
  });

  // Footer
  document.getElementById("footer-copy").textContent =
    `© ${new Date().getFullYear()} ${profile.nickname} · ${profile.studio || "MT Studio"} · ${profile.domain}`;

  // Subtle cursor spotlight on cards
  function bindSpotlight(el) {
    el.addEventListener("pointermove", (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  // Scroll reveal
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
