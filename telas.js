'use strict';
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
