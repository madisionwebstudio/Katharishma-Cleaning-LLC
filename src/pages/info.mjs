import { SITE, FAQ, REVIEWS, esc } from '../site.mjs';
import { icon, btn, breadcrumbs, faqList, quoteForm, ctaBand, reviewCard, steps, credentialStrip, areaList, picture, workGallery } from '../components.mjs';

const hero = (path, crumb, eyebrow, h1, lead, extra = '') => `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], [crumb, path]])}
    <p class="eyebrow">${eyebrow}</p>
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
  </div>
</section>`;

// Help-center content: answers come from the current /help/ page, updated
// where the business's July 2025 Terms of Service differ (see docs/06-OWNER-INPUT.md).
const HELP = [
  ['Getting started', [
    ['How do I book my first appointment?', 'Go to our <a href="/booking-page/" data-track="booking_click">online booking page</a>. Choose your service type (standard, deep or move-in/out), enter your bedrooms and bathrooms for an instant price, pick any extras such as inside the fridge or oven, and select your date and time. You can also call us at <a href="tel:+16083155546" data-track="phone_click">(608) 315-5546</a> if you have any issues.'],
    ['How do I create an account?', 'An account is created automatically when you book. Simply set your password and you’re ready to go.'],
    FAQ.area,
    ['What is included in a standard cleaning?', 'Standard cleaning covers everything involved in cleaning a home or apartment: vacuuming and mopping floors, cleaning bathrooms, the kitchen and living areas, dusting and more. See the full <a href="/standard-cleaning/">standard cleaning checklist</a>. Extras like inside the fridge and inside the oven can be selected on the booking form.'],
    FAQ.price,
    FAQ.supplies,
    FAQ.extras,
    FAQ.home,
    FAQ.same,
    FAQ.pets,
  ]],
  ['Pricing & policies', [
    FAQ.pay,
    ['Can I apply a coupon or gift card?', 'Yes. Enter your coupon or gift card code in the booking form as you create your booking and your final price will update automatically. You can log into your account at any time to see the balance on any gift cards.'],
    ['Why are vouchers for first-time customers only?', 'We offer plenty of other incentives for existing clients, such as discounts on recurring services.'],
    ['I bought a voucher. How do I redeem it?', 'In most cases you can enter your code directly on the booking form. If you have any issues, <a href="/contact/">contact us</a> and we’ll help.'],
    FAQ.cancel,
  ]],
  ['Manage your account', [
    ['How do I log into my account?', `Visit our client login page at <a href="${SITE.loginUrl}" rel="noopener">${SITE.loginUrl.replace('https://', '')}</a>.`],
    ['How do I change or reset my password?', `Go to the <a href="${SITE.loginUrl}" rel="noopener">client login page</a> and select “Forgot Password”. Enter your email address and you’ll be prompted to complete a password reset.`],
    ['How do I change my address or credit card?', `Log into your account at the <a href="${SITE.loginUrl}" rel="noopener">client login page</a> and update your address or card on file. A new card automatically becomes your default.`],
  ]],
  ['Trust & safety', [
    FAQ.trust,
    ['What happens if something goes wrong during my appointment?', 'If something goes wrong, we’re here to make it right. Please let us know right away by phone or at <a href="mailto:support@katharismacleaningllc.com">support@katharismacleaningllc.com</a> and we’ll take care of it.'],
    FAQ.insured,
    ['Is my billing information kept safe and secure?', 'Yes. Our booking page is protected by SSL, the booking form has its own layer of 256-bit security, and card transactions are processed by Stripe on its own 256-bit security protocol. No credit card numbers are stored in our system, only a token that allows us to charge the card.'],
    FAQ.guarantee,
    ['What is your refund policy?', 'Completed cleanings aren’t refunded except under our satisfaction guarantee: report a problem within 24 hours and choose a free re-clean of the affected areas or a partial refund for the unsatisfactory portion. Refunds are paid within 7 days. See our <a href="/terms/">terms of service</a> for details.'],
  ]],
];

const strip = (s) => s.replace(/<[^>]+>/g, '');

