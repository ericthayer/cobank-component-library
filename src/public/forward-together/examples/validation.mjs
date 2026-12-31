// Shows or clears the message in #<id>-error and connects it to the control.
export function setError(control, message) {
  const root = control.getRootNode();
  const error = root.getElementById(`${control.id}-error`);
  const hint = root.getElementById(`${control.id}-hint`);
  error.textContent = message;
  error.hidden = !message;
  control.setAttribute('aria-invalid', String(Boolean(message)));
  const descriptions = [hint?.id, message && error.id].filter(Boolean);
  if (descriptions.length) control.setAttribute('aria-describedby', descriptions.join(' '));
  else control.removeAttribute('aria-describedby');
}
