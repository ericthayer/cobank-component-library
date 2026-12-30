import * as buttonDraft from './button-draft.mjs';
import * as buttonDisabled from './button-disabled.mjs';
import * as textField from './text-field.mjs';

// One registry for the page renderer and the browser.
export const examples = new Map([buttonDraft, buttonDisabled, textField].map(example => [example.name, example]));

export function initExamples(root) {
  for (const element of root.querySelectorAll('[data-example]')) {
    examples.get(element.dataset.example)?.init?.(element);
  }
}
