import React, { createContext, useContext, useState } from 'react';

// Réglages de l'app (mode sombre, notifications…) partagés entre tous les écrans.
// Avec Expo Router, chaque écran est un fichier séparé : un « contexte » remplace l'état qui vivait dans App.js.
const Contexte = createContext(null);

export function ReglagesProvider({ children }) {
  const [reglages, changer] = useState({ sombre: false, serie: true, geo: true, public: true });
  return <Contexte.Provider value={{ reglages, changer }}>{children}</Contexte.Provider>;
}

export const useReglages = () => useContext(Contexte);
