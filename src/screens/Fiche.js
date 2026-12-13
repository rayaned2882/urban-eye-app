import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Image } from 'react-native';
import { couleurs, categories, polices, ombre } from '../theme';
import { Icone, Forme } from '../icons';
import FondPhoto from '../components/Fond';

const PLANCHES = [
  { nom: 'Typo vernaculaire de Bruxelles', n: '18 VISUELS', cat: 'enseignes' },
  { nom: 'Néons de nuit', n: '9 VISUELS', cat: 'enseignes' },
  { nom: 'Moodboard workshop Capelo', n: '31 VISUELS', cat: 'graff' },
];

// 06 Fiche visuel — photo, like / enregistrer (useState), CTA « Ajouter à une planche »
// Les variantes 06b (feuille planches), 06c (ajoutée + toast), 06d (partager) = états de cet écran :
// feuille = 'aucune' | 'planches' | 'partager', ajoutee = nom de la planche ou null.
export default function Fiche({ aller, retour, params = {} }) {
  const cap = params.capture || { cat: 'enseignes', titre: 'Néon « Friterie Chez Martine »' };
  const c = categories[cap.cat];
  const [aime, setAime] = useState(false);
  const [garde, setGarde] = useState(false);
  const [feuille, setFeuille] = useState('aucune');
  const [ajoutee, setAjoutee] = useState(null);

  const choisir = (planche) => { setAjoutee(planche.nom); setFeuille('aucune'); };
  const Bouton = ({ icone, texte, actif, onPress, couleurActive }) => (
    <Pressable onPress={onPress} style={[styles.pilule, actif && { backgroundColor: couleurActive }]}>
      <Icone nom={icone} taille={20} plein={actif} />
      {texte !== undefined && <Text style={styles.pilouleTexte}>{texte}</Text>}
    </Pressable>
  );

  return (
    <View style={styles.ecran}>
      <FondPhoto cat={cap.cat} angle={137} style={styles.photo}>
        {cap.image
          ? <Image source={{ uri: cap.image }} style={StyleSheet.absoluteFill} resizeMode="cover" />
          : <View style={{ position: 'absolute', left: 118, top: 103, opacity: 0.16 }}><Forme cat={cap.cat} taille={354} couleur={couleurs.blanc} trait="transparent" /></View>}
      </FondPhoto>
      <Pressable style={[styles.rond, { left: 24 }]} onPress={retour}><Icone nom="back" /></Pressable>
      <Pressable style={[styles.rond, { left: 325 }]} onPress={() => setFeuille('partager')}><Icone nom="more" /></Pressable>
      <View style={styles.badge}><Forme cat={cap.cat} taille={40} /></View>

      <View style={styles.infos}>
        <View style={[styles.chip, { backgroundColor: c.couleur }]}><Forme cat={cap.cat} taille={18} /><Text style={styles.chipTexte}>{c.nom}</Text></View>
        <Text style={styles.titre}>{cap.titre}</Text>
        <Text style={styles.mono}>{(cap.lieu || 'Saint-Gilles').toUpperCase()} · {Number(cap.lat ?? 50.8303).toFixed(4)}° N {Number(cap.lng ?? 4.346).toFixed(4)}° E{'\n'}{cap.date || '14/11/2026'} · PEELÉ PAR @{(cap.auteur || 'rayan').toUpperCase()}{cap.moment ? ` · ${cap.moment.toUpperCase()}` : ''}</Text>
      </View>

      <View style={styles.actions}>
        <Bouton icone="heart" texte={aime ? 49 : 48} actif={aime} couleurActive={couleurs.flamme} onPress={() => setAime(!aime)} />
        <Bouton icone="bookmark" texte={garde ? 13 : 12} actif={garde} couleurActive={couleurs.flamme} onPress={() => setGarde(!garde)} />
        <Bouton icone="share" onPress={() => setFeuille('partager')} />
      </View>

      {ajoutee ? (
        <Pressable style={[styles.cta, { backgroundColor: couleurs.succes }]} onPress={() => aller('Planches')}>
          <Icone nom="check" couleur={couleurs.blanc} /><Text style={[styles.ctaTexte, { color: couleurs.blanc }]}>Voir la planche</Text>
        </Pressable>
      ) : (
        <Pressable style={[styles.cta, { backgroundColor: couleurs.flamme }]} onPress={() => setFeuille('planches')}>
          <Icone nom="layers" /><Text style={styles.ctaTexte}>Ajouter à une planche</Text>
        </Pressable>
      )}

      {ajoutee && (
        <Pressable style={styles.toast} onPress={() => setAjoutee(null)}>
          <Icone nom="check" taille={18} couleur={couleurs.fond} />
          <Text style={styles.toastTexte}>Ajouté à « {ajoutee.split(' ').slice(0, 2).join(' ')} »</Text>
        </Pressable>
      )}

      {feuille !== 'aucune' && <Pressable style={styles.voile} onPress={() => setFeuille('aucune')} />}

      {feuille === 'planches' && (
        <View style={[styles.feuille, { top: 420, height: 415 }]}>
          <View style={styles.poignee} />
          <Text style={styles.feuilleTitre}>Ajouter à une planche</Text>
          {PLANCHES.map((pl, i) => (
            <Pressable key={pl.nom} style={[styles.ligne, { top: 69 + i * 86 }]} onPress={() => choisir(pl)}>
              <FondPhoto cat={pl.cat} style={styles.vignette} />
              <View style={{ flex: 1 }}>
                <Text style={styles.ligneNom}>{pl.nom}</Text>
                <Text style={styles.mono}>{pl.n}</Text>
              </View>
              <Icone nom="chev" taille={18} />
            </Pressable>
          ))}
          <View style={styles.nouvelle}><Icone nom="plus" taille={18} couleur={couleurs.flamme} /><Text style={styles.nouvelleTexte}>Nouvelle planche</Text></View>
        </View>
      )}

      {feuille === 'partager' && (
        <View style={[styles.feuille, { top: 560, height: 265 }]}>
          <View style={styles.poignee} />
          <Text style={styles.feuilleTitre}>Partager ce visuel</Text>
          <View style={styles.partages}>
            {[['Story', 'story', categories.graff.couleur], ['Copier le lien', 'link', categories.stickers.couleur], ['À un pote', 'send', categories.wtf.couleur], ['PNG', 'download', couleurs.flamme]].map(([nom, ic, col]) => (
              <Pressable key={nom} style={styles.partage} onPress={() => setFeuille('aucune')}>
                <View style={[styles.partageRond, { backgroundColor: col }]}><Icone nom={ic} taille={24} /></View>
                <Text style={styles.partageNom}>{nom}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.annuler} onPress={() => setFeuille('aucune')}><Text style={styles.annulerTexte}>Annuler</Text></Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: { flex: 1, backgroundColor: couleurs.fond },
  photo: { position: 'absolute', left: 0, top: 0, width: 393, height: 470, overflow: 'hidden' },
  rond: { position: 'absolute', top: 56, width: 44, height: 44, borderRadius: 22, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', left: 24, top: 400, width: 56, height: 56, borderRadius: 28, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  infos: { position: 'absolute', left: 24, top: 494, width: 345, gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 8, alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 9, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait },
  chipTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.surTexte },
  titre: { fontFamily: polices.titre, fontSize: 24, lineHeight: 28, letterSpacing: -0.12, color: couleurs.texte },
  mono: { fontFamily: polices.mono, fontSize: 11, lineHeight: 16, letterSpacing: 0.44, color: couleurs.texteDoux },
  actions: { position: 'absolute', left: 24, top: 666, flexDirection: 'row', gap: 10 },
  pilule: { minWidth: 52, height: 44, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.carte, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 14 },
  pilouleTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texte },
  cta: { position: 'absolute', left: 24, top: 730, width: 345, height: 58, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  ctaTexte: { fontFamily: polices.texteGras, fontSize: 17, lineHeight: 24, color: couleurs.surTexte },
  toast: { position: 'absolute', left: 24, top: 110, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 999, backgroundColor: couleurs.texte },
  toastTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.fond },
  voile: { position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, backgroundColor: couleurs.voileModal },
  feuille: { position: 'absolute', left: 0, right: 0, backgroundColor: couleurs.carte, borderWidth: 2, borderColor: couleurs.trait, borderTopLeftRadius: 28, borderTopRightRadius: 28 },
  poignee: { alignSelf: 'center', marginTop: 12, width: 52, height: 5, borderRadius: 3, backgroundColor: couleurs.texteDoux },
  feuilleTitre: { position: 'absolute', left: 26, top: 31, fontFamily: polices.titre, fontSize: 22, lineHeight: 26, color: couleurs.texte },
  ligne: { position: 'absolute', left: 26, width: 341, height: 72, borderRadius: 16, borderWidth: 2, borderColor: couleurs.trait, backgroundColor: couleurs.fond, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12 },
  vignette: { width: 48, height: 48, borderRadius: 10, overflow: 'hidden' },
  ligneNom: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.texte },
  nouvelle: { position: 'absolute', left: 26, top: 327, width: 341, height: 46, borderRadius: 16, borderWidth: 2, borderColor: couleurs.flamme, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  nouvelleTexte: { fontFamily: polices.texteGras, fontSize: 14, lineHeight: 18, color: couleurs.flamme },
  partages: { position: 'absolute', left: 26, top: 77, flexDirection: 'row', gap: 12 },
  partage: { width: 76, alignItems: 'center', gap: 6 },
  partageRond: { width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  partageNom: { fontFamily: polices.texteMoyen, fontSize: 12, lineHeight: 16, color: couleurs.texte, textAlign: 'center' },
  annuler: { position: 'absolute', left: 26, top: 173, width: 341, height: 50, borderRadius: 999, borderWidth: 2, borderColor: couleurs.trait, alignItems: 'center', justifyContent: 'center' },
  annulerTexte: { fontFamily: polices.texteGras, fontSize: 16, lineHeight: 24, color: couleurs.texte },
});
