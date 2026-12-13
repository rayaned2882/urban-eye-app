-- Urban Eye — donne une image à chaque capture qui n'en a pas (la page demande : « chaque image de la liste s'ouvre »).
-- Ce sont des photos d'attente (picsum.photos) : elles seront remplacées par les captures prises depuis l'application.
update public.captures
set image = 'https://picsum.photos/seed/urban-eye-' || id || '/600/800'
where image is null;
