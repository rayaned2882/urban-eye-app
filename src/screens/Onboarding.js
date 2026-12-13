import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { couleurs, polices, ombre } from '../theme';
import { Forme } from '../icons';

// 01 Onboarding — fond « flamme », 4 formes, CTA
export default function Onboarding({ aller }) {
  return (
    <View style={styles.ecran}>
      <View style={{ position: 'absolute', left: 180, top: 90 }}><Forme cat="stickers" taille={170} ombre={8} /></View>
      <View style={{ position: 'absolute', left: 40, top: 150, transform: [{ rotate: '10deg' }] }}><Forme cat="enseignes" taille={120} ombre={8} /></View>
      <View style={{ position: 'absolute', left: 150, top: 250 }}><Forme cat="graff" taille={150} ombre={8} /></View>
      <View style={{ position: 'absolute', left: 40, top: 269, transform: [{ rotate: '-12deg' }] }}><Forme cat="wtf" taille={100} ombre={8} /></View>

      <Text style={styles.mono}>4 FORMES · 4 CATÉGORIES</Text>
      <Text style={styles.titre}>Ouvre l’œil.{'\n'}Décolle la ville.</Text>
      <Text style={styles.texte}>Capture les stickers, enseignes, graffs et trucs WTF de ta ville. Classe-les. Construis tes planches de tendances.</Text>

      <Pressable style={[styles.cta, ombre(4)]} onPress={() => aller('Explorer', {}, true)}>
        <Text style={styles.ctaTexte}>Commencer à peeler</Text>
      </Pressable>
      <Pressable style={styles.lien} onPress={() => aller('Connexion')}>
        <Text style={styles.lienTexte}>J’ai déjà un compte</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.flamme },
  mono: { position: 'absolute', left: 32, top: 460, fontFamily: polices.mono, fontSize: 12, lineHeight: 14, letterSpacing: 0.48, color: couleurs.surTexte },
  titre: { position: 'absolute', left: 32, top: 484, width: 330, fontFamily: polices.titre, fontSize: 36, lineHeight: 42, letterSpacing: -0.36, color: couleurs.surTexte },
  texte: { position: 'absolute', left: 32, top: 584, width: 320, fontFamily: polices.texte, fontSize: 16, lineHeight: 24, color: couleurs.surTexte },
  cta: { position: 'absolute', left: 24, top: 712, width: 345, height: 58, borderRadius: 999, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  ctaTexte: { fontFamily: polices.texteGras, fontSize: 17, lineHeight: 24, color: couleurs.texte },
  lien: { position: 'absolute', left: 0, right: 0, top: 790, alignItems: 'center' },
  lienTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
});
