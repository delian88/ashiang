# Anambra State Health Insurance Agency (ASHIA) — Website Clone

Faithful full-stack clone of the archived ASHIA website (`https://ashiang.org/`) built with **React + Vite** on the frontend and **PHP 8** on the backend, structured cleanly for easy redesign.

## Project Structure

- `frontend/` — React + Vite SPA (`react-router-dom`, `lucide-react`)
  - `src/styles/theme.css` — Centralized CSS custom properties (colors, typography, spacing) for fast redesign
  - `src/styles/layout.css` — Component and page layouts
  - `src/pages/` — `HomePage`, `AboutPage`, `ServicesPage`, `BenefitsPage`, `FaqPage`, `BlogPage`, `PostDetailPage`, `ContactPage`, `PrivacyPolicyPage`
  - `public/assets/images/` — Archived ASHIA logos, hero slider photos, and medical icons
- `backend/` — PHP 8 REST API (zero external dependencies)
  - `index.php` & `router.php` — API router
  - `data/site.json`, `data/pages.json`, `data/posts.json` — Exact website contents extracted from the archived site
  - `data/submissions/` — Persisted contact inquiries (`contacts.json`) and newsletter signups (`newsletter.json`)

## Running Locally

### 1. Start the PHP Backend (port 8000)

```powershell
cd backend
php -S 127.0.0.1:8000 router.php
```

### 2. Start the React + Vite Frontend (port 5173)

```powershell
cd frontend
npm install
npm run dev
```

Vite automatically proxies `/api/*` requests to `http://127.0.0.1:8000`.

## PHP Backend API Endpoints

- `GET /api/health` — Backend status check
- `GET /api/site` — Agency metadata, top bar, navigation, document links, contact info
- `GET /api/pages/{slug}` — Page content (`home`, `about`, `services`, `benefits`, `faq`, `contact`, `privacy-policy`)
- `GET /api/posts` — News/blog listing (supports `?q=`, `?category=`, `?limit=`)
- `GET /api/posts/{slug}` — Single article with related articles
- `POST /api/contact` — Submit contact or appointment inquiry
- `POST /api/newsletter` — Subscribe to the newsletter
