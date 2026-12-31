import { guidePages } from '../src/public/forward-together/guide-catalog.mjs';
import { articles } from './articles.mjs';
import { renderTokens } from './tokens.mjs';
import { examples } from '../src/public/forward-together/examples/index.mjs';

const assetRoot = '/forward-together/assets/';
const hubs = guidePages.filter(page => page.href.split('/').filter(Boolean).length === 1);
const members = hub => guidePages.filter(page => page !== hub && page.href.startsWith(hub.href));
const anchorId = title => title.toLowerCase().replace(/\W+/g, '-');
const panelId = key => `guide-${key}`;
const componentTabs = [
  ['examples', 'Examples'],
  ['code', 'Code'],
  ['usage', 'Usage'],
  ['changelog', 'Changelog']
];
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const illustrations = {
  '/foundations/': 'agricultural-frontier.webp',
  '/components/': 'design-together.webp',
  '/workflows/': 'people-and-purpose.webp',
  '/resources/': 'ranching-valley-turbines.webp'
};

// Groups keep the order in which they first appear in the catalog.
function groupMembers(hub) {
  return Map.groupBy(members(hub), page => page.group ?? '');
}

function guideMenu(active) {
  const link = page => `<a href="${page.href}"${page === active ? ' aria-current="page"' : ''}>${page.title}</a>`;
  const list = pages => `<ul>${pages.map(page => `<li>${link(page)}</li>`).join('')}</ul>`;
  const section = hub => [...groupMembers(hub)].map(([group, pages]) =>
    group ? `<div class="guide-subgroup"><span>${group}</span>${list(pages)}</div>` : list(pages)).join('');
  return hubs.map(hub => `<div class="guide-group">${link(hub)}${active.href.startsWith(hub.href) ? section(hub) : ''}</div>`).join('');
}

function guideCards(pages) {
  return `<div class="guide-cards">${pages.map(child =>
    `<a href="${child.href}"><strong>${child.title}</strong><span aria-hidden="true">↗</span><p>${child.description}</p></a>`).join('')}</div>`;
}

function codeSample(code, language) {
  return `<figure class="code-sample"><figcaption>${language}</figcaption><pre tabindex="0" role="group" aria-label="${language} code"><code>${escape(code)}</code></pre></figure>`;
}

function exampleSource(code) {
  return `<details class="guide-example-source"><summary>View HTML</summary>${codeSample(code, 'HTML')}</details>`;
}

const moduleSample = name => {
  const interactive = Boolean(examples.get(name).init);
  return `import { ${interactive ? 'init, ' : ''}markup } from '/forward-together/examples/${name}.mjs';

const container = document.querySelector('#example');
container.innerHTML = markup;${interactive ? '\ninit(container);' : ''}`;
};

// Sections can name an example with one of these prefixes, such as "demo:select-field".
const exampleBlocks = {
  demo(name) {
    const { intro, markup } = examples.get(name);
    return `${intro ? `<p>${intro}</p>` : ''}<div class="guide-demo" data-example="${name}">${markup}</div>${exampleSource(markup)}`;
  },
  code: name => codeSample(examples.get(name).markup, 'HTML'),
  module: name => codeSample(moduleSample(name), 'JavaScript')
};

const blocks = {
  children: page => [...groupMembers(page)].map(([group, pages]) =>
    group ? `<div class="guide-card-group"><h3>${group}</h3>${guideCards(pages)}</div>` : guideCards(pages)).join(''),
  tokens: renderTokens,
  palette: () => `<div class="palette-grid">${[
    ['Midnight', '#102B3F'], ['Evergreen', '#126C62'], ['Growth', '#B6E96B'], ['Cloud', '#F3F7F9']
  ].map(([name, value]) => `<div><i style="background:${value}"></i><strong>${name}</strong><code>${value}</code></div>`).join('')}</div>`,
  'spacing-code': () => codeSample('.task-group {\n  display: grid;\n  gap: clamp(1rem, 2vw, 2rem);\n  max-inline-size: 65ch;\n}', 'CSS')
};

