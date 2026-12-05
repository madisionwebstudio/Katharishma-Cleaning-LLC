# 6. Remaining issues & questions for the business owner

Nothing on the new site was invented. Where a fact came from a third party rather than the current website, or where content is a reasonable starting point that the owner should approve, it is listed here. Edit `src/site.mjs` (business facts) or `src/pages/*.mjs` (page copy), then rebuild.

## Before launch: please confirm

| # | Item | Where it appears | Source |
|---|---|---|---|
| 1 | **Awards & memberships**: Nextdoor Neighborhood Fave 2024 & 2025; Madison.com People’s Choice ’26 Favorite; member of Fitchburg Chamber of Commerce, ISSA, MABA, AASCW; BRAVA feature | Credentials strip, Home, Reviews, footer, schema | Nextdoor page + your 2025 award-letter photo; your Nextdoor post announcing People’s Choice; BRAVA profile for memberships. Remove any that aren't current |
| 2 | **Founder name** "Yazmin Lopez" | Home "Why Katharisma", schema | BRAVA profile |
| 3 | **Mailing address** P.O. Box 44162, Madison, WI 53744 | Footer, Contact, schema | BRAVA profile. Confirm you want it public |
| 4 | **Service-area town list** (Madison, Fitchburg, Middleton, Verona, Sun Prairie, Monona, McFarland, Oregon, Waunakee, Stoughton, Cottage Grove, DeForest, Maple Bluff, Shorewood Hills) | Home, Contact, schema | The site says "Dane County and surrounding areas"; the list is Dane County communities. Add or remove towns |
| 5 | **Office cleaning page**: offices, buildings, warehouses, daycares and nonprofits; janitorial and window cleaning; “customized” service; “before, during or after an event” | `/office-cleaning/` | Your Nextdoor “Our story”, the commercial flyer, and the services list in your 2025 Terms (event cleaning). The earlier assumed task list was removed. Confirm event cleaning is still offered |
| 6 | **"Inside the fridge" in Deep Cleaning**: the comparison shows it as an add-on for Standard and Deep and included in Move-in/out | Comparison table | The Deep checklist says "wipe the fridge" (ambiguous) |
| 7 | **"Call or text"** label next to the phone | Header | Confirm the number accepts texts; otherwise change to "Call us" |
| 8 | **Terms & privacy policy** | `/terms/`, `/privacy-policy/` | `/terms/` now shows **your own July 2025 Terms of Service verbatim** (plus a plain-English summary box). Typos kept as written, please fix at source: “Servies”, “UNDER THE WHERE”, “INDPENDENT”, “CLENAERS”, “Terms..”. The privacy policy is still a draft, have it reviewed |
| 9 | **Form email recipient** `info@katharismacleaningllc.com` | Netlify notification setup | Confirm this inbox is monitored |
| 10 | **Hours**: Office Mon–Fri 9–4; "online" Mon–Fri 8–7, Sat 8:30–12:30 | Header, footer, Contact, schema | Current site. Confirm what "online hours" means (phone? chat?) |

| 11 | **Woman- and minority-owned** | Home “Why Katharisma”, footer, office page | Your Nextdoor “Our story” (“small, minority- and woman-owned business”) |
| 12 | **Nextdoor reviews** shown as “M. G.” and “V. K.” | Home, Reviews | Public recommendations on your Nextdoor page. Initials only; confirm you're happy to quote them |

## Policies: old website vs. your 2025 Terms (the new site follows the Terms)

| Topic | Old website said | 2025 Terms say (now used everywhere) |
|---|---|---|
| Satisfaction guarantee | Re-clean within 24 h; **full refund** if still unhappy (“100% satisfaction guarantee”) | Report within **24 h** → free re-clean of the affected areas, **or a partial refund** for the unsatisfactory portion; refunds paid within 7 days |
| Changes & cancellation | Changes only up to **24 h** before; late-cancellation fee (amount not stated) | Cancel free up to **8 h** before; reschedule free up to **3 h** before; otherwise **$50** |
| Insurance | Blog: cleaners are “insured and bonded” | Independent-contractor cleaners carry their own liability insurance; damage must be reported in writing within **48 h**. “Bonded” is not in the Terms, so the new site doesn't claim it (the migrated 2022 blog post still says it; edit or confirm) |
| Same cleaner | Not stated | Same cleaner where possible; cleaner names given before the visit |

If the Terms are out of date rather than the old website, tell us and we'll switch the copy back. It all lives in `src/site.mjs` (FAQ) and `src/content/terms-2025.json`.

## Photos: sources and what to check

| Images | Source | Action |
|---|---|---|
| 4 before/after & job photos (`work-*`) | Your public Nextdoor photo gallery | Confirm the clients are fine with these being on the website (no identifying details are visible) |
| Nextdoor 2025 award-letter photo | Your Nextdoor gallery | None |
| People’s Choice badge | Your Nextdoor post graphic, **cropped to the badge only** because the full graphic advertises an expired code (PEOPLE, 10% off by Sept 30) | None |
| Service-card, “Why Katharisma” and blog images (`svc-*`, `why`, `blog-*`) | Your current WordPress media library (they appear to be stock photography, not your team) | **Confirm you hold a licence** for each (e.g. Envato/Pexels/Canva). Used as illustrations only; no captions claim they show your staff or clients. Replace with real team photos when you have them |

## Would materially increase conversions (please provide)

1. **Google Business Profile link** and a "write a review" short link. We'll add them to Reviews, the thank-you page and the footer.
2. **More reviews.** Paste your best Google/Nextdoor/Facebook reviews (with first name + last initial) and we'll add them. If you share your Google star rating and count, we can display it (linking to Google) once verified.
3. **More real photos**: owner/team portraits, branded supplies, a few more before/afters (with client permission). The real Nextdoor job photos are now used on Home, Deep, Move-in/out and Reviews; the remaining photos are stock images from your current site. Swapping those for real team shots is the single biggest design upgrade still available.
4. **Insurance.** The site now states what your Terms say (contractors carry their own liability insurance). If the company also carries its own general liability policy or a bond, confirm it and we'll add it to the trust badges; it's a top question for cleaning customers.
5. **Starting prices** ("Standard cleaning from $___") if you're comfortable publishing them, plus recurring-service discount amounts (the Help page mentions discounts but not how much).
6. **Response-time promise** for quote requests (e.g. "same business day"). We removed any promise we couldn't verify.
7. **Years in business**: competitors lead with "since 2005". If you have a founding year, it's a strong trust line.

## Known limitations

- **Booking conversions** happen inside Launch27 and can't be seen by GA4 without a Launch27-side setting (see 04-TRACKING §4.3).
- **The Launch27 iframe** keeps its own design; restyle it from your Launch27 admin (colours/fonts) to match navy `#002c7a` / cyan `#0ab9d7`.
- **Forms need a host that processes them.** Netlify does this automatically; other hosts need a form service (see 05-DEPLOYMENT).
- **The current WordPress site still shows a PHP error on every page.** If launch is delayed, ask the host to set `display_errors = Off` in PHP, or update Yoast SEO Premium. This fixes both the visible error and the broken sitemap in the meantime.
- **Client login on the old Help page pointed to a broken URL containing a Gmail address.** The new site links to `https://katharisma.launch27.com/login`. Confirm that's the right portal.
- Old blog posts showed the author as a personal Gmail address. The new site shows the company name instead.
