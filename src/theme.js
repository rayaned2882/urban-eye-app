// theme.js — le SEUL fichier qui décide de l'apparence (valeurs lues dans la maquette Figma « PEEL — Urban Eye »)
export const couleurs = {
  fond: '#FFF6EA',          // surface/bg
  carte: '#FFFFFF',         // surface/card
  creux: '#F0E8DB',         // surface/sunken
  texte: '#16110E',         // text/primary
  texteDoux: '#6E645B',     // text/muted
  surTexte: '#16110E',      // text/on-color (texte posé sur une couleur vive)
  trait: '#16110E',         // line/strong
  flamme: '#FF5A00',        // brand/flamme
  succes: '#12B76A',
  danger: '#D70022',
  cameraFond: '#0E0B09',
  cameraBouton: '#2A2320',
  blanc: '#FFFFFF',
  photoFin: '#2B241F',                  // fin du dégradé « photo à remplacer »
  eau: '#2F6BFF',                       // canal sur la carte, pastille « près de toi »
  eauVoile: 'rgba(47,107,255,0.28)',
  jourVide: '#3A312B',                  // jour de série non réalisé (sur fond sombre)
  defiPuce: '#4A423C',                  // petites formes du défi du jour
  voileCamera: 'rgba(14,11,9,0.45)',    // bandeau haut du viseur
  voileCameraBas: 'rgba(14,11,9,0.78)', // bandeau bas du viseur
  voileFlash: 'rgba(255,255,255,0.16)',
  voileModal: 'rgba(22,17,14,0.55)',    // fond derrière les feuilles du bas
  bouton: 'rgba(22,17,14,0.6)',         // boutons ronds posés sur la caméra
};

// Les cinq catégories (les quatre d'Urban Eye + ma 5e) : une couleur, un nom, une forme
export const categories = {
  stickers:  { nom: 'Stickers',  couleur: '#FFD000', forme: 'cercle' },
  enseignes: { nom: 'Enseignes', couleur: '#FF1E1E', forme: 'carre' },
  graff:     { nom: 'Graff',     couleur: '#FF3EA5', forme: 'etoile' },
  wtf:       { nom: 'WTF',       couleur: '#B8FF2C', forme: 'triangle' },
  signaletique: { nom: 'Signalétique', couleur: '#3DA5FF', forme: 'octogone' }, // ma 5e catégorie (fiche personnelle)
};
export const ordreCategories = ['stickers', 'enseignes', 'graff', 'wtf', 'signaletique'];

export const polices = {
  titre: 'Unbounded_700Bold',
  texte: 'DMSans_400Regular',
  texteMoyen: 'DMSans_500Medium',
  texteGras: 'DMSans_600SemiBold',
  mono: 'SpaceMono_400Regular',
};

export const rayons = { carte: 18, tuile: 18, pilule: 999, gros: 24 };

// Ombre « sticker » : décalée et sans flou (Figma : 4px 4px 0 #16110E)
export const ombre = (dx = 4, couleur = couleurs.trait) => ({
  shadowColor: couleur, shadowOffset: { width: dx, height: dx }, shadowOpacity: 1, shadowRadius: 0, elevation: 0,
});

// Mode sombre : les valeurs lues dans la maquette « 02b Explorer — Dark mode » (cartes #241D19, traits et textes crème)
export const sombre = {
  ...couleurs,
  fond: '#16110E', carte: '#241D19', creux: '#2B241F',
  texte: '#FFF6EA', texteDoux: '#B4A99E', trait: '#FFF6EA',
};
export const palette = (modeSombre) => (modeSombre ? sombre : couleurs);
