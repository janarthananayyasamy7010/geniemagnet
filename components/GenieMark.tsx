import Image from 'next/image';

/** The genie from the logo, used as the brand motif across the site. */
export default function GenieMark({ size = 40, light = false, className = '', alt = '' }: { size?: number; light?: boolean; className?: string; alt?: string }) {
  return (
    <Image src="/mark.png" alt={alt} width={size} height={size} aria-hidden={alt ? undefined : true}
      className={className} style={light ? { filter: 'brightness(0) invert(1)' } : undefined} />
  );
}
