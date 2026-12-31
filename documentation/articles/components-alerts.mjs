import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Four kinds of message', 'demo:alert-messages', 'examples'],
  ['Failure and recovery', 'demo:alert-retry', 'examples'],
  ['Markup', 'code:alert-messages', 'code'],
  ['Reuse the example', 'module:alert-retry', 'code'],
  ['Implementation contract', '<dl><dt>Message present when the page loads</dt><dd>Add no live role. It is read in its place on the page.</dd><dt>Message added later</dt><dd>Use <code>role="alert"</code> for a failure that stops the task and <code>role="status"</code> for everything else.</dd><dt>Icon</dt><dd>Hide it from screen readers. The title carries the meaning.</dd></dl>', 'code'],
  inProduction('CbAlert'),
  ['When to use it', '<p>Use an alert for a message about the page or the whole task. Put a problem with one answer next to its field. For a short confirmation that needs no action, a status line near the button is enough.</p>', 'usage'],
  ['Write the message', '<p>Name what happened in the title, then the next step. “We couldn’t send the file” is specific, while “Error” is not. If nothing is needed, say so. Keep an alert visible until the problem is fixed.</p>', 'usage'],
  firstEdition(['CbAlert'])
];
