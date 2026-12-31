import { setError } from './validation.mjs';

export const name = 'radio-group';

export const intro = 'Choose Continue without an answer to see the group error.';

export const markup = `<form novalidate>
  <fieldset class="choice-group" id="contact" role="radiogroup" aria-required="true">
    <legend>How should we contact you?</legend>
    <label class="choice"><input type="radio" name="contact" value="email"> Email</label>
    <label class="choice"><input type="radio" name="contact" value="phone"> Phone</label>
    <label class="choice"><input type="radio" name="contact" value="mail"> Mail</label>
    <p id="contact-error" class="field-error" hidden></p>
  </fieldset>
  <button class="button" type="submit">Continue</button>
  <p role="status"></p>
</form>`;

export function init(root) {
  const form = root.querySelector('form');
  const group = root.querySelector('fieldset');
  const status = root.querySelector('[role="status"]');
  group.addEventListener('change', () => setError(group, ''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const choice = root.querySelector('input:checked');
    setError(group, choice ? '' : 'Select how we should contact you.');
    status.textContent = choice ? `We will contact you by ${choice.value}.` : '';
    if (!choice) root.querySelector('input').focus();
  });
}
