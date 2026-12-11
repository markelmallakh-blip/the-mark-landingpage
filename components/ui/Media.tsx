"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { Photo, Video } from "@/lib/media";

/**
 * Muted, looping background film. With reduced motion on it stays on its
 * poster frame — the picture still carries the section, nothing moves.
 */
export function BackgroundVideo({
  video,
  className = "",
}: {
  video: Video;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.pause();
      return;
    }
    /* Only play while on screen — saves battery and bandwidth. */
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      className={`absolute inset-0 size-full object-cover ${className}`}
      src={video.src}
      poster={video.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
    />
  );
}

/** A plain photograph that fills its box. */
export function Photo({
  photo,
  className = "",
  priority = false,
}: {
  photo: Photo;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      alt={photo.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`size-full object-cover ${className}`}
    />
  );
}

/**
 * One frame of the studio's own film, shown as a still photograph — real
 * pictures of Mark at work instead of stock strangers. The file is the hero's,
 * so it is already in the browser's cache by the time these scroll into view.
 */
export function VideoStill({
  src,
  at,
  label,
  position = "center",
  className = "",
}: {
  src: string;
  /** Seconds into the film. */
  at: number;
  label: string;
  position?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seek = () => {
      el.currentTime = at;
    };
    if (el.readyState >= 1) seek();
    else el.addEventListener("loadedmetadata", seek, { once: true });
    return () => el.removeEventListener("loadedmetadata", seek);
  }, [at]);

  return (
    <video
      ref={ref}
      className={`size-full object-cover ${className}`}
      style={{ objectPosition: position }}
      src={`${src}#t=${at}`}
      muted
      playsInline
      preload="auto"
      role="img"
      aria-label={label}
    />
  );
}
