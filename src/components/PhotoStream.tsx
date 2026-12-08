"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Photo } from "@/lib/projects";

// Every photo of a job, big, with a full-screen viewer (click, arrow keys, Esc, swipe).
export function PhotoStream({ photos, video, poster }: { photos: Photo[]; video?: string; poster?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [touchX, setTouchX] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {video && (
          <figure className="sm:col-span-2">
            <video
              src={video}
              poster={poster}
              controls
              muted
              playsInline
              preload="metadata"
              // Shown whole in its own shape: phone videos are tall, and a wide crop would show only a thin band.
              className="max-h-[80vh] w-full bg-ink object-contain"
            />
            <figcaption className="mt-2 text-sm text-muted">Walking the finished job</figcaption>
          </figure>
        )}
        {photos.map((p, i) => {
          const wide = i % 3 === 0;
          return (
            <figure key={p.src} className={wide ? "sm:col-span-2" : ""}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden bg-ink"
                aria-label={`View larger: ${p.caption ?? p.alt}`}
              >
                <div className={`relative ${wide ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
                  <Image
                    src={p.src}
                    alt={p.alt}
                    fill
                    sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 1024px) 380px, 50vw"}
                    className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
              {p.caption && <figcaption className="mt-2 text-sm text-muted">{p.caption}</figcaption>}
            </figure>
          );
        })}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex flex-col bg-black/95"
          onClick={close}
          onTouchStart={(e) => setTouchX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX === null) return;
            const dx = e.changedTouches[0].clientX - touchX;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            setTouchX(null);
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-sm text-steel">
            <span>
              {open + 1} / {photos.length}
            </span>
            <button type="button" onClick={close} className="min-h-11 px-3 text-paper" aria-label="Close">
              Close ✕
            </button>
          </div>
          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" className="object-contain" />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-paper hover:bg-black/80"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-black/50 text-2xl text-paper hover:bg-black/80"
                >
                  ›
                </button>
              </>
            )}
          </div>
          <p className="px-5 py-4 text-center text-paper" onClick={(e) => e.stopPropagation()}>
            {photos[open].caption ?? ""}
          </p>
        </div>
      )}
    </>
  );
}
