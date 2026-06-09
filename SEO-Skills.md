# NeuBodhi SEO Skills

Authoritative SEO rules for this repository. **Do not guess** titles, descriptions, URLs, or structured data — derive them from `src/data/*`, existing page copy, or `src/lib/seo/site.js`.

## Site constants

| Field | Source |
|-------|--------|
| Site name | `NeuBodhi` (`src/lib/seo/site.js`) |
| Base URL | `NEXT_PUBLIC_SITE_URL` env var, fallback `https://neubodhi.in` |
| Default description | Root layout / home hero copy |
| Default OG image | `/images/isaca/isaca.png` |
| Logo | `/images/shared/NeuBodhi-logo.svg` |
| Contact email | `sarvesh.devi@neubodhi.in` (from legal data) |
| Social profiles | LinkedIn + YouTube in `siteConfig.socialProfiles` |
| Address | Pune, IN (city only — no street in project data) |

## Brand entity (ranking for “NeuBodhi”)

1. **Organization + WebSite JSON-LD** on home page (`HomePageJsonLd`) — linked `@id` graph with logo, `sameAs`, contactPoint, `knowsAbout`.
2. **Consistent brand signals** — on every page via `createMetadata()` / `getBrandMetadataFields()`:
   - `applicationName`, `authors`, `creator`, `publisher`
   - `keywords` (default list in `siteConfig.defaultKeywords` + optional page terms)
   - `category`, `referrer`, `formatDetection`
3. **Social profiles** — LinkedIn and YouTube in `sameAs`; add `twitterHandle` to `siteConfig` when confirmed.
4. **Web app manifest** — `src/app/manifest.js` with brand name and theme color.
5. **Production:** set `NEXT_PUBLIC_SITE_URL=https://neubodhi.in`, verify domain in Google Search Console, and ensure LinkedIn company page links to the site.

## Metadata (Next.js App Router)

1. **Every public route** must export `metadata` or `generateMetadata`.
2. Use `createMetadata()` from `src/lib/seo/create-metadata.js` for consistency.
3. **Title format:** `{Page Topic} | NeuBodhi` — use `title.absolute` via helper to avoid template duplication.
4. **Description:** 120–160 characters when possible; must match on-page content (product taglines, service intros, job descriptions).
5. **Canonical URL:** set via `alternates.canonical` (path only, e.g. `/products/isaca`).
6. **Open Graph + Twitter:** always include title, description, url, image, and brand fields through `createMetadata()`.
7. **Keywords:** pass page-specific terms via `keywords` in `createMetadata()`; brand keywords from `siteConfig.defaultKeywords` are always merged in.
8. **noIndex:** only for thank-you/utility pages (e.g. `/careers/apply/success`, 404).

## Sitemap & robots

- **Sitemap:** `src/app/sitemap.js` — routes from `src/lib/seo/routes.js` only.
- **Robots:** `src/app/robots.js` — allow `/`, disallow `/careers/apply/success`.
- When adding a new public page, add its path to `routes.js`.

## Images

1. Use `next/image` for all non-decorative images.
2. **Meaningful `alt`:** describe the image purpose (product name, leader name, capability).
3. **Decorative images:** `alt=""` and `aria-hidden="true"` on wrapper if purely decorative.
4. Never leave meaningful images with empty `alt`.
5. Prefer `sizes` on responsive `fill` images.
6. **Do not** set `images.unoptimized: true` unless deployment requires it — optimization is enabled in `next.config.mjs`.

## Video

1. Hero/autoplay videos: `preload="metadata"`, `muted`, `playsInline`, `loop` only when needed.
2. Below-fold or listing videos: `preload="none"`.
3. Provide accessible labels via surrounding headings or `aria-label` on the video element when no visible caption.

## Performance

1. **Third-party embeds (Spline robot):** lazy-load via `HeroSpline` — Intersection Observer + `loading="lazy"`.
2. Respect `prefers-reduced-motion: reduce` — skip heavy 3D embed.
3. Fonts: already use `next/font` with `display: swap`.
4. Avoid layout shift: reserve space for hero media (min-height on sections).

## Structured data (JSON-LD)

- **Home:** `HomePageJsonLd` — linked Organization + WebSite `@graph`.
- **Inner pages:** `PageSeoExtras` — BreadcrumbList where applicable.
- **Careers:** JobPosting schema on job detail pages (links hiring org to NeuBodhi entity).
- **Product OG images:** optional `ogImage` on catalog entries; raster preferred over SVG.
- **Builders:** `src/lib/seo/json-ld.js` — do not duplicate schema fields elsewhere.
- **No fabricated** ratings, street addresses, or social profiles unless added to `siteConfig` first.

## Client-only pages

Pages with `"use client"` cannot export metadata. Add `layout.js` in the same segment with metadata export.

## Asset paths

Organize static assets under `public/images/`:

| Folder | Contents |
|--------|----------|
| `images/shared/` | Site-wide: logo, grids, rectangle backgrounds used on multiple pages |
| `images/icons/` → use `public/icons/` | SVG/PNG icons reused across pages (navbar, footer, CTAs) |
| `images/about/` | About page photos, videos, masks |
| `images/contact/` | Contact page imagery |
| `images/isaca/` | ISACA product assets + `icons/` + `videos/` |
| `images/securewatch/` | SECUREWATCH assets + `icons/` |
| `images/gbas/` | GBAS assets + `videos/` |
| `images/aldds/` | ALDDS assets |
| `images/digital-twin/` | JNPA Digital Twin assets |
| `images/neurogen/` | NeuroGen assets |
| `images/retrofitting/` | Retrofitting assets |
| `images/services/robotics/` | Robotics service backgrounds and application images |
| `images/services/ai/` | AI service assets |
| `images/services/mechanical/` | Mechanical service assets |

When adding product-specific assets, place them in that product folder — not `public/images/` root.

## Checklist before shipping SEO changes

- [ ] Title and description verified against page content
- [ ] Canonical path matches route
- [ ] New route added to `routes.js`
- [ ] All meaningful images have descriptive `alt`
- [ ] No new third-party scripts without lazy loading
- [ ] `npm run build` passes
