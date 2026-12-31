export const name = 'dialog-confirm';

export const markup = `<button type="button" class="button button--quiet" data-open>Withdraw request</button>
<p role="status"></p>
<dialog class="dialog" id="withdraw" aria-labelledby="withdraw-title" aria-describedby="withdraw-text">
  <h2 id="withdraw-title">Withdraw this request?</h2>
  <p id="withdraw-text">Your loan team will stop reviewing it. You cannot undo this.</p>
  <form method="dialog" class="button-row">
    <button class="button button--quiet" value="keep" autofocus>Keep request</button>
    <button class="button button--danger" value="withdraw">Withdraw request</button>
  </form>
</dialog>`;

export function init(root) {
  const dialog = root.querySelector('dialog');
  const status = root.querySelector('[role="status"]');
  root.querySelector('[data-open]').addEventListener('click', () => dialog.showModal());
  dialog.addEventListener('close', () => {
    status.textContent = dialog.returnValue === 'withdraw' ? 'Request withdrawn.' : 'Request kept.';
    dialog.returnValue = '';
  });
}
