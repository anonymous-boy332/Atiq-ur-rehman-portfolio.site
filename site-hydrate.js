/* =========================================================
   ATIQ UR REHMAN PORTFOLIO — FULL CMS LIVE HYDRATION
   Hydrates: Hero + Photo, About + Capabilities, Services,
             Interior Showcase, SaaS / Synvora Showcase, Contact
   ========================================================= */

document.addEventListener("DOMContentLoaded", async () => {
  const store = window.PortfolioStore;
  if (!store) return;

  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function applySettings(settings) {
    if (!settings) return;

    /* ---------------- HERO & PHOTO ---------------- */
    const h = settings.hero || {};
    const eyebrowEl = document.querySelector(".hero .eyebrow");
    if (eyebrowEl && h.eyebrow) eyebrowEl.innerHTML = `<span></span> ${esc(h.eyebrow)}`;
    const h1El = document.querySelector(".hero h1");
    if (h1El && (h.headlineBefore || h.headlineAccent || h.headlineAfter)) {
      h1El.innerHTML = `${esc(h.headlineBefore || "")} <em>${esc(h.headlineAccent || "")}</em> ${esc(h.headlineAfter || "")}`;
    }
    const heroTextEl = document.querySelector(".hero .hero-text");
    if (heroTextEl && h.text) heroTextEl.textContent = h.text;

    const heroMetaEl = document.querySelector(".hero .hero-meta");
    if (heroMetaEl && Array.isArray(h.meta) && h.meta.length) {
      heroMetaEl.innerHTML = h.meta
        .map((m) => `<div><strong>${esc(m.value)}</strong><span>${esc(m.label)}</span></div>`)
        .join("");
    }

    const heroPhotoImg = document.querySelector(".hero-photo-card img");
    if (heroPhotoImg && h.photoUrl) heroPhotoImg.src = h.photoUrl;
    const heroPhotoBadge = document.querySelector(".hero-photo-card .photo-overlay span");
    if (heroPhotoBadge && h.photoBadge) heroPhotoBadge.textContent = h.photoBadge;
    const heroPhotoTitle = document.querySelector(".hero-photo-card .photo-overlay b");
    if (heroPhotoTitle && h.photoTitle) heroPhotoTitle.textContent = h.photoTitle;

    /* ---------------- ABOUT & CAPABILITIES ---------------- */
    const a = settings.about || {};
    const aboutCopy = document.querySelector(".about .about-copy");
    if (aboutCopy && (a.lead || a.p1 || a.p2)) {
      const paras = aboutCopy.querySelectorAll("p");
      if (paras[0] && a.lead) paras[0].innerHTML = `<strong>${esc(a.lead)}</strong>`;
      if (paras[1] && a.p1) paras[1].textContent = a.p1;
      if (paras[2] && a.p2) paras[2].textContent = a.p2;
    }
    const capGrid = document.querySelector(".about .capability-grid");
    if (capGrid && Array.isArray(a.capabilities) && a.capabilities.length) {
      capGrid.innerHTML = a.capabilities
        .map(
          (c, i) => `
          <article>
            <b>${esc(c.num || String(i + 1).padStart(2, "0"))}</b>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.desc)}</p>
          </article>
        `
        )
        .join("");
    }

    /* ---------------- INTERIOR SHOWCASE ---------------- */
    const intr = settings.interior || {};
    const intSec = document.getElementById("interior");
    if (intSec) {
      const no = intSec.querySelector(".section-head .section-no");
      if (no && intr.eyebrow) no.textContent = intr.eyebrow;
      const h2 = intSec.querySelector(".section-head h2");
      if (h2 && (intr.titleBefore || intr.titleAccent || intr.titleAfter)) {
        h2.innerHTML = `${esc(intr.titleBefore || "")} <em>${esc(intr.titleAccent || "")}</em> ${esc(intr.titleAfter || "")}`;
      }
      const p = intSec.querySelector(".section-head p");
      if (p && intr.subtitle) p.textContent = intr.subtitle;
      if (Array.isArray(intr.cards) && intr.cards.length) {
        const cardH3s = intSec.querySelectorAll("h3");
        intr.cards.forEach((c, idx) => {
          if (cardH3s[idx] && c.title) {
            cardH3s[idx].textContent = c.title;
            const nextP = cardH3s[idx].nextElementSibling;
            if (nextP && nextP.tagName === "P" && c.desc) nextP.textContent = c.desc;
          }
        });
      }
    }

    /* ---------------- SAAS / SYNVORA SHOWCASE ---------------- */
    const sa = settings.saas || {};
    const saSec = document.getElementById("saas");
    if (saSec) {
      const no = saSec.querySelector(".section-head .section-no");
      if (no && sa.eyebrow) no.textContent = sa.eyebrow;
      const h2 = saSec.querySelector(".section-head h2");
      if (h2 && (sa.titleBefore || sa.titleAccent || sa.titleAfter)) {
        h2.innerHTML = `${esc(sa.titleBefore || "")} <em>${esc(sa.titleAccent || "")}</em> ${esc(sa.titleAfter || "")}`;
      }
      const p = saSec.querySelector(".section-head p");
      if (p && sa.subtitle) p.textContent = sa.subtitle;
      const firstH3 = saSec.querySelector("h3");
      if (firstH3 && (sa.spotlightBefore || sa.spotlightAccent)) {
        firstH3.innerHTML = `${esc(sa.spotlightBefore || "")} <em>${esc(sa.spotlightAccent || "")}</em>`;
      }
      if (Array.isArray(sa.modules) && sa.modules.length) {
        const h4s = saSec.querySelectorAll("h4");
        // Skip first h4 ("Good morning, Business Owner") and update module titles
        let modIdx = 0;
        h4s.forEach((el) => {
          if (el.textContent.toLowerCase().includes("good morning")) return;
          if (sa.modules[modIdx]) {
            el.textContent = sa.modules[modIdx++];
          }
        });
      }
    }

    /* ---------------- CONTACT & FOOTER ---------------- */
    const ct = settings.contact || {};
    if (ct.email) {
      document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
        el.href = `mailto:${ct.email}`;
        if (el.textContent.includes("@")) el.textContent = ct.email;
      });
    }
    if (ct.whatsapp) {
      const digits = String(ct.whatsapp).replace(/\D/g, "");
      window.PORTFOLIO_WHATSAPP_NUMBER = digits;
      document.querySelectorAll('a[href^="https://wa.me/"]').forEach((el) => {
        el.href = `https://wa.me/${digits}`;
      });
    }
    const footerBrandB = document.querySelector("footer .footer-brand b");
    if (footerBrandB && ct.footerBrand) footerBrandB.textContent = ct.footerBrand;
    const footerBrandSpan = document.querySelector("footer .footer-brand span");
    if (footerBrandSpan && ct.footerTagline) footerBrandSpan.textContent = ct.footerTagline;
  }

  function applyServices(services) {
    const grid = document.querySelector(".services .service-grid");
    if (!grid || !Array.isArray(services) || services.length === 0) return;
    grid.innerHTML = services
      .map((s, idx) => {
        const num = esc(s.num || String(idx + 1).padStart(2, "0"));
        const tags = Array.isArray(s.tags) ? s.tags : [];
        return `
          <article class="service-card reveal visible" data-tilt>
            <span class="service-num">${num}</span>
            <div class="service-visual real-service-photo">
              ${s.image ? `<img src="${esc(s.image)}" alt="${esc(s.title)}" loading="lazy" />` : `<div class="project-image-placeholder">SERVICE</div>`}
              <div class="photo-badge">${esc(s.badge || "SERVICE")}</div>
            </div>
            <h3>${esc(s.title)}</h3>
            <p>${esc(s.description)}</p>
            ${tags.length ? `<div class="tags">${tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
          </article>
        `;
      })
      .join("");
  }

  async function hydrate() {
    try {
      const [settings, services] = await Promise.all([
        store.getSiteSettings(),
        store.getServices()
      ]);
      applySettings(settings);
      applyServices(services);
    } catch (err) {
      console.warn("CMS hydrate fallback:", err);
    }
  }

  hydrate();

  window.addEventListener("storage", (e) => {
    const keys = (window.PORTFOLIO_CONFIG || {}).storageKeys || {};
    if (!store.isSupabaseMode() && (e.key === keys.settings || e.key === keys.services)) {
      hydrate();
    }
  });
});
