// Cloudflare Web Analytics. Only the production origin may load the beacon.
(() => {
  'use strict';
  if (location.origin !== 'https://focusquiz.netlify.app') return;
  if (document.__fqAnalyticsStarted) return;
  document.__fqAnalyticsStarted = true;

  let setting;
  function notice(message) {
    if (typeof window === 'undefined' || window.top !== window) return;
    const show = () => {
      if (!document.body) return;
      const id = 'fq-analytics-notice';
      document.getElementById(id)?.remove();
      const box = document.createElement('div');
      box.id = id;
      box.translate = false;
      box.setAttribute('role', 'status');
      box.style.cssText = 'position:fixed;bottom:65px;left:12px;max-width:min(360px,calc(100vw - 24px));box-sizing:border-box;display:flex;align-items:center;gap:12px;background:#14213a;color:white;padding:10px 14px;border-radius:12px;font:14px/1.45 system-ui;z-index:2147483645';
      const close = document.createElement('button');
      close.type = 'button';
      close.textContent = '×';
      close.setAttribute('aria-label', 'Tanca');
      close.style.cssText = 'background:transparent;color:white;font:22px system-ui;border:none;padding:4px;cursor:pointer';
      close.onclick = () => box.remove();
      box.append(message, close);
      document.body.append(box);
    };
    if (document.body) show();
    else document.addEventListener('DOMContentLoaded', show, {once:true});
  }

  try {
    const key = 'focusquiz.analytics';
    const url = new URL(location.href);
    setting = url.searchParams.get('analytics');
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

    const preference = localStorage.getItem(key);
    const excluded = preference === 'off';
    const consent = 'focusquiz.metrics.v1';
    if (typeof window !== 'undefined') {
      // A loaded beacon cannot be unloaded safely during an exercise.
      const sync = () => {
        try {
          const nowOff = localStorage.getItem(key) === 'off' || localStorage.getItem(consent) !== 'yes';
          if (nowOff && document.querySelector('script[data-cf-beacon]')) {
            notice('Cloudflare ja estava carregat. Desa la feina i torna a obrir aquesta pestanya per aplicar l’exclusió.');
          } else if (nowOff !== excluded) {
            notice('La preferència d’analítica ha canviat. Recarrega la pàgina quan hagis acabat.');
          }
        } catch { /* No storage access. */ }
      };
      window.addEventListener('storage', e => {
        if (e.key === key || e.key === consent || e.key === null) sync();
      });
      window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
    }
    if (setting === 'off' && !excluded) {
      notice('No s’ha desat l’exclusió. Aquesta pàgina no es comptarà.');
      return;
    }
    if (excluded) {
      if (setting) notice('Visites excloses en aquest navegador. Tanca les pestanyes anteriors de FocusQuiz.');
      return;
    }
    if (localStorage.getItem(consent) !== 'yes') {
      if (setting) notice('Estadístiques desactivades. Consulta les preferències de privacitat.');
      return;
    }
    // A diagnostic visit never loads the beacon, even when tracking is on.
    if (setting === 'check') {
      notice('Seguiment activat en aquest navegador. Aquesta comprovació no es compta.');
      return;
    }
    if (setting === 'on' && preference === 'on') notice('Seguiment reactivat en aquest navegador.');
    // The challenges redirect measures the destination only.
    if (document.querySelector('meta[http-equiv="refresh" i], script[data-cf-beacon]')) return;

    const beacon = document.createElement('script');
    beacon.type = 'module';
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.dataset.cfBeacon = JSON.stringify({ token: '2b721276c17f4c7cb5f780418473cd19' });
    document.head.appendChild(beacon);
  } catch {
    if (setting) notice('No s’ha pogut comprovar la preferència. Revisa els permisos d’emmagatzematge del navegador.');
  }
})();
