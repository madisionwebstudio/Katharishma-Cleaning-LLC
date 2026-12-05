# 1. Existing website audit: katharismacleaningllc.com

Audited 5 December 2026. Method: crawled every URL in the site's XML sitemaps, inspected HTML, headers, structured data and tracking, rendered desktop (1366 px) and mobile (390 px) views in Chromium, and ran Lighthouse (mobile).

## 1.1 Platform & integrations (verified)

| Item | Finding | Keep? |
|---|---|---|
| CMS | WordPress 7.1.5, PHP 8.3, theme "Sparkle Home" (ThemeStreet) + child theme, Elementor 4.4.2 | Replaced by static site (see DEPLOYMENT) |
| SEO plugin | Yoast SEO Premium (generates sitemaps, Organization schema) | Replaced with hand-built metadata and schema |
| Forms | Contact Form 7: contact form (name, email, message) and job application (first/last name, email, phone, CV upload) | **Kept and improved** (Netlify Forms) |
| Online booking | **Launch27** booking widget (`katharisma.launch27.com/?w_cleaning`) in an iframe on `/booking-page/`, plus its `jsbundle` script. Instant pricing by bedrooms/bathrooms/extras, account creation, coupons/gift cards | **Kept unchanged**: this is the core booking engine |
| Payments | Stripe via Launch27; card tokenized at booking, charged after the clean | Kept (inside Launch27) |
| Client login | Launch27 customer portal | Kept; fixed broken links to it |
| Analytics | Google Analytics 4, `G-PYKBTH59TK` (gtag.js). No GTM, no conversion events, no Meta pixel | **Kept**, events added |
| Search Console | Verification meta tag present (`X9G1_…`) | **Kept** (same tag) |
| CRM | None found on the website. Leads arrive by CF7 email; bookings live in Launch27 | Recommend one (see 05-TRACKING) |
| Google Map / GBP | No map embed, no link to a Google Business Profile | Map added on Contact; GBP link needs owner input |
| Social | Facebook, Instagram, LinkedIn; Nextdoor in schema only | Kept, Nextdoor surfaced |
| Plugin | "themestreet-leads-slider" script loaded on every page, no visible purpose | Dropped |

## 1.2 Pages and URLs (all 200 OK)

`/`, `/standard-cleaning/`, `/deep-cleaning/`, `/move-in-out-cleaning/`, `/how-we-work/`, `/reviews/`, `/booking-page/`, `/contact/`, `/job-application/`, `/help/`, 4 blog posts (Jan 2022, one updated Nov 2023), `/category/uncategorized/`. Every one of these URLs is preserved in the redesign or 301-redirected.

## 1.3 What is working

- **Launch27 online booking with instant pricing** is a genuine competitive advantage. Most local competitors make visitors wait for a quote.
- **Strong, specific trust policies already exist** but are buried in the Help page: nationwide background checks, a 24-hour re-clean then full-refund guarantee, card charged only after the clean, supplies included, green products on request.
- **Three genuine, detailed testimonials.**
- Clear residential checklists on each service page.
- HTTPS everywhere; GA4 and Search Console in place.

## 1.4 Critical problems

| # | Issue | Impact |
|---|---|---|
| C1 | **A raw PHP error ("Deprecated: Creation of dynamic property Yoast\…") is printed at the top of every page**, including the server file path. On mobile it pushes the logo and menu off the first screen. | Severe trust damage on the first impression; also discloses server paths |
| C2 | **The XML sitemap is invalid.** The same PHP warning is output *before* `<?xml`, so `sitemap_index.xml` cannot be parsed by Google. | Google may not process the sitemap at all |
| C3 | **Service pages declare the wrong canonical URL**: `/standard-cleaning/`, `/deep-cleaning/` and `/move-in-out-cleaning/` all point their canonical at `/services__trashed/…` (a trashed parent page). | Google is told the money pages are duplicates of a trashed URL; ranking signals are split |
| C4 | **The phone number appears only on the Contact page** and is not clickable anywhere. No phone in the header, footer or on service pages. | Lost calls, especially on mobile |
| C5 | **No quote form outside Contact**, and the Contact form asks only name/email/message (no phone, service, ZIP). | Low lead volume; unqualified leads |
| C6 | **Homepage has no H1**; every inner page has the same meta description; titles end with the tagline "Reclaim Your Time, Rediscover Your Oasis!" instead of the service and location. | Weak relevance for "house cleaning Madison" searches |
| C7 | **Help page client-login links are broken**: `https://katharisma.cleaning@gmail.com.launch27.com/login` (an email address embedded in the URL). | Clients cannot reach their accounts; exposes a personal Gmail |
| C8 | **No location anywhere in visible copy.** No mention of Madison, Dane County or Wisconsin on the homepage. | Local SEO and visitor confidence both suffer |
| C9 | Horizontal scrolling on mobile (page wider than the screen). | Poor mobile UX |

