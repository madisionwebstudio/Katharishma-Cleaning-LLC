# 3. Site architecture & SEO strategy

## 3.1 Architecture

```
/                               Home: hero + quote form, credentials, services, why us, process,
                                       package comparison, reviews, service area + guarantee, FAQ, CTA
├── /standard-cleaning/         Service (URL kept)
├── /deep-cleaning/             Service (URL kept)
├── /move-in-out-cleaning/      Service (URL kept)
├── /office-cleaning/           Service (NEW: offered but previously had no page)
├── /how-we-work/               Process (URL kept)
├── /reviews/                   Testimonials + credentials + review requests (URL kept)
├── /help/                      FAQ / help center, FAQPage schema (URL kept)
├── /contact/                   Full quote form, contact panel, service area map (URL kept)
├── /booking-page/              Launch27 booking (URL kept, embed unchanged)
├── /job-application/           Careers + application form with CV upload (URL kept)
├── /blog/                      Index (NEW, replaces /category/uncategorized/)
│   └── 4 existing posts        (URLs kept exactly)
├── /privacy-policy/  /terms/   Legal (NEW)
├── /thank-you/                 Conversion page (noindex)
└── /404.html
```

**Navigation:** Services (dropdown with all 4) · How it works · Reviews · FAQ · Contact · phone · **Free quote** button. On mobile: phone icon + menu, and a sticky bottom bar with **Call · Free quote · Book online**.

**Every page funnels to three actions:** book online (instant price), request a quote, or call. Forms sit above the fold on Home and every service page.

## 3.2 Keyword research & mapping

No paid keyword-volume tool was available in this environment, so keywords are prioritised by **search intent and observed competitor targeting** (every Madison competitor analysed targets these exact patterns in titles and H1s). Validate volumes in Google Search Console (Performance report) and Google Ads Keyword Planner after launch.

| Page | Primary keyword | Secondary / supporting | Intent |
|---|---|---|---|
| `/` | house cleaning Madison WI | cleaning services Madison WI, maid service Madison, house cleaners Dane County, home cleaning Fitchburg | Commercial, local |
| `/standard-cleaning/` | recurring house cleaning Madison | weekly / bi-weekly house cleaning, regular maid service Madison | Commercial |
| `/deep-cleaning/` | deep cleaning services Madison WI | one-time deep clean, deep house cleaning Dane County | Commercial, one-off |
| `/move-in-out-cleaning/` | move out cleaning Madison WI | move in cleaning, apartment move-out cleaning, end of lease cleaning Madison | Transactional, urgent |
| `/office-cleaning/` | office cleaning Madison WI | commercial cleaning Madison, small business cleaning Dane County | B2B commercial |
| `/booking-page/` | book house cleaning online Madison | house cleaning prices Madison | Transactional |
| `/contact/` | cleaning quote Madison | free cleaning estimate Madison | Transactional |
| `/help/` | (brand + questions) | how much does house cleaning cost, do cleaners bring supplies | Informational, supports conversion |
| `/reviews/` | Katharisma Cleaning reviews | | Brand / navigational |
| Blog posts | how to prepare for house cleaners; tipping house cleaners; hiring a cleaning service | | Informational |

Keywords are used once in the title, once in the H1, naturally in the intro and in internal anchor text. There is no stuffing and no repeated city lists in body copy.

## 3.3 On-page implementation (per page)

- Unique `<title>` (≤ 65 chars) and meta description (70–165 chars). The build fails on duplicates.
- Exactly one H1 per page, logical H2→H3 order (checked by the QA script).
- Self-referencing canonical on every page, which fixes the `/services__trashed/` bug.
- Open Graph + Twitter tags with a branded 1200×630 image.
- Breadcrumb navigation (visible) + BreadcrumbList schema on all inner pages.
- Descriptive internal links: service ↔ service cross-links, comparison table links, "Other ways we can help" cards, FAQ links to booking/contact, blog posts link to related service pages.
- All images have `alt`, explicit width/height (no layout shift), WebP with PNG fallback.

## 3.4 Technical SEO

