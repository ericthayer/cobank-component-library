import { firstEdition } from '../agrikit.mjs';

export default [
  ['Try the pattern', 'demo:form-recovery', 'examples'],
  ['Markup', 'code:form-recovery', 'code'],
  ['Reuse the example', 'module:form-recovery', 'code'],
  ['Implementation contract', '<dl><dt>Validation</dt><dd>Check on submit. Clear a field’s error as soon as its answer is fixed, and do not add new errors while someone types.</dd><dt>Error summary</dt><dd>Move focus to the summary. Link each item to its field.</dd><dt>Failed send</dt><dd>Keep every answer, say that nothing was lost and leave the button ready for another try. In production, prevent a second send while the first is in progress.</dd></dl>', 'code'],
  ['Use in production', '<p>Build this from the Agrikit inputs, <code>CbSelect</code>, <code>CbAlert</code> and <code>CbButton</code>. The validation and recovery rules belong to your product.</p>', 'code'],
  ['The three moments', '<ol><li><strong>An answer needs fixing.</strong> The summary lists every problem and each field repeats its own message.</li><li><strong>The send fails.</strong> One alert explains it. The fields are not marked as wrong, because they are not.</li><li><strong>The send works.</strong> A confirmation says what happened and what comes next.</li></ol>', 'usage'],
  ['Built from', '<ul><li><a href="/components/text-fields/">Text fields</a></li><li><a href="/components/select/">Select</a></li><li><a href="/components/alerts/">Alerts</a></li><li><a href="/components/buttons/">Buttons</a></li></ul>', 'usage'],
  firstEdition(['CbSelect'])
];
