import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import { tags as tagsParCat } from '../captures';

// 04 Classer — la catégorie suggérée, des tags à activer, le lieu, la collection
// Les 4 variantes de la maquette (Stickers / Enseignes / Graff / WTF) = cet écran avec une tuile active.
export default function Classer({ aller, retour, params = {} }) {
  const [cat, setCat] = useState(params.cat || 'stickers');
  const [actifs, setActifs] = useState({});
  const bascule = (t) => setActifs({ ...actifs, [t]: !actifs[t] });
  const c = categories[cat];
  return (
    <View style={styles.ecran}>
      <Pressable style={styles.retour} onPress={retour}><Icone nom="back" /></Pressable>
      <Text style={styles.titre}>Classer</Text>
      <Pressable style={styles.passer} onPress={() => aller('Explorer', {}, true)}><Text style={styles.passerTexte}>Passer</Text></Pressable>

      <FondPhoto cat={cat} angle={137} style={styles.photo}>
        <View style={{ position: 'absolute', left: 37, top: 34, opacity: 0.16 }}><Forme cat={cat} taille={117} couleur={couleurs.blanc} trait="transparent" /></View>
      </FondPhoto>
      <View style={styles.meta}>
        <Text style={styles.mono}>14.11.2026 — 18:42</Text>
        <Text style={styles.lieuTitre}>Rue Léopold I, Jette</Text>
        <View style={styles.suggere}><Icone nom="check" taille={14} couleur={couleurs.succes} /><Text style={styles.suggereTexte}>Catégorie suggérée</Text></View>
      </View>
      <View style={styles.serie}><Icone nom="fire" taille={18} /><Text style={styles.serieTexte}>Série 5 j · +1</Text></View>

      <Text style={[styles.mono, { position: 'absolute', left: 24, top: 308 }]}>CATÉGORIE</Text>
      <View style={styles.tuiles}>
        {ordreCategories.map((k) => {
          const actif = k === cat;
          return (
            <Pressable key={k} onPress={() => { setCat(k); setActifs({}); }} style={[styles.tuile, actif ? [{ backgroundColor: categories[k].couleur, borderWidth: 3 }, ombre(4)] : { backgroundColor: couleurs.carte }]}>
              <Forme cat={k} taille={34} couleur={actif && k === 'stickers' ? couleurs.blanc : undefined} />
              <Text style={[styles.tuileTexte, actif && { color: couleurs.surTexte }]}>{categories[k].nom}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={[styles.mono, { position: 'absolute', left: 24, top: 504 }]}>TAGS</Text>
      <View style={styles.tags}>
        {tagsParCat[cat].map((t) => (
          <Pressable key={t} onPress={() => bascule(t)} style={[styles.tag, actifs[t] && { backgroundColor: couleurs.texte }]}>
            {actifs[t] && <Icone nom="check" taille={14} couleur={couleurs.flamme} />}
            <Text style={[styles.tagTexte, actifs[t] && { color: couleurs.fond }]}>{t}</Text>
          </Pressable>
        ))}
        <View style={styles.tagAjout}><Icone nom="plus" taille={14} couleur={couleurs.texteDoux} /><Text style={[styles.tagTexte, { color: couleurs.texteDoux }]}>Tag</Text></View>
      </View>

      <Text style={[styles.mono, { position: 'absolute', left: 24, top: 576 }]}>LIEU</Text>
      <View style={styles.mini}>
        {[8, 32, 56, 80, 104].map((y) => <View key={'h' + y} style={[styles.rue, { left: -22, top: y + 20, width: 400, height: 6, transform: [{ rotate: '6deg' }] }]} />)}
        {[28, 108, 188, 268, 348].map((x) => <View key={'v' + x} style={[styles.rue, { left: x + 11, top: -22, width: 6, height: 160, transform: [{ rotate: '-8deg' }] }]} />)}
        <View style={{ position: 'absolute', left: 154, top: 20 }}><Forme cat={cat} taille={44} ombre={3} /></View>
        <Pressable style={styles.collection}>
          <Text style={styles.collectionTexte}>Ajouter à : {c.nom} de Jette</Text>
          <Icone nom="chev" taille={12} />
        </Pressable>
      </View>

      <Pressable style={[styles.cta, ombre(4)]} onPress={() => aller('Bravo', { cat })}>
        <Text style={styles.ctaTexte}>Peeler !</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  retour: { position: 'absolute', left: 24, top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  titre: { position: 'absolute', left: 84, top: 64, fontFamily: polices.titre, fontSize: 24, lineHeight: 28, letterSpacing: -0.12, color: couleurs.texte },
  passer: { position: 'absolute', left: 322, top: 70 },
  passerTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texteDoux },
  photo: { position: 'absolute', left: 24, top: 120, width: 130, height: 162, borderRadius: 16, borderWidth: 2, borderColor: couleurs.trait, overflow: 'hidden' },
  meta: { position: 'absolute', left: 168, top: 124, width: 205, gap: 6 },
  mono: { fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.texteDoux },
  lieuTitre: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24, color: couleurs.texte },
  suggere: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: couleurs.creux, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  suggereTexte: { fontFamily: polices.texteMoyen, fontSize: 12, lineHeight: 16, color: couleurs.texte },
  serie: { position: 'absolute', left: 190, top: 238, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 14, backgroundColor: categories.wtf.couleur, borderWidth: 2, borderColor: couleurs.trait, transform: [{ rotate: '4deg' }], ...ombre(4) },
  serieTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  tuiles: { position: 'absolute', left: 24, top: 330, width: 345, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  tuile: { width: 167, height: 70, borderRadius: 18, borderWidth: 2, borderColor: couleurs.trait, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14 },
  tuileTexte: { fontFamily: polices.texteGras, fontSize: 15, lineHeight: 18, color: couleurs.texte },
  tags: { position: 'absolute', left: 24, top: 524, flexDirection: 'row', gap: 8 },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1.5, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  tagAjout: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1.5, borderColor: couleurs.texteDoux },
  tagTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texte },
  mini: { position: 'absolute', left: 24, top: 596, width: 345, height: 96, borderRadius: 16, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.creux, overflow: 'hidden' },
  rue: { position: 'absolute', backgroundColor: couleurs.carte },
  collection: { position: 'absolute', left: 8, top: 60, flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, borderWidth: 1.5, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  collectionTexte: { fontFamily: polices.texteMoyen, fontSize: 12, lineHeight: 16, color: couleurs.texte },
  cta: { position: 'absolute', left: 24, top: 724, width: 345, height: 58, borderRadius: 999, backgroundColor: couleurs.flamme, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  ctaTexte: { fontFamily: polices.texteGras, fontSize: 17, lineHeight: 24, color: couleurs.surTexte },
});
