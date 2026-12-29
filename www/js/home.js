// Âge affiché dans l'en-tête d'impression du CV (né le 30.04.2000)
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('cv-age');
  if (!el) return;
  const birth = new Date(2000, 3, 30), now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate())) age--;
  el.textContent = age;
});

// Fil rouge du parcours : se remplit jusqu'au tiers haut de l'écran, les points passés s'allument
document.addEventListener('DOMContentLoaded', () => {
  const fils = [...document.querySelectorAll('.fil')].map(el => ({
    el, etapes: [...el.querySelectorAll('.an, .forma .fil h3')]
  }));
  if (!fils.length) return;
  let attente = false;
  const regler = () => {
    attente = false;
    const repere = innerHeight * 0.6;
    for (const { el, etapes } of fils) {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--p', Math.min(1, Math.max(0, (repere - r.top) / r.height)));
      etapes.forEach(e => e.classList.toggle('etape-vue', e.getBoundingClientRect().top <= repere));
    }
  };
  addEventListener('scroll', () => { if (!attente) { attente = true; requestAnimationFrame(regler); } }, { passive: true });
  addEventListener('resize', regler);
  addEventListener('langChange', regler);
  regler();
});
