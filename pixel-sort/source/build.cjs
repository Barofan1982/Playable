const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { buildLevel } = require('./level.cjs');

const source = __dirname;
const root = path.resolve(source, '..');
const project = path.resolve(root, '..', '..');
const size = 32;
const art = path.join(source, 'art', 'pixel-puppy-32.png');
const header = fs.readFileSync(art);
if (header.readUInt32BE(16) !== size || header.readUInt32BE(20) !== size) {
  throw new Error(`Expected a ${size}×${size} puppy PNG`);
}
const decoded = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', art,
  '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1'], { windowsHide: true });
if (decoded.status || decoded.stdout?.length !== size * size * 3) {
  throw new Error(`Could not read puppy RGB pixels: ${decoded.error || decoded.stderr}`);
}
const palette = new Map();
const target = [];
for (let offset = 0; offset < decoded.stdout.length; offset += 3) {
  const color = '#' + decoded.stdout.toString('hex', offset, offset + 3);
  if (!palette.has(color)) palette.set(color, palette.size);
  target.push(palette.get(color));
}
const colors = [...palette.keys()];
const capacity = 100;
const { groups, guide, jamRoute, rescueRoute, seed } = buildLevel(target, size, colors, capacity);
const level = { size, colors, target, groups, guide, jamRoute, rescueRoute, total: target.length, capacity };

const brand = path.join(project, '人物设定', 'logo.png');
const converted = spawnSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', brand,
  '-vf', 'scale=240:-1', '-frames:v', '1', '-c:v', 'libwebp', '-quality', '90',
  '-f', 'image2pipe', 'pipe:1'], { windowsHide: true });
if (converted.status || !converted.stdout?.length) throw new Error(String(converted.stderr || converted.error));
const music = fs.readFileSync(path.join(project, 'bgm_main_christmas.mp3')).toString('base64');
const logo = 'data:image/webp;base64,' + converted.stdout.toString('base64');
const template = fs.readFileSync(path.join(source, 'page.html'), 'utf8');
const script = fs.readFileSync(path.join(source, 'game.js'), 'utf8');
const { chooseGroup, applyGroup, predictLoad } = require('./level.cjs');
const sorting = [applyGroup, predictLoad, chooseGroup].map(fn => fn.toString()).join('\n');
const packed = template
  .replace('__LOGO__', () => logo)
  .replace('__CAPACITY__', () => String(capacity))
  .replace('__LEVEL__', () => JSON.stringify(level))
  .replace('__MUSIC__', () => music)
  .replace('__SCRIPT__', () => sorting + '\n' + script)
  .replace(/\n[ \t]*/g, '\n')
  .replace(/>\s+</g, '><');
if (Buffer.byteLength(packed) >= 5_000_000) throw new Error('5 MB budget exceeded');
fs.writeFileSync(path.join(root, 'index.html'), packed, 'utf8');
console.log(JSON.stringify({ size, total: target.length, groups: groups.length, seed, guide, jamRoute, rescueRoute,
  largestModule: Math.max(...groups.map(group => group.cells.length)), htmlBytes: Buffer.byteLength(packed) }));
