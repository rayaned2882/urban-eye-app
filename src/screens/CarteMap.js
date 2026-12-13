import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import Pastille from '../components/Pastille';
import TabBar from '../components/TabBar';
import { useCaptures } from '../useCaptures';

// Positions des épingles lues dans la maquette (x, y du coin haut-gauche, 44 px)
const EPINGLES = [
  ['stickers', 250, 180], ['enseignes', 310, 260], ['graff', 120, 330], ['wtf', 220, 430], ['stickers', 290, 380],
  ['enseignes', 60, 440], ['graff', 180, 520], ['stickers', 320, 500], ['wtf', 100, 560],
];

// 05 Carte — fond de carte dessiné, épingles par catégorie, filtre (useState), feuille « Autour de toi »
export default function CarteMap({ aller }) {
  const [cat, setCat] = useState('stickers');
  const { captures } = useCaptures();
  const premiere = (k) => captures.find((c) => c.cat === k);
  const autour = ['stickers', 'enseignes', 'graff'].map(premiere).filter(Boolean);
  return (
    <View style={styles.ecran}>
      <View style={styles.canal} />
      {[120, 260, 400, 540].map((y) => <View key={y} style={[styles.route, { top: y, left: -40, width: 480, height: 10, transform: [{ rotate: '-8deg' }] }]} />)}
      {[40, 150, 260, 340].map((x) => <View key={x} style={[styles.route, { left: x, top: -40, width: 10, height: 700, transform: [{ rotate: '12deg' }] }]} />)}
      <View style={styles.zone}><Text style={styles.zoneTexte}>Zone à explorer · 0/12</Text></View>

      {EPINGLES.map(([k, x, y], i) => (
        <Pressable key={i} style={{ position: 'absolute', left: x, top: y, opacity: k === cat ? 1 : 0.55 }} onPress={() => premiere(k) && aller('Fiche', { capture: premiere(k) })}>
          <Forme cat={k} taille={44} ombre={3} />
        </Pressable>
      ))}
      <View style={styles.moi} />
      <Pressable style={styles.locate}><Icone nom="locate" /></Pressable>

      <View style={styles.haut}>
        <View style={styles.recherche}><Icone nom="search" taille={20} /><Text style={styles.placeholder}>Lieu, tag, quartier…</Text></View>
        <Pressable style={styles.filtre}><Icone nom="filter" /></Pressable>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips} contentContainerStyle={{ gap: 8, paddingHorizontal: 24 }}>
        {ordreCategories.map((k) => <Pastille key={k} cat={k} actif={cat === k} onPress={() => setCat(k)} />)}
      </ScrollView>

      <View style={styles.feuille}>
        <View style={styles.feuilleTete}>
          <View>
            <Text style={styles.feuilleTitre}>Autour de toi</Text>
            <Text style={styles.mono}>23 VISUELS · 400 M</Text>
          </View>
          <View style={styles.serie}><Icone nom="fire" taille={16} couleur={couleurs.flamme} /><Text style={styles.serieTexte}>Série 5 j</Text></View>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12, paddingHorizontal: 24 }}>
          {autour.map((c, i) => (
            <Pressable key={c.id} style={styles.mini} onPress={() => aller('Fiche', { capture: c })}>
              <FondPhoto cat={c.cat} style={{ flex: 1 }} />
              <View style={{ padding: 8 }}>
                <Text style={styles.miniTitre} numberOfLines={1}>{c.titre}</Text>
                <Text style={styles.mono}>{['FLAGEY · 4 H', '120 M', '300 M'][i]}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>
      <TabBar actif="carte" aller={aller} />
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.creux, overflow: 'hidden' },
  route: { position: 'absolute', backgroundColor: couleurs.carte },
  canal: { position: 'absolute', left: 100, top: -20, width: 36, height: 700, backgroundColor: couleurs.eauVoile, transform: [{ rotate: '15deg' }] },
  zone: { position: 'absolute', left: 40, top: 170, width: 180, height: 180, borderRadius: 90, borderWidth: 2, borderStyle: 'dashed', borderColor: couleurs.flamme, alignItems: 'center', justifyContent: 'center' },
  zoneTexte: { fontFamily: polices.mono, fontSize: 10, color: couleurs.flamme },
  moi: { position: 'absolute', left: 186, top: 356, width: 26, height: 26, borderRadius: 13, backgroundColor: couleurs.flamme, borderWidth: 3, borderColor: couleurs.blanc },
  locate: { position: 'absolute', left: 325, top: 470, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  haut: { position: 'absolute', left: 24, right: 24, top: 56, flexDirection: 'row', gap: 12 },
  recherche: { flex: 1, height: 50, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  placeholder: { fontFamily: polices.texte, fontSize: 16, color: couleurs.texteDoux },
  filtre: { width: 50, height: 50, borderRadius: 25, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  chips: { position: 'absolute', left: 0, right: 0, top: 118, maxHeight: 44 },
  feuille: { position: 'absolute', left: 0, right: 0, top: 530, height: 250, backgroundColor: couleurs.carte, borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 2, borderColor: couleurs.trait, paddingTop: 18, gap: 12 },
  feuilleTete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24 },
  feuilleTitre: { fontFamily: polices.titre, fontSize: 18, lineHeight: 22, color: couleurs.texte },
  mono: { fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: couleurs.texteDoux },
  serie: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: couleurs.texte },
  serieTexte: { fontFamily: polices.texteGras, fontSize: 12, color: couleurs.fond },
  mini: { width: 150, height: 140, borderRadius: 14, borderWidth: 2, borderColor: couleurs.trait, overflow: 'hidden', backgroundColor: couleurs.carte },
  miniTitre: { fontFamily: polices.texteGras, fontSize: 12, lineHeight: 16, color: couleurs.texte },
});
