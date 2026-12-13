import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { couleurs, polices, ombre } from '../theme';
import { Icone } from '../icons';

// Barre d'onglets : Explorer · Carte · [Capture] · Planches · Profil
export default function TabBar({ actif, aller, p = couleurs }) {
  const onglet = (cle, nom, ecran, icone) => (
    <Pressable key={cle} style={{ width: 56, alignItems: 'center', gap: 4 }} onPress={() => aller(ecran, {}, true)}>
      <Icone nom={icone} taille={24} couleur={actif === cle ? p.texte : p.texteDoux} />
      <Text style={{ fontFamily: polices.texteMoyen, fontSize: 11, lineHeight: 16, color: actif === cle ? p.texte : p.texteDoux }}>{nom}</Text>
    </Pressable>
  );
  return (
    <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 92, backgroundColor: p.carte, borderTopWidth: 2, borderColor: p.trait, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingTop: 8, paddingBottom: 20 }}>
      {onglet('explorer', 'Explorer', 'Explorer', 'home')}
      {onglet('carte', 'Carte', 'Carte', 'map')}
      <Pressable style={[{ width: 68, height: 68, borderRadius: 34, backgroundColor: couleurs.flamme, borderWidth: 3, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center', marginTop: -28 }, ombre(4)]} onPress={() => aller('Capture', { cat: 'stickers', flash: false })}>
        <Icone nom="camera" taille={30} couleur={couleurs.texte} />
      </Pressable>
      {onglet('planches', 'Planches', 'Planches', 'layers')}
      {onglet('profil', 'Profil', 'Profil', 'user')}
    </View>
  );
}
