// Shared flat config (no semicolons, single quotes, absolute `src/...` imports).
const { createEslintConfig } = require('@agrippa-io/node-devkit/eslint')

module.exports = createEslintConfig()
