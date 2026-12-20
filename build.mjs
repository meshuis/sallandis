// Writes the four language pages, 404, sitemap and robots to docs/. Run: node build.mjs (no dependencies)
import fs from 'node:fs';
import { languages } from './src/texts.mjs';

const site = 'https://www.sallandis.nl';
const version = 1; // raise when site.css, the logo or an icon changes
const all = Object.entries(languages);
const year = new Date().getFullYear();

const head = (title, extra = '') => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<title>${title}</title>
${extra}<link rel="icon" href="/assets/mark.svg?v=${version}" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${version}">`;

const logo = `<img src="/assets/logo.png?v=${version}" alt="Sallandis IT Services" width="1595" height="600">`;

const page = (code, t) => `<!DOCTYPE html>
<html lang="${code}">
<head>
${head(t.title, `<meta name="description" content="${t.description}">
<link rel="canonical" href="${site}${t.path}">
${all.map(([c, l]) => `<link rel="alternate" hreflang="${c}" href="${site}${l.path}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${site}/en/">
<meta property="og:type" content="website">
<meta property="og:title" content="${t.title}">
<meta property="og:description" content="${t.description}">
<meta property="og:url" content="${site}${t.path}">
<meta property="og:image" content="${site}/assets/og-image.png?v=${version}">
<meta property="og:locale" content="${t.locale}">
<meta name="theme-color" content="#b4d455">
`)}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="hero">
  <nav class="languages" aria-label="${t.langLabel}">
    ${all.map(([c, l]) => `<a href="${l.path}" lang="${c}" hreflang="${c}"${c === code ? ' aria-current="page"' : ''}>${l.name}</a>`).join('\n    ')}
  </nav>
  <div class="wrap">
    <h1>${logo}</h1>
    <p class="lead">${t.lead}</p>
    <a class="button" href="#contact">${t.cta}</a>
  </div>
</header>
<main id="main">
  <section class="wrap services">
    <h2>${t.servicesTitle}</h2>
    <dl>
${t.services.map(([name, text]) => `      <div><dt>${name}</dt><dd>${text}</dd></div>`).join('\n')}
    </dl>
  </section>
  <section class="product">
    <div class="wrap">
      <h2>${t.productTitle}</h2>
      <p>${t.productText}</p>
      <a href="${t.productUrl}">${t.productLink}</a>
    </div>
  </section>
  <section class="contact" id="contact">
    <div class="wrap">
      <div>
        <h2>${t.contactTitle}</h2>
        <p class="mail"><a href="mailto:info@sallandis.nl">info@sallandis.nl</a></p>
        <p>Marcel Eshuis, ${t.role}</p>
      </div>
      <address>Sallandis B.V.<br>Brandweg 2<br>8105 SG Luttenberg<br>${t.country}</address>
    </div>
  </section>
</main>
<footer>
  <div class="wrap">
    <span>© ${year} Sallandis B.V.</span>
    <span>${t.kvk} 84572051</span>
    <span>${t.cookies}</span>
  </div>
</footer>
</body>
</html>
`;

for (const [code, t] of all) {
  fs.mkdirSync(`docs${t.path}`, { recursive: true });
  fs.writeFileSync(`docs${t.path}index.html`, page(code, t));
}

fs.writeFileSync('docs/404.html', `<!DOCTYPE html>
<html lang="nl">
<head>
${head('Pagina niet gevonden | Sallandis', '<meta name="robots" content="noindex">\n')}
</head>
<body>
<main class="hero"><div class="wrap">
  <h1>${logo}</h1>
  <p class="lead">Deze pagina bestaat niet. <span lang="en">This page does not exist.</span></p>
  <a class="button" href="/">www.sallandis.nl</a>
</div></main>
</body>
</html>
`);
fs.writeFileSync('docs/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${all.map(([, l]) => `  <url><loc>${site}${l.path}</loc></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync('docs/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
fs.writeFileSync('docs/CNAME', 'www.sallandis.nl\n');
fs.writeFileSync('docs/.nojekyll', '');
