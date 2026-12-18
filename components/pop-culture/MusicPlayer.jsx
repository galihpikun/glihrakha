"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
  AlertCircle,
} from "lucide-react";
import AlbumArtwork from "./AlbumArtwork";
import { albumsData } from "./popCultureData";
import { PixelDisc } from "@/components/retro/PixelIcons";

function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

export default function MusicPlayer({
  initialTrackIndex = 0,
  isOpen = true,
  onClose,
}) {
  const [trackIndex, setTrackIndex] = useState(initialTrackIndex);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isSeeking, setIsSeeking] = useState(false);

  const audioRef = useRef(null);
  const currentTrack = albumsData[trackIndex] || albumsData[0];

  useEffect(() => {
    if (!isOpen && audioRef.current) {
      audioRef.current.pause();
    }
  }, [isOpen]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const changeTrack = useCallback((newIndex, autoPlay = true) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setTrackIndex(newIndex);
    setCurrentTime(0);
    setDuration(0);
    setHasError(false);

    if (autoPlay) {
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play().catch(() => {
            setIsPlaying(false);
          });
        }
      }, 50);
    }
  }, []);

  const handleNext = () => {
    const nextIdx = (trackIndex + 1) % albumsData.length;
    changeTrack(nextIdx, isPlaying);
  };

  const handlePrev = () => {
    const prevIdx = (trackIndex - 1 + albumsData.length) % albumsData.length;
    changeTrack(prevIdx, isPlaying);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current
        .play()
        .then(() => setHasError(false))
        .catch(() => setHasError(true));
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    const nextMuted = !isMuted;
    audioRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleSeekChange = (e) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleSeekStart = () => setIsSeeking(true);

  const handleSeekEnd = (e) => {
    const targetTime = parseFloat(e.target.value);
    setIsSeeking(false);
    if (audioRef.current) {
      audioRef.current.currentTime = targetTime;
    }
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      data-win-accent="pink"
      className="retro-window retro-window-lg flex flex-col overflow-hidden text-foreground"
    >
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={currentTrack.audioSrc}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={() => {
          if (!isSeeking && audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration || 0);
          }
        }}
        onEnded={handleNext}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      {/* Retro Title Bar with real Close Button */}
      <div className="retro-titlebar px-2.5 py-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <PixelDisc className="w-3.5 h-3.5" />
          <span className="font-pixel text-[10px] tracking-wide truncate">
            AUDIO_PLAYER.EXE
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-pixel text-[9px]">
            0{trackIndex + 1}/0{albumsData.length}
          </span>
          {onClose && (
            <button
              onClick={onClose}
              type="button"
              className="retro-win-ctrl retro-win-ctrl-close retro-focus"
              aria-label="Close music player"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Player Body */}
      <div className="p-4 flex flex-col gap-4">
        <div className="retro-inset p-3 flex items-center gap-3.5">
          <AlbumArtwork
            artwork={currentTrack.artwork}
            isPlaying={isPlaying}
            alt={currentTrack.albumName}
          />

          <div className="flex flex-col flex-1 min-w-0">
            <span className="font-pixel text-[9px] text-[var(--accent)] tracking-wider mb-1">
              {currentTrack.badge}
            </span>

            <h4
              className="font-display text-lg font-bold text-foreground truncate leading-snug"
              title={currentTrack.trackTitle}
            >
              {currentTrack.trackTitle}
            </h4>

            <p
              className="text-xs font-semibold text-foreground truncate"
              title={currentTrack.artist}
            >
              {currentTrack.artist}
            </p>

            <p
              className="text-[11px] font-mono text-muted-foreground truncate mt-0.5"
              title={currentTrack.albumName}
            >
              {currentTrack.albumName}
            </p>
          </div>
        </div>

        {hasError && (
          <div className="flex items-center gap-2 p-2 border-2 border-[var(--destructive)] bg-[var(--destructive)]/10 text-foreground text-xs font-mono">
            <AlertCircle
              className="w-3.5 h-3.5 text-[var(--destructive)] shrink-0"
              aria-hidden="true"
            />
            <span>Unable to play track file. Check browser policy.</span>
          </div>
        )}

        {/* Seek Bar */}
        <div className="flex flex-col gap-1">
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
              background: `linear-gradient(to right, var(--accent-fill) 0%, var(--accent-fill) ${progressPercent}%, var(--surface-sunken) ${progressPercent}%, var(--surface-sunken) 100%)`,
            }}
            aria-label="Audio progress slider"
          />
          <div className="flex justify-between items-center font-mono text-[10px] text-muted-foreground">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={toggleMute}
            type="button"
            className="retro-btn w-9 h-9 p-0 retro-focus"
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[var(--destructive)]" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              type="button"
              className="retro-btn w-9 h-9 p-0 retro-focus"
              aria-label="Previous track"
            >
              <SkipBack className="w-4 h-4 fill-current" aria-hidden="true" />
            </button>

            <button
              onClick={togglePlay}
              type="button"
              className="retro-btn retro-btn-primary w-11 h-11 p-0 retro-focus"
              aria-label={isPlaying ? "Pause track" : "Play track"}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
              )}
            </button>

            <button
              onClick={handleNext}
              type="button"
              className="retro-btn w-9 h-9 p-0 retro-focus"
              aria-label="Next track"
            >
              <SkipForward className="w-4 h-4 fill-current" aria-hidden="true" />
            </button>
          </div>

          <span className="retro-tag px-2 py-1 font-pixel text-[8px]">
            LOOP 2/2
          </span>
        </div>
      </div>
    </div>
  );
}
