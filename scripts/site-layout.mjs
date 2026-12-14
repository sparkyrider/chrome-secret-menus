export const base = '/chrome-secret-menus/';
export const origin = 'https://sparkyrider.github.io';
export const author = 'sparkyrider';
export const github = 'https://github.com/' + author;
export const repo = github + '/chrome-secret-menus';
export const name = 'Chrome Secret Menus';
export const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;')
  .replaceAll('>','&gt;').replaceAll('"','&quot;');

const sections = [
  ['', 'Master list'], ['releases/', 'Releases'], ['urls/', 'URL history'],
  ['guides/', 'Guides'], ['screenshots/', 'Screenshots'], ['about/', 'About'],
];

const starIcon = `<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
  <path d="m12 1.8 3.1 6.4 7.1 1-5.1 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5.1-5 7.1-1Z" stroke="currentColor" stroke-linejoin="round"/>
</svg>`;
const starBadge = 'https://img.shields.io/github/stars/sparkyrider/chrome-secret-menus';
const starButton = `<a class="star-button" href="${repo}">${starIcon}Star on GitHub<img
  src="${starBadge}?style=flat-square&amp;label=&amp;color=132c50" height="24" alt=""></a>`;

export function route(file) {
  if (file === 'README.md') return base;
  if (file === 'docs/README.md') return base + 'releases/';
  return base + file.replace(/^docs\//, '').replace(/README\.md$/, '').replace(/\.md$/, '/')
    .replace(/^CONTRIBUTING\//, 'contributing/');
}

export function layout({file, heading, title, summary, contents, toc, intro, indexable}) {
  const path = route(file);
  const home = path === base;
  const guide = /^docs\/(guides|urls)\/(?!README\.md$)/.test(file);
  const comparison = file === 'docs/screenshots/visual-changes.md';
  const closing = guide || comparison ? `<div class="star-invite">
    <span>${comparison ? 'Found these comparisons useful?' : 'Found this guide useful?'}</span>
    ${starButton}</div>` : '';
  // The About article already links to the project. Keep one invitation per page end.
  const footerStar = closing || file === 'docs/about.md' ? '' :
    `<a class="star-link" href="${repo}">${starIcon}Star on GitHub</a>`;
  const canonical = origin + path;
  const verification = process.env.GOOGLE_SITE_VERIFICATION;
  const googleTag = home && verification ? `<meta name="google-site-verification" content="${escape(verification)}">` : '';
  const source = repo + '/blob/main/' + file;
  const titleTag = escape(home ? title : title + ' | ' + name);
  const schema = {
    '@context': 'https://schema.org', '@type': home ? 'CollectionPage' : 'WebPage',
    url: canonical, name: title, description: summary,
    author: {'@type':'Person', name:author, url:github},
    isPartOf: {'@type':'WebSite', name, url:origin + base}, isBasedOn:source,
  };
  const nav = sections.map(([slug,label]) => {
    const here = slug ? path.startsWith(base + slug) : home;
    return `<a href="${base + slug}"${here ? ' aria-current="page"' : ''}>${label}</a>`;
  }).join('');
  const byline = `<div class="credit">Created and maintained by <a rel="author" href="${github}">@${author}</a></div>`;
  const index = toc.map(({id,label}) => `<a href="#${id}">${escape(label)}</a>`).join('');
  const search = `<div class="lookup" hidden>
    <label class="sr" for="lookup">Search Chrome menus, guides and releases</label>
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
    <input type="search" role="combobox" id="lookup" autocomplete="off" aria-autocomplete="list" aria-controls="matches" aria-expanded="false" data-index="${base}search.json" placeholder="Search URLs, guides and versions">
    <kbd aria-hidden="true">/</kbd>
    <div hidden id="matches" role="listbox" aria-label="Search results"></div>
    <span id="search-status" role="status" class="sr"></span></div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titleTag}</title>
<meta name="description" content="${escape(summary)}">
<meta name="author" content="${author}">${googleTag}
<meta name="robots" content="${indexable ? 'index,follow,max-image-preview:large' : 'noindex,follow'}">
<link rel="canonical" href="${canonical}">
<link rel="author" href="${github}">
<meta property="og:title" content="${titleTag}">
<meta property="og:description" content="${escape(summary)}">
<meta property="og:url" content="${canonical}">
<meta property="og:site_name" content="${name}">
<meta property="og:type" content="website">
<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>
<link rel="icon" href="${base}mark.svg">
<link rel="preload" href="${base}dm-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}guide.css">
<script defer src="${base}search.js"></script>
</head>
<body class="${home ? 'home' : 'detail'}" id="top">
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap mast">
  <a class="brand" href="${base}"><img width="37" height="37" src="${base}mark.svg" alt="">${name}</a>
  <nav aria-label="Main">${nav}</nav>
  ${home ? '' : `<a class="stars" href="${repo}" aria-label="Star Chrome Secret Menus on GitHub"><img src="${starBadge}?style=social" height="20" alt="Star on GitHub"></a>`}
</div></header>
<main id="main">
  <div class="cover"><div class="wrap hero">
    <div class="lead"><h1>${heading}</h1>${home ? `<div class="project-meta">${starButton}${byline}</div>` : byline}${intro}</div>
    ${home ? '<img class="art" alt="" src="' + base + 'tabs.svg" width="420" height="256">' : ''}
    ${search}
  </div></div>
  <div class="wrap layout">
    <aside>
      <div class="tools"><a href="${source}">View source</a><a href="${repo}/issues/new">Report an issue</a></div>
      ${index ? '<nav aria-label="On this page"><strong>On this page</strong>' + index + '</nav>' : ''}
      <a class="back" href="#top">Back to top ↑</a>
    </aside>
    <article>${contents}${closing}</article>
  </div>
</main>
<footer><div class="wrap"><a href="${base}about/">About ${name}</a><span>© 2023 <a href="${github}">${author}</a></span>
<a href="${repo}/blob/main/LICENSE">MIT license</a>${footerStar}<a href="#top">Back to top ↑</a></div></footer>
</body>
</html>\n`;
}
