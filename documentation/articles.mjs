// Each page's sections live in ./articles. A section is [heading, HTML or block name, tab].
import foundations from './articles/foundations.mjs';
import foundationsColor from './articles/foundations-color.mjs';
import foundationsTypeAndSpace from './articles/foundations-type-and-space.mjs';
import components from './articles/components.mjs';
import componentsButtons from './articles/components-buttons.mjs';
import componentsTextFields from './articles/components-text-fields.mjs';
import workflows from './articles/workflows.mjs';
import workflowsTaskReview from './articles/workflows-task-review.mjs';
import resources from './articles/resources.mjs';
import resourcesDesigners from './articles/resources-designers.mjs';
import resourcesDevelopers from './articles/resources-developers.mjs';
import resourcesContent from './articles/resources-content.mjs';
import foundationsTokens from './articles/foundations-tokens.mjs';
import foundationsAccessibility from './articles/foundations-accessibility.mjs';
import componentsSelect from './articles/components-select.mjs';
import componentsCheckboxesAndRadios from './articles/components-checkboxes-and-radios.mjs';
import componentsAlerts from './articles/components-alerts.mjs';
import componentsDialog from './articles/components-dialog.mjs';
import componentsStatusChips from './articles/components-status-chips.mjs';
import componentsCards from './articles/components-cards.mjs';
import componentsFormWithRecovery from './articles/components-form-with-recovery.mjs';

export const articles = {
  '/foundations/': foundations,
  '/foundations/color/': foundationsColor,
  '/foundations/type-and-space/': foundationsTypeAndSpace,
  '/components/': components,
  '/components/buttons/': componentsButtons,
  '/components/text-fields/': componentsTextFields,
  '/workflows/': workflows,
  '/workflows/task-review/': workflowsTaskReview,
  '/resources/': resources,
  '/resources/designers/': resourcesDesigners,
  '/resources/developers/': resourcesDevelopers,
  '/resources/content/': resourcesContent,
  '/foundations/tokens/': foundationsTokens,
  '/foundations/accessibility/': foundationsAccessibility,
  '/components/select/': componentsSelect,
  '/components/checkboxes-and-radios/': componentsCheckboxesAndRadios,
  '/components/alerts/': componentsAlerts,
  '/components/dialog/': componentsDialog,
  '/components/status-chips/': componentsStatusChips,
  '/components/cards/': componentsCards,
  '/components/form-with-recovery/': componentsFormWithRecovery
};
