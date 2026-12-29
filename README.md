# Portfolio de Hiba El Kadiri

Portfolio bilingue (français, anglais) en Data Science et Intelligence Artificielle : https://hiba-elkadiri.github.io

Site statique construit avec [Astro](https://astro.build), publié sur GitHub Pages à chaque push sur `main`.

## Développer

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
```

## Modifier

| Quoi | Où |
|---|---|
| Adresse du site, coordonnées, clé du formulaire, code Search Console | `src/data/site.js` |
| Présentation, expériences, compétences, formation | `src/data/content.js` |
| Projets et études de cas | `src/data/projects.js` |
| Couleurs et mise en page | `src/styles/global.css` |
| CV | `public/CV-Hiba-El-Kadiri.pdf` |

## Formulaire de contact

Sans clé, le formulaire prépare un e-mail dans la messagerie du visiteur. Pour un envoi direct, créer une clé gratuite sur https://web3forms.com et la coller dans `web3formsKey` (`src/data/site.js`).

## Google Search Console

1. Ajouter une propriété « Préfixe de l'URL » : `https://hiba-elkadiri.github.io/`
2. Choisir « Balise HTML », copier la valeur de `content` dans `googleVerification` (`src/data/site.js`), pousser, puis valider.
3. Dans « Sitemaps », envoyer `sitemap.xml`.
4. Dans « Inspection de l'URL », demander l'indexation de `/` et de `/en/`.
