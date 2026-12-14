// Convert any image (or every image in a folder) to WebP with sharp.
//   node scripts/make-webp.js <input...> [options]
//
//   <input...>          one or more image files and/or directories to scan
//   -q, --quality <n>   WebP quality 0-100 (default 80)
//   -o, --out <dir>     write all output here (default: next to each input)
//   -s, --suffix <s>    append to the filename (e.g. -dark). Default: none
//   --dark              the old behavior: negate + hue-shift 180 before WebP
//   --overwrite         allow clobbering the source file (e.g. .webp -> .webp)
//   --dry-run           print what would be written, convert nothing
//
// Examples:
//   node scripts/make-webp.js static/images/photo.png
//   node scripts/make-webp.js static/images/ --quality 82
//   node scripts/make-webp.js busybatleopard.webp --dark --suffix -dark

import sharp from 'sharp';
import { readdirSync, statSync } from 'node:fs';
import { join, extname, basename, dirname, resolve } from 'node:path';

const IGNORE = new Set([
    'node_modules',
    '.git',
    '.svelte-kit',
    'build',
    'dist',
    '.fallow',
]);
const IMG_EXT = new Set([
    '.png',
    '.jpg',
    '.jpeg',
    '.tiff',
    '.tif',
    '.gif',
    '.bmp',
    '.avif',
    '.webp',
]);

function parseArgs(argv) {
    const opts = {
        inputs: [],
        quality: 80,
        out: undefined,
        suffix: '',
        dark: false,
        overwrite: false,
        dryRun: false,
    };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        const next = () => argv[++i];
        if (a === '-q' || a === '--quality') opts.quality = Number(next());
        else if (a === '-o' || a === '--out') opts.out = next();
        else if (a === '-s' || a === '--suffix') opts.suffix = next();
        else if (a === '--dark') opts.dark = true;
        else if (a === '--overwrite') opts.overwrite = true;
        else if (a === '--dry-run') opts.dryRun = true;
        else if (a === '--') continue;
        else opts.inputs.push(a);
    }
    if (!opts.inputs.length) {
        console.error(
            'usage: node scripts/make-dark-webp.js <input...> [options]',
        );
        process.exit(1);
    }
    return opts;
}

function collect(inputs) {
    const files = [];
    const walk = (dir) => {
        for (const entry of readdirSync(dir)) {
            if (IGNORE.has(entry)) continue;
            const full = join(dir, entry);
            const st = statSync(full);
            if (st.isDirectory()) walk(full);
            else if (IMG_EXT.has(extname(entry).toLowerCase()))
                files.push(full);
        }
    };
    for (const input of inputs) {
        const st = statSync(input); // throws if the path doesn't exist
        if (st.isDirectory()) walk(input);
        else if (IMG_EXT.has(extname(input).toLowerCase())) files.push(input);
        else console.warn(`⚠ skipping non-image: ${input}`);
    }
    return files;
}

const kb = (n) => (n / 1024).toFixed(1) + ' KB';
const sizeOf = (file) => {
    try {
        return kb(statSync(file).size);
    } catch {
        return '?';
    }
};

const opts = parseArgs(process.argv.slice(2));
const files = [...new Set(collect(opts.inputs))];

if (!files.length) {
    console.log('No images found.');
    process.exit(0);
}

let done = 0;
for (const file of files) {
    const outDir = opts.out ?? dirname(file);
    const name = basename(file, extname(file)) + (opts.suffix || '') + '.webp';
    const dest = join(outDir, name);

    // Never silently overwrite the source (e.g. re-encoding a .webp in place).
    if (resolve(dest) === resolve(file) && !opts.overwrite) {
        console.warn(`⚠ skipping (would overwrite source): ${file}`);
        continue;
    }

    if (opts.dryRun) {
        console.log(`[dry-run] ${file} → ${dest} (q${opts.quality})`);
        done++;
        continue;
    }

    let img = sharp(file);
    if (opts.dark) img = img.negate({ alpha: false }).modulate({ hue: 180 });

    const info = await img.webp({ quality: opts.quality }).toFile(dest);
    console.log(`✓ ${dest} — ${sizeOf(file)} → ${kb(info.size)}`);
    done++;
}

console.log(`\nConverted ${done} file(s).`);
