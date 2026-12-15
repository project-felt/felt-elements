import { pfeTestRunnerConfig } from '@patternfly/pfe-tools/test/config.js';

const baseConfig = pfeTestRunnerConfig({
  files: ['elements/**/*.spec.ts'],
  tsconfig: 'tsconfig.settings.json',
});

export default {
  ...baseConfig,
  middleware: [
    function serveTypeScriptSources(ctx, next) {
      if (!ctx.path.includes('node_modules') && ctx.path.match(/\/elements\/.*\.js$/)) {
        ctx.redirect(ctx.path.replace('.js', '.ts'));
      } else {
        return next();
      }
    },
    ...(baseConfig.middleware || []),
  ],
};
