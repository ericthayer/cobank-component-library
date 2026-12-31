export default [
  ['Interactive example', 'demo:text-field', 'examples'],
  ['Native markup', 'code:text-field', 'code'],
  ['Implementation contract', '<dl><dt>Label and hint</dt><dd>Connect the label with <code>for</code> and point <code>aria-describedby</code> to the hint.</dd><dt>Constraints</dt><dd>Use <code>required</code> and <code>maxlength</code> when the application has those constraints. Match those rules when validating the submitted value.</dd><dt>Error state</dt><dd>On a failed submission, set <code>aria-invalid="true"</code> and include the error message ID in <code>aria-describedby</code>. Clear the error association after a valid submission.</dd></dl><p>For product-specific imports and props, check the <a href="https://state-of-agrikit.netlify.app/deck/">Agrikit reference</a> and the package version your project uses.</p>', 'code'],
  ['Label and hint', '<p>Give the control a persistent label. Place format instructions next to the field before someone starts typing. Use a placeholder only for an optional example.</p>', 'usage'],
  ['Validation', '<p>In the example, submit an empty name, then enter a name and submit again. The error explains what to fix and the field retains its value. Validate at a meaningful point, such as submit, and show the message next to the field so it stays in context.</p>', 'usage'],
  ['Documentation history', '<p>The initial guide introduced the workspace-name example with empty and valid submission states. The tabbed edition adds explicit markup and validation contracts.</p>', 'changelog']
];
