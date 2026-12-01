(function (factory) {
  var api = factory();
  if (typeof module === 'object' && module && module.exports) module.exports = api;
  if (typeof define === 'function' && define.amd) define([], function () { return api; });
  if (typeof window !== 'undefined') window.IslandRules = api;
}(function () {
  'use strict';
  const cols = 7, rows = 9, size = cols * rows;
  const families = Object.freeze(['juice','bread','coffee','dessert','tea','fruit']);
  const suppliers = Object.freeze({
    'gen-cold': Object.freeze(['juice','fruit']),
    'gen-bake': Object.freeze(['bread','dessert']),
    'gen-brew': Object.freeze(['coffee','tea'])
  });
  const gens = ['gen-cold','gen-bake','gen-brew'];
  function spec(id, person, a, al, b, bl, reward) {
    return Object.freeze({id, person, needs: Object.freeze([
      Object.freeze({kind:a, level:al}), Object.freeze({kind:b, level:bl})
    ]), reward});
  }
  const orders = Object.freeze({
    0:spec(0,'zuri','juice',2,'bread',2,120),
    1:spec(1,'kai','coffee',3,'dessert',2,160),
    2:spec(2,'chloe','tea',3,'fruit',3,200)
  });
  const own = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
  const resource = k => k === 'energy' || k === 'gem';
  const cap = k => resource(k) ? 2 : families.includes(k) ? 3 : 0;
  const index = i => Number.isInteger(i) && i >= 0 && i < size;
  const oidOK = i => Number.isInteger(i) && i >= 0 && i < 3;
  const count = n => Number.isSafeInteger(n) && n >= 0;
  const bad = reason => ({ok:false, reason});
  const id = (s,prefix) => prefix + (++s.serial);
  const make = (s,kind,level) => ({uid:id(s,'i'),kind,level});
  const distance = (a,b) => Math.abs(a % cols - b % cols) + Math.abs(Math.floor(a / cols) - Math.floor(b / cols));
  const center = 31;
  function create(seed = 1) {
    const s = {board:[],energy:30,gems:0,coins:0,orders:[],earned:0,pendingRewards:{},serial:0,seed:seed >>> 0,phase:'play',merges:0,actions:0};
    const e = 'energy', g = 'gem', j = 'juice', b = 'bread', c = 'coffee', d = 'dessert', t = 'tea', f = 'fruit', n = null;
    const preset=[
      ['gen-cold0','gen-bake0','gen-brew0','energy1','energy1','gem1','gem1'],
      ['juice1','juice1','juice3','coffee1','coffee2','gem1','gem2'],
      ['coffee1','coffee1','tea1','tea2','tea1','tea1','energy1'],
      ['dessert1','dessert1','dessert3','bread1','bread3','juice1','gem1'],
      ['bread1','bread1','juice1','juice1','bread1','bread1','dessert1'],
      ['dessert1','dessert1','coffee1','tea1','fruit1','fruit2','energy1'],
      ['fruit1','fruit1','fruit1','dessert1','fruit1','fruit1','energy1'],
      ['bread3','bread1','juice3','coffee1','dessert3',null,null],
      [null,null,null,null,null,null,null]
    ];
    s.board=preset.flat().map(token=>token===null?null:make(s,token.slice(0,-1),Number(token.slice(-1))));
    s.orders = [0,1,2].map(i => ({...orders[i], needs:orders[i].needs.map(x => ({...x})), status:'open'}));
    return s;
  }
  function find(s,kind,level) {
    return s.board.findIndex(x => x && x.kind === kind && x.level === level);
  }
  function matches(a,b) {
    return !!(a && b && a.kind === b.kind && a.level === b.level);
  }
  function picks(s,oid) {
    if (!oidOK(oid) || s.orders[oid].status !== 'open') return null;
    const items = [];
    for (const need of orders[oid].needs) {
      const i = s.board.findIndex((x,j) => matches(x,need) && !items.some(p => p.index === j));
      if (i < 0) return null;
      items.push({index:i,item:s.board[i]});
    }
    return items;
  }
  const ready = (s,oid) => picks(s,oid) !== null;
  const needed = (s,item) => s.orders.some((o,i) => o.status === 'open' && orders[i].needs.some(n => matches(n,item)));
  function move(s,from,to) {
    if (s.phase !== 'play') return bad('terminal');
    if (!index(from) || !index(to)) return bad('invalid-index');
    if (from === to) return bad('same-cell');
    const a = s.board[from], b = s.board[to];
    if (!a) return bad('empty');
    if (own(suppliers,a.kind) || (b && own(suppliers,b.kind))) return bad('stationary');
    let kind, item = a;
    if (matches(a,b)) {
      if (a.level >= cap(a.kind)) return bad('max-level');
      item = make(s,a.kind,a.level + 1);
      kind = 'merge';
      s.board[from] = null;
      s.merges++;
    } else {
      kind = b ? 'swap' : 'move';
      s.board[from] = b;
    }
    s.board[to] = item;
    s.actions++;
    check(s);
    return {ok:true,kind,from,to,a,b,item};
  }
  function serve(s,oid) {
    if (s.phase !== 'play') return bad('terminal');
    if (!oidOK(oid)) return bad('invalid-order');
    if (s.orders[oid].status !== 'open') return bad('not-open');
    const items = picks(s,oid);
    if (!items) return bad('not-ready');
    const {person,reward} = orders[oid], transaction = id(s,'t');
    for (const p of items) s.board[p.index] = null;
    s.orders[oid].status = 'serving';
    s.pendingRewards[transaction] = {oid,total:reward,arrived:0};
    s.earned += reward;
    s.actions++;
    check(s);
    return {ok:true,orderId:oid,person,items,reward,transaction};
  }
  function settleReward(s,transaction,amount) {
    if (!Number.isInteger(amount) || amount <= 0) return bad('invalid-amount');
    if (typeof transaction !== 'string' || !own(s.pendingRewards,transaction)) return bad('invalid-transaction');
    const p = s.pendingRewards[transaction];
    const actual = Math.min(amount,p.total - p.arrived);
    s.coins += actual;
    p.arrived += actual;
    if (p.arrived === p.total) {
      s.orders[p.oid].status = 'complete';
      delete s.pendingRewards[transaction];
    }
    check(s);
    return {ok:true,transaction,orderId:p.oid,amount:actual};
  }
  function claim(s,i) {
    if (s.phase !== 'play') return bad('terminal');
    if (!index(i)) return bad('invalid-index');
    const item = s.board[i];
    if (!item || !resource(item.kind)) return bad('not-resource');
    const currency = item.kind === 'gem' ? 'gems' : 'energy';
    const amount = 15 * item.level;
    s[currency] += amount;
    s.board[i] = null;
    s.actions++;
    check(s);
    return {ok:true,index:i,item,amount,currency};
  }
  function demands(s) {
    const list = [];
    for (let i = 0; i < 3; i++) {
      if (s.orders[i].status !== 'open') continue;
      for (const n of orders[i].needs) {
        if (find(s,n.kind,n.level) >= 0) continue;
        let mass = 0;
        for (const x of s.board) if (x && x.kind === n.kind && x.level < n.level) mass += 2 ** (x.level - 1);
        list.push({kind:n.kind,level:n.level,deficit:Math.max(0,2 ** (n.level - 1) - mass)});
      }
    }
    return list;
  }
  function generate(s,i) {
    if (s.phase !== 'play') return bad('terminal');
    if (!index(i)) return bad('invalid-index');
    const gen = s.board[i];
    if (!gen || !own(suppliers,gen.kind)) return bad('not-supplier');
    const choices = demands(s).filter(n => suppliers[gen.kind].includes(n.kind));
    if (!choices.length) return bad('no-demand');
    if (s.energy <= 0) return bad('no-energy');
    let to = -1, best = Infinity;
    for (let j = 0; j < size; j++) {
      if (s.board[j] !== null) continue;
      const dist = distance(i,j);
      if (dist < best) { best = dist; to = j; }
    }
    if (to < 0) return bad('full');
    const max = Math.max(...choices.map(n => n.deficit));
    const tied = choices.filter(n => n.deficit === max);
    let pick = 0;
    if (tied.length > 1) {
      s.seed = (Math.imul(s.seed,1664525) + 1013904223) >>> 0;
      pick = Math.floor(s.seed / 4294967296 * tied.length);
    }
    const item = make(s,tied[pick].kind,1);
    s.board[to] = item;
    s.energy--;
    s.actions++;
    check(s);
    return {ok:true,from:i,to,item,cost:1};
  }
  function pair(s,accept) {
    let result = null, best = -Infinity;
    for (let to = 0; to < size; to++) {
      const x = s.board[to];
      if (!x || x.level >= cap(x.kind) || !accept(x)) continue;
      for (let from = 0; from < size; from++) {
        if (from === to || !matches(x,s.board[from])) continue;
        const score = x.level * 100 - distance(to,center) * 10 - distance(from,center);
        if (score > best) { best = score; result = {kind:'merge',from,to}; }
      }
    }
    return result;
  }
  function collect(s,kind) {
    const high = find(s,kind,2);
    if (high >= 0) return {kind:'claim',index:high};
    const low = find(s,kind,1);
    if (low < 0) return null;
    return pair(s,x => x.kind === kind) || {kind:'claim',index:low};
  }
  function plan(s) {
    for (let i = 0; i < 3; i++) if (ready(s,i)) return {kind:'serve',orderId:i};
    const list = demands(s);
    if (!list.length) return null;
    const lead=s.orders.find(o=>o.status==='open');
    const primary=lead?list.filter(n=>lead.needs.some(w=>w.kind===n.kind&&w.level===n.level)):list;
    const merge = pair(s,x => primary.some(n => n.kind === x.kind && x.level < n.level)) || pair(s,x => list.some(n => n.kind === x.kind && x.level < n.level));
    if (merge) return merge;
    if (s.energy < 3) {
      const energy = collect(s,'energy');
      if (energy) return energy;
    }
    if (s.energy <= 0) return null;
    let supplier = -1, best = 0;
    for (let i = 0; i < gens.length; i++) {
      for (const n of list) {
        if (n.deficit > best && suppliers[gens[i]].includes(n.kind)) {
          best = n.deficit;
          supplier = i;
        }
      }
    }
    if (supplier < 0) return null;
    if (s.board.includes(null)) return {kind:'generate',index:supplier};
    // Make room without sacrificing an exact order item if possible.
    return collect(s,'energy') || collect(s,'gem') ||
      pair(s,x => !needed(s,x) || s.board.filter(y => matches(x,y)).length >= 3) ||
      pair(s,() => true);
  }
  const serving = s => s.orders.some(o => o.status === 'serving');
  function nextAction(s) {
    return s.phase === 'play' && !serving(s) ? plan(s) : null;
  }
  function check(s) {
    if (s.phase === 'success' || serving(s)) return s.phase;
    if (s.orders.every(o => o.status === 'complete') && !Object.keys(s.pendingRewards).length) s.phase = 'success';
    else s.phase = plan(s) ? 'play' : 'failure';
    return s.phase;
  }
  function validate(s) {
    const errors = [];
    if (!s || typeof s !== 'object') return {ok:false,errors:['state']};
    for (const k of ['energy','gems','coins','earned','serial','seed','merges','actions']) if (!count(s[k])) errors.push(k);
    if (s.seed > 4294967295) errors.push('seed-range');
    if (s.merges > s.actions) errors.push('merge-count');
    if (!['play','success','failure'].includes(s.phase)) errors.push('phase');
    if (!Array.isArray(s.board) || s.board.length !== size) errors.push('board-length');
    if (Array.isArray(s.board)) {
      const uids = new Set();
      for (let i = 0; i < Math.max(size,s.board.length); i++) {
        const x = s.board[i], gen = !!(x && own(suppliers,x.kind));
        if (i < gens.length ? !gen || x.kind !== gens[i] : gen) errors.push('supplier:' + i);
        if (x === null) continue;
        if (!x || typeof x !== 'object' || typeof x.uid !== 'string' || !x.uid ||
            typeof x.kind !== 'string' || !Number.isInteger(x.level) ||
            (gen ? x.level !== 0 : x.level < 1 || x.level > cap(x.kind))) errors.push('item:' + i);
        if (x && typeof x.uid === 'string') {
          if (uids.has(x.uid)) errors.push('duplicate-uid:' + x.uid);
          uids.add(x.uid);
        }
      }
    }
    const ledger = s.pendingRewards, arrivals = [0,0,0], pending = [0,0,0];
    if (!ledger || typeof ledger !== 'object' || Array.isArray(ledger) ||
        (Object.getPrototypeOf(ledger) !== Object.prototype && Object.getPrototypeOf(ledger) !== null)) errors.push('pending-rewards');
    else for (const key of Object.keys(ledger)) {
      const p = ledger[key];
      if (!/^t[1-9][0-9]*$/.test(key) || Number(key.slice(1)) > s.serial ||
          !p || !oidOK(p.oid) || p.total !== orders[p.oid].reward || !count(p.arrived) || p.arrived >= p.total) {
        errors.push('transaction:' + key);
      } else {
        pending[p.oid]++;
        arrivals[p.oid] += p.arrived;
      }
    }
    if (!Array.isArray(s.orders) || s.orders.length !== 3) errors.push('orders-length');
    let earned = 0, coins = 0, complete = 0;
    for (let i = 0; i < 3; i++) {
      const o = Array.isArray(s.orders) ? s.orders[i] : null, d = orders[i];
      if (!o || o.id !== i || o.person !== d.person || o.reward !== d.reward ||
          !Array.isArray(o.needs) || o.needs.length !== d.needs.length || !d.needs.every((n,j) => matches(n,o.needs[j])) ||
          !['open','serving','complete'].includes(o.status)) { errors.push('order:' + i); continue; }
      if (pending[i] !== (o.status === 'serving' ? 1 : 0)) errors.push('order-ledger:' + i);
      if (o.status !== 'open') earned += d.reward;
      if (o.status === 'serving') {
        coins += arrivals[i];
        if (s.phase !== 'play') errors.push('serving-phase:' + i);
      }
      if (o.status === 'complete') { coins += d.reward; complete++; }
    }
    if (s.earned !== earned || s.coins !== coins) errors.push('reward-totals');
    if ((s.phase === 'success') !== (complete === 3)) errors.push('success-phase');
    return {ok:errors.length === 0,errors};
  }
  return {config:Object.freeze({cols,rows,families,suppliers}),orders,create,find,matches,ready,needed,move,serve,settleReward,claim,generate,nextAction,check,validate};
}));