import { useEffect, useRef, useState } from "react";
import { ImageIcon, Pause, Play, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = {
  type: "image" | "video";
  src?: string;
  poster?: string;
  alt: string;
  aspectRatio: string; // e.g. "16 / 9"
  priority?: boolean;
  caption?: string;
  placeholderLabel?: string;
  sizes?: string;
  className?: string;
  fill?: boolean;
  playbackControl?: boolean;
};

function canAutoplay() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !reduced && !conn?.saveData;
}

export function MediaSlot({ type, src, poster, alt, aspectRatio, priority, caption, placeholderLabel, sizes, className, fill, playbackControl }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  // An image can finish loading before hydration, when onLoad never fires.
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, [src]);

  useEffect(() => {
    const v = videoRef.current;
    if (type !== "video" || !v || !canAutoplay()) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !manuallyPaused.current) void v.play().catch(() => undefined);
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, [type, src]);

  const Icon = type === "video" ? PlayCircle : ImageIcon;

  return (
    <figure className={cn("w-full", className)}>
      <div
        className={fill ? "absolute inset-0 overflow-hidden" : "relative overflow-hidden rounded-3xl border bg-linear-to-br from-secondary via-card to-muted shadow-soft"}
        style={fill ? undefined : { aspectRatio }}
      >
        {!src ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted-foreground" role="img" aria-label={alt}>
            <div className="mesh-bg absolute inset-0 opacity-60" aria-hidden />
            <Icon className="relative size-10" aria-hidden />
            <span className="relative text-sm font-medium">
              {placeholderLabel ?? (type === "video" ? "Video coming soon" : "Image coming soon")}
            </span>
          </div>
        ) : type === "image" ? (
          <img
            ref={imgRef}
            src={src}
            alt={alt}
            sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={cn("absolute inset-0 size-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0")}
          />
        ) : (
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload="metadata"
            controls={false}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            aria-label={alt}
            className="absolute inset-0 size-full object-cover"
          />
        )}
        {type === "video" && src && playbackControl && (
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="absolute right-5 bottom-5 z-20 border-hero-foreground/40 bg-hero-surface text-hero-foreground hover:bg-hero-surface"
            aria-label={playing ? "Pause background video" : "Play background video"}
            title={playing ? "Pause background video" : "Play background video"}
            onClick={() => {
              const video = videoRef.current;
              if (!video) return;
              manuallyPaused.current = !video.paused;
              if (video.paused) void video.play().catch(() => undefined);
              else video.pause();
            }}
          >
            {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          </Button>
        )}
      </div>
      {caption && <figcaption className="mt-2 text-sm text-muted-foreground">{caption}</figcaption>}
    </figure>
  );
}
