import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { categories, couleurs } from '../theme';

// « Photo (remplacer par ta photo) » : dégradé de la couleur de catégorie vers couleurs.photoFin
export default function FondPhoto({ cat, style, children, angle = 135 }) {
  const a = (angle * Math.PI) / 180;
  const dx = Math.sin(a), dy = -Math.cos(a);
  return (
    <LinearGradient
      colors={[categories[cat].couleur, couleurs.photoFin]}
      locations={[0.143, 0.857]}
      start={{ x: 0.5 - dx / 2, y: 0.5 - dy / 2 }}
      end={{ x: 0.5 + dx / 2, y: 0.5 + dy / 2 }}
      style={style}>
      {children}
    </LinearGradient>
  );
}
