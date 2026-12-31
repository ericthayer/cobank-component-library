import { icons } from './icons.mjs';
import { setError } from './validation.mjs';

export const name = 'form-recovery';

export const intro = 'Send the empty form, fix each field, then send again. The first complete attempt fails so you can check that your answers stay.';

export const markup = `<form novalidate aria-labelledby="contact-heading">
  <div data-live tabindex="-1"></div>
  <h3 id="contact-heading" class="form-heading">Add a contact</h3>
  <div class="field">
    <label for="contact-name">Full name</label>
    <input id="contact-name" name="contact-name" autocomplete="off" required>
    <p id="contact-name-error" class="field-error" hidden></p>
  </div>
  <div class="field">
    <label for="contact-email">Email address</label>
    <input id="contact-email" name="contact-email" type="email" autocomplete="off" required aria-describedby="contact-email-hint">
    <p id="contact-email-hint">We send document requests here.</p>
    <p id="contact-email-error" class="field-error" hidden></p>
  </div>
  <div class="field">
    <label for="contact-role">Role</label>
    <select id="contact-role" name="contact-role" required>
      <option value="">Select a role</option>
      <option>Owner</option>
      <option>Manager</option>
      <option>Bookkeeper</option>
    </select>
    <p id="contact-role-error" class="field-error" hidden></p>
  </div>
  <button class="button" type="submit">Add contact</button>
</form>`;

const messages = {
  'contact-name': () => 'Enter the contact’s full name.',
  'contact-email': control => control.validity.valueMissing
    ? 'Enter an email address.' : 'Enter an email address in the format name@example.com.',
  'contact-role': () => 'Select a role.'
};

const problem = control => control.validity.valid && control.value.trim() ? '' : messages[control.id](control);

const alert = (kind, title, body) => `<div class="alert alert--${kind}">
  ${icons[kind]}
  <div><strong>${title}</strong>${body}</div>
</div>`;

export function init(root) {
  const form = root.querySelector('form');
  const live = root.querySelector('[data-live]');
  const controls = [...form.querySelectorAll('input, select')];
  let attempts = 0;

  function announce(content) {
    live.innerHTML = content;
    live.focus();
  }

  form.addEventListener('input', event => {
    if (event.target.getAttribute('aria-invalid') === 'true' && !problem(event.target)) setError(event.target, '');
  });

  live.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    event.preventDefault();
    form.querySelector(link.hash).focus();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const errors = controls.map(control => [control, problem(control)]);
    errors.forEach(([control, message]) => setError(control, message));
    const invalid = errors.filter(([, message]) => message);
    if (invalid.length) {
      const list = invalid.map(([control, message]) => `<li><a href="#${control.id}">${message}</a></li>`).join('');
      announce(alert('error', `Fix ${invalid.length} ${invalid.length === 1 ? 'answer' : 'answers'} to continue`, `<ul>${list}</ul>`));
      return;
    }
    attempts += 1;
    if (attempts === 1) {
      announce(alert('error', 'We couldn’t add the contact', '<p class="alert-text">Your answers are still here. Try again.</p>'));
      return;
    }
    announce(alert('success', 'Contact added', '<p class="alert-text">They will receive the next document request.</p>'));
    form.reset();
    attempts = 0;
  });
}
