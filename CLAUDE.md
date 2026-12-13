# CLAUDE.md — Urban Eye

Application mobile (Expo / React Native, Expo Router) pour photographier, classer et partager des visuels urbains.

## Lancer le projet
```
npm install
npx expo start -c
```
Puis scanner le QR code avec Expo Go. Créer d'abord le fichier `.env` (voir `.env.example`) avec `EXPO_PUBLIC_CLE_API=<clé publishable Supabase>`.

## Mon backend
Supabase : https://jeeirymjdxcuzjvzinmw.supabase.co — table `captures`, règles d'accès (RLS) activées, bucket `photos`.
Les scripts SQL sont dans `supabase/` : `captures.sql` (table, lecture), `ecriture.sql` (écriture contrôlée, photos), `fiche-perso.sql` (mon champ `moment`, la 5e catégorie, la route 404 en JSON).

## Les trois fichiers qui comptent
- `src/api.js` : le seul fichier qui parle au serveur (`listerCaptures`, `lireCapture`). Il lit la clé dans `.env`.
- `src/theme.js` : tout l'aspect visuel (couleurs, polices, une couleur par catégorie).
- `src/useCaptures.js` : les crochets qui chargent les données pour les écrans (chargement, erreur, « Réessayer »).

Les écrans sont dans `src/screens/` ; chaque fichier de `app/` est une page (Expo Router), la fiche d'une capture est `app/capture/[id].js`.

## Règles du projet
- Aucun écran ne contient d'adresse de serveur ni de `fetch` : tout passe par `src/api.js`.
- Aucune couleur écrite en dur en dehors de `src/theme.js`.
- Jamais la clé « secret » / « service_role » dans l'app ni dans le dépôt. La clé publishable est dans `.env`, qui n'est pas commité.
- Les données reçues ne sont jamais collées dans une requête : l'API de Supabase paramètre tout, et les règles d'accès (RLS) limitent ce que la clé peut faire.
- Chaque séance de travail a une entrée datée dans `PILOTAGE.md`.
