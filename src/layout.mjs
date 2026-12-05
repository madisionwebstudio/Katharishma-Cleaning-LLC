import { SITE, SERVICES, AWARDS, esc } from './site.mjs';
import { icon } from './components.mjs';

const ORG_ID = `${SITE.url}/#business`;

// Site-wide LocalBusiness entity (schema.org has no cleaning-specific subtype).
// No street address is published for a physical location, so it is marked up
// as a service-area business with a mailing P.O. box and areaServed.
export const businessSchema = () => ({
  '@type': 'LocalBusiness',
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: `${SITE.url}/`,
  logo: `${SITE.url}/assets/img/logo.png`,
  image: [`${SITE.url}/assets/img/og-image.jpg`, ...['work-faucet', 'work-cabinet', 'work-drawer'].map((n) => `${SITE.url}/assets/img/photos/${n}-800.jpg`)],
  telephone: SITE.phoneE164,
  email: SITE.email,
  founder: { '@type': 'Person', name: SITE.founder },
  address: { '@type': 'PostalAddress', postOfficeBoxNumber: '44162', addressLocality: SITE.mailing.city, addressRegion: SITE.mailing.region, postalCode: SITE.mailing.zip, addressCountry: 'US' },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Dane County, Wisconsin' },
    ...SITE.areas.map((a) => ({ '@type': 'City', name: `${a}, WI` })),
  ],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '16:00' }],
  paymentAccepted: 'Credit card, Debit card',
  award: ['Nextdoor Neighborhood Fave 2024', 'Nextdoor Neighborhood Fave 2025', 'Madison.com People’s Choice 2026 Favorite'],
  memberOf: AWARDS.members.map((n) => ({ '@type': 'Organization', name: n })),
  sameAs: Object.values(SITE.social),
  hasOfferCatalog: {
    '@type': 'OfferCatalog', name: 'Cleaning services',
    itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE.url}/${s.slug}/` } })),
  },
});

const websiteSchema = () => ({ '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: SITE.name, alternateName: SITE.shortName, publisher: { '@id': ORG_ID }, inLanguage: 'en-US' });

const crumbSchema = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${href}` })),
});

const nav = (path) => {
  const cur = (href) => (path === href ? ' aria-current="page"' : '');
  const inServices = SERVICES.some((s) => path === `/${s.slug}/`);
  return `
<nav class="nav" id="site-nav" aria-label="Main">
  <ul class="nav__list">
    <li class="nav__item has-sub">
      <button class="nav__link nav__toggle${inServices ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="sub-services">Services ${icon('chevron')}</button>
      <ul class="nav__sub" id="sub-services">
        ${SERVICES.map((s) => `<li><a href="/${s.slug}/"${cur(`/${s.slug}/`)}>${icon(s.icon)}<span><strong>${s.name}</strong><small>${s.short}</small></span></a></li>`).join('')}
      </ul>
    </li>
    <li class="nav__item"><a class="nav__link" href="/how-we-work/"${cur('/how-we-work/')}>How it works</a></li>
    <li class="nav__item"><a class="nav__link" href="/reviews/"${cur('/reviews/')}>Reviews</a></li>
    <li class="nav__item"><a class="nav__link" href="/help/"${cur('/help/')}>FAQ</a></li>
    <li class="nav__item"><a class="nav__link" href="/contact/"${cur('/contact/')}>Contact</a></li>
    <li class="nav__item nav__item--mobile"><a class="nav__link" href="/booking-page/" data-track="booking_click">Book online</a></li>
    <li class="nav__item nav__item--mobile"><a class="nav__link" href="/job-application/"${cur('/job-application/')}>Careers</a></li>
  </ul>
</nav>`;
};

const header = (path) => `
<a class="skip" href="#main">Skip to content</a>
<div class="topbar">
  <div class="wrap topbar__inner">
    <p>${icon('pin')} Serving Madison &amp; Dane County, WI</p>
    <p>${icon('clock')} Office: ${SITE.hours.office}</p>
    <p>${icon('heart')} 24-hour satisfaction guarantee</p>
  </div>
</div>
<header class="header">
  <div class="wrap header__inner">
    <a class="brand" href="/" aria-label="${SITE.name}, home">
      <picture><source srcset="/assets/img/logo.webp" type="image/webp"><img src="/assets/img/logo.png" alt="${SITE.name}" width="160" height="63" fetchpriority="high"></picture>
    </a>
    ${nav(path)}
    <div class="header__actions">
      <a class="header__phone" href="${SITE.phoneHref}" data-track="phone_click" aria-label="Call or text ${SITE.phone}">${icon('phone')}<span><small>Call or text</small>${SITE.phone}</span></a>
      <a class="btn btn--primary btn--sm header__cta" href="/contact/#quote" data-track="quote_cta_click">Free quote</a>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">${icon('menu')}</button>
    </div>
  </div>
</header>`;

