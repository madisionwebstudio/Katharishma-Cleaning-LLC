// Central business data. Every fact here was verified against the live site
// (katharismacleaningllc.com), files in its WordPress media library (Site-content.pdf,
// Katharisma-Terms-Of-Service.docx, 2025), the business's own Nextdoor page, or the
// BRAVA Magazine profile. Edit here and
// rebuild: the header, footer, schema and pages all read from this object.
export const SITE = {
  url: 'https://katharismacleaningllc.com',
  name: 'Katharisma Cleaning, LLC',
  shortName: 'Katharisma Cleaning',
  founder: 'Yazmin Lopez', // per BRAVA Magazine profile
  phone: '(608) 315-5546',
  phoneHref: 'tel:+16083155546',
  phoneE164: '+1-608-315-5546',
  email: 'info@katharismacleaningllc.com',
  supportEmail: 'support@katharismacleaningllc.com', // named in the 2025 Terms of Service
  // Mailing address published in the BRAVA Magazine profile. It is a P.O. box,
  // so it is shown as a mailing address only (service-area business).
  mailing: { street: 'P.O. Box 44162', city: 'Madison', region: 'WI', zip: '53744' },
  serviceArea: 'Madison, WI, Dane County and surrounding areas',
  // Communities in Dane County. The business states it serves "Dane County and
  // surrounding areas"; owner should confirm this list (see docs/OWNER-INPUT.md).
  areas: ['Madison', 'Fitchburg', 'Middleton', 'Verona', 'Sun Prairie', 'Monona', 'McFarland', 'Oregon', 'Waunakee', 'Stoughton', 'Cottage Grove', 'DeForest', 'Maple Bluff', 'Shorewood Hills'],
  hours: { office: 'Mon–Fri 9:00 AM – 4:00 PM', online: 'Mon–Fri 8:00 AM – 7:00 PM · Sat 8:30 AM – 12:30 PM' },
  bookingUrl: 'https://katharisma.launch27.com/?w_cleaning',
  loginUrl: 'https://katharisma.launch27.com/login',
  ga4: 'G-PYKBTH59TK', // existing GA4 property, preserved
  gsc: 'X9G1_cFjTqNWuc6v-hK-UrUz8kjjDnqASn1PyFEPGuY', // existing Search Console verification, preserved
  social: {
    facebook: 'https://www.facebook.com/katharismacleaning608/',
    instagram: 'https://www.instagram.com/katharismacleaning608/',
    linkedin: 'https://www.linkedin.com/in/katharisma-cleaning-llc-b37952215/',
    nextdoor: 'https://nextdoor.com/pages/katharisma-cleaning-llc-fitchburg-wi/',
  },
  brava: 'https://bravamagazine.com/katharisma-cleaning-trusted-award-winning/',
};

export const SERVICES = [
  { slug: 'standard-cleaning', name: 'Standard Cleaning', short: 'Recurring upkeep', icon: 'home', img: 'svc-standard',
    blurb: 'Weekly, every-other-week or monthly cleaning that keeps your kitchen, bathrooms and living spaces consistently fresh.' },
  { slug: 'deep-cleaning', name: 'Deep Cleaning', short: 'Top-to-bottom reset', icon: 'sparkle', img: 'svc-deep',
    blurb: 'A detailed clean of baseboards, blinds, doors, switches and the neglected spots. Recommended for first-time clients.' },
  { slug: 'move-in-out-cleaning', name: 'Move-In / Move-Out Cleaning', short: 'Empty-home clean', icon: 'box', img: 'svc-move',
    blurb: 'Inside cabinets, drawers, closets and the fridge. Ideal for rental and apartment turnovers, property sales and new tenants.' },
  { slug: 'office-cleaning', name: 'Office & Commercial Cleaning', short: 'For businesses', icon: 'building', img: 'svc-office',
    blurb: 'Offices, buildings, warehouses, daycares and nonprofits. Janitorial and window cleaning, customized to your space and schedule.' },
];

