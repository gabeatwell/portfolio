import { readFile, writeFile } from 'node:fs/promises';
import { compress } from 'wawoff2';

const files = [
    'static/fonts/Thunder-VF.ttf',
    'static/fonts/Podkova-VariableFont.ttf',
];

for (const file of files) {
    const input = await readFile(file);
    const out = await compress(input, 7); // 0-9, 7 = default/good
    const target = file.replace(/\.ttf$/, '.woff2');
    await writeFile(target, Buffer.from(out));
    console.log('✓', target);
}
