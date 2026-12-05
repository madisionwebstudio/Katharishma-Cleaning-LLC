import { SITE, SERVICES, REVIEWS, COMPARE, WORK, AWARDS, esc } from './site.mjs';

// Inline SVG icons (stroke-based, 24px grid). Decorative: aria-hidden.
const P = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  star: '<path d="m12 3 2.7 5.6 6.3.9-4.5 4.4 1 6.1L12 17l-5.5 3 1-6.1L3 9.5l6.3-.9z"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  box: '<path d="M3 7 12 3l9 4v10l-9 4-9-4z"/><path d="m3 7 9 4 9-4M12 11v10"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  leaf: '<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19 13 11"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  walk: '<path d="M9 11l3 3 8-8"/><path d="M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M9 14.5 8 22l4-2 4 2-1-7.5"/>',
  heart: '<path d="M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20z"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
};
export const icon = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n]}</svg>`;

export const phoneLink = (cls = '', label = SITE.phone) =>
  `<a class="${cls}" href="${SITE.phoneHref}" data-track="phone_click">${label}</a>`;

export const btn = (href, label, variant = 'primary', track = 'quote_cta_click', extra = '') =>
  `<a class="btn btn--${variant}" href="${href}" data-track="${track}"${extra}>${label}</a>`;

// Trust points that are verified on the existing website.
export const trustPoints = () => `
<ul class="trust-list">
  <li>${icon('shield')}<span>Background-checked cleaners</span></li>
  <li>${icon('heart')}<span>24-hour satisfaction guarantee</span></li>
  <li>${icon('card')}<span>Card charged only after your clean</span></li>
  <li>${icon('sparkle')}<span>Supplies & equipment included</span></li>
</ul>`;

// [width, height, file suffix if different] of the files in src/assets/img/photos (name-<w>.webp/.jpg).
const IMG = {
  'svc-standard': [[640, 480], [1200, 900]], 'svc-deep': [[640, 480], [1200, 900]],
  'svc-move': [[640, 480], [1200, 900]], 'svc-office': [[640, 480], [900, 675, 1200]],
  'why': [[640, 800], [1200, 1501]],
  'blog-preparing': [[640, 360], [1200, 675]], 'blog-expect': [[640, 360], [1200, 675]],
  'blog-hiring': [[640, 360], [1200, 675]], 'blog-tipping': [[640, 360], [900, 506, 1200]],
  'work-faucet': [[480, 480], [800, 800]], 'work-cabinet': [[480, 480], [800, 800]],
  'work-drawer': [[480, 480], [800, 800]], 'work-bathroom': [[480, 480], [800, 800]],
  'award-nextdoor-2025': [[480, 512], [800, 853]], 'award-peoples-choice-2026': [[480, 162], [740, 250]],
};
// Responsive <picture>: WebP with JPEG fallback, explicit size (no layout shift),
// lazy by default; pass eager for above-the-fold images.
export const picture = (name, alt, sizes = '100vw', { eager = false, cls = '' } = {}) => {
  const v = IMG[name];
  if (!v) throw new Error(`Unknown image ${name}`);
  const set = (ext) => v.map(([w, , f = w]) => `/assets/img/photos/${name}-${f}.${ext} ${w}w`).join(', ');
  const [w, h] = v[0];
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}"><img src="/assets/img/photos/${name}-${w}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`;
};

// Recognition: see AWARDS in site.mjs for sources.
export const credentialStrip = () => `
<section class="cred" aria-label="Recognition and memberships">
  <div class="wrap cred__inner">
    <p class="cred__award">${icon('award')}<span><strong>Nextdoor Neighborhood Fave</strong> 2024 &amp; 2025 · <strong>Madison.com People’s Choice</strong> ’26 Favorite</span></p>
    <p class="cred__members"><span class="cred__label">Member of</span> ${AWARDS.members.join(' · ')}</p>
    <p class="cred__press"><span class="cred__label">As featured in</span> <a href="${SITE.brava}" rel="noopener" target="_blank">BRAVA Magazine</a></p>
  </div>
</section>`;

// Real before/after photos from the business's Nextdoor gallery.
export const workGrid = (pick = WORK) => `
    <div class="gallery">${pick.map((w) => `
      <figure class="gallery__item">
        ${picture(w.img, w.alt, '(min-width: 1100px) 260px, 46vw')}
        <figcaption><strong>${w.title}</strong> ${w.text}</figcaption>
      </figure>`).join('')}
    </div>`;
