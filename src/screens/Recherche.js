import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { couleurs, categories, ordreCategories, polices } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import { useCaptures } from '../useCaptures';

const RECENTS = ['néon', 'Saint-Gilles', 'slap tag chat', 'lettrage script', 'fresque canal'];

// 08 Recherche — champ (useState), recherche par forme, recherches récentes, résultats
export default function Recherche({ aller, retour }) {
  const [texte, setTexte] = useState('néon');
  const [cat, setCat] = useState(null);
  const q = texte.trim().toLowerCase();
  const { captures: toutes, chargement, erreur } = useCaptures();
  const resultats = toutes.filter((c) => (!cat || c.cat === cat) && (!q || (c.titre + ' ' + c.sous).toLowerCase().includes(q)));
  return (
    <View style={styles.ecran}>
      <View style={styles.barre}>
        <View style={styles.champ}>
          <Icone nom="search" taille={20} />
          <TextInput value={texte} onChangeText={setTexte} style={styles.saisie} placeholder="Lieu, tag, quartier…" placeholderTextColor={couleurs.texteDoux} autoFocus />
        </View>
        <Pressable onPress={retour}><Text style={styles.annuler}>Annuler</Text></Pressable>
      </View>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        <Text style={[styles.mono, { marginLeft: 24, marginTop: 22 }]}>PAR FORME</Text>
        <View style={styles.formes}>
          {ordreCategories.map((k) => {
            const actif = cat === k;
            return (
              <Pressable key={k} onPress={() => setCat(actif ? null : k)} style={[styles.forme, { backgroundColor: categories[k].couleur }, actif && { borderWidth: 4 }]}>
                <Forme cat={k} taille={34} />
                <Text style={styles.formeNom}>{categories[k].nom}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={[styles.mono, { marginLeft: 24, marginTop: 26 }]}>RÉCENT</Text>
        <View style={styles.recents}>
          {RECENTS.map((r) => (
            <Pressable key={r} style={styles.recent} onPress={() => setTexte(r)}>
              <Icone nom="clock" taille={14} /><Text style={styles.recentTexte}>{r}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.mono, { marginLeft: 24, marginTop: 22 }]}>RÉSULTATS · « {texte.toUpperCase()} » · {resultats.length}</Text>
        {chargement && <Text style={[styles.mono, { marginLeft: 24, marginTop: 8 }]}>CHARGEMENT…</Text>}
        {erreur && <Text style={[styles.mono, { marginLeft: 24, marginTop: 8 }]}>{erreur}</Text>}
        <View style={styles.grille}>
          {resultats.map((c) => (
            <Pressable key={c.id} onPress={() => aller('Fiche', { capture: c })}>
              <FondPhoto cat={c.cat} style={styles.res} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  barre: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 24, paddingTop: 56 },
  champ: { flex: 1, height: 50, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 18, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  saisie: { flex: 1, fontFamily: polices.texte, fontSize: 16, color: couleurs.texte, padding: 0 },
  annuler: { fontFamily: polices.texteGras, fontSize: 14, color: couleurs.texte },
  mono: { fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.texteDoux },
  formes: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, marginTop: 8 },
  forme: { width: 79, height: 86, borderRadius: 18, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center', gap: 6 },
  formeNom: { fontFamily: polices.texteMoyen, fontSize: 12, lineHeight: 16, color: couleurs.surTexte },
  recents: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 24, marginTop: 8 },
  recent: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, height: 37, borderRadius: 999, borderWidth: 1.5, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  recentTexte: { fontFamily: polices.texteGras, fontSize: 14, color: couleurs.texte },
  grille: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 24, marginTop: 8 },
  res: { width: 109, height: 109, borderRadius: 12, borderWidth: 2, borderColor: couleurs.trait, overflow: 'hidden' },
});
