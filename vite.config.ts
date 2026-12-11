import { defineConfig } from 'vite';
import manifest from './manifest.json';

// Only `vite build --mode development` can reach the testnet; every other build stores on mainnet
export default defineConfig(({ mode }) => {
  const dev = mode === 'development';
  return {
    publicDir: false,
    oxc: { jsx: { runtime: 'classic' } },
    define: { __VAULT_NETWORK__: JSON.stringify(dev ? 'calibration' : 'mainnet') },
    build: {
      outDir: dev ? 'dist-dev' : 'dist',
      lib: { entry: 'src/index.tsx', formats: ['es'], fileName: () => 'plugin.js' },
      rolldownOptions: { output: { codeSplitting: false } },
    },
    plugins: [{
      name: 'page-contract',
      enforce: 'pre',
      resolveId(id) {
        if (/^react(?:-dom)?(?:\/|$)/.test(id) || id === '@buzz/author' || id === '@deepseek-ai/cordis' || id.startsWith('@deepseek-ai/cordis/')) {
          throw new Error('Host capabilities are supplied by Buzz; use type-only imports');
        }
      },
      generateBundle(_options, bundle) {
        const outputs = Object.values(bundle);
        const page = outputs[0];
        if (outputs.length !== 1 || page?.type !== 'chunk' || page.imports.length) {
          throw new Error('Page API v1 requires one self-contained JS module, without separate assets');
        }
        if (!page.exports.includes('apply')) throw new Error('Export apply(ctx)');
        if (!dev && /calibration/i.test(page.code)) throw new Error('A mainnet build must not mention the testnet');
        const name = dev ? `${manifest.name} (calibration dev build)` : manifest.name;
        this.emitFile({ type: 'asset', fileName: 'manifest.json', source: JSON.stringify({ ...manifest, name }, null, 2) });
      },
    }],
  };
});
