// Atalhos da demonstração. Nenhuma etapa salva dados automaticamente.
(() => {
  const offline = location.hash === '#sem-sinal';
  if (!offline && location.hash !== '#presenca') return;

  const root = document.getElementById('root');
  const actions = offline ? ['Registrar colheita', 'Lançar colheita'] : ['Registrar presença'];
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
    if (!actions.length) return;
    const button = find(actions[0]);
    if (!button || button.disabled) return;
    actions.shift();
    if (!offline) stop();
    button.click();
  }
  observer.observe(root, {subtree:true, childList:true, attributes:true});
  advance();
})();
