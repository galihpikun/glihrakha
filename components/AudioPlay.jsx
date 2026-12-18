"use client";

import { useState, useRef } from "react";
import { Play, Pause } from "lucide-react";

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/audio/lights.mp3");
      audioRef.current.loop = true;
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.log("Audio play blocked by browser policy:", err);
          setIsPlaying(false);
        });
    }
  };

  return (
    <button
      onClick={togglePlay}
      type="button"
      aria-label={
        isPlaying ? "Pause soundtrack 'Lights'" : "Play soundtrack 'Lights'"
      }
      className="retro-btn px-3 py-1.5 text-xs min-h-[36px] retro-focus"
    >
      <span
        className={`w-5 h-5 border-2 border-[var(--border)] flex items-center justify-center ${
          isPlaying
            ? "bg-[var(--accent-fill)] text-[var(--accent-foreground)]"
            : "bg-[var(--card)] text-foreground"
        }`}
      >
        {isPlaying ? (
          <Pause className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
        ) : (
          <Play className="w-2.5 h-2.5 fill-current ml-0.5" aria-hidden="true" />
        )}
      </span>

      <span className="font-mono text-xs">Lights.mp3</span>

      {isPlaying && (
        <span className="flex items-end gap-0.5 h-3 ml-0.5" aria-hidden="true">
          <span className="w-1 bg-[var(--accent)] h-2" />
          <span className="w-1 bg-[var(--accent)] h-3" />
          <span className="w-1 bg-[var(--accent)] h-1.5" />
        </span>
      )}
    </button>
  );
}
