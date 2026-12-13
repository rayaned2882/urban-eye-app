-- Urban Eye — séance 17 : l'écriture côté Supabase (à coller dans SQL Editor, puis Run).
-- Principe : lire est public ; écrire n'est permis qu'avec la clé publishable, dans un cadre strict
-- (colonnes contrôlées, photos limitées en type, en taille et en nom) ; modifier et supprimer restent interdits.

-- 1. CONTRÔLES SUR LA TABLE (ce qui entre doit avoir un sens) -------------------------------------
alter table public.captures alter column date set default current_date;

alter table public.captures drop constraint if exists captures_titre_longueur;
alter table public.captures add  constraint captures_titre_longueur check (char_length(btrim(titre)) between 1 and 100);

alter table public.captures drop constraint if exists captures_lieu_longueur;
alter table public.captures add  constraint captures_lieu_longueur  check (char_length(btrim(lieu))  between 1 and 100);

alter table public.captures drop constraint if exists captures_auteur_longueur;
alter table public.captures add  constraint captures_auteur_longueur check (char_length(auteur) between 1 and 50);

alter table public.captures drop constraint if exists captures_lat_valide;
alter table public.captures add  constraint captures_lat_valide check (lat is null or lat between -90 and 90);

alter table public.captures drop constraint if exists captures_lng_valide;
alter table public.captures add  constraint captures_lng_valide check (lng is null or lng between -180 and 180);

-- l'image, si elle existe, est une adresse https (la catégorie est déjà limitée par la table : stickers, enseignes, graff, wtf)
alter table public.captures drop constraint if exists captures_image_https;
alter table public.captures add  constraint captures_image_https check (image is null or image like 'https://%');

-- 2. RÈGLE D'ACCÈS : on AJOUTE l'insertion, et seulement elle ----------------------------------------
-- Aucune règle pour update ni delete : avec RLS activée, ce qui n'est pas autorisé est refusé.
drop policy if exists "insertion controlee" on public.captures;
create policy "insertion controlee"
  on public.captures for insert
  to anon, authenticated
  with check (true);   -- les contrôles sont les contraintes ci-dessus

-- 3. LE STOCKAGE DES PHOTOS : bucket « photos » ----------------------------------------------------
-- public (on peut LIRE une photo avec son adresse) ; 8 Mo maximum ; seulement JPEG, PNG ou WebP.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 8388608, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = true, file_size_limit = 8388608, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

-- Envoyer une photo : seulement dans « photos », avec un nom choisi par l'application (un UUID + extension).
-- Pas de règle update/delete : on ne peut ni écraser ni supprimer une photo.
drop policy if exists "photos : envoi controle" on storage.objects;
create policy "photos : envoi controle"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'photos'
    and name ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(jpg|png|webp)$'
  );
