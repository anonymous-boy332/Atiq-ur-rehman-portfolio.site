/* =========================================================
   ATIQ UR REHMAN PORTFOLIO — SUPABASE CMS CONTROLLER
   Manages: Projects, Services, Hero/About, Contact/Footer
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const store = window.PortfolioStore;

  const authScreen = document.getElementById("authScreen");
  const authForm = document.getElementById("authForm");
  const authHeading = document.getElementById("authHeading");
  const authSub = document.getElementById("authSub");
  const emailField = document.getElementById("emailField");
  const emailInput = document.getElementById("emailInput");
  const passLabel = document.getElementById("passLabel");
  const passInput = document.getElementById("passInput");
  const authError = document.getElementById("authError");
  const loginBtn = document.getElementById("loginBtn");

  const adminApp = document.getElementById("adminApp");
  const userLabel = document.getElementById("userLabel");
  const modeBadge = document.getElementById("modeBadge");
  const modeBanner = document.getElementById("modeBanner");
  const dismissBanner = document.getElementById("dismissBanner");
  const logoutBtn = document.getElementById("logoutBtn");
  const exportBackupBtn = document.getElementById("exportBackupBtn");
  const importBackupInput = document.getElementById("importBackupInput");

  const cmsTabs = document.querySelectorAll(".cms-tab");
  const cmsSections = document.querySelectorAll(".cms-section");

  // Projects refs
  const statTotal = document.getElementById("statTotal");
  const statPublished = document.getElementById("statPublished");
  const statLive = document.getElementById("statLive");
  const statServices = document.getElementById("statServices");
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectsEmpty = document.getElementById("projectsEmpty");
  const openAddProjectBtn = document.getElementById("openAddProjectBtn");
  const emptyAddProjectBtn = document.getElementById("emptyAddProjectBtn");
  const exportJsBtn = document.getElementById("exportJsBtn");
  const resetBtn = document.getElementById("resetBtn");

  // Project Modal
  const projectModal = document.getElementById("projectModal");
  const pModalEyebrow = document.getElementById("pModalEyebrow");
  const pModalTitle = document.getElementById("pModalTitle");
  const projectForm = document.getElementById("projectForm");
  const pEditingId = document.getElementById("pEditingId");
  const pTitle = document.getElementById("pTitle");
  const pCategory = document.getElementById("pCategory");
  const pId = document.getElementById("pId");
  const pUrl = document.getElementById("pUrl");
  const pTestUrlBtn = document.getElementById("pTestUrlBtn");
  const pDescription = document.getElementById("pDescription");
  const pImage = document.getElementById("pImage");
  const pImageFile = document.getElementById("pImageFile");
  const pClearImgBtn = document.getElementById("pClearImgBtn");
  const pImagePreview = document.getElementById("pImagePreview");
  const pPreviewPlaceholder = document.getElementById("pPreviewPlaceholder");
  const pTech = document.getElementById("pTech");
  const pType = document.getElementById("pType");
  const pPublished = document.getElementById("pPublished");
  const pFeatured = document.getElementById("pFeatured");
  const pSaveBtn = document.getElementById("pSaveBtn");

  // Services refs
  const servicesGrid = document.getElementById("servicesGrid");
  const openAddServiceBtn = document.getElementById("openAddServiceBtn");
  const serviceModal = document.getElementById("serviceModal");
  const sModalTitle = document.getElementById("sModalTitle");
  const serviceForm = document.getElementById("serviceForm");
  const sEditingId = document.getElementById("sEditingId");
  const sNum = document.getElementById("sNum");
  const sBadge = document.getElementById("sBadge");
  const sTitle = document.getElementById("sTitle");
  const sDescription = document.getElementById("sDescription");
  const sImage = document.getElementById("sImage");
  const sTags = document.getElementById("sTags");

  // Hero / About form
  const heroAboutForm = document.getElementById("heroAboutForm");
  const contactFormCms = document.getElementById("contactFormCms");

  // Delete confirm
  const confirmModal = document.getElementById("confirmModal");
  const confirmTitle = document.getElementById("confirmTitle");
  const confirmText = document.getElementById("confirmText");
  const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
  const toast = document.getElementById("toast");

  let projects = [];
  let services = [];
  let settings = null;
  let pendingDelete = null; // { type: 'project'|'service', id, title }
  let toastTimer = null;

  function showToast(msg, isError = false) {
    toast.textContent = msg;
    toast.classList.toggle("error", isError);
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function resolvePreviewImg(image, url) {
    if (image && image.trim()) return image.trim();
    if (url && /^https?:\/\//i.test(url.trim())) {
      return `https://image.thum.io/get/width/1200/crop/800/${encodeURIComponent(url.trim())}`;
    }
    return "";
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function setupAuthUI() {
    if (store.isSupabaseMode()) {
      authHeading.textContent = "Supabase Admin Login";
      authSub.textContent = "Apna Supabase admin email aur password enter karein.";
      emailField.classList.remove("hidden");
      emailInput.required = true;
      passLabel.textContent = "Password";
      passInput.placeholder = "Enter password";
      modeBadge.textContent = "SUPABASE LIVE";
      modeBadge.classList.add("supabase");
      modeBanner.classList.add("hidden");
    } else {
      authHeading.textContent = "CMS Login (Local Mode)";
      authSub.innerHTML = 'Default PIN: <code>admin123</code> — Supabase connect karne ke liye <code>SUPABASE_SETUP.md</code> dekhein.';
      emailField.classList.add("hidden");
      emailInput.required = false;
      passLabel.textContent = "Admin PIN";
      passInput.placeholder = "admin123";
      modeBadge.textContent = "LOCAL MODE";
      modeBadge.classList.remove("supabase");
    }
  }

  function populateCategories() {
    const cats = store.getCategories();
    categoryFilter.innerHTML = `<option value="">All Categories</option>`;
    pCategory.innerHTML = "";
    cats.forEach((c) => {
      const o1 = new Option(c.label, c.value);
      const o2 = new Option(c.label, c.value);
      categoryFilter.appendChild(o1);
      pCategory.appendChild(o2);
    });
  }

  function updateStats() {
    statTotal.textContent = projects.length;
    statPublished.textContent = projects.filter((p) => p.published).length;
    statLive.textContent = projects.filter((p) => Boolean(p.projectUrl)).length;
    statServices.textContent = services.length;
  }

  /* ---------------- RENDER PROJECTS ---------------- */
  function renderProjects() {
    const q = searchInput.value.trim().toLowerCase();
    const cat = categoryFilter.value;
    const filtered = projects.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (!q) return true;
      return [p.title, p.description, p.category, p.projectUrl, (p.technologies || []).join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });

    updateStats();
    projectsGrid.innerHTML = "";
    if (!filtered.length) {
      projectsEmpty.classList.remove("hidden");
      return;
    }
    projectsEmpty.classList.add("hidden");

    filtered.forEach((p) => {
      const img = resolvePreviewImg(p.image, p.projectUrl);
      const card = document.createElement("article");
      card.className = "admin-card";
      card.innerHTML = `
        <div class="card-media">
          ${img ? `<img src="${esc(img)}" alt="${esc(p.title)}" loading="lazy" />` : `<div class="card-media-placeholder">NO IMAGE</div>`}
          <div class="card-badges">
            <span class="pill pill-cat">${esc(store.getCategoryLabel(p.category))}</span>
            <span class="pill pill-status ${p.published ? "" : "draft"}">${p.published ? "LIVE" : "DRAFT"}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h3>${esc(p.title)}</h3>
            ${p.featured ? `<span class="star-badge">★</span>` : ""}
          </div>
          <p class="card-desc">${esc(p.description)}</p>
          ${(p.technologies || []).length ? `<div class="card-tech">${p.technologies.slice(0, 5).map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
          ${
            p.projectUrl
              ? `<a class="card-url" href="${esc(p.projectUrl)}" target="_blank" rel="noopener noreferrer">${esc(p.projectUrl)} ↗</a>`
              : `<span class="card-url muted">No live preview link</span>`
          }
        </div>
        <div class="card-actions">
          ${p.projectUrl ? `<a class="btn btn-ghost btn-sm" href="${esc(p.projectUrl)}" target="_blank" rel="noopener noreferrer">Preview ↗</a>` : ""}
          <span class="spacer"></span>
          <button type="button" class="btn btn-ghost btn-sm" data-edit-p="${esc(p.id)}">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-p="${esc(p.id)}">Remove</button>
        </div>
      `;
      card.querySelector("[data-edit-p]").addEventListener("click", () => openProjectModal(p));
      card.querySelector("[data-del-p]").addEventListener("click", () => askDelete("project", p.id, p.title));
      projectsGrid.appendChild(card);
    });
  }

  /* ---------------- RENDER SERVICES ---------------- */
  function renderServices() {
    updateStats();
    servicesGrid.innerHTML = "";
    services.forEach((s) => {
      const card = document.createElement("article");
      card.className = "admin-card";
      card.innerHTML = `
        <div class="card-media">
          ${s.image ? `<img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="card-media-placeholder">SERVICE</div>`}
          <div class="card-badges">
            <span class="pill pill-cat">${esc(s.num)} / ${esc(s.badge)}</span>
          </div>
        </div>
        <div class="card-body">
          <h3>${esc(s.title)}</h3>
          <p class="card-desc">${esc(s.description)}</p>
          ${(s.tags || []).length ? `<div class="card-tech">${s.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
        </div>
        <div class="card-actions">
          <span class="spacer"></span>
          <button type="button" class="btn btn-ghost btn-sm" data-edit-s="${esc(s.id)}">Edit</button>
          <button type="button" class="btn btn-danger btn-sm" data-del-s="${esc(s.id)}">Remove</button>
        </div>
      `;
      card.querySelector("[data-edit-s]").addEventListener("click", () => openServiceModal(s));
      card.querySelector("[data-del-s]").addEventListener("click", () => askDelete("service", s.id, s.title));
      servicesGrid.appendChild(card);
    });
  }

  /* ---------------- FILL SETTINGS FORMS ---------------- */
  function fillSettingsForms() {
    const h = settings.hero || {};
    const m = Array.isArray(h.meta) ? h.meta : [{}, {}, {}];
    document.getElementById("hEyebrow").value = h.eyebrow || "";
    document.getElementById("hBefore").value = h.headlineBefore || "";
    document.getElementById("hAccent").value = h.headlineAccent || "";
    document.getElementById("hAfter").value = h.headlineAfter || "";
    document.getElementById("hText").value = h.text || "";
    document.getElementById("hM1Val").value = m[0]?.value || "";
    document.getElementById("hM1Lbl").value = m[0]?.label || "";
    document.getElementById("hM2Val").value = m[1]?.value || "";
    document.getElementById("hM2Lbl").value = m[1]?.label || "";
    document.getElementById("hM3Val").value = m[2]?.value || "";
    document.getElementById("hM3Lbl").value = m[2]?.label || "";

    const a = settings.about || {};
    document.getElementById("aLead").value = a.lead || "";
    document.getElementById("aP1").value = a.p1 || "";
    document.getElementById("aP2").value = a.p2 || "";

    const c = settings.contact || {};
    document.getElementById("cEmail").value = c.email || "";
    document.getElementById("cWhatsapp").value = c.whatsapp || "";
    document.getElementById("cFooterBrand").value = c.footerBrand || "";
    document.getElementById("cFooterTagline").value = c.footerTagline || "";
  }

  async function loadAll() {
    try {
      const [p, s, cfg] = await Promise.all([
        store.getProjects(),
        store.getServices(),
        store.getSiteSettings()
      ]);
      projects = p;
      services = s;
      settings = cfg;
      renderProjects();
      renderServices();
      fillSettingsForms();
    } catch (err) {
      showToast(`Load error: ${err.message}`, true);
    }
  }

  function updateProjectPreview() {
    const src = resolvePreviewImg(pImage.value, pUrl.value);
    if (src) {
      pImagePreview.src = src;
      pImagePreview.classList.remove("hidden");
      pPreviewPlaceholder.classList.add("hidden");
    } else {
      pImagePreview.removeAttribute("src");
      pImagePreview.classList.add("hidden");
      pPreviewPlaceholder.classList.remove("hidden");
    }
    const url = pUrl.value.trim();
    if (url && /^https?:\/\//i.test(url)) {
      pTestUrlBtn.href = url;
      pTestUrlBtn.classList.remove("disabled");
    } else {
      pTestUrlBtn.href = "#";
      pTestUrlBtn.classList.add("disabled");
    }
  }

  function openProjectModal(project = null) {
    projectForm.reset();
    if (project) {
      pEditingId.value = project.id;
      pModalEyebrow.textContent = "EDIT PROJECT";
      pModalTitle.textContent = "Edit Project";
      pTitle.value = project.title || "";
      pCategory.value = project.category || "web";
      pId.value = project.id || "";
      pUrl.value = project.projectUrl || "";
      pDescription.value = project.description || "";
      pImage.value = project.image || "";
      pTech.value = (project.technologies || []).join(", ");
      pType.value = project.type || "";
      pPublished.checked = project.published !== false;
      pFeatured.checked = Boolean(project.featured);
    } else {
      pEditingId.value = "";
      pModalEyebrow.textContent = "NEW PROJECT";
      pModalTitle.textContent = "Add Project";
      pPublished.checked = true;
      pFeatured.checked = false;
      if (categoryFilter.value) pCategory.value = categoryFilter.value;
    }
    updateProjectPreview();
    projectModal.classList.remove("hidden");
    pTitle.focus();
  }

  function openServiceModal(service = null) {
    serviceForm.reset();
    if (service) {
      sEditingId.value = service.id;
      sModalTitle.textContent = "Edit Service";
      sNum.value = service.num || "";
      sBadge.value = service.badge || "";
      sTitle.value = service.title || "";
      sDescription.value = service.description || "";
      sImage.value = service.image || "";
      sTags.value = (service.tags || []).join(", ");
    } else {
      sEditingId.value = "";
      sModalTitle.textContent = "Add Service";
      sNum.value = String(services.length + 1).padStart(2, "0");
    }
    serviceModal.classList.remove("hidden");
    sTitle.focus();
  }

  function askDelete(type, id, title) {
    pendingDelete = { type, id };
    confirmTitle.textContent = type === "service" ? "Service Remove Karein?" : "Project Remove Karein?";
    confirmText.textContent = `"${title}" portfolio se remove ho jayega.`;
    confirmModal.classList.remove("hidden");
  }

  function unlock() {
    authScreen.classList.add("hidden");
    adminApp.classList.remove("hidden");
    userLabel.textContent = store.isSupabaseMode()
      ? (store.getCurrentUserEmail() || "Supabase Admin")
      : "Local Mode Admin";
    populateCategories();
    loadAll();
  }

  /* ---------------- EVENTS ---------------- */
  setupAuthUI();

  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    authError.textContent = "";
    loginBtn.disabled = true;
    try {
      if (store.isSupabaseMode()) {
        await store.signInSupabase(emailInput.value.trim(), passInput.value);
      } else {
        await store.signInLocal(passInput.value);
      }
      passInput.value = "";
      unlock();
    } catch (err) {
      authError.textContent = err.message;
    } finally {
      loginBtn.disabled = false;
    }
  });

  logoutBtn.addEventListener("click", () => {
    store.signOut();
    adminApp.classList.add("hidden");
    authScreen.classList.remove("hidden");
  });

  dismissBanner.addEventListener("click", () => modeBanner.classList.add("hidden"));

  // Tabs
  cmsTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      cmsTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.dataset.section;
      cmsSections.forEach((sec) => {
        sec.classList.toggle("hidden", sec.id !== `sec-${target}`);
      });
    });
  });

  // Close modals
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.close)?.classList.add("hidden");
    });
  });

  // Project controls
  searchInput.addEventListener("input", renderProjects);
  categoryFilter.addEventListener("change", renderProjects);
  openAddProjectBtn.addEventListener("click", () => openProjectModal());
  emptyAddProjectBtn.addEventListener("click", () => openProjectModal());
  pTitle.addEventListener("input", () => {
    if (!pEditingId.value) pId.value = store.slugify(pTitle.value);
  });
  pImage.addEventListener("input", updateProjectPreview);
  pUrl.addEventListener("input", updateProjectPreview);
  pClearImgBtn.addEventListener("click", () => { pImage.value = ""; updateProjectPreview(); });
  pImageFile.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxW = 1200;
        const scale = img.width > maxW ? maxW / img.width : 1;
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        pImage.value = c.toDataURL("image/jpeg", 0.82);
        updateProjectPreview();
        showToast("Image attached!");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  projectForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      id: pId.value.trim() || store.slugify(pTitle.value),
      title: pTitle.value.trim(),
      category: pCategory.value,
      projectUrl: pUrl.value.trim(),
      description: pDescription.value.trim(),
      image: pImage.value.trim(),
      technologies: pTech.value.split(",").map((t) => t.trim()).filter(Boolean),
      type: pType.value.trim(),
      published: pPublished.checked,
      featured: pFeatured.checked
    };
    pSaveBtn.disabled = true;
    try {
      if (pEditingId.value) {
        await store.updateProject(pEditingId.value, payload);
        showToast("Project updated!");
      } else {
        await store.addProject(payload);
        showToast("Project added!");
      }
      projectModal.classList.add("hidden");
      await loadAll();
    } catch (err) {
      showToast(err.message, true);
    } finally {
      pSaveBtn.disabled = false;
    }
  });

  // Service controls
  openAddServiceBtn.addEventListener("click", () => openServiceModal());
  serviceForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      id: sEditingId.value || store.slugify(sTitle.value),
      num: sNum.value.trim() || String(services.length + 1).padStart(2, "0"),
      badge: sBadge.value.trim() || "SERVICE",
      title: sTitle.value.trim(),
      description: sDescription.value.trim(),
      image: sImage.value.trim(),
      tags: sTags.value.split(",").map((t) => t.trim()).filter(Boolean)
    };
    try {
      if (sEditingId.value) {
        await store.updateService(sEditingId.value, payload);
        showToast("Service updated!");
      } else {
        await store.addService(payload);
        showToast("Service added!");
      }
      serviceModal.classList.add("hidden");
      await loadAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Hero & About save
  heroAboutForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const next = {
      ...settings,
      hero: {
        eyebrow: document.getElementById("hEyebrow").value.trim(),
        headlineBefore: document.getElementById("hBefore").value.trim(),
        headlineAccent: document.getElementById("hAccent").value.trim(),
        headlineAfter: document.getElementById("hAfter").value.trim(),
        text: document.getElementById("hText").value.trim(),
        meta: [
          { value: document.getElementById("hM1Val").value.trim(), label: document.getElementById("hM1Lbl").value.trim() },
          { value: document.getElementById("hM2Val").value.trim(), label: document.getElementById("hM2Lbl").value.trim() },
          { value: document.getElementById("hM3Val").value.trim(), label: document.getElementById("hM3Lbl").value.trim() }
        ]
      },
      about: {
        lead: document.getElementById("aLead").value.trim(),
        p1: document.getElementById("aP1").value.trim(),
        p2: document.getElementById("aP2").value.trim()
      }
    };
    try {
      settings = await store.saveSiteSettings(next);
      showToast("Hero & About saved!");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Contact save
  contactFormCms.addEventListener("submit", async (e) => {
    e.preventDefault();
    const next = {
      ...settings,
      contact: {
        email: document.getElementById("cEmail").value.trim(),
        whatsapp: document.getElementById("cWhatsapp").value.replace(/\D/g, ""),
        footerBrand: document.getElementById("cFooterBrand").value.trim(),
        footerTagline: document.getElementById("cFooterTagline").value.trim()
      }
    };
    try {
      settings = await store.saveSiteSettings(next);
      showToast("Contact & Footer saved!");
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Confirm delete
  confirmDeleteBtn.addEventListener("click", async () => {
    if (!pendingDelete) return;
    try {
      if (pendingDelete.type === "service") {
        await store.deleteService(pendingDelete.id);
        showToast("Service removed.");
      } else {
        await store.deleteProject(pendingDelete.id);
        showToast("Project removed.");
      }
      confirmModal.classList.add("hidden");
      pendingDelete = null;
      await loadAll();
    } catch (err) {
      showToast(err.message, true);
    }
  });

  // Export / Import / Reset
  exportJsBtn.addEventListener("click", async () => {
    const content = await store.exportProjectsDataJS();
    downloadFile("projects-data.js", content, "application/javascript");
    showToast("projects-data.js downloaded!");
  });
  exportBackupBtn.addEventListener("click", async () => {
    const content = await store.exportFullBackupJSON();
    downloadFile("portfolio-cms-backup.json", content, "application/json");
    showToast("Full CMS backup downloaded!");
  });
  importBackupInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        store.importBackup(JSON.parse(String(reader.result)));
        loadAll();
        showToast("Backup imported!");
      } catch (err) {
        showToast(`Import error: ${err.message}`, true);
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
  resetBtn.addEventListener("click", () => {
    if (store.isSupabaseMode()) {
      showToast("Supabase mode mein reset disabled hai.", true);
      return;
    }
    store.resetLocalDefaults();
    loadAll();
    showToast("Default CMS data restored!");
  });


  /* =====================================================
     FULL CMS EXTENSIONS: HERO PHOTO, CAPABILITIES,
     INTERIOR SHOWCASE & SAAS / SYNVORA
     ===================================================== */
  const capEditor = document.getElementById("capEditor");
  const addCapBtn = document.getElementById("addCapBtn");
  const interiorCardsEditor = document.getElementById("interiorCardsEditor");
  const showcaseForm = document.getElementById("showcaseForm");

  function renderCapRows(list) {
    if (!capEditor) return;
    capEditor.innerHTML = "";
    (list || []).forEach((c, idx) => {
      const row = document.createElement("div");
      row.className = "cap-row";
      row.style.cssText = "display:grid;grid-template-columns:70px 180px 1fr auto;gap:8px;align-items:center;";
      row.innerHTML = `
        <input type="text" class="cap-num" value="${esc(c.num || String(idx + 1).padStart(2, "0"))}" placeholder="01" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);" />
        <input type="text" class="cap-title" value="${esc(c.title || "")}" placeholder="Title" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);" />
        <input type="text" class="cap-desc" value="${esc(c.desc || "")}" placeholder="Short description" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);" />
        <button type="button" class="btn btn-danger btn-sm cap-del">×</button>
      `;
      row.querySelector(".cap-del").addEventListener("click", () => row.remove());
      capEditor.appendChild(row);
    });
  }

  function readCapRows() {
    if (!capEditor) return [];
    return [...capEditor.querySelectorAll(".cap-row")].map((row, idx) => ({
      num: row.querySelector(".cap-num").value.trim() || String(idx + 1).padStart(2, "0"),
      title: row.querySelector(".cap-title").value.trim(),
      desc: row.querySelector(".cap-desc").value.trim()
    })).filter((c) => c.title);
  }

  function renderInteriorCards(list) {
    if (!interiorCardsEditor) return;
    interiorCardsEditor.innerHTML = "";
    (list || []).forEach((c) => {
      const row = document.createElement("div");
      row.className = "int-card-row";
      row.style.cssText = "display:grid;grid-template-columns:220px 1fr;gap:8px;";
      row.innerHTML = `
        <input type="text" class="int-title" value="${esc(c.title || "")}" placeholder="Card Title" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);" />
        <input type="text" class="int-desc" value="${esc(c.desc || "")}" placeholder="Card Description" style="padding:9px;border-radius:10px;border:1px solid var(--border);background:rgba(255,255,255,0.04);color:var(--text);" />
      `;
      interiorCardsEditor.appendChild(row);
    });
  }

  function readInteriorCards() {
    if (!interiorCardsEditor) return [];
    return [...interiorCardsEditor.querySelectorAll(".int-card-row")].map((row) => ({
      title: row.querySelector(".int-title").value.trim(),
      desc: row.querySelector(".int-desc").value.trim()
    }));
  }

  if (addCapBtn) {
    addCapBtn.addEventListener("click", () => {
      const current = readCapRows();
      current.push({ num: String(current.length + 1).padStart(2, "0"), title: "", desc: "" });
      renderCapRows(current);
    });
  }

  // Augment fillSettingsForms
  const _origFill = fillSettingsForms;
  fillSettingsForms = function () {
    _origFill();
    const h = settings.hero || {};
    const photoEl = document.getElementById("hPhotoUrl");
    if (photoEl) photoEl.value = h.photoUrl || "";
    const badgeEl = document.getElementById("hPhotoBadge");
    if (badgeEl) badgeEl.value = h.photoBadge || "";
    const titleEl = document.getElementById("hPhotoTitle");
    if (titleEl) titleEl.value = h.photoTitle || "";

    renderCapRows((settings.about && settings.about.capabilities) || []);

    const intr = settings.interior || {};
    if (document.getElementById("iEyebrow")) {
      document.getElementById("iEyebrow").value = intr.eyebrow || "";
      document.getElementById("iBefore").value = intr.titleBefore || "";
      document.getElementById("iAccent").value = intr.titleAccent || "";
      document.getElementById("iAfter").value = intr.titleAfter || "";
      document.getElementById("iSubtitle").value = intr.subtitle || "";
      renderInteriorCards(intr.cards || []);
    }

    const sa = settings.saas || {};
    if (document.getElementById("saEyebrow")) {
      document.getElementById("saEyebrow").value = sa.eyebrow || "";
      document.getElementById("saBefore").value = sa.titleBefore || "";
      document.getElementById("saAccent").value = sa.titleAccent || "";
      document.getElementById("saSubtitle").value = sa.subtitle || "";
      document.getElementById("saSpotBefore").value = sa.spotlightBefore || "";
      document.getElementById("saSpotAccent").value = sa.spotlightAccent || "";
      document.getElementById("saModules").value = (sa.modules || []).join(", ");
    }
  };

  // Capture hero photo & capabilities on Hero & About submit
  heroAboutForm.addEventListener("submit", async () => {
    setTimeout(async () => {
      try {
        const merged = {
          ...settings,
          hero: {
            ...settings.hero,
            photoUrl: (document.getElementById("hPhotoUrl")?.value || "").trim(),
            photoBadge: (document.getElementById("hPhotoBadge")?.value || "").trim(),
            photoTitle: (document.getElementById("hPhotoTitle")?.value || "").trim()
          },
          about: {
            ...settings.about,
            capabilities: readCapRows()
          }
        };
        settings = await store.saveSiteSettings(merged);
      } catch (err) {
        console.warn("Extended hero/about save error:", err);
      }
    }, 60);
  });

  if (showcaseForm) {
    showcaseForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const next = {
        ...settings,
        interior: {
          eyebrow: document.getElementById("iEyebrow").value.trim(),
          titleBefore: document.getElementById("iBefore").value.trim(),
          titleAccent: document.getElementById("iAccent").value.trim(),
          titleAfter: document.getElementById("iAfter").value.trim(),
          subtitle: document.getElementById("iSubtitle").value.trim(),
          cards: readInteriorCards()
        },
        saas: {
          eyebrow: document.getElementById("saEyebrow").value.trim(),
          titleBefore: document.getElementById("saBefore").value.trim(),
          titleAccent: document.getElementById("saAccent").value.trim(),
          titleAfter: "",
          subtitle: document.getElementById("saSubtitle").value.trim(),
          spotlightBefore: document.getElementById("saSpotBefore").value.trim(),
          spotlightAccent: document.getElementById("saSpotAccent").value.trim(),
          modules: document.getElementById("saModules").value.split(",").map((m) => m.trim()).filter(Boolean)
        }
      };
      try {
        settings = await store.saveSiteSettings(next);
        showToast("Interior & SaaS saved!");
      } catch (err) {
        showToast(err.message, true);
      }
    });
  }

  if (store.isAuthenticated()) {
    unlock();
  }
});
