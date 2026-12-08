const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require(process.env.PLAYWRIGHT_PACKAGE || 'playwright');
const sample = path.resolve(__dirname, '..');
const url = pathToFileURL(path.join(sample, 'index.html')).href;
const screenshot = process.env.PIXEL_SORT_SCREENSHOT;

async function clickPatch(page, id, touch = false) {
  const box = await page.locator('#board').boundingBox();
  const point = await page.evaluate(id => {
    const group = level.groups[id];
    const cell = group.cells.reduce((best, cell) => {
      const distance = index => Math.hypot(index % level.size - group.x,
        Math.floor(index / level.size) - group.y);
      return distance(cell) < distance(best) ? cell : best;
    });
    return { x: (cell % level.size + .5) / level.size, y: (Math.floor(cell / level.size) + .5) / level.size };
  }, id);
  const x = box.x + point.x * box.width;
  const y = box.y + point.y * box.height;
  await (touch ? page.touchscreen.tap(x, y) : page.mouse.click(x, y));
}

const readLoad = page => page.locator('#fill').textContent().then(text => parseInt(text, 10));
const waitLoad = (page, load) => page.waitForFunction(
  wanted => parseInt(document.querySelector('#fill').textContent, 10) === wanted, load, { timeout: 6000 });

async function checkLayout(page, width, height) {
  for (const selector of ['#board', '#fill', '#retry']) {
    const box = await page.locator(selector).boundingBox();
    assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= width + 1 && box.y + box.height <= height + 1);
  }
  const board = await page.locator('#board').boundingBox();
  assert(Math.abs(board.height - board.width) < 2);
  assert(board.width >= 245);
}

