-- Urban Eye — ma fiche personnelle (Rayan T.) + 404 en JSON. À coller dans Supabase → SQL Editor, puis Run.

-- 1. MON CHAMP : « moment » (matin, midi, soir ou nuit). Le serveur refuse toute autre valeur.
alter table public.captures add column if not exists moment text;
alter table public.captures drop constraint if exists captures_moment_valide;
alter table public.captures add  constraint captures_moment_valide
  check (moment is null or moment in ('matin', 'midi', 'soir', 'nuit'));

-- 2. MA 5e CATÉGORIE : « signaletique » (les autres élèves n'ont pas la même : le serveur refuse tout le reste)
alter table public.captures drop constraint if exists captures_categorie_check;
alter table public.captures add  constraint captures_categorie_check
  check (categorie in ('stickers', 'enseignes', 'graff', 'wtf', 'signaletique'));

-- 3. Au moins deux captures de cette catégorie, avec leur moment
insert into public.captures (titre, lieu, date, categorie, image, lat, lng, auteur, moment) values
  ('Panneau sens interdit détourné', 'Ixelles',      '2026-12-02', 'signaletique', null, 50.8333, 4.3667, 'demo', 'soir'),
  ('Flèche de chantier repeinte',    'Saint-Gilles', '2026-12-05', 'signaletique', null, 50.8275, 4.3459, 'demo', 'matin'),
  ('Plaque de rue ancienne',         'Jette',        '2026-12-08', 'signaletique', null, 50.8789, 4.3333, 'demo', 'midi');

-- 4. Un moment pour les captures déjà en base (valeurs d'exemple)
update public.captures
set moment = (array['matin', 'midi', 'soir', 'nuit'])[1 + (id % 4)::int]
where moment is null;

-- 5. LE 404 EN JSON : une capture demandée par son identifiant.
-- Appel : GET /rest/v1/rpc/capture?p_id=12  → 200 + la capture en JSON, ou 404 + un message en JSON si elle n'existe pas.
create or replace function public.capture(p_id bigint)
returns json
language plpgsql
stable
as $$
declare
  ligne json;
begin
  select to_json(c) into ligne from public.captures c where c.id = p_id;
  if ligne is null then
    perform set_config('response.status', '404', true);   -- PostgREST lit ce réglage : c'est le code HTTP renvoyé
    return json_build_object('code', '404', 'message', 'Capture introuvable');
  end if;
  return ligne;
end;
$$;

grant execute on function public.capture(bigint) to anon, authenticated;
