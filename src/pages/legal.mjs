import { readFileSync } from 'node:fs';
import { SITE, esc } from '../site.mjs';

// The business's own Terms of Service (July 2025 version), reproduced verbatim.
const TERMS = JSON.parse(readFileSync(new URL('../content/terms-2025.json', import.meta.url), 'utf8'));
const linkify = (t) => t.replaceAll('support@katharismacleaningllc.com', '<a href="mailto:support@katharismacleaningllc.com">support@katharismacleaningllc.com</a>')
  .replaceAll('608-315-5546', `<a href="${SITE.phoneHref}" data-track="phone_click">608-315-5546</a>`);
import { hero } from './info.mjs';

// Plain-language starting points. They describe only what this website does
// (forms, Google Analytics, the Launch27/Stripe booking widget). The business
// owner should have them reviewed; see docs/OWNER-INPUT.md.
const updated = 'December 5, 2026';

export default [
  {
    path: '/privacy-policy/',
    title: 'Privacy Policy | Katharisma Cleaning',
    description: 'How Katharisma Cleaning collects, uses and protects information submitted through this website.',
    trail: [['Home', '/'], ['Privacy policy', '/privacy-policy/']],
    body: `
${hero('/privacy-policy/', 'Privacy policy', 'Legal', 'Privacy policy', `Last updated ${updated}`)}
<section class="section" style="padding-top:16px"><div class="wrap"><div class="prose">
  <p>This policy explains how ${SITE.name} (“we”, “us”) handles information collected through katharismacleaningllc.com.</p>
  <h2>Information you give us</h2>
  <p>When you request a quote or apply for a job, we collect the details you enter, such as your name, phone number, email address, ZIP code, service preferences, message and, for job applications, your CV. We use this information only to respond to you, provide a quote, schedule services or review your application.</p>
  <h2>Online booking and payments</h2>
  <p>Online bookings are handled by our booking provider, Launch27, and card payments are processed by Stripe. Your card is tokenized by Stripe; we do not store card numbers. Those services handle your information under their own privacy policies.</p>
  <h2>Analytics</h2>
  <p>We use Google Analytics to understand how visitors use this website, for example which pages are visited and whether contact buttons are clicked. Google Analytics uses cookies and collects information such as your device, browser and approximate location. You can opt out with the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics opt-out browser add-on</a>.</p>
  <h2>Maps and embedded content</h2>
  <p>Some pages embed content from other websites, such as Google Maps and our booking form. These embeds may collect data about you as if you had visited those websites directly.</p>
  <h2>Sharing</h2>
  <p>We do not sell your personal information. We share it only with service providers that help us run our business (such as our website host, booking and payment providers) or when required by law.</p>
  <h2>Your choices</h2>
  <p>You can ask us to access, correct or delete the personal information you’ve sent us by emailing <a href="mailto:${SITE.email}">${SITE.email}</a> or calling ${SITE.phone}.</p>
  <h2>Contact</h2>
  <p>${SITE.name}, ${SITE.mailing.street}, ${SITE.mailing.city}, ${SITE.mailing.region} ${SITE.mailing.zip} · <a href="mailto:${SITE.email}">${SITE.email}</a> · ${SITE.phone}</p>
</div></div></section>`,
  },
  {
    path: '/terms/',
    title: 'Terms of Service | Katharisma Cleaning',
    description: 'Katharisma Cleaning terms of service: payment after your clean, 8-hour free cancellation, 24-hour satisfaction guarantee, pet policy and damage claims.',
    trail: [['Home', '/'], ['Terms of service', '/terms/']],
    body: `
${hero('/terms/', 'Terms of service', 'Legal', 'Terms of service', 'Version dated July 2025')}
<section class="section" style="padding-top:16px"><div class="wrap"><div class="prose">
  <div class="callout"><p><strong>In short:</strong> your card is charged only after your clean, with an emailed invoice. Cancel free up to 8 hours before, reschedule free up to 3 hours before (otherwise a $50 fee). Report any issue within 24 hours for a free re-clean of the affected areas, or a partial refund. Report any damage in writing within 48 hours. The full terms below apply.</p></div>
  ${TERMS.map((b) => b.t === 'h2' ? `<h2>${esc(b.text)}</h2>` : b.t === 'ul' ? `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : `<p>${linkify(esc(b.text))}</p>`).join('\n  ')}
  <h2>Contact</h2>
  <p>Questions about these terms? Email <a href="mailto:${SITE.supportEmail}">${SITE.supportEmail}</a> or call ${SITE.phone}.</p>
</div></div></section>`,
  },
];
