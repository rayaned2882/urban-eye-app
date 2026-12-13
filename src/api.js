import * as Crypto from 'expo-crypto';

// api.js — le SEUL fichier qui parle au serveur. Les écrans appellent ces fonctions, jamais fetch directement :
// changer de serveur (Amorce → Supabase → un autre) ne touche donc que ce fichier.
//
// Backend : Supabase (API REST générée automatiquement à partir de la table `captures`).

// L'adresse du projet est publique. La clé vient du fichier .env (jamais écrit dans le dépôt) :
//   EXPO_PUBLIC_CLE_API=<clé « publishable » de Supabase → Project Settings → API>
const SUPABASE_URL = 'https://jeeirymjdxcuzjvzinmw.supabase.co';
const CLE_API = process.env.EXPO_PUBLIC_CLE_API;
// ⚠ Jamais la clé « secret » / « service_role » dans l'application : elle contourne toutes les règles d'accès.

// Une clé « sb_publishable_… » s'envoie seule dans `apikey` ; l'ancienne clé « anon » (un long jeton qui commence par eyJ)
// s'envoie aussi dans `Authorization`.
const ENTETES = CLE_API && CLE_API.startsWith('eyJ')
  ? { apikey: CLE_API, Authorization: `Bearer ${CLE_API}` }
  : { apikey: CLE_API };

// Supabase donne la date en AAAA-MM-JJ ; l'application attend JJ/MM/AAAA (le contrat de la séance 16).
function formaterDate(iso) {
  const [annee, mois, jour] = String(iso).split('-');
  return `${jour}/${mois}/${annee}`;
}

// Comble les écarts entre la ligne Supabase et la capture que les écrans connaissent.
function traduire(ligne) {
  return {
    id: ligne.id,
    titre: ligne.titre,
    lieu: ligne.lieu,
    date: formaterDate(ligne.date),
    categorie: ligne.categorie,
    image: ligne.image,
    lat: ligne.lat,
    lng: ligne.lng,
    auteur: ligne.auteur,
    moment: ligne.moment, // mon champ personnel : matin, midi, soir ou nuit
    // Les écrans de l'app (maquette Figma) lisent ces deux champs : on les comble ici, pas dans les écrans.
    cat: ligne.categorie,
    sous: `${ligne.lieu} · ${formaterDate(ligne.date)}`,
  };
}

function verifierCle() {
  if (!CLE_API) throw new Error('Clé API absente : crée le fichier .env (voir .env.example) puis relance expo start -c');
}

async function lire(chemin) {
  verifierCle();
  const reponse = await fetch(`${SUPABASE_URL}/rest/v1/${chemin}`, { headers: ENTETES });
  if (!reponse.ok) throw new Error(`Serveur : erreur ${reponse.status}`);
  return reponse.json();
}

// La liste, triée par catégorie (A → Z) puis les plus récentes d'abord (ma fiche personnelle),
// éventuellement réduite à une catégorie : captures?categorie=eq.graff
export async function listerCaptures(categorie) {
  const filtre = categorie ? `&categorie=eq.${encodeURIComponent(categorie)}` : '';
  const lignes = await lire(`captures?select=*&order=categorie.asc,date.desc,id.desc${filtre}`);
  return lignes.map(traduire);
}

// Une capture, ou null si l'id n'existe pas. Le serveur répond alors 404 en JSON
// (fonction SQL « capture », voir supabase/fiche-perso.sql).
export async function lireCapture(id) {
  verifierCle();
  const reponse = await fetch(`${SUPABASE_URL}/rest/v1/rpc/capture?p_id=${encodeURIComponent(id)}`, { headers: ENTETES });
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new Error(`Serveur : erreur ${reponse.status}`);
  const ligne = await reponse.json();
  return ligne && ligne.id ? traduire(ligne) : null;
}

// Envoie une capture : d'abord la photo (bucket « photos », nom choisi ICI : un UUID, jamais celui du téléphone),
// ensuite la ligne dans la table. Si une étape échoue, une erreur est levée : l'écran garde ce que l'élève a saisi.
export async function envoyerCapture({ titre, lieu, categorie, moment, lat, lng, photo }) {
  verifierCle();
  let image = null;
  if (photo) {
    const nom = `${Crypto.randomUUID()}.jpg`;
    const fichier = await (await fetch(photo)).blob();
    const envoi = await fetch(`${SUPABASE_URL}/storage/v1/object/photos/${nom}`, {
      method: 'POST',
      headers: { ...ENTETES, 'Content-Type': 'image/jpeg' },
      body: fichier,
    });
    if (!envoi.ok) throw new Error(`Envoi de la photo : erreur ${envoi.status}`);
    image = `${SUPABASE_URL}/storage/v1/object/public/photos/${nom}`;
  }
  const reponse = await fetch(`${SUPABASE_URL}/rest/v1/captures`, {
    method: 'POST',
    headers: { ...ENTETES, 'Content-Type': 'application/json', Prefer: 'return=representation' },
    body: JSON.stringify({ titre, lieu, categorie, moment, image, lat, lng, auteur: 'rayan' }),
  });
  if (!reponse.ok) throw new Error(`Envoi de la capture : erreur ${reponse.status}`);
  const [ligne] = await reponse.json();
  return traduire(ligne);
}
