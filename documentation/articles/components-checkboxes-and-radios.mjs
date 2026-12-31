import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Choose several', 'demo:checkbox-group', 'examples'],
  ['Choose one', 'demo:radio-group', 'examples'],
  ['Checkbox markup', 'code:checkbox-group', 'code'],
  ['Radio markup', 'code:radio-group', 'code'],
  ['Reuse the example', 'module:checkbox-group', 'code'],
  ['Implementation contract', '<dl><dt>Group label</dt><dd>Wrap the choices in a <code>fieldset</code> and ask the question in its <code>legend</code>.</dd><dt>Mixed state</dt><dd>Set the <code>indeterminate</code> property in script. It has no HTML attribute, and it changes only how the box is shown and announced.</dd><dt>Group error</dt><dd>Set <code>aria-invalid</code> on the group that has <code>role="radiogroup"</code>, and connect the message with <code>aria-describedby</code>.</dd></dl>', 'code'],
  inProduction(),
  ['When to use each', '<p>Use checkboxes when someone can pick any number, including none. Use radios when exactly one answer is needed. For more than about five single-choice options, use a <a href="/components/select/">select</a>.</p>', 'usage'],
  ['Write the choices', '<p>Word each checkbox so that checking it means yes. If none of the radio answers may fit, add “None of these”, because a radio cannot be cleared once it is selected.</p>', 'usage'],
  ['Keyboard', '<p>Tab reaches each checkbox and Space toggles it. A radio group is one tab stop, and the arrow keys move and select within it. The whole label is clickable, which gives a larger target than the control alone.</p>', 'usage'],
  firstEdition()
];
