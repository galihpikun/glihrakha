"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
  Maximize2,
} from "lucide-react";
import { PixelFilm } from "@/components/retro/PixelIcons";

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export default function VideoPreview({
  title,
  creator,
  badge = "MEDIA PREVIEW",
  description,
  videoSrc,
  isOpen = true,
  onClose,
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);

  useEffect(() => {
    if (!isOpen && videoRef.current) {
      videoRef.current.pause();
    }
  }, [isOpen]);

  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
      }
    };
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (hasEnded) {
      videoRef.current.currentTime = 0;
      setHasEnded(false);
    }
    if (isPlaying) {
      videoRef.current.pause();
    } else {
      videoRef.current
        .play()
        .then(() => setHasEnded(false))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleReplay = () => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    setHasEnded(false);
    videoRef.current.play().catch(() => setIsPlaying(false));
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeekChange = (e) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleSeekStart = () => setIsSeeking(true);

  const handleSeekEnd = (e) => {
    const target = parseFloat(e.target.value);
    setIsSeeking(false);
    if (videoRef.current) {
      videoRef.current.currentTime = target;
    }
  };

  const handleFullscreen = () => {
    if (!videoRef.current) return;
    if (videoRef.current.requestFullscreen) {
      videoRef.current.requestFullscreen();
    } else if (videoRef.current.webkitRequestFullscreen) {
      videoRef.current.webkitRequestFullscreen();
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      data-win-accent="cyan"
      className="retro-window retro-window-lg flex flex-col overflow-hidden text-foreground"
    >
      {/* Retro Title Bar */}
      <div className="retro-titlebar px-2.5 py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <PixelFilm className="w-3.5 h-3.5" />
          <span className="font-pixel text-[10px] tracking-wide truncate">
            {badge}
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            type="button"
            className="retro-win-ctrl retro-win-ctrl-close retro-focus"
            aria-label="Close preview"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Video Screen */}
      <div className="p-2.5 bg-[var(--surface-sunken)] border-b-2 border-[var(--border)] flex flex-col gap-2">
        <div className="relative aspect-video w-full bg-black border-2 border-[var(--border)] overflow-hidden select-none">
          <video
            ref={videoRef}
            src={videoSrc}
            playsInline
            preload="metadata"
            className="w-full h-full object-cover cursor-pointer"
            onClick={togglePlay}
            onPlay={() => {
              setIsPlaying(true);
              setHasEnded(false);
            }}
            onPause={() => setIsPlaying(false)}
            onTimeUpdate={() => {
              if (!isSeeking && videoRef.current) {
                setCurrentTime(videoRef.current.currentTime);
              }
            }}
            onLoadedMetadata={() => {
              if (videoRef.current) {
                setDuration(videoRef.current.duration || 0);
              }
            }}
            onEnded={() => {
              setIsPlaying(false);
              setHasEnded(true);
            }}
          />

          {(!isPlaying || hasEnded) && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (hasEnded) handleReplay();
                  else togglePlay();
                }}
                type="button"
                className="pointer-events-auto retro-btn retro-btn-primary w-12 h-12 p-0 retro-focus"
                aria-label={hasEnded ? "Replay video" : "Play video"}
              >
                {hasEnded ? (
                  <RotateCcw className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                )}
              </button>
            </div>
          )}
        </div>

        {/* Classic Controls Bar below video */}
        <div className="flex flex-col gap-1.5">
          <input
            type="range"
            min={0}
            max={duration || 100}
            step={0.1}
            value={currentTime}
            onChange={handleSeekChange}
            onMouseDown={handleSeekStart}
            onMouseUp={handleSeekEnd}
            onTouchStart={handleSeekStart}
            onTouchEnd={handleSeekEnd}
            className="retro-slider w-full"
            style={{
              background: `linear-gradient(to right, var(--accent-fill) 0%, var(--accent-fill) ${progressPercent}%, var(--card) ${progressPercent}%, var(--card) 100%)`,
            }}
            aria-label="Video progress slider"
          />

          <div className="flex items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-1.5">
              <button
                onClick={togglePlay}
                type="button"
                className="retro-btn w-8 h-8 p-0 retro-focus"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                )}
              </button>

              <button
                onClick={toggleMute}
                type="button"
                className="retro-btn w-8 h-8 p-0 retro-focus"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-[var(--destructive)]" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <span className="text-[11px] text-foreground ml-1">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>

            <button
              onClick={handleFullscreen}
              type="button"
              className="retro-btn w-8 h-8 p-0 retro-focus"
              aria-label="Toggle fullscreen"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="p-3.5 flex flex-col gap-1">
        <h4 className="font-display text-lg font-bold text-foreground leading-snug">
          {title}
        </h4>
        {creator && (
          <p className="font-mono text-xs text-[var(--accent)] font-semibold">
            {creator}
          </p>
        )}
        {description && (
          <p className="text-xs text-muted-foreground leading-relaxed pt-2 border-t-2 border-dashed border-[var(--border-soft)] mt-1">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
