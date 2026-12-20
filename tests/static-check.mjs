import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const js = await readFile(new URL('../app.js', import.meta.url), 'utf8');
const css = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
assert.equal(new Set(ids).size, ids.length, 'unique HTML ids');
for (const ref of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) {
  assert((await stat(new URL('../'+ref[1], import.meta.url))).isFile(), ref[1]);
}
for (const scene of ['learn','build','innovate','future']) {
  for (const file of [scene, 'thumb-'+scene]) {
    assert((await stat(new URL('../assets/images/'+file+'.webp', import.meta.url))).size > 0, file);
  }
}
const assets = (await readdir(new URL('../assets/images/', import.meta.url))).filter(f=>f.endsWith('.webp'));
assert.equal(assets.length,30);
assert(css.includes('prefers-reduced-motion'), 'reduced motion styles');
assert(js.includes('pointerdown') && js.includes('ArrowLeft'), 'pointer and keyboard controls');
console.log('Static checks passed: 30 WebP assets, HTML IDs and links, motion input and reduced-motion styles.');
