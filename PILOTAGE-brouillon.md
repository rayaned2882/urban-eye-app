# BROUILLON — à réécrire avec TES mots avant de le coller dans PILOTAGE.md
# (ces entrées racontent ce qui s'est vraiment passé ; ce que tu as compris, corrigé ou refusé doit sortir de ta bouche, pas de la mienne)

## Dimanche 13 décembre 2026 — Jalon 6 : l'écriture et la sécurité

**Ce que je voulais obtenir** : pouvoir ajouter une capture sur mon backend Supabase, avec des règles strictes (clé obligatoire, titre et catégorie contrôlés, fichiers limités), et prouver chaque point de la liste de contrôle de sécurité.

**Ce que j'ai essayé** : j'ai lancé `supabase/ecriture.sql` (contraintes sur la table, règle d'insertion, bucket `photos` limité à 8 Mo et aux images JPEG/PNG/WebP, nom de fichier imposé en UUID). Puis j'ai testé avec `curl.exe` : sans clé → 401 ; catégorie « tags » → 400 ; capture valide → 201 ; fichier `evil.php` → refusé (403) ; vraie image `.png` → acceptée et servie en `image/png` ; adresse en `http` → redirigée vers `https`.

**Ce que j'ai corrigé / appris** : `SECURITE.md` avait été téléchargé sous le nom « SECURITE (1).md » ; je l'ai renommé. J'ai écrit honnêtement les limites : Supabase vérifie le type annoncé du fichier, pas son contenu réel (point 6), et l'API brute renvoie le nom d'une contrainte dans ses erreurs (point 9, non coché).

## Dimanche 13 décembre 2026 — Remise : ce qui manquait dans la page « ce qui est attendu »

**Ce que je voulais obtenir** : comparer mon dépôt à la page, ligne par ligne.

**Ce que j'ai essayé / corrigé** :
- **404 en JSON** : Supabase répondait 200 avec un tableau vide pour un identifiant inconnu. J'ai ajouté la fonction SQL `capture(p_id)` (`supabase/fiche-perso.sql`) qui renvoie 404 + JSON ; l'app lit maintenant une capture par cette route.
- **Fiche personnelle (Rayan T.)** : champ `moment` (matin, midi, soir, nuit) refusé par le serveur hors liste ; liste triée par catégorie puis les plus récentes ; 5ᵉ catégorie `signaletique` avec sa couleur dans `theme.js`.
- **Clé hors du dépôt** : la clé publishable était écrite dans `api.js`. Je l'ai déplacée dans `.env` (`EXPO_PUBLIC_CLE_API`), ignoré par Git, avec un `.env.example`. Erreur en chemin : j'ai commité par accident `carte-web.zip` (qui contenait ma clé) ; je l'ai retiré avec `git rm --cached`, ajouté `*.zip` au `.gitignore`, refait le commit (`--amend`) et poussé (`--force-with-lease`).
- **`npx expo install`** échouait (conflit de versions de `react`) : j'ai utilisé `-- --legacy-peer-deps`.

## Dimanche 13 décembre 2026 — Jalons 4 et 6 côté app : photo, position, envoi

**Ce que je voulais obtenir** : prendre une vraie photo, relever la position, et envoyer la capture vers mon backend.

**Ce que j'ai essayé** : `expo-camera` et `expo-location` dans `Capture.js` (avec un texte qui explique les autorisations, et un refus qui ne plante pas) ; un écran `Envoyer.js` (titre, lieu, catégorie, moment) ; `envoyerCapture` dans `api.js` : la photo part dans le bucket `photos` avec un nom en UUID, puis la ligne est ajoutée. Le bouton est bloqué pendant l'envoi (pas de double envoi) et un échec garde ce qui a été saisi. Testé sur mon iPhone : ça marche.

**Ce que j'ai corrigé** : Windows a renommé certains fichiers téléchargés en « (1) » (`envoyer (1).js`) → Expo ne les trouvait pas ; j'ai retiré les « (1) ». Les paquets n'étaient pas installés (`expo-camera` introuvable) → installés avec `--legacy-peer-deps`.

## Dimanche 13 décembre 2026 — Carte web

**Ce que je voulais obtenir** : une page en ligne avec un repère par capture, lue dans mon backend.

**Ce que j'ai essayé** : une page Leaflet (`carte-web/index.html`) qui lit `captures` avec ma clé publishable, lue dans `config.js` (hors dépôt, `config.example.js` fourni). Le fond d'OpenStreetMap a bloqué la page ouverte depuis un fichier ; CARTO demandait une clé ; j'ai pris Esri World Street Map (sans clé, crédit affiché). Les textes des captures sont insérés avec `textContent`, jamais en HTML, pour qu'un titre ne puisse pas injecter de code. En ligne sur Netlify : https://gentle-stardust-480274.netlify.app/

**Ce que j'ai refusé** : un formulaire d'ajout sur la carte web (il demanderait une clé d'écriture dans une page publique).

## Dimanche 13 décembre 2026 — Direction artistique

Nom « Urban Eye », icône et écran de démarrage faits avec les 5 formes de catégories (voir `assets/`), déclarés dans `app.json`. Ils ne se voient que dans un build installé, pas dans Expo Go.
