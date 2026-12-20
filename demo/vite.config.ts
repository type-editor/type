import { svelte } from '@sveltejs/vite-plugin-svelte';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';
import { readdir, readFile, rename, rm, stat } from 'fs/promises';
import { createRequire } from 'module';
import { extname, resolve } from 'path';
import {defineConfig, type Plugin} from 'vite';

// The PDF.js worker is loaded at runtime from /worker/pdf.worker.min.mjs (see file-upload-item.ts).
function pdfWorker(): Plugin {
    const route = '/worker/pdf.worker.min.mjs';
    const workerPath = () => createRequire(resolve(__dirname, '../packages/menu/package.json')).resolve('pdfjs-dist/build/pdf.worker.min.mjs');
    return {
        name: 'pdfjs-worker',
        configureServer(server) {
            server.middlewares.use(route, async (_req, res) => {
                res.setHeader('Content-Type', 'text/javascript');
                res.end(await readFile(workerPath()));
            });
        },
        generateBundle: async function () {
            this.emitFile({
                type: 'asset',
                fileName: 'worker/pdf.worker.min.mjs',
                source: await readFile(workerPath()),
            });
        },
    };
}

function renameOutputHtml(from: string, to: string): Plugin {
    return {
        name: 'rename-output-html',
        closeBundle: async () => {
            const outDir = resolve(__dirname, '../website');
            await rename(resolve(outDir, from), resolve(outDir, to));
        },
    };
}

function cleanWebsite(): Plugin {
    return {
        name: 'clean-website',
        buildStart: async () => {
            const outDir = resolve(__dirname, '../website');
            const extensions = new Set(['.js', '.css', '.html', '.svg']);
            let names: Array<string>;
            try {
                names = await readdir(outDir);
            } catch {
                return; // outDir doesn't exist yet, nothing to clean
            }
            await Promise.all(
                names
                    .filter(name => extensions.has(extname(name)))
                    .map(async name => {
                        const full = resolve(outDir, name);
                        const s = await stat(full);
                        if (s.isFile()) { await rm(full, { force: true }); }
                    })
            );
            const dirs = ['plain', 'react', 'svelte', 'vue', 'worker'];
            for (const dir of dirs) {
                await rm(resolve(outDir, dir), { recursive: true, force: true });
            }
        },
    };
}


export default ({mode}) => {
    return defineConfig({
        define: {
            // Polyfill Node.js process for browser-incompatible dependencies (e.g. pdfjs-dist)
            'process.env': {},
        },
        plugins: [
            pdfWorker(),
            vue(),
            svelte(),
            react(),
            mode === 'production' && cleanWebsite(),
            mode !== 'development' && renameOutputHtml('index-web.html', 'index.html'),
        ],
        build: {
            outDir: mode === 'development' ? 'dist' : '../website',
            assetsDir: '',
            emptyOutDir: mode === 'development',
            minify: 'oxc',
            rolldownOptions: {
                input: {
                    main: mode === 'development' ? 'index.html' : 'index-web.html',
                    plain: 'plain/index.html',
                    vue: 'vue/index.html',
                    react: 'react/index.html',
                    svelte: 'svelte/index.html',
                },
                preserveEntrySignatures: 'allow-extension',
                output: [
                    {
                        format: 'es',
                    }
                ]
            },
        },
        server: {
            open: 'index.html',
        },
    });
};
