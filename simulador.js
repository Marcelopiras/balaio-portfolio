'use strict';
const frame = document.querySelector('iframe');
const network = document.querySelector('#network');
const dialog = document.querySelector('dialog');
const examples = ['#safra', '#comparacao', '#movimentos', '#motivo', '#servico', '#volume', '#extrato', '#complemento', '#pagamento', '#inicio', '#menu', '#offline', '#colheita', '#servicos', '#frequencia', '#pagar', '#quitados', '#mercado', '#equipe', '#mapa', '#vales', '#configuracoes', '#avisos', '#relatorios', '#ana', '#diarias', '#acertos', '#voz', '#talhoes', '#presenca', '#sem-sinal'];
const exitLink = document.querySelector('header a');
const params = new URLSearchParams(location.search);
const screenName = params.get('tela');
if (params.get('roteiro') === '1' && examples.includes(location.hash)) {
  const step = location.hash === '#acertos' ? 'ana' : location.hash.slice(1);
  exitLink.href = './index.html?etapa=' + step + '#dia';
  exitLink.textContent = 'Voltar ao dia';
} else if (screenName && /^[a-z-]{1,30}$/.test(screenName)) {
  const device = params.get('modo') === 'pc' ? 'pc' : 'celular';
  exitLink.href = './index.html?tela=' + screenName + '&modo=' + device + '#telas';
  exitLink.textContent = 'Voltar às telas';
}
frame.src = 'demo/app.html?v=326' + (examples.includes(location.hash) ? location.hash : '');
network.onclick = () => {
  const offline = network.getAttribute('aria-pressed') === 'false';
  network.setAttribute('aria-pressed',String(offline));
  network.textContent = offline ? 'Voltar ao sinal' : 'Simular sem sinal';
  frame.contentWindow.postMessage(offline ? 'simular-offline' : 'simular-online', '*');
};
window.addEventListener('message', event => {
  if (event.source !== frame.contentWindow) return;
  if (event.data === 'sair-demo') location.assign(exitLink.href);
  if (event.data === 'inicio-sem-sinal' && location.hash === '#sem-sinal' &&
      network.getAttribute('aria-pressed') === 'false') network.click();
});
document.querySelector('#reset').onclick = () => {
  dialog.returnValue = '';
  dialog.showModal();
};
dialog.onclose = () => {
  if (dialog.returnValue === 'reset') {
    history.replaceState(null, '', location.pathname + (screenName ? location.search : ''));
    location.reload();
  }
};
