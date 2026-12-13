import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { couleurs, polices } from '../theme';
import { Icone, Forme } from '../icons';

// 11 Connexion — fond flamme, deux champs contrôlés par useState (démo : aucune vraie authentification)
export default function Connexion({ aller, retour }) {
  const [email, setEmail] = useState('rayan@heff.be');
  const [mdp, setMdp] = useState('');
  return (
    <View style={styles.ecran}>
      <Pressable style={styles.retour} onPress={retour}><Icone nom="back" /></Pressable>
      <View style={{ position: 'absolute', left: 270, top: 110 }}><Forme cat="stickers" taille={90} /></View>
      <View style={{ position: 'absolute', left: 220, top: 180, transform: [{ rotate: '10deg' }] }}><Forme cat="wtf" taille={60} /></View>
      <Text style={styles.titre}>Re-bonjour.</Text>
      <Text style={styles.texte}>Connecte-toi pour retrouver ta collection et tes séries.</Text>

      <View style={[styles.champ, { top: 360 }]}>
        <Text style={styles.mono}>E-MAIL</Text>
        <View style={styles.saisieLigne}><Icone nom="mail" taille={16} /><TextInput value={email} onChangeText={setEmail} style={styles.saisie} autoCapitalize="none" keyboardType="email-address" /></View>
      </View>
      <View style={[styles.champ, { top: 436 }]}>
        <Text style={styles.mono}>MOT DE PASSE</Text>
        <View style={styles.saisieLigne}><Icone nom="lock" taille={16} /><TextInput value={mdp} onChangeText={setMdp} style={styles.saisie} secureTextEntry placeholder="••••••••••" placeholderTextColor={couleurs.texteDoux} /></View>
      </View>
      <Text style={styles.oublie}>Mot de passe oublié ?</Text>

      <Pressable style={[styles.cta, { top: 690, backgroundColor: couleurs.texte }]} onPress={() => aller('Explorer', {}, true)}>
        <Text style={[styles.ctaTexte, { color: couleurs.fond }]}>Se connecter</Text>
      </Pressable>
      <Pressable style={[styles.cta, { top: 760, height: 52, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait }]} onPress={() => aller('Explorer', {}, true)}>
        <Text style={styles.ctaTexte}>Continuer avec Apple</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.flamme },
  retour: { position: 'absolute', left: 24, top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  titre: { position: 'absolute', left: 24, top: 230, fontFamily: polices.titre, fontSize: 40, lineHeight: 44, color: couleurs.surTexte },
  texte: { position: 'absolute', left: 24, top: 286, width: 330, fontFamily: polices.texte, fontSize: 16, lineHeight: 24, color: couleurs.surTexte },
  champ: { position: 'absolute', left: 24, width: 345, height: 64, borderRadius: 16, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, paddingHorizontal: 18, justifyContent: 'center', gap: 2 },
  mono: { fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: couleurs.texteDoux },
  saisieLigne: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  saisie: { flex: 1, fontFamily: polices.texte, fontSize: 16, lineHeight: 24, color: couleurs.texte, padding: 0 },
  oublie: { position: 'absolute', left: 24, top: 524, fontFamily: polices.texteGras, fontSize: 14, color: couleurs.surTexte },
  cta: { position: 'absolute', left: 24, width: 345, height: 56, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  ctaTexte: { fontFamily: polices.texteGras, fontSize: 17, lineHeight: 24, color: couleurs.surTexte },
});
