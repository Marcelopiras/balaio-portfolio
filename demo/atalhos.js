// Atalhos da demonstração. Nenhuma etapa salva dados automaticamente.
(() => {
  const offline = location.hash === '#sem-sinal';
  const person = { '#ana': 'Ana Souza', '#diarias': 'Pedro Alves' }[location.hash];
  const menu = ['#menu', '#offline'].includes(location.hash);
  if (!offline && !person && !menu && !['#presenca', '#servicos'].includes(location.hash)) return;

  const root = document.getElementById('root');
  const actions = menu ? ['Abrir menu'] : person ? ['Acertar'] : offline ? ['Registrar colheita', 'Lançar colheita'] : [location.hash === '#servicos' ? 'Diárias e serviços' : 'Registrar presença'];
  const observer = new MutationObserver(advance);
  const timeout = setTimeout(() => observer.disconnect(), 8000);
  function stop() {
    observer.disconnect();
    clearTimeout(timeout);
  }
  function advance() {
    const buttons = [...root.querySelectorAll('button')];
    const find = text => buttons.find(item => item.textContent.trim() === text && item.getClientRects().length);
    // Em telas largas o primeiro clique já abre o formulário de colheita.
    if (offline && find('Salvar colheita')) {
      stop();
      parent.postMessage('inicio-sem-sinal', '*');
      return;
    }
    if (!actions.length) {
      if (menu && location.hash === '#offline') {
        const prepare = [...root.querySelectorAll('a')].find(item => item.textContent.includes('Verificar acesso offline'));
        if (prepare) { stop(); prepare.click(); }
        return;
      }
      if (!person) return;
      const details = buttons.find(item => item.getAttribute('aria-label') === 'Detalhes de ' + person);
      if (!details) return;
      stop();
      if (details.getAttribute('aria-expanded') === 'false') details.click();
      return;
    }
    const button = menu ? root.querySelector('button[aria-label="Abrir menu"]') : find(actions[0]);
    if (!button || button.disabled) return;
    actions.shift();
    if (!offline && !person && location.hash !== '#offline') stop();
    button.click();
  }
  observer.observe(root, {subtree:true, childList:true, attributes:true});
  advance();
})();
