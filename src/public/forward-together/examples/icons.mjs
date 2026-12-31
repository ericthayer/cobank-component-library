const icon = paths => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;

export const icons = {
  info: icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7v.5"/>'),
  success: icon('<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.7 2.7L16 9.5"/>'),
  warning: icon('<path d="M12 3.5 22 20.5H2zM12 10v5M12 17.5v.5"/>'),
  error: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/>'),
  clock: icon('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>')
};
