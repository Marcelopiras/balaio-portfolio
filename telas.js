'use strict';
const tabs = document.querySelector('.news-tabs');
const choices = [...tabs.querySelectorAll('button')];
function selectExample(selected) {
  choices.forEach(button => {
    const active = button === selected;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', button.id);
    panel.hidden = !active;
  });
}
choices.forEach((button, index) => {
  button.addEventListener('click', () => selectExample(button));
  button.addEventListener('keydown', event => {
    const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: choices.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const target = choices[(next + choices.length) % choices.length];
    selectExample(target);
    target.focus();
  });
});
selectExample(choices[0]);
tabs.hidden = false;

const zoom = document.getElementById('zoom');
const expanded = zoom.querySelector('img');
document.querySelectorAll('.ampliar').forEach(link => {
  link.addEventListener('click', event => {
    if (!zoom.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    expanded.src = link.href;
    expanded.alt = link.querySelector('img').alt;
    const credits = zoom.querySelector('.map-credit');
    zoom.classList.toggle('desktop-shot', !!link.closest('#telas.pc'));
    const caption = link.closest('.site-map')?.querySelector('figcaption') ||
      link.closest('#telas')?.querySelector('figcaption span:not([hidden])');
    credits.hidden = !caption;
    credits.replaceChildren(...(caption ? [caption.cloneNode(true)] : []));
    zoom.showModal();
    zoom.scrollTop = 0;
  });
});
zoom.addEventListener('click', event => {
  if (event.target === zoom) zoom.close();
});

const gallery = document.querySelector('#telas');
const picker = gallery.querySelector('select');
const devices = gallery.querySelectorAll('[data-device]');
const preview = gallery.querySelector('.ampliar');
const shot = preview.querySelector('img');
const desktop = window.matchMedia('(min-width: 960px)');
let device = desktop.matches ? 'pc' : 'celular';
const galleryParams = new URLSearchParams(location.search);
if ([...picker.options].some(item => item.value === galleryParams.get('tela'))) {
  picker.value = galleryParams.get('tela');
  if (['pc', 'celular'].includes(galleryParams.get('modo'))) device = galleryParams.get('modo');
}
function showScreen() {
  const item = picker.selectedOptions[0];
  const pc = device === 'pc';
  const name = item.text + (pc ? ' no computador' : ' no celular');
  gallery.classList.toggle('pc', pc);
  devices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.device === device)));
  gallery.querySelector('#screen-count').textContent = (picker.selectedIndex + 1) + ' de ' + picker.length;
  gallery.querySelector('#screen-description').textContent = item.dataset.description;
  gallery.querySelector('.button').href = 'simulador.html?v=20261217b&tela=' + item.value + '&modo=' + device + '#' + item.dataset.route;
  gallery.querySelector('figcaption span').hidden = !(item.value === 'propriedade' || (pc && item.value === 'talhoes'));
  preview.setAttribute('aria-label', 'Ampliar ' + name);
  preview.href = 'telas/' + (pc ? 'pc-' : '') + item.value + '.jpg?v=20261217b';
  shot.alt = 'Balaio · ' + name;
  shot.src = preview.href;
}
devices.forEach(button => button.addEventListener('click', () => {
  device = button.dataset.device;
  showScreen();
}));
gallery.querySelectorAll('[data-step]').forEach(button => button.addEventListener('click', () => {
  picker.selectedIndex = (picker.selectedIndex + Number(button.dataset.step) + picker.length) % picker.length;
  showScreen();
}));
picker.addEventListener('change', showScreen);
showScreen();
