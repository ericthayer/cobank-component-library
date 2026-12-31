import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Document statuses', 'demo:status-chips', 'examples'],
  ['Markup', 'code:status-chips', 'code'],
  ['Reuse the example', 'module:status-chips', 'code'],
  inProduction('CbChip'),
  ['When to use it', '<p>Use a chip for the current state of one item in a list, table or card. A chip is not a button. If selecting it does something, use a <a href="/components/buttons/">button</a> or a link.</p>', 'usage'],
  ['Name the status', '<p>Use one or two words that a member would say. “Received” and “In review” are separate facts, so give them separate names. Use the same word for the same state on every screen.</p>', 'usage'],
  ['Color', '<p>Color supports the word and never replaces it. Check the list in grayscale. If two states look alike, their words and icons must still tell them apart.</p>', 'usage'],
  firstEdition(['CbChip'])
];