(async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PIXEL_SORT_BROWSER,
    args: ['--autoplay-policy=no-user-gesture-required'],
  });
  try {
    const errors = [], remote = [];
    const watch = page => {
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (/^https?:/.test(request.url())) remote.push(request.url()); });
    };
    const probeAudio = () => {
      const Original = window.AudioContext;
      if (!Original) return;
      window.AudioContext = class extends Original {
        constructor() {
          super();
          this.probe = this.createAnalyser();
          this.probe.connect(this.destination);
          window.audioProbe = this;
        }
        createBufferSource() {
          const source = super.createBufferSource();
          const start = source.start.bind(source), stop = source.stop.bind(source);
          source.start = (at, offset) => {
            if (source.loop) {
              window.musicStarts ||= [];
              window.musicStarts.push({ offset, duration: source.buffer.duration });
            }
            return start(at, offset);
          };
          source.stop = () => {
            if (source.loop) window.musicStops = (window.musicStops || 0) + 1;
            return stop();
          };
          return source;
        }
        createGain() {
          const gain = super.createGain();
          const connect = gain.connect.bind(gain);
          gain.connect = node => connect(node === this.destination ? this.probe : node);
          return gain;
        }
      };
    };
    const phone = await browser.newContext({ viewport: { width: 360, height: 640 }, hasTouch: true, isMobile: true });
    await phone.addInitScript(probeAudio);
    const page = await phone.newPage();
    watch(page);
    await page.goto(url);
    await checkLayout(page, 360, 640);
    const layout = await page.evaluate(() => {
      const initial = new Int16Array(level.total).fill(-1);
      for (const group of level.groups) for (const cell of group.cells) {
        if (initial[cell] !== -1) throw Error('Overlapping groups');
        initial[cell] = group.color;
      }
      const correct = initial.filter((color, cell) => color === level.target[cell]).length;
      const counts = array => Array.from(array).reduce((out, color) => (out[color]++, out), Array(level.colors.length).fill(0));
      return { size: level.size, total: level.total, capacity: level.capacity,
        correct, remaining: initial.filter(color => color < 0).length,
        supply: counts(initial), needed: counts(level.target), groups: level.groups.length,
        guide: level.guide, rescue: level.rescueRoute, jam: level.jamRoute, sizes: level.groups.map(group => group.cells.length),
      };
    });
    assert.equal(layout.size, 32);
    assert.equal(layout.total, 1024);
    assert.equal(layout.capacity, 100);
    assert.equal(layout.correct, 0);
    assert.equal(layout.remaining, 0);
    assert.deepEqual(layout.supply, layout.needed);
    assert.equal(await readLoad(page), 0);
    assert.equal(await page.evaluate(() => Boolean(window.audioProbe)), false);
    if (screenshot) await page.screenshot({ path: screenshot });
    const ready = async current => {
      await current.getByRole('button', { name: 'Shuffle & Play' }).click();
      await current.waitForFunction(() => document.querySelector('#stage').dataset.phase === 'playing');
    };
    await ready(page);
    await page.waitForFunction(() => window.musicStarts?.length, null, { timeout: 6000 });
    const music = await page.evaluate(() => musicStarts[0]);
    assert.equal(music.offset, 0);
    assert(music.duration > 142 && music.duration < 144);
    await page.waitForFunction(() => {
      const board = document.querySelector('#board');
      const cell = Math.floor(level.size / 2) * level.size + Math.floor(level.size / 2);
      const side = board.width / level.size;
      const x = cell % level.size * side, y = Math.floor(cell / level.size) * side;
      const ctx = board.getContext('2d');
      const base = ctx.getImageData(x, y + Math.floor(side / 2), 1, 1).data;
      const gem = ctx.getImageData(x + Math.floor(side / 2), y + Math.floor(side * .7), 1, 1).data;
      const target = level.colors[level.target[cell]];
      return [1, 3, 5].every((offset, i) => base[i] === parseInt(target.slice(offset, offset + 2), 16))
        && [0, 1, 2].some(i => gem[i] !== base[i]);
    });
    if (process.env.PIXEL_SORT_SHUFFLE_SHOT) await page.screenshot({ path: process.env.PIXEL_SORT_SHUFFLE_SHOT });
    await page.locator('#zoom').tap();
    assert.equal(await page.locator('#zoom').getAttribute('aria-pressed'), 'true');
    await page.locator('#zoom').tap();
    const cdp = await phone.newCDPSession(page);
    const box = await page.locator('#board').boundingBox();
    const fingers = gap => [-1, 1].map((direction, id) => ({
      x: box.x + box.width / 2 + direction * gap, y: box.y + box.height / 2, id,
    }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: fingers(28) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: fingers(75) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.locator('#zoom[aria-pressed="true"]').waitFor();
    assert.equal(await readLoad(page), 0);
    if (process.env.PIXEL_SORT_ZOOM_SHOT) await page.screenshot({ path: process.env.PIXEL_SORT_ZOOM_SHOT });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: fingers(75) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: fingers(20) });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await page.locator('#zoom[aria-pressed="false"]').waitFor();
    assert.equal(await readLoad(page), 0);
    await clickPatch(page, layout.guide[0], true);
    await waitLoad(page, layout.sizes[layout.guide[0]]);
    await page.waitForTimeout(500);
    await clickPatch(page, layout.guide[1], true);
    const guideLoad = layout.guide.reduce((sum, id) => sum + layout.sizes[id], 0);
    await page.waitForFunction(load => parseInt(document.querySelector('#fill').textContent, 10) < load, guideLoad);
    await page.waitForFunction(() => {
      const context = window.audioProbe;
      if (!context) return false;
      const array = new Float32Array(context.probe.fftSize);
      context.probe.getFloatTimeDomainData(array);
      return array.some(value => Math.abs(value) > .004);
    }, null, { timeout: 6500 });
    await page.locator('#retry').tap();
    assert.equal(await page.locator('#retry').textContent(), 'Shuffle & Play');
    assert.equal(await page.evaluate(() => window.musicStops), 1);

    await ready(page);
    for (const id of layout.rescue.slice(0, -1)) await clickPatch(page, id, true);
    await waitLoad(page, layout.rescue.slice(0, -1).reduce((sum, id) => sum + layout.sizes[id], 0));
    await clickPatch(page, layout.rescue.at(-1), true);
    const spike = await readLoad(page);
    assert(spike > 100);
    await page.waitForFunction(() => parseInt(document.querySelector('#fill').textContent, 10) < 100);
    assert.equal(await page.locator('#result').isVisible(), false);
    await page.locator('#retry').tap();
    await ready(page);
    for (const id of layout.jam) await clickPatch(page, id, true);
    const jamLoad = layout.jam.reduce((sum, id) => sum + layout.sizes[id], 0);
    await waitLoad(page, jamLoad);
    await page.locator('#result').waitFor({ state: 'visible', timeout: 6000 });
    if (process.env.PIXEL_SORT_FULL_SHOT) await page.screenshot({ path: process.env.PIXEL_SORT_FULL_SHOT });
    await page.locator('#retry').tap();
    await waitLoad(page, 0);

    const desktop = await browser.newPage({ viewport: { width: 844, height: 390 } });
    watch(desktop);
    await desktop.addInitScript(probeAudio);
    await desktop.addInitScript(() => {
      const events = {};
      window.adMock = { state: 'loading', viewable: false, opened: [] };
      window.mraid = {
        getState: () => adMock.state, isViewable: () => adMock.viewable,
        addEventListener: (event, fn) => (events[event] ||= []).push(fn),
        open: url => adMock.opened.push(url),
      };
      adMock.fire = (event, value) => (events[event] || []).forEach(fn => fn(value));
    });
    await desktop.goto(url);
    await checkLayout(desktop, 844, 390);
    await desktop.locator('#auto').click();
    assert.equal(await desktop.locator('#auto').textContent(), 'Auto Play');
    await desktop.evaluate(() => {
      adMock.state = 'default';
      adMock.viewable = true;
      adMock.fire('ready');
    });
    await ready(desktop);
    await desktop.waitForFunction(() => window.musicStarts?.length);
    const boardBox = await desktop.locator('#board').boundingBox();
    await desktop.mouse.move(boardBox.x + boardBox.width / 2, boardBox.y + boardBox.height / 2);
    await desktop.mouse.wheel(0, -205);
    await desktop.locator('#zoom[aria-pressed="true"]').waitFor();
    assert.equal(await readLoad(desktop), 0);
    await desktop.locator('#zoom').click();
    await clickPatch(desktop, layout.guide[0]);
    await waitLoad(desktop, layout.sizes[layout.guide[0]]);
    await desktop.locator('#auto').click();
    await desktop.evaluate(() => { adMock.viewable = false; adMock.fire('viewableChange', false); });
    await desktop.waitForTimeout(380);
    const pausedLoad = await readLoad(desktop);
    await desktop.waitForTimeout(550);
    assert.equal(await readLoad(desktop), pausedLoad);
    assert.equal(await desktop.evaluate(() => window.musicStops), 1);
    await desktop.evaluate(() => { adMock.viewable = true; adMock.fire('viewableChange', true); });
    await desktop.waitForFunction(() => window.musicStarts?.length === 2 && musicStarts[1].offset > 0);
    await desktop.getByText('Picture complete!', { exact: true }).waitFor({ timeout: 150000 });
    await waitLoad(desktop, 0);
    assert.deepEqual(await desktop.evaluate(() => adMock.opened), []);
    await desktop.locator('#install').click();
    assert.match(await desktop.evaluate(() => adMock.opened[0]), /com\.quzizi\.juicyjourney\.google/);
    assert.deepEqual(remote, []);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ board: layout.size, pictureCells: layout.total, modules: layout.groups, initiallyCorrect: 0,
      capacity: layout.capacity, phone: '360x640', landscape: '844x390', manualRefill: true,
      visibleSocketColor: true, pinchInAndOut: true, wheelZoom: true, zoomDoesNotPickUpGems: true,
      overloadRecovery: spike, failedLoad: jamLoad, retry: true, autoFromManualState: true,
      viewabilityPause: true, musicRestoredAtPreviousOffset: true, musicDuration: music.duration,
      userInitiatedAudio: true, noRuntimeRequests: true, clickOnlyStoreCTA: true }));
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
