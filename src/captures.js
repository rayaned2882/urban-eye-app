// Données de démonstration — titres, lieux et temps repris de la maquette Figma (6 captures par catégorie)
const L = (cat, liste) => liste.map(([titre, sous], i) => ({ id: `${cat}-${i}`, cat, titre, sous }));

export const parCategorie = {
  stickers: L('stickers', [['Slap tag chat', 'Ixelles · 2 min'], ['Sticker œil', 'Flagey · 1 h'], ['Mini-affiche', 'Jette · 3 h'], ['Mur de stickers', 'Flagey · 4 h'], ['Slap « Hello »', 'St-Gilles · Hier'], ['Étiquette détournée', 'Marolles · 2 j']]),
  enseignes: L('enseignes', [['Néon « Friterie »', 'St-Gilles · 1 h'], ['Plaque émaillée', 'Uccle · 5 h'], ['Lettrage peint', 'Marolles · 2 j'], ['Néon « Hôtel »', 'St-Gilles · 3 h'], ['Enseigne pharmacie', 'Jette · Hier'], ['Typo vitrine', 'Ixelles · 3 j']]),
  graff: L('graff', [['Fresque du canal', 'Molenbeek · Hier'], ['Pochoir chat', 'Anderlecht · 2 h'], ['Tag chromé', 'Schaerbeek · 6 h'], ['Wildstyle bleu', 'Forest · Hier'], ['Collage papier', 'Ixelles · 2 j'], ['Personnage géant', 'Laeken · 4 j']]),
  wtf: L('wtf', [['Œufs au plat géants', 'Jette · 3 j'], ['Chaise sur un toit', 'Etterbeek · 1 h'], ['Nain de jardin perdu', 'Uccle · 5 h'], ['Poteau en tricot', 'Ixelles · Hier'], ['Banc à l’envers', 'Evere · 2 j'], ['Panneau absurde', 'Auderghem · 4 j']]),
};

export const toutes = Object.values(parCategorie).flat();
const par = (titre) => toutes.find((c) => c.titre === titre);

// Page « Tout » : le mélange de la maquette (colonne gauche : Néon, Œufs, Slap ; colonne droite : Fresque, Mur, Lettrage)
export const tout = [par('Néon « Friterie »'), par('Fresque du canal'), par('Œufs au plat géants'), par('Mur de stickers'), par('Slap tag chat'), par('Lettrage peint')];

// Hauteurs des cartes dans la grille en mosaïque, dans l'ordre d'affichage
export const hauteurs = [270, 210, 200, 280, 230, 220];

// Tags proposés à l'écran « Classer », selon la catégorie choisie
export const tags = {
  stickers: ['#slaptag', '#chat', '#jaune'],
  enseignes: ['#néon', '#script', '#rouge'],
  graff: ['#fresque', '#pochoir', '#canal'],
  wtf: ['#absurde', '#mobilier', '#lol'],
};
export const repere = { stickers: 'Sticker repéré ?', enseignes: 'Enseigne repérée ?', graff: 'Graff repéré ?', wtf: 'Truc WTF repéré ?' };
