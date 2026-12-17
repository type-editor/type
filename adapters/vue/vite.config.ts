import dts from 'vite-plugin-dts';
import { defineProject } from 'vitest/config';
import vue from '@vitejs/plugin-vue';


export default defineProject({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        dts({bundleTypes: true}),
        vue()
    ],
    test: {
        projects: [
            {
                extends: true,
                test: {
                    globals: true,
                    environment: 'jsdom',
                    includeSource: ['test/**/*.test.ts'],
                    include: [
                        'test/**/*.test.ts'
                    ],
                    exclude: [
                        'test-browser/**/*.test.ts'
                    ],
                },
            },
        ]
    },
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
                'vue',
                'nanoid'
            ]
        },
    }
});
