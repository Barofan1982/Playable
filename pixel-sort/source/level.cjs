const assert = require('node:assert/strict');

function randomFrom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function shuffle(items, random) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function sliceBlock(block, alongWidth, parts) {
  const axis = alongWidth ? 'x' : 'y';
  const length = alongWidth ? 'w' : 'h';
  const step = block[length] / parts;
  return Array.from({ length: parts }, (_, part) => ({
    ...block, [axis]: block[axis] + part * step, [length]: step,
  }));
}

function matchBlocks(blocks, supplies, target, width, random) {
  const count = blocks[0].w * blocks[0].h;
  const cellsOf = block => Array.from({ length: count }, (_, i) =>
    (block.y + Math.floor(i / block.w)) * width + block.x + i % block.w);
  const cells = blocks.map(cellsOf);
  const forbidden = cells.map(indices => new Set(indices.map(index => target[index])));
  const packets = shuffle(supplies.flatMap((n, color) => Array(Math.floor(n / count)).fill(color)), random);
  const options = supplies.map((_, color) => shuffle(
    blocks.map((_, i) => i).filter(i => !forbidden[i].has(color)), random));
  const assigned = new Int16Array(blocks.length).fill(-1);
  function allocate(packet, visited) {
    for (const block of options[packets[packet]]) {
      if (visited[block]) continue;
      visited[block] = 1;
      if (assigned[block] < 0 || allocate(assigned[block], visited)) {
        assigned[block] = packet;
        return true;
      }
    }
    return false;
  }
  packets.forEach((_, packet) => allocate(packet, new Uint8Array(blocks.length)));
  const occupied = [], unused = [];
  assigned.forEach((packet, i) => {
    if (packet < 0) unused.push(blocks[i]);
    else {
      const color = packets[packet];
      supplies[color] -= count;
      occupied.push({ color, cells: cells[i] });
    }
  });
  return { occupied, unused };
}

function split(block) {
  // An 8×4 patch becomes 4×2 patches. The smallest remnant is one pixel.
  if (block.w * block.h === 32) return sliceBlock(block, true, 2).flatMap(half => sliceBlock(half, false, 2));
  if (block.w * block.h === 8) return sliceBlock(block, true, 2).flatMap(half => sliceBlock(half, false, 2));
  return sliceBlock(block, block.w > 1, 2);
}

function createLayout(target, width, colorCount, seed) {
  const random = randomFrom(seed);
  const supplies = Array(colorCount).fill(0);
  target.forEach(color => supplies[color]++);
  let blocks = [];
  for (let y = 0; y < width; y += 8) {
    for (let x = 0; x < width; x += 8) {
      const square = { x, y, w: 8, h: 8 };
      blocks.push(...sliceBlock(square, random() < .5, 2));
    }
  }
  const groups = [];
  while (blocks.length) {
    const step = matchBlocks(blocks, supplies, target, width, random);
    groups.push(...step.occupied);
    if (!step.unused.length) break;
    if (step.unused[0].w * step.unused[0].h === 1) return null;
    blocks = step.unused.flatMap(split);
  }
  assert(supplies.every(n => n === 0), 'All original colors must be conserved');
  return groups.map(({ color, cells }) => {
    const x = cells.reduce((sum, i) => sum + i % width, 0) / cells.length;
    const y = cells.reduce((sum, i) => sum + Math.floor(i / width), 0) / cells.length;
    const needs = new Map();
    for (const i of cells) needs.set(target[i], (needs.get(target[i]) || 0) + 1);
    return { color, cells, x, y, needs: [...needs] };
  });
}

function applyGroup(balance, group) {
  balance[group.color] += group.cells.length;
  for (const [need, count] of group.needs) balance[need] -= count;
}

function predictLoad(balance, currentLoad, group) {
  const surplus = n => Math.max(n, 0);
  let load = currentLoad + surplus(balance[group.color] + group.cells.length) - surplus(balance[group.color]);
  for (const [need, count] of group.needs) load += surplus(balance[need] - count) - surplus(balance[need]);
  return load;
}

function chooseGroup(groups, balance, removed, capacity) {
  const currentLoad = balance.reduce((sum, count) => sum + Math.max(count, 0), 0);
  let best = -1, bestScore = -Infinity;
  groups.forEach((group, id) => {
    if (removed[id]) return;
    const load = predictLoad(balance, currentLoad, group);
    if (load >= capacity) return;
    const count = group.cells.length;
    // Prefer progress, keeping more spare room when the belt is getting crowded.
    const score = count - (load - currentLoad) * (currentLoad > 55 ? 1.65 : .85);
    if (score > bestScore) { best = id; bestScore = score; }
  });
  return best;
}

function solve(groups, colors, capacity, initial = []) {
  const balance = new Int16Array(colors);
  const removed = new Uint8Array(groups.length);
  const route = [...initial];
  for (const id of initial) { removed[id] = 1; applyGroup(balance, groups[id]); }
  while (route.length < groups.length) {
    const id = chooseGroup(groups, balance, removed, capacity);
    if (id < 0) return null;
    removed[id] = 1;
    applyGroup(balance, groups[id]);
    route.push(id);
  }
  assert(balance.every(n => n === 0));
  return route;
}

function findJam(groups, colorCount, capacity) {
  const excludes = (group, picked) =>
    picked.every(other => !other.needs.some(([need]) => need === group.color)
      && !group.needs.some(([need]) => need === other.color));
  function search(start, picked, load) {
    if (load >= capacity) return picked.map(group => groups.indexOf(group));
    if (picked.length >= 4) return null;
    for (let i = start; i < groups.length; i++) {
      const group = groups[i];
      if (group.cells.length !== 32 || !excludes(group, picked)) continue;
      const route = search(i + 1, [...picked, group], load + group.cells.length);
      if (route) return route;
    }
    return null;
  }
  return search(0, [], 0);
}

function buildLevel(target, size, colors, capacity) {
  for (let seed = 1208; seed < 1408; seed++) {
    const groups = createLayout(target, size, colors.length, seed);
    if (!groups || groups.length > 245) continue;
    const route = solve(groups, colors.length, capacity);
    if (!route) continue;
    const jamRoute = findJam(groups, colors.length, capacity);
    if (!jamRoute) continue;
    const rescue = jamRoute.slice(0, 3);
    const balance = new Int16Array(colors.length);
    rescue.forEach(id => applyGroup(balance, groups[id]));
    const crowded = balance.reduce((sum, n) => sum + Math.max(0, n), 0);
    const recovery = groups.findIndex((group, id) => !rescue.includes(id)
      && crowded + group.cells.length > capacity
      && predictLoad(balance, crowded, group) < capacity
      && solve(groups, colors.length, capacity, [...rescue, id]));
    if (recovery < 0) continue;
    const tutorialFirst = route[0];
    const tutorialSecond = route.slice(1).find(id => groups[id].color === groups[tutorialFirst].needs[0][0]
      || groups[id].needs.some(([need]) => need === groups[tutorialFirst].color));
    if (tutorialSecond === undefined || !solve(groups, colors.length, capacity, [tutorialFirst, tutorialSecond])) continue;
    const used = new Set();
    for (const group of groups) for (const cell of group.cells) {
      assert(!used.has(cell) && target[cell] !== group.color, 'Every pixel must be placed in a different color socket');
      used.add(cell);
    }
    assert(used.size === target.length);
    return { groups, guide: [tutorialFirst, tutorialSecond], jamRoute, rescueRoute: [...rescue, recovery], seed };
  }
  throw new Error('Could not build a playable full-board scramble');
}

module.exports = { buildLevel, chooseGroup, applyGroup, predictLoad };
