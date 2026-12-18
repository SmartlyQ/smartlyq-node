import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: 'openapi.json',
  output: {
    path: 'src/generated',
    // No post-processing: the old `format: 'prettier'` never ran (prettier was not
    // installed), so the published files are the generator's raw output. Keep it that way.
    postProcess: [],
  },
  plugins: ['@hey-api/typescript'],
});
