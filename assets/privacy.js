(() => {
  if (window.top !== window) return;
  const key = 'focusquiz.metrics.v1';
  const legal = document.getElementById('fq-preferences');
  const box = legal || document.createElement('aside');
  const add = (tag, text) => {
    const node = document.createElement(tag);
    node.textContent = text;
    box.append(node);
    return node;
  };
  if (!legal) {
    box.id = 'fq-privacy';
    document.body.append(box);
  }
  function compact() {
    box.replaceChildren();
    box.className = 'fq-compact';
    add('a','Privacitat').href = '/legal.html';
  }
  function display() {
    box.replaceChildren();
    let value, excluded;
    try {
      value = localStorage.getItem(key);
      excluded = localStorage.getItem('focusquiz.analytics') === 'off';
    } catch {
      if (!legal) return compact();
      add('p','Emmagatzematge no disponible.');
      return;
    }
    if (!legal && (value || excluded || location.origin !== 'https://focusquiz.netlify.app')) return compact();
    box.className = 'fq-options';
    if (!legal) add('a','Privacitat i galetes').href = '/legal.html';
    if (excluded) {
      add('p','Aquest navegador està exclòs. Per treure l’exclusió, obre el web amb ?analytics=on.');
    } else if (legal) {
      add('strong',value === 'yes' ? 'Estadístiques acceptades' : 'Estadístiques desactivades');
    }
    add('p','Desem dades al navegador per fer funcionar el web. Ens permets mesurar les visites amb Cloudflare? Si ets menor, tria «Rebutja» o consulta un adult.');
    for (const [choice,label] of [['no','Rebutja'],['yes','Accepta']]) {
      const button = add('button',label);
      button.type = 'button';
      button.onclick = () => {
        try { localStorage.setItem(key,choice); }
        catch { add('p','Emmagatzematge no disponible.'); return; }
        if (legal) location.reload();
        else compact();
      };
    }
  }
  display();
  window.addEventListener('storage', e => {
    if (!e.key || e.key === key || e.key === 'focusquiz.analytics') display();
  });
  if (!legal) return;

  // Delete only known learning data, never Supabase sessions or consent settings.
  const keys = new Set([
    'lastStudent','students','focusquiz-active-student-id','focusquiz-daily-profiles-v2',
    'focusquiz-daily-profile-v1','focusquiz.family.v1','focusquiz.primaria.v1',
    'focusquiz.flashcards.progress','focus-math-results-v1','focus-results','focus-results-v1',
    'focusResults','focus-academy-results','focus-math-results','fqProfile','progress',
    'bar2FocusResults','focusquizResults','focusmind-results-v1','focusbattle-debug',
    'focusbattle-device-id','fq_capsula_suma_prefs'
  ]);
  document.getElementById('fq-erase').onsubmit = event => {
    event.preventDefault();
    const status = document.getElementById('fq-status');
    try {
      for (const store of [localStorage,sessionStorage]) {
        for (const name of Object.keys(store)) {
          if (keys.has(name) || name.startsWith('focusbattle:')) store.removeItem(name);
        }
      }
      event.target.reset();
      status.textContent = 'S’han esborrat les dades locals indicades.';
    } catch { status.textContent = 'No s’ha pogut completar l’esborrat.'; }
  };
})();
