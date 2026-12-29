/* Recherche et filtre de la liste d'articles.
   La liste reste en HTML : sans JavaScript, tous les articles sont visibles.
   Chaque <li> porte data-sujet, chaque groupe d'année est un .annee. */
document.addEventListener('DOMContentLoaded', () => {
  const champ = document.getElementById('cherche'), sujets = document.getElementById('sujets');
  if (!champ || !sujets) return;
  const en = document.documentElement.lang.startsWith('en'), compte = document.getElementById('compte');
  const nu = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'");
  const articles = [...document.querySelectorAll('.annee li')].map(li => ({ li, sujet: li.dataset.sujet, texte: nu(li.textContent) }));
  const tous = en ? 'All' : 'Tous', nb = {};
  articles.forEach(a => { nb[a.sujet] = (nb[a.sujet] || 0) + 1; });
  let sujet = tous;
  sujets.replaceChildren(...[[tous, articles.length], ...Object.entries(nb).sort((a, b) => b[1] - a[1])].map(([nom, n]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.s = nom; b.textContent = `${nom} ${n}`;
    b.addEventListener('click', () => { sujet = nom; filtrer(); });
    return b;
  }));
  function filtrer() {
    const mots = nu(champ.value.trim()).split(/\s+/);
    let n = 0;
    articles.forEach(a => {
      const ok = (sujet === tous || a.sujet === sujet) && mots.every(m => a.texte.includes(m));
      a.li.hidden = !ok; n += ok;
    });
    document.querySelectorAll('.annee').forEach(g => { g.hidden = !g.querySelector('li:not([hidden])'); });
    sujets.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sujet));
    compte.textContent = n ? `${n} article${n > 1 ? 's' : ''}` : (en ? 'No article matches. Try another word.' : 'Aucun article ne correspond. Essaie un autre mot.');
  }
  champ.addEventListener('input', filtrer);
  filtrer();
});
