# Supabase CMS Setup Guide (3 Minutes)

Aapka portfolio ab **Full CMS** ban chuka hai — aap **Projects**, **Services**, **Hero & About**, aur **Contact & Footer** sab kuch `admin.html` se manage kar sakte hain.

## Step 1: Supabase Project Banayein
1. [supabase.com](https://supabase.com) par jayein aur **New Project** banayein (Free tier bilkul kaafi hai).
2. Left menu se **SQL Editor** kholein → **New Query**.
3. Is project ki `supabase-schema.sql` file ka poora code copy-paste kar ke **Run** daba dein.
   - Yeh 3 tables bana dega: `projects`, `services`, aur `site_settings`.
   - Security (RLS) automatically lag jayegi: Visitors sirf **Read** kar sakenge, aur **Add/Edit/Delete** sirf aapka logged-in admin account karega.

## Step 2: Apna Admin Account Banayein
1. Supabase Dashboard → **Authentication** → **Users** → **Add User** → **Create New User**.
2. Apna **Email** aur **Password** set karein (yehi aap `admin.html` mein login ke liye use karenge).

## Step 3: API Keys `api-config.js` Mein Paste Karein
1. Supabase Dashboard → **Settings** → **API** se copy karein:
   - **Project URL** (`https://xxxx.supabase.co`)
   - **anon public key** *(kabhi bhi `service_role` key frontend mein mat dalna!)*
2. `api-config.js` file kholein aur update karein:

```js
mode: "supabase",
supabaseUrl: "https://xxxx.supabase.co",
supabaseAnonKey: "YOUR_ANON_PUBLIC_KEY",
```

## Step 4: Purane Projects Upload Karein (Optional — 1 Click)
- Agar aap apne maujooda projects Supabase mein daalna chahte hain, to `admin.html` se **Export JSON** karein ya seedha `admin.html` se naye projects add kar dein (live database mein save ho jayenge).

## Done!
- Ab jab bhi aap `admin.html` mein koi Project, Service, Hero text ya WhatsApp/Email update karenge, wo live Supabase database mein save hoga aur aapki portfolio website (`index.html`) par **har visitor** ko foran nazar aayega.
