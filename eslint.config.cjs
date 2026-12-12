const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  { ignores: ['.expo/**', '.npm-cache/**', 'android/**', 'ios/**', 'dist/**', 'coverage/**'] },
  expoConfig,
]);
