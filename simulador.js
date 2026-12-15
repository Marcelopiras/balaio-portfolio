'use strict';
const frame = document.querySelector('iframe');
const network = document.querySelector('#network');
const dialog = document.querySelector('dialog');
const examples = ['#acertos', '#voz', '#talhoes', '#presenca', '#sem-sinal'];
const exitLink = document.querySelector('header a');
if (new URLSearchParams(location.search).get('roteiro') === '1' && examples.includes(location.hash)) {
  exitLink.href = './index.html?etapa=' + location.hash.slice(1) + '#dia';
  exitLink.textContent = 'Voltar ao dia';
}
frame.src = 'demo/app.html?v=20261215' + (examples.includes(location.hash) ? location.hash : '');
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
    history.replaceState(null, '', location.pathname);
    location.reload();
  }
};
