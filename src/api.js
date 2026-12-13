// api.js — le SEUL fichier qui parle au serveur. Les écrans appellent ces fonctions, jamais fetch directement :
// changer de serveur (Amorce → Supabase → un autre) ne touche donc que ce fichier.
//
// Backend : Supabase (API REST générée automatiquement à partir de la table `captures`).

// À remplir avec TES valeurs (Supabase → Project Settings → API) :
const SUPABASE_URL = 'https://jeeirymjdxcuzjvzinmw.supabase.co';
const CLE_PUBLIABLE = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImplZWlyeW1qZHhjdXpqdnppbm13Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcxNjE0MjEsImV4cCI6MjExMjczNzQyMX0.I3-HFsm8qsoMpcIzxZd2-UN9wFtXgVmzc_-thY6nKQc'; // « publishable » / « anon » : faite pour être publique.
// ⚠ Jamais la clé « secret » / « service_role » dans l'application : elle contourne toutes les règles d'accès.

const ENTETES = { apikey: CLE_PUBLIABLE, Authorization: `Bearer ${CLE_PUBLIABLE}` };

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
        cat: ligne.categorie,
    sous: `${ligne.lieu} · ${formaterDate(ligne.date)}`,
  };
}

async function lire(chemin) {
  const reponse = await fetch(`${SUPABASE_URL}/rest/v1/${chemin}`, { headers: ENTETES });
  if (!reponse.ok) throw new Error(`Serveur : erreur ${reponse.status}`);
  return reponse.json(); // Supabase répond toujours un tableau, même pour une seule capture.
}

// La liste (la plus récente d'abord), éventuellement réduite à une catégorie : /capture?categorie=graff
export async function listerCaptures(categorie) {
  const filtre = categorie ? `&categorie=eq.${encodeURIComponent(categorie)}` : '';
  const lignes = await lire(`captures?select=*&order=date.desc,id.desc${filtre}`);
  return lignes.map(traduire);
}

// Une capture, ou null si l'id n'existe pas (Supabase répond alors un tableau vide, pas une 404).
export async function lireCapture(id) {
  const lignes = await lire(`captures?select=*&id=eq.${encodeURIComponent(id)}`);
  return lignes.length ? traduire(lignes[0]) : null;
}
