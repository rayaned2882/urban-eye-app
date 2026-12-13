import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Image, ActivityIndicator, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import { envoyerCapture } from '../api';

// Envoyer — titre, lieu, catégorie, moment ; la photo et la position viennent de l'écran Capture.
// Un échec affiche un message et garde ce qui a été saisi ; le bouton est bloqué pendant l'envoi (pas de double envoi).
const MOMENTS = ['matin', 'midi', 'soir', 'nuit'];

// Moment proposé d'après l'heure du téléphone (modifiable)
function momentActuel() {
  const h = new Date().getHours();
  if (h >= 5 && h < 11) return 'matin';
  if (h >= 11 && h < 15) return 'midi';
  if (h >= 15 && h < 21) return 'soir';
  return 'nuit';
}

export default function Envoyer({ aller, retour, params = {} }) {
  const photo = params.photo || '';
  const lat = params.lat ? Number(params.lat) : null;
  const lng = params.lng ? Number(params.lng) : null;
  const [titre, setTitre] = useState('');
  const [lieu, setLieu] = useState('');
  const [cat, setCat] = useState(params.cat || 'stickers');
  const [moment, setMoment] = useState(momentActuel());
  const [envoi, setEnvoi] = useState(false);
  const [erreur, setErreur] = useState(null);
  const c = categories[cat];

  async function envoyer() {
    if (envoi) return;
    if (!titre.trim() || !lieu.trim()) { setErreur('Il faut un titre et un lieu.'); return; }
    setEnvoi(true);
    setErreur(null);
    try {
      await envoyerCapture({ titre: titre.trim(), lieu: lieu.trim(), categorie: cat, moment, lat, lng, photo });
      aller('Bravo', { cat }, true);
    } catch (e) {
      setErreur("Envoi impossible pour l'instant. Ce que tu as saisi est gardé : touche « Envoyer » pour réessayer.");
      setEnvoi(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.ecran} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.contenu} keyboardShouldPersistTaps="handled">
        <View style={styles.entete}>
          <Pressable style={styles.rond} onPress={retour}><Icone nom="back" /></Pressable>
          <Text style={styles.titrePage}>Envoyer</Text>
        </View>

        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} resizeMode="cover" />
        ) : (
          <View style={[styles.photo, styles.sansPhoto]}><Text style={styles.petit}>Aucune photo (appareil photo non autorisé)</Text></View>
        )}
        <Text style={styles.mono}>
          {lat !== null && lng !== null
            ? `${Math.abs(lat).toFixed(4)}° ${lat >= 0 ? 'N' : 'S'} · ${Math.abs(lng).toFixed(4)}° ${lng >= 0 ? 'E' : 'O'}`
            : 'POSITION NON PARTAGÉE'}
        </Text>

        <Text style={styles.etiquette}>TITRE</Text>
        <TextInput value={titre} onChangeText={setTitre} maxLength={100} placeholder="Ex. Mur de stickers" placeholderTextColor={couleurs.texteDoux} style={styles.champ} editable={!envoi} />

        <Text style={styles.etiquette}>LIEU</Text>
        <TextInput value={lieu} onChangeText={setLieu} maxLength={100} placeholder="Ex. Flagey" placeholderTextColor={couleurs.texteDoux} style={styles.champ} editable={!envoi} />

        <Text style={styles.etiquette}>CATÉGORIE</Text>
        <View style={styles.ligne}>
          {ordreCategories.map((k) => {
            const actif = k === cat;
            return (
              <Pressable key={k} onPress={() => setCat(k)} disabled={envoi} style={[styles.pastille, actif && { backgroundColor: categories[k].couleur }]}>
                <Forme cat={k} taille={18} />
                <Text style={styles.pastilleTexte}>{categories[k].nom}</Text>
              </Pressable>
            );
          })}
        </View>

        <Text style={styles.etiquette}>MOMENT</Text>
        <View style={styles.ligne}>
          {MOMENTS.map((m) => (
            <Pressable key={m} onPress={() => setMoment(m)} disabled={envoi} style={[styles.pastille, m === moment && { backgroundColor: c.couleur }]}>
              <Text style={styles.pastilleTexte}>{m}</Text>
            </Pressable>
          ))}
        </View>

        {erreur && <Text style={styles.erreur}>{erreur}</Text>}

        <Pressable style={[styles.envoyer, ombre(4), envoi && { opacity: 0.6 }]} onPress={envoyer} disabled={envoi}>
          {envoi ? <ActivityIndicator color={couleurs.surTexte} /> : <Text style={styles.envoyerTexte}>Envoyer</Text>}
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  contenu: { padding: 24, paddingTop: 64, paddingBottom: 48, gap: 10 },
  entete: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 },
  rond: { width: 44, height: 44, borderRadius: 22, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, alignItems: 'center', justifyContent: 'center' },
  titrePage: { fontFamily: polices.titre, fontSize: 28, lineHeight: 34, color: couleurs.texte },
  photo: { width: '100%', height: 260, borderRadius: 18, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.creux },
  sansPhoto: { alignItems: 'center', justifyContent: 'center' },
  petit: { fontFamily: polices.texte, fontSize: 14, color: couleurs.texteDoux },
  mono: { fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.texteDoux },
  etiquette: { fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.texteDoux, marginTop: 8 },
  champ: { fontFamily: polices.texteMoyen, fontSize: 16, color: couleurs.texte, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12 },
  ligne: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pastille: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  pastilleTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  erreur: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 20, color: couleurs.danger, marginTop: 8 },
  envoyer: { marginTop: 16, height: 56, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.flamme, alignItems: 'center', justifyContent: 'center' },
  envoyerTexte: { fontFamily: polices.texteGras, fontSize: 18, color: couleurs.surTexte },
});
