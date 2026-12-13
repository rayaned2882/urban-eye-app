import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import TabBar from '../components/TabBar';
import Pastille, { PastilleTout } from '../components/Pastille';

const JOURS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];
const NIVEAUX = [['stickers', 'NIV. 3'], ['enseignes', 'NIV. 2'], ['graff', 'NIV. 1'], ['wtf', '—']];
const MOSAIQUE = ['stickers', 'enseignes', 'graff', 'wtf', 'stickers', 'graff', 'enseignes', 'stickers', 'wtf'];

// 07 Profil — stats, série de 5 jours, badges par catégorie, filtre sur la collection
export default function Profil({ aller, params = {} }) {
  const [filtre, setFiltre] = useState(null);
  const visibles = MOSAIQUE.filter((c) => !filtre || c === filtre);
  return (
    <View style={styles.ecran}>
      <ScrollView contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        <View style={styles.entete}>
          <View style={styles.avatar}><Text style={styles.initiales}>RT</Text></View>
          <View style={{ flex: 1 }}>
            <Text style={styles.nom}>Rayan</Text>
            <Text style={styles.mono}>@RAYAN.PEEL · JETTE</Text>
          </View>
          <Pressable style={styles.rond} onPress={() => aller('Reglages')}><Icone nom="settings" /></Pressable>
        </View>

        <View style={styles.stats}>
          {[['248', 'visuels'], ['12', 'planches'], ['#3', 'à Jette']].map(([v, l]) => (
            <View key={l} style={styles.stat}><Text style={styles.statVal}>{v}</Text><Text style={styles.statLib}>{l}</Text></View>
          ))}
        </View>

        <View style={styles.serie}>
          <View style={styles.serieTitre}><Icone nom="fire" taille={20} couleur={couleurs.flamme} /><Text style={styles.serieTexte}>Série : 5 jours</Text></View>
          <View style={styles.jours}>
            {JOURS.map((j, i) => (
              <View key={i} style={{ alignItems: 'center', gap: 4 }}>
                <View style={[styles.jour, i < 5 ? { backgroundColor: couleurs.flamme } : { backgroundColor: couleurs.jourVide }]} />
                <Text style={styles.jourLettre}>{j}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={[styles.mono, styles.section]}>BADGES</Text>
        <View style={styles.badges}>
          {NIVEAUX.map(([cat, niv]) => (
            <View key={cat} style={{ alignItems: 'center', gap: 6, opacity: niv === '—' ? 0.3 : 1 }}>
              <Forme cat={cat} taille={62} ombre={3} />
              <Text style={[styles.mono, { fontSize: 10 }]}>{niv}</Text>
            </View>
          ))}
        </View>

        <View style={styles.filtres}>
          <PastilleTout actif={!filtre} onPress={() => setFiltre(null)} nombre={248} />
          {['stickers', 'enseignes'].map((c) => <Pastille key={c} cat={c} actif={filtre === c} onPress={() => setFiltre(filtre === c ? null : c)} />)}
        </View>

        <View style={styles.grille}>
          {visibles.map((cat, i) => (
            <FondPhoto key={i} cat={cat} angle={135} style={styles.vignette}>
              <View style={{ position: 'absolute', left: 33, top: 24, opacity: 0.16 }}><Forme cat={cat} taille={100} couleur={couleurs.blanc} trait="transparent" /></View>
            </FondPhoto>
          ))}
        </View>
      </ScrollView>
      <TabBar actif="profil" aller={aller} />
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  entete: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingHorizontal: 24, paddingTop: 60 },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: couleurs.flamme, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  initiales: { fontFamily: polices.titre, fontSize: 24, color: couleurs.surTexte },
  nom: { fontFamily: polices.titre, fontSize: 24, lineHeight: 28, color: couleurs.texte },
  mono: { fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.texteDoux },
  rond: { width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  stats: { flexDirection: 'row', gap: 10, paddingHorizontal: 24, marginTop: 20 },
  stat: { flex: 1, height: 74, borderRadius: 16, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, paddingHorizontal: 16, justifyContent: 'center' },
  statVal: { fontFamily: polices.titre, fontSize: 24, lineHeight: 28, color: couleurs.texte },
  statLib: { fontFamily: polices.texteMoyen, fontSize: 12, lineHeight: 16, color: couleurs.texteDoux },
  serie: { marginHorizontal: 24, marginTop: 20, height: 110, borderRadius: 18, backgroundColor: couleurs.texte, padding: 16, gap: 10 },
  serieTitre: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  serieTexte: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24, color: couleurs.fond },
  jours: { flexDirection: 'row', justifyContent: 'space-between' },
  jour: { width: 30, height: 30, borderRadius: 15 },
  jourLettre: { fontFamily: polices.mono, fontSize: 10, color: couleurs.fond },
  section: { marginLeft: 24, marginTop: 16 },
  badges: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginTop: 8 },
  filtres: { flexDirection: 'row', gap: 8, paddingHorizontal: 24, marginTop: 20 },
  grille: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingHorizontal: 24, marginTop: 14 },
  vignette: { width: 111, height: 111, borderRadius: 10, overflow: 'hidden' },
});
