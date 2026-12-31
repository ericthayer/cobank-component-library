export const name = 'button-draft';

export const markup = `<button type="button" class="button">Save draft</button>
<p role="status">Try saving a sample draft.</p>`;

export function init(root) {
  const status = root.querySelector('[role="status"]');
  root.querySelector('button').addEventListener('click', () => {
    status.textContent = 'Draft saved for this example.';
  });
}