## 1.5 Other issues

- `robots.txt` contains only `User-agent: *`, with no sitemap reference.
- No LocalBusiness schema (only a generic Organization), no Service schema; `og:title` on the homepage is "Home Page"; blog meta descriptions are literally "Excerpt".
- The homepage hero ZIP field passes `?zip=` to the booking page, but the Launch27 iframe ignores it (it looks functional but does nothing).
- Office/commercial cleaning is offered (Contact page, job page, BRAVA profile) but has no page, so it cannot rank or convert.
- Testimonial photos are theme stock images (`testimonials-5.jpg` etc.), not the actual reviewers, which undermines authenticity.
- The business has **real before/after job photos and award photos on its Nextdoor page** that the website never uses. The media library itself contains no photos of real jobs (only theme stock, AI-style images and Canva graphics). The redesign brings the Nextdoor photos onto the site.
- The website's guarantee and cancellation copy contradicts the owner's July 2025 Terms of Service (full refund vs. partial refund; 24 h vs. 8 h / 3 h / $50). See 06-OWNER-INPUT.
- Strong credentials (Nextdoor Neighborhood Faves 2024 & 2025, Fitchburg Chamber, ISSA, MABA, AASCW, BRAVA feature) appear nowhere on the site.
- "Highly rated by other customers" and "certified cleaner" claims are made without supporting detail.
- Footer credits the theme vendor ("Handcrafted with ♥ by ThemeStreet").
- Blog posts list the author as `katharisma.cleaning@gmail.com`, exposing the address publicly.
- 61 requests and 1.4 MB on the homepage; 17 stylesheets, 16 scripts, jQuery + jQuery UI + two Swiper copies.

## 1.6 Measured performance (Lighthouse mobile, same machine)

| | Performance | Accessibility | Best practices | SEO | LCP | Page weight |
|---|---|---|---|---|---|---|
| Live site (home) | 67 | 84 | 86 | 83 | 5.3 s | 1,625 KiB |
| Redesign (home)* | 93 | 100 | 100 | 100 | 1.7 s | ≈ 135 KiB (≈ 70 KiB compressed) before GA |
| Redesign (contact)* | 96 | 100 | 100 | 100 | 1.6 s | |

\*Measured on a local server without compression or caching. A production host (Netlify/Cloudflare) adds gzip/brotli and caching, so real-world scores should be equal or better. Remaining main-thread time is GA4's own script, which now loads after the page renders.

Live-site accessibility failures: invalid ARIA attributes, unnamed buttons, low colour contrast, skipped heading levels. SEO failures: missing meta description, non-descriptive link text.

## 1.7 Retain / remove / add

**Retain:** all URLs; Launch27 booking and login; GA4 property; Search Console tag; both forms (with improvements); all three testimonials; checklists; Help content; 4 blog posts; brand colours and logo; social profiles.

**Remove:** PHP warnings (by moving off the broken WordPress output), wrong canonicals, stock "customer" photos, unverifiable claims ("certified", "highly rated"), theme credit, Gmail address exposure, non-functional ZIP field, unused plugins/scripts.

**Add:** click-to-call everywhere and a sticky mobile action bar; quote form on home, every service page and Contact; dedicated Office Cleaning page; package comparison table; credentials strip; service-area section; satisfaction guarantee block; LocalBusiness/Service/Breadcrumb/FAQ schema; valid sitemap and robots; 301 redirects; conversion tracking; privacy policy and terms.
