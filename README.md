# HubOps – Full Stack Developer Task

A production-minded full-stack web application built for the HubOps interview task.
**Stack:** Next.js 14 (App Router) · Node.js · Express.js

---

## Live URL

> _Deploy to Vercel (frontend) + Railway / Render (backend) and paste URLs here._

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/hubops-task.git
cd hubops-task
```

### 2. Start the backend

```bash
cd backend
cp .env.example .env        # edit PORT if needed
npm install
npm run dev                 # starts on http://localhost:4000
```

Test it:

```bash
curl http://localhost:4000/api/services
curl http://localhost:4000/health
```

### 3. Start the frontend

```bash
cd ../frontend
cp .env.local.example .env.local   # set NEXT_PUBLIC_API_URL if backend is not on :4000
npm install
npm run dev                         # starts on http://localhost:3000
```

Open [http://localhost:3000/services](http://localhost:3000/services).

---

## Project Structure

```
hubops/
├── backend/
│   ├── data/
│   │   └── services.js          # In-memory data store
│   ├── middleware/
│   │   └── errorHandler.js      # 404 + global error handler
│   ├── routes/
│   │   └── services.js          # GET /api/services, GET /api/services/:id
│   ├── server.js                # Express entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── layout.js            # Root layout + global metadata
    │   ├── globals.css          # Design tokens, reset
    │   ├── page.js              # Redirects / → /services
    │   └── services/
    │       ├── page.js          # SSR page with SEO metadata
    │       └── page.module.css
    ├── components/
    │   ├── Navbar.js / .module.css
    │   ├── ServiceCard.js / .module.css
    │   └── ServiceGrid.js / .module.css
    ├── lib/
    │   └── api.js               # Centralised fetch utility
    ├── .env.local.example
    └── next.config.js
