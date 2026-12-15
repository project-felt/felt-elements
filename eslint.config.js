import globals from 'globals';
import tseslint from 'typescript-eslint';
import pfe from '@patternfly/eslint-config-elements';

export default tseslint.config(
  ...pfe,
  {
    name: 'felt-elements/language-options',
    languageOptions: {
      ecmaVersion: 2025,
      globals: globals.browser,
    },
  },
  {
    name: 'felt-elements/ignores',
    ignores: ['dist', 'node_modules', '**/*.json'],
  },
  {
    name: 'felt-elements/scripts',
    files: ['scripts/**/*.js'],
    languageOptions: {
      globals: globals.node,
    },
  },
);
