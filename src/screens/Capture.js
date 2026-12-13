import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Pressable, StyleSheet, Linking, ActivityIndicator } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { LinearGradient } from 'expo-linear-gradient';
import { couleurs, categories, ordreCategories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';
import { repere } from '../captures';

// 03 Capture — viseur, sélecteur de catégorie « au pouce », flash on/off, déclencheur
// Les 8 variantes de la maquette (4 catégories × flash on/off) = ce seul écran avec deux états.
export default function Capture({ aller, retour, params = {} }) {
  const [cat, setCat] = useState(params.cat || 'stickers');
  const [flash, setFlash] = useState(!!params.flash);
  const c = categories[cat];

  // Vraie caméra et vraie position
  const [permCam, demanderCam] = useCameraPermissions();
  const [position, setPosition] = useState(null);          // { lat, lng } ou null
  const [positionRefusee, setPositionRefusee] = useState(false);
  const [facing, setFacing] = useState('back');
  const [occupe, setOccupe] = useState(false);
  const [erreur, setErreur] = useState(null);
  const cameraRef = useRef(null);

  // Relève la position ; un refus ou une panne ne fait jamais planter l'écran : on continue sans position.
  async function releverPosition() {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') { setPositionRefusee(true); return null; }
      const p = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const pos = { lat: p.coords.latitude, lng: p.coords.longitude };
      setPosition(pos);
      setPositionRefusee(false);
      return pos;
    } catch (e) {
      setPositionRefusee(true);
      return null;
    }
  }

  useEffect(() => { if (permCam && permCam.granted) releverPosition(); }, [permCam && permCam.granted]);

  async function autoriser() {
    await demanderCam();
    await releverPosition();
  }

  // Déclencheur : prend la photo (si la caméra est autorisée), relève la position, puis passe à l'envoi.
  async function prendre() {
    if (occupe) return;
    setOccupe(true);
    setErreur(null);
    try {
      let uri = '';
      if (permCam && permCam.granted && cameraRef.current) {
        const photo = await cameraRef.current.takePictureAsync({ quality: 0.6 });
        uri = photo.uri;
      }
      const pos = position || (await releverPosition());
      aller('Envoyer', { cat, photo: uri, lat: pos ? String(pos.lat) : '', lng: pos ? String(pos.lng) : '' });
    } catch (e) {
      setErreur("La photo n'a pas pu être prise. Réessaie.");
    } finally {
      setOccupe(false);
    }
  }

  const texteGps = position
    ? `${Math.abs(position.lat).toFixed(4)}° ${position.lat >= 0 ? 'N' : 'S'} · ${Math.abs(position.lng).toFixed(4)}° ${position.lng >= 0 ? 'E' : 'O'}`
    : positionRefusee ? 'POSITION NON PARTAGÉE' : 'POSITION…';
  const cameraOk = !!(permCam && permCam.granted);
  const refusDefinitif = !!(permCam && !permCam.granted && permCam.canAskAgain === false);
  const coin = (style) => <View style={[styles.coin, style]} />;
  return (
    <View style={styles.ecran}>
      {cameraOk ? (
        <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing={facing} flash={flash ? 'on' : 'off'} />
      ) : (
        <FondPhoto cat={cat} angle={121.6} style={StyleSheet.absoluteFill}>
          <View style={styles.filigrane}><Forme cat={cat} taille={354} couleur={couleurs.blanc} trait="transparent" /></View>
        </FondPhoto>
      )}
      {flash && <View style={[StyleSheet.absoluteFill, { backgroundColor: couleurs.voileFlash }]} pointerEvents="none" />}
      <View style={styles.voileHaut} />
      <View style={styles.voileBas} />

      <Pressable style={[styles.bouton, { left: 24 }]} onPress={retour}><Icone nom="close" couleur={couleurs.blanc} /></Pressable>
      <Pressable
        style={[styles.bouton, { left: 325 }, flash && { backgroundColor: c.couleur, borderWidth: 2, borderColor: couleurs.trait }]}
        onPress={() => setFlash(!flash)}>
        <Icone nom="flash" couleur={flash ? couleurs.trait : couleurs.blanc} />
      </Pressable>
      <Text style={styles.gps}>{texteGps}</Text>

      {/* cadre du viseur */}
      {coin({ left: 48, top: 150, borderTopWidth: 4, borderLeftWidth: 4 })}
      {coin({ left: 341, top: 150, borderTopWidth: 4, borderRightWidth: 4 })}
      {coin({ left: 48, top: 500, borderBottomWidth: 4, borderLeftWidth: 4 })}
      {coin({ left: 341, top: 500, borderBottomWidth: 4, borderRightWidth: 4 })}

      {!cameraOk && (
        <View style={styles.explication}>
          <Text style={styles.explicationTitre}>Pourquoi ces autorisations ?</Text>
          <Text style={styles.explicationTexte}>
            Urban Eye utilise l'appareil photo pour prendre ta capture, et ta position pour la placer sur la carte de la ville. Rien n'est envoyé sans que tu touches « Envoyer ».
          </Text>
          {refusDefinitif ? (
            <>
              <Text style={styles.explicationTexte}>Tu as refusé l'appareil photo : tu peux l'autoriser dans les réglages du téléphone, ou continuer sans photo.</Text>
              <Pressable style={styles.explicationBouton} onPress={() => Linking.openSettings()}><Text style={styles.explicationBoutonTexte}>Ouvrir les réglages</Text></Pressable>
            </>
          ) : (
            <Pressable style={styles.explicationBouton} onPress={autoriser}><Text style={styles.explicationBoutonTexte}>Autoriser</Text></Pressable>
          )}
        </View>
      )}
      {erreur && <Text style={styles.erreur}>{erreur}</Text>}

      <View style={[styles.suggestion, { backgroundColor: c.couleur }, ombre(3)]}>
        <Forme cat={cat} taille={18} couleur={couleurs.trait} trait={couleurs.trait} />
        <Text style={styles.suggestionTexte}>{repere[cat]}</Text>
      </View>

      <View style={styles.selecteur}>
        {ordreCategories.map((k) => {
          const actif = k === cat;
          return (
            <Pressable key={k} onPress={() => setCat(k)} style={[styles.cat, actif ? { backgroundColor: categories[k].couleur, borderWidth: 3, borderColor: couleurs.blanc } : { backgroundColor: couleurs.cameraBouton }]}>
              <Forme cat={k} taille={30} couleur={actif ? couleurs.trait : undefined} trait={actif ? couleurs.trait : couleurs.trait} />
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.nomCat, { color: c.couleur }]}>{c.nom.toUpperCase()}</Text>

      {/* dernière capture · déclencheur · retourner la caméra */}
      <Pressable style={styles.miniature} onPress={() => aller('Classer', { cat })}>
        <FondPhoto cat="graff" angle={143} style={{ flex: 1 }} />
      </Pressable>
      <Pressable style={styles.declencheurExt} onPress={prendre} disabled={occupe}>
        {occupe ? <ActivityIndicator color={couleurs.flamme} /> : <View style={styles.declencheurInt} />}
      </Pressable>
      <Pressable style={styles.flip} onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}><Icone nom="flip" couleur={couleurs.blanc} /></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.cameraFond },
  filigrane: { position: 'absolute', left: 118, top: 187, opacity: 0.16 },
  voileHaut: { position: 'absolute', left: 0, right: 0, top: 0, height: 140, backgroundColor: couleurs.voileCamera },
  voileBas: { position: 'absolute', left: 0, right: 0, top: 560, bottom: 0, backgroundColor: couleurs.voileCameraBas },
  bouton: { position: 'absolute', top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.bouton, alignItems: 'center', justifyContent: 'center' },
  gps: { position: 'absolute', left: 104, top: 70, fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44, color: couleurs.blanc },
  coin: { position: 'absolute', width: 36, height: 34, borderColor: couleurs.blanc, borderRadius: 2 },
  suggestion: { position: 'absolute', alignSelf: 'center', top: 316, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait },
  suggestionTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  selecteur: { position: 'absolute', left: 52, top: 592, flexDirection: 'row', gap: 18 },
  cat: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center' },
  nomCat: { position: 'absolute', left: 53.5, top: 662, fontFamily: polices.mono, fontSize: 11, lineHeight: 14, letterSpacing: 0.44 },
  miniature: { position: 'absolute', left: 40, top: 720, width: 48, height: 48, borderRadius: 12, borderWidth: 2, borderColor: couleurs.blanc, overflow: 'hidden' },
  declencheurExt: { position: 'absolute', left: 152, top: 700, width: 88, height: 88, borderRadius: 44, backgroundColor: couleurs.blanc, alignItems: 'center', justifyContent: 'center' },
  declencheurInt: { width: 66, height: 66, borderRadius: 33, backgroundColor: couleurs.flamme, borderWidth: 3, borderColor: couleurs.trait },
  explication: { position: 'absolute', left: 24, right: 24, top: 190, padding: 16, gap: 10, borderRadius: 18, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte },
  explicationTitre: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 20, color: couleurs.texte },
  explicationTexte: { fontFamily: polices.texte, fontSize: 14, lineHeight: 20, color: couleurs.texteDoux },
  explicationBouton: { alignSelf: 'flex-start', paddingHorizontal: 18, paddingVertical: 10, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.flamme },
  explicationBoutonTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  erreur: { position: 'absolute', left: 24, right: 24, top: 108, fontFamily: polices.texteGras, fontSize: 13, lineHeight: 18, color: couleurs.blanc, backgroundColor: couleurs.danger, padding: 8, borderRadius: 10 },
  flip: { position: 'absolute', left: 305, top: 722, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.cameraBouton, alignItems: 'center', justifyContent: 'center' },
});
