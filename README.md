# Katharisma Cleaning, LLC: website redesign

A conversion-focused, SEO-optimised rebuild of [katharismacleaningllc.com](https://katharismacleaningllc.com/) for a house and office cleaning company serving Madison and Dane County, WI.

**Status:** development copy. **The live site has not been changed.** See [docs/05-DEPLOYMENT.md](docs/05-DEPLOYMENT.md) to launch.

```bash
node build.mjs     # builds ./dist (Node 18+, zero dependencies)
npm run preview    # build + serve at http://localhost:8080
```

## Deliverables

| # | Deliverable | Where |
|---|---|---|
| 1 | Existing website audit | [docs/01-AUDIT.md](docs/01-AUDIT.md) |
| 2 | Competitor research (6 Madison-area competitors) | [docs/02-COMPETITORS.md](docs/02-COMPETITORS.md) |
| 3 | Site architecture, keyword map, technical & local SEO, schema | [docs/03-ARCHITECTURE-AND-SEO.md](docs/03-ARCHITECTURE-AND-SEO.md) |
| 4–10 | Redesigned site (home, 4 service pages, contact/quote, booking, help, reviews, careers, blog, legal) | `src/` → `dist/` |
| 11 | Analytics & conversion tracking | [docs/04-TRACKING.md](docs/04-TRACKING.md) |
| 12 | Completed changes | below |
| 13 | Items needing owner input | [docs/06-OWNER-INPUT.md](docs/06-OWNER-INPUT.md) |

## Project structure

```
build.mjs                 Static site generator (writes dist/, sitemap, robots, redirects, headers)
src/site.mjs              ← Business facts: phone, email, hours, areas, reviews, checklists, FAQs
src/components.mjs        Shared UI: quote form, CTA band, cards, comparison table, FAQ…
src/layout.mjs            <head>, header, footer, sticky mobile bar, schema, GA4
src/pages/*.mjs           Page content
src/content/posts.json    Original blog post bodies (migrated from WordPress)
src/content/terms-2025.json  Owner's July 2025 Terms of Service (rendered on /terms/)
src/assets/               CSS, JS, font (Plus Jakarta Sans, OFL), logo, icons, photos (img/photos)
deploy/.htaccess          Apache version of redirects/headers
netlify.toml              Netlify build config
dist/                     Built site (committed so it can be uploaded anywhere)
```

## Completed changes

**Fixes to critical issues found in the audit**
- Removed the PHP error shown at the top of every page (the static site has no PHP).
- Valid XML sitemap; robots.txt now references it; old Yoast sitemap URLs redirect.
- Fixed service-page canonicals (previously pointed to `/services__trashed/…`), plus 301s from those URLs.
- Exactly one H1 on every page (the homepage had none); unique titles and descriptions targeting service + Madison.
- Fixed broken client-login links; removed the public Gmail address from author bylines.
- No horizontal scrolling on mobile.

**Lead generation & conversion**
- Phone number clickable in the header, hero, CTAs, forms, footer and a **sticky mobile bar** (Call · Free quote · Book online).
- **Quote form above the fold** on the homepage and every service page; full form on Contact (name, phone, email, service, ZIP, property type, size, date, details), with inline validation, a honeypot and source-page tracking.
- Two clear paths everywhere: **Book online (instant price)** via the existing Launch27 widget, or **Get a free quote**.
- New **Office & Commercial Cleaning** page with a "Request a consultation" flow.
- **Package comparison table** (Standard vs Deep vs Move-in/out) built from the real checklists.
- Trust content surfaced from the buried Help page: background checks, 24-hour satisfaction guarantee, card charged only after the clean, supplies included, green products on request.
- Credentials strip: Nextdoor Neighborhood Fave 2024 & 2025, Madison.com People’s Choice ’26 Favorite, memberships and BRAVA feature (pending owner confirmation).
- **Real work photos:** before/after job photos from the business's Nextdoor gallery on Home, Deep, Move-in/out and Reviews; award photos on Reviews and Home. Two Nextdoor recommendations added to the reviews.
- **“Which cleaning do I need?” guide** on the homepage (empty vs. furnished, then when it was last cleaned → recommended service), built from the owner's own guidance. Tracked as `guide_result`.
- Policies (guarantee, cancellation, insurance, pets, same cleaner) aligned with the owner's July 2025 Terms of Service, which now appear verbatim on `/terms/`. Conflicts with the old website are listed in docs/06-OWNER-INPUT.md.
- Service-area section and Dane County map.
- Thank-you page with next steps; helpful 404 page.

**Design**
- New design system on the existing brand colours (navy `#002c7a`, cyan `#0ab9d7`) and logo; self-hosted variable font; consistent cards, buttons, forms and spacing; subtle reveal animation that respects reduced-motion settings.
- Responsive WebP/JPEG photography (explicit sizes, lazy-loaded, no layout shift). Service, “why” and blog images come from the current site's media library and are used as illustrations only (licence to be confirmed). No fabricated stars or ratings.

**SEO**
- Keyword-to-page mapping; LocalBusiness, Service, BreadcrumbList, FAQPage and BlogPosting schema; visible breadcrumbs; internal linking between services, FAQs and posts; Open Graph image.
- All 14 legacy URLs preserved; 301s for every removed WordPress path.

**Performance & accessibility** (Lighthouse mobile, local server)
- Home (with photos): Performance 95 · Accessibility 100 · Best Practices 100 · SEO 100 (live site: 67 · 84 · 86 · 83). LCP 1.9 s (live: 5.3 s). CLS 0. Deep cleaning 97, Reviews 96, Blog 99.
- About 70 KB compressed per page before analytics (live: 1.6 MB, 61 requests). GA4 deferred until after render.
- Keyboard-accessible navigation, skip link, labelled fields with announced errors, WCAG AA contrast.

**Tracking**
- Existing GA4 property and Search Console tag preserved.
- New events: `generate_lead`, `phone_click`, `booking_click`, `booking_complete`, `email_click`, `quote_cta_click`, `form_start_*`, `job_application`, each fired once, with duplicate protection on reloads.

## Verification performed
- Static QA script: every internal link and anchor resolves, one H1 per page, no skipped heading levels, all images have alt text, all JSON-LD parses, sitemap is valid XML, titles are unique.
- Browser tests (Playwright, 20 checks): mobile menu and Esc, keyboard dropdown, sticky bar, form validation and focus, successful submit → thank-you → single `generate_lead`, no event on reload or direct visit, honeypot, single `phone_click` per tap, `booking_complete` fires once.
- Guide selector tested (empty → Move-in/out; furnished + recent → Standard; furnished + older → Deep; `guide_result` fires).
- Every image on 8 key pages loads at 390 px and 1366 px; no horizontal overflow.
- Visual review at 1366 px and 390 px.
- **Not yet tested:** real email delivery of form submissions and a live Launch27 booking. Both require deployment (see the pre-launch checklist in docs/05-DEPLOYMENT.md).
