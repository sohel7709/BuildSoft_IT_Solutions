// Writes one real HTML file per page, so search engines and link previews see
// the content without running JavaScript. Also writes 404.html and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { COMPANY_INFO as C, FAQS, metaFor, paths, render } from '../dist-ssr/entry-server.mjs';

const template = await readFile('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const business = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: C.name,
  url: `${C.url}/`,
  image: `${C.url}/share.jpg`,
  telephone: C.phone1,
  email: C.email,
  address: { '@type': 'PostalAddress', streetAddress: C.address, addressLocality: 'Nagpur', addressRegion: 'Maharashtra', postalCode: '440025', addressCountry: 'IN' },
  areaServed: 'IN'
};
const faq = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } }))
};

const page = (path, { index = true } = {}) => {
  const m = metaFor(path);
  const url = C.url + path;
  const head = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    index ? `<link rel="canonical" href="${url}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="BuildSoft" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${C.url}/share.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    path === '/' ? json(business) + json(faq) : ''
  ].filter(Boolean).join('\n    ');
  return template
    .replace(/<title>[\s\S]*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
};

for (const path of paths) {
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page(path));
  // /portfolio and /blog are also folders, so answer at the folder address too
  if (paths.some((p) => path !== '/' && p.startsWith(`${path}/`))) {
    await mkdir(`dist${path}`, { recursive: true });
    await writeFile(`dist${path}/index.html`, page(path));
  }
}
await writeFile('dist/404.html', page('/404', { index: false }));
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${C.url}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
await rm('dist-ssr', { recursive: true });
console.log(`Prerendered ${paths.length} pages`);
