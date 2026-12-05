import { readFileSync } from 'node:fs';
import { SITE } from '../site.mjs';
import { btn, breadcrumbs, ctaBand } from '../components.mjs';

// Original article bodies, migrated verbatim from WordPress (src/content/posts.json).
const BODIES = JSON.parse(readFileSync(new URL('../content/posts.json', import.meta.url), 'utf8'));

const POSTS = [
  { slug: 'preparing-for-the-cleaning', h1: 'Preparing for your cleaning service',
    title: 'Preparing for Your House Cleaning Service | Katharisma Cleaning',
    description: 'How to get your home ready before your cleaners arrive: secure pets, put away dishes, clear clutter and countertops, and leave linens out. A quick prep checklist.',
    published: '2022-01-05', modified: '2023-11-21', related: ['/standard-cleaning/', 'Standard Cleaning'] },
  { slug: 'what-to-expect-before-while-and-after-we-do-the-cleaning', h1: 'What to expect before, while and after we clean',
    title: 'What to Expect Before, During & After Your Cleaning | Katharisma',
    description: 'Property access, walkthroughs, changes and cancellations, and how we follow up after your clean. What to expect when you book Katharisma Cleaning.',
    published: '2022-01-05', modified: '2022-01-05', related: ['/how-we-work/', 'How we work'] },
  { slug: 'youre-interested-in-hiring-a-professional-cleaning-service-heres-everything-you-need-to-know', h1: 'Hiring a professional cleaning service? Here’s everything you need to know',
    title: 'Hiring a Professional Cleaning Service: What to Know | Katharisma',
    description: 'Live-in maids vs. full-time maids vs. cleaning companies, flat-rate vs. hourly pricing, and the difference between standard, deep and move-in/out cleaning.',
    published: '2022-01-05', modified: '2022-01-05', related: ['/deep-cleaning/', 'Deep Cleaning'] },
  { slug: 'tipping-your-cleaners', h1: 'Tipping your cleaners',
    title: 'Should You Tip Your House Cleaner? A Simple Guide | Katharisma',
    description: 'Tips are never expected, but if you’d like to show appreciation: how often, how much, and the best ways to tip your house cleaner.',
    published: '2022-01-05', modified: '2022-01-05', related: ['/reviews/', 'client reviews'] },
];

const fmt = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Tidy the migrated WordPress markup: no inline nbsp runs, bold-only paragraphs become h2s.
const tidy = (html) => html
  .replace(/&nbsp;/g, ' ')
  .replace(/<p>\s*<strong>([^<]{3,90})<\/strong>\s*<\/p>/g, '<h2>$1</h2>')
  .replace(/<h2>\s*<\/h2>/g, '')
  .replace(/\s+<\/(li|p|strong)>/g, '</$1>');

const postPages = POSTS.map((p) => ({
  path: `/${p.slug}/`,
  title: p.title,
  description: p.description,
  ogType: 'article',
  trail: [['Home', '/'], ['Cleaning tips', '/blog/'], [p.h1, `/${p.slug}/`]],
  schema: [{
    '@type': 'BlogPosting', headline: p.h1, datePublished: p.published, dateModified: p.modified,
    mainEntityOfPage: `${SITE.url}/${p.slug}/`, author: { '@id': `${SITE.url}/#business` }, publisher: { '@id': `${SITE.url}/#business` },
    image: `${SITE.url}/assets/img/og-image.jpg`,
  }],
  body: `
<section class="page-hero">
  <div class="wrap">
    ${breadcrumbs([['Home', '/'], ['Cleaning tips', '/blog/'], [p.h1, `/${p.slug}/`]])}
    <p class="eyebrow">Cleaning tips</p>
    <h1 style="max-width:860px">${p.h1}</h1>
    <p class="post-meta">By ${SITE.shortName} · <time datetime="${p.modified}">${p.modified !== p.published ? 'Updated ' : ''}${fmt(p.modified)}</time></p>
  </div>
</section>
<section class="section" style="padding-top:24px"><div class="wrap">
  <article class="prose">
    ${tidy(BODIES[p.slug])}
    <hr style="border:0;border-top:1px solid var(--line);margin:40px 0">
    <p><strong>Ready to book?</strong> See your price instantly online, or read more about <a href="${p.related[0]}">${p.related[1]}</a>.</p>
    <p>${btn('/booking-page/', 'Book online, instant price', 'primary', 'booking_click')}</p>
  </article>
</div></section>
${ctaBand()}`,
}));

export default [
  {
    path: '/blog/',
    title: 'House Cleaning Tips & Guides | Katharisma Cleaning Blog',
    description: 'Practical guides from Katharisma Cleaning: preparing for your clean, what to expect, hiring a cleaning service and tipping your cleaners.',
    trail: [['Home', '/'], ['Cleaning tips', '/blog/']],
    body: `
<section class="page-hero"><div class="wrap">
  ${breadcrumbs([['Home', '/'], ['Cleaning tips', '/blog/']])}
  <p class="eyebrow">Cleaning tips</p>
  <h1>Cleaning tips &amp; guides</h1>
  <p class="lead">Helpful answers before, during and after your cleaning.</p>
</div></section>
<section class="section" style="padding-top:16px"><div class="wrap">
  <div class="post-list">
    ${POSTS.map((p) => `<article class="card card--service"><p class="card__kicker">${fmt(p.modified)}</p><h2 class="card__title"><a href="/${p.slug}/">${p.h1}</a></h2><p>${p.description}</p></article>`).join('')}
  </div>
</div></section>
${ctaBand()}`,
  },
  ...postPages,
];
