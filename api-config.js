/* =========================================================
   ATIQ UR REHMAN PORTFOLIO — SUPABASE CMS CONFIG
   Local Mode: "local"    (browser localStorage — instant preview)
   Live Mode:  "supabase" (Supabase DB + Auth REST API)
   ========================================================= */

window.PORTFOLIO_CONFIG = {
  /*
   * Supabase connect karne ke liye:
   * 1. mode ko "supabase" kar dein
   * 2. supabaseUrl aur supabaseAnonKey paste karein
   *    (Supabase Dashboard -> Settings -> API)
   */
  mode: "local", // "local" | "supabase"

  supabaseUrl: "https://YOUR_PROJECT_ID.supabase.co",
  supabaseAnonKey: "YOUR_SUPABASE_ANON_KEY",

  /* Table names (supabase-schema.sql ke mutabiq) */
  tables: {
    projects: "projects",
    services: "services",
    settings: "site_settings"
  },

  /* LocalStorage keys (sirf Local Mode ke liye) */
  storageKeys: {
    projects: "atiq_cms_projects_v2",
    services: "atiq_cms_services_v2",
    settings: "atiq_cms_settings_v2"
  },

  /*
   * Sirf Local Mode ke liye casual lock PIN.
   * Supabase Mode mein real Email + Password (Supabase Auth) use hota hai!
   */
  localPin: "admin123",

  /* Portfolio Project Categories (NO "All" button on public site) */
  categories: [
    { value: "web",       label: "Web",               badge: "WEB DEVELOPMENT" },
    { value: "ecommerce", label: "E-Commerce",        badge: "E-COMMERCE" },
    { value: "graphic",   label: "Graphics",          badge: "GRAPHIC DESIGN" },
    { value: "social",    label: "Social",            badge: "SOCIAL MEDIA" },
    { value: "digital",   label: "Digital Marketing", badge: "DIGITAL MARKETING" },
    { value: "interior",  label: "Interior / 3D",     badge: "INTERIOR / 3D" },
    { value: "saas",      label: "SaaS",              badge: "SAAS / AI" }
  ]
};
