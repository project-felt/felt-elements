import { pfeTestRunnerConfig } from '@patternfly/pfe-tools/test/config.js';

export default pfeTestRunnerConfig({
  files: ['elements/**/*.spec.ts'],
  tsconfig: 'tsconfig.settings.json',
});
