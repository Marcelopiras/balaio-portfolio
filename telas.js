'use strict';
const menu = document.querySelector('.site-menu');
const nav = document.querySelector('#site-nav');
function showMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('is-open', open);
}
menu.onclick = () => showMenu(!nav.classList.contains('is-open'));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    showMenu(false);
    menu.focus();
  }
});

const zoom = document.getElementById('zoom');
const expanded = zoom.querySelector('img');
document.querySelectorAll('.ampliar').forEach(link => {
  link.addEventListener('click', event => {
    if (!zoom.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    expanded.src = link.href;
    expanded.alt = link.querySelector('img').alt;
    expanded.className = shot.className;
    const credits = zoom.querySelector('.map-credit');
    zoom.classList.toggle('desktop-shot', gallery.classList.contains('pc') && shot.naturalWidth > shot.naturalHeight);
    const caption = gallery.querySelector('.credit:not([hidden])');
    credits.hidden = !caption;
    credits.replaceChildren(...(caption ? [caption.cloneNode(true)] : []));
    zoom.showModal();
    zoom.scrollTo(0, 0);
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

const highlights = gallery.querySelectorAll('[data-shot]');
let device = window.matchMedia('(min-width: 960px)').matches ? 'pc' : 'celular';
function restoreScreen() {
  const params = new URLSearchParams(location.search);
  const legacy = { '#geo': 'propriedade', '#offline': 'sem-sinal', '#servicos': 'servicos', '#recursos': 'custos' };
  const prior = legacy[location.hash];
  const name = prior || params.get('tela');
  picker.value = [...picker.options].some(item => item.value === name) ? name : 'inicio';
  if (['pc', 'celular'].includes(params.get('modo'))) device = params.get('modo');
  showScreen();
  if (prior) gallery.scrollIntoView();
}
function showScreen() {
  const item = picker.selectedOptions[0];
  const highlight = ['comparacao', 'movimentos'].includes(item.value) ? 'safra' : item.value;
  highlights.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.shot === highlight)));
  const pc = device === 'pc';
  const name = item.text + (pc ? ' no computador' : ' no celular');
  gallery.classList.toggle('pc', pc);
  devices.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.device === device)));
  gallery.querySelector('#screen-count').textContent = (picker.selectedIndex + 1) + ' de ' + picker.length;
  gallery.querySelector('#screen-description').textContent = item.dataset.description;
  const href = new URL(location.href);
  href.searchParams.set('tela', item.value);
  href.searchParams.set('modo', device);
  if (['#telas', '#como', '#como-funciona'].includes(location.hash)) history.replaceState(null, '', href);
  gallery.querySelector('.button').href = 'simulador.html?v=326&tela=' + item.value + '&modo=' + device + '#' + item.dataset.route;
  gallery.querySelector('.credit').hidden = !(item.value === 'propriedade' || (pc && item.value === 'talhoes'));
  preview.setAttribute('aria-label', 'Ampliar ' + name);
  preview.href = 'telas/' + (pc ? 'pc-' : '') + item.value + '.jpg?v=326';
  shot.alt = 'Balaio · ' + name;
  shot.classList.toggle('voice-dialog', !pc && item.value === 'voz');
  shot.classList.toggle('season-dialog', !pc && highlight === 'safra');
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

highlights.forEach(button => button.addEventListener('click', () => {
  picker.value = button.dataset.shot;
  showScreen();
}));
document.querySelectorAll('[data-screen]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, '', link.hash);
    picker.value = link.dataset.screen;
    showScreen();
    gallery.focus({ preventScroll: true });
    gallery.scrollIntoView();
  });
});
window.addEventListener('popstate', restoreScreen);
document.querySelectorAll('a[href="#inscricao"]').forEach(link => {
  link.addEventListener('click', () => { document.querySelector('.join-box').open = true; });
});
restoreScreen();
