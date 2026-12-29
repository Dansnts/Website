// Âge affiché dans l'en-tête d'impression du CV (né le 30.04.2000)
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('cv-age');
  if (!el) return;
  const birth = new Date(2000, 3, 30), now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate())) age--;
  el.textContent = age;
});

// Fil du parcours : se remplit en douceur jusqu'au repère de lecture, les points passés s'allument
document.addEventListener('DOMContentLoaded', () => {
  const segments = [...document.querySelectorAll('.fil .poste, .forma .fil article')];
  if (!segments.length) return;
  const calme = matchMedia('(prefers-reduced-motion: reduce)');
  const cible = () => scrollY + innerHeight * 0.6;
  let repere = cible(), image = 0;
  const dessiner = () => {
    const but = cible();
    repere = calme.matches || Math.abs(but - repere) < 0.5 ? but : repere + (but - repere) * 0.14;
    for (const s of segments) {
      const r = s.getBoundingClientRect(), haut = r.top + scrollY;
      const style = getComputedStyle(s, '::after');
      const debut = haut + parseFloat(style.top), long = parseFloat(style.height);
      s.style.setProperty('--p', long > 0 ? Math.min(1, Math.max(0, (repere - debut) / long)) : 0);
      const etape = s.querySelector('.an, h3');
      etape.classList.toggle('etape-vue', etape.getBoundingClientRect().top + scrollY + 20 <= repere);
    }
    image = repere === but ? 0 : requestAnimationFrame(dessiner);
  };
  const lancer = () => { if (!image) image = requestAnimationFrame(dessiner); };
  addEventListener('scroll', lancer, { passive: true });
  addEventListener('resize', lancer);
  addEventListener('langChange', lancer);
  dessiner();
});
