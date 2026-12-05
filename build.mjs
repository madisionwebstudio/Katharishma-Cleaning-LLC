// Static site build. Zero dependencies: `node build.mjs` writes ./dist
// Every page lives in src/pages/*.mjs; shared data in src/site.mjs.
import { mkdirSync, writeFileSync, cpSync, rmSync, readFileSync, copyFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { SITE } from './src/site.mjs';
import { layout } from './src/layout.mjs';
import home from './src/pages/home.mjs';
import services from './src/pages/services.mjs';
import info from './src/pages/info.mjs';
import blog from './src/pages/blog.mjs';
import legal from './src/pages/legal.mjs';

const OUT = 'dist';
const pages = [...home, ...services, ...info, ...blog, ...legal];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync('src/assets', join(OUT, 'assets'), { recursive: true });
copyFileSync('src/assets/favicon.ico', join(OUT, 'favicon.ico'));

// Cache-busting version from asset contents.
const v = createHash('sha1')
  .update(readFileSync('src/assets/css/site.css'))
  .update(readFileSync('src/assets/js/site.js'))
  .digest('hex').slice(0, 8);

// Duplicate-check titles, descriptions and paths so SEO metadata stays unique.
const seen = { path: new Set(), title: new Set(), description: new Set() };
for (const p of pages) {
  for (const k of Object.keys(seen)) {
    if (seen[k].has(p[k])) throw new Error(`Duplicate ${k}: ${p[k]}`);
    seen[k].add(p[k]);
  }
  if (!p.noindex && p.title.length > 65) console.warn(`! long title (${p.title.length}): ${p.title}`);
  if (!p.noindex && (p.description.length > 165 || p.description.length < 70)) console.warn(`! description length ${p.description.length}: ${p.path}`);
}

for (const p of pages) {
  const file = p.path.endsWith('.html') ? join(OUT, p.path) : join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(p, v));
}

// XML sitemap: indexable pages only.
const today = new Date().toISOString().slice(0, 10);
const prio = (path) => (path === '/' ? '1.0' : /cleaning\/$/.test(path) && !path.includes('preparing') ? '0.9' : path === '/contact/' || path === '/booking-page/' ? '0.8' : '0.6');
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter((p) => !p.noindex && p.sitemap !== false).map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${today}</lastmod><priority>${prio(p.path)}</priority></url>`).join('\n')}
</urlset>
`);

writeFileSync(join(OUT, 'robots.txt'), `User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);

// Host config (Netlify format; Cloudflare Pages reads the same files).
// 301s preserve equity from every legacy WordPress URL that no longer exists.
writeFileSync(join(OUT, '_redirects'), `# Force primary host
https://www.katharismacleaningllc.com/*  https://katharismacleaningllc.com/:splat  301!
http://www.katharismacleaningllc.com/*   https://katharismacleaningllc.com/:splat  301!

# Old WordPress canonical paths and archives
/services__trashed/*        /:splat                 301
/services__trashed          /#services-h            301
/services                   /#services-h            301
/services/                  /#services-h            301
/category/uncategorized/*   /blog/                  301
/category/*                 /blog/                  301
/author/*                   /blog/                  301
/feed/*                     /blog/                  301
/comments/feed/*            /blog/                  301
/home-page/                 /                       301
/sitemap_index.xml          /sitemap.xml            301
/page-sitemap.xml           /sitemap.xml            301
/post-sitemap.xml           /sitemap.xml            301
/category-sitemap.xml       /sitemap.xml            301
/wp-sitemap.xml             /sitemap.xml            301
/wp-login.php               /                       301
/wp-admin/*                 /                       301
/xmlrpc.php                 /                       410
/commercial-cleaning/       /office-cleaning/       301
/about/                     /how-we-work/           301
/faq/                       /help/                  301
/careers/                   /job-application/       301
/book/                      /booking-page/          301
`);

writeFileSync(join(OUT, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains

/assets/css/*
  Cache-Control: public, max-age=31536000, immutable

/assets/js/*
  Cache-Control: public, max-age=31536000, immutable

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=2592000

/*.html
  Cache-Control: public, max-age=0, must-revalidate
`);

console.log(`Built ${pages.length} pages to ./${OUT} (assets v${v})`);
