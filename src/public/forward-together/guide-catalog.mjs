// One route catalog for navigation, search and static page generation. Pages with a group are listed under it.
export const guidePages = [
  { href: '/foundations/', title: 'Foundations', description: 'Use color, type and space to give every member task a clear hierarchy.', keywords: 'tokens palette layout typography spacing' },
  { href: '/foundations/color/', title: 'Color and contrast', description: 'Choose a surface, a foreground and an accent that work together.', keywords: 'palette tokens contrast midnight evergreen growth cloud' },
  { href: '/foundations/type-and-space/', title: 'Type and space', description: 'Set a reading order that holds up from a narrow form to a wide workspace.', keywords: 'typography grid spacing responsive layout breakpoints' },
  { href: '/foundations/tokens/', title: 'Design tokens', description: 'Use shared names for color, type, space and shape so a change reaches every page.', keywords: 'tokens variables css custom properties color radius status' },
  { href: '/foundations/accessibility/', title: 'Accessibility', description: 'Make every task work by keyboard, at high zoom and with a screen reader.', keywords: 'wcag a11y contrast focus keyboard screen reader target size' },
  { href: '/components/', title: 'Components', description: 'Choose an interaction by the decision a member needs to make.', keywords: 'forms controls patterns component library' },
  { href: '/components/buttons/', title: 'Buttons', group: 'Actions', description: 'Name an action and make its consequence clear before someone commits.', keywords: 'button actions keyboard submit primary secondary' },
  { href: '/components/text-fields/', title: 'Text fields', group: 'Inputs', description: 'Collect a short answer with a visible label, a hint and recoverable validation.', keywords: 'input form validation error labels' },
  { href: '/components/select/', title: 'Select', group: 'Inputs', description: 'Offer one choice from a list that is too long to show in full.', keywords: 'dropdown picker options menu form' },
  { href: '/components/checkboxes-and-radios/', title: 'Checkboxes and radios', group: 'Inputs', description: 'Show every choice, and make clear whether someone can pick one or several.', keywords: 'checkbox radio group choice option form' },
  { href: '/components/alerts/', title: 'Alerts', group: 'Feedback', description: 'Say what happened, whether it needs attention and what to do next.', keywords: 'message notification error warning success banner status' },
  { href: '/components/dialog/', title: 'Dialog', group: 'Feedback', description: 'Pause the task for one decision that cannot wait.', keywords: 'modal confirm popup overlay destructive' },
  { href: '/components/status-chips/', title: 'Status chips', group: 'Data', description: 'Label where an item stands with a word and an icon.', keywords: 'badge tag label state' },
  { href: '/components/cards/', title: 'Cards', group: 'Data', description: 'Group the facts and the single destination that belong to one item.', keywords: 'tile summary panel loading skeleton' },
  { href: '/components/form-with-recovery/', title: 'Form with recovery', group: 'Patterns', description: 'Help someone correct a mistake or a failed send without losing their answers.', keywords: 'pattern validation error summary retry form' },
  { href: '/workflows/', title: 'Workflows', description: 'Bring design, engineering and content into the same member task.', keywords: 'collaboration delivery communication outcome' },
  { href: '/workflows/task-review/', title: 'Run a task review', description: 'Walk one member journey from its first instruction to its confirmation.', keywords: 'research testing accessibility review acceptance handoff' },
  { href: '/resources/', title: 'Field guides', description: 'Find a starting point for the work you do and the people you work with.', keywords: 'resources get started craft discipline guides documentation' },
  { href: '/resources/designers/', title: 'For designers', description: 'Map the member task, choose a pattern and specify the difficult states.', keywords: 'figma design prototype checklist' },
  { href: '/resources/developers/', title: 'For developers', description: 'Connect the interaction to a library contract and verify it in a browser.', keywords: 'develop react agrikit api engineering install' },
  { href: '/resources/content/', title: 'For content creators', description: 'Write the labels, instructions and feedback that carry a task to completion.', keywords: 'voice tone writing content error messages' }
];
