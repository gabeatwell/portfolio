#!/usr/bin/env node
// Adds a paired fallback declaration before unpaired relative-color
// declarations (e.g. `background-color: oklch(from var(--bg) 0.25 c h)`),
// using the same base token so it tracks the file's theme.
//
// Usage:
//   node scripts/add-relative-color-fallbacks.mjs              // dry run (preview)
//   node scripts/add-relative-color-fallbacks.mjs --write       // apply
//   node scripts/add-relative-color-fallbacks.mjs --props=background,background-color,color,fill,stroke,border-color
//   node scripts/add-relative-color-fallbacks.mjs --alpha       // preserve alpha via color-mix in the fallback
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = 'src';
const EXTENSIONS = new Set(['.svelte', '.css', '.js', '.ts']);

const argv = process.argv.slice(2);
const WRITE = argv.includes('--write');
const KEEP_ALPHA = argv.includes('--alpha');
const propsArg = argv.find((a) => a.startsWith('--props='));
const PROPS = (
    propsArg
        ? propsArg
              .slice('--props='.length)
              .split(',')
              .map((p) => p.trim())
        : ['background', 'background-color']
).filter(Boolean);

const PROP_RE = new RegExp(
    `^\\s*(${PROPS.join('|')})\\s*:\\s*(.+?)\\s*;\\s*(/\\*.*?\\*/)?\\s*$`,
);
// value must be exactly one relative-color function (skips gradients/shadow lists)
const RELATIVE_RE =
    /^(oklch|oklab|lab|lch|color|rgb|rgba|hsl|hwb)\(\s*from\s+([^)]+)\)/;
const BASE_VAR_RE = /var\(\s*(--[\w-]+)\s*\)/;
const BASE_KW_RE = /^\s*([a-zA-Z]+)\b/;
const ALPHA_RE = /\/\s*(\d+(?:\.\d+)?)\s*%?\s*\)?\s*$/;
const FALLBACK_REMAP = {
    '--clr-black': '--blackest',
};

/** Build a fallback value from the relative color's base + optional alpha. */
function fallbackValue(relValue) {
    const base = BASE_VAR_RE.exec(relValue) ?? BASE_KW_RE.exec(relValue);
    if (!base) return null;
    const name = base[1];
    const token = base[0].startsWith('var(')
        ? `var(${FALLBACK_REMAP[name] ?? name})` // remap var names only
        : name; // bare keyword fallback (e.g. red)

    const alpha = KEEP_ALPHA ? ALPHA_RE.exec(relValue) : null;
    if (alpha) {
        const pct = alpha[1].includes('.')
            ? Math.round(parseFloat(alpha[1]) * 100)
            : alpha[1];
        return `color-mix(in srgb, ${token} ${pct}%, transparent)`;
    }
    return token;
}

function walk(dir, files = []) {
    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) walk(full, files);
        else if (EXTENSIONS.has(extname(entry))) files.push(full);
    }
    return files;
}

let totalChanged = 0;
const report = [];

for (const file of walk(ROOT)) {
    const src = readFileSync(file, 'utf8');
    const lines = src.split('\n');
    const out = [];
    let inBlockComment = false;
    let changed = 0;

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const commentToggled = countBlockToggles(line);
        const wasInComment = inBlockComment;

        const decl = PROP_RE.exec(line);
        const isRelative =
            decl &&
            !wasInComment &&
            commentToggled.beforeOnly &&
            RELATIVE_RE.test(decl[2]);

        if (isRelative) {
            const prop = decl[1];
            const indent = line.slice(0, line.length - line.trimStart().length);
            const alreadyPaired = findPrevDecl(out, prop);
            if (!alreadyPaired) {
                const fb = fallbackValue(decl[2]);
                if (fb) {
                    out.push(`${indent}${prop}: ${fb};`);
                    changed++;
                    report.push(`${file}: + ${prop}: ${fb};`);
                }
            }
        }

        out.push(line);
        if (commentToggled.after) inBlockComment = true;
        else if (commentToggled.closed) inBlockComment = false;
    }

    if (changed) {
        totalChanged += changed;
        if (WRITE) writeFileSync(file, out.join('\n'), 'utf8');
    }
}

function countBlockToggles(line) {
    let idx = 0;
    let open = false;
    let close = false;
    while (idx < line.length) {
        const o = line.indexOf('/*', idx);
        const c = line.indexOf('*/', idx);
        if (o === -1 && c === -1) break;
        if (c !== -1 && (o === -1 || c < o)) {
            close = true;
            idx = c + 2;
        } else {
            open = true;
            idx = o + 2;
        }
    }
    return {
        beforeOnly: !open && !close,
        after: open && !close,
        closed: close,
    };
}

/** Look backwards for an adjacent same-property declaration that is NOT relative. */
function findPrevDecl(outLines, prop) {
    const isShorthand = (a, b) =>
        a === b ||
        (a === 'background' && b === 'background-color') ||
        (b === 'background' && a === 'background-color');
    for (let j = outLines.length - 1; j >= 0; j--) {
        const l = outLines[j].trim();
        if (!l || l.startsWith('/*') || l.startsWith('*/')) continue;
        const m = PROP_RE.exec(outLines[j]);
        if (m && isShorthand(m[1], prop)) return !RELATIVE_RE.test(m[2]);
        // hit a selector/opening brace or a different property → stop
        if (l.endsWith('{') || /^[.#&\w[>+~:-]/.test(l)) return false;
    }
    return false;
}

console.log(
    `${WRITE ? 'Applied' : 'Preview'}: ${totalChanged} fallback ${
        totalChanged === 1 ? 'declaration' : 'declarations'
    } across ${new Set(report.map((r) => r.split(':')[0])).size} files\n`,
);
console.log(
    report.join('\n') ||
        '(none needed — all relative colors already paired or gated)',
);
if (!WRITE && totalChanged) console.log('\nRe-run with --write to apply.');
