import React from 'react';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Unbounded_700Bold } from '@expo-google-fonts/unbounded';
import { DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold } from '@expo-google-fonts/dm-sans';
import { SpaceMono_400Regular } from '@expo-google-fonts/space-mono';
import { ReglagesProvider, useReglages } from '../src/reglages';

// Le cadre de tous les écrans : une pile (Stack). Un écran ouvert se pose sur le précédent ; retour le retire.
// Les écrans de la maquette dessinent déjà leur propre flèche retour : on masque donc la barre native.
function Cadre() {
  const { reglages } = useReglages();
  const chemin = usePathname();
  const surFondSombre = reglages.sombre || chemin === '/camera' || chemin === '/bravo';
  return (
    <>
      <StatusBar style={surFondSombre ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right' }} />
    </>
  );
}

export default function Layout() {
  const [chargees] = useFonts({ Unbounded_700Bold, DMSans_400Regular, DMSans_500Medium, DMSans_600SemiBold, SpaceMono_400Regular });
  if (!chargees) return null;
  return (
    <ReglagesProvider>
      <Cadre />
    </ReglagesProvider>
  );
}
