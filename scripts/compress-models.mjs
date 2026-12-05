// Batch-compress every .glb in the repo via the glTF-Transform CLI.
// Runs through `pnpm dlx` so it adds no dependencies. Files are optimized in
// place (originals kept as <name>.glb.bak unless --no-backup).
//
//   node scripts/compress-models.mjs [options]
//     --texture-compress <webp|ktx2|avif|png|jpeg>  default: webp
//     --compress <draco|meshopt|none>               geometry; default: none
//     --texture-size <px>                           downscale textures to max edge
//     --dry-run                                     report only, write nothing
//     --no-backup                                   overwrite originals (no .bak)
//     --dir <path>                                  only scan this folder
//
// NOTE: --compress draco/meshopt needs the matching decoder wired into every
// GLTFLoader or the models won't load.

import { spawnSync } from 'node:child_process';
import { readdirSync, statSync, renameSync, rmSync, existsSync } from 'node:fs';
import path from 'node:path';

const IGNORE_DIRS = new Set([
    'node_modules',
    '.git',
    '.svelte-kit',
    'build',
    'dist',
    '.fallow',
]);
const CLI = '@gltf-transform/cli';

function parseArgs(argv) {
    const opts = {
        textureCompress: 'webp',
        compress: 'none',
        textureSize: undefined,
        dryRun: false,
        backup: true,
        dir: process.cwd(),
    };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--') continue;
        const next = () => argv[++i];
        if (a === '--texture-compress') opts.textureCompress = next();
        else if (a === '--compress') opts.compress = next();
        else if (a === '--texture-size') opts.textureSize = next();
        else if (a === '--dry-run') opts.dryRun = true;
        else if (a === '--no-backup') opts.backup = false;
        else if (a === '--dir') opts.dir = next();
        else {
            console.error(`Unknown option: ${a}`);
            process.exit(1);
        }
    }
    return opts;
}

function findGlb(root) {
    const out = [];
    const walk = (dir) => {
        for (const entry of readdirSync(dir)) {
            if (IGNORE_DIRS.has(entry)) continue;
            const full = path.join(dir, entry);
            let st;
            try {
                st = statSync(full);
            } catch {
                continue;
            }
            if (st.isDirectory()) walk(full);
            else if (
                entry.toLowerCase().endsWith('.glb') &&
                !entry.endsWith('.bak')
            )
                out.push({ full, size: st.size });
        }
    };
    if (existsSync(root)) walk(root);
    return out;
}

const mb = (b) => (b / 1024 / 1024).toFixed(2) + ' MB';

function q(s) {
    return '"' + String(s).replace(/"/g, '\\"') + '"';
}

function run(input, output, opts) {
    const parts = ['dlx', CLI, 'optimize', q(input), q(output)];
    if (opts.compress !== 'none') parts.push('--compress', opts.compress);
    if (opts.textureCompress)
        parts.push('--texture-compress', opts.textureCompress);
    if (opts.textureSize)
        parts.push('--texture-size', String(opts.textureSize));
    // shell: true is required on Windows to resolve the `pnpm` shim.
    return (
        spawnSync('pnpm', parts, { stdio: 'inherit', shell: true }).status === 0
    );
}

const opts = parseArgs(process.argv.slice(2));
const files = findGlb(opts.dir);
if (files.length === 0) {
    console.log('No .glb files found.');
    process.exit(0);
}

console.log(
    `Found ${files.length} .glb file(s). Texture: ${opts.textureCompress} | Geometry: ${opts.compress}\n`,
);

let before = 0,
    after = 0,
    failed = 0;
for (const { full, size } of files) {
    const rel = path.relative(process.cwd(), full);
    before += size;
    if (opts.dryRun) {
        console.log(`[dry-run] ${rel} — ${mb(size)}`);
        after += size;
        continue;
    }

    const tmp = full + '.tmp.glb';
    if (!run(full, tmp, opts) || !existsSync(tmp)) {
        console.error(`✗ ${rel}`);
        if (existsSync(tmp)) rmSync(tmp);
        failed++;
        after += size;
        continue;
    }
    const newSize = statSync(tmp).size;
    if (opts.backup) {
        const bak = full + '.bak';
        if (existsSync(bak)) rmSync(bak);
        renameSync(full, bak);
    } else rmSync(full);
    renameSync(tmp, full);
    const pct = size ? Math.round((1 - newSize / size) * 100) : 0;
    console.log(`✓ ${rel} — ${mb(size)} → ${mb(newSize)} (${pct}% smaller)`);
    after += newSize;
}

console.log('\n' + '─'.repeat(48));
console.log(
    `Total: ${mb(before)} → ${mb(after)} (${before ? Math.round((1 - after / before) * 100) : 0}% saved)`,
);
if (failed) console.log(`${failed} file(s) failed.`);
