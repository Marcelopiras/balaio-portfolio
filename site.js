'use strict'
// Links compartilhados antes da atualização do site.
const previousSections = new Map([
  ['#funcionalidades', '#recursos'], ['#telas', '#recursos'],
  ['#dia', '#simulador'], ['#inscricao', '#contato']
])
const destination = previousSections.get(location.hash)
if (destination) {
  history.replaceState(null, '', location.pathname + location.search + destination)
  document.querySelector(destination).scrollIntoView()
}
const one = selector => document.querySelector(selector)
const menu = one('.menu')
const nav = one('#nav')
function openMenu(open) {
  nav.classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
  menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
  menu.querySelector('use').setAttribute('href', open ? '#close' : '#menu')
}
menu.onclick = () => openMenu(!nav.classList.contains('open'))
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) openMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    openMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin',e=>{
  if (!nav.contains(e.target) && !menu.contains(e.target)) openMenu(false)
})
const links = [...nav.querySelectorAll('a')]
function highlight() {
  const active = links.filter(a => one(a.hash).getBoundingClientRect().top <= 145).at(-1)
  links.forEach(a => {
    if (a === active) a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
addEventListener('scroll',highlight,{passive:true})
highlight()

const features = [...document.querySelectorAll('.steps details')]
const screens = ['colheita','presenca','acerto','sem-sinal']
const image = one('.stage img')
function showScreen(i) {
  image.src = 'assets/telas/' + screens[i] + '.webp'
  image.alt = 'Tela do aplicativo para ' + features[i].querySelector('summary').textContent.toLowerCase()
}
features.forEach((feature,i) => {
  feature.addEventListener('toggle', () => { if (feature.open) showScreen(i) })
})
document.querySelectorAll('[data-choose]').forEach(link => {
  link.onclick = () => {
    const i = Number(link.dataset.choose)
    features[i].open = true
    showScreen(i)
  }
})

const walk = one('#walk')
const steps = [
  ['inicio','A semana no campo','No Sítio Boa Vista, a equipe já colheu 31 balaios. No gráfico, confira quanto entrou em cada dia.'],
  ['colheita','Uma nova entrega','Escolha quem colheu, informe a quantidade e salve. Se a pessoa voltar com mais café, registre outra entrega.'],
  ['presenca','Quem veio hoje?','A colheita já marcou a presença de Ana. Faltam João e Lúcia. Marque quem trabalhou ou escolha outra situação.'],
  ['sem-sinal','Sem sinal no talhão','Com o celular preparado, a colheita fica guardada no aparelho. Quando voltar a ter internet, confira o envio.'],
  ['acerto','A hora do acerto','Confira a estimativa por pessoa. Neste exemplo, a produção de R$ 450 e os vales de R$ 90 deixam R$ 360 para conferir.']
]
let current = 0
const prev = one('#prev'), next = one('#next'), start = one('.walk-actions a')
function slide(i) {
  if (i < 0 || i >= steps.length) return
  current = i
  const [name,title,text] = steps[i]
  one('.walk-screen img').src = 'assets/telas/' + name + '.webp'
  one('.walk-screen img').alt = 'Tela do Balaio • ' + title
  one('#step').textContent = 'Etapa ' + (i + 1) + ' de ' + steps.length
  one('#walkTitle').textContent = title
  one('#description').textContent = text
  prev.disabled = i === 0
  next.hidden = i === steps.length-1
  start.hidden = !next.hidden
  if (walk.open && next.hidden) start.focus()
  else if (walk.open && !i) next.focus()
}
one('#tour').onclick = e => {
  e.preventDefault()
  slide(0)
  walk.showModal()
}
prev.onclick = () => slide(current-1)
next.onclick = () => slide(current+1)
walk.onkeydown = e => {
  if (e.key === 'ArrowLeft') slide(current-1)
  if (e.key === 'ArrowRight') slide(current+1)
}
one('#privacy').hidden = false
one('#privacy').onclick = () => one('#info').showModal()
document.querySelectorAll('dialog').forEach(modal => {
  modal.querySelector('.close').onclick = () => modal.close()
  modal.onclick = e => {
    if (e.target !== modal) return
    const box = modal.getBoundingClientRect()
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) modal.close()
  }
})
const copy = one('.copy-email')
if (navigator.clipboard) {
  copy.hidden = false
  copy.onclick = async () => {
    const status = one('.channels [role=status]')
    try {
      await navigator.clipboard.writeText(one('.channels a').textContent.trim())
      status.textContent = 'E-mail copiado!'
    } catch {
      status.textContent = 'Selecione o endereço para copiar.'
    }
  }
}
