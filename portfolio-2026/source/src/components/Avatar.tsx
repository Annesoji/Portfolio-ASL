import { Sparkles } from 'lucide-react';

/**
 * Avatar d'Anne-Sophie en figurine 3D détourée, devant un carré arrondi clair : la tête entière,
 * cheveux compris, dépasse du carré par le haut, et le buste est coupé net au bas du carré.
 * Avec `ai`, un badge turquoise en bas à droite signale que c'est son assistant IA qui parle, pas elle :
 * à mettre à côté des réponses, jamais dans la barre latérale (là, c'est elle).
 * Décoratif (le nom est toujours écrit à côté) : il est masqué aux lecteurs d'écran.
 */
export default function Avatar({ size = 40, ai = false }: { size?: number; ai?: boolean }) {
  const badge = Math.round(size * 0.44);
  return (
    <span className="avatar" style={{ width: size, height: size }} aria-hidden>
      <img src={`${import.meta.env.BASE_URL}avatar.webp`} alt="" width={size} height={size * 1.2} />
      {ai && (
        <span className="avatar-ai" style={{ width: badge, height: badge }}>
          <Sparkles size={Math.round(badge * 0.6)} strokeWidth={2.25} />
        </span>
      )}
    </span>
  );
}
