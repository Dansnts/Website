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
})();
