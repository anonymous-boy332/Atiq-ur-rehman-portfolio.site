-- =========================================================
-- ATIQ UR REHMAN PORTFOLIO — FULL SUPABASE CMS SCHEMA
-- Covers: Projects, Services, Hero + Photo, About + Capabilities,
--         Interior Showcase, SaaS / Synvora Showcase, Contact & Footer
-- Supabase Dashboard -> SQL Editor -> Paste -> Run
-- =========================================================

-- 1. PROJECTS TABLE
create table if not exists public.projects (
  id text primary key,
  title text not null,
  category text not null default 'web',
  description text not null default '',
  image text default '',
  project_url text default '',
  project_type text default '',
  technologies text[] default '{}',
  featured boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 2. SERVICES TABLE
create table if not exists public.services (
  id text primary key,
  num text not null default '01',
  title text not null,
  badge text not null default 'SERVICE',
  description text not null default '',
  image text default '',
  tags text[] default '{}',
  sort_order integer not null default 0,
  updated_at timestamptz not null default now()
);

-- 3. SITE SETTINGS TABLE (Hero, About, Interior, SaaS, Contact)
create table if not exists public.site_settings (
  id text primary key default 'main',
  hero jsonb not null default '{}'::jsonb,
  about jsonb not null default '{}'::jsonb,
  interior jsonb not null default '{}'::jsonb,
  saas jsonb not null default '{}'::jsonb,
  contact jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Safe upgrade if table already existed from v1
alter table public.site_settings add column if not exists interior jsonb not null default '{}'::jsonb;
alter table public.site_settings add column if not exists saas jsonb not null default '{}'::jsonb;

-- Insert default row
insert into public.site_settings (id, hero, about, interior, saas, contact)
values (
  'main',
  '{
    "eyebrow": "DIGITAL DESIGN • DEVELOPMENT • PRODUCT BUILDING",
    "headlineBefore": "I Design, Develop &",
    "headlineAccent": "Build",
    "headlineAfter": "Digital Experiences.",
    "text": "I''m Atiq Ur Rehman — a Web Developer, Graphic Designer, E-Commerce Developer, Interior & Layout Designer, and SaaS Product Builder creating professional digital experiences, visual solutions, and scalable software products.",
    "photoUrl": "https://i.ibb.co/TMtfvF2j/1773030313732.jpg",
    "photoBadge": "WEB DEVELOPMENT",
    "photoTitle": "Digital Product Builder",
    "meta": [
      {"value": "10+", "label": "Creative & Technical Areas"},
      {"value": "2D → 3D", "label": "Visual Workflow"},
      {"value": "SaaS", "label": "Product Mindset"}
    ]
  }'::jsonb,
  '{
    "lead": "I work at the intersection of design, technology, visualization and product development.",
    "p1": "My work ranges from websites and e-commerce experiences to graphics, social media content, interior layouts, 2D/3D visualization and complete SaaS business platforms.",
    "p2": "The goal is simple: take an idea, give it a strong visual direction, make it functional, and turn it into something people can actually use.",
    "capabilities": [
      {"num": "01", "title": "Web & Apps", "desc": "Modern websites, dashboards and business applications."},
      {"num": "02", "title": "E-Commerce", "desc": "Storefronts, products, checkout and admin experiences."},
      {"num": "03", "title": "Creative Design", "desc": "Graphics, branding, campaigns and social media visuals."},
      {"num": "04", "title": "2D / 3D", "desc": "Layouts, space planning and visual presentation."},
      {"num": "05", "title": "Interior", "desc": "Residential, commercial and office visualization."},
      {"num": "06", "title": "SaaS / AI", "desc": "Business systems, automation and intelligent products."}
    ]
  }'::jsonb,
  '{
    "eyebrow": "03 / INTERIOR & VISUALIZATION",
    "titleBefore": "From",
    "titleAccent": "2D Plan",
    "titleAfter": "to 3D Reality.",
    "subtitle": "Present spaces clearly — from technical planning to immersive visualization.",
    "cards": [
      {"title": "Interior Design", "desc": "Residential, commercial and office interior planning, furniture layouts and visual direction."},
      {"title": "2D Layout", "desc": "Architectural floor plans, room zoning, circulation, furniture placement and functional layouts."},
      {"title": "3D Visualization", "desc": "Modern 3D interior presentation, lighting balance, materials and spatial storytelling."}
    ]
  }'::jsonb,
  '{
    "eyebrow": "05 / SAAS & BUSINESS SOFTWARE",
    "titleBefore": "Building Something",
    "titleAccent": "Bigger.",
    "titleAfter": "",
    "subtitle": "A next-generation business operating system designed to bring business operations, intelligence and automation into one centralized platform.",
    "spotlightBefore": "One Platform.",
    "spotlightAccent": "Every Operation.",
    "modules": [
      "Customer Relationship Management",
      "Finance",
      "Inventory",
      "Employees & HR",
      "Analytics",
      "AI & Automation"
    ]
  }'::jsonb,
  '{
    "email": "atiqurrehman.programmer@gmail.com",
    "whatsapp": "923302820612",
    "footerBrand": "ATIQ UR REHMAN",
    "footerTagline": "Designing • Developing • Visualizing • Building"
  }'::jsonb
)
on conflict (id) do nothing;

-- =========================================================
-- ROW LEVEL SECURITY (RLS)
-- Visitors (anon) = READ ONLY
-- Authenticated Admin = FULL CREATE / UPDATE / DELETE
-- =========================================================

alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.site_settings enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  using (published = true or auth.role() = 'authenticated');

drop policy if exists "Public can read services" on public.services;
create policy "Public can read services"
  on public.services for select
  using (true);

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  using (true);

drop policy if exists "Admin manages projects" on public.projects;
create policy "Admin manages projects"
  on public.projects for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin manages services" on public.services;
create policy "Admin manages services"
  on public.services for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

drop policy if exists "Admin manages site settings" on public.site_settings;
create policy "Admin manages site settings"
  on public.site_settings for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
