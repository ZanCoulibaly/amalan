# Site AMALAN : version React

Site de l'Académie Malienne des Langues, construit avec React et Vite.

## Démarrer
```bash
npm install
npm run dev      # serveur de développement : http://localhost:5173
npm run build    # version de production dans dist/
npm run preview  # tester la version de production
```

## Structure
- `src/data.js` : les 13 langues, les missions et les actualités (contenu à modifier ici)
- `src/App.jsx` : routage par ancre (`#accueil`, `#langue-bm`, `#clavier`…) et état partagé
- `src/components/` : en-tête, pied de page, en-tête de page, icônes
- `src/pages/` : une page par fichier (Accueil, Académie, Langues, Langue, Missions, Ressources, Actualités, Contact)
- `src/styles.css` : styles du site d'origine
- `src/assets/` : logo et photos

## Publier sur GitHub Pages
Lancez `npm run build`, puis publiez le contenu de `dist/` (par exemple sur une branche `gh-pages`
ou avec une action GitHub Pages). Grâce à `base: './'` et au routage par ancre, le site fonctionne
dans n'importe quel sous-dossier, sans autre réglage.
