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
    const caption = link.closest('.site-map')?.querySelector('figcaption');
    credits.hidden = !caption;
    credits.replaceChildren(...(caption ? [caption.cloneNode(true)] : []));
    zoom.showModal();
    zoom.scrollTop = 0;
  });
});
zoom.addEventListener('click', event => {
  if (event.target === zoom) zoom.close();
});
