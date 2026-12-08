/**
 * Avatar d'Anne-Sophie en figurine, dans sa pastille : contour adouci et calque vermillon.
 * Décoratif (le nom est toujours écrit à côté) : il est masqué aux lecteurs d'écran.
 */
export default function Avatar({ size = 40 }: { size?: number }) {
  return (
    <span className="avatar" style={{ width: size, height: size }} aria-hidden>
      <img src={`${import.meta.env.BASE_URL}avatar.svg`} alt="" width={size} height={size} />
    </span>
  );
}
