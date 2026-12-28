# Délégation CSE (privé)

Application privée d'Omar, protégée par mot de passe côté serveur.

- `index.html` : écran de verrouillage uniquement (aucune donnée).
- `netlify/functions/app.mjs` : vérifie le mot de passe (hash SHA-256 dans la
  variable d'environnement Netlify `DELEGATION_CSE_PASSWORD_HASH`) et ne sert
  l'application qu'après authentification.
- `netlify/functions/app-html.mjs` : HTML de l'application encodé, jamais
  publié en fichier statique.
- Les données remplies sont stockées en `localStorage` sur le téléphone
  d'Omar (comme dans le fichier d'origine).

Ne pas rendre ce dépôt public. Ne jamais écrire le mot de passe en clair ici.
