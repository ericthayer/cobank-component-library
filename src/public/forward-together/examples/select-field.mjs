import { setError } from './validation.mjs';

export const name = 'select-field';

export const intro = 'Choose Continue without a selection to see the error, then pick a document type.';

export const markup = `<form novalidate>
  <div class="field">
    <label for="document-type">Document type</label>
    <select id="document-type" name="document-type" required aria-describedby="document-type-hint">
      <option value="">Select a type</option>
      <option>Balance sheet</option>
      <option>Income statement</option>
      <option>Proof of insurance</option>
      <option>Tax return</option>
      <option>Schedule of real estate owned and leased</option>
      <option>Certificate of organization</option>
    </select>
    <p id="document-type-hint">Choose the closest match. Your loan team can change it.</p>
    <p id="document-type-error" class="field-error" hidden></p>
  </div>
  <button class="button" type="submit">Continue</button>
  <p role="status"></p>
</form>`;

export function init(root) {
  const form = root.querySelector('form');
  const select = root.querySelector('select');
  const status = root.querySelector('[role="status"]');
  select.addEventListener('change', () => {
    if (select.value) setError(select, '');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    setError(select, select.value ? '' : 'Select a document type.');
    status.textContent = select.value ? `${select.value} selected.` : '';
    if (!select.value) select.focus();
  });
}
