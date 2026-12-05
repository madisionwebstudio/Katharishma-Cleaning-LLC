import { SITE, CHECKLIST, FAQ, REVIEWS, SERVICES } from '../site.mjs';
import { icon, btn, breadcrumbs, checklist, compareTable, faqList, quoteForm, ctaBand, reviewCard, serviceCards, steps, trustPoints, picture, workGrid } from '../components.mjs';

const serviceSchema = (slug, name, desc, type) => ({
  '@type': 'Service',
  '@id': `${SITE.url}/${slug}/#service`,
  name,
  serviceType: type,
  description: desc,
  url: `${SITE.url}/${slug}/`,
  provider: { '@id': `${SITE.url}/#business` },
  areaServed: { '@type': 'AdministrativeArea', name: 'Dane County, Wisconsin' },
});

function servicePage(o) {
  return {
    path: `/${o.slug}/`,
    title: o.title,
    description: o.description,
    trail: [['Home', '/'], [o.crumb, `/${o.slug}/`]],
    schema: [serviceSchema(o.slug, o.schemaName, o.description, o.serviceType)],
    body: `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], [o.crumb, `/${o.slug}/`]])}
    <div class="page-hero__grid">
      <div>
        <p class="eyebrow">${icon(o.icon)} ${o.eyebrow}</p>
        <h1>${o.h1}</h1>
        <p class="lead">${o.lead}</p>
        <div class="hero__actions">
          ${o.primaryCta}
          <a class="btn btn--secondary" href="${SITE.phoneHref}" data-track="phone_click">${icon('phone')} ${SITE.phone}</a>
        </div>
        ${trustPoints()}
      </div>
      ${quoteForm({ id: 'svc', page: `/${o.slug}/`, service: o.formService, title: o.formTitle || 'Get your free quote' })}
    </div>
  </div>
</section>

<section class="section" aria-labelledby="intro-h">
  <div class="wrap two-col">
    <div class="prose">
      <h2 id="intro-h">${o.introH}</h2>
      ${o.intro}
    </div>
    <div class="intro-side">
    ${picture(SERVICES.find((x) => x.slug === o.slug).img, o.imgAlt, '(min-width: 960px) 420px, 92vw', { cls: 'intro-side__img' })}
    <aside class="panel">
      <h3>${o.asideH}</h3>
      <ul class="contact-list">${o.aside.map(([i, t, s]) => `<li>${icon(i)}<span><strong>${t}</strong><small>${s}</small></span></li>`).join('')}</ul>
      ${o.asideCta}
    </aside>
    </div>
  </div>
</section>

${o.checklist ? `
<section class="section section--tint" aria-labelledby="incl-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">Checklist</p>
      <h2 id="incl-h">${o.checklistH}</h2>
      ${o.checklistP ? `<p>${o.checklistP}</p>` : ''}
    </div>
    ${checklist(o.checklist)}
    <p class="note">Inside windows are available on request for an additional charge. Extras such as inside the fridge or oven can be added in the <a href="/booking-page/" data-track="booking_click">booking form</a>.</p>
    ${o.work ? `<h3 class="gallery__h">Detail work from real Katharisma cleans</h3>${workGrid()}
    <p class="note">Before-and-after photos from our own jobs. See more on <a href="${SITE.social.nextdoor}" rel="noopener" target="_blank">our Nextdoor page</a>.</p>` : ''}
  </div>
</section>` : ''}

${o.extra || ''}

<section class="section" aria-labelledby="process-h">
  <div class="wrap">
    <div class="section__head">
      <p class="eyebrow">The process</p>
      <h2 id="process-h">What to expect</h2>
    </div>
    ${o.steps || steps()}
  </div>
</section>

${o.compare ? `
<section class="section section--tint" aria-labelledby="cmp-h">
  <div class="wrap">
    <div class="section__head"><p class="eyebrow">Compare</p><h2 id="cmp-h">How ${o.crumb.toLowerCase()} compares</h2></div>
    ${compareTable(o.compare)}
  </div>
</section>` : ''}

${o.review ? `
<section class="section${o.compare ? '' : ' section--tint'}" aria-label="Client review">
  <div class="wrap" style="max-width:820px">${reviewCard(o.review, true)}</div>
</section>` : ''}

<section class="section${o.review && !o.compare ? '' : ' section--tint'}" aria-labelledby="sfaq-h">
  <div class="wrap two-col">
    <div>
      <p class="eyebrow">FAQ</p>
      <h2 id="sfaq-h">${o.crumb} questions</h2>
      <p>More answers in our <a href="/help/">help center</a>.</p>
    </div>
    ${faqList(o.faq)}
  </div>
</section>

<section class="section" aria-labelledby="more-h">
  <div class="wrap">
    <div class="section__head"><p class="eyebrow">More services</p><h2 id="more-h">Other ways we can help</h2></div>
    ${serviceCards(o.slug)}
  </div>
</section>

${ctaBand(o.ctaH, o.ctaP)}
`,
  };
}

