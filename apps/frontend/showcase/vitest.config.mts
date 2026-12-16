import path from 'node:path';
import { defineConfig } from 'vitest/config';

const LIBS = path.resolve(import.meta.dirname, '../../../libs');

export default defineConfig(() => ({
    root: import.meta.dirname,
    cacheDir: '../../../node_modules/.vite/apps/frontend/showcase',
    resolve: {
        alias: [
            { find: '@pixel-brewery/ngpel-core/audio', replacement: path.resolve(LIBS, 'core/src/audio/index.ts') },
            { find: '@pixel-brewery/ngpel-core/browser', replacement: path.resolve(LIBS, 'core/src/browser/index.ts') },
            { find: '@pixel-brewery/ngpel-core/notification', replacement: path.resolve(LIBS, 'core/src/notification/index.ts') },
            { find: '@pixel-brewery/ngpel-core/operation-queue', replacement: path.resolve(LIBS, 'core/src/operation-queue/index.ts') },
            { find: '@pixel-brewery/ngpel-core/rx', replacement: path.resolve(LIBS, 'core/src/rx/index.ts') },
            { find: '@pixel-brewery/ngpel-core/search', replacement: path.resolve(LIBS, 'core/src/search/index.ts') },
            { find: '@pixel-brewery/ngpel-core/storage', replacement: path.resolve(LIBS, 'core/src/storage/index.ts') },
            { find: '@pixel-brewery/ngpel-core', replacement: path.resolve(LIBS, 'core/src/index.ts') },
            { find: '@pixel-brewery/ngpel-ui/google-maps', replacement: path.resolve(LIBS, 'ui/src/google-maps/index.ts') },
            { find: '@pixel-brewery/ngpel-ui/markdown', replacement: path.resolve(LIBS, 'ui/src/markdown/index.ts') },
            { find: '@pixel-brewery/ngpel-ui', replacement: path.resolve(LIBS, 'ui/src/index.ts') },
        ],
    },
    test: {
        name: 'showcase',
        server: {
            deps: {
                inline: [/@pixel-brewery\/mosaik-/],
            },
        },
        watch: false,
        globals: true,
        environment: 'jsdom',
        setupFiles: [path.resolve(import.meta.dirname, 'src/test-setup.ts')],
        include: ['src/**/*.spec.ts'],
        reporters: ['default'],
    },
}));
