// Screenshot a live URL and drop the image(s) into assets/<id>/ so you can
// manually add the project + photo to projects.json.
// Uses playwright-core driving your installed Edge/Chrome (no browser download)
// + sharp for WebP conversion.
//
// Usage:
//   node scripts/capture-project.js <url> <id> [options]
//
// Options:
//   --width <n>        viewport width (default 1440)
//   --height <n>       viewport height (default 900)
//   --full             capture the full scrollable page (default: viewport only)
//   --settle <ms>      extra wait after load for SPA hydration (default 1500)
//   --channel <name>   msedge | chrome (default msedge, then auto-fallback)
//   --hide <selectors> comma-separated CSS selectors to hide before the shot
//   --png              also keep the original PNG next to the webp
//   --single           only emit <id>.webp (skip the 400w/800w variants)
//   --out <dir>        output root (default "assets"); files go in <out>/<id>/

import { chromium } from 'playwright-core';
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

function parseArgs(argv) {
    const opts = {
        width: 1440,
        height: 900,
        full: false,
        settle: 1500,
        channel: 'msedge',
        hide: [],
        png: false,
        single: false,
        out: 'static/projects',
    };
    const positional = [];
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        switch (a) {
            case '--width':
                opts.width = Number(argv[++i]);
                break;
            case '--height':
                opts.height = Number(argv[++i]);
                break;
            case '--full':
                opts.full = true;
                break;
            case '--settle':
                opts.settle = Number(argv[++i]);
                break;
            case '--channel':
                opts.channel = argv[++i];
                break;
            case '--hide':
                opts.hide = argv[++i]
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean);
                break;
            case '--png':
                opts.png = true;
                break;
            case '--single':
                opts.single = true;
                break;
            case '--out':
                opts.out = argv[++i];
                break;
            default:
                positional.push(a);
        }
    }
    const [url, id] = positional;
    if (!url || !id) {
        console.error(
            'usage: node scripts/capture-project.js <url> <id> [options]',
        );
        process.exit(1);
    }
    return { url, id, ...opts };
}

async function launch(channel) {
    try {
        return await chromium.launch({ channel });
    } catch (err) {
        if (channel === 'msedge') {
            console.warn('msedge not found, falling back to chrome…');
            return chromium.launch({ channel: 'chrome' });
        }
        throw err;
    }
}

async function capture(url, { width, height, full, settle, hide, channel }) {
    const browser = await launch(channel);
    try {
        const context = await browser.newContext({
            viewport: { width, height },
            deviceScaleFactor: 2,
        });
        const page = await context.newPage();
        await page.goto(url, {
            waitUntil: 'domcontentloaded',
            timeout: 60_000,
        });
        // Let SPAs finish hydration/first paint.
        await page
            .waitForLoadState('networkidle', { timeout: 15_000 })
            .catch(() => {});
        if (settle) await page.waitForTimeout(settle);
        for (const selector of hide) {
            await page
                .addStyleTag({
                    css: `${selector} { display: none !important; }`,
                })
                .catch(() => {});
        }
        return await page.screenshot({ fullPage: full, type: 'png' });
    } finally {
        await browser.close();
    }
}

async function emit(buffer, id, outDir, { single, png }) {
    const dir = join(outDir, id);
    await mkdir(dir, { recursive: true });

    if (png) await writeFile(join(dir, `${id}.png`), buffer);

    const meta = await sharp(buffer).metadata();
    const fullWidth = Math.min(meta.width ?? 1440, 1440);

    const targets = single
        ? [{ w: fullWidth, file: `${id}.webp` }]
        : [
              { w: 400, file: `${id}-400w.webp` },
              { w: 800, file: `${id}-800w.webp` },
              { w: fullWidth, file: `${id}.webp` },
          ];

    for (const t of targets) {
        await sharp(buffer)
            .resize({ width: t.w, withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(join(dir, t.file));
    }
    return dir;
}

const args = parseArgs(process.argv.slice(2));

console.log(
    `Capturing ${args.url} (${args.width}x${args.height}${args.full ? ', full page' : ''})…`,
);
const png = await capture(args.url, args);
const dir = await emit(png, args.id, args.out, args);
console.log(`✓ saved to ${resolve(dir)}`);
console.log(
    'Next: upload the webp(s) to portfolio-assets, then add a project entry to projects.json pointing at the CDN URL.',
);
