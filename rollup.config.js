import commonjs from '@rollup/plugin-commonjs';
import nodeResolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';
import serve from 'rollup-plugin-serve';

const dev = process.env.ROLLUP_WATCH;

const plugins = [
  nodeResolve(),
  commonjs(),
  typescript(),
  dev &&
    serve({
      contentBase: ['.'],
      host: '0.0.0.0',
      port: 5000,
      allowCrossOrigin: true,
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    }),
  !dev &&
    terser({
      ecma: 2021,
      module: true,
      format: { comments: false },
    }),
];

const onwarn = (warning, warn) => {
  if (warning.code === 'THIS_IS_UNDEFINED' && warning.id?.includes('/node_modules/')) {
    return;
  }
  warn(warning);
};

export default {
  input: 'src/round-media-card.ts',
  output: {
    file: 'dist/round-media-card.js',
    format: 'es',
    inlineDynamicImports: true,
  },
  plugins: plugins.filter(Boolean),
  onwarn,
};
