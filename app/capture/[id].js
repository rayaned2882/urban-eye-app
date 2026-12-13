import React from 'react';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useCapture } from '../../src/useCaptures';
import { couleurs, polices } from '../../src/theme';
import { useNav } from '../../src/navigation';
import Fiche from '../../src/screens/Fiche';

// L'écran d'une capture. Son adresse : /capture/3
// On ne reçoit que l'id ; la capture est demandée au serveur par api.js (lireCapture).
export default function EcranCapture() {
  const { id } = useLocalSearchParams();
  const nav = useNav();
  const { capture, chargement, erreur, reessayer } = useCapture(id);

  if (chargement) {
    return <View style={styles.ecran}><ActivityIndicator color={couleurs.texte} /></View>;
  }
  if (erreur) {
    return (
      <View style={styles.ecran}>
        <Stack.Screen options={{ headerShown: true, title: 'Erreur' }} />
        <Text style={styles.titre}>Serveur injoignable</Text>
        <Text style={styles.texte}>{erreur}</Text>
        <Pressable onPress={reessayer}><Text style={styles.lien}>Réessayer</Text></Pressable>
      </View>
    );
  }
  // Une adresse qui ne correspond à aucune capture : /capture/999 — ce test vient AVANT d'utiliser la capture.
  if (!capture) {
    return (
      <View style={styles.ecran}>
        <Stack.Screen options={{ headerShown: true, title: 'Introuvable' }} />
        <Text style={styles.titre}>Capture introuvable</Text>
        <Text style={styles.texte}>Aucune capture ne porte le numéro {id}.</Text>
        <Link href="/" style={styles.lien}>Retour à la grille</Link>
      </View>
    );
  }
  return <Fiche {...nav} params={{ capture }} />;
}

const styles = StyleSheet.create({
  ecran: { flex: 1, justifyContent: 'center', gap: 12, padding: 24, backgroundColor: couleurs.fond },
  titre: { fontFamily: polices.titre, fontSize: 24, color: couleurs.texte },
  texte: { fontFamily: polices.texte, fontSize: 16, color: couleurs.texteDoux },
  lien: { fontFamily: polices.texteGras, fontSize: 16, color: couleurs.flamme },
});
