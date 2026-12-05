# 2. Competitor & market research: Madison / Dane County, WI

Researched 5 December 2026 by fetching each competitor's live homepage and analysing its structure, headings, CTAs, phone links, forms and structured data. Claims below describe what each site *shows*; they were not independently verified.

## 2.1 Competitors analysed

| Competitor | Type | What they do well | Weaknesses / gaps |
|---|---|---|---|
| **The Maids of Madison** (maids.com/118) | National franchise, Fitchburg office | H1 names the city ("Trusted House Cleaning Services In Fitchburg, WI"); visible pricing *plans* (Core / Essential / Ultimate); "Meet the Owner"; area list; LocalBusiness + Review + AggregateRating schema; 9 tel: links | Long, repetitive page (plan cards repeated 3×); corporate tone; 800-number shown before the local number |
| **Merry Maids Madison** | National franchise | Service list of 11 types; FAQPage + LocalBusiness schema with opening hours; "Free Quote" CTA; service-area section | Thin homepage copy; only 3 tel: links; generic brand imagery |
| **4 Senses House Cleaning** (4senseshousecleaning.com) | Local independent, since 2005 | Best local example: owners pictured; "Call (608) 716-4141" as a button label; "Book Your Cleaning" + "Request a Quote" side by side; "Prefer to talk with us first?" block; FAQ on cost, payment, pets, prep, guarantee; schema-rich (FAQPage, OfferCatalog, AggregateRating); city pages (Middleton, etc.) | Very heavy page (860 KB HTML); H1 appears below several H2s |
| **Madtown Maids** (madtownmaids.com) | Local, Dane County | Clean structure: services grid → recurring frequencies → "Why Madison trusts us" (locally owned, background-checked, transparent pricing, guarantee) → 3-step booking → service area → reviews → FAQ → final CTA. 8 tel: links. One clear CTA ("Get a Quote") | Many auto-generated S3 "doorway" pages in search results, a pattern Google penalises |
| **JAN-PRO Madison** (jan-pro.com/madison) | Commercial franchise | Industry-segmented services (offices, medical, retail, schools); "Cities served" list; "I Need My Business Cleaned" CTA | Out-of-state phone number on a local page; no schema |
| **ServiceMaster Building Maintenance Madison** | Commercial | Dedicated office/janitorial pages and Dane County area pages | Site blocks automated fetches; content not analysed in depth |

## 2.2 Patterns that convert (and how the redesign uses them)

1. **City + service in the H1.** Every strong competitor does it, and Katharisma's homepage had no H1. → "House cleaning in Madison you can trust in your home"; every service page H1 includes "Madison, WI".
2. **Two parallel CTAs: Book and Quote.** 4 Senses and Madtown pair "book now" with "request a quote" for visitors who aren't ready. → Every page offers *Book online, instant price* (Launch27) and *Get a free quote* (form), plus the phone number.
3. **Phone as a visible, tappable element** (4 Senses: 8 links; The Maids: 9). → Phone in the header, hero, sticky mobile bar, every CTA band, footer and forms.
4. **Trust stack near the top:** background checks, guarantee, local ownership. → Hero trust list + a credentials strip directly below the hero.
5. **3–4 step "how it works".** → Four steps taken from Katharisma's own process (instant price → confirmation & reminders → walkthrough & clean → final check, then pay).
6. **FAQ covering cost, payment, supplies, guarantee, prep.** → FAQs on home and every service page, sourced from the existing Help page.
7. **Service-area list.** → A Dane County community list on Home and Contact, without thin city "doorway" pages.

## 2.3 Where Katharisma can beat them

| Advantage | Competitors | Katharisma redesign |
|---|---|---|
| **Instant online price** | Most require a callback or estimate | Launch27 instant pricing promoted as a primary CTA |
| **Pay only after the clean** | Rarely stated | Stated in the hero, How it works and booking page |
| **Local awards** | Generic "award-winning" claims | Specific: Nextdoor Neighborhood Faves 2024 & 2025, BRAVA feature, Fitchburg Chamber |
| **Transparent package comparison** | The Maids shows plans; others don't | Standard vs Deep vs Move-in/out comparison table built from real checklists |
| **Speed** | 4 Senses: ~860 KB HTML; The Maids: ~680 KB HTML | 27–51 KB HTML per page (≈ 9 KB compressed); ≈ 70 KB total compressed transfer before analytics |
| **Honesty** | AggregateRating badges, "most 5-star rated" claims | Only verifiable claims; no fabricated stars |

## 2.4 Gaps to close later (needs owner input)

- **Review volume.** Competitors display aggregate ratings from Google. Katharisma needs a Google Business Profile review link and a steady review-request habit (see OWNER-INPUT).
- **Real photos.** 4 Senses' owner photo is a strong trust signal. Team and before/after photos would outperform anything stock.
- **Pricing signals.** "From $X" figures would help visitors who won't open the booking tool; add only if the owner wants to publish them.
- **Recurring-frequency messaging** (weekly / bi-weekly / monthly discounts). The Help page mentions "discounts on recurring services", but amounts are unknown.
