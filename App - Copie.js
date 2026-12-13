import React, { useState } from 'react';
import { View, StatusBar, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { Unbounded_700Bold } from '@expo-google-fonts/unbounded';
import { DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold } from '@expo-google-fonts/dm-sans';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono';
import { couleurs, palette } from './src/theme';

import Onboarding from './src/screens/Onboarding';
import Explorer from './src/screens/Explorer';
import Capture from './src/screens/Capture';
import Classer from './src/screens/Classer';
import CarteMap from './src/screens/CarteMap';
import Fiche from './src/screens/Fiche';
import Profil from './src/screens/Profil';
import Recherche from './src/screens/Recherche';
import Notifications from './src/screens/Notifications';
import Bravo from './src/screens/Bravo';
import Connexion from './src/screens/Connexion';
import Planches from './src/screens/Planches';
import Reglages from './src/screens/Reglages';

// Table nom → écran. Les 36 frames de la maquette se ramènent à 13 écrans + leurs états (useState dans chaque écran).
const ECRANS = { Onboarding, Explorer, Capture, Classer, Carte: CarteMap, Fiche, Profil, Recherche, Notifications, Bravo, Connexion, Planches, Reglages };

export default function App() {
  const [policesChargees] = useFonts({ Unbounded_700Bold, DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold, SpaceMono_400Regular });
  // Navigation maison : une pile d'écrans { nom, params } — pas de bibliothèque pour l'instant
  const [pile, setPile] = useState([{ nom: 'Onboarding', params: {} }]);
  const [reglages, setReglages] = useState({ sombre: false, serie: true, geo: true, public: true });

  if (!policesChargees) return <View style={{ flex: 1, backgroundColor: couleurs.fond }} />;

  const aller = (nom, params = {}, reset = false) => setPile((p) => (reset ? [{ nom, params }] : [...p, { nom, params }]));
  const retour = () => setPile((p) => (p.length > 1 ? p.slice(0, -1) : p));

  const { nom, params } = pile[pile.length - 1];
  const Ecran = ECRANS[nom];
  const p = palette(reglages.sombre);
  return (
    <View style={[styles.racine, { backgroundColor: p.fond }]}>
      <StatusBar barStyle={reglages.sombre || nom === 'Capture' || nom === 'Bravo' ? 'light-content' : 'dark-content'} />
      {/* key = pile.length + nom : l'écran repart d'un état neuf à chaque navigation */}
      <Ecran key={pile.length + nom} aller={aller} retour={retour} params={{ ...params, sombre: reglages.sombre }} reglages={reglages} changer={setReglages} />
    </View>
  );
}

const styles = StyleSheet.create({ racine: { flex: 1 } });
