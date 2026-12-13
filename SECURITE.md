# Liste de contrôle de sécurité - Urban Eye

Prénom : Rayan
Backend : Supabase
Adresse du serveur en ligne : https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/captures

Cochez un point (`[x]`) seulement quand sa preuve est écrite à côté : un fichier et un numéro de ligne,
ou une commande et la réponse obtenue. Un point coché sans preuve ne compte pas.

Preuves obtenues le 13/12/2026, depuis PowerShell (`curl.exe`), avec la clé publishable uniquement.

| # | Point | Coché | Preuve |
|---|---|---|---|
| 1 | Le mot de passe de la base n'est pas dans le dépôt, ni dans son historique | [x] | Commande lancée : `git log --all -p \| Select-String -Pattern "service_role\|postgres://"`. Résultat : une seule ligne, le commentaire d'avertissement de `src/api.js` (« Jamais la clé secret / service_role dans l'application »). Aucun mot de passe ni adresse `postgres://` dans tout l'historique. Le mot de passe de la base reste chez Supabase. |
| 2 | La clé d'écriture n'est pas dans le dépôt | [x] | L'app n'utilise que la clé *publishable* (`src/api.js`, lignes 7-8), faite pour être publique : sans les règles d'accès (`supabase/ecriture.sql`), elle ne permet rien. La clé *secret* n'est nulle part : même commande qu'au point 1, une seule ligne trouvée (un commentaire). |
| 3 | Toute requête qui contient une donnée reçue est préparée | [x] | Aucune requête SQL n'est écrite par l'app : elle passe par l'API de Supabase (PostgREST), qui paramètre tout. Les valeurs mises dans une adresse passent par `encodeURIComponent` : `src/api.js`, ligne 44 (`listerCaptures`, filtre de catégorie) et ligne 51 (`lireCapture`, identifiant). Commande de preuve : `Select-String -Path src\api.js -Pattern encodeURIComponent`. |
| 4 | Ce qui entre est contrôlé : titre, catégorie (liste blanche), position | [x] | Contraintes : `supabase/ecriture.sql`, lignes 8-25 ; catégorie limitée par `supabase/captures.sql`. Test A (catégorie `tags`) : `HTTP/1.1 400 Bad Request`, `Proxy-Status: PostgREST; error=23514`, message `new row for relation "captures" violates check constraint "captures_categorie_check"`. |
| 5 | L'écriture exige la clé | [x] | Test B (sans clé) : `HTTP/1.1 401 Unauthorized`, `sb-error-code: UNAUTHORIZED_MISSING_API_KEY`, `{"message":"No API key found in request"}`. Test C (avec la clé, capture valide) : `HTTP/1.1 201 Created`. |
| 6 | Le type réel d'un fichier reçu est vérifié, et sa taille limitée | [ ] | Taille : bucket limité à 8 Mo (`supabase/ecriture.sql`, lignes 38 et 40). Type : seuls JPEG, PNG et WebP sont acceptés, mais **d'après le type annoncé et l'extension du nom** : Supabase ne relit pas le contenu du fichier. Limite à écrire avec mes mots ; je ne coche que si c'est accepté par le cours. |
| 7 | Le nom d'un fichier reçu est choisi par le serveur | [x] | La règle d'accès impose le nom : un UUID + `.jpg`, `.png` ou `.webp` (`supabase/ecriture.sql`, ligne 50). Test D (fichier `evil.php`) : `{"statusCode":"403","error":"Unauthorized","message":"new row violates row-level security policy"}`. |
| 8 | Le dossier des photos n'exécute rien | [x] | Le bucket `photos` ne sert que des fichiers statiques. Test E : envoi de `<uuid>.png` → `HTTP 200`, puis lecture publique `HTTP 200, type image/png`. |
| 9 | Une erreur en ligne ne montre ni message de la base, ni chemin de fichier | [ ] | **Point faible connu** : l'API brute de Supabase renvoie le nom de la contrainte (`captures_categorie_check`, voir test A). L'app, elle, n'affiche jamais ce message : en cas d'erreur elle montre seulement « Serveur injoignable » (`app/capture/[id].js`). Je ne coche pas ce point. |
| 10 | Tout passe en https | [x] | L'adresse du projet est en `https://`. Test F : `http://…/rest/v1/captures` → `HTTP 301`, redirigé vers `https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/captures`. L'en-tête HSTS est aussi visible dans la réponse du test B. |

Nettoyage : la ligne de test (id 26) et la photo de test ont été supprimées dans Supabase après les essais.

## Commandes de preuve

Dans un dossier de travail, crée `capture-valide.json` :
```json
{"titre":"Test sécurité","lieu":"Jette","categorie":"wtf","lat":50.88,"lng":4.33}
```
Et `capture-categorie-inconnue.json` : même contenu avec `"categorie":"tags"`.

- **A (catégorie inconnue → refusée)** :
  `curl.exe -i -X POST "https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/captures" -H "apikey: CLE" -H "Authorization: Bearer CLE" -H "Content-Type: application/json" -d "@capture-categorie-inconnue.json"`
  → attendu : `HTTP/1.1 400` avec le code `23514`.
- **B (sans clé → refusée)** :
  `curl.exe -i -X POST "https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/captures" -H "Content-Type: application/json" -d "@capture-valide.json"`
  → attendu : `HTTP/1.1 401`.
- **C (capture valide → créée)** : même commande que B avec `-H "apikey: CLE" -H "Authorization: Bearer CLE" -H "Prefer: return=representation"`
  → attendu : `HTTP/1.1 201`. Supprime ensuite la ligne « Test sécurité » dans Table Editor.
- **D (nom de fichier refusé)** : `curl.exe -i -X POST "https://jeeirymjdxcuzjvzinmw.supabase.co/storage/v1/object/photos/evil.php" -H "apikey: CLE" -H "Authorization: Bearer CLE" -H "Content-Type: image/png" --data-binary "@une-image.png"`
  → attendu : refus (`403` ou `400`).
- **E (photo servie comme image)** : envoie une vraie photo nommée `<uuid>.png` depuis l'app, puis `curl.exe -I <adresse de la photo>` → `Content-Type: image/png`.
- **F (http)** : voir point 10.