'use strict';
const frame = document.querySelector('iframe');
const network = document.querySelector('#network');
const dialog = document.querySelector('dialog');
const examples = ['#acertos', '#voz', '#talhoes'];
frame.src = 'demo/app.html?v=20261214r2' + (examples.includes(location.hash) ? location.hash : '');
network.onclick = () => {
  const offline = network.getAttribute('aria-pressed') === 'false';
  network.setAttribute('aria-pressed',String(offline));
  network.textContent = offline ? 'Voltar ao sinal' : 'Simular sem sinal';
  frame.contentWindow.postMessage(offline ? 'simular-offline' : 'simular-online', '*');
};
window.addEventListener('message', event => {
  if (event.source === frame.contentWindow && event.data === 'sair-demo') location.assign('./index.html');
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
