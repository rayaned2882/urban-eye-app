# PILOTAGE — Urban Eye (Expo / React Native)

> Journal de pilotage : ce que j'ai demandé, ce qui a été produit, ce que je dois vérifier.
> **À relire et corriger toi-même** : c'est ta compréhension qui est évaluée, pas le volume de code.

## 1. Ce qui a été demandé
- Source : la maquette Figma « PEEL — Urban Eye (T3 Info2D) » (36 liens) + la page de cours `seance-14.php`.
- Consigne choisie : « App Expo comme sur la page » — `theme.js` (seul fichier d'apparence), pastille de catégorie, carte, `FlatList`/grille 2 colonnes, filtres avec `useState`.
- Les 36 frames Figma = **13 écrans + des états** (ex. 4 « Explorer filtré » = 1 écran avec un `useState` de filtre ; 8 « Capture » = 1 écran avec `cat` + `flash` ; 4 « Fiche » = 1 écran avec une feuille ouverte ou non).

## 2. Correspondance frames → code
| Frames Figma | Fichier | État (useState) |
|---|---|---|
| 01 Onboarding | `screens/Onboarding.js` | — |
| 02 Explorer, 02b dark, 4 filtrés | `screens/Explorer.js` | `filtre`, mode sombre via `params.sombre` |
| 03 Capture (8 variantes) | `screens/Capture.js` | `cat`, `flash` |
| 04 Classer (4 variantes) | `screens/Classer.js` | `cat`, `actifs` (tags) |
| 05 Carte | `screens/CarteMap.js` | `cat` |
| 06, 06b, 06c, 06d Fiche | `screens/Fiche.js` | `aime`, `garde`, `feuille`, `ajoutee` |
| 07 Profil | `screens/Profil.js` | `filtre` |
| 08 Recherche | `screens/Recherche.js` | `texte`, `cat` |
| 09 Notifications | `screens/Notifications.js` | — |
| 10 Bravo | `screens/Bravo.js` | — |
| 11 Connexion | `screens/Connexion.js` | `email`, `mdp` |
| 12 Planches | `screens/Planches.js` | — |
| 13 Réglages | `screens/Reglages.js` | `reglages` (dans App) |

## 3. Choix techniques à pouvoir expliquer
- **Navigation maison** (`App.js`) : une pile `[{nom, params}]`, `aller(nom, params, reset)` et `retour()`. Pas de react-navigation pour rester lisible.
- **Aucune couleur en dur dans les composants** : tout est dans `src/theme.js` (palette claire + `sombre`, catégories, polices, ombre « sticker » sans flou).
- **Icônes et formes** exportées en SVG depuis Figma, redessinées avec `react-native-svg` (`src/icons.js`).
- **Photos** : dégradés (`expo-linear-gradient`) qui jouent « Photo — remplacer par ta photo » ; données de démo dans `captures.js`.

## 4. Limites connues (à corriger / assumer)
- Le code n'a **pas été lancé** sur un téléphone ni dans Expo Go : seulement vérifié syntaxiquement. À tester (`npx expo start`) et ajuster les positions si besoin.
- Mise en page en positions absolues sur 393×852 (comme la maquette) : à rendre fluide si le cours l'exige.
- Pas d'appareil photo réel, pas de vraie carte, pas d'authentification : démos.

## 5. Installation
```
npx create-expo-app urban-eye --template blank
cd urban-eye
npx expo install react-native-svg expo-linear-gradient expo-font @expo-google-fonts/unbounded @expo-google-fonts/dm-sans @expo-google-fonts/space-mono
```
Copie ensuite `App.js` et le dossier `src/` dans le projet, puis `npx expo start`.

## 6. Ce que je dois relire avant de rendre
- [ ] Pouvoir expliquer `useState` dans `Explorer.js` (filtre) et `Capture.js` (flash).
- [ ] Pouvoir expliquer `theme.js` et pourquoi il n'y a plus de couleur dans les écrans.
- [ ] Corriger tout ce qui ne correspond pas à ce que j'ai demandé.

---

## Mardi 24 novembre 2026 — Jalon 2 : la fiche d'une capture (séance 15)

> À relire et réécrire avec tes mots : ce texte a été préparé avec l'aide de Claude.

### Ce que mon application fait de plus
- Elle a plusieurs écrans et une navigation en pile (Expo Router). Toucher une carte de la grille ouvre sa fiche ; la flèche retour ramène à la grille.
- `/capture/999` (ou toute adresse sans capture) affiche « Capture introuvable » et un lien de retour, pas une erreur rouge.

### Ce que j'ai demandé
- Faire ce que demande la page de la séance 15, sur mon application Urban Eye (maquette Figma, 13 écrans), pas sur la grille de base du cours.

### Ce qui a changé dans le code
- `App.js` disparaît : le point d'entrée devient `expo-router/entry` (`package.json`) et un dossier `app/` où **un fichier = un écran**.
- `app/_layout.js` : le cadre (Stack) + chargement des polices + réglages partagés.
- `app/index.js` = la grille (Explorer) ; `app/capture/[id].js` = la fiche, qui ne reçoit que l'id et retrouve la capture avec `find`.
- `src/components/Carte.js` : la carte est un `Link asChild` autour d'un `Pressable`.
- `src/navigation.js` : traduit les anciens appels `aller('Nom')` en adresses ; `src/reglages.js` : le mode sombre partagé entre écrans.

### Ce que je dois pouvoir expliquer
- Pourquoi un fichier de `app/` est un écran, et à quoi sert `[id]` (comme `capture.php?id=3`).
- Pourquoi on ne transmet que l'id, et pourquoi on compare `String(c.id) === String(id)`.
- Pourquoi le test `if (!capture)` vient avant d'afficher la fiche.

### Écarts avec la page du cours (à assumer)
- Ma barre native est masquée : mes écrans ont leur propre flèche retour (maquette Figma).
- Mes ids sont des textes (`stickers-0`), pas des nombres : l'adresse est `/capture/stickers-0`.
- Le premier écran est la grille ; l'onboarding est sur `/onboarding` (atteint par « Se déconnecter »).
- Bonus (onglets) : non fait.

### Vérifié / non vérifié
- [ ] La grille s'affiche comme avant, filtres compris.
- [ ] Toucher une carte ouvre la fiche ; la flèche retour ramène à la grille.
- [ ] `/capture/999` affiche « Capture introuvable ».
- [ ] Commit du jour poussé sur GitHub.

---

## Mercredi 25 novembre 2026 — Jalon 5 : mon backend (séance 16)

> À écrire avec tes mots : les raisons doivent venir de ce que tu as vécu aux séances 10 et 11.

### Le backend que j'ai choisi, et pourquoi

- Choix : Supabase
- Pourquoi : (deux raisons, à toi : qu'est-ce qui t'a servi ou posé problème aux séances 10 et 11 ?)
- Ce qui m'inquiète pour la suite (l'envoi des photos, au jalon 6) : (à toi — les règles d'accès (RLS) en écriture ? le stockage des fichiers ?)

### Ce que j'ai demandé à l'assistant

- Le fichier SQL de la table `captures` (+ règle de lecture publique + captures de départ) et `src/api.js` (liste, une capture, traduction de la date).
- Je n'ai pas encore branché les écrans sur `api.js` : l'application lit encore `captures.js` (séance 17 / 19).

### Ce que j'ai corrigé ou refusé, et pourquoi

- (à compléter après avoir lancé le SQL et testé l'adresse `/rest/v1/captures?select=*`)

### À vérifier
- [ ] La table `captures` existe dans Table Editor, avec ses lignes.
- [ ] Sans clé, l'adresse de la liste est refusée ; avec la clé publiable, elle répond.
- [ ] La clé « secret » n'est nulle part dans le code ni sur GitHub.
