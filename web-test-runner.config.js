import { pfeTestRunnerConfig } from '@patternfly/pfe-tools/test/config.js';
import { stat } from 'node:fs/promises';

const baseConfig = pfeTestRunnerConfig({
  files: ['elements/**/*.spec.ts'],
  tsconfig: 'tsconfig.settings.json',
});

async function sourceExists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

export default {
  ...baseConfig,
  middleware: [
    async function serveTypeScriptSources(ctx, next) {
      const sourcePath = `.${ctx.path}`.replace(/\.js$/, '.ts');

      if (!ctx.path.includes('node_modules')
          && ctx.path.endsWith('.js')
          && await sourceExists(sourcePath)) {
        ctx.redirect(ctx.path.replace(/\.js$/, '.ts'));
      } else {
        return next();
      }
    },
    ...(baseConfig.middleware || []),
  ],
};
