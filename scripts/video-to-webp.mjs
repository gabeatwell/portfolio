#!/usr/bin/env node
// video-to-webp.mjs
// Turn a video into a numbered image sequence (WebP by default) for scroll-scrubbed animations.
// Requires: Node 18+ and ffmpeg/ffprobe on your PATH. No npm packages needed.
//
// Usage:
//   pnpm run video-image -- static/videos/Html-Code.mp4 --fps 15 --width 1080 static/frames
//   node video-to-webp.mjs input.mp4 [options] [folder-to-save-in]
//
// Options:
//   --out <dir>       Same as the folder argument (default: ./frames)
//   --fps <n>         Frames per second        (default: 15)
//   --width <px>      Output width, height auto (default: 1280)
//   --quality <0-100> WebP/JPG quality         (default: 70)
//   --format <ext>    webp | jpg | png         (default: webp)
//   --start <sec>     Start time in seconds    (optional)
//   --end <sec>       End time in seconds      (optional)
//
// Example:
//   node video-to-frames.mjs hero.mp4 --fps 12 --width 1080 --quality 65 public/frames

import { spawn, execFileSync } from 'node:child_process';
import {
    mkdirSync,
    readdirSync,
    rmSync,
    statSync,
    writeFileSync,
    existsSync,
} from 'node:fs';
import { resolve, join } from 'node:path';

// ---------- args ----------
const argv = process.argv.slice(2);
// Positional args = anything that isn't a --flag or a flag's value (--help takes no value).
const positional = argv.filter(
    (a, i) =>
        !a.startsWith('--') &&
        !((argv[i - 1] || '').startsWith('--') && argv[i - 1] !== '--help'),
);
const input = positional[0];
const folderArg = positional[1];

const opt = (name, fallback) => {
    const i = argv.indexOf(`--${name}`);
    return i !== -1 && argv[i + 1] !== undefined ? argv[i + 1] : fallback;
};

if (!input || argv.includes('--help')) {
    console.log(
        'Usage: node video-to-frames.mjs input.mp4 [options] [folder-to-save-in]\nOptions: [--fps 15] [--width 1280] [--quality 70] [--format webp|jpg|png] [--start s] [--end s]',
    );
    process.exit(input ? 0 : 1);
}

const fps = Number(opt('fps', 15));
const width = Number(opt('width', 1280));
const quality = Number(opt('quality', 70));
const format = String(opt('format', 'webp')).toLowerCase();
const start = opt('start');
const end = opt('end');
const outDir = resolve(folderArg ?? opt('out', 'frames'));

if (!existsSync(input)) fail(`Input file not found: ${input}`);
if (![fps, width, quality].every((n) => Number.isFinite(n) && n > 0))
    fail('--fps, --width and --quality must be positive numbers');
if (!['webp', 'jpg', 'png'].includes(format))
    fail('--format must be webp, jpg or png');

function fail(msg) {
    console.error(`Error: ${msg}`);
    process.exit(1);
}

// ---------- check ffmpeg ----------
try {
    execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' });
    execFileSync('ffprobe', ['-version'], { stdio: 'ignore' });
} catch {
    fail(
        'ffmpeg/ffprobe not found. Install it (macOS: brew install ffmpeg, Windows: winget install ffmpeg, Linux: apt install ffmpeg).',
    );
}

// ---------- probe ----------
const probe = JSON.parse(
    execFileSync('ffprobe', [
        '-v',
        'error',
        '-select_streams',
        'v:0',
        '-show_entries',
        'stream=width,height,duration',
        '-of',
        'json',
        input,
    ]).toString(),
).streams[0];

const srcDuration = Number(probe.duration) || 0;
const duration =
    (end ? Number(end) : srcDuration) - (start ? Number(start) : 0);
const outWidth = Math.min(width, Number(probe.width)); // never upscale
const outHeight = Math.round((outWidth * probe.height) / probe.width / 2) * 2; // keep even
const expected = Math.round(duration * fps);

console.log(
    `Source: ${probe.width}x${probe.height}, ${srcDuration.toFixed(2)}s`,
);
console.log(
    `Output: ${outWidth}x${outHeight} @ ${fps}fps ≈ ${expected} frames (.${format}, quality ${quality})`,
);

// ---------- clean output dir ----------
mkdirSync(outDir, { recursive: true });
for (const f of readdirSync(outDir)) {
    if (/^frame_\d+\.(webp|jpg|png)$/.test(f)) rmSync(join(outDir, f));
}

// ---------- build ffmpeg args ----------
const args = ['-v', 'error', '-stats', '-y'];
if (start) args.push('-ss', String(start));
if (end) args.push('-to', String(end));
args.push('-i', input, '-vf', `fps=${fps},scale=${outWidth}:-2`);

if (format === 'webp') {
    args.push(
        '-c:v',
        'libwebp',
        '-quality',
        String(quality),
        '-compression_level',
        '6',
    );
} else if (format === 'jpg') {
    // ffmpeg's mjpeg scale: 2 (best) .. 31 (worst). Map quality 0-100 onto it.
    args.push('-q:v', String(Math.round(31 - (quality / 100) * 29)));
} // png: lossless, no quality flag

args.push(join(outDir, `frame_%04d.${format}`));

// ---------- run ----------
const ff = spawn('ffmpeg', args, { stdio: ['ignore', 'inherit', 'inherit'] });

ff.on('error', (e) => fail(e.message));
ff.on('close', (code) => {
    if (code !== 0) fail(`ffmpeg exited with code ${code}`);

    const files = readdirSync(outDir)
        .filter((f) => new RegExp(`^frame_\\d+\\.${format}$`).test(f))
        .sort();
    const bytes = files.reduce(
        (sum, f) => sum + statSync(join(outDir, f)).size,
        0,
    );

    const manifest = {
        frameCount: files.length,
        width: outWidth,
        height: outHeight,
        fps,
        format,
        pattern: `frame_{index}.${format}`, // index is zero-padded to 4 digits, starting at 0001
    };
    writeFileSync(
        join(outDir, 'manifest.json'),
        JSON.stringify(manifest, null, 2),
    );

    console.log(
        `\nDone: ${files.length} frames, ${(bytes / 1024 / 1024).toFixed(1)} MB → ${outDir}`,
    );
    if (bytes > 20 * 1024 * 1024)
        console.log(
            "Tip: that's heavy for the web. Try a lower --fps, --width or --quality.",
        );
    console.log(
        `\nIn JS: const url = i => \`<base>/frame_\${String(i + 1).padStart(4, "0")}.${format}\`;  // frameCount = ${files.length}`,
    );
});
