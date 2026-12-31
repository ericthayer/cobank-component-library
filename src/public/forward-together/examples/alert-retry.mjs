import { icons } from './icons.mjs';

export const name = 'alert-retry';

export const intro = 'Send the document. The first attempt fails so you can try the recovery.';

export const markup = `<div data-live></div>
<button type="button" class="button">Send document</button>`;

const failed = `<div class="alert alert--error" role="alert">
  ${icons.error}
  <div><strong>We couldn’t send the file</strong>
  <p class="alert-text">Check your connection, then send it again. Your file is still attached.</p></div>
</div>`;

const received = `<div class="alert alert--success" role="status">
  ${icons.success}
  <div><strong>Document received</strong>
  <p class="alert-text">Your loan team will review it.</p></div>
</div>`;

export function init(root) {
  const live = root.querySelector('[data-live]');
  const button = root.querySelector('button');
  let attempts = 0;
  button.addEventListener('click', () => {
    attempts += 1;
    live.innerHTML = attempts % 2 ? failed : received;
    button.textContent = attempts % 2 ? 'Send again' : 'Send document';
  });
}
