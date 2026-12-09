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
  'grdf/persona': [1440, 1535],
  'rebrand/desktop': [1200, 2905],
  'rebrand/hero': [1400, 733],
  'rebrand/logo': [1200, 940],
  'rebrand/mobile': [426, 4280],
  'vitalize/charte': [1440, 1048],
  'vitalize/ecran-accueil': [390, 844],
  'vitalize/ecran-categories': [390, 844],
  'vitalize/ecran-choix': [390, 844],
  'vitalize/ecran-classement': [390, 844],
  'vitalize/ecran-favoris': [390, 844],
  'vitalize/ecran-profil': [390, 844],
  'vitalize/ecran-sommeil': [390, 844],
  'vitalize/parcours': [1311, 1199],
  'vitalize/persona': [1316, 662],
  'vitalize/vitrine': [1440, 908],
};

/** Attributs width et height d’une image du dossier public, à partir de son adresse. */
export function imageSize(src: string): { width?: number; height?: number } {
  const key = src.replace(/^.*?((?:grdf|vitalize|bloombar|rebrand)\/[^/]+)\.(?:webp|jpg)$/, '$1');
  const size = IMAGE_SIZES[key];
  return size ? { width: size[0], height: size[1] } : {};
}
