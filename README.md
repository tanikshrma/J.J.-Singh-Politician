# J.J. Singh — Ward No. 35, Chandigarh Website

Official public profile and resident information website for **J.J. Singh, Ward No. 35, Chandigarh** (Sectors 48, 49, 50 & 63), associated with the **Indian National Congress**.

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, supporting **English, Hindi (हिंदी), and Punjabi (ਪੰਜਾਬੀ)** with an editorial civic visual system.

---

## Project Architecture

```text
jj-singh-website/
├── public/
│   ├── favicon.ico
│   ├── icons/
│   │   └── icon-192.png
│   └── images/
│       ├── activities/       # Resident interaction photographs
│       ├── banners/          # Hero portrait, Chandigarh backdrop & navy civic texture
│       ├── branding/         # Indian National Congress emblem
│       └── gallery/          # Sector 48, 49, 50 & 63 neighbourhood imagery
├── src/
│   ├── app/
│   │   ├── api/concerns/     # Hardened citizen concern POST endpoint
│   │   ├── error.tsx         # Client error boundary
│   │   ├── globals.css       # Tailwind v4 tokens & multilingual typography rules
│   │   ├── layout.tsx        # Root layout, fonts, SEO metadata & Schema.org JSON-LD
│   │   ├── not-found.tsx     # Brand-consistent 404 page
│   │   ├── page.tsx          # Home page entry
│   │   ├── robots.ts         # Dynamic /robots.txt
│   │   └── sitemap.ts        # Dynamic /sitemap.xml
│   ├── components/
│   │   ├── common/           # SectionHeader, SafeImage, SmoothScrollProvider, modals
│   │   ├── layout/           # SiteHeader, SiteFooter, WardWebsiteClient
│   │   └── sections/         # Hero, About, Ward 35, Issues, Activities, Updates, Gallery, Form, Contact
│   ├── config/               # Site metadata, contact constants & environment helpers
│   ├── constants/            # Navigation & tricolour section structure
│   ├── data/                 # Typed sector, issue, activity & gallery datasets
│   ├── hooks/                # Scroll-spy active section observer
│   ├── lib/                  # Plain-text sanitization & sliding-window rate limiter
│   ├── locales/              # Complete EN / HI / PA dictionaries
│   ├── services/             # Client API service & WhatsApp fallback formatter
│   └── types/                # Shared TypeScript interfaces
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js 20+ (or Bun 1.2+)
- npm / bun package manager

### Local Development

```bash
# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run development server on http://localhost:3000
npm run dev
```

### Verification Scripts

```bash
npm run lint        # Run ESLint across the codebase
npm run typecheck   # Strict TypeScript checking (tsc --noEmit)
npm run build       # Production Next.js build (standalone output)
npm run start       # Start compiled production server
```

---

## Environment Variables

Configure these in `.env.local` for local testing or in your hosting provider's environment settings:

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL (e.g., `https://jjsinghward35.in`) used in Open Graph tags, `sitemap.xml`, and `robots.txt`. |
| `CONCERN_WEBHOOK_URL` | Optional | Server-side HTTPS endpoint that receives validated JSON submissions from `POST /api/concerns`. Must be a public `https://` URL (loopback and private network hosts are rejected). |
| `CONCERN_WEBHOOK_SECRET` | Optional | Shared secret sent in the `X-Concern-Secret` request header when forwarding to `CONCERN_WEBHOOK_URL`. |

### Citizen Concern Form Delivery Behaviour

- All submissions are validated, sanitized, checked against a hidden honeypot field and submission timing guard, and rate-limited (`5` requests per `15` minutes per IP).
- **When `CONCERN_WEBHOOK_URL` is configured:** The server forwards the sanitized submission over HTTPS with a 10-second timeout and returns `201 Created` with a generated reference ID (`W35-YYYYMMDD-XXXXXX`).
- **When `CONCERN_WEBHOOK_URL` is not configured:** The server honestly returns `503 Service Unavailable` (`BACKEND_NOT_CONFIGURED`) and the UI presents direct **WhatsApp** (pre-filled with the resident's validated concern) and **Telephone** (`+91 98551 33646`) submission buttons instead of simulating a fake save.

---

## Deployment

This project builds with `output: 'standalone'` and deploys cleanly to:

- **Vercel:** Import repository, set `NEXT_PUBLIC_SITE_URL` (and optional `CONCERN_WEBHOOK_URL` / `CONCERN_WEBHOOK_SECRET`), and deploy with the default Next.js preset.
- **Google Cloud Run / Docker / Node.js Host:** Run `npm run build` and serve `.next/standalone/server.js` (or `npm run start`) on port `3000`.
- **Reverse Proxy / CDN Security Note:** If deploying outside an embedded preview frame, you may optionally add `frame-ancestors 'self'` to the `Content-Security-Policy` header in `next.config.ts` and configure Redis-backed rate limiting if running multiple horizontally scaled instances.

---

## Content Verification Notes

- **Verified Contact Details:** Public Information & Enquiries phone/WhatsApp (`+91 98551 33646`) and official Instagram (`@jjsinghchd`).
