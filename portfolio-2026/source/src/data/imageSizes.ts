/**
 * Dimensions réelles des images des études de cas (largeur, hauteur), pour réserver leur place
 * avant le chargement : la page ne saute pas. À régénérer si une image change de taille.
 */
export const IMAGE_SIZES: Record<string, [number, number]> = {
  'bloombar/box': [1280, 1020],
  'bloombar/hero': [1280, 730],
  'bloombar/maquette': [1000, 3115],
  'bloombar/wireframe': [671, 2000],
  'grdf/apres-accueil': [1440, 1257],
  'grdf/apres-contenus': [1440, 1236],
  'grdf/avant-accueil': [1440, 813],
  'grdf/avant-dossiers': [1440, 810],
  'grdf/moodboard': [1440, 981],
  'grdf/parcours': [1440, 981],
  'grdf/persona': [1439, 1534],
  'rebrand/desktop': [1200, 2904],
  'rebrand/hero': [1200, 628],
  'rebrand/logo': [1200, 940],
  'rebrand/mobile': [400, 4018],
  'vitalize/charte': [1440, 1048],
  'vitalize/ecran-accueil': [390, 844],
  'vitalize/ecran-categories': [390, 844],
  'vitalize/ecran-choix': [390, 844],
  'vitalize/ecran-classement': [390, 844],
  'vitalize/ecran-favoris': [390, 844],
  'vitalize/ecran-profil': [390, 844],
  'vitalize/ecran-sommeil': [390, 844],
  'vitalize/parcours': [1200, 1097],
  'vitalize/persona': [1200, 604],
  'vitalize/vitrine': [1200, 757],
};

/** Attributs width et height d’une image du dossier public, à partir de son adresse. */
export function imageSize(src: string): { width?: number; height?: number } {
  const key = src.replace(/^.*?((?:grdf|vitalize|bloombar|rebrand)\/[^/]+)\.jpg$/, '$1');
  const size = IMAGE_SIZES[key];
  return size ? { width: size[0], height: size[1] } : {};
}
