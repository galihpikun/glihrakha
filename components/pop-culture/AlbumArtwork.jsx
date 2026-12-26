"use client";

import Image from "next/image";

export default function AlbumArtwork({ artwork, isPlaying, alt = "Album Artwork" }) {
  return (
    <div className="relative flex items-center justify-center shrink-0">
      <div
        className="relative w-24 h-24 sm:w-26 sm:h-26 rounded-full overflow-hidden p-1.5 bg-[#1c163a] border-2 border-[var(--border)] shadow-[2px_2px_0_var(--bevel-deep)] flex items-center justify-center"
        style={{
          animation: "spin 12s linear infinite",
          animationPlayState: isPlaying ? "running" : "paused",
        }}
      >
        {/* Subtle grooved vinyl rings */}
        <div className="absolute inset-1 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute inset-3 rounded-full border border-white/10 pointer-events-none" />

        {/* Artwork Image */}
        <div className="relative w-full h-full rounded-full overflow-hidden border border-white/20">
          <Image
            src={artwork}
            alt={alt}
            width={96}
            height={96}
            sizes="96px"
            className="w-full h-full object-cover select-none pointer-events-none"
          />
        </div>

        {/* Center Vinyl Spindle */}
        <div className="absolute w-6 h-6 rounded-full bg-[var(--card)] border-2 border-[var(--border)] z-10 flex items-center justify-center pointer-events-none">
          <div className="w-2 h-2 rounded-full bg-[var(--accent)] border border-[var(--border)]" />
        </div>
      </div>
    </div>
  );
}
