(() => {
  const times = document.querySelector('.day-times');
  const scene = document.querySelector('.day-scene');
  const tabs = Array.from(times.querySelectorAll('[role=tab]'));
  const controls = scene.querySelector('.day-controls');
  const back = controls.querySelector('.day-back');
  const next = controls.querySelector('.day-next');
  const action = next.querySelector('.day-action');
  const count = controls.querySelector('.day-count');
  let current = 0;

  function show(selected) {
    current = tabs.indexOf(selected);
    const following = tabs[current + 1];
    back.disabled = current === 0;
    action.textContent = following
      ? 'Avançar para ' + following.querySelector('time').textContent
      : 'Rever o dia';
    count.firstElementChild.textContent = (current + 1) + ' de ' + tabs.length;
    const label = selected.querySelector('span').textContent;
    count.querySelector('.day-detail').textContent = ' · ' + selected.querySelector('time').textContent + ' · ' + label;
    for (const tab of tabs) {
      const active = tab === selected;
      const panel = document.getElementById(tab.getAttribute('aria-controls'));
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      panel.hidden = !active;
      if (active) scene.dataset.period = panel.id.slice(4);
    }
  }
  back.addEventListener('click', () => {
    show(tabs[current - 1]);
    if (back.disabled) next.focus({ preventScroll: true });
  });
  const advance = () => show(tabs[(current + 1) % tabs.length]);
  next.addEventListener('click', advance);
  scene.querySelector('.day-farm').addEventListener('click', advance);
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => show(tab));
    tab.addEventListener('keydown', event => {
      const destination = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (destination === undefined) return;
      event.preventDefault();
      const target = tabs[(destination + tabs.length) % tabs.length];
      show(target);
      target.focus();
    });
  });
  const step = new URLSearchParams(location.search).get('etapa');
  const previous = tabs.find(tab => {
    const panel = document.getElementById(tab.getAttribute('aria-controls'));
    return panel.querySelector('a').hash === '#' + step;
  });
  show(previous || tabs[0]);
  times.hidden = false;
  controls.hidden = false;
  document.querySelector('.day-intro').hidden = false;
})();
// A mensagem existe apenas na página. Nada é enviado ao revisar ou copiar.
(() => {
  const field = id => document.getElementById('join-' + id);
  const form = field('form');
  const review = field('review');
  const phone = field('phone');
  const message = field('message');
  const status = field('status');
  const address = 'balaio.cafe.app@gmail.com';
  const subject = 'Quero participar dos primeiros testes do Balaio';
  const instructions = status.textContent;
  phone.addEventListener('input', () => phone.setCustomValidity(''));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const number = phone.value.trim().replace(/[\s().-]/g, '').replace(/^\+55/, '');
    if (phone.value.trim() && !/^[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(number)) {
      phone.setCustomValidity('Confira o DDD e o número do WhatsApp ou deixe o campo em branco.');
      phone.reportValidity();
      return;
    }
    const lines = [
      'Olá, equipe do Balaio!', '', subject + '.', '',
      'Nome: ' + field('name').value.trim(),
      'Município e estado: ' + field('city').value.trim(),
      'Apanhadores na colheita: ' + Number(field('team').value),
      ...(number ? ['WhatsApp: +55 ' + number] : []),
      '', 'Autorizo o contato sobre os testes do Balaio por e-mail' +
        (number ? ' ou pelo WhatsApp informado.' : '.')
    ];
    message.value = lines.join('\n');
    form.hidden = true;
    review.hidden = false;
    review.querySelector('h3').focus();
  });
  field('edit').onclick = () => {
    review.hidden = true;
    message.value = '';
    status.textContent = instructions;
    form.hidden = false;
    field('name').focus();
  };
  field('open').onclick = () => {
    const body = encodeURIComponent(message.value.replace(/\n/g, '\r\n'));
    window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject) + '&body=' + body;
  };
  field('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Mensagem copiada. Cole no seu e-mail e envie para ' + address + '.';
    } catch {
      message.focus();
      message.select();
      status.textContent = 'O texto está selecionado. Use a opção Copiar do seu aparelho.';
    }
  };
  form.hidden = false;
})();
