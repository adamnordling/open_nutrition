import { defineConfig } from 'vite';
import { groceryProxyPlugin } from './plugins/groceryProxy.ts';
import { inlineMainCssAndMinifyPlugin } from './plugins/inlineCss.ts';

export default defineConfig({
    base: '/',
    root: './',
    publicDir: 'public',
    plugins: [groceryProxyPlugin(), inlineMainCssAndMinifyPlugin()],
    build: {
        outDir: 'dist',
        emptyOutDir: true,
        target: 'es2022',
        cssCodeSplit: true
    }
});