const bookBtn = btn('/booking-page/', 'Book online, instant price', 'primary', 'booking_click');

export default [
  servicePage({
    slug: 'standard-cleaning', crumb: 'Standard Cleaning', icon: 'home', schemaName: 'Standard House Cleaning', serviceType: 'Recurring house cleaning',
    title: 'Recurring House Cleaning in Madison, WI | Katharisma Cleaning',
    description: 'Weekly, every-other-week or monthly house cleaning in Madison and Dane County. Kitchens, bathrooms, dusting, vacuuming and mopping by background-checked cleaners.',
    eyebrow: 'Standard cleaning',
    h1: 'Standard house cleaning in Madison, WI',
    lead: 'Come home to a clean, fresh-smelling home without giving up your evenings. We keep your kitchen, bathrooms and living spaces in order at the frequency you choose.',
    primaryCta: bookBtn, formService: 'Standard cleaning', imgAlt: 'Wiping down a kitchen counter',
    introH: 'Reclaim your time. Come home to your oasis.',
    intro: `<p>Coming home from work to a list of chores brings joy to no one. You’d rather spend time with your family, catch up with a friend, start that online course or finally get to the book on your nightstand. Those aren’t luxuries. They’re priorities.</p>
      <p>With our standard cleaning service, we keep your space spotless on a schedule that suits you, so your home is a place to rest and recharge, not another job on your list.</p>
      <p><strong>Bathrooms</strong> are the most frequented rooms in the house, so every visit includes scrubbing toilets, tubs and showers, cleaning sinks and countertops and polishing mirrors. In the <strong>kitchen</strong>, we clean countertops and the sink, wipe appliances and the outside of the fridge and stove, and clean the microwave inside and out.</p>
      <p>Regular maintenance cleaning prevents buildup, keeps your home consistently fresh and helps extend the life of your appliances. It’s the right choice if your home has been professionally cleaned within the last month.</p>
      <p>New to Katharisma, or it’s been a while since your last professional clean? We recommend starting with a <a href="/deep-cleaning/">Deep Cleaning</a> so your standard visits start from a clean slate.</p>`,
    asideH: 'Why clients choose recurring cleaning',
    aside: [['calendar', 'A schedule that fits', 'Choose the frequency that works for your household'], ['user', 'A familiar face', 'We try to send the same cleaner and always tell you who’s coming'], ['card', 'Pay after each clean', 'Your card is charged only once the job is done'], ['heart', 'Satisfaction guaranteed', 'Tell us within 24 hours and we’ll re-clean the affected areas free']],
    asideCta: btn('/booking-page/', 'See my price', 'light', 'booking_click'),
    checklistH: 'What’s included in a standard clean', checklist: CHECKLIST.standard,
    compare: 'standard',
    review: REVIEWS[1],
    faq: [FAQ.price, FAQ.same, FAQ.extras, FAQ.home, FAQ.cancel, FAQ.pets],
    ctaH: 'Get your evenings back', ctaP: 'See your price in seconds, or ask for a free quote. Background-checked cleaners, supplies included, and a 24-hour satisfaction guarantee.',
  }),

  servicePage({
    slug: 'deep-cleaning', crumb: 'Deep Cleaning', icon: 'sparkle', schemaName: 'Deep House Cleaning', serviceType: 'Deep cleaning',
    title: 'Deep Cleaning Services in Madison, WI | Katharisma Cleaning',
    description: 'Top-to-bottom deep house cleaning in Madison and Dane County: baseboards, blinds, doors, switches and every neglected corner. Recommended for first-time clients.',
    eyebrow: 'Deep cleaning',
    h1: 'Deep cleaning services in Madison, WI',
    lead: 'A thorough, top-to-bottom clean that reaches the hard-to-reach and often-skipped areas of your home. The best way to start fresh, and our recommendation for every first-time client.',
    primaryCta: bookBtn, formService: 'Deep cleaning', imgAlt: 'Cleaning a glass door in a bright kitchen', work: true,
    introH: 'When it’s time to go deeper',
    intro: `<p>You’ve kept your home clean and tidy, but you know it’s time for a thorough session. Our Deep Cleaning service is designed to get your home as clean as possible, reaching the out-of-sight and hard-to-access areas that day-to-day routines skip.</p>
      <p><strong>It removes more germs.</strong> Deep cleaning allows more time for disinfecting, scrubbing and tackling the tricky spots people tend to overlook.</p>
      <p><strong>It helps with allergies.</strong> Dust, pollen and pet hair collect in the nooks and crannies of a home. Anyone with allergies or asthma knows the difference a properly cleaned home makes.</p>
      <p><strong>It helps keep pests away.</strong> Neglected areas can attract unwanted guests. A deep clean removes the crumbs and residue that invite them in.</p>
      <p><strong>It tackles what regular cleaning can’t.</strong> We go behind and under furniture and appliances where our tools can reach, wash baseboards, clean light switches and fixtures, and remove grease, soap scum and stubborn buildup.</p>
      <p>Deep cleaning is perfect for first-time clients and ideal for families with pets or small children. We suggest a deep clean about twice a year, keeping things in shape in between with <a href="/standard-cleaning/">Standard Cleaning</a>.</p>`,
    asideH: 'Who deep cleaning is for',
    aside: [['star', 'First-time clients', 'Start your cleaning plan on a clean note'], ['clock', 'It’s been a while', 'Not cleaned professionally in the last month? Start here'], ['heart', 'Pets & small children', 'Remove built-up dust, pet hair and grime'], ['calendar', 'Twice a year', 'Our suggested rhythm for a top-to-bottom reset']],
    asideCta: btn('/booking-page/', 'Book a deep clean', 'light', 'booking_click'),
    checklistH: 'What’s included in a deep clean', checklistP: 'Everything in our standard clean, plus the detail work that makes the difference.', checklist: CHECKLIST.deep,
    compare: 'deep',
    review: REVIEWS[0],
    faq: [FAQ.first, FAQ.price, FAQ.extras, FAQ.pets, FAQ.guarantee],
    ctaH: 'Start fresh with a deep clean', ctaP: 'See your price instantly online or request a free quote. Your card isn’t charged until the cleaning is complete.',
  }),

  servicePage({
    slug: 'move-in-out-cleaning', crumb: 'Move-In/Out Cleaning', icon: 'box', schemaName: 'Move-In and Move-Out Cleaning', serviceType: 'Move-in/move-out cleaning',
    title: 'Move-In & Move-Out Cleaning in Madison, WI | Katharisma',
    description: 'Move-out, move-in and rental turnover cleaning in Madison and Dane County. Inside cabinets, drawers, closets and appliances, ready for new owners or tenants.',
    eyebrow: 'Move-in / move-out cleaning',
    h1: 'Move-in &amp; move-out cleaning in Madison, WI',
    lead: 'For empty homes: move-outs, move-ins, rental turnovers and property sales. We clean inside cabinets, appliances and every surface so the home is ready for its next chapter.',
    primaryCta: bookBtn, formService: 'Move-in / move-out cleaning', imgAlt: 'Moving boxes stacked in an empty room', work: true,
    introH: 'One less thing on your moving checklist',
    intro: `<p>Moving is stressful enough without worrying about cleaning the place you’re leaving, the place you’re moving into, or both. Leave it to professionals who will work around your timeline and make sure the home is spotless for its next chapter.</p>
      <p><strong>Moving out?</strong> Once you’re out, we bring in our tools, equipment and supplies and go wide and deep through every room, including cabinets, drawers, closets and the inside of the fridge.</p>
      <p><strong>Landlords and property managers:</strong> we handle rental and apartment turnovers between tenants, and homes being prepared for sale. Because the condition of an empty home varies, additional charges may apply. <a href="/contact/#quote">Request a quote</a> if you’re not sure.</p>
      <p><strong>Moving in?</strong> Make sure your new home is clean before your belongings arrive. If the space only needs a refresh, <a href="/standard-cleaning/">Standard Cleaning</a> may be enough. For a thorough reset, choose move-in or <a href="/deep-cleaning/">Deep Cleaning</a>. Not sure about the condition of the home? <a href="/contact/#quote">Ask us for a recommendation</a>.</p>`,
    asideH: 'How to get the best results',
    aside: [['box', 'Empty the home first', 'Boxes and bags out so we can reach every area'], ['calendar', 'Separate from movers & repairs', 'Schedule other crews on different days'], ['sparkle', 'Keep power & water on', 'Our equipment needs both until we finish'], ['clock', 'Book a few days early', 'Leave room for any touch-ups before your deadline']],
    asideCta: btn('/booking-page/', 'Book a move clean', 'light', 'booking_click'),
    checklistH: 'What’s included in a move-in/out clean', checklistP: 'Everything in our deep clean, plus the inside of cabinets, drawers, closets and the fridge.', checklist: CHECKLIST.move,
    compare: 'move',
    review: REVIEWS[2],
    faq: [FAQ.price, ['Do I need to be moved out before the cleaning?', 'For the best results, yes. Please make sure the home is empty of boxes and bags so our team can access every area. Also keep the power and water on until we’re done, as our equipment needs both.'], ['When should I schedule a move-out cleaning?', 'We recommend booking a few days before your deadline. That leaves room for any additional touch-ups you might request.'], FAQ.guarantee, FAQ.area],
    ctaH: 'Make moving day easier', ctaP: 'Book online for an instant price, or tell us about the property and we’ll recommend the right package.',
  }),

  servicePage({
    slug: 'office-cleaning', crumb: 'Office Cleaning', icon: 'building', schemaName: 'Office and Commercial Cleaning', serviceType: 'Office cleaning',
    title: 'Office & Commercial Cleaning in Madison, WI | Katharisma',
    description: 'Office and commercial cleaning in Madison and Dane County for offices, warehouses, daycares and nonprofits. Janitorial and window cleaning. Free consultation.',
    eyebrow: 'Office &amp; commercial cleaning',
    h1: 'Office &amp; commercial cleaning in Madison, WI',
    lead: 'Janitorial and window cleaning for offices, buildings, warehouses, daycares and nonprofits, customized to your space and your schedule.',
    primaryCta: btn('#svc-form', 'Request a consultation', 'primary', 'quote_cta_click'), formService: 'Office / commercial cleaning', formTitle: 'Request a free consultation', imgAlt: 'Cleaning supplies carried in a caddy',
    introH: 'Cleaning built around your business',
    intro: `<p>Katharisma has provided cleaning services to many offices, warehouses and nonprofits across the Madison area. Every workplace is different, so we customize our service to the space, the way it’s used and the hours that work for you, and quote it individually rather than through online booking.</p>
      <p><strong>What we clean:</strong> offices, commercial buildings, warehouses, daycares and nonprofit facilities, with janitorial cleaning on a recurring schedule plus window cleaning. We can also help before, during or after an event.</p>
      <p>Share your space type, approximate size, how often you’d like cleaning and your priorities. We’ll agree the exact checklist with you before the first visit, so you know precisely what’s included.</p>
      <p>Our commercial clients get the same standards as our residential clients: vetted, background-checked cleaning professionals who arrive with their own supplies, and a small, woman- and minority-owned local team that’s easy to reach when something needs adjusting.</p>`,
    asideH: 'How it starts',
    aside: [['mail', 'Tell us about your space', 'Use the form or call us'], ['walk', 'We recommend a plan', 'Scope and frequency to match your needs'], ['calendar', 'Schedule your cleans', 'Set up a recurring or one-time service'], ['heart', 'Adjust anytime', 'Tell us what to change and we’ll make it right']],
    asideCta: `<a class="btn btn--light" href="${SITE.phoneHref}" data-track="phone_click">${icon('phone')} Call ${SITE.phone}</a>`,
    steps: `<ol class="steps">
      <li><span class="steps__n">1</span><h3>Request a consultation</h3><p>Send the form or call. Tell us your space type, size and preferred schedule.</p></li>
      <li><span class="steps__n">2</span><h3>Get your quote</h3><p>We recommend the right scope and frequency and send you a quote.</p></li>
      <li><span class="steps__n">3</span><h3>We clean</h3><p>Background-checked professionals arrive with the equipment and supplies needed.</p></li>
      <li><span class="steps__n">4</span><h3>Stay in touch</h3><p>Need something adjusted? Let us know and we’ll take care of it.</p></li>
    </ol>`,
    faq: [['Can I book office cleaning online?', 'Office and commercial cleaning is quoted individually. Request a consultation with the form on this page or call (608) 315-5546 and we’ll put together a quote for your space.'], FAQ.trust, FAQ.supplies, FAQ.area],
    ctaH: 'Get a cleaning plan for your office', ctaP: 'Tell us about your space and we’ll recommend a scope, a schedule and a quote. No obligation.',
  }),
];