export const workGallery = ({ tint = false, heading = 'Real results from real Katharisma cleans', intro = 'Unedited before-and-after photos from our own jobs, the kind of detail work that’s included in a deep or move-out clean.', pick = WORK } = {}) => `
<section class="section${tint ? ' section--tint' : ''}" aria-labelledby="work-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">Our work</p>
      <h2 id="work-h">${heading}</h2>
      <p>${intro}</p>
    </div>
    ${workGrid(pick)}
    <p class="section__foot"><a class="link-arrow" href="${SITE.social.nextdoor}" rel="noopener" target="_blank">See more photos and neighbor recommendations on Nextdoor ${icon('arrow')}</a></p>
  </div>
</section>`;

// "Which cleaning do I need?" Based on the owner's own guidance (Site-content PDF).
export const cleaningGuide = ({ tint = true } = {}) => `
<section class="section${tint ? ' section--tint' : ''}" aria-labelledby="guide-h">
  <div class="wrap guide">
    <div class="section__head">
      <p class="eyebrow">Not sure which to book?</p>
      <h2 id="guide-h">Which cleaning do I need?</h2>
      <p>Answer two quick questions. It’s the same rule of thumb we use when we quote.</p>
    </div>
    <form class="guide__form" data-guide aria-describedby="guide-h">
      <fieldset><legend>1. Is the home empty or furnished?</legend>
        <label class="chip"><input type="radio" name="g-home" value="empty"> Empty (moving in or out)</label>
        <label class="chip"><input type="radio" name="g-home" value="furnished"> Furnished / lived-in</label>
      </fieldset>
      <fieldset data-guide-q2 hidden><legend>2. When was it last cleaned professionally?</legend>
        <label class="chip"><input type="radio" name="g-last" value="recent"> Within the last month</label>
        <label class="chip"><input type="radio" name="g-last" value="old"> Longer ago, or never</label>
      </fieldset>
    </form>
    <div class="guide__results" aria-live="polite">
      <article class="guide__res" data-res="move">
        <p class="card__kicker">Empty home</p>
        <h3><a href="/move-in-out-cleaning/">Move-In / Move-Out Cleaning</a></h3>
        <p>Ideal for rental turnovers, property sales and new tenants. Inside cabinets, appliances and all surfaces so the home is ready for its next chapter. Additional charges may apply depending on condition.</p>
      </article>
      <article class="guide__res" data-res="deep">
        <p class="card__kicker">Furnished, not cleaned recently</p>
        <h3><a href="/deep-cleaning/">Deep Cleaning</a></h3>
        <p>Perfect for first-time clients and homes with pets or small children; we suggest it about twice a year. Reaches behind and under furniture, baseboards, light fixtures, grease and soap scum.</p>
      </article>
      <article class="guide__res" data-res="standard">
        <p class="card__kicker">Furnished, cleaned within a month</p>
        <h3><a href="/standard-cleaning/">Standard (Maintenance) Cleaning</a></h3>
        <p>Keeps your home consistently fresh, prevents buildup and helps extend the life of your appliances: dusting, vacuuming, mopping, kitchen and bathroom surfaces, corners and edges.</p>
      </article>
    </div>
  </div>
</section>`;

export const serviceCards = (exclude) => `
<div class="cards cards--services">
  ${SERVICES.filter((s) => s.slug !== exclude).map((s) => `
  <article class="card card--service">
    ${picture(s.img, '', '(min-width: 1100px) 270px, (min-width: 640px) 45vw, 92vw', { cls: 'card__media' })}
    <span class="card__icon">${icon(s.icon)}</span>
    <p class="card__kicker">${s.short}</p>
    <h3 class="card__title"><a href="/${s.slug}/">${s.name}</a></h3>
    <p>${s.blurb}</p>
    <span class="card__more" aria-hidden="true">Learn more ${icon('arrow')}</span>
  </article>`).join('')}
</div>`;

export const reviewCard = (r, full = false) => `
<figure class="review">
  <span class="review__mark" aria-hidden="true">“</span>
  <blockquote><p>${esc(full ? r.text : r.short)}</p></blockquote>
  <figcaption><strong>${esc(r.name)}</strong><span>${esc(r.service)}</span></figcaption>
</figure>`;

