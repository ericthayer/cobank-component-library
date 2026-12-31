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
  '/resources/content/': resourcesContent
};
