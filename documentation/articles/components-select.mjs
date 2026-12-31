import { firstEdition, inProduction } from '../agrikit.mjs';

export default [
  ['Choose from a list', 'demo:select-field', 'examples'],
  ['Unavailable', 'demo:select-disabled', 'examples'],
  ['Markup', 'code:select-field', 'code'],
  ['Reuse the example', 'module:select-field', 'code'],
  inProduction('CbSelect'),
  ['When to use it', '<p>Use a select for one choice from about six options or more. With two to five options, use <a href="/components/checkboxes-and-radios/">radios</a> so people can compare them without opening anything. For a very long list, let people type to filter it.</p>', 'usage'],
  ['Write the options', '<p>Start with a prompt such as “Select a type” that does not count as an answer. Put options in an order people can predict: alphabetical, or most common first when you have evidence. A preselected answer is easy to miss, so avoid one when a wrong choice matters.</p>', 'usage'],
  ['Keyboard', '<p>Arrow keys move through the options and typing a letter jumps to a match. Do not submit the form or load a new page when the selection changes. Wait for the button.</p>', 'usage'],
  firstEdition(['CbSelect'])
];
