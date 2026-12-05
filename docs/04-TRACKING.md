# 4. Analytics & lead tracking

## 4.1 What existed

- GA4 property **G-PYKBTH59TK** via gtag.js: page views only.
- Search Console verification tag.
- No Google Tag Manager, no conversion events, no call tracking, no Meta/Ads pixels.

## 4.2 What is implemented now

The same GA4 property and Search Console tag are kept (no data break). gtag loads after the page renders, so it no longer slows the first paint. Events fired before it loads queue in `dataLayer` and are sent once it arrives.

One delegated click listener in `src/assets/js/site.js` sends each event **once per click**. Elements opt in with `data-track="…"`, so there are no duplicate listeners.

| GA4 event | Fires when | Mark as Key event? |
|---|---|---|
| `generate_lead` | Quote form successfully submitted (fires on `/thank-you/` only after a real submit; a reload or direct visit does not fire it) | **Yes (primary)** |
| `phone_click` | Any `tel:` link (header, hero, sticky bar, CTAs, footer, forms) | **Yes** |
| `booking_click` | Any link to `/booking-page/` or the Launch27 widget | **Yes** (intent; see 4.3) |
| `email_click` | Any `mailto:` link | Yes (secondary) |
| `quote_cta_click` | "Free quote" / "Get a free quote" buttons | No (diagnostic) |
| `form_start_quote` / `form_start_job` | First keystroke in a form | No (funnel diagnostic) |
| `booking_complete` | `/thank-you/?booked=1` loaded (only if Launch27 is set to redirect there; see 4.3) | **Yes** |
| `job_application` | Careers form submitted | No (keep recruiting separate from sales leads) |
| `guide_result` | Visitor completes the “Which cleaning do I need?” guide (`result`: move / deep / standard) | No (shows which service people need) |
| `nav_click` | Secondary buttons on thank-you/404 pages | No |

Every click event includes `link_text`, `link_url` and `page_location_path`, so you can see which page and which button produced the call.

**Avoiding duplicates:** in GA4 Admin → Data streams → Enhanced measurement → Form interactions, turn **off** "form interactions" (its automatic `form_submit` would double-count leads alongside `generate_lead`). Keep scrolls and outbound clicks on.

## 4.3 Booking conversions (Launch27)

Bookings complete inside the Launch27 iframe (a different domain), so the website cannot see them directly. Options, best first:
1. Check Launch27's settings for a tracking-code field or a custom post-booking redirect URL (not verified from here; ask Launch27 support if unsure). If available, add GA4 `G-PYKBTH59TK` there, or redirect completed bookings to `https://katharismacleaningllc.com/thank-you/?booked=1`. The site then fires a `booking_complete` event once per session; mark it as a **Key event**.
2. Or treat `booking_click` as the micro-conversion and reconcile actual bookings weekly from Launch27 reports.

## 4.4 Setup checklist for the owner (about 15 minutes)

1. GA4 → Admin → Events: once events appear (24–48 h after launch), mark `generate_lead`, `phone_click` and `booking_click` as **Key events**.
2. Turn off Enhanced measurement "Form interactions" (see above).
3. Search Console: submit `https://katharismacleaningllc.com/sitemap.xml`; use URL Inspection on the 4 service pages to request re-indexing (their canonicals changed).
4. Link GA4 ↔ Search Console (Admin → Product links).
5. If running Google Ads: import `generate_lead` and `phone_click` as conversions, and add a Google forwarding number for call tracking from ads.
6. Optional: Google Tag Manager is **not** needed at this size. Add it only if you plan to run several ad pixels.

## 4.5 Lead management (CRM)

No CRM was found. Leads currently arrive by email. Recommended minimum:
- **Netlify Forms** stores every submission (dashboard + CSV export) and emails it to `info@katharismacleaningllc.com` (configure under Site settings → Forms → Notifications). Each lead records `source_page` so you know which page converted.
- Next step: a Zapier/Make zap from Netlify Forms → Launch27 customers, HubSpot (free) or a Google Sheet, plus an instant SMS alert. Speed-to-lead is one of the biggest drivers of close rate for cleaning quotes.
