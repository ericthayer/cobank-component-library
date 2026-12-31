export const name = 'checkbox-group';

export const intro = 'Select one document to see the mixed state, then use Select all.';

export const markup = `<fieldset class="choice-group">
  <legend>Documents to include</legend>
  <label class="choice"><input type="checkbox" data-select-all> Select all</label>
  <label class="choice choice--child"><input type="checkbox" name="documents" value="balance-sheet"> Balance sheet</label>
  <label class="choice choice--child"><input type="checkbox" name="documents" value="income-statement"> Income statement</label>
  <label class="choice choice--child"><input type="checkbox" name="documents" value="insurance"> Proof of insurance</label>
</fieldset>`;

export function init(root) {
  const all = root.querySelector('[data-select-all]');
  const items = [...root.querySelectorAll('[name="documents"]')];
  root.addEventListener('change', event => {
    if (event.target === all) items.forEach(item => { item.checked = all.checked; });
    const count = items.filter(item => item.checked).length;
    all.checked = count === items.length;
    all.indeterminate = count > 0 && count < items.length;
  });
}
