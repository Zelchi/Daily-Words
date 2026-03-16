import * as esbuild from 'esbuild';

await esbuild.build({
    entryPoints: ['./index.ts'],
    bundle: true,
    platform: 'node',
    target: 'node24',
    format: 'esm',
    outdir: 'dist',
    minify: true,
    sourcemap: false,
    metafile: true,
    banner: {
        js: `import { createRequire } from 'module';
const require = createRequire(import.meta.url);`,
    },
    external: ['@prisma/client', 'better-sqlite3', 'sqlite3'],
    logLevel: 'info',
});

console.log('✅ Build completed!');