# Remise Urban Eye

Prénom : Rayan Thamers.

## Backend
Choisi : Supabase
Adresse de la liste des captures : https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/captures?select=*&order=categorie.asc,date.desc
Adresse d'une capture : https://jeeirymjdxcuzjvzinmw.supabase.co/rest/v1/rpc/capture?p_id=1
(Supabase demande la clé sur chaque requête : ajouter `&apikey=<la clé de cle.txt>` à l'adresse, ou l'en-tête `apikey`. Un identifiant inconnu, par exemple `p_id=99999`, répond 404 en JSON.)

## Carte web
Adresse : [à compléter](https://gentle-stardust-480274.netlify.app/)

## Build
Android (test interne Google Play) ou iPhone (TestFlight) : à compléter
Lien : à compléter

## Preuves (facultatif : une vidéo d'une minute au plus, si le build ne permet pas de le voir)
Photo et position : à compléter
Envoi d'une capture : à compléter

## Bonus réalisés
- aucun pour l'instant

## Ma fiche personnelle (Rayan T.)
- Champ : `moment` (matin, midi, soir, nuit), refusé par le serveur hors de cette liste (`supabase/fiche-perso.sql`).
- Tri de la liste : catégorie de A à Z, puis les plus récentes d'abord.
- Cinquième catégorie : `signaletique`, avec sa couleur dans `src/theme.js`.

## Sécurité
La liste de contrôle cochée, avec ses preuves : voir `SECURITE.md`.
