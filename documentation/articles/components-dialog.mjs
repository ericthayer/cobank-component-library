import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Confirm a destructive action', 'demo:dialog-confirm', 'examples'],
  ['Markup', 'code:dialog-confirm', 'code'],
  ['Reuse the example', 'module:dialog-confirm', 'code'],
  ['Implementation contract', '<dl><dt>Open and close</dt><dd>Open a native <code>dialog</code> with <code>showModal()</code>. The browser keeps focus inside, closes on Escape and returns focus to the button that opened it.</dd><dt>Name</dt><dd>Point <code>aria-labelledby</code> to the title.</dd><dt>Result</dt><dd>Read <code>returnValue</code> when the dialog closes, then clear it. Escape sets no value, so treat an empty value as “no change”.</dd></dl>', 'code'],
  inProduction(),
  ['When to use it', '<p>Use a dialog to confirm something that cannot be undone, or for one short decision the task depends on. For information alone, use an <a href="/components/alerts/">alert</a>. For a longer form, use a page. If an action can be undone, let people undo it instead of asking first.</p>', 'usage'],
  ['Write the choices', '<p>Ask the question in the title and repeat its verb on the button: “Withdraw this request?” and “Withdraw request”. Label the other button with what it keeps. Avoid “OK” and “Yes”.</p>', 'usage'],
  ['Focus', '<p>Start focus on the safe choice so that pressing Enter by habit does no harm. In a dialog that asks for input, start on the first field.</p>', 'usage'],
  firstEdition()
];
