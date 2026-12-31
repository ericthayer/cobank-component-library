import { readFileSync } from 'node:fs';

const source = new URL('../src/public/forward-together/tokens.css', import.meta.url);

// Reads "/* Group */" headings and "--name: value; /* Role */" lines from tokens.css.
export function readTokens(css = readFileSync(source, 'utf8')) {
  const groups = new Map();
  let group;
  for (const line of css.slice(css.indexOf('{') + 1).split('\n')) {
    const heading = /^\s*\/\* (.+) \*\/$/.exec(line);
    const token = /^\s*(--[\w-]+): (.+); \/\* (.+) \*\/$/.exec(line);
    if (heading) groups.set(heading[1], group = []);
    if (token) group.push({ name: token[1], value: token[2], role: token[3] });
  }
  return groups;
}

const isColor = value => value.startsWith('#');

function tokenRow({ name, value, role }) {
  const swatch = isColor(value) ? `<i class="token-swatch" style="--token:${value}"></i>` : '';
  return `<tr><td><code>${name}</code></td><td><span class="token-value">${swatch}<code>${value}</code></span></td><td>${role}</td>
<td><button type="button" class="token-copy" data-token="${name}">Copy<span class="visually-hidden"> ${name}</span></button></td></tr>`;
}

export function renderTokens() {
  const tables = [...readTokens()].map(([group, tokens]) => `<div class="guide-card-group"><h3 id="tokens-${group.toLowerCase()}">${group}</h3>
<table class="token-table" aria-labelledby="tokens-${group.toLowerCase()}"><thead><tr><th scope="col">Token</th><th scope="col">Value</th><th scope="col">Role</th><th scope="col">Use</th></tr></thead>
<tbody>${tokens.map(tokenRow).join('')}</tbody></table></div>`).join('');
  return `${tables}<p role="status" data-token-status></p>`;
}