const footer = () => `
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <picture><source srcset="/assets/img/logo-white.webp" type="image/webp"><img src="/assets/img/logo-white.png" alt="${SITE.name}" width="160" height="63" loading="lazy"></picture>
      <p>Woman- and minority-owned house and office cleaning serving ${SITE.serviceArea}.</p>
      <p class="footer__award">${icon('award')} Nextdoor Neighborhood Fave 2024 &amp; 2025 · People’s Choice ’26 Favorite</p>
      <ul class="social">
        <li><a href="${SITE.social.facebook}" rel="noopener" target="_blank" aria-label="Facebook">${icon('facebook')}</a></li>
        <li><a href="${SITE.social.instagram}" rel="noopener" target="_blank" aria-label="Instagram">${icon('instagram')}</a></li>
        <li><a href="${SITE.social.linkedin}" rel="noopener" target="_blank" aria-label="LinkedIn">${icon('linkedin')}</a></li>
        <li><a href="${SITE.social.nextdoor}" rel="noopener" target="_blank" aria-label="Nextdoor">${icon('home')}</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer__h">Services</h2>
      <ul>${SERVICES.map((s) => `<li><a href="/${s.slug}/">${s.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2 class="footer__h">Company</h2>
      <ul>
        <li><a href="/how-we-work/">How it works</a></li>
        <li><a href="/reviews/">Reviews</a></li>
        <li><a href="/help/">FAQ &amp; help</a></li>
        <li><a href="/blog/">Cleaning tips</a></li>
        <li><a href="/job-application/">Careers</a></li>
        <li><a href="${SITE.loginUrl}" rel="noopener">Client login</a></li>
      </ul>
    </div>
    <div>
      <h2 class="footer__h">Contact</h2>
      <ul class="footer__contact">
        <li>${icon('phone')}<a href="${SITE.phoneHref}" data-track="phone_click">${SITE.phone}</a></li>
        <li>${icon('mail')}<a href="mailto:${SITE.email}" data-track="email_click">${SITE.email}</a></li>
        <li>${icon('clock')}<span>Office: ${SITE.hours.office}<br>Online: ${SITE.hours.online}</span></li>
        <li>${icon('pin')}<span>Mailing: ${SITE.mailing.street}, ${SITE.mailing.city}, ${SITE.mailing.region} ${SITE.mailing.zip}</span></li>
      </ul>
      <a class="btn btn--light btn--sm" href="/booking-page/" data-track="booking_click">Book online</a>
    </div>
  </div>
  <div class="wrap footer__legal">
    <p>© <span data-year>2026</span> ${SITE.name}. All rights reserved.</p>
    <p><a href="/privacy-policy/">Privacy policy</a> · <a href="/terms/">Terms of service</a> · <a href="/sitemap.xml">Sitemap</a></p>
  </div>
</footer>
<div class="mbar" role="region" aria-label="Quick contact">
  <a href="${SITE.phoneHref}" data-track="phone_click">${icon('phone')}<span>Call</span></a>
  <a href="/contact/#quote" data-track="quote_cta_click">${icon('mail')}<span>Free quote</span></a>
  <a class="mbar__primary" href="/booking-page/" data-track="booking_click">${icon('calendar')}<span>Book online</span></a>
</div>`;

export function layout(page, assetVersion) {
  const { path, title, description, body, trail, schema = [], noindex = false, ogType = 'website', headExtra = '', bodyClass = '' } = page;
  const canonical = `${SITE.url}${path}`;
  const graph = [businessSchema(), websiteSchema(), ...(trail ? [crumbSchema(trail)] : []), ...schema];
  return `<!DOCTYPE html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
<link rel="canonical" href="${canonical}">
<meta name="google-site-verification" content="${SITE.gsc}">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}/assets/img/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#002c7a">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/img/icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${assetVersion}">
${headExtra}
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE.ga4}');
/* Load GA4 after the page has rendered: events queue in dataLayer until then, so nothing is lost. */
addEventListener('load',function(){setTimeout(function(){var s=document.createElement('script');s.async=1;s.src='https://www.googletagmanager.com/gtag/js?id=${SITE.ga4}';document.head.appendChild(s);},1200);});</script>
<script src="/assets/js/site.js?v=${assetVersion}" defer></script>
</head>
<body${bodyClass ? ` class="${bodyClass}"` : ''}>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;
}
