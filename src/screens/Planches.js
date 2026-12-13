import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { couleurs, polices } from '../theme';
import { Icone } from '../icons';
import FondPhoto from '../components/Fond';
import TabBar from '../components/TabBar';

const PLANCHES = [
  { nom: 'Typo vernaculaire de Bruxelles', info: '18 VISUELS · PARTAGÉE', cats: ['enseignes', 'stickers', 'graff'] },
  { nom: 'Néons de nuit', info: '9 VISUELS', cats: ['enseignes', 'enseignes', 'wtf'] },
  { nom: 'Moodboard workshop Capelo', info: '31 VISUELS', cats: ['graff', 'stickers', 'wtf'] },
];

// 12 Planches — trois planches de tendances ; « Ouvrir » renvoie vers le site web (hors app)
export default function Planches({ aller }) {
  return (
    <View style={styles.ecran}>
      <Text style={styles.titre}>Planches</Text>
      <Pressable style={styles.plus}><Icone nom="plus" /></Pressable>
      <Text style={styles.mono}>TES PLANCHES DE TENDANCES · ÉDITION AVANCÉE SUR LE SITE WEB</Text>
      <View style={styles.liste}>
        {PLANCHES.map((p) => (
          <View key={p.nom} style={styles.planche}>
            <View style={styles.photos}>{p.cats.map((c, i) => <FondPhoto key={i} cat={c} angle={135 + i * 20} style={styles.photo} />)}</View>
            <View style={styles.bas}>
              <View>
                <Text style={styles.nom}>{p.nom}</Text>
                <Text style={[styles.mono, { position: 'relative', left: 0, top: 0, fontSize: 10 }]}>{p.info}</Text>
              </View>
              <View style={styles.ouvrir}><Icone nom="web" taille={14} couleur={couleurs.flamme} /><Text style={styles.ouvrirTexte}>Ouvrir</Text></View>
            </View>
          </View>
        ))}
      </View>
      <TabBar actif="planches" aller={aller} />
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  titre: { position: 'absolute', left: 24, top: 58, fontFamily: polices.titre, fontSize: 32, lineHeight: 36, color: couleurs.texte },
  plus: { position: 'absolute', left: 325, top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  mono: { position: 'absolute', left: 24, top: 108, width: 345, fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: couleurs.texteDoux },
  liste: { position: 'absolute', left: 24, right: 24, top: 146, gap: 14 },
  planche: { height: 162, borderRadius: 20, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, padding: 12, gap: 10 },
  photos: { flexDirection: 'row', gap: 6 },
  photo: { flex: 1, height: 90, borderRadius: 10, overflow: 'hidden' },
  bas: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  nom: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texte },
  ouvrir: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ouvrirTexte: { fontFamily: polices.texteMoyen, fontSize: 12, color: couleurs.flamme },
});
