import dts from 'vite-plugin-dts';
import {defineProject} from 'vitest/config';

import {copyDts} from './vite-plugin-copy-dts';


export default defineProject({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        dts({
            bundleTypes: true,
            outDirs: 'dist/@types',
        }),
        copyDts({
            sourceFile: 'src/@types/index.d.ts',
            targetFile: '@types/index.d.ts',
            outDir: 'dist'
        })
    ],
    build: {
        outDir: 'dist',
        assetsDir: '',
        emptyOutDir: true,
        minify: 'oxc',
        rolldownOptions: {
            input: 'src/index.ts',
            preserveEntrySignatures: "allow-extension",
            output: [
                {
                    format: 'cjs',
                    entryFileNames: "index.cjs",
                },
                {
                    format: 'es',
                    entryFileNames: "index.js",
                }
            ],
            external: [
                /^@type-editor.*/,
            ]
        },
    }
});
