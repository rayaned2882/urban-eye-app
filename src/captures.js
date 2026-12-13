// captures.js — plus aucune capture écrite en dur : les captures viennent du serveur (src/api.js).
// Il ne reste ici que des réglages d'affichage.

// Hauteurs des cartes dans la grille en mosaïque, dans l'ordre d'affichage
export const hauteurs = [270, 210, 200, 280, 230, 220];

// Tags proposés à l'écran « Classer », selon la catégorie choisie
export const tags = {
  stickers: ['#slaptag', '#chat', '#jaune'],
  enseignes: ['#néon', '#script', '#rouge'],
  graff: ['#fresque', '#pochoir', '#canal'],
  wtf: ['#absurde', '#mobilier', '#lol'],
  signaletique: ['#panneau', '#flèche', '#plaque'],
};

// Texte d'invitation du viseur, selon la catégorie
export const repere = {
  stickers: 'Sticker repéré ?',
  enseignes: 'Enseigne repérée ?',
  graff: 'Graff repéré ?',
  wtf: 'Truc WTF repéré ?',
  signaletique: 'Panneau repéré ?',
};