function renderBody(page, body) {
  if (blocks[body]) return blocks[body](page);
  const [, kind, name] = /^(demo|code|module):([\w-]+)$/.exec(body) ?? [];
  return kind ? exampleBlocks[kind](name) : body;
}

function renderSection(page, [title, body]) {
  const id = anchorId(title);
  return `<section class="guide-section" aria-labelledby="${id}"><h2 id="${id}">${title}</h2>${renderBody(page, body)}</section>`;
}

export function renderComponentTabs(page, sections) {
  const links = componentTabs.map(([key, title]) => `<a id="tab-${key}" href="#${panelId(key)}">${title}</a>`);
  const panels = componentTabs.map(([key, title]) => {
    const content = sections.filter(section => section[2] === key).map(section => renderSection(page, section));
    return `<div id="${panelId(key)}" aria-label="${title}">${content.join('\n')}</div>`;
  });
  return `<div class="guide-tabs" data-guide-tabs aria-label="Component documentation">${links.join('')}</div>\n${panels.join('\n')}`;
}

export function renderGuide(page) {
  const hub = hubs.find(item => page.href.startsWith(item.href));
  const sections = articles[page.href];
  const tabbed = sections.some(section => section[2]);
  const brand = `<a class="brand" href="/" aria-label="CoBank Design System home"><img class="brand-logo" src="${assetRoot}cobank-logo.svg" width="140" height="22" alt="CoBank"><span class="brand-divider"></span><span class="brand-label">Design<br>System</span></a>`;
  const menu = guideMenu(page);
  const siblingPages = [hub, ...members(hub)];
  const next = siblingPages[siblingPages.indexOf(page) + 1] ?? hubs[(hubs.indexOf(hub) + 1) % hubs.length];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${page.title} | CoBank Design System</title><meta name="description" content="${page.description}">
<link rel="icon" href="${assetRoot}favicon.svg"><link rel="stylesheet" href="/forward-together/tokens.css"><link rel="stylesheet" href="/forward-together/styles.css">
<link rel="stylesheet" href="/forward-together/documentation.css">
<link rel="stylesheet" href="/forward-together/components.css"><script type="module" src="/forward-together/documentation.mjs"></script>
${tabbed ? '<script type="module" src="/forward-together/guide-tabs.mjs"></script>' : ''}</head>
<body class="guide-page"><a class="skip-link" href="#main">Skip to content</a>
<header class="guide-header">${brand}<button class="search-trigger" data-search aria-label="Search the design system"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg>Search</button></header>
<div class="guide-shell">
<nav class="guide-sidebar" aria-label="Documentation">${menu}</nav>
<details class="guide-mobile-menu"><summary>Browse field guides</summary><nav aria-label="Documentation">${menu}</nav></details>
<main id="main" tabindex="-1">
<nav aria-label="Breadcrumb" class="guide-crumb"><a href="/">Design system</a><span aria-hidden="true">/</span>${page === hub ? hub.title : `<a href="${hub.href}">${hub.title}</a><span aria-hidden="true">/</span>${page.title}`}</nav>
<h1>${page.title}</h1><p class="guide-lead">${page.description}</p>
${page === hub ? `<img class="guide-landscape" src="${assetRoot}${illustrations[hub.href]}" alt="">` : ''}
${tabbed ? renderComponentTabs(page, sections) : sections.map(section => renderSection(page, section)).join('\n')}
<a class="next-guide" href="${next.href}"><span>Read next</span><strong>${next.title} →</strong></a>
</main>
<nav class="guide-outline" aria-label="On this page"><strong>On this page</strong>${sections.map(([title, , tab]) => `<a href="#${anchorId(title)}"${tab ? ` data-guide-outline-panel="${panelId(tab)}"` : ''}>${title}</a>`).join('')}</nav>
</div>
<footer>${brand}<div><a href="/resources/">Field guides</a><a href="/archive/bootstrap/">Bootstrap archive</a><a href="https://www.cobank.com/">CoBank.com ↗</a></div></footer>
<system-search></system-search></body></html>`;
}
