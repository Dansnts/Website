// Âge affiché dans l'en-tête d'impression du CV (né le 30.04.2000)
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('cv-age');
  if (!el) return;
  const birth = new Date(2000, 3, 30), now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  if (now < new Date(now.getFullYear(), birth.getMonth(), birth.getDate())) age--;
  el.textContent = age;
});
