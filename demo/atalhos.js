// Atalhos da demonstração. Nenhuma etapa salva dados automaticamente.
(() => {
  const offline = location.hash === '#sem-sinal';
  const person = { '#ana': 'Ana Souza', '#diarias': 'Pedro Alves' }[location.hash];
  const menu = ['#menu', '#offline'].includes(location.hash);
  const seasons = ['#safra', '#comparacao', '#movimentos'].includes(location.hash);
  const actions = {
    '#safra': ['Safras', 'Painel'],
    '#comparacao': ['Safras', 'Comparar safras'],
    '#movimentos': ['Safras', 'Despesas, estoque e vendas'],
    '#extrato': ['Rosa Santos', 'Ver extrato do período'],
    '#complemento': ['Rosa Santos', '+ Adicionar complemento'],
    '#pagamento': ['Selecionar'],
    '#presenca': ['Registrar presença'],
    '#servicos': ['Diárias e serviços'],
    '#sem-sinal': ['Registrar colheita', 'Lançar colheita'],
  }[location.hash] || (menu ? ['Abrir menu'] : person ? ['Selecionar'] : null);
  if (!actions) return;

  const root = document.getElementById('root');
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
      const details = buttons.find(item => item.getAttribute('aria-label')?.startsWith('Detalhes de ' + person));
      if (!details) return;
      stop();
      if (details.getAttribute('aria-expanded') === 'false') details.click();
      return;
    }
    const selector = {
      'Safras': '.season-trigger[aria-label^="Safras Café"]',
      'Painel': 'button[aria-label="Painel de Café 2026/27"]',
      'Rosa Santos': 'button.closed-payment-toggle[aria-label^="Rosa Santos"]',
      'Abrir menu': 'button[aria-label="Abrir menu"]',
    }[actions[0]];
    const button = selector ? document.querySelector(selector) : seasons
      ? [...document.querySelectorAll('dialog.seasons button')].find(b => b.textContent.trim() === actions[0])
      : find(actions[0]);
    if (!button || button.disabled) return;
    actions.shift();
    if (!actions.length && !offline && !person && location.hash !== '#offline') stop();
    button.click();
  }
  observer.observe(seasons ? document.body : root, {subtree:true, childList:true, attributes:true});
  advance();
})();