// Verified testimonials: the first three are published on the current site's
// /reviews/ page; the last two are public recommendations on the business's
// Nextdoor page (initials and town as Nextdoor shows them).
export const REVIEWS = [
  { name: 'Brittyn C.', service: 'Deep clean + every-other-week cleaning',
    short: 'We started off with a deep clean and set up every other week cleaning after that. It’s been a game changer.',
    text: 'My family reached out to Katharisma Cleaning for help with household cleaning, because we’re a busy family raising a young one with packed schedules, while also dealing with chronic pain and disability. We needed some help. And wow, we have not been disappointed at all. Katharisma Cleaning offers such a personal, attentive touch in cleaning services. Super easy to communicate and schedule with, and we all feel like we can breathe a bit easier and tackle day-to-day cleaning tasks without such a mountain of work to accomplish. We started off with a deep clean and set up every other week cleaning after that. It’s been a game changer, and my family can’t recommend Katharisma Cleaning enough.' },
  { name: 'Carlie E.', service: 'Recurring cleaning',
    short: 'The cleaner does such a good job, is always on time and professional, and is just a joy to interact with.',
    text: 'We started using Katharisma Cleaning a few months ago and it has been amazing. The cleaner does such a good job, is always on time and professional, and is just a joy to interact with. The cleaning job is stellar and they often goes above and beyond by organizing bathroom cabinets, the linen closet, etc. Highly recommend!' },
  { name: 'Jara R.', service: 'Moving help',
    short: 'Great with organization, creative, solution-focused, goes above and beyond in everything.',
    text: 'I reached out to Katharisma in the middle of a very difficult move and the cleaner helped me organize and clean when I was most desperate for it. They even cooked for me one day. They are amazing! Great with organization, creative, solution-focused, goes above and beyond in everything, and on top of that, the cleaner is an excellent human being. A business to be supported!' },
  { name: 'M. G.', service: 'Madison, WI · via Nextdoor', source: 'nextdoor',
    short: 'We rely on Katharisma cleaning for a lot of help with regular cleaning and special deep cleaning projects and organization. I cannot recommend them more!',
    text: 'We rely on Katharisma cleaning for a lot of help with regular cleaning and special deep cleaning projects and organization. I cannot recommend them more!' },
  { name: 'V. K.', service: 'Madison, WI · via Nextdoor', source: 'nextdoor',
    short: 'Katharisma Cleaning: Yazmin is SO good!',
    text: 'Katharisma Cleaning: Yazmin is SO good!' },
];

// Real before/after photos of Katharisma jobs, published in the business's
// Nextdoor photo gallery. Files: src/assets/img/photos/work-*.
export const WORK = [
  { img: 'work-faucet', title: 'Shower fixture', text: 'Buildup removed from a shower valve and trim, back to a shine.', alt: 'Before and after: shower faucet covered in hard-water stains, then clean and shiny' },
  { img: 'work-cabinet', title: 'Cabinet interior', text: 'Grime and debris cleared from inside a cabinet.', alt: 'Before and after: dirty cabinet interior with debris, then wiped clean' },
  { img: 'work-drawer', title: 'Drawer interior', text: 'Crumbs, an old label and residue cleaned out of a drawer.', alt: 'Before and after: drawer with crumbs and residue, then clean' },
  { img: 'work-bathroom', title: 'Bathroom finish', text: 'A toilet and floor after a Katharisma clean.', alt: 'Freshly cleaned white toilet and bathroom floor after a Katharisma clean' },
];

// Recognition: Nextdoor 2024 & 2025 (Nextdoor page + award letter photo),
// 2026 People's Choice Favorite (business's own Nextdoor post, Sep 2026),
// memberships and BRAVA feature (BRAVA Magazine profile).
export const AWARDS = {
  short: 'Nextdoor Neighborhood Fave 2024 & 2025 · Madison.com People’s Choice ’26 Favorite',
  members: ['Fitchburg Chamber of Commerce', 'ISSA', 'MABA', 'AASCW'],
};

// Verified checklists, taken from the current service pages.
export const CHECKLIST = {
  standard: {
    'All areas': ['Empty bins', 'Vacuum & mop floors', 'Dust all surfaces'],
    'Kitchen': ['Clean countertops', 'Wipe appliances', 'Wipe outside of fridge', 'Clean the sink', 'Clean outside of oven / stove', 'Microwave inside & out'],
    'Bedrooms': ['Dust surfaces', 'Wipe tables'],
    'Bathrooms': ['Clean countertops', 'Scrub toilets', 'Clean sinks', 'Scrub tub & shower', 'Polish mirrors'],
  },
  deep: {
    'All areas': ['Everything in Standard, plus:', 'Wash baseboards', 'Clean light switches & light fixtures', 'Clean window ledges', 'Dust & wipe doors', 'Dust blinds', 'Behind & under furniture and appliances (where reachable by tool)'],
    'Kitchen': ['Wipe the fridge', 'Clean countertops', 'Wipe appliances', 'Clean the sink', 'Clean outside of oven', 'Microwave inside & out'],
    'Bedrooms': ['Dust surfaces', 'Wipe tables'],
    'Bathrooms': ['Clean countertops', 'Scrub toilets', 'Clean sinks', 'Scrub tub & shower', 'Remove soap scum & stubborn buildup', 'Polish mirrors'],
  },
  move: {
    'All areas': ['Everything in Deep, plus:', 'Baseboards & light switches', 'Window ledges, doors & blinds'],
    'Kitchen': ['Fridge inside & out', 'Cabinets & drawers', 'Countertops & appliances', 'Sink', 'Outside of oven', 'Microwave inside & out'],
    'Bedrooms': ['Closets', 'Dust surfaces', 'Wipe tables'],
    'Bathrooms': ['Cabinets', 'Countertops & sinks', 'Scrub toilets', 'Scrub tub & shower', 'Polish mirrors'],
  },
};

