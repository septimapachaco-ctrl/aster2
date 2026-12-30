// Agencia Aster — interacciones

// WhatsApp de Agencia Aster: +54 9 3873 64-4198
const WHATSAPP_NUMBER = '5493873644198';
const WHATSAPP_MESSAGE = 'Hola Aster, quiero contarles sobre mi proyecto.';

const waLink = (msg = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll('.js-whatsapp').forEach((a) => {
  a.href = waLink();
  a.target = '_blank';
  a.rel = 'noopener';
});

// Los CTA de cada servicio abren WhatsApp con el servicio ya mencionado
document.querySelectorAll('.service__link[data-service]').forEach((a) => {
  a.href = waLink(`Hola Aster, me interesa ${a.dataset.service}. Quiero contarles sobre mi empresa.`);
  a.target = '_blank';
  a.rel = 'noopener';
});

// Reseñas de Google
// Enlace al perfil de Agencia Aster en Google (Perfil de Empresa → "Pedir reseñas" o link de Maps).
const GOOGLE_REVIEWS_URL = 'https://www.google.com/search?q=Agencia+Aster+Salta';
// Copiar acá reseñas reales tal como aparecen en Google: texto, estrellas (1 a 5) y nombre.
const REVIEWS = [
  { text: "La atención especial excelente, y el trabajo que hacen los chicos es impecable, son súper dedicados y sobre todo con su ayuda logré potenciar mi negocio un 100 %.", rating: 5, author: "Natalia Almagro" },
  { text: "¡Excelente servicio! Con Agencia Aster tuve muy buenos resultados para mi negocio, hacen tomas en 4K con drones y además de manejar las redes te crean una…", rating: 5, author: "Amada Dominguez" },
  { text: "Gente profesional. Si no sabés por dónde empezar con publicidad en redes sociales, ellos te acompañan en todo. Tienen un dron que hace la diferencia, muy recomendables.", rating: 5, author: "Javier V" },
  { text: "Siempre excelentes resultados", rating: 5, author: "Lourdes Bareiro" },
  { text: "Excelentes profesionales. Recomendadísimo", rating: 5, author: "Carla Isnado" },
  { text: "¡Excelente servicio!!", rating: 5, author: "Juan Segundo Clavijo" },
  { text: "¡Excelente trabajo!! Un equipo muy comprometido y atento, fue un gusto trabajar con Aster!", rating: 5, author: "Solana Catalan" },
  { text: "La calidad de videos, edición y fotos me encanta, su trabajo es genial", rating: 5, author: "mayra teruel" },
  { text: "Excelente servicio de los chicos. Súper recomendados.", rating: 5, author: "Mariano Pedraza" },
  { text: "Los mejores potenciando tu negocio!", rating: 5, author: "María Isabel Gomez" },
];

const escapeHtml = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reviewsEl = document.getElementById('reviews');
if (reviewsEl) {
  reviewsEl.innerHTML = REVIEWS.map((r) => {
    const n = Math.max(0, Math.min(5, Math.round(r.rating)));
    const stars = '★'.repeat(n) + `<span class="off">${'★'.repeat(5 - n)}</span>`;
    return `<figure class="quote reveal">
      <div class="quote__stars" role="img" aria-label="${n} de 5 estrellas">${stars}</div>
      <blockquote>“${escapeHtml(r.text)}”</blockquote>
      <figcaption><strong>${escapeHtml(r.author)}</strong>
        <span class="quote__source">Reseña en Google</span></figcaption>
    </figure>`;
  }).join('');
}
document.querySelectorAll('.js-google-reviews').forEach((a) => {
  a.href = GOOGLE_REVIEWS_URL;
  a.target = '_blank';
  a.rel = 'noopener';
});

// Header: fondo al hacer scroll
const header = document.querySelector('.header');
const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Menú mobile
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('nav');
// Submenú de Servicios (desktop: hover o clic; mobile: clic)
const closeSubmenus = () => {
  document.querySelectorAll('.nav__item.is-open').forEach((item) => {
    item.classList.remove('is-open');
    item.querySelector('.nav__toggle')?.setAttribute('aria-expanded', 'false');
  });
};
document.querySelectorAll('.nav__toggle').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const item = btn.parentElement;
    const open = !item.classList.contains('is-open');
    closeSubmenus();
    item.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  });
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav__item')) closeSubmenus();
});

const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  nav.classList.toggle('is-open', open);
  header.classList.toggle('menu-open', open);
  if (!open) closeSubmenus();
};
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); closeSubmenus(); } });

// Animaciones de entrada
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 60}ms`;
    io.observe(el);
  });
} else {
  document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
}

// FAQ: una pregunta abierta a la vez
const faqs = document.querySelectorAll('.faq details');
faqs.forEach((d) => d.addEventListener('toggle', () => {
  if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
}));

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
