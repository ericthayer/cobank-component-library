import * as alertMessages from './alert-messages.mjs';
import * as alertRetry from './alert-retry.mjs';
import * as buttonDisabled from './button-disabled.mjs';
import * as buttonDraft from './button-draft.mjs';
import * as buttonEmphasis from './button-emphasis.mjs';
import * as cardLink from './card-link.mjs';
import * as cardLoading from './card-loading.mjs';
import * as cardSummary from './card-summary.mjs';
import * as checkboxGroup from './checkbox-group.mjs';
import * as dialogConfirm from './dialog-confirm.mjs';
import * as formRecovery from './form-recovery.mjs';
import * as radioGroup from './radio-group.mjs';
import * as selectDisabled from './select-disabled.mjs';
import * as selectField from './select-field.mjs';
import * as statusChips from './status-chips.mjs';
import * as textField from './text-field.mjs';

// One registry for the page renderer and the browser.
export const examples = new Map([
  alertMessages, alertRetry, buttonDisabled, buttonDraft, buttonEmphasis, cardLink, cardLoading, cardSummary,
  checkboxGroup, dialogConfirm, formRecovery, radioGroup, selectDisabled, selectField, statusChips, textField
].map(example => [example.name, example]));

export function initExamples(root) {
  for (const element of root.querySelectorAll('[data-example]')) {
    examples.get(element.dataset.example)?.init?.(element);
  }
}
