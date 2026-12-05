import { SITE } from '../site.mjs';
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
    description: 'Terms for booking cleaning services with Katharisma Cleaning, including payment, changes, cancellations and our satisfaction guarantee.',
    trail: [['Home', '/'], ['Terms of service', '/terms/']],
    body: `
${hero('/terms/', 'Terms of service', 'Legal', 'Terms of service', `Last updated ${updated}`)}
<section class="section" style="padding-top:16px"><div class="wrap"><div class="prose">
  <p>These terms summarize the policies that apply when you book a cleaning with ${SITE.name}.</p>
  <h2>Booking and pricing</h2>
  <p>Residential prices are based on the number of bedrooms and bathrooms and any extras selected, and are shown in the online booking form before you confirm. Office and commercial cleaning is quoted individually.</p>
  <h2>Payment</h2>
  <p>A valid credit or debit card is required to book. Your card is tokenized by Stripe and charged after your cleaning is completed.</p>
  <h2>Changes and cancellations</h2>
  <p>Changes to your package or appointment time can be made up to 24 hours before your booking. Late cancellations incur a fee.</p>
  <h2>Access and preparation</h2>
  <p>Please arrange access to the property (a key, access code or someone at home) and keep power and water on during the cleaning. See <a href="/preparing-for-the-cleaning/">preparing for your cleaning</a> for tips.</p>
  <h2>Satisfaction guarantee</h2>
  <p>If you’re not satisfied, let us know and we’ll re-clean within 24 hours. If you’re still not satisfied after the re-clean, we’ll refund your money.</p>
  <h2>Contact</h2>
  <p>Questions about these terms? Email <a href="mailto:${SITE.email}">${SITE.email}</a> or call ${SITE.phone}.</p>
</div></div></section>`,
  },
];
