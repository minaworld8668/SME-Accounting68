/**
 * Renders one of the template's PNG glyphs as a white icon inside a blue
 * rounded square, using CSS mask so the (blue) source glyph is recolored white.
 */
export default function IconBadge({
  icon,
  size = 64,
  className = "",
}: {
  icon: string;
  size?: number;
  className?: string;
}) {
  const glyph = Math.round(size * 0.5);
  return (
    <span
      className={`icon-badge shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <span
        className="icon-mask block"
        style={{
          width: glyph,
          height: glyph,
          WebkitMaskImage: `url(${icon})`,
          maskImage: `url(${icon})`,
        }}
      />
    </span>
  );
}
