import { defineConfig } from 'vitest/config';

export default defineConfig(() => ({
    root: import.meta.dirname,
    cacheDir: '../../../node_modules/.vite/apps/frontend/showcase',
    test: {
        name: 'showcase',
        watch: false,
        environment: 'node',
        include: ['src/**/*.spec.ts'],
        reporters: ['default'],
    },
}));
