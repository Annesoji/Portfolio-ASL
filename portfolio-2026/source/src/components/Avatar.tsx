/**
 * Avatar d'Anne-Sophie en figurine 3D détourée, devant un carré arrondi clair : la tête entière,
 * cheveux compris, dépasse du carré par le haut, et le buste est coupé net au bas du carré.
 * Décoratif (le nom est toujours écrit à côté) : il est masqué aux lecteurs d'écran.
 */
export default function Avatar({ size = 40 }: { size?: number }) {
  return (
    <span className="avatar" style={{ width: size, height: size }} aria-hidden>
      <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" width={size} height={size * 1.2} />
    </span>
  );
}
