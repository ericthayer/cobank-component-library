import { icons } from './icons.mjs';

export const name = 'alert-messages';

export const markup = `<div class="alert">
  ${icons.info}
  <div><strong>Your request is being reviewed</strong>
  <p class="alert-text">You do not need to do anything right now.</p></div>
</div>
<div class="alert alert--success">
  ${icons.success}
  <div><strong>Document received</strong>
  <p class="alert-text">Your loan team will review it. You can close this page.</p></div>
</div>
<div class="alert alert--warning">
  ${icons.warning}
  <div><strong>Proof of insurance is due Friday</strong>
  <p class="alert-text">Send it by then to keep your request on schedule.</p></div>
</div>
<div class="alert alert--error">
  ${icons.error}
  <div><strong>We couldn’t read this file</strong>
  <p class="alert-text">Save it as a PDF and send it again.</p></div>
</div>`;