export const reviewsBlock = (heading = 'What our clients say', full = false, pick = REVIEWS) => `
<section class="section section--tint" aria-labelledby="reviews-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">Client reviews</p>
      <h2 id="reviews-h">${heading}</h2>
    </div>
    <div class="cards cards--reviews">${pick.map((r) => reviewCard(r, full)).join('')}</div>
    <p class="section__foot"><a class="link-arrow" href="/reviews/">Read full reviews ${icon('arrow')}</a></p>
  </div>
</section>`;

const cell = (v) => v === true ? `<td>${icon('check', 'i i--yes')}<span class="sr-only">Included</span></td>`
  : v === false ? `<td>${icon('x', 'i i--no')}<span class="sr-only">Not included</span></td>`
  : `<td><span class="tag">${v}</span></td>`;

export const compareTable = (highlight) => `
<div class="table-wrap" role="region" aria-label="Cleaning package comparison" tabindex="0">
<table class="compare">
  <caption class="sr-only">What each residential cleaning package includes</caption>
  <thead><tr><th scope="col">Task</th>
    <th scope="col"${highlight === 'standard' ? ' class="is-hl"' : ''}><a href="/standard-cleaning/">Standard</a></th>
    <th scope="col"${highlight === 'deep' ? ' class="is-hl"' : ''}><a href="/deep-cleaning/">Deep</a></th>
    <th scope="col"${highlight === 'move' ? ' class="is-hl"' : ''}><a href="/move-in-out-cleaning/">Move-In/Out</a></th></tr></thead>
  <tbody>${COMPARE.map(([t, a, b, c]) => `<tr><th scope="row">${t}</th>${cell(a)}${cell(b)}${cell(c)}</tr>`).join('')}</tbody>
</table></div>
<p class="note">Add-ons are selected and priced in the online booking form. Inside windows are available on request for an additional charge.</p>`;

export const checklist = (groups) => `
<div class="checklist">
  ${Object.entries(groups).map(([room, items]) => `
  <div class="checklist__group">
    <h3>${room}</h3>
    <ul>${items.map((i) => i.endsWith(':') ? `<li class="is-lead">${i}</li>` : `<li>${icon('check')}${i}</li>`).join('')}</ul>
  </div>`).join('')}
</div>`;

export const faqList = (items) => `
<div class="faq">
  ${items.map(([q, a]) => `
  <details class="faq__item">
    <summary><span>${q}</span>${icon('chevron')}</summary>
    <div class="faq__a"><p>${a}</p></div>
  </details>`).join('')}
</div>`;

export const steps = () => `
<ol class="steps">
  <li><span class="steps__n">1</span><h3>Get your price</h3><p>Book online for an instant price based on bedrooms, bathrooms and extras, or request a free quote and we’ll get back to you.</p></li>
  <li><span class="steps__n">2</span><h3>Confirm &amp; relax</h3><p>You’ll get a confirmation email, plus email or text reminders a couple of days before your appointment.</p></li>
  <li><span class="steps__n">3</span><h3>Walkthrough &amp; clean</h3><p>Your cleaner arrives with all supplies and equipment and walks through with you to note your priorities.</p></li>
  <li><span class="steps__n">4</span><h3>Final check, then pay</h3><p>A final walkthrough makes sure you’re happy. Your card is charged only after the cleaning is complete.</p></li>
</ol>`;

const serviceOptions = (selected) => [
  ['', 'Select a service'],
  ['Standard cleaning', 'Standard cleaning'],
  ['Deep cleaning', 'Deep cleaning'],
  ['Move-in / move-out cleaning', 'Move-in / move-out cleaning'],
  ['Office / commercial cleaning', 'Office / commercial cleaning'],
  ['Not sure yet', 'Not sure, please advise'],
].map(([v, l]) => `<option value="${v}"${v === selected ? ' selected' : ''}${v === '' ? ' disabled' : ''}>${l}</option>`).join('');

