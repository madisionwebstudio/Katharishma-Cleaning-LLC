import { SITE, FAQ, REVIEWS } from '../site.mjs';
import { icon, btn, trustPoints, credentialStrip, serviceCards, reviewsBlock, compareTable, faqList, steps, quoteForm, ctaBand, areaList, picture, workGallery, cleaningGuide } from '../components.mjs';

const why = [
  ['user', 'Local, woman- & minority-owned', `Founded by ${SITE.founder} and based in the Madison area. You deal with a small local team, not a national call center.`],
  ['shield', 'Vetted, background-checked cleaners', 'Every cleaner is interviewed and passes a detailed nationwide background check before entering a client’s home.'],
  ['heart', 'Satisfaction guarantee', 'Missed a spot? Tell us within 24 hours and we’ll re-clean the affected areas for free, or give you a partial refund.'],
  ['card', 'Pay only after the clean', 'Your card is held securely by Stripe and charged only after the cleaning is complete. You’ll get an emailed invoice.'],
  ['calendar', 'Instant online pricing', 'Choose bedrooms, bathrooms and extras online and see your price right away. No waiting for a callback.'],
  ['leaf', 'Supplies included, green on request', 'We bring all supplies and equipment. Prefer eco-friendly products? Just ask when you book.'],
];

export default [{
  path: '/',
  title: 'House Cleaning Services in Madison, WI | Katharisma Cleaning',
  description: 'Background-checked house and office cleaners serving Madison and Dane County. Standard, deep & move-in/out cleaning, instant online pricing. Call (608) 315-5546.',
  body: `
<section class="hero">
  <div class="wrap hero__grid">
    <div class="hero__copy">
      <p class="eyebrow">${icon('pin')} Madison &amp; Dane County, WI</p>
      <h1>House cleaning in Madison you can <span>trust in your home</span></h1>
      <p class="lead">Standard, deep and move-in/out cleaning by vetted, background-checked professionals, plus office cleaning for local businesses. See your price instantly online. Your card isn’t charged until the job is done.</p>
      <div class="hero__actions">
        ${btn('/booking-page/', 'Book online, instant price', 'primary', 'booking_click')}
        ${btn('#hero-form', 'Get a free quote', 'secondary')}
      </div>
      <a class="hero__call" href="${SITE.phoneHref}" data-track="phone_click">${icon('phone')} Prefer to talk? Call ${SITE.phone}</a>
      ${trustPoints()}
    </div>
    ${quoteForm({ id: 'hero', page: '/', title: 'Get your free quote', sub: 'Free and no obligation. Tell us a little about your space.' })}
  </div>
</section>

${credentialStrip()}

<section class="section" aria-labelledby="services-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">Our services</p>
      <h2 id="services-h">Cleaning services for every stage of home life</h2>
      <p>Whether you need regular upkeep, a one-time reset, a move-out clean that’s ready for inspection, or a cleaner office, we’ll match the right service to your space.</p>
    </div>
    ${serviceCards()}
  </div>
</section>

${workGallery({ tint: true })}

<section class="section" aria-labelledby="why-h">
  <div class="wrap">
    <div class="why">
      <div class="why__media">
        ${picture('why', 'A cleaner in yellow gloves polishing a round mirror', '(min-width: 960px) 380px, 92vw')}
        <figure class="why__award">
          ${picture('award-nextdoor-2025', 'Katharisma’s 2025 Nextdoor Neighborhood Fave winner letter', '(min-width: 960px) 160px, 40vw')}
          <figcaption>Voted a <strong>Nextdoor Neighborhood Fave</strong> by Madison-area neighbors, 2024 &amp; 2025</figcaption>
        </figure>
      </div>
      <div>
        <div class="section__head section__head--left">
          <p class="eyebrow">Why Katharisma</p>
          <h2 id="why-h">Inviting someone into your home is a big deal. We treat it that way.</h2>
          <p>Every Katharisma Cleaning technician is carefully vetted, so we can choose the right person to care for your home. We’ll tell you who’s coming before every visit, and we try to send the same cleaner each time.</p>
        </div>
        <div class="features features--2">
          ${why.map(([i, h, p]) => `<div class="feature reveal"><span class="card__icon">${icon(i)}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--tint" aria-labelledby="how-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">How it works</p>
      <h2 id="how-h">Simple from first click to final walkthrough</h2>
    </div>
    ${steps()}
    <p class="section__foot"><a class="link-arrow" href="/how-we-work/">More about how we work ${icon('arrow')}</a></p>
  </div>
</section>

${cleaningGuide({ tint: false })}

<section class="section section--tint" aria-labelledby="compare-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">Compare packages</p>
      <h2 id="compare-h">What’s included in each cleaning</h2>
      <p>First time with us, or it’s been a while? Start with a <a href="/deep-cleaning/">Deep Cleaning</a>, then keep it that way with <a href="/standard-cleaning/">Standard Cleaning</a>.</p>
    </div>
    ${compareTable()}
  </div>
</section>

<section class="section" aria-labelledby="area-h">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">Service area</p>
      <h2 id="area-h">Serving Madison, Dane County and surrounding areas</h2>
      <p>If we can reach you within about an hour of Madison, we can clean for you. Communities we serve include:</p>
      ${areaList()}
      <p class="note">Don’t see your town? Enter your ZIP code in the quote form or call ${SITE.phone}. We’ll confirm right away.</p>
    </div>
    <div class="guarantee" style="grid-template-columns:1fr">
      <span class="guarantee__icon">${icon('heart')}</span>
      <div>
        <h2>Our satisfaction guarantee</h2>
        <p>If any area was missed or isn’t up to standard, let us know within 24 hours of your clean. We’ll come back and re-clean the affected areas free of charge, or, if you’d prefer, refund the unsatisfactory portion.</p>
      </div>
      ${btn('/booking-page/', 'Book your cleaning', 'primary', 'booking_click')}
    </div>
  </div>
</section>

${reviewsBlock('Families across Madison breathe a little easier', false, [REVIEWS[0], REVIEWS[1], REVIEWS[3]])}

<section class="section" aria-labelledby="faq-h">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">FAQ</p>
      <h2 id="faq-h">Questions, answered</h2>
      <p>Can’t find what you’re looking for? Visit our <a href="/help/">help center</a> or call ${SITE.phone}.</p>
    </div>
    ${faqList([FAQ.price, FAQ.area, FAQ.pay, FAQ.supplies, FAQ.trust, FAQ.home])}
  </div>
</section>

${ctaBand()}
`,
}];
