export const name = 'text-field';

export const intro = 'Check an empty name to see the error, then enter a name and check again.';

export const markup = `<form novalidate>
  <div class="field">
    <label for="workspace">Workspace name</label>
    <input id="workspace" name="workspace" required
           maxlength="60" aria-describedby="name-hint">
    <p id="name-hint">Use a name your team will recognize.</p>
  </div>
  <button class="button" type="submit">Check name</button>
  <p role="status" id="field-status"></p>
</form>`;

export function init(root) {
  const form = root.querySelector('form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const input = form.elements.workspace;
    const valid = Boolean(input.value.trim());
    input.setAttribute('aria-invalid', String(!valid));
    input.setAttribute('aria-describedby', valid ? 'name-hint' : 'name-hint field-status');
    form.querySelector('[role="status"]').textContent = valid
      ? 'This name is ready to use.' : 'Enter a workspace name.';
    if (!valid) input.focus();
  });
}
