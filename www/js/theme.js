/* À charger dans <head>, sans defer : le mode est posé avant l'affichage. */
(() => {
  const CLE = 'cv-mode', racine = document.documentElement;
  const systeme = matchMedia('(prefers-color-scheme: dark)');
  const en = () => racine.lang.startsWith('en');
  let choix = null;
  try { choix = localStorage.getItem(CLE); } catch {}
  const regler = () => {
    const mode = choix || (systeme.matches ? 'nuit' : 'jour');
    racine.dataset.mode = mode;
    const texte = mode === 'nuit' ? (en() ? 'Light mode' : 'Mode jour') : (en() ? 'Dark mode' : 'Mode nuit');
    document.querySelectorAll('.mode').forEach(e => { e.setAttribute('aria-label', texte); e.title = texte; });
  };
  regler();
  systeme.addEventListener('change', regler);
  addEventListener('langChange', regler);
  document.addEventListener('DOMContentLoaded', () => {
    regler();
    document.querySelectorAll('.mode').forEach(b => b.addEventListener('click', () => {
      const basculer = () => {
        choix = racine.dataset.mode === 'nuit' ? 'jour' : 'nuit';
        try { localStorage.setItem(CLE, choix); } catch {}
        regler();
      };
      // Fondu entre les deux modes, comme sur l'ancien site
      if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(basculer);
      else basculer();
    }));
    // <button class="copier" data-copie="texte à copier">
    document.querySelectorAll('.copier').forEach(b => {
      // Bouton à icône : la coche remplace l'icône, le texte est annoncé à côté
      if (b.classList.contains('icone')) {
        const etat = b.nextElementSibling;
        const nommer = () => { b.title = b.getAttribute('aria-label'); };
        addEventListener('langChange', () => setTimeout(nommer));
        setTimeout(nommer);
        b.addEventListener('click', async () => {
          try { await navigator.clipboard.writeText(b.dataset.copie); b.classList.add('fait'); etat.textContent = en() ? 'Copied' : 'Copié'; }
          catch { etat.textContent = en() ? 'Copy blocked' : 'Copie bloquée'; }
          setTimeout(() => { b.classList.remove('fait'); etat.textContent = ''; }, 2500);
        });
        return;
      }
      b.addEventListener('click', async () => {
        const avant = b.textContent;
        try { await navigator.clipboard.writeText(b.dataset.copie); b.textContent = en() ? 'Copied' : 'Copié'; }
        catch { b.textContent = en() ? 'Copy blocked' : 'Copie bloquée'; }
        setTimeout(() => { b.textContent = avant; }, 2500);
      });
    });
  });
  // Téléphone : menu hamburger. Partout : bouton de retour en haut.
  document.addEventListener('DOMContentLoaded', () => {
    const icone = d => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
    const bouton = (classe, contenu) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = classe; b.innerHTML = contenu;
      return b;
    };
    const nommer = [];
    const nav = document.querySelector('header nav');
    if (nav) {
      const menu = document.createElement('div');
      menu.className = 'menu'; menu.id = 'menu';
      menu.append(...nav.querySelectorAll(':scope > a'));
      const burger = bouton('burger', icone('<path class="ouvrir" d="M4 6h16M4 12h16M4 18h16"/><path class="fermer" d="M6 6l12 12M18 6L6 18"/>'));
      burger.setAttribute('aria-controls', 'menu');
      const ouvrir = oui => {
        nav.classList.toggle('ouvert', oui);
        burger.setAttribute('aria-expanded', oui);
      };
      ouvrir(false);
      burger.addEventListener('click', () => ouvrir(!nav.classList.contains('ouvert')));
      menu.addEventListener('click', e => { if (e.target.closest('a')) ouvrir(false); });
      document.addEventListener('click', e => { if (!nav.contains(e.target)) ouvrir(false); });
      addEventListener('keydown', e => {
        if (e.key === 'Escape' && nav.classList.contains('ouvert')) { ouvrir(false); burger.focus(); }
      });
      nav.prepend(burger, menu);
      nav.classList.add('a-menu');
      nommer.push(() => burger.setAttribute('aria-label', 'Menu'));
    }
    const haut = bouton('retour-haut', icone('<path d="M12 19V5M5 12l7-7 7 7"/>'));
    nommer.push(() => { haut.title = en() ? 'Back to top' : 'Retour en haut'; haut.setAttribute('aria-label', haut.title); });
    haut.addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }));
    document.body.append(haut);
    const montrer = () => haut.classList.toggle('visible', scrollY > innerHeight * .8);
    addEventListener('scroll', montrer, { passive: true });
    montrer();
    const renommer = () => nommer.forEach(f => f());
    addEventListener('langChange', renommer);
    renommer();
  });
})();
