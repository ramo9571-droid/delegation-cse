# Délégation CSE

Application d'Omar, hébergée en statique sur GitHub Pages, protégée par un
écran de mot de passe : https://ramo9571-droid.github.io/delegation-cse/

- `index.html` : écran de verrouillage, vérifie le hash SHA-256 du mot de
  passe saisi dans le navigateur (jamais le mot de passe en clair).
- `app-data.js` : HTML de l'application encodé, chargé après saisie du bon
  mot de passe.
- Les données remplies sont stockées en `localStorage` sur le téléphone
  d'Omar (comme dans le fichier d'origine).

Ne jamais écrire le mot de passe en clair ici.
