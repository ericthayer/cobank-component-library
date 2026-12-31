import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Summary', 'demo:card-summary', 'examples'],
  ['One destination', 'demo:card-link', 'examples'],
  ['Loading', 'demo:card-loading', 'examples'],
  ['Markup', 'code:card-link', 'code'],
  ['Reuse the example', 'module:card-link', 'code'],
  ['Implementation contract', '<dl><dt>Clickable card</dt><dd>Put the link in the heading and stretch its hit area over the card. Screen readers then announce a short link name instead of the whole card.</dd><dt>Layout</dt><dd>The grid responds to its container, so the same cards work in a page or a side panel.</dd><dt>Loading</dt><dd>Set <code>aria-busy="true"</code> and include text that says what is loading.</dd></dl>', 'code'],
  inProduction('CbCard', 'CbActionCard'),
  ['When to use it', '<p>Use cards when each item has a few different facts and people choose between items. When people compare the same fact across many items, use a table. A single block of text does not need a card.</p>', 'usage'],
  ['One card, one destination', '<p>Give a clickable card a single link. If it also needs actions, keep them as separate buttons and link only the title.</p>', 'usage'],
  firstEdition(['CbCard', 'CbActionCard'])
];
