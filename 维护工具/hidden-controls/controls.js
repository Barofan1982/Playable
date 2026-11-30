(() => {
  'use strict';
  const owner = window;
  const installed = new WeakSet();
  const autoButton = () => document.querySelector('#auto,#autoBtn,#autoButton');
  const retryButton = () => document.querySelector('#retry,#retryBtn,#retryButton');
  function command(reset) {
    const pause = document.getElementById('pause');
    const button = reset ? retryButton() : (pause && !pause.hidden ? pause : autoButton());
    if (button && !button.disabled) button.click();
  }
  function attach(win) {
    let doc;
    try { doc = win.document; } catch { return; }
    if (installed.has(doc)) return;
    installed.add(doc);
    const touches = new Map();
    let timer, consumed = false, moving = false, pending = [], replaying = false, suppressUntil = 0;
    const stop = e => { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); };
    const end = () => { clearTimeout(timer); touches.clear(); pending = []; moving = consumed = false; };
    function flush() {
      const events = pending.splice(0);
      replaying = true;
      try {
        for (const [target, event] of events) if (target.isConnected) target.dispatchEvent(event);
      } finally { replaying = false; }
    }
    function defer(e) {
      // Leave default touch processing enabled so short taps keep their native click.
      const event = new e.constructor(e.type, e);
      pending.push([e.target, event]);
      e.stopImmediatePropagation();
    }
    function schedule() {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (moving || consumed || !touches.size || touches.size > 2 || doc.hidden) return;
        consumed = true;
        pending = [];
        command(touches.size === 2);
      }, 650);
    }
    function key(e) {
      if (e.ctrlKey || e.metaKey || e.altKey || e.target?.isContentEditable ||
          /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName)) return;
      if (e.code !== 'Space' && e.key !== ' ' && e.key !== 'Backspace') return;
      stop(e);
      if (!e.repeat) command(e.key === 'Backspace');
    }
    win.addEventListener('keydown', key, true);
    const listen = (name, fn) => win.addEventListener(name, fn, {capture:true, passive:false});
    listen('pointerdown', e => {
      if (replaying || e.pointerType !== 'touch') return;
      if (!touches.size && e.target.closest?.('button,a,input,select,textarea,[role="button"]')) return;
      // A drag remains native after the movement threshold. Avoid deferring a second contact during a drag.
      if (moving) return;
      touches.set(e.pointerId, {x:e.clientX, y:e.clientY});
      if (consumed) { stop(e); return; }
      defer(e);
      schedule();
    });
    listen('touchstart', e => {
      if (!replaying && touches.size && !moving) {
        if (consumed) stop(e); else defer(e);
      }
    });
    listen('pointermove', e => {
      if (replaying || !touches.has(e.pointerId) || moving) return;
      if (consumed) { stop(e); return; }
      const p = touches.get(e.pointerId);
      if (Math.hypot(e.clientX-p.x,e.clientY-p.y) < 8) { e.stopImmediatePropagation(); return; }
      clearTimeout(timer); moving = true; flush();
    });
    listen('touchmove', e => {
      if (!replaying && touches.size && !moving) {
        if (consumed) stop(e); else e.stopImmediatePropagation();
      }
    });
    function release(e) {
      if (replaying || !touches.has(e.pointerId)) return;
      clearTimeout(timer);
      if (consumed) { stop(e); suppressUntil = performance.now()+450; }
      else { flush(); moving = true; }
      touches.delete(e.pointerId);
      if (!touches.size) end();
    }
    listen('pointerup', release);
    listen('pointercancel', e => {
      if (!touches.has(e.pointerId)) return;
      if (!moving) { stop(e); suppressUntil = performance.now()+450; }
      end();
    });
    listen('touchend', e => { if (consumed || performance.now()<suppressUntil) stop(e); });
    listen('click', e => { if (e.isTrusted && performance.now()<suppressUntil) stop(e); });
    listen('contextmenu', e => { if (touches.size || performance.now()<suppressUntil) stop(e); });
    doc.addEventListener('visibilitychange', () => { if (doc.hidden) end(); });
    win.addEventListener('pagehide', end);
  }
  attach(owner);
  function installFrames() {
    for (const frame of document.querySelectorAll('iframe')) attach(frame.contentWindow);
  }
  document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') installFrames(); }, true);
  document.addEventListener('DOMContentLoaded', installFrames);
})();
