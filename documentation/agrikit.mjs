const reference = '<a href="https://state-of-agrikit.netlify.app/deck/">Agrikit reference</a>';
const checkedVersion = '21.15.3';

// The "Use in production" section. Pass no names when the public reference does not list a match.
export function inProduction(...names) {
  const body = names.length
    ? `<p>Use ${names.map(name => `<code>${name}</code>`).join(' or ')} from Agrikit. The example here explains the behavior and is not a replacement for it. Look up current props with <code>get_component</code>, or start from the ${reference}.</p>`
    : `<p>The public ${reference} does not name a matching component. Search with <code>list_components</code> before building your own, and report a gap as an Agrikit issue.</p>`;
  return ['Use in production', body, 'code'];
}

export function firstEdition(names = []) {
  const checked = names.length ? ` Component names were checked against the Agrikit ${checkedVersion} reference.` : '';
  return ['Documentation history', `<p>First edition, December 2026.${checked}</p>`, 'changelog'];
}
