// Cloudflare Web Analytics. Only the production origin may load the beacon.
(() => {
  'use strict';
  if (location.origin !== 'https://focusquiz.netlify.app') return;

  try {
    const key = 'focusquiz.analytics';
    const url = new URL(location.href);
    const setting = url.searchParams.get('analytics');
    if (setting !== null) {
      // Keep the original encoding and order of all other query parameters.
      const remaining = url.search.slice(1).split('&').filter(pair =>
        !new URLSearchParams(pair).has('analytics')
      );
      url.search = remaining.join('&');
      try {
        history.replaceState(history.state, '', url.href);
      } catch {
        // A restricted history API must not prevent opting out.
      }
      if (setting === 'off' || setting === 'on') {
        localStorage.setItem(key, setting);
      }
    }

    if (setting === 'off' || localStorage.getItem(key) === 'off') return;
    // The challenges redirect measures the destination only.
    if (document.querySelector('meta[http-equiv="refresh" i], script[data-cf-beacon]')) return;

    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({ token: '2b721276c17f4c7cb5f780418473cd19' });
    document.head.appendChild(beacon);
  } catch {
    // Skip analytics if storage or script injection is unavailable.
  }
})();
