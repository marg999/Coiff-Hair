# Coiff'Hair

Jeu de salon de coiffure en 3D, jouable dans le navigateur sur téléphone et ordinateur.

## Mettre en ligne avec GitHub Pages

1. Glisser tous les fichiers à la racine du dépôt.
2. Settings > Pages > Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Attendre une minute, puis ouvrir l'adresse affichée.

## Fichiers

- `index.html`, `style.css` : la page et son apparence
- `donnees.js` : prénoms, couleurs, coiffures, boutique, rendez-vous, événements
- `cheveux.js` : moteur des cheveux
- `decor.js` : personnages, tenues, salon et lumière
- `jeu.js` : règles, étapes, réactions, sons
- `logo.svg`, `logo.png`, `icone*`, `favicon.png` : logo et icônes
- `manifest.webmanifest`, `sw.js` : installation sur l'écran d'accueil et jeu hors connexion
- `three.min.js` : bibliothèque 3D Three.js r128 (licence MIT)

Polices : Lilita One et Nunito (SIL Open Font License).
