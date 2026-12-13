import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { couleurs, categories, polices } from '../theme';
import { useCaptures } from '../useCaptures';
import { Icone, Forme } from '../icons';

// 10 Bravo — écran de récompense après « Peeler ! » (fond sombre, formes en confettis, série, badge)
export default function Bravo({ aller, params = {} }) {
  const cat = params.cat || 'stickers';
  const { captures } = useCaptures(cat);
  return (
    <View style={styles.ecran}>
      <View style={{ position: 'absolute', left: 200, top: 70 }}><Forme cat="stickers" taille={150} /></View>
      <View style={{ position: 'absolute', left: 60, top: 120, transform: [{ rotate: '-10deg' }] }}><Forme cat="graff" taille={110} /></View>
      <View style={{ position: 'absolute', left: 150, top: 220, transform: [{ rotate: '8deg' }] }}><Forme cat="enseignes" taille={80} /></View>
      <View style={{ position: 'absolute', left: 300, top: 230, transform: [{ rotate: '-12deg' }] }}><Forme cat="wtf" taille={70} /></View>

      <Text style={styles.sur}>PEELÉ · AJOUTÉ À TA COLLECTION</Text>
      <Text style={styles.titre}>Bien vu.</Text>
      <Text style={styles.texte}>Personne n’avait peelé ça avant toi. Premier.</Text>

      <View style={styles.carte}>
        <View style={styles.ligne}><Icone nom="fire" taille={22} couleur={couleurs.flamme} /><Text style={styles.serie}>Série : 6 jours d’affilée</Text></View>
        <View style={[styles.ligne, { justifyContent: 'space-between' }]}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => <View key={i} style={[styles.jour, { backgroundColor: i < 6 ? couleurs.flamme : couleurs.creux }]} />)}
        </View>
        <View style={styles.ligne}>
          <Forme cat={cat} taille={26} />
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.badge}>Badge {categories[cat].nom} · niv. 3 → 4</Text>
            <View style={styles.piste}><View style={[styles.rempli, { backgroundColor: categories[cat].couleur }]} /></View>
          </View>
          <Text style={styles.mono}>8/10</Text>
        </View>
      </View>

      <Pressable style={styles.cta} onPress={() => (captures[0] ? aller('Fiche', { capture: captures[0] }, true) : aller('Explorer', {}, true))}>
        <Text style={styles.ctaTexte}>Voir la fiche</Text>
      </Pressable>
      <Pressable style={styles.second} onPress={() => aller('Capture', { cat, flash: false }, true)}>
        <Icone nom="camera" taille={20} couleur={couleurs.fond} /><Text style={styles.secondTexte}>Capturer encore</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.texte },
  sur: { position: 'absolute', left: 32, top: 330, fontFamily: polices.mono, fontSize: 12, letterSpacing: 0.48, color: couleurs.flamme },
  titre: { position: 'absolute', left: 28, top: 352, fontFamily: polices.titre, fontSize: 64, lineHeight: 68, color: couleurs.fond },
  texte: { position: 'absolute', left: 32, top: 430, width: 320, fontFamily: polices.texte, fontSize: 18, lineHeight: 26, color: couleurs.fond },
  carte: { position: 'absolute', left: 24, top: 500, width: 345, height: 154, borderRadius: 20, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, padding: 20, justifyContent: 'space-between' },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  serie: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24, color: couleurs.surTexte },
  jour: { width: 30, height: 30, borderRadius: 15, borderWidth: 1.5, borderColor: couleurs.surTexte },
  badge: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  piste: { height: 10, borderRadius: 999, backgroundColor: couleurs.creux, overflow: 'hidden' },
  rempli: { width: '78%', height: 10, borderRadius: 999 },
  mono: { fontFamily: polices.mono, fontSize: 11, color: couleurs.texteDoux },
  cta: { position: 'absolute', left: 24, top: 690, width: 345, height: 56, borderRadius: 999, backgroundColor: couleurs.flamme, borderWidth: 2, borderColor: couleurs.fond, alignItems: 'center', justifyContent: 'center' },
  ctaTexte: { fontFamily: polices.texteGras, fontSize: 17, lineHeight: 24, color: couleurs.surTexte },
  second: { position: 'absolute', left: 24, top: 760, width: 345, height: 52, borderRadius: 999, borderWidth: 2, borderColor: couleurs.fond, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  secondTexte: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24, color: couleurs.fond },
});
