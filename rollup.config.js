import { defineConfig } from 'rollup';
import { terser } from 'rollup-plugin-terser';

export default defineConfig({
  input: 'src/index.js',
  output: {
    file: 'es/vite-plugin-replace-alias.min.js',
    format: 'es',
  },
  plugins: [
    terser(),
  ],
});
