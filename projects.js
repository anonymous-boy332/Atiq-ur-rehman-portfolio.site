/* =========================================================
   ATIQ UR REHMAN PORTFOLIO
   DYNAMIC SELECTED WORK (Admin Panel + Backend API Ready)
   ========================================================= */

document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.getElementById("projectGrid");
  const filters = document.querySelectorAll("#filters .filter");

  if (!grid) return;

  const store = window.PortfolioStore;
  if (!store) {
    console.error("portfolio-store.js not loaded.");
    return;
  }

  let allProjects = [];

  function categoryLabel(category) {
    if (typeof store.getCategoryBadge === "function") {
      return store.getCategoryBadge(category);
    }
    const labels = {
      web: "WEB DEVELOPMENT",
      ecommerce: "E-COMMERCE",
      graphic: "GRAPHIC DESIGN",
      social: "SOCIAL MEDIA",
      digital: "DIGITAL MARKETING",
      marketing: "DIGITAL MARKETING",
      interior: "INTERIOR / 3D",
      saas: "SAAS / AI"
    };
    return labels[category] || "PROJECT";
  }

  function escapeHTML(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function normalizeCategory(category) {
    const val = String(category || "").toLowerCase().trim();
    return val === "marketing" ? "digital" : val;
  }

  function getActiveCategory() {
    const activeBtn =
      document.querySelector("#filters .filter.active") || filters[0];
    return activeBtn ? activeBtn.dataset.filter : "web";
  }

  function renderProjects(category) {
    const targetCategory = normalizeCategory(category || getActiveCategory());
    grid.innerHTML = "";

    const projects = allProjects.filter((project) => {
      if (project.published !== true) return false;
      return normalizeCategory(project.category) === targetCategory;
    });

    if (projects.length === 0) {
      grid.innerHTML = `
        <div class="projects-empty" style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; border: 1px dashed rgba(255,255,255,0.12); border-radius: 18px; color: rgba(255,255,255,0.65);">
          No published projects in this category yet.
        </div>
      `;
      return;
    }

    projects.forEach((project, index) => {
      const card = document.createElement("article");
      card.className = "project-card reveal";

      if (index === 0) {
        card.classList.add("large");
      }

      const normCat = normalizeCategory(project.category);
      card.dataset.cat = normCat;

      const safeUrl =
        project.projectUrl && /^https?:\/\//i.test(project.projectUrl.trim())
          ? project.projectUrl.trim()
          : "";

      const image =
        project.image ||
        (safeUrl
          ? `https://image.thum.io/get/width/1200/crop/800/${encodeURIComponent(safeUrl)}`
          : "");

      const techList = Array.isArray(project.technologies)
        ? project.technologies.slice(0, 4)
        : [];

      card.innerHTML = `
        <div class="project-art real-project-art">
          ${
            image
              ? `<img src="${escapeHTML(image)}" alt="${escapeHTML(project.title)}" loading="lazy" />`
              : `<div class="project-image-placeholder">PROJECT IMAGE</div>`
          }
          <div class="project-photo-label">
            ${escapeHTML(categoryLabel(normCat))}
          </div>
        </div>

        <div class="project-info">
          <span>${escapeHTML(categoryLabel(normCat))}</span>
          <h3>${escapeHTML(project.title)}</h3>
          <p>${escapeHTML(project.description)}</p>

          ${
            techList.length
              ? `<div class="tags">${techList.map((t) => `<span>${escapeHTML(t)}</span>`).join("")}</div>`
              : ""
          }

          ${
            safeUrl
              ? `
              <a
                class="project-live-link"
                href="${escapeHTML(safeUrl)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Preview
                <span>↗</span>
              </a>
              `
              : ""
          }
        </div>
      `;

      grid.appendChild(card);
    });

    requestAnimationFrame(() => {
      grid.querySelectorAll(".reveal").forEach((element) => {
        element.classList.add("visible");
      });
    });
  }

  /* =====================================================
     FILTERS (No "All" button — defaults to first category)
     ===================================================== */

  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });

  /* =====================================================
     LOAD PROJECTS & INITIAL RENDER
     ===================================================== */

  try {
    allProjects = await store.getProjects();
  } catch (err) {
    console.error("Failed to load projects from store:", err);
    allProjects = typeof portfolioProjects !== "undefined" ? portfolioProjects : [];
  }

  const initialCategory = getActiveCategory();
  renderProjects(initialCategory);

  /* Live sync across tabs when Admin Panel saves in Local Mode */
  window.addEventListener("storage", async (event) => {
    const cfg = window.PORTFOLIO_CONFIG || {};
    if (event.key === (cfg.storageKeys && cfg.storageKeys.projects) && !store.isSupabaseMode()) {
      allProjects = await store.getProjects();
      renderProjects(getActiveCategory());
    }
  });
});
