# 6. Remaining issues & questions for the business owner

Nothing on the new site was invented. Where a fact came from a third party rather than the current website, or where content is a reasonable starting point that the owner should approve, it is listed here. Edit `src/site.mjs` (business facts) or `src/pages/*.mjs` (page copy), then rebuild.

## Before launch: please confirm

| # | Item | Where it appears | Source |
|---|---|---|---|
| 1 | **Awards & memberships**: Nextdoor Neighborhood Faves 2024 & 2025; member of Fitchburg Chamber of Commerce, ISSA, MABA, AASCW; BRAVA feature | Credentials strip (Home, Reviews), schema | BRAVA Magazine profile, Dec 2026. Not on the current site. Remove any that aren't current |
| 2 | **Founder name** "Yazmin Lopez" | Home "Why Katharisma", schema | BRAVA profile |
| 3 | **Mailing address** P.O. Box 44162, Madison, WI 53744 | Footer, Contact, schema | BRAVA profile. Confirm you want it public |
| 4 | **Service-area town list** (Madison, Fitchburg, Middleton, Verona, Sun Prairie, Monona, McFarland, Oregon, Waunakee, Stoughton, Cottage Grove, DeForest, Maple Bluff, Shorewood Hills) | Home, Contact, schema | The site says "Dane County and surrounding areas"; the list is Dane County communities. Add or remove towns |
| 5 | **Office cleaning page**: core tasks described as mirroring the standard checklist (bins, vacuum/mop, dust, restrooms, kitchen/break areas) | `/office-cleaning/` | Office/commercial cleaning is offered per the Contact page, job page and BRAVA; the task list is an assumption |
| 6 | **"Inside the fridge" in Deep Cleaning**: the comparison shows it as an add-on for Standard and Deep and included in Move-in/out | Comparison table | The Deep checklist says "wipe the fridge" (ambiguous) |
| 7 | **"Call or text"** label next to the phone | Header | Confirm the number accepts texts; otherwise change to "Call us" |
| 8 | **Privacy policy & terms** | `/privacy-policy/`, `/terms/` | Plain-language drafts based on the site's actual tools. Have them reviewed |
| 9 | **Form email recipient** `info@katharismacleaningllc.com` | Netlify notification setup | Confirm this inbox is monitored |
| 10 | **Hours**: Office Mon–Fri 9–4; "online" Mon–Fri 8–7, Sat 8:30–12:30 | Header, footer, Contact, schema | Current site. Confirm what "online hours" means (phone? chat?) |

## Would materially increase conversions (please provide)

1. **Google Business Profile link** and a "write a review" short link. We'll add them to Reviews, the thank-you page and the footer.
2. **More reviews.** Paste your best Google/Nextdoor/Facebook reviews (with first name + last initial) and we'll add them. If you share your Google star rating and count, we can display it (linking to Google) once verified.
3. **Real photos**: team, owner, branded supplies, before/after (with client permission). There are deliberately **no stock photos** of "cleaners" or "customers" on the new site. Real photos are the single biggest design upgrade still available.
4. **Insurance & bonding.** The 2022 blog post says cleaners are "insured and bonded", but the business's liability insurance isn't stated anywhere. If you carry general liability insurance, confirm it and we'll add it to the trust badges. This is a top question for cleaning customers.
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
