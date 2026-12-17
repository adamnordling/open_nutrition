import type { Plugin } from 'vite';
import { minify } from 'html-minifier-terser';

export function inlineMainCssAndMinifyPlugin(): Plugin {
    return {
        name: 'inline-main-css-and-minify',
        apply: 'build',
        enforce: 'post',
        async transformIndexHtml(html, ctx): Promise<string> {
            let processed = html;
            const bundle = ctx.bundle;

            if (bundle && ctx.path.endsWith('index.html')) {
                const linkRegex = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+\.css)["'][^>]*>/gi;

                for (const [fullTag, href = ''] of processed.matchAll(linkRegex)) {
                    const key = href.replace(/^\/+/, '');
                    const asset = bundle[key];
                    if (asset?.type === 'asset') {
                        const cssText =
                            typeof asset.source === 'string' ? asset.source : new TextDecoder().decode(asset.source);
                        // A function, because $ in the CSS would otherwise be read as a replacement pattern
                        processed = processed.replace(fullTag, () => `<style>${cssText}</style>`);
                        Reflect.deleteProperty(bundle, key);
                    }
                }
            }

            return await minify(processed, {
                collapseWhitespace: true,
                removeComments: true,
                removeRedundantAttributes: true,
                useShortDoctype: true,
                minifyCSS: true
            });
        }
    };
}
