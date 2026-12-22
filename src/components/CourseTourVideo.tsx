"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * Short silent tour of the course. It plays by itself, muted and looped, only while it is on
 * screen. With preload="none" only the poster loads before that; phones get the 854x480 file
 * (about 1 MB) through <source media>. With "reduce motion" turned on it never starts by
 * itself: the poster stays up with a play button.
 * The markup never carries the autoplay attribute, so nothing plays before this check runs.
 * With startAt, the title card at the start of the file is skipped: the sources carry a #t=
 * media fragment (the browser starts there and never shows the card), and the loop jumps back
 * to startAt instead of 0.
 */
export function CourseTourVideo({
  src,
  mobileSrc,
  poster,
  caption,
  width,
  height,
  label,
  startAt = 0,
}: {
  src: string;
  /** Lighter file used on screens up to 767 px wide. */
  mobileSrc?: string;
  poster: string;
  caption: string;
  width: number;
  height: number;
  /** Accessible name, e.g. "Rocket Spanish course tour". */
  label: string;
  /** Second to start (and loop back to) instead of 0. */
  startAt?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showControls, setShowControls] = useState(false);
  const [startedByUser, setStartedByUser] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    // On the server, assume the common case so the play button does not flash for most
    // visitors. Playback itself only ever starts in the effect below, after this check.
    () => false,
  );
  const autoPlays = !reducedMotion;

  // Autoplay only while visible, and pause when scrolled away.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlays || startedByUser) {
      return;
    }

    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // The browser refused autoplay (e.g. data saver). The poster stays up.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [autoPlays, startedByUser]);

  function startByUser() {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    setStartedByUser(true);
    setShowControls(true);
    video.muted = true;
    video.play().catch(() => {});
  }

  const showPlayButton = !autoPlays && !startedByUser;
  const skipsIntro = startAt > 0;
  const fragment = skipsIntro ? `#t=${startAt}` : "";

  // Fallback for a browser that ignores the #t= fragment.
  function skipIntro() {
    const video = videoRef.current;
    if (video && skipsIntro && video.currentTime < startAt) {
      video.currentTime = startAt;
    }
  }

  function loopFromStart() {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    video.currentTime = startAt;
    video.play().catch(() => {});
  }

  return (
    <figure className="mx-auto w-full max-w-[960px]">
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900 shadow-lg shadow-slate-900/10">
        <video
          ref={videoRef}
          className="block aspect-video h-auto w-full"
          width={width}
          height={height}
          poster={poster}
          muted
          // The native loop would go back to 0 and show the title card again.
          loop={!skipsIntro}
          onEnded={skipsIntro ? loopFromStart : undefined}
          onLoadedMetadata={skipIntro}
          playsInline
          // Nothing but the poster loads until the video is on screen and play() is called.
          preload="none"
          disablePictureInPicture
          controls={showControls}
          controlsList="nodownload noplaybackrate noremoteplayback"
          aria-label={label}
          onClick={() => {
            // First click shows the native controls. From then on the visitor is in charge:
            // scrolling no longer pauses or resumes the video.
            if (!showControls && !showPlayButton) {
              setShowControls(true);
              setStartedByUser(true);
            }
          }}
        >
          {mobileSrc ? (
            <source src={`${mobileSrc}${fragment}`} type="video/mp4" media="(max-width: 767px)" />
          ) : null}
          <source src={`${src}${fragment}`} type="video/mp4" />
        </video>
        {showPlayButton ? (
          <button
            type="button"
            onClick={startByUser}
            aria-label={`Play the ${label} video (no sound)`}
            className="absolute inset-0 grid place-items-center bg-slate-950/20 hover:bg-slate-950/30"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-teal-700 text-white shadow-lg ring-4 ring-white/80">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="ml-1 h-7 w-7 fill-current">
                <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
              </svg>
            </span>
          </button>
        ) : null}
      </div>
      <figcaption className="mt-3 text-center text-xs leading-5 text-slate-600">{caption}</figcaption>
    </figure>
  );
}
