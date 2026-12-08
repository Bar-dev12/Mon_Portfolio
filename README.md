# Portfolio — Jérémie Baruti

Portfolio personnel en ligne sur **https://bartportfolio.vercel.app** (Next.js 16, React 19, Tailwind CSS 4, déployé sur Vercel).

## Mettre à jour le contenu

Tout le contenu affiché vient des fichiers JSON de `src/data/`. Pour une mise à jour, on modifie ces fichiers, pas les composants.

| Fichier | Contenu | Où il s'affiche |
|---|---|---|
| `siteConfig.json` | Identité, bio, photo, langues, contacts et réseaux | Hero, pied de page, page CV, métadonnées |
| `experiences.json` | Expériences pro (`current: true` = poste actuel) | Section « Parcours Pro » et CV (dans l'ordre du fichier, le plus récent en premier) |
| `parcours.json` | Diplômes et formations (`endDate` au format `AAAA-MM` sert au tri) | Section « Formation & Diplômes » et CV |
| `skills.json` | Compétences par catégorie (`icon` = nom d'icône lucide-react) | Section « Expertise » et CV |
| `projects.json` | Projets (`duration: "En cours"` = projet en développement) | Section « Projets » ; les 4 premiers vont sur le CV |

Règles pour `projects.json` :
- `link` et `github` valent `"#"` quand il n'y a pas de lien : l'icône est alors masquée.
- `thumbnail` vide (`""`) affiche un visuel de remplacement avec le titre ; sinon chemin vers `public/images/projects/`.
- `client: "Inconnu"` masque la ligne « Client ».

Les métadonnées SEO et de partage sont dans `src/app/layout.tsx`.

## Développement

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # à lancer avant chaque mise en ligne
```

Une PR crée un déploiement de prévisualisation sur Vercel ; la fusion dans `main` met le site en ligne.
