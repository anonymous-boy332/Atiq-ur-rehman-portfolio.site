/* =========================================================
   ATIQ UR REHMAN PORTFOLIO — FULL SUPABASE + LOCAL CMS STORE
   Manages: Projects, Services, Hero + Photo, About + Capabilities,
            Interior Showcase, SaaS / Synvora Showcase, Contact
   ========================================================= */

(function (global) {
  "use strict";

  const AUTH_SESSION_KEY = "atiq_cms_auth_session_v2";

  const DEFAULT_SETTINGS = {
    id: "main",
    hero: {
      eyebrow: "DIGITAL DESIGN • DEVELOPMENT • PRODUCT BUILDING",
      headlineBefore: "I Design, Develop &",
      headlineAccent: "Build",
      headlineAfter: "Digital Experiences.",
      text: "I'm Atiq Ur Rehman — a Web Developer, Graphic Designer, E-Commerce Developer, Interior & Layout Designer, and SaaS Product Builder creating professional digital experiences, visual solutions, and scalable software products.",
      photoUrl: "https://i.ibb.co/TMtfvF2j/1773030313732.jpg",
      photoBadge: "WEB DEVELOPMENT",
      photoTitle: "Digital Product Builder",
      meta: [
        { value: "10+", label: "Creative & Technical Areas" },
        { value: "2D → 3D", label: "Visual Workflow" },
        { value: "SaaS", label: "Product Mindset" }
      ]
    },
    about: {
      lead: "I work at the intersection of design, technology, visualization and product development.",
      p1: "My work ranges from websites and e-commerce experiences to graphics, social media content, interior layouts, 2D/3D visualization and complete SaaS business platforms.",
      p2: "The goal is simple: take an idea, give it a strong visual direction, make it functional, and turn it into something people can actually use.",
      capabilities: [
        { num: "01", title: "Web & Apps", desc: "Modern websites, dashboards and business applications." },
        { num: "02", title: "E-Commerce", desc: "Storefronts, products, checkout and admin experiences." },
        { num: "03", title: "Creative Design", desc: "Graphics, branding, campaigns and social media visuals." },
        { num: "04", title: "2D / 3D", desc: "Layouts, space planning and visual presentation." },
        { num: "05", title: "Interior", desc: "Residential, commercial and office visualization." },
        { num: "06", title: "SaaS / AI", desc: "Business systems, automation and intelligent products." }
      ]
    },
    interior: {
      eyebrow: "03 / INTERIOR & VISUALIZATION",
      titleBefore: "From",
      titleAccent: "2D Plan",
      titleAfter: "to 3D Reality.",
      subtitle: "Present spaces clearly — from technical planning to immersive visualization.",
      cards: [
        { title: "Interior Design", desc: "Residential, commercial and office interior planning, furniture layouts and visual direction." },
        { title: "2D Layout", desc: "Architectural floor plans, room zoning, circulation, furniture placement and functional layouts." },
        { title: "3D Visualization", desc: "Modern 3D interior presentation, lighting balance, materials and spatial storytelling." }
      ]
    },
    saas: {
      eyebrow: "05 / SAAS & BUSINESS SOFTWARE",
      titleBefore: "Building Something",
      titleAccent: "Bigger.",
      titleAfter: "",
      subtitle: "A next-generation business operating system designed to bring business operations, intelligence and automation into one centralized platform.",
      spotlightBefore: "One Platform.",
      spotlightAccent: "Every Operation.",
      modules: [
        "Customer Relationship Management",
        "Finance",
        "Inventory",
        "Employees & HR",
        "Analytics",
        "AI & Automation"
      ]
    },
    contact: {
      email: "atiqurrehman.programmer@gmail.com",
      whatsapp: "923302820612",
      footerBrand: "ATIQ UR REHMAN",
      footerTagline: "Designing • Developing • Visualizing • Building"
    }
  };

  const DEFAULT_SERVICES = [
    { id: "website-development", num: "01", title: "Website Development", badge: "WEB / DEVELOPMENT", description: "Business websites, landing pages, web apps, dashboards and responsive interfaces.", image: "https://i.ibb.co/zTfZMCG3/IMG-20260829-WA0000.jpg", tags: ["HTML", "CSS", "JS", "PHP", "Laravel"] },
    { id: "ecommerce-development", num: "02", title: "E-Commerce Development", badge: "E-COMMERCE / PRODUCT", description: "Online stores, product catalogs, carts, checkout, customer accounts and admin systems.", image: "https://i.ibb.co/v4fLGfy1/IMG-20260829-WA0020.jpg", tags: ["Store", "Cart", "Checkout", "Admin"] },
    { id: "graphic-design", num: "03", title: "Graphic Design", badge: "GRAPHIC / CREATIVE", description: "Business graphics, marketing creatives, banners, posters, flyers and visual branding.", image: "https://i.ibb.co/V7SLDwQ/IMG-20260829-WA0002.jpg", tags: ["Branding", "Marketing", "Print", "Digital"] },
    { id: "social-media-creative", num: "04", title: "Social Media Creative", badge: "SOCIAL / CREATIVE", description: "Instagram, Facebook, stories, promotional campaigns and branded content.", image: "https://i.ibb.co/vxr4BmLY/9b33d6eac666f2b6887f64016045c1c8.jpg", tags: ["Instagram", "Facebook", "Campaigns"] },
    { id: "digital-marketing", num: "05", title: "Digital Marketing", badge: "MARKETING / GROWTH", description: "Campaign strategy, online branding, paid advertising support and growth-focused visual communication.", image: "https://i.ibb.co/23V2h1rW/IMG-20260829-WA0019.jpg", tags: ["Ads", "Growth", "Strategy"] },
    { id: "interior-design", num: "06", title: "Interior Design", badge: "INTERIOR / SPACE", description: "Residential, commercial and office interior planning, furniture layouts and visual direction.", image: "https://i.ibb.co/7x13bL7h/IMG-20260829-WA0005.jpg", tags: ["Residential", "Office", "Commercial"] },
    { id: "2d-layout", num: "07", title: "2D Layout", badge: "2D / FLOOR PLAN", description: "Architectural floor plans, room zoning, circulation, furniture placement and functional layouts.", image: "https://i.ibb.co/XfNsH6Zq/IMG-20260829-WA0007.jpg", tags: ["Floor Plan", "Zoning", "Drafting"] },
    { id: "3d-visualization", num: "08", title: "3D Visualization", badge: "3D / RENDER", description: "Modern 3D interior presentation, lighting balance, materials and spatial storytelling.", image: "https://i.ibb.co/7x13bL7h/IMG-20260829-WA0005.jpg", tags: ["3D", "Lighting", "Materials"] }
  ];

  const getConfig = () => global.PORTFOLIO_CONFIG || {
    mode: "local",
    supabaseUrl: "",
    supabaseAnonKey: "",
    tables: { projects: "projects", services: "services", settings: "site_settings" },
    storageKeys: { projects: "atiq_cms_projects_v2", services: "atiq_cms_services_v2", settings: "atiq_cms_settings_v2" },
    localPin: "admin123",
    categories: []
  };

  function slugify(text) {
    return String(text || "item").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `item-${Date.now()}`;
  }
  function normalizeCategory(cat) {
    const val = String(cat || "web").toLowerCase().trim();
    return val === "marketing" ? "digital" : val;
  }
  function toArray(val) {
    if (Array.isArray(val)) return val.map((t) => String(t).trim()).filter(Boolean);
    if (typeof val === "string") return val.split(",").map((t) => t.trim()).filter(Boolean);
    return [];
  }

  function normalizeProject(raw) {
    const category = normalizeCategory(raw.category);
    const title = String(raw.title || "Untitled Project").trim();
    return {
      id: String(raw.id || slugify(title)).trim(),
      title,
      category,
      description: String(raw.description || "").trim(),
      image: String(raw.image || "").trim(),
      projectUrl: String(raw.projectUrl ?? raw.project_url ?? "").trim(),
      type: String(raw.type ?? raw.project_type ?? "").trim(),
      technologies: toArray(raw.technologies),
      featured: Boolean(raw.featured),
      published: raw.published !== false,
      updatedAt: raw.updatedAt ?? raw.updated_at ?? new Date().toISOString()
    };
  }
  function projectToDb(p) {
    return {
      id: p.id, title: p.title, category: p.category, description: p.description,
      image: p.image, project_url: p.projectUrl, project_type: p.type,
      technologies: p.technologies, featured: p.featured, published: p.published,
      updated_at: new Date().toISOString()
    };
  }

  function normalizeService(raw, idx = 0) {
    const title = String(raw.title || "New Service").trim();
    return {
      id: String(raw.id || slugify(title)).trim(),
      num: String(raw.num || String(idx + 1).padStart(2, "0")).trim(),
      title,
      badge: String(raw.badge || "SERVICE").trim().toUpperCase(),
      description: String(raw.description || "").trim(),
      image: String(raw.image || "").trim(),
      tags: toArray(raw.tags),
      sortOrder: Number.isFinite(Number(raw.sortOrder ?? raw.sort_order)) ? Number(raw.sortOrder ?? raw.sort_order) : idx
    };
  }
  function serviceToDb(s) {
    return {
      id: s.id, num: s.num, title: s.title, badge: s.badge,
      description: s.description, image: s.image, tags: s.tags,
      sort_order: s.sortOrder, updated_at: new Date().toISOString()
    };
  }

  function mergeSettings(raw) {
    const d = JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
    if (!raw || typeof raw !== "object") return d;
    return {
      id: "main",
      hero: { ...d.hero, ...(raw.hero || {}) },
      about: { ...d.about, ...(raw.about || {}) },
      interior: { ...d.interior, ...(raw.interior || {}) },
      saas: { ...d.saas, ...(raw.saas || {}) },
      contact: { ...d.contact, ...(raw.contact || {}) }
    };
  }

  function getDefaultProjects() {
    return typeof portfolioProjects !== "undefined" && Array.isArray(portfolioProjects)
      ? portfolioProjects.map(normalizeProject)
      : [];
  }
  function readLocal(key, fallback) {
    try {
      const saved = global.localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch {}
    return fallback;
  }
  function writeLocal(key, val) {
    global.localStorage.setItem(key, JSON.stringify(val));
  }
  function getSession() {
    try {
      const raw = global.sessionStorage.getItem(AUTH_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  }
  function setSession(session) {
    if (session) global.sessionStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(session));
    else global.sessionStorage.removeItem(AUTH_SESSION_KEY);
  }

  function supabaseHeaders(useAuth = false) {
    const cfg = getConfig();
    const session = getSession();
    return {
      "Content-Type": "application/json",
      apikey: cfg.supabaseAnonKey,
      Authorization: `Bearer ${(useAuth && session?.access_token) || cfg.supabaseAnonKey}`
    };
  }
  async function sbFetch(path, options = {}, useAuth = false) {
    const base = String(getConfig().supabaseUrl || "").replace(/\/+$/, "");
    const res = await fetch(`${base}${path}`, {
      ...options,
      headers: { ...supabaseHeaders(useAuth), ...(options.headers || {}) }
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      throw new Error(`Supabase ${res.status}: ${text || res.statusText}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  global.PortfolioStore = {
    DEFAULT_SETTINGS,
    DEFAULT_SERVICES,
    slugify,
    isSupabaseMode() {
      const cfg = getConfig();
      return (
        cfg.mode === "supabase" &&
        Boolean(cfg.supabaseUrl && !cfg.supabaseUrl.includes("YOUR_PROJECT_ID")) &&
        Boolean(cfg.supabaseAnonKey && !cfg.supabaseAnonKey.includes("YOUR_SUPABASE_ANON_KEY"))
      );
    },
    getCategories() { return Array.isArray(getConfig().categories) ? getConfig().categories : []; },
    getCategoryBadge(cat) {
      const f = this.getCategories().find((c) => c.value === normalizeCategory(cat));
      return f ? f.badge : "PROJECT";
    },
    getCategoryLabel(cat) {
      const f = this.getCategories().find((c) => c.value === normalizeCategory(cat));
      return f ? f.label : normalizeCategory(cat).toUpperCase();
    },

    /* AUTH */
    isAuthenticated() {
      const s = getSession();
      if (!s) return false;
      return this.isSupabaseMode() ? Boolean(s.access_token) : s.mode === "local";
    },
    async signInLocal(pin) {
      if (String(pin).trim() !== String(getConfig().localPin || "admin123")) {
        throw new Error("Galat PIN. Dubara try karein.");
      }
      setSession({ mode: "local", email: "local-admin" });
      return true;
    },
    async signInSupabase(email, password) {
      const cfg = getConfig();
      const base = String(cfg.supabaseUrl || "").replace(/\/+$/, "");
      const res = await fetch(`${base}/auth/v1/token?grant_type=password`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: cfg.supabaseAnonKey },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.access_token) {
        throw new Error(data.error_description || data.msg || "Login failed.");
      }
      setSession({ mode: "supabase", access_token: data.access_token, refresh_token: data.refresh_token, email: data.user?.email || email });
      return data;
    },
    signOut() { setSession(null); },
    getCurrentUserEmail() { return getSession()?.email || ""; },

    /* PROJECTS */
    async getProjects() {
      const cfg = getConfig();
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.projects}?select=*&order=updated_at.desc`, { method: "GET" }, this.isAuthenticated());
        return (Array.isArray(rows) ? rows : []).map(normalizeProject);
      }
      const saved = readLocal(cfg.storageKeys.projects, null);
      return Array.isArray(saved) ? saved.map(normalizeProject) : getDefaultProjects();
    },
    async addProject(raw) {
      const cfg = getConfig();
      const proj = normalizeProject(raw);
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.projects}`, { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(projectToDb(proj)) }, true);
        return normalizeProject(rows?.[0] || proj);
      }
      const list = await this.getProjects();
      let uid = proj.id, i = 2;
      while (list.some((p) => p.id === uid)) uid = `${proj.id}-${i++}`;
      proj.id = uid;
      list.unshift(proj);
      writeLocal(cfg.storageKeys.projects, list);
      return proj;
    },
    async updateProject(id, raw) {
      const cfg = getConfig();
      const proj = normalizeProject({ ...raw, id: raw.id || id });
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.projects}?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(projectToDb(proj)) }, true);
        return normalizeProject(rows?.[0] || proj);
      }
      const list = await this.getProjects();
      const idx = list.findIndex((p) => p.id === id);
      if (idx === -1) throw new Error("Project not found.");
      list[idx] = proj;
      writeLocal(cfg.storageKeys.projects, list);
      return proj;
    },
    async deleteProject(id) {
      const cfg = getConfig();
      if (this.isSupabaseMode()) {
        await sbFetch(`/rest/v1/${cfg.tables.projects}?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" }, true);
        return true;
      }
      writeLocal(cfg.storageKeys.projects, (await this.getProjects()).filter((p) => p.id !== id));
      return true;
    },

    /* SERVICES */
    async getServices() {
      const cfg = getConfig();
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.services}?select=*&order=sort_order.asc,num.asc`, { method: "GET" }, false);
        return Array.isArray(rows) && rows.length ? rows.map((r, i) => normalizeService(r, i)) : DEFAULT_SERVICES.map((s, i) => normalizeService(s, i));
      }
      const saved = readLocal(cfg.storageKeys.services, null);
      return Array.isArray(saved) ? saved.map((s, i) => normalizeService(s, i)) : DEFAULT_SERVICES.map((s, i) => normalizeService(s, i));
    },
    async addService(raw) {
      const cfg = getConfig();
      const list = await this.getServices();
      const svc = normalizeService({ ...raw, sortOrder: list.length }, list.length);
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.services}`, { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(serviceToDb(svc)) }, true);
        return normalizeService(rows?.[0] || svc, list.length);
      }
      let uid = svc.id, i = 2;
      while (list.some((s) => s.id === uid)) uid = `${svc.id}-${i++}`;
      svc.id = uid;
      list.push(svc);
      writeLocal(cfg.storageKeys.services, list);
      return svc;
    },
    async updateService(id, raw) {
      const cfg = getConfig();
      const list = await this.getServices();
      const idx = list.findIndex((s) => s.id === id);
      const svc = normalizeService({ ...raw, id: raw.id || id }, idx >= 0 ? idx : 0);
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.services}?id=eq.${encodeURIComponent(id)}`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(serviceToDb(svc)) }, true);
        return normalizeService(rows?.[0] || svc, idx >= 0 ? idx : 0);
      }
      if (idx === -1) throw new Error("Service not found.");
      list[idx] = svc;
      writeLocal(cfg.storageKeys.services, list);
      return svc;
    },
    async deleteService(id) {
      const cfg = getConfig();
      if (this.isSupabaseMode()) {
        await sbFetch(`/rest/v1/${cfg.tables.services}?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" }, true);
        return true;
      }
      writeLocal(cfg.storageKeys.services, (await this.getServices()).filter((s) => s.id !== id));
      return true;
    },

    /* SITE SETTINGS */
    async getSiteSettings() {
      const cfg = getConfig();
      if (this.isSupabaseMode()) {
        const rows = await sbFetch(`/rest/v1/${cfg.tables.settings}?id=eq.main&select=*`, { method: "GET" }, false);
        return mergeSettings(Array.isArray(rows) ? rows[0] : null);
      }
      return mergeSettings(readLocal(cfg.storageKeys.settings, null));
    },
    async saveSiteSettings(settings) {
      const cfg = getConfig();
      const payload = mergeSettings(settings);
      if (this.isSupabaseMode()) {
        await sbFetch(`/rest/v1/${cfg.tables.settings}`, {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=representation" },
          body: JSON.stringify({ ...payload, updated_at: new Date().toISOString() })
        }, true);
        return payload;
      }
      writeLocal(cfg.storageKeys.settings, payload);
      return payload;
    },

    /* BACKUP / EXPORT / RESET */
    async exportFullBackupJSON() {
      const [projects, services, settings] = await Promise.all([
        this.getProjects(), this.getServices(), this.getSiteSettings()
      ]);
      return JSON.stringify({ projects, services, settings }, null, 2);
    },
    async exportProjectsDataJS() {
      const projects = await this.getProjects();
      return `/* Exported from Atiq Ur Rehman Full CMS — ${new Date().toISOString()} */\n\nconst portfolioProjects = ${JSON.stringify(projects, null, 2)};\n`;
    },
    importBackup(parsed) {
      const cfg = getConfig();
      if (Array.isArray(parsed)) { writeLocal(cfg.storageKeys.projects, parsed.map(normalizeProject)); return; }
      if (Array.isArray(parsed.projects)) writeLocal(cfg.storageKeys.projects, parsed.projects.map(normalizeProject));
      if (Array.isArray(parsed.services)) writeLocal(cfg.storageKeys.services, parsed.services.map((s, i) => normalizeService(s, i)));
      if (parsed.settings && typeof parsed.settings === "object") writeLocal(cfg.storageKeys.settings, mergeSettings(parsed.settings));
    },
    resetLocalDefaults() {
      const cfg = getConfig();
      global.localStorage.removeItem(cfg.storageKeys.projects);
      global.localStorage.removeItem(cfg.storageKeys.services);
      global.localStorage.removeItem(cfg.storageKeys.settings);
    }
  };
})(window);