// Lead form. Netlify Forms handles submissions when deployed on Netlify
// (see docs/DEPLOYMENT.md for other hosts). One form name for every page;
// the hidden "source_page" field records where the lead came from.
export const quoteForm = ({ id = 'quote', page = '/', service = '', full = false, title = 'Get your free quote', sub = 'Free and no obligation. We’ll get back to you with a quote.' } = {}) => `
<form class="qform" id="${id}-form" name="quote" method="POST" action="/thank-you/" data-netlify="true" netlify-honeypot="company_website" novalidate data-track-form="quote">
  <div class="qform__head">
    <h2 class="qform__title" id="${id}-title">${title}</h2>
    <p class="qform__sub">${sub}</p>
  </div>
  <input type="hidden" name="form-name" value="quote">
  <input type="hidden" name="source_page" value="${page}">
  <p class="hp" aria-hidden="true"><label>Leave this field empty <input name="company_website" tabindex="-1" autocomplete="off"></label></p>
  <div class="qform__grid">
    <div class="field"><label for="${id}-name">Full name <span aria-hidden="true">*</span></label>
      <input id="${id}-name" name="name" type="text" autocomplete="name" required maxlength="80"></div>
    <div class="field"><label for="${id}-phone">Phone <span aria-hidden="true">*</span></label>
      <input id="${id}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9()+.\\-\\s]{7,20}"></div>
    <div class="field field--full"><label for="${id}-email">Email <span aria-hidden="true">*</span></label>
      <input id="${id}-email" name="email" type="email" autocomplete="email" required maxlength="120"></div>
    <div class="field"><label for="${id}-service">Service <span aria-hidden="true">*</span></label>
      <select id="${id}-service" name="service" required>${serviceOptions(service)}</select></div>
    <div class="field"><label for="${id}-zip">ZIP code <span aria-hidden="true">*</span></label>
      <input id="${id}-zip" name="zip" type="text" inputmode="numeric" autocomplete="postal-code" required pattern="[0-9]{5}" maxlength="5"></div>
    ${full ? `
    <div class="field"><label for="${id}-property">Property type</label>
      <select id="${id}-property" name="property_type"><option value="">Select</option><option>House</option><option>Apartment / condo</option><option>Office / commercial</option><option>Other</option></select></div>
    <div class="field"><label for="${id}-size">Size <span class="opt">(optional)</span></label>
      <input id="${id}-size" name="size" type="text" placeholder="e.g. 3 bed / 2 bath" maxlength="60"></div>` : ''}
    <div class="field${full ? '' : ' field--full'}"><label for="${id}-date">Preferred date <span class="opt">(optional)</span></label>
      <input id="${id}-date" name="preferred_date" type="date" data-min-today></div>
    ${full ? `
    <div class="field field--full"><label for="${id}-details">Anything we should know? <span class="opt">(optional)</span></label>
      <textarea id="${id}-details" name="details" rows="4" maxlength="2000" placeholder="Pets, priorities, access, extras like inside the fridge or oven…"></textarea></div>` : ''}
  </div>
  <button class="btn btn--primary btn--block" type="submit">Request my free quote</button>
  <p class="qform__alt">Prefer to talk? Call ${phoneLink('', SITE.phone)} · Or <a href="/booking-page/" data-track="booking_click">book online with instant pricing</a></p>
  <p class="qform__error" role="alert" hidden>Please fix the highlighted fields.</p>
</form>`;

export const ctaBand = (h = 'Ready for a cleaner home?', p = 'Get an instant price online, request a free quote, or give us a call. Background-checked cleaners and a satisfaction guarantee on every visit.') => `
<section class="cta-band" aria-labelledby="cta-h">
  <div class="wrap cta-band__inner">
    <div>
      <h2 id="cta-h">${h}</h2>
      <p>${p}</p>
    </div>
    <div class="cta-band__actions">
      ${btn('/booking-page/', 'Book online, instant price', 'light', 'booking_click')}
      ${btn('/contact/#quote', 'Get a free quote', 'ghost-light')}
      <a class="cta-band__phone" href="${SITE.phoneHref}" data-track="phone_click">${icon('phone')} ${SITE.phone}</a>
    </div>
  </div>
</section>`;

export const breadcrumbs = (trail) => `
<nav class="crumbs" aria-label="Breadcrumb"><ol>
  ${trail.map(([name, href], i) => i === trail.length - 1 ? `<li aria-current="page">${name}</li>` : `<li><a href="${href}">${name}</a></li>`).join('')}
</ol></nav>`;

export const areaList = () => `<ul class="areas">${SITE.areas.map((a) => `<li>${icon('pin')}${a}</li>`).join('')}</ul>`;
