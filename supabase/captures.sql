-- Urban Eye — table des captures (Supabase). À coller dans SQL Editor, puis Run.
-- Contrat de la séance 16 : id, titre, lieu, date, categorie, image, lat, lng, auteur.

create table if not exists public.captures (
  id         bigint generated always as identity primary key,
  titre      text    not null,
  lieu       text    not null,
  date       date    not null,
  categorie  text    not null check (categorie in ('stickers', 'enseignes', 'graff', 'wtf')),
  image      text,            -- adresse complète de la photo (Storage, jalon 6) ; vide pour l'instant
  lat        double precision,
  lng        double precision,
  auteur     text    not null default 'demo'
);

-- Règles d'accès (RLS) : tout le monde peut LIRE, personne ne peut écrire avec la clé publiable.
-- (L'écriture arrivera au jalon 6, avec ses propres règles.)
alter table public.captures enable row level security;

drop policy if exists "lecture publique" on public.captures;
create policy "lecture publique"
  on public.captures for select
  to anon, authenticated
  using (true);

-- Données de départ : les captures de la maquette (positions = centre approximatif du quartier).
insert into public.captures (titre, lieu, date, categorie, image, lat, lng, auteur) values
  ('Slap tag chat', 'Ixelles', '2026-12-11', 'stickers', null, 50.8333, 4.3667, 'demo'),
  ('Sticker œil', 'Flagey', '2026-12-11', 'stickers', null, 50.8274, 4.372, 'demo'),
  ('Mini-affiche', 'Jette', '2026-12-11', 'stickers', null, 50.8793, 4.327, 'demo'),
  ('Mur de stickers', 'Flagey', '2026-12-11', 'stickers', null, 50.8274, 4.372, 'demo'),
  ('Slap « Hello »', 'Saint-Gilles', '2026-12-10', 'stickers', null, 50.8286, 4.3453, 'demo'),
  ('Étiquette détournée', 'Marolles', '2026-12-09', 'stickers', null, 50.84, 4.347, 'demo'),
  ('Néon « Friterie »', 'Saint-Gilles', '2026-12-11', 'enseignes', null, 50.8286, 4.3453, 'demo'),
  ('Plaque émaillée', 'Uccle', '2026-12-11', 'enseignes', null, 50.8, 4.338, 'demo'),
  ('Lettrage peint', 'Marolles', '2026-12-09', 'enseignes', null, 50.84, 4.347, 'demo'),
  ('Néon « Hôtel »', 'Saint-Gilles', '2026-12-11', 'enseignes', null, 50.8286, 4.3453, 'demo'),
  ('Enseigne pharmacie', 'Jette', '2026-12-10', 'enseignes', null, 50.8793, 4.327, 'demo'),
  ('Typo vitrine', 'Ixelles', '2026-12-08', 'enseignes', null, 50.8333, 4.3667, 'demo'),
  ('Fresque du canal', 'Molenbeek', '2026-12-10', 'graff', null, 50.855, 4.314, 'demo'),
  ('Pochoir chat', 'Anderlecht', '2026-12-11', 'graff', null, 50.836, 4.308, 'demo'),
  ('Tag chromé', 'Schaerbeek', '2026-12-11', 'graff', null, 50.867, 4.373, 'demo'),
  ('Wildstyle bleu', 'Forest', '2026-12-10', 'graff', null, 50.81, 4.314, 'demo'),
  ('Collage papier', 'Ixelles', '2026-12-09', 'graff', null, 50.8333, 4.3667, 'demo'),
  ('Personnage géant', 'Laeken', '2026-12-07', 'graff', null, 50.88, 4.356, 'demo'),
  ('Œufs au plat géants', 'Jette', '2026-12-08', 'wtf', null, 50.8793, 4.327, 'demo'),
  ('Chaise sur un toit', 'Etterbeek', '2026-12-11', 'wtf', null, 50.834, 4.389, 'demo'),
  ('Nain de jardin perdu', 'Uccle', '2026-12-11', 'wtf', null, 50.8, 4.338, 'demo'),
  ('Poteau en tricot', 'Ixelles', '2026-12-10', 'wtf', null, 50.8333, 4.3667, 'demo'),
  ('Banc à l’envers', 'Evere', '2026-12-09', 'wtf', null, 50.87, 4.4, 'demo'),
  ('Panneau absurde', 'Auderghem', '2026-12-07', 'wtf', null, 50.817, 4.426, 'demo');
