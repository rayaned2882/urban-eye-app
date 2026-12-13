import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import { repere } from '../captures';

// 03 Capture — viseur, sélecteur de catégorie « au pouce », flash on/off, déclencheur
// Les 8 variantes de la maquette (4 catégories × flash on/off) = ce seul écran avec deux états.
export default function Capture({ aller, retour, params = {} }) {
  const [cat, setCat] = useState(params.cat || 'stickers');
  const [flash, setFlash] = useState(!!params.flash);
  const c = categories[cat];
  const coin = (style) => <View style={[styles.coin, style]} />;
  return (
    <View style={styles.ecran}>
      <FondPhoto cat={cat} angle={121.6} style={StyleSheet.absoluteFill}>
        <View style={styles.filigrane}><Forme cat={cat} taille={354} couleur={couleurs.blanc} trait="transparent" /></View>
      </FondPhoto>
      {flash && <View style={[StyleSheet.absoluteFill, { backgroundColor: couleurs.voileFlash }]} pointerEvents="none" />}
      <View style={styles.voileHaut} />
      <View style={styles.voileBas} />

      <Pressable style={[styles.bouton, { left: 24 }]} onPress={retour}><Icone nom="close" couleur={couleurs.blanc} /></Pressable>
      <Pressable
        style={[styles.bouton, { left: 325 }, flash && { backgroundColor: c.couleur, borderWidth: 2, borderColor: couleurs.trait }]}
        onPress={() => setFlash(!flash)}>
        <Icone nom="flash" couleur={flash ? couleurs.trait : couleurs.blanc} />
      </Pressable>
      <Text style={styles.gps}>50.8503° N · 4.3517° E · JETTE</Text>

      {/* cadre du viseur */}
      {coin({ left: 48, top: 150, borderTopWidth: 4, borderLeftWidth: 4 })}
      {coin({ left: 341, top: 150, borderTopWidth: 4, borderRightWidth: 4 })}
      {coin({ left: 48, top: 500, borderBottomWidth: 4, borderLeftWidth: 4 })}
      {coin({ left: 341, top: 500, borderBottomWidth: 4, borderRightWidth: 4 })}

      <View style={[styles.suggestion, { backgroundColor: c.couleur }, ombre(3)]}>
        <Forme cat={cat} taille={18} couleur={couleurs.trait} trait={couleurs.trait} />
        <Text style={styles.suggestionTexte}>{repere[cat]}</Text>
      </View>

      <View style={styles.selecteur}>
        {ordreCategories.map((k) => {
          const actif = k === cat;
          return (
            <Pressable key={k} onPress={() => setCat(k)} style={[styles.cat, actif ? { backgroundColor: categories[k].couleur, borderWidth: 3, borderColor: couleurs.blanc } : { backgroundColor: couleurs.cameraBouton }]}>
              <Forme cat={k} taille={30} couleur={actif ? couleurs.trait : undefined} trait={actif ? couleurs.trait : couleurs.trait} />
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.nomCat, { color: c.couleur }]}>{c.nom.toUpperCase()}</Text>

      {/* dernière capture · déclencheur · retourner la caméra */}
      <Pressable style={styles.miniature} onPress={() => aller('Classer', { cat })}>
        <FondPhoto cat="graff" angle={143} style={{ flex: 1 }} />
      </Pressable>
      <Pressable style={styles.declencheurExt} onPress={() => aller('Classer', { cat })}>
        <View style={styles.declencheurInt} />
      </Pressable>
      <View style={styles.flip}><Icone nom="flip" couleur={couleurs.blanc} /></View>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.cameraFond },
  filigrane: { position: 'absolute', left: 118, top: 187, opacity: 0.16 },
  voileHaut: { position: 'absolute', left: 0, right: 0, top: 0, height: 140, backgroundColor: couleurs.voileCamera },
  voileBas: { position: 'absolute', left: 0, right: 0, top: 560, bottom: 0, backgroundColor: couleurs.voileCameraBas },
  bouton: { position: 'absolute', top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.bouton, alignItems: 'center', justifyContent: 'center' },
  gps: { position: 'absolute', left: 104, top: 70, fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.blanc },
  coin: { position: 'absolute', width: 36, height: 34, borderColor: couleurs.blanc, borderRadius: 2 },
  suggestion: { position: 'absolute', alignSelf: 'center', top: 316, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait },
  suggestionTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  selecteur: { position: 'absolute', left: 52, top: 592, flexDirection: 'row', gap: 18 },
  cat: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  nomCat: { position: 'absolute', left: 53.5, top: 662, fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44 },
  miniature: { position: 'absolute', left: 40, top: 720, width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: couleurs.blanc, overflow: 'hidden' },
  declencheurExt: { position: 'absolute', left: 152, top: 700, width: 88, height: 88, borderRadius: 44, backgroundColor: couleurs.blanc, alignItems: 'center', justifyContent: 'center' },
  declencheurInt: { width: 66, height: 66, borderRadius: 33, backgroundColor: couleurs.flamme, borderWidth: 3, borderColor: couleurs.trait },
  flip: { position: 'absolute', left: 305, top: 722, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.cameraBouton, alignItems: 'center', justifyContent: 'center' },
});
