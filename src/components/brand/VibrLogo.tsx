import Image from 'next/image';

type Variant = 'mark' | 'wordmark' | 'stacked';

const SRC: Record<Variant, { src: string; w: number; h: number }> = {
  mark:     { src: '/vibr-mark.webp',     w: 2000, h: 1250 },
  wordmark: { src: '/vibr-wordmark.webp', w: 2000, h: 740  },
  stacked:  { src: '/vibr-stacked.webp',  w: 2000, h: 2000 },
};

/**
 * Logo víbr dari file asset asli di public/.
 * Variants:
 *  - "mark"     — V icon only (icon favicon size, header compact)
 *  - "wordmark" — "víbr" text with green leaf dot (sidebar horizontal)
 *  - "stacked"  — V icon stacked on top of wordmark (large hero / splash)
 *
 * Tinggi dikontrol lewat `className` (e.g. "h-7"); lebar mengikuti aspect ratio.
 */
export function VibrLogo({
  variant = 'wordmark',
  className = 'h-7 w-auto',
  priority = false,
}: {
  variant?: Variant;
  className?: string;
  priority?: boolean;
}) {
  const { src, w, h } = SRC[variant];
  return (
    <Image
      src={src}
      alt="víbr"
      width={w}
      height={h}
      className={className}
      priority={priority}
    />
  );
}
