import React from 'react';
import { View, Text, Pressable, Switch, StyleSheet } from 'react-native';
import { couleurs, palette, polices } from '../theme';
import { Icone } from '../icons';

// 13 Réglages — interrupteurs (useState dans App pour le mode sombre) ; l'aperçu sombre rouvre l'Explorer en dark mode
export default function Reglages({ aller, retour, reglages, changer }) {
  const p = palette(reglages.sombre);
  const options = [
    ['sombre', 'moon', 'Mode sombre'],
    ['serie', 'bell', 'Notifications de série'],
    ['geo', 'pin', 'Géolocalisation auto'],
    ['public', 'globe', 'Profil public'],
  ];
  const Rangee = ({ icone, texte, children, style, onPress }) => (
    <Pressable onPress={onPress} style={[styles.option, { backgroundColor: p.carte, borderColor: p.trait }, style]}>
      <Icone nom={icone} taille={20} couleur={p.texte} /><Text style={[styles.texte, { color: p.texte }]}>{texte}</Text>{children}
    </Pressable>
  );
  return (
    <View style={[styles.ecran, { backgroundColor: p.fond }]}>
      <Pressable style={[styles.retour, { backgroundColor: p.carte, borderColor: p.trait }]} onPress={retour}><Icone nom="back" couleur={p.texte} /></Pressable>
      <Text style={[styles.titre, { color: p.texte }]}>Réglages</Text>
      <View style={styles.liste}>
        {options.map(([cle, ic, nom]) => (
          <Rangee key={cle} icone={ic} texte={nom}>
            <Switch value={reglages[cle]} onValueChange={(v) => changer({ ...reglages, [cle]: v })} trackColor={{ false: p.creux, true: couleurs.flamme }} thumbColor={couleurs.blanc} />
          </Rangee>
        ))}
        <Pressable style={styles.apercu} onPress={() => { changer({ ...reglages, sombre: true }); aller('Explorer', {}, true); }}>
          <Icone nom="moon" taille={20} couleur={couleurs.fond} /><Text style={[styles.texte, { color: couleurs.fond }]}>Voir l’app en mode sombre</Text><Icone nom="chev" taille={18} couleur={couleurs.fond} />
        </Pressable>
      </View>

      <Text style={[styles.mono, { top: 470, color: p.texteDoux }]}>COMPTE</Text>
      <View style={[styles.liste, { top: 492 }]}>
        <Rangee icone="user" texte="Modifier le profil" style={{ height: 56 }}><Icone nom="chev" taille={18} couleur={p.texte} /></Rangee>
        <Rangee icone="lock" texte="Confidentialité" style={{ height: 56 }}><Icone nom="chev" taille={18} couleur={p.texte} /></Rangee>
      </View>
      <Pressable style={styles.deco} onPress={() => aller('Onboarding', {}, true)}>
        <Icone nom="logout" taille={18} couleur={couleurs.danger} /><Text style={[styles.texte, { color: couleurs.danger, flex: 0 }]}>Se déconnecter</Text>
      </Pressable>
      <Text style={[styles.mono, { top: 720, color: p.texteDoux }]}>PEEL · V0.1 · PROTOTYPE T3 INFO2D</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1 },
  retour: { position: 'absolute', left: 24, top: 56, width: 44, height: 44, borderRadius: 22, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  titre: { position: 'absolute', left: 84, top: 64, fontFamily: polices.titre, fontSize: 24, lineHeight: 28 },
  liste: { position: 'absolute', left: 24, right: 24, top: 120, gap: 10 },
  option: { height: 62, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, borderRadius: 16, borderWidth: 2 },
  texte: { flex: 1, fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24 },
  apercu: { height: 52, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, borderRadius: 16, backgroundColor: couleurs.texte },
  mono: { position: 'absolute', left: 24, fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44 },
  deco: { position: 'absolute', left: 24, right: 24, top: 640, height: 52, borderRadius: 999, borderWidth: 2, borderColor: couleurs.danger, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
