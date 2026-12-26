# Admin Panel & Backend Integration Guide

## Kya Add / Fix Kiya Gaya Hai
1. **Admin Panel (`admin.html`)**: Portfolio ke dark theme ke sath integrated admin console jahan se aap projects **Add**, **Edit**, aur **Remove** kar sakte hain.
2. **Live Preview Links**: Har project ke sath category ke hisaab se `projectUrl` (Live Preview link) add/edit kar sakte hain. Portfolio card par automatically **Live Preview ↗** button show hota hai.
3. **"All" Filter Button Removed**: `index.html` ke `#filters` section se **All** button hata diya gaya hai; ab sirf category buttons (`Web`, `E-Commerce`, `Graphics`, `Social`, `Digital Marketing`, `Interior / 3D`, `SaaS`) hain aur default par **Web** active hai.
4. **Bugs Fixed**:
   - `index.html` mein duplicate `id="projectGrid"` aur extra `</div></section>` tags clean kiye.
   - `css//style.css` double slashes ko `css/style.css` mein fix kiya.
   - `projects.js` mein `digital` category label fix kiya (`DIGITAL MARKETING`).
   - `script.js` se duplicate `.filter` click listener hataya.
   - `projects.js` se `console.log` spam hataya.

## Abhi Kaise Chalega (Local Mode — Default)
- `admin.html` kholein aur default PIN enter karein: `admin123` (aap `api-config.js` mein `adminPin` change kar sakte hain).
- Jo bhi project aap add, edit ya remove karenge, wo browser ke `localStorage` mein save hoga aur `index.html` par live update ho jayega.
- **Export JS** button se aap updated `projects-data.js` download kar ke apni GitHub repo mein directly replace bhi kar sakte hain.

## Backend API Se Kaise Connect Karein
`api-config.js` kholein aur sirf ye settings change karein:

```js
window.PORTFOLIO_CONFIG = {
  useBackend: true,
  baseUrl: "https://your-backend-api.com/api",
  endpoints: {
    list: "/projects",        // GET
    create: "/projects",      // POST
    update: "/projects/:id",  // PUT
    remove: "/projects/:id"   // DELETE
  },
  apiKey: "YOUR_API_KEY_OR_JWT", // optional
  authHeader: "Authorization",
  ...
};
```

### Expected REST API Endpoints
| Method | Path | Body / Response |
|--------|------|-----------------|
| `GET` | `/projects` | Returns JSON array `[...]` ya `{ projects: [...] }` |
| `POST` | `/projects` | Creates project, returns created object |
| `PUT` | `/projects/:id` | Updates project by `id`, returns updated object |
| `DELETE` | `/projects/:id` | Deletes project by `id`, returns `200`/`204` |

### Project JSON Schema
```json
{
  "id": "my-new-project",
  "title": "My New Project",
  "category": "web",
  "description": "Short project description.",
  "image": "https://example.com/cover.jpg",
  "projectUrl": "https://live-demo.com",
  "type": "Web App",
  "technologies": ["HTML", "CSS", "JavaScript"],
  "featured": true,
  "published": true
}
```

Valid `category` values: `web`, `ecommerce`, `graphic`, `social`, `digital`, `interior`, `saas`.

> **Security Note**: `adminPin` sirf client-side casual lock hai. Production backend lagate waqt authentication (JWT / session / API token) server side par zaroor implement karein.
