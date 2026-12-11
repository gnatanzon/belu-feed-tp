const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)], fmt = (v) => new Intl.NumberFormat('es-AR').format(Math.round(v));
function tick(el, a, b, d) { const o = { v: a }; gsap.to(o, { v: b, duration: d, ease: 'power2.out', onUpdate: () => el.textContent = fmt(o.v) }); }
function corazones(btn) {
  const r = btn.getBoundingClientRect(), tpl = btn.querySelector('svg');
  for (let k = 0; k < 7; k++) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'vola'); s.innerHTML = tpl.innerHTML;
    s.style.left = r.left + 8 + 'px'; s.style.top = r.top + 'px'; document.body.appendChild(s);
    gsap.to(s, { x: gsap.utils.random(-46, 46), y: -gsap.utils.random(70, 130), rotation: gsap.utils.random(-40, 40), scale: gsap.utils.random(.7, 1.5), opacity: 0, duration: gsap.utils.random(1, 1.7), ease: 'power2.out', onComplete: () => s.remove() });
  }
  gsap.fromTo(tpl, { scale: .4 }, { scale: 1, duration: .8, ease: 'elastic.out(1.2,.4)' });
}
function toast(t) { const e = $('#toast'); e.textContent = t; gsap.killTweensOf(e); gsap.fromTo(e, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .4, ease: 'back.out(2)' }); gsap.to(e, { opacity: 0, y: 8, duration: .4, delay: 2 }); }
const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!calma) { // el posteo en sí lo anima la transición de vista; animamos lo de adentro
  gsap.from('.top', { y: -16, opacity: 0, duration: .6, ease: 'power3.out' });
  gsap.from('.det .txt, .det .media, .det .enlace, .det .enc, .det .cita, .det .accs', { y: 18, opacity: 0, duration: .7, stagger: .08, delay: .15, ease: 'power3.out' });
  gsap.from('.sec, .cm, .comp, .nav2, .panel, .escenario', { y: 24, opacity: 0, duration: .7, stagger: .07, delay: .45, ease: 'power3.out' });
}
const votos = [540, 310, 150]; let voto = -1;
const barras = () => { const t = votos.reduce((a, b) => a + b); $$('.enc .op').forEach((o, k) => { const v = Math.round(votos[k] / t * 100); gsap.to(o.querySelector('i'), { width: v + '%', duration: 1, ease: 'power3.out', delay: voto < 0 ? .5 + k * .15 : 0 }); o.querySelector('em').textContent = v + ' %'; }); };
if ($('.enc')) { barras(); $$('.enc .op').forEach((o, k) => o.addEventListener('click', () => { if (voto >= 0) return; voto = k; votos[k]++; o.style.fontWeight = 800; barras(); toast('¡Gracias por votar!'); })); }
$$('.accs .acc').forEach((b) => b.addEventListener('click', () => {
  if (b.classList.contains('sh')) { navigator.clipboard?.writeText(location.href); toast('Enlace copiado'); }
  else if (b.classList.contains('mg') || b.classList.contains('rt')) { const s = b.querySelector('span'), n = b.classList.contains('mg') ? +b.dataset.l : +b.dataset.n, on = b.classList.toggle('si'); tick(s, n + (on ? 0 : 1), n + (on ? 1 : 0), .5); if (on && b.classList.contains('mg')) corazones(b); }
}));
function enviar() {
  const inp = $('#inp'), v = inp.value.trim(); if (!v) return;
  const d = document.createElement('div'); d.className = 'cm'; d.innerHTML = '<div class="av" style="background:#713B4B">Vos</div><div><p><b>Vos</b></p><small>ahora</small></div>';
  d.querySelector('p').append(document.createTextNode(v)); $('.cmts').append(d); inp.value = '';
  gsap.from(d, { y: 20, opacity: 0, scale: .96, duration: .6, ease: 'back.out(1.6)' });
}
$('#env').addEventListener('click', enviar); $('#inp').addEventListener('keydown', (e) => e.key === 'Enter' && enviar());
