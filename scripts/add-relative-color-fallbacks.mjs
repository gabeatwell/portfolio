#!/usr/bin/env node
// Wraps un-gated relative-color declarations in `@supports (color: oklch(from …))`,
// keeping/adding a plain fallback line where one is needed. Idempotent.
//   node scripts/add-relative-color-fallbacks.mjs            // preview
//   node scripts/add-relative-color-fallbacks.mjs --write     // apply
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const ROOT = 'src';
const EXT = new Set(['.svelte', '.css', '.js', '.ts']);
const WRITE = process.argv.includes('--write');
const GATE = '@supports (color: oklch(from red 0 0 0))';

// properties that reset to a bad initial on IACVT and thus need a real fallback line
const BG_PROPS = new Set(['background', 'background-color']);
// single-color relative declarations only (skips gradients / shadow lists → handled manually)
const DECL_RE =
    /^(\s*)(background|background-color|color|fill|stroke|border-color|outline-color)\s*:\s*(oklch\(\s*from\s+[^;]+);\s*$/;
const BASE_RE = /from\s+(var\(--[\w-]+\)|[a-zA-Z]+)/;

const files = [];
(function walk(d) {
    for (const e of readdirSync(d)) {
        const p = join(d, e);
        if (statSync(p).isDirectory()) walk(p);
        else if (EXT.has(extname(e))) files.push(p);
    }
})(ROOT);

let changed = 0;
const log = [];

for (const file of files) {
    const lines = readFileSync(file, 'utf8').split('\n');
    const out = [];
    let fileChanged = 0;

    for (let i = 0; i < lines.length; i++) {
        const m = DECL_RE.exec(lines[i]);
        if (!m) {
            out.push(lines[i]);
            continue;
        }
        const [, indent, prop, value] = m;

        // already wrapped by the previous line?
        const prev = (out.at(-1) ?? '').trim();
        if (prev.startsWith('@supports')) {
            out.push(lines[i]);
            continue;
        }
        // is there already a plain fallback for this prop directly above?
        const already =
            out.at(-1)?.includes(`${prop}:`) &&
            !out.at(-1).includes('oklch(from');

        if (BG_PROPS.has(prop) && !already) {
            const base = BASE_RE.exec(value)?.[1];
            if (base) {
                out.push(`${indent}${prop}: ${base};`);
            }
        }
        out.push(`${indent}${GATE} {`);
        out.push(`${indent}    ${prop}: ${value}`);
        out.push(`${indent}}`);
        changed++;
        fileChanged++;
        log.push(`${file}: ${GATE} { ${prop} }`);
    }
    if (fileChanged && WRITE) writeFileSync(file, out.join('\n'), 'utf8');
}

console.log(
    `${WRITE ? 'Applied' : 'Preview'}: wrapped ${changed} declarations in ${GATE}`,
);
console.log(log.join('\n'));
