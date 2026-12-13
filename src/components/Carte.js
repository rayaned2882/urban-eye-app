import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { couleurs, polices, ombre } from '../theme';
import { Forme } from '../icons';
import FondPhoto from './Fond';

// Carte d'une capture : photo (dégradé), badge de catégorie, titre, lieu · temps
export default function Carte({ capture, p = couleurs }) {
  const { cat, titre, sous, hauteur, image } = capture;
  // Link asChild refuse un tableau de styles sur son enfant : on l'aplatit en un seul objet.
  const style = StyleSheet.flatten([{ backgroundColor: p.carte, borderWidth: 2, borderColor: p.trait, borderRadius: 18, overflow: 'hidden', width: '100%', height: hauteur }, ombre(4, p.trait)]);
  return (
    <Link href={{ pathname: '/capture/[id]', params: { id: String(capture.id) } }} asChild>
    <Pressable style={style}>
      <FondPhoto cat={cat} angle={138} style={{ flex: 1, overflow: 'hidden' }}>
        {image
          ? <Image source={{ uri: image }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          : <View style={{ position: 'absolute', left: 40, top: 50, opacity: 0.18 }}><Forme cat={cat} taille={150} couleur={couleurs.blanc} trait="transparent" /></View>}
        <View style={{ position: 'absolute', left: 10, top: 10, backgroundColor: couleurs.carte, borderWidth: 1.5, borderColor: couleurs.trait, borderRadius: 999, padding: 4 }}><Forme cat={cat} taille={18} /></View>
      </FondPhoto>
      <View style={{ paddingHorizontal: 12, paddingVertical: 10, gap: 2 }}>
        <Text style={{ fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: p.texte }} numberOfLines={2}>{titre}</Text>
        <Text style={{ fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: p.texteDoux, textTransform: 'uppercase' }}>{sous}</Text>
      </View>
    </Pressable>
    </Link>
  );
}
