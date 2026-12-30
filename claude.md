# 🎨 Directives de Design et Contraintes pour Claude

## 1. Philosophie et "Anti-AI Slop"
L'objectif est de créer un site au design clean, professionnel et sur-mesure.
- **NE PAS** utiliser de styles "IA génériques".
- **NE PAS** utiliser de dégradés violets ou néons inutiles.
- **NE PAS** générer de cartes (cards) basiques avec de grosses ombres portées (drop shadows) par défaut.
- **TOUJOURS** privilégier une hiérarchie visuelle claire basée sur l'espacement (white space) et la typographie, plutôt que sur l'accumulation de bordures ou de fonds colorés.

## 2. Système de Design (Design System)

Le thème de référence est `theme-fariadossantos/CONSIGNES.md` (hors dépôt). Fichiers du site :
`www/css/theme.css` (thème), `site.css` (accueil), `pages.css` (blog, articles, projets), `print.css` (impression du CV).

### Typographie
- **Archivo** pour tout le texte, **JetBrains Mono** pour le code et les terminaux. Polices locales dans `www/fonts/`.

### Couleurs
- Combinaisons 135 (jour) et 348 (nuit) de Sanzo Wada. Utiliser les variables `--fond --papier --accent --encre --texte --sur-accent`, sans nuance ajoutée.
- Couleurs des bandes : un seul fichier, `www/css/wada.css` (chargé en dernier). La 348 sans le violet ; le vert porte les textes courts ; la nuit, `--alterne` (Dusky Green) sépare les sections. Pas de bords arrondis entre les sections.
- Pas de dégradés, d'ombres portées ni de rayons décoratifs.
- Mode jour/nuit : `www/js/theme.js`, attribut `data-mode`, clé `localStorage` `cv-mode`.

## 3. Stack Technique et Composants
- **Site statique** : HTML/CSS/JS vanilla (`www/index.html`, `www/css/*.css`, `www/js/i18n.js`). Pas de Tailwind, pas de shadcn/ui, pas de build step, pas de framework JS.
- **Contrainte d'hébergement** : hébergé sur un serveur Apache basique (Infomaniak), sans accès pour faire tourner des services (pas de Node en prod, pas de process serveur). Tout doit rester servable en fichiers statiques.
- Ne pas introduire de dépendance nécessitant un build (React, Tailwind CLI, bundler) : ça casserait le déploiement actuel.
- Node/Puppeteer restent OK en local uniquement, pour la génération des CV PDF (`scripts/generate-pdf.js`, `cv-builder/scripts/`) — jamais en prod.

## 4. Workflow d'Exécution (Règle d'or)
**Ne jamais essayer de coder la page entière en une seule fois (one-shot).** Suivre strictement ces étapes :
1. **Squelette :** Créer d'abord la structure HTML/sémantique et le layout global (Header, Main, Footer).
2. **Système de Design :** Appliquer les couleurs, la typographie et les espacements globaux.
3. **Application du Style :** Analyser les captures d'écran ou liens de référence fournis dans le prompt pour adapter le "poids" du style, sans copier aveuglément la structure.
4. **Polish :** Affiner les détails de surface (hover states, transitions douces, responsivité mobile).
