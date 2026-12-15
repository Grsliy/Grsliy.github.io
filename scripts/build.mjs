import { build } from 'esbuild';

await build({
  entryPoints: ['src/app.jsx'], bundle: true, minify: true, sourcemap: true,
  outfile: 'Asset/dist/app.js', loader: { '.jsx': 'jsx' }, jsx: 'automatic',
  target: ['es2020'], define: { 'process.env.NODE_ENV': '"production"' }
});
console.log('Built Asset/dist/app.js and app.css');
