/* Transforme chaque <pre> de .txt en bloc terminal.
   - data-t="Titre" : titre du bloc. Sans lui, le nom d'hôte de l'invite sert de titre.
   - data-syntaxe   : bloc de syntaxe, sans curseur ni surlignage, avec retour à la ligne.
   Invites reconnues : R1(config)#  Router#  user@hote:~$  $  #
   Dans un shell, « # » suivi d'une espace en début de ligne est traité comme un commentaire
   sauf si le bloc porte data-root. */
document.addEventListener('DOMContentLoaded', () => {
  const en = () => document.documentElement.lang.startsWith('en');
  const ech = t => t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  document.querySelectorAll('.txt pre').forEach(pre => {
    const syntaxe = 'syntaxe' in pre.dataset;
    const invite = 'root' in pre.dataset
      ? /^(#|\$|[\w.-]+@[\w.-]+:[^$#]*[$#]|[\w.-]+(?:\([^)]*\))?[#>])\s+(.*)$/
      : /^(\$|[\w.-]+@[\w.-]+:[^$#]*[$#]|[\w.-]+(?:\([^)]*\))?[#>])\s+(.*)$/;
    const lignes = pre.textContent.replace(/\n+$/, '').split('\n').map(l => {
      const m = l.match(invite);
      return m ? { invite: m[1], cmd: m[2] } : { invite: '', cmd: l };
    });
    const premiere = lignes.find(l => l.invite)?.invite || '';
    const cisco = /^[\w.-]+(\([^)]*\))?[#>]$/.test(premiere);
    const titre = pre.dataset.t || (cisco ? premiere.replace(/[(#>].*/, '') + ', Cisco IOS' : premiere ? 'Terminal' : (en() ? 'File' : 'Fichier'));
    const bloc = document.createElement('div');
    bloc.className = 'term';
    bloc.innerHTML = '<div><span></span><button type="button"></button></div><pre tabindex="0"></pre>';
    bloc.querySelector('span').textContent = titre;
    bloc.querySelector('pre').innerHTML = lignes.map(l => {
      let c = ech(l.cmd);
      if (cisco && !syntaxe) c = c.replace(/\bpermit\b/g, '<em>permit</em>').replace(/\bdeny\b/g, '<strong>deny</strong>');
      return (l.invite ? `<i>${ech(l.invite)}</i> ` : '') + c;
    }).join('\n') + (premiere && !syntaxe ? ' <u aria-hidden="true"></u>' : '');
    if (syntaxe) bloc.querySelector('pre').style.whiteSpace = 'pre-wrap';
    // Avec des invites : copier seulement les commandes. Sans : copier le fichier entier.
    const copie = (premiere ? lignes.filter(l => l.invite) : lignes).map(l => l.cmd).join('\n');
    const b = bloc.querySelector('button');
    b.textContent = en() ? 'Copy' : 'Copier';
    b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copie); b.textContent = en() ? 'Copied' : 'Copié'; }
      catch { b.textContent = en() ? 'Copy blocked' : 'Copie bloquée'; }
      setTimeout(() => { b.textContent = en() ? 'Copy' : 'Copier'; }, 2200);
    });
    addEventListener('langChange', () => { b.textContent = en() ? 'Copy' : 'Copier'; });
    pre.replaceWith(bloc);
  });
});
