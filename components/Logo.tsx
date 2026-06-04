import Image from "next/image";

/**
 * Official SME brand logo (transparent PNG).
 * `light` is kept for API compatibility with the dark footer — the logo
 * already reads well on both light and dark backgrounds.
 */
export default function Logo({ light: _light = false }: { light?: boolean }) {
  return (
    <a href="#" aria-label="Kế Toán SME" className="inline-flex items-center">
      <Image
        src="/images/sme-logo.png"
        alt="Kế Toán SME"
        width={733}
        height={331}
        priority
        className="h-11 w-auto sm:h-12"
      />
    </a>
  );
}
