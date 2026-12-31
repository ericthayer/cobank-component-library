import { icons } from './icons.mjs';

export const name = 'card-summary';

export const markup = `<div class="card-list"><div class="card-grid">
  <article class="card">
    <h3>Operating loan</h3>
    <p class="card-text">Renewal request sent March 3.</p>
    <span class="status-chip">${icons.info}In review</span>
  </article>
  <article class="card">
    <h3>Equipment loan</h3>
    <p class="card-text">All documents are in.</p>
    <span class="status-chip status-chip--success">${icons.success}Received</span>
  </article>
</div></div>`;
