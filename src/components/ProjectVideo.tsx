"use client";

import { useEffect, useRef } from "react";

interface Props {
  src: string;
  className?: string;
}

/**
 * Decorative, silent looping video. It only loads and plays while visible, and
 * never for visitors who prefer reduced motion. Until the first frame is ready
 * it is transparent, so whatever is rendered behind it acts as the poster.
 */
export default function ProjectVideo({ src, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Autoplay can be blocked (e.g. low power mode); the image stays visible.
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      className={className}
    />
  );
}
