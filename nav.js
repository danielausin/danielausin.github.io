// Marca en la cabecera la sección que se está leyendo y conserva la sección al cambiar de idioma.
// Sin JavaScript, los enlaces y el selector de idioma siguen funcionando.
const links = [...document.querySelectorAll('.sections a')];
const sections = links.map((a) => document.querySelector(a.hash));
const langLink = document.querySelector('.lang a');
const langUrl = langLink.getAttribute('href');
const list = document.querySelector('.sections');

function update() {
  const line = document.querySelector('.top').offsetHeight + innerHeight * 0.25;
  let current = -1;
  sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= line) current = i; });
  // Al final de la página, Método y Contacto se ven a la vez: manda el enlace que se ha pulsado.
  if (location.hash === '#contacto' && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  links.forEach((a, i) => {
    if (i !== current) return a.removeAttribute('aria-current');
    if (a.hasAttribute('aria-current')) return;
    a.setAttribute('aria-current', 'true');
    list.scrollTo({ left: a.offsetLeft - list.offsetLeft - 40 });
  });
  langLink.href = langUrl + (current >= 0 ? links[current].hash : '');
}

let queued = false;
function queue() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; update(); });
}
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
update();
