import { icons } from './icons.mjs';

export const name = 'status-chips';

export const markup = `<ul class="status-list">
  <li class="status-row">Balance sheet <span class="status-chip">${icons.info}In review</span></li>
  <li class="status-row">Income statement <span class="status-chip status-chip--success">${icons.success}Received</span></li>
  <li class="status-row">Proof of insurance <span class="status-chip status-chip--warning">${icons.clock}Due Friday</span></li>
  <li class="status-row">Tax return <span class="status-chip status-chip--error">${icons.error}Send again</span></li>
</ul>`;
