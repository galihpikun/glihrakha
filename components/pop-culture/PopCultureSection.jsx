"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Play } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { moviesData, albumsData, animeGamesData } from "./popCultureData";
import { RetroWindow } from "@/components/retro/RetroUI";
import {
  PixelFilm,
  PixelDisc,
  PixelGamepad,
} from "@/components/retro/PixelIcons";

const VideoPreview = dynamic(() => import("./VideoPreview"), { ssr: false });
const MusicPlayer = dynamic(() => import("./MusicPlayer"), { ssr: false });

export default function PopCultureSection() {
  const [activePopover, setActivePopover] = useState(null);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* 1. Favorite Movies */}
      <RetroWindow
        accent="peach"
        title="MOVIES"
        icon={<PixelFilm className="w-3 h-3" />}
        titleRight={<span className="font-pixel text-[8px]">CINEMA</span>}
        compactTitle
        showMinMax={false}
        showControls={false}
        bodyClassName="p-3"
      >
        <ul className="text-xs text-foreground space-y-1 font-mono">
          {moviesData.map((movie) => {
            const isOpen = activePopover === movie.id;
            return (
              <li key={movie.id}>
                <Popover
                  open={isOpen}
                  onOpenChange={(open) =>
                    setActivePopover(open ? movie.id : null)
                  }
                >
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="w-full flex items-center justify-between gap-2 text-left group/item py-1.5 px-2 border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-sunken)] transition-colors retro-focus"
                      aria-label={`Open video preview for ${movie.label}`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-1.5 h-1.5 bg-[var(--accent)] border border-[var(--border)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">
                          {movie.label}
                        </span>
                      </span>
                      <Play
                        className="w-3 h-3 text-[var(--accent)] fill-current shrink-0 opacity-70 group-hover/item:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    side="top"
                    align="center"
                    sideOffset={8}
                    collisionPadding={16}
                    className="w-[calc(100vw-32px)] sm:w-[380px] p-0 bg-transparent border-0 shadow-none outline-none z-50"
                  >
                    <VideoPreview
                      title={movie.title}
                      creator={movie.creator}
                      badge={movie.badge}
                      description={movie.description}
                      videoSrc={movie.videoSrc}
                      isOpen={isOpen}
                      onClose={() => setActivePopover(null)}
                    />
                  </PopoverContent>
                </Popover>
              </li>
            );
          })}
        </ul>
      </RetroWindow>

      {/* 2. Favorite Albums */}
      <RetroWindow
        accent="pink"
        title="ALBUMS"
        icon={<PixelDisc className="w-3 h-3" />}
        titleRight={<span className="font-pixel text-[8px]">AUDIO</span>}
        compactTitle
        showMinMax={false}
        showControls={false}
        bodyClassName="p-3"
      >
        <ul className="text-xs text-foreground space-y-1 font-mono">
          {albumsData.map((album, idx) => {
            const isOpen = activePopover === album.id;
            return (
              <li key={album.id}>
                <Popover
                  open={isOpen}
                  onOpenChange={(open) =>
                    setActivePopover(open ? album.id : null)
                  }
                >
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="w-full flex items-center justify-between gap-2 text-left group/item py-1.5 px-2 border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-sunken)] transition-colors retro-focus"
                      aria-label={`Open music player for ${album.label}`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-1.5 h-1.5 bg-[var(--accent)] border border-[var(--border)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">
                          {album.label}
                        </span>
                      </span>
                      <Play
                        className="w-3 h-3 text-[var(--accent)] fill-current shrink-0 opacity-70 group-hover/item:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    side="top"
                    align="center"
                    sideOffset={8}
                    collisionPadding={16}
                    className="w-[calc(100vw-32px)] sm:w-[380px] p-0 bg-transparent border-0 shadow-none outline-none z-50"
                  >
                    <MusicPlayer
                      initialTrackIndex={idx}
                      isOpen={isOpen}
                      onClose={() => setActivePopover(null)}
                    />
                  </PopoverContent>
                </Popover>
              </li>
            );
          })}
        </ul>
      </RetroWindow>

      {/* 3. Favorite Anime & Games */}
      <RetroWindow
        accent="mint"
        title="ANIME & GAMES"
        icon={<PixelGamepad className="w-3 h-3" />}
        titleRight={<span className="font-pixel text-[8px]">PLAY</span>}
        compactTitle
        showMinMax={false}
        showControls={false}
        bodyClassName="p-3"
      >
        <ul className="text-xs text-foreground space-y-1 font-mono">
          {animeGamesData.map((item) => {
            const isOpen = activePopover === item.id;
            return (
              <li key={item.id}>
                <Popover
                  open={isOpen}
                  onOpenChange={(open) =>
                    setActivePopover(open ? item.id : null)
                  }
                >
                  <PopoverTrigger asChild>
                    <button
                      type="button"
                      className="w-full flex items-center justify-between gap-2 text-left group/item py-1.5 px-2 border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-sunken)] transition-colors retro-focus"
                      aria-label={`Open video preview for ${item.label}`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span
                          className="w-1.5 h-1.5 bg-[var(--accent)] border border-[var(--border)] shrink-0"
                          aria-hidden="true"
                        />
                        <span className="truncate font-medium">
                          {item.label}
                        </span>
                      </span>
                      <Play
                        className="w-3 h-3 text-[var(--accent)] fill-current shrink-0 opacity-70 group-hover/item:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </PopoverTrigger>

                  <PopoverContent
                    side="top"
                    align="center"
                    sideOffset={8}
                    collisionPadding={16}
                    className="w-[calc(100vw-32px)] sm:w-[380px] p-0 bg-transparent border-0 shadow-none outline-none z-50"
                  >
                    <VideoPreview
                      title={item.title}
                      creator={item.creator}
                      badge={item.badge}
                      description={item.description}
                      videoSrc={item.videoSrc}
                      isOpen={isOpen}
                      onClose={() => setActivePopover(null)}
                    />
                  </PopoverContent>
                </Popover>
              </li>
            );
          })}
        </ul>
      </RetroWindow>
    </div>
  );
}
