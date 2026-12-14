(() => {
  'use strict';
  const id = 'G-TRHCSMEXH4';
  const root = '/balaio-portfolio/';
  const simulator = location.pathname === root + 'simulador.html';
  if (location.origin !== 'https://marcelopiras.github.io' || window.top !== window ||
      (!simulator && location.pathname !== root && location.pathname !== root + 'index.html')) return;

  const key = 'balaio-portfolio:estatisticas:v1';
  const clickKey = 'balaio-portfolio:experimentar';
  const settings = document.querySelector('#cookies');
  const panel = document.createElement('aside');
  panel.id = 'preferencias';
  panel.setAttribute('aria-label', 'Cookies de estatísticas');
  panel.innerHTML = `
    <p>Podemos usar cookies do Google Analytics para medir visitas, tempo de navegação e aberturas do simulador? Você pode mudar sua escolha em <strong>Cookies</strong> a qualquer momento.</p>
    <div><button type="button" value="no">Recusar</button><button type="button" value="yes">Aceitar</button></div>`;
  document.body.append(panel);
  settings.hidden = false;
  settings.setAttribute('aria-controls', panel.id);
  let active = false;
  let loaded = false;

  function preference() {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function gtag() { window.dataLayer.push(arguments); }

  function enable() {
    if (active) return;
    active = true;
    window['ga-disable-' + id] = false;
    if (loaded) {
      gtag('consent', 'update', {analytics_storage: 'granted'});
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', {
      analytics_storage: 'granted', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    // Não encaminhar parâmetros livres, fragmentos ou o caminho da página de origem.
    gtag('set', {
      page_location: location.origin + root + (simulator ? 'simulador.html' : ''),
      page_referrer: document.referrer ? new URL(document.referrer).origin : '',
      cookie_domain: 'none', cookie_path: root, cookie_prefix: 'balaio',
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    gtag('js', new Date());
    gtag('config', id);
    if (simulator) {
      gtag('event', 'abrir_simulador');
      try {
        const clicked = Number(sessionStorage.getItem(clickKey));
        sessionStorage.removeItem(clickKey);
        if (clicked && Date.now() - clicked < 30000) gtag('event', 'experimentar_balaio');
      } catch { /* A abertura continua mensurável sem armazenamento de sessão. */ }
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  }

  function disable() {
    active = false;
    window['ga-disable-' + id] = true;
    for (const entry of document.cookie.split(';')) {
      const name = entry.trim().split('=')[0];
      if (name === 'balaio_ga' || name === 'balaio_ga_' + id.slice(2)) {
        document.cookie = name + '=; Max-Age=0; Path=' + root;
      }
    }
  }

  function apply(choice) {
    panel.hidden = choice === 'yes' || choice === 'no';
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    if (choice === 'yes') enable();
    else if (active || choice === 'no') disable();
  }

  settings.onclick = () => {
    panel.hidden = false;
    settings.setAttribute('aria-expanded', 'true');
    panel.querySelector('button').focus();
  };
  panel.onclick = event => {
    const choice = event.target.value;
    if (!['yes', 'no'].includes(choice)) return;
    try { localStorage.setItem(key, choice); } catch { /* Só nesta página. */ }
    apply(choice);
    settings.focus({preventScroll: true});
  };
  document.addEventListener('click', event => {
    const link = event.target.closest('a.button[href^="simulador.html"]:not([href*="#"])');
    if (!active || !link || event.defaultPrevented) return;
    // A troca de página pode interromper o envio. Confirme o clique na chegada.
    try { sessionStorage.setItem(clickKey, String(Date.now())); } catch { /* Opcional. */ }
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(preference());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) apply(preference());
  });
  apply(preference());
})();
