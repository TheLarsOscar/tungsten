'use client';

import { useEffect, useRef } from 'react';

// Bakgrundsvideo som laddas först när den närmar sig skärmen och pausar när den
// är utanför bild. Sparar bandbredd vid sidstart och processorkraft när man scrollar.
export default function LazyVideo({
  src,
  className,
  style,
  ariaLabel,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Hämtas i god tid när den närmar sig skärmen ...
    const loader = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !video.src) {
          video.src = src;
          video.load();
          loader.disconnect();
        }
      },
      { rootMargin: '75% 0px' }
    );
    // ... men spelar bara när den faktiskt syns
    // Ett element som bara nuddar skärmkanten räknas annars som synligt
    const player = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0) {
        if (!video.src) {
          video.src = src;
          video.load();
        }
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: [0, 0.01] });
    loader.observe(video);
    player.observe(video);
    return () => {
      loader.disconnect();
      player.disconnect();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      muted
      loop
      playsInline
      preload="none"
      aria-label={ariaLabel}
    />
  );
}
