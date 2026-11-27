const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

const whatsapp = document.querySelector('#whatsapp');
const phone = whatsapp.dataset.number.trim();
if (/^[1-9][0-9]{7,14}$/.test(phone)) {
  const message = 'Hola, quisiera consultar sobre sus servicios de impresión.';
  whatsapp.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  whatsapp.removeAttribute('aria-disabled');
  whatsapp.textContent = 'Escribir por WhatsApp';
}