| Item | Implementation |
|---|---|
| XML sitemap | `/sitemap.xml`, valid XML, 18 indexable URLs. Old Yoast sitemap URLs 301 to it |
| robots.txt | `Allow: /` + `Sitemap:` line |
| Redirects | `dist/_redirects` (Netlify/Cloudflare) and `deploy/.htaccess` (Apache): `/services__trashed/*`, `/category/*`, `/author/*`, `/feed/*`, old sitemaps, `/wp-admin`, `/wp-login.php`, `www`→apex; `/xmlrpc.php` returns 410 |
| HTTPS | HSTS header; HTTP→HTTPS redirect |
| Indexability | `/thank-you/` and `/404.html` are `noindex`; everything else `index, follow` |
| Core Web Vitals | No render-blocking third-party JS; GA4 loaded after page load; a single self-hosted variable font with `font-display: swap` and preload; CSS 27 KB / JS 6 KB; CLS 0 |
| Security headers | nosniff, SAMEORIGIN, referrer policy, permissions policy, HSTS |
| Mobile | Mobile-first CSS; no horizontal scroll (tested at 390 px); 48 px tap targets |
| Accessibility | Skip link, keyboard-operable menu and dropdown (Esc closes), focus styles, ARIA on toggles, labelled form fields with inline error messages, WCAG AA contrast. Lighthouse Accessibility 100 |

## 3.5 Structured data

| Type | Where | Notes |
|---|---|---|
| `LocalBusiness` (`@id …/#business`) | Every page | Name, phone, email, P.O. box mailing address, founder, `areaServed` (Dane County + communities), Mon–Fri 9–4 hours, awards and memberships (from the BRAVA profile), `sameAs` social profiles, `OfferCatalog` of the 4 services. **No AggregateRating**: Google ignores self-hosted review stars for LocalBusiness, and no rating has been verified. |
| `WebSite` | Every page | |
| `BreadcrumbList` | Inner pages | Matches the visible breadcrumbs |
| `Service` | 4 service pages | `provider` references the LocalBusiness `@id` |
| `FAQPage` | `/help/` only | Matches the visible Q&A exactly. Note: since 2023 Google shows FAQ rich results mainly for government/health sites, so this markup is for understanding, not guaranteed snippets |
| `BlogPosting` | 4 posts | Original publish dates kept |

All schema values match visible on-page content and verified business details. Validate after launch at https://validator.schema.org and Google's Rich Results Test.

## 3.6 Local SEO

- NAP consistent everywhere: **Katharisma Cleaning, LLC · (608) 315-5546 · info@katharismacleaningllc.com**, with the P.O. box shown only as a *mailing* address.
- Service area stated in visible copy (Home, Contact, FAQ) and schema. No city "doorway" pages were created. If the owner later wants location pages, each needs genuinely unique content (local jobs, photos, reviews from that town).
- Lazy-loaded Google Map of Dane County on Contact.
- Local trust signals surfaced: Nextdoor Neighborhood Faves 2024 & 2025, Fitchburg Chamber of Commerce, BRAVA feature, founder name.
- **Google Business Profile could not be checked** (no access). Actions for the owner: confirm the GBP is a service-area business with the same name/phone; set the website URL to the homepage; add the 4 services; post photos monthly; get a "leave a review" short link so we can add it to the Reviews page and thank-you page.
- Citations to align: Nextdoor, Facebook, BBB (if listed), Fitchburg Chamber directory, Angi/Thumbtack/HomeYou (the HomeYou listing currently shows placeholder text).

## 3.7 Content roadmap (post-launch, in priority order)

1. **Pricing guide**: "How much does house cleaning cost in Madison?" (high intent; only with owner-approved price ranges).
2. **Move-out cleaning checklist for Madison renters**, linking to the move-in/out page (seasonal peak around Madison's August lease turnover).
3. **Deep vs standard cleaning** explainer that expands the comparison table.
4. **Office cleaning checklist** for small businesses.
5. Refresh the 2022 "hiring a cleaning service" post (its $100–$300 price range is from 2022).