```

---

## Part 2 — Frontend Quality

### Component structure

Components are split by responsibility:

| Component | Role |
|---|---|
| `Navbar` | Site-wide header, sticky, glassmorphism |
| `ServiceCard` | Renders one service (icon, tag, title, description, CTA) |
| `ServiceGrid` | Lays out an array of `ServiceCard`s in a responsive CSS grid |
| `app/services/page.js` | SSR data-fetching, metadata export, error/empty states |
| `lib/api.js` | Single place to change base URL or caching strategy |

This separation means a new developer can understand each file in isolation without reading the whole codebase.

### Data fetching

Data is fetched **server-side** inside the async React Server Component (`app/services/page.js`). `fetchServices()` in `lib/api.js` throws on non-2xx responses; the page catches the error and renders a visible error state rather than crashing or silently showing nothing.

**Why SSR over CSR?**
- The services list is public content — it should be indexable by search engines on first load.
- With SSR the HTML arriving at the browser already contains the service cards, so there is no flash of empty content and no client-side waterfall.
- Switching to ISR (Incremental Static Regeneration) later requires only adding `next: { revalidate: 60 }` in `lib/api.js` — zero component changes needed.

### SEO & performance

- **`export const metadata`** in `page.js` generates `<title>`, `<meta name="description">`, Open Graph tags, and a canonical link automatically via Next.js.
- Semantic HTML: `<main>`, `<header>`, `<nav>`, `<section>`, `<article>`, `<h1>` used correctly so crawlers and screen readers understand the page hierarchy.
- Google Fonts loaded with `display=swap` and `<link rel="preconnect">` to minimise render-blocking.
- CSS Modules scoped to components — no unused class leakage, smaller style payloads.
- `aria-label` on interactive elements and `role="alert"` on error states for accessibility.

---

## Part 4 — API Thinking

### How would you scale this API if traffic increases?

1. **Horizontal scaling** — run multiple Node processes behind a load balancer (nginx, AWS ALB). Since the data layer is currently in-memory, migrate to a shared database (PostgreSQL, MongoDB) so every instance reads the same data.
2. **Caching** — add Redis in front of the DB query. A service list that changes rarely should be cached with a short TTL (60 s). For even more scale, push cache to the CDN edge (Cloudflare Workers KV).
3. **Cluster mode** — use Node's `cluster` module or PM2 to utilise all CPU cores on a single machine before scaling out.
4. **Database indexing** — add indexes on fields used in filters (`tag`, `id`) once the data lives in a real DB.

### What security concerns should be addressed in production?

| Concern | Mitigation already in place | What to add |
|---|---|---|
| Excessive requests / DDoS | `express-rate-limit` (100 req / 15 min) | Tune limits per route; add IP blocklisting |
| CORS abuse | Allowlist via `ALLOWED_ORIGINS` env var | Ensure only the production frontend origin is listed |
| Common HTTP exploits | `helmet` sets secure headers | Add CSP header tuned to actual assets |
| Secrets in source | `.env` excluded from git via `.gitignore` | Use a secrets manager (AWS Secrets Manager, Doppler) in CI/CD |
| Input injection | IDs are parsed with `parseInt` and validated | Full input validation library (Zod / Joi) for any POST/PATCH routes |
| HTTPS | Not enforced locally | Terminate TLS at load balancer / reverse proxy in production |

### How would you version this API?

Prefix routes with the version: `/api/v1/services`.

In Express this is a one-line change to the router mount:

```js
app.use("/api/v1/services", servicesRouter);
```

When breaking changes are needed, introduce `/api/v2/services` and run both versions in parallel until clients migrate. Document deprecation timelines in a `CHANGELOG.md` and communicate via `Deprecation` response headers.

---

## Part 6 — SEO & Performance Awareness

### What makes this page SEO-friendly?

- Server-rendered HTML means Googlebot sees fully populated content without executing JavaScript.
- Unique `<title>` and `<meta name="description">` per page via Next.js `metadata` exports.
- Open Graph tags enable rich previews when shared on LinkedIn / Slack.
- Canonical URL prevents duplicate-content penalties if the page is accessible on multiple URLs.
- Semantic HTML (`h1` → `h2` hierarchy, `<article>` per service) signals document structure to crawlers.
- Fast TTFB from SSR improves Core Web Vitals (specifically LCP), which Google uses as a ranking signal.

### What could be improved further if this went live?

- **Structured data (JSON-LD)** — add `ItemList` + `Service` schema markup so Google can show rich results.
- **Image optimisation** — if service cards gain images, use `next/image` with responsive `sizes`.
- **ISR instead of full SSR** — revalidate every 60 s to serve cached HTML instantly while keeping content fresh.
- **Sitemap + robots.txt** — add `app/sitemap.js` and `app/robots.js` (both supported natively in Next.js 14).
- **Font subsetting** — subset Google Fonts to only the characters actually used.

### How would you measure performance?

- **Lighthouse CI** in the GitHub Actions pipeline — fails the build if performance score drops below a threshold.
- **Core Web Vitals** (LCP, CLS, INP) via Google Search Console and Vercel Analytics.
- **Real User Monitoring** — Vercel Speed Insights or Datadog RUM for field data.
- **Synthetic monitoring** — Checkly or Playwright-based cron tests that measure page load from multiple regions.

---

## Part 7 — Refactoring Scenario

> _If a junior developer joins and this project grows 3× in complexity, what would you refactor first and why?_

**First: introduce a typed data layer with Zod.**

Right now, the shape of a "service" is implied — it lives in `data/services.js` and whatever the frontend happens to destructure. As routes multiply and a real database appears, this implicit contract becomes a maintenance trap: a typo in a field name causes a silent `undefined` somewhere in the UI.

Adding Zod schemas creates a single source of truth:

```js
// shared/schemas.js
import { z } from "zod";
export const ServiceSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  icon: z.string(),
  tag: z.string(),
});
```

The router validates its response before sending it; the frontend `fetchServices` validates what it receives. Mismatches throw immediately, with a clear error message, instead of producing mysterious UI bugs.

**Second: move shared TypeScript types to a `packages/types` workspace** (monorepo with Turborepo) so frontend and backend share the same schema without duplication.

This is not premature optimisation at 3× scale — it is the one refactor that makes every subsequent feature safer to build.

---

## Tech Decisions Summary

| Decision | Choice | Reason |
|---|---|---|
| Rendering strategy | SSR (force-dynamic) | SEO + always-fresh data; ISR is one config line away |
| Styling | CSS Modules | Zero runtime cost, scoped by default, no extra dependency |
| API storage | In-memory JS array | Acceptable per spec; swap for DB without changing route logic |
| Security | Helmet + rate-limit + CORS allowlist | Production-grade defaults with minimal overhead |
| Error handling | Centralised middleware + page-level catch | Consistent JSON error shape; UI never crashes silently |
