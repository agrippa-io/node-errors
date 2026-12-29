import { defineLibraryConfig } from '@agrippa-io/node-devkit/vitest'

// Libraries hold a 100% coverage gate: every consumer inherits their bugs.
export default defineLibraryConfig({ root: __dirname, threshold: 100 })
