export function initTokenCopy(root) {
  const status = root.querySelector('[data-token-status]');
  if (!status) return;
  root.addEventListener('click', async event => {
    const button = event.target.closest('[data-token]');
    if (!button) return;
    try {
      await navigator.clipboard.writeText(`var(${button.dataset.token})`);
      status.textContent = `${button.dataset.token} copied.`;
    } catch {
      status.textContent = `Copy was blocked. Use var(${button.dataset.token}).`;
    }
  });
}
