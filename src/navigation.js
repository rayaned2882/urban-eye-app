import React from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useReglages } from './reglages';

// Les écrans de la maquette appellent encore aller('Nom', params, reset) et retour().
// Ce fichier traduit ces appels en adresses Expo Router : un nom d'écran → un chemin de fichier dans app/.
const CHEMINS = {
  Onboarding: '/onboarding', Explorer: '/', Capture: '/camera', Classer: '/classer', Carte: '/carte',
  Profil: '/profil', Recherche: '/recherche', Notifications: '/notifications', Bravo: '/bravo',
  Connexion: '/connexion', Planches: '/planches', Reglages: '/reglages', Envoyer: '/envoyer',
};

// Une adresse ne transporte que du texte : on ne garde que les valeurs simples (la fiche reçoit son id, pas la capture).
const simples = (params) =>
  Object.fromEntries(Object.entries(params).filter(([, v]) => ['string', 'number', 'boolean'].includes(typeof v)).map(([k, v]) => [k, String(v)]));

// Dans l'adresse, true et false deviennent 'true' et 'false' (du texte) : on les retransforme.
const lire = (brut) =>
  Object.fromEntries(Object.entries(brut).map(([k, v]) => [k, v === 'true' ? true : v === 'false' ? false : v]));

export function useNav() {
  const router = useRouter();
  const aller = (nom, params = {}, reset = false) => {
    const href = nom === 'Fiche'
      ? { pathname: '/capture/[id]', params: { id: String(params.capture.id) } }
      : { pathname: CHEMINS[nom], params: simples(params) };
    if (reset) {
      if (router.canDismiss()) router.dismissAll();
      router.replace(href);
    } else {
      router.push(href);
    }
  };
  const retour = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return { aller, retour };
}

// Enveloppe un écran de la maquette pour en faire une route : lui donne aller, retour, params et réglages.
export function versRoute(Ecran) {
  return function Route() {
    const nav = useNav();
    const { reglages, changer } = useReglages();
    const params = { ...lire(useLocalSearchParams()), sombre: reglages.sombre };
    return <Ecran {...nav} params={params} reglages={reglages} changer={changer} />;
  };
}
