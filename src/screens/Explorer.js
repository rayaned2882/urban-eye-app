import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, ActivityIndicator, StyleSheet } from 'react-native';
import { couleurs, palette, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import Pastille, { PastilleTout } from '../components/Pastille';
import Carte from '../components/Carte';
import TabBar from '../components/TabBar';
import { hauteurs } from '../captures';
import { useCaptures } from '../useCaptures';

// 02 Explorer — défi du jour, filtres par catégorie (useState), grille sur deux colonnes
// Les 4 pages « Explorer — Stickers / Enseignes / Graff / WTF » = le même écran avec un filtre actif.
export default function Explorer({ aller, params = {} }) {
  const [filtre, setFiltre] = useState(params.filtre || null);
  const p = palette(!!params.sombre);
  const styles = faireStyles(p);
  // Les captures viennent du serveur (api.js) ; le filtre est envoyé au serveur : ?categorie=graff
  const { captures, chargement, erreur, reessayer } = useCaptures(filtre);
  const visibles = captures.map((c, i) => ({ ...c, hauteur: hauteurs[i % hauteurs.length] }));
  const colonne = (n) => visibles.filter((_, i) => i % 2 === n);
  return (
    <View style={styles.ecran}>
      <ScrollView contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        <View style={styles.entete}>
          <Text style={styles.titre}>Explorer</Text>
          <View style={styles.boutons}>
            <Pressable style={styles.rond} onPress={() => aller('Recherche')}><Icone nom="search" taille={22} couleur={p.texte} /></Pressable>
            <Pressable style={styles.rond} onPress={() => aller('Notifications')}>
              <Icone nom="bell" taille={22} couleur={p.texte} />
              <View style={styles.point} />
            </Pressable>
          </View>
        </View>

        <Pressable style={[styles.defi, ombre(4, couleurs.flamme)]} onPress={() => setFiltre('enseignes')}>
          <View style={{ flex: 1, gap: 6 }}>
            <Text style={styles.defiMono}>DÉFI DU JOUR · 6 H RESTANTES</Text>
            <Text style={styles.defiTitre}>3 enseignes néon à Saint-Gilles</Text>
            <View style={styles.defiPuces}>
              <Forme cat="enseignes" taille={16} />
              <Forme cat="enseignes" taille={16} couleur={couleurs.defiPuce} trait={couleurs.defiPuce} />
              <Forme cat="enseignes" taille={16} couleur={couleurs.defiPuce} trait={couleurs.defiPuce} />
              <Text style={[styles.defiMono, { color: couleurs.fond }]}>1/3</Text>
            </View>
          </View>
          <View style={{ transform: [{ rotate: '8deg' }] }}><Forme cat="enseignes" taille={56} /></View>
        </Pressable>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtres} style={{ flexGrow: 0 }}>
          <PastilleTout p={p} actif={!filtre} onPress={() => setFiltre(null)} />
          {[...(filtre ? [filtre] : []), ...ordreCategories.filter((c) => c !== filtre)].map((c) => (
            <Pastille key={c} p={p} cat={c} actif={filtre === c} onPress={() => setFiltre(filtre === c ? null : c)} />
          ))}
        </ScrollView>

        {chargement && <ActivityIndicator style={{ marginTop: 40 }} color={p.texte} />}
        {erreur && (
          <Pressable onPress={reessayer} style={{ margin: 24, gap: 6 }}>
            <Text style={{ fontFamily: polices.texteGras, fontSize: 16, color: p.texte }}>Impossible de charger les captures.</Text>
            <Text style={{ fontFamily: polices.texte, fontSize: 14, color: p.texteDoux }}>{erreur} — touche pour réessayer</Text>
          </Pressable>
        )}
        {!chargement && !erreur && visibles.length === 0 && (
          <Text style={{ margin: 24, fontFamily: polices.texte, fontSize: 16, color: p.texteDoux }}>Aucune capture dans cette catégorie.</Text>
        )}

        <View style={styles.grille}>
          {[0, 1].map((n) => (
            <View key={n} style={styles.colonne}>
              {colonne(n).map((c) => (
                <Carte key={c.id} p={p} capture={c} />
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
      <TabBar p={p} actif="explorer" aller={aller} />
    </View>
  );
}

const faireStyles = (p) => StyleSheet.create({
  ecran: { flex: 1, backgroundColor: p.fond },
  entete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingTop: 56 },
  titre: { fontFamily: polices.titre, fontSize: 32, lineHeight: 36, letterSpacing: -0.32, color: p.texte },
  boutons: { flexDirection: 'row', gap: 8 },
  rond: { width: 44, height: 44, borderRadius: 22, backgroundColor: p.carte, borderWidth: 2, borderColor: p.trait, alignItems: 'center', justifyContent: 'center' },
  point: { position: 'absolute', right: -4, top: -4, width: 12, height: 12, borderRadius: 6, backgroundColor: couleurs.flamme, borderWidth: 2, borderColor: p.fond },
  defi: { marginHorizontal: 24, marginTop: 18, height: 96, borderRadius: 20, backgroundColor: couleurs.texte, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, paddingVertical: 16 },
  defiMono: { fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: couleurs.flamme },
  defiTitre: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 20, color: couleurs.fond },
  defiPuces: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  filtres: { paddingHorizontal: 24, paddingVertical: 4, gap: 8, marginTop: 14, alignItems: 'center' },
  grille: { flexDirection: 'row', gap: 13, paddingHorizontal: 24, marginTop: 12, alignItems: 'flex-start' },
  colonne: { flex: 1, gap: 12 },
});
