import dts from 'vite-plugin-dts';
import {defineProject} from 'vitest/config';


export default defineProject({
    resolve: {
        tsconfigPaths: true,
    },
    plugins: [
        dts({bundleTypes: true})
    ],
    test: {
        projects: [
            {
                extends: true,
                test: {
                    globals: true,
                    environment: 'jsdom',
                    setupFiles: ['./test/setup-jsdom-mocks.ts'],
                    includeSource: ['test/**/*.test.ts'],
                    include: [
                        'test/**/*.test.ts'
                    ],
                    exclude: [
                        'test-browser/**/*.test.ts'
                    ],
                },
            }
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
            ]
        },
    }
});