export default [
  {
    path: '/how-we-work/',
    title: 'How Our House Cleaning Service Works | Katharisma Cleaning',
    description: 'Instant online pricing, confirmation and reminders, and a walkthrough with your cleaner before and after. Here’s how booking with Katharisma works.',
    trail: [['Home', '/'], ['How it works', '/how-we-work/']],
    body: `
${hero('/how-we-work/', 'How it works', 'How it works', 'How we work', 'We made booking fast, easy and convenient. Here’s what happens from your first click to your final walkthrough.')}
<section class="section" aria-labelledby="steps-h"><div class="wrap"><div class="section__head"><p class="eyebrow">Four simple steps</p><h2 id="steps-h">From booking to a sparkling home</h2></div>${steps()}</div></section>
<section class="section section--tint"><div class="wrap">
  <div class="features">
    <div class="feature"><span class="card__icon">${icon('calendar')}</span><div><h2 class="h3">Get your quote and book an appointment</h2><p>With our booking form you select the services you want and the number of bedrooms and bathrooms, and you see your price instantly. You can schedule your cleaning without having to call anyone. If you don’t see the service you need, or you have questions, call or email us.</p></div></div>
    <div class="feature"><span class="card__icon">${icon('bell')}</span><div><h2 class="h3">Confirmation emails &amp; reminders</h2><p>After you book, you’ll receive a confirmation email. We’ll also send automated email and/or text reminders a couple of days before your appointment.</p></div></div>
    <div class="feature"><span class="card__icon">${icon('walk')}</span><div><h2 class="h3">On the day of your clean</h2><p>Your cleaner arrives with all the equipment needed. We start with a walkthrough so they know what to focus on, and finish with another walkthrough to make sure you’re happy with the work.</p></div></div>
    <div class="feature"><span class="card__icon">${icon('card')}</span><div><h2 class="h3">Pay after the job is done</h2><p>Your card is securely tokenized by Stripe at booking and charged only after your cleaning is complete. If anything isn’t right, our satisfaction guarantee has you covered.</p></div></div>
  </div>
</div></section>
<section class="section"><div class="wrap two-col">
  <div><p class="eyebrow">Before your clean</p><h2>Helpful reads</h2><p>A few quick tips help us do our best work in the time planned.</p></div>
  <ul class="post-list" style="list-style:none;padding:0;margin:0">
    <li class="card"><h3><a href="/preparing-for-the-cleaning/">Preparing for your cleaning service</a></h3><p>Pets, dishes, clutter and linens: how to get your home ready.</p></li>
    <li class="card"><h3><a href="/what-to-expect-before-while-and-after-we-do-the-cleaning/">What to expect before, during and after</a></h3><p>Access, walkthroughs, changes and feedback.</p></li>
  </ul>
</div></section>
${ctaBand()}`,
  },

  {
    path: '/reviews/',
    title: 'Client Reviews | Katharisma Cleaning, Madison WI',
    description: 'What Madison-area clients and neighbors say about Katharisma Cleaning. Nextdoor Neighborhood Fave 2024 & 2025 and a Madison.com People’s Choice ’26 Favorite.',
    trail: [['Home', '/'], ['Reviews', '/reviews/']],
    body: `
${hero('/reviews/', 'Reviews', 'Reviews', 'What our clients say', 'Real words from Katharisma clients and Madison-area neighbors, shared on our website and on Nextdoor.')}
${credentialStrip()}
<section class="section"><div class="wrap">
  <div class="cards cards--reviews">${REVIEWS.map((r) => reviewCard(r, true).replace('class="review"', 'class="review review--full"')).join('')}</div>
  <p class="section__foot"><a class="link-arrow" href="${SITE.social.nextdoor}" rel="noopener" target="_blank">Read more neighbor recommendations on Nextdoor ${icon('arrow')}</a></p>
</div></section>
<section class="section section--tint" aria-labelledby="awards-h"><div class="wrap">
  <div class="section__head"><p class="eyebrow">Recognition</p><h2 id="awards-h">Voted a local favorite</h2>
    <p>Recognition comes from the people we clean for. Thank you to every neighbor who voted for us.</p></div>
  <div class="awards">
    <figure class="award">
      ${picture('award-nextdoor-2025', 'Katharisma’s 2025 Nextdoor Neighborhood Fave winner letter with the green Neighborhood Fave badge', '(min-width: 760px) 340px, 92vw')}
      <figcaption><strong>Nextdoor Neighborhood Fave</strong> Voted by neighbors in 2024 and again in 2025.</figcaption>
    </figure>
    <figure class="award">
      ${picture('award-peoples-choice-2026', 'Madison.com People’s Choice ’26 Favorite badge for Katharisma Cleaning', '(min-width: 760px) 420px, 92vw')}
      <figcaption><strong>Madison.com People’s Choice</strong> Named a 2026 Favorite.</figcaption>
    </figure>
  </div>
</div></section>
${workGallery({ heading: 'See the difference for yourself', intro: 'Before-and-after photos from our own jobs.' })}
<section class="section section--tint"><div class="wrap center-msg">
  <h2>Had a great clean?</h2>
  <p>Reviews help other families find a cleaner they can trust. We’d be grateful if you shared your experience.</p>
  <div class="hero__actions">
    <a class="btn btn--primary" href="${SITE.social.nextdoor}" rel="noopener" target="_blank">Recommend us on Nextdoor</a>
    <a class="btn btn--secondary" href="${SITE.social.facebook}" rel="noopener" target="_blank">Review us on Facebook</a>
  </div>
</div></section>
${ctaBand()}`,
  },

  {
    path: '/help/',
    title: 'Cleaning Service FAQ & Help Center | Katharisma Cleaning',
    description: 'Answers about booking, pricing, payment, service area, supplies, background checks, our satisfaction guarantee and managing your Katharisma Cleaning account.',
    trail: [['Home', '/'], ['Help', '/help/']],
    schema: [{
      '@type': 'FAQPage',
      mainEntity: HELP.flatMap(([, qs]) => qs).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
    }],
    body: `
${hero('/help/', 'Help', 'Help center', 'How can we help?', `Answers to the most common questions. Still stuck? Call <a href="${SITE.phoneHref}" data-track="phone_click">${SITE.phone}</a> or <a href="mailto:${SITE.email}" data-track="email_click">email us</a>.`)}
<section class="section"><div class="wrap">
  ${HELP.map(([h, qs], i) => `
  <div class="two-col" style="margin-bottom:48px">
    <div><h2 id="help-${i}">${h}</h2></div>
    ${faqList(qs)}
  </div>`).join('')}
</div></section>
${ctaBand('Still have a question?', 'Our team is happy to help. Call, email or send us a quote request and we’ll get back to you.')}`,
  },

  {
    path: '/contact/',
    title: 'Contact Us & Get a Free Cleaning Quote | Katharisma Cleaning',
    description: 'Request a free house or office cleaning quote in Madison and Dane County, WI. Call (608) 315-5546, email info@katharismacleaningllc.com or book online.',
    trail: [['Home', '/'], ['Contact', '/contact/']],
    body: `
${hero('/contact/', 'Contact', 'Contact us', 'Get a free cleaning quote', 'Not sure which package suits your home? Need office or commercial cleaning? Send us a few details and we’ll get back to you with answers and a quote.')}
<section class="section" style="padding-top:0"><div class="wrap two-col">
  <div id="quote">${quoteForm({ id: 'contact', page: '/contact/', full: true, title: 'Request your free quote', sub: 'Fields marked * are required. No obligation.' })}</div>
  <aside class="panel">
    <h2 class="h3">Talk to us</h2>
    <ul class="contact-list">
      <li>${icon('phone')}<span><small>Call or text</small><strong><a href="${SITE.phoneHref}" data-track="phone_click">${SITE.phone}</a></strong></span></li>
      <li>${icon('mail')}<span><small>Email</small><strong><a href="mailto:${SITE.email}" data-track="email_click">${SITE.email}</a></strong></span></li>
      <li>${icon('clock')}<span><small>Office hours</small><strong>${SITE.hours.office}</strong><small>Online: ${SITE.hours.online}</small></span></li>
      <li>${icon('pin')}<span><small>Service area</small><strong>Madison &amp; Dane County, WI</strong><small>Mailing: ${SITE.mailing.street}, ${SITE.mailing.city}, ${SITE.mailing.region} ${SITE.mailing.zip}</small></span></li>
    </ul>
    <p>Want an instant price instead?</p>
    ${btn('/booking-page/', 'Book online', 'light', 'booking_click')}
  </aside>
</div></section>
<section class="section section--tint"><div class="wrap two-col">
  <div>
    <h2>Where we clean</h2>
    <p>We serve Madison, Dane County and surrounding areas. If we can reach you within about an hour, you’re in.</p>
    ${areaList()}
  </div>
  <iframe class="map" title="Map of Dane County, Wisconsin, our service area" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Dane+County,+Wisconsin&amp;output=embed"></iframe>
</div></section>`,
  },

  {
    path: '/booking-page/',
    title: 'Book a House Cleaning Online | Katharisma Cleaning, Madison',
    description: 'Book your Madison-area house cleaning online. Choose your service, bedrooms, bathrooms and extras to see your price instantly. Card charged only after your clean.',
    trail: [['Home', '/'], ['Book online', '/booking-page/']],
    body: `
${hero('/booking-page/', 'Book online', 'Book online', 'Book your cleaning', `Choose your service, bedrooms, bathrooms and extras to see your price instantly, then pick a date and time. Questions? Call <a href="${SITE.phoneHref}" data-track="phone_click">${SITE.phone}</a>.`, `
<ul class="booking-perks">
  <li>${icon('check')} Instant price</li>
  <li>${icon('check')} Charged only after your clean</li>
  <li>${icon('check')} Background-checked cleaners</li>
  <li>${icon('check')} 24-hour satisfaction guarantee</li>
</ul>`)}
<section class="section" style="padding-top:8px"><div class="wrap">
  <div class="booking-embed">
    <iframe id="booking-widget-iframe" title="Katharisma Cleaning online booking form" src="${SITE.bookingUrl}" scrolling="no"></iframe>
  </div>
  <p class="note">Booking form not loading? <a href="${SITE.bookingUrl}" rel="noopener" target="_blank" data-track="booking_click">Open it in a new tab</a>, call ${SITE.phone}, or <a href="/contact/#quote">request a quote</a>. Office and commercial cleaning is quoted separately: <a href="/office-cleaning/">learn more</a>.</p>
</div></section>
<script src="https://katharisma.launch27.com/jsbundle" defer></script>`,
  },

  {
    path: '/job-application/',
    title: 'Cleaning Jobs in Madison, WI | Careers at Katharisma Cleaning',
    description: 'Join Katharisma Cleaning as a cleaning professional in the Madison area. Weekly pay, 100% of your tips, stable regular clients and no registration fees.',
    trail: [['Home', '/'], ['Careers', '/job-application/']],
    body: `
${hero('/job-application/', 'Careers', 'Careers', 'Join Katharisma Cleaning as a cleaning professional', 'We’re committed to high industry standards and a loyal client base. Our success depends on dedicated cleaning professionals who continuously exceed client expectations.')}
<section class="section"><div class="wrap two-col">
  <div class="prose">
    <h2>About the work</h2>
    <p>Our positions involve residential and commercial cleaning across the city and its surroundings, including standard, deep, move-in/out and office cleaning. Most of the work is standard cleaning for regular clients: vacuuming, mopping, dusting, scrubbing, wiping surfaces and taking out the trash. Each cleaning package outlines specific tasks, and any additional client instructions are confirmed with you beforehand.</p>
    <p>We schedule adequate time between jobs so you can transition, restock and deliver great service.</p>
    <h3>What workload will you get?</h3>
    <p>Your workload depends on your availability and experience. If you’re friendly, positive, flexible and always striving to improve, we’ll assign as much work as you’re comfortable with, increasing gradually so you can build relationships with clients.</p>
    <h3>How will you get bookings?</h3>
    <p>We’ll call, text or email to check if you’re interested in a job. If you take it, you’ll get a confirmation by email and/or text with the date, time and client’s address.</p>
    <h3>How will you get paid?</h3>
    <p>Payments are made weekly based on completed jobs, and you keep 100% of your tips.</p>
    <div class="two-col two-col--even">
      <div><h3>Requirements</h3><ul>
        <li>At least two years of paid professional cleaning experience</li>
        <li>Have an LLC</li>
        <li>2 professional and 2 personal references</li>
        <li>Conversational English</li>
        <li>Pass a background check</li>
        <li>Own transportation and cleaning supplies</li>
        <li>Have, or be willing to get, business liability insurance</li>
      </ul><h3>Good to have</h3><ul><li>A team member</li><li>A flexible schedule</li></ul></div>
      <div><h3>We offer</h3><ul>
        <li>No registration fees</li>
        <li>Weekly payment</li>
        <li>Competitive wages</li>
        <li>Stable regular clients</li>
      </ul></div>
    </div>
  </div>
  <form class="qform" name="job-application" method="POST" action="/thank-you/" enctype="multipart/form-data" data-netlify="true" netlify-honeypot="company_website" novalidate data-track-form="job">
    <h2 class="qform__title">Apply today</h2>
    <p class="qform__sub">We’ll get back to you within a week.</p>
    <input type="hidden" name="form-name" value="job-application">
    <p class="hp" aria-hidden="true"><label>Leave this field empty <input name="company_website" tabindex="-1" autocomplete="off"></label></p>
    <div class="qform__grid">
      <div class="field"><label for="job-first">First name <span aria-hidden="true">*</span></label><input id="job-first" name="first_name" autocomplete="given-name" required maxlength="60"></div>
      <div class="field"><label for="job-last">Last name <span aria-hidden="true">*</span></label><input id="job-last" name="last_name" autocomplete="family-name" required maxlength="60"></div>
      <div class="field field--full"><label for="job-email">Email <span aria-hidden="true">*</span></label><input id="job-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field field--full"><label for="job-phone">Phone <span aria-hidden="true">*</span></label><input id="job-phone" name="phone" type="tel" autocomplete="tel" required pattern="[0-9()+.\\-\\s]{7,20}"></div>
      <div class="field field--full"><label for="job-cv">Your CV <span aria-hidden="true">*</span> <span class="opt">(PDF or Word, max 8 MB)</span></label><input id="job-cv" name="cv" type="file" accept=".pdf,.doc,.docx" required></div>
    </div>
    <button class="btn btn--primary btn--block" type="submit">Submit application</button>
    <p class="qform__error" role="alert" hidden>Please fix the highlighted fields.</p>
  </form>
</div></section>`,
  },

  {
    path: '/thank-you/', noindex: true, bodyClass: 'page-thanks',
    title: 'Thank You | Katharisma Cleaning',
    description: 'Thanks for contacting Katharisma Cleaning.',
    body: `
<section class="section"><div class="wrap center-msg">
  <span class="guarantee__icon">${icon('check')}</span>
  <h1>Thank you! We’ve received your request.</h1>
  <p class="lead">Our team will get back to you soon. If it’s urgent, call us at <a href="${SITE.phoneHref}" data-track="phone_click">${SITE.phone}</a> during office hours (${SITE.hours.office}).</p>
  <p>Want a price right now? Residential cleanings can be priced and booked instantly online.</p>
  <div class="hero__actions">${btn('/booking-page/', 'Book online, instant price', 'primary', 'booking_click')}${btn('/', 'Back to home', 'secondary', 'nav_click')}</div>
</div></section>`,
  },

  {
    path: '/404.html', noindex: true, sitemap: false,
    title: 'Page Not Found | Katharisma Cleaning',
    description: 'The page you were looking for could not be found.',
    body: `
<section class="section"><div class="wrap center-msg">
  <p class="eyebrow">Error 404</p>
  <h1>We couldn’t find that page</h1>
  <p class="lead">It may have moved. Here are the most popular places to go next:</p>
  <div class="hero__actions">${btn('/', 'Home', 'secondary', 'nav_click')}${btn('/booking-page/', 'Book online', 'primary', 'booking_click')}${btn('/contact/', 'Contact us', 'secondary', 'nav_click')}</div>
</div></section>`,
  },
];

export { hero };
