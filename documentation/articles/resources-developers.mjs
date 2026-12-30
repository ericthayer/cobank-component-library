export default [
  ['Check the contract', '<p>Confirm which Agrikit version the product has installed. Check its documented entry points, supported states and peer dependencies before adding a component. Use the engineering reference to find the current library guidance.</p><a class="reference-link" href="https://state-of-agrikit.netlify.app/deck/">Open the Agrikit engineering reference ↗</a>'],
  ['Build a thin slice', '<p>Wire one <a href="/components/text-fields/">labeled field</a> to a <a href="/components/buttons/">submit action</a>. Model the pending, success and failure states. Keep the entered value available for a retry and prevent duplicate submissions while a request is in flight.</p>'],
  ['Verify the interaction', '<ul><li>Complete the task using only the keyboard.</li><li>Test with a narrow viewport and a long member-entered name.</li><li>Simulate a failed request and retry. Verify which state the member sees after returning to the page.</li></ul>']
];
