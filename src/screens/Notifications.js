import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { couleurs, polices, categories } from '../theme';
import { useCaptures } from '../useCaptures';
import { Icone } from '../icons';
import FondPhoto from '../components/Fond';

// Chaque notification a une icône, une couleur de pastille, un texte, un temps, une destination
const faireNotifs = (premiere) => [
  { icone: 'heart', fond: couleurs.flamme, texte: '@ines.grph a aimé ton néon « Friterie »', temps: 'IL Y A 3 MIN', vers: ['Fiche', { capture: premiere('enseignes') }], photo: 'enseignes' },
  { icone: 'fire', fond: couleurs.texte, iconeCouleur: couleurs.fond, texte: 'Série de 5 jours — ne la casse pas ce soir !', temps: 'IL Y A 1 H', vers: ['Capture', { cat: 'stickers' }] },
  { icone: 'pin', fond: couleurs.eau, iconeCouleur: couleurs.blanc, texte: 'Nouveau visuel peelé à 200 m de toi', temps: 'IL Y A 2 H', vers: ['Fiche', { capture: premiere('graff') }], photo: 'graff' },
  { icone: 'user', fond: categories.graff.couleur, texte: 'Badge Graff niv. 2 débloqué', temps: 'HIER', vers: ['Profil'] },
  { icone: 'bell', fond: couleurs.flamme, texte: 'Défi du jour : 3 enseignes néon à Saint-Gilles', temps: 'HIER', vers: ['Carte'] },
];

// 09 Notifications — liste de cartes cliquables, chacune mène à un écran différent
export default function Notifications({ aller, retour }) {
  const { captures } = useCaptures();
  const NOTIFS = faireNotifs((cat) => captures.find((c) => c.cat === cat));
  return (
    <View style={styles.ecran}>
      <Pressable style={styles.retour} onPress={retour}><Icone nom="back" /></Pressable>
      <Text style={styles.titre}>Notifications</Text>
      <View style={styles.liste}>
        {NOTIFS.map((n, i) => (
          <Pressable key={i} style={styles.notif} onPress={() => (n.vers[0] !== 'Fiche' || n.vers[1].capture) && aller(n.vers[0], n.vers[1] || {})}>
            <View style={[styles.pastille, { backgroundColor: n.fond }]}><Icone nom={n.icone} taille={20} couleur={n.iconeCouleur || couleurs.surTexte} /></View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={styles.texte}>{n.texte}</Text>
              <Text style={styles.temps}>{n.temps}</Text>
            </View>
            {n.photo && <FondPhoto cat={n.photo} style={styles.photo} />}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  retour: { position: 'absolute', left: 24, top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  titre: { position: 'absolute', left: 84, top: 64, fontFamily: polices.titre, fontSize: 24, lineHeight: 28, color: couleurs.texte },
  liste: { position: 'absolute', left: 24, right: 24, top: 120, gap: 10 },
  notif: { minHeight: 72, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 18, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  pastille: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  texte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texte },
  temps: { fontFamily: polices.mono, fontSize: 10, lineHeight: 14, letterSpacing: 0.4, color: couleurs.texteDoux },
  photo: { width: 44, height: 44, borderRadius: 10, overflow: 'hidden' },
});
