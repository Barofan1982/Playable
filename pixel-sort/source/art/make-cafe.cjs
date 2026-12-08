const fs = require('node:fs');
const path = require('node:path');

const size = 32;
const colors = {
  sky: '#B5E2D9',
  ink: '#66515C',
  roof: '#ED8A72',
  roofEdge: '#BA5B60',
  plaster: '#FFF2D6',
  sideWall: '#E9BD9F',
  teal: '#397F80',
  glass: '#91CBC5',
  shine: '#D9EEE0',
  sun: '#F7CF77',
  grass: '#A9C99C',
  foliage: '#689986',
  path: '#E7C89F',
};
const palette = Object.entries(colors).map(([name, hex], id) => ({ id, name, hex }));
const index = Object.fromEntries(palette.map(({ id, name }) => [name, id]));
const cells = Array.from({ length: size }, () => Array(size).fill(index.sky));

function box(name, x, y, width, height) {
  for (let row = y; row < y + height; row++) cells[row].fill(index[name], x, x + width);
}

function polygon(name, points) {
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let inside = false;
      for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
        const [ax, ay] = points[i], [bx, by] = points[j];
        const py = y + .5;
        if ((ay > py) !== (by > py) && x + .5 < (bx - ax) * (py - ay) / (by - ay) + ax) inside = !inside;
      }
      if (inside) cells[y][x] = index[name];
    }
  }
}

box('grass', 0, 27, 32, 5);
box('shine', 2, 7, 5, 1);
box('shine', 3, 6, 3, 1);
box('sun', 26, 5, 4, 2);
box('sun', 27, 4, 2, 4);
polygon('path', [[2, 29], [19, 24], [30, 25], [23, 29]]);
polygon('path', [[17, 25], [21, 25], [22, 32], [15, 32]]);

// Three visible planes keep the drawing simple while giving it a clear storefront.
polygon('ink', [[22, 13], [28, 10], [28, 24], [22, 28]]);
polygon('sideWall', [[22, 14], [27, 12], [27, 24], [22, 27]]);
box('ink', 5, 13, 18, 15);
box('plaster', 6, 14, 16, 13);

polygon('ink', [[13, 5], [19, 3], [29, 12], [22, 16]]);
polygon('roofEdge', [[14, 5], [19, 4], [28, 12], [22, 14]]);
polygon('ink', [[2, 15], [13, 5], [24, 15], [24, 16], [2, 16]]);
polygon('roof', [[4, 15], [13, 6], [22, 15]]);
box('roofEdge', 4, 14, 18, 1);
box('ink', 16, 4, 1, 1);
box('plaster', 11, 10, 4, 3);
box('teal', 12, 11, 2, 1);

box('ink', 7, 19, 8, 6);
box('glass', 8, 20, 6, 4);
box('shine', 8, 20, 2, 3);
box('teal', 11, 20, 1, 4);

// Sunshade stripes and a shallow lip read as a café without text.
box('roofEdge', 6, 17, 10, 3);
for (let stripe = 0; stripe < 5; stripe++) {
  box(stripe % 2 ? 'plaster' : 'roof', 6 + stripe * 2, 17, 2, 2);
}

box('ink', 17, 20, 4, 7);
box('teal', 18, 20, 2, 7);
box('glass', 18, 21, 2, 2);
box('sun', 19, 24, 1, 1);

box('foliage', 25, 23, 3, 2);
box('foliage', 26, 22, 1, 1);
box('roofEdge', 25, 25, 3, 2);
box('roof', 26, 25, 1, 1);

const art = { width: size, height: size, palette, cells };
fs.writeFileSync(path.join(__dirname, 'pixel-cafe.json'), JSON.stringify(art) + '\n');
