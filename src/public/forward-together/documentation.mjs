import './system-search.js';
import { initExamples } from './examples/index.mjs';
import { initTokenCopy } from './token-copy.mjs';

const search = document.querySelector('system-search');
document.querySelector('[data-search]').addEventListener('click', () => search.show());
document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    if (!search.dialog.open) search.show();
  }
});
initExamples(document);
initTokenCopy(document);
