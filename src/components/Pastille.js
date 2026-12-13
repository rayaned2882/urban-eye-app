import React from 'react';
import { Pressable, Text } from 'react-native';
import { couleurs, categories, polices, ombre } from '../theme';
import { Forme } from '../icons';

// Pastille de catégorie (filtre) : active = couleur de la catégorie + ombre ; sinon blanche
export default function Pastille({ cat, actif, onPress, p = couleurs }) {
  const c = categories[cat];
  return (
    <Pressable onPress={onPress} style={[{ flexDirection: 'row', alignItems: 'center', gap: 8, paddingLeft: 10, paddingRight: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 2, borderColor: p.trait }, actif ? { backgroundColor: c.couleur, ...ombre(3, p.trait) } : { backgroundColor: p.carte }]}>
      <Forme cat={cat} taille={18} />
      <Text style={{ fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: actif ? couleurs.surTexte : p.texte }}>{c.nom}</Text>
    </Pressable>
  );
}

export function PastilleTout({ actif, onPress, nombre, p = couleurs }) {
  return (
    <Pressable onPress={onPress} style={[{ paddingHorizontal: 16, paddingVertical: 9, borderRadius: 999, backgroundColor: actif ? p.texte : p.carte }, !actif && { borderWidth: 2, borderColor: p.trait, paddingVertical: 7, paddingHorizontal: 14 }]}>
      <Text style={{ fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: actif ? p.fond : p.texte }}>{nombre ? `Tout · ${nombre}` : 'Tout'}</Text>
    </Pressable>
  );
}
