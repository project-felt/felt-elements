import { pfeTestRunnerConfig } from '@patternfly/pfe-tools/test/config.js';

export default pfeTestRunnerConfig({
  files: ['test/**/*.spec.ts'],
  tsconfig: 'tsconfig.json',
});
