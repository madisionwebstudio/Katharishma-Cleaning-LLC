# 5. Deployment

**Nothing has been published.** The live WordPress site is untouched. This repository is a safe development copy.

## 5.1 Why a static site instead of fixing WordPress

The current site is WordPress + Elementor + a commercial theme. Its most damaging problems (a PHP error printed on every page and inside the sitemap, wrong canonicals, 61 requests and 1.6 MB per page) come from the plugin/theme stack. The site's real functionality lives in third-party services that work with any website:

- Booking, pricing, accounts, coupons, payments → **Launch27 + Stripe** (embedded unchanged)
- Analytics → **GA4** (same property)
- Forms → only two simple forms

A static site keeps all of that while removing the CMS attack surface, plugin updates and hosting cost. Pages are generated from `src/` with one dependency-free command.

**Trade-off:** content edits mean editing a text file (`src/site.mjs` for business details, `src/pages/*.mjs` for page copy) and pushing, not using a WordPress editor. If the owner needs to edit pages visually, the same design can be ported into a lightweight WordPress block theme. Ask and we'll scope it.

## 5.2 Build locally

```bash
node build.mjs            # writes ./dist  (Node 18+; no npm install needed)
npm run preview           # build + serve on http://localhost:8080
```

## 5.3 Recommended: Netlify (forms work out of the box)

1. Create a Netlify site from this GitHub repo. `netlify.toml` already sets `node build.mjs` → `dist`.
2. **Site settings → Forms**: enable form detection. Add an email notification for forms `quote` and `job-application` → `info@katharismacleaningllc.com`.
3. Test on the Netlify preview URL: submit a quote, confirm the email arrives, click through the booking page.
4. **Domain switch (the only step that affects the live site):** add `katharismacleaningllc.com` and `www` in Netlify → update DNS at the registrar as Netlify instructs. Lower the DNS TTL a day before. HTTPS is issued automatically.
5. After DNS switches: submit the sitemap in Search Console and spot-check the redirects:
   `curl -I https://katharismacleaningllc.com/services__trashed/deep-cleaning/` → 301 to `/deep-cleaning/`.
6. Keep the old WordPress install (or a full backup) for at least 30 days, then cancel it.

**Email is not affected** as long as only the A/CNAME records for the website change. Do not touch MX records.

## 5.4 Alternative: Cloudflare Pages

Same build command and output folder; `_redirects` and `_headers` work as-is. Cloudflare Pages has no built-in form handling: point the form `action` at a form service (Formspree, Basin, or a Cloudflare Worker) and keep the hidden `form-name` field, or the forms will not deliver.

## 5.5 Alternative: the current Apache host

Upload the contents of `dist/` to the web root and copy `deploy/.htaccess` into it. The forms need a backend on this host (a form service as in 5.4, or a small PHP mailer). **Do not upload over the live WordPress site without a backup.**

## 5.6 Pre-launch checklist

- [ ] Owner confirms items in `06-OWNER-INPUT.md` marked **Before launch**
- [ ] Quote form and job form deliver email (including CV attachment)
- [ ] Launch27 booking iframe loads and completes a test booking (then cancel it)
- [ ] Client login link works
- [ ] GA4 Realtime shows page_view and phone_click
- [ ] Redirects verified (5.3 step 5)
- [ ] Sitemap submitted in Search Console
