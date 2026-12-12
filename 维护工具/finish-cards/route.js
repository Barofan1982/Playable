function bindIslandEndcard(btn, canOpen) {
  let lockedUntil = -Infinity;

  btn.addEventListener('click', function (event) {
    if (event.isTrusted !== true || btn.disabled ||
        performance.now() < lockedUntil || !canOpen()) return;

    const android = /android/i.test(navigator.userAgent) ||
      navigator.userAgentData?.platform === 'Android';
    const url = android
      ? 'https://play.google.com/store/apps/details?id=com.quzizi.juicyjourney.google'
      : 'https://apps.apple.com/app/id6790619552';

    if ('mraid' in window) {
      try {
        const api = window.mraid;
        if (!api) return;

        if (typeof api.getState === 'function') {
          const state = api.getState();
          if (state === 'loading' || state === 'hidden') return;
        }

        if (typeof api.isViewable === 'function' && !api.isViewable()) return;
        if (typeof api.open !== 'function') return;

        lockedUntil = performance.now() + 1200;
        api.open(url);
      } catch {
        // Never fall back to a browser open when MRAID is present.
      }
      return;
    }

    lockedUntil = performance.now() + 1200;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  return function resetLock() {
    lockedUntil = -Infinity;
  };
}