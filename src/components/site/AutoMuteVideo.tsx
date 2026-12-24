"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const UNMUTE_EVENT = "clinic-video-unmuted";

interface AutoMuteVideoProps {
  src: string;
  poster?: string;
  className?: string;
  containerClassName?: string;
}

export function AutoMuteVideo({
  src,
  poster,
  className,
  containerClassName,
}: AutoMuteVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    function handleOtherUnmuted(event: Event) {
      const video = videoRef.current;
      if (!video) return;
      const sourceVideo = (event as CustomEvent<HTMLVideoElement>).detail;
      if (sourceVideo !== video && !video.muted) {
        video.muted = true;
        setMuted(true);
      }
    }

    window.addEventListener(UNMUTE_EVENT, handleOtherUnmuted);
    return () => window.removeEventListener(UNMUTE_EVENT, handleOtherUnmuted);
  }, []);

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setMuted(nextMuted);

    if (!nextMuted) {
      // Mute every other video on the page so only one plays audio at a time.
      window.dispatchEvent(
        new CustomEvent<HTMLVideoElement>(UNMUTE_EVENT, { detail: video })
      );
    }

    if (video.paused) {
      void video.play().catch(() => undefined);
    }
  }

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={muted ? "Unmute video" : "Mute video"}
      aria-pressed={!muted}
      className={
        containerClassName ??
        "group relative block w-full cursor-pointer overflow-hidden rounded-3xl border border-border/80 bg-black text-left shadow-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      }
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={className}
      >
        Your browser does not support the video tag.
      </video>

      <span
        aria-hidden
        className="pointer-events-none absolute bottom-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-transform group-hover:scale-105"
      >
        {muted ? (
          <VolumeX className="size-4" />
        ) : (
          <Volume2 className="size-4" />
        )}
      </span>
    </button>
  );
}