// Comparison rows: [task, standard, deep, move]. Derived only from the checklists above.
export const COMPARE = [
  ['Empty bins, vacuum & mop, dust surfaces', true, true, true],
  ['Kitchen counters, sink, appliance exteriors', true, true, true],
  ['Microwave inside & out', true, true, true],
  ['Bathrooms: toilets, tub, shower, mirrors', true, true, true],
  ['Baseboards & light switches', false, true, true],
  ['Window ledges, doors & blinds', false, true, true],
  ['Behind & under reachable furniture and appliances', false, true, true],
  ['Grease, soap scum & built-up grime', false, true, true],
  ['Inside the fridge', 'Add-on', 'Add-on', true],
  ['Inside cabinets & drawers', false, false, true],
  ['Closets', false, false, true],
  ['Inside windows', 'Add-on', 'Add-on', 'Add-on'],
];

// Verified FAQ answers (from the current /help/ page), lightly edited for clarity.
export const FAQ = {
  area: ['Do you service my area?', `We serve Madison and Dane County and surrounding areas. If we can reach you within about an hour, you’re in. Not sure? Put your ZIP code in the quote form or call <a href="tel:+16083155546" data-track="phone_click">(608) 315-5546</a>.`],
  price: ['How much does a cleaning cost?', 'Pricing is based on the number of bedrooms and bathrooms plus any extras you choose (such as inside the fridge or oven). Our <a href="/booking-page/" data-track="booking_click">online booking form</a> shows your price instantly as you select services. For offices or unusual homes, request a free quote.'],
  pay: ['When am I charged?', 'You add a credit or debit card when you book. It’s securely tokenized by Stripe and isn’t charged until after your cleaning is finished. No card numbers are stored in our system.'],
  supplies: ['Do you bring your own supplies and equipment?', 'Yes, we bring our own cleaning supplies and equipment. Green, eco-friendly products are available on request. Just let us know in advance so we can prepare.'],
  trust: ['Can I trust the cleaning professional in my home?', 'Every cleaner is interviewed and passes a detailed nationwide background check as the last step of our screening process. We also do a walkthrough with you before and after every clean.'],
  guarantee: ['What is your satisfaction guarantee?', 'If any area was missed or isn’t up to standard, let us know within 24 hours of your clean and we’ll come back to re-clean the affected areas free of charge. If you’d rather not have a re-clean, you can request a partial refund for the unsatisfactory portion instead.'],
  insured: ['Are your cleaners insured?', 'Yes. Our cleaning professionals are independent contractors who are required to carry their own liability insurance. If anything is accidentally damaged, report it in writing within 48 hours of your clean and it will be repaired or the replacement value paid.'],
  same: ['Will I get the same cleaner each time?', 'We do our best to assign the same cleaner to regular clients. We’ll always tell you who is coming before your visit, and let you know in advance if your cleaner changes.'],
  pets: ['I have pets. Is that OK?', 'Of course. Just tell us about your pets before your first visit and how they’ll be secured while we clean. Pets that might get in the way, escape or feel stressed should be kept in a separate room or away during the visit.'],
  extras: ['Can I request extras or special tasks?', 'Yes. Extras like inside the fridge, inside the oven and inside windows can be selected when you book. For anything else, reply to your confirmation email or add a note in your account.'],
  first: ['Which service should I book first?', 'We recommend a Deep Cleaning for first-time clients and for anyone who hasn’t had a professional clean in a while. After that, Standard Cleaning keeps things in order at the frequency you choose.'],
  cancel: ['Can I change or cancel my appointment?', 'You can cancel free of charge up to 8 hours before your scheduled start time, and reschedule free of charge up to 3 hours before. Later cancellations or reschedules incur a $50 fee.'],
  home: ['Do I need to be home during the cleaning?', 'No. You can provide a key or access code, or have someone home to let us in. We’ll contact you before your appointment to arrange access.'],
};

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
