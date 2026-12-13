import { useEffect, useState } from 'react';
import { listerCaptures, lireCapture } from './api';

// Deux petits hooks : ils appellent api.js et donnent aux écrans { chargement, erreur, données, réessayer }.
// Un écran ne connaît ni fetch, ni l'adresse du serveur : seulement ces hooks.

export function useCaptures(categorie) {
  const [etat, setEtat] = useState({ chargement: true, erreur: null, captures: [] });
  const [essai, setEssai] = useState(0);
  useEffect(() => {
    let actif = true; // évite de mettre à jour un écran déjà quitté
    setEtat((e) => ({ ...e, chargement: true, erreur: null }));
    listerCaptures(categorie)
      .then((captures) => actif && setEtat({ chargement: false, erreur: null, captures }))
      .catch((e) => actif && setEtat({ chargement: false, erreur: e.message, captures: [] }));
    return () => { actif = false; };
  }, [categorie, essai]);
  return { ...etat, reessayer: () => setEssai((n) => n + 1) };
}

// capture === null : le serveur répond, mais aucune capture ne porte cet id.
export function useCapture(id) {
  const [etat, setEtat] = useState({ chargement: true, erreur: null, capture: null });
  const [essai, setEssai] = useState(0);
  useEffect(() => {
    let actif = true;
    setEtat({ chargement: true, erreur: null, capture: null });
    lireCapture(id)
      .then((capture) => actif && setEtat({ chargement: false, erreur: null, capture }))
      .catch((e) => actif && setEtat({ chargement: false, erreur: e.message, capture: null }));
    return () => { actif = false; };
  }, [id, essai]);
  return { ...etat, reessayer: () => setEssai((n) => n + 1) };
}
