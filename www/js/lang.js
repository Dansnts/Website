/* Choix FR/EN. Les textes sont remplacés par i18n.js, qui écoute « langChange ». */
(() => {
  let langue = 'fr';
  try { langue = localStorage.getItem('site-lang') || 'fr'; } catch {}
  const appliquer = () => {
    document.documentElement.lang = langue;
    dispatchEvent(new CustomEvent('langChange', { detail: langue }));
    const pdf = document.getElementById('cv-download-btn');
    document.querySelectorAll('[data-cv]').forEach(a => { a.href = `/cv-${langue}.pdf`; });
    if (pdf) pdf.download = `CV_Dani_Faria_dos_Santos_${langue.toUpperCase()}.pdf`;
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.langue').forEach(b => b.addEventListener('click', () => {
      langue = langue === 'fr' ? 'en' : 'fr';
      try { localStorage.setItem('site-lang', langue); } catch {}
      appliquer();
    }));
    appliquer();
  });
})();
