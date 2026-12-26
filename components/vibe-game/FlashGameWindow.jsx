"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  X,
  Maximize2,
  Minimize2,
  RotateCcw,
  Volume2,
  VolumeX,
  AlertCircle,
} from "lucide-react";
import { PixelGamepad } from "@/components/retro/PixelIcons";

const RUFFLE_CDN = "https://unpkg.com/@ruffle-rs/ruffle";
const SWF_URL = "/games/papashotdoggeria_v2.swf";

// Singleton loader so Ruffle is fetched only once across re-opens.
let rufflePromise = null;

function loadRuffleScript() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Browser environment required"));
  }
  if (window.RufflePlayer?.newest) {
    return Promise.resolve(window.RufflePlayer.newest());
  }
  if (rufflePromise) {
    return rufflePromise;
  }

  rufflePromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${RUFFLE_CDN}"]`);
    if (existing) {
      existing.addEventListener("load", () => {
        if (window.RufflePlayer?.newest) resolve(window.RufflePlayer.newest());
        else reject(new Error("Ruffle failed to initialize."));
      });
      existing.addEventListener("error", () => {
        rufflePromise = null;
        reject(new Error("Failed to load Ruffle emulator."));
      });
      return;
    }

    const script = document.createElement("script");
    script.src = RUFFLE_CDN;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = () => {
      if (window.RufflePlayer?.newest) {
        resolve(window.RufflePlayer.newest());
      } else {
        rufflePromise = null;
        reject(new Error("Ruffle failed to initialize."));
      }
    };
    script.onerror = () => {
      rufflePromise = null;
      script.remove();
      reject(new Error("Unable to load Ruffle emulator from CDN."));
    };
    document.head.appendChild(script);
  });

  return rufflePromise;
}

export default function FlashGameWindow({ isOpen, onClose }) {
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "error"
  const [errorMsg, setErrorMsg] = useState("");
  const [quality, setQuality] = useState("high"); // "high" | "medium" | "low"
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [instanceKey, setInstanceKey] = useState(0);

  const windowRef = useRef(null);
  const stageRef = useRef(null);
  const playerRef = useRef(null);
  const qualityRef = useRef(quality);
  const mutedRef = useRef(isMuted);

  useEffect(() => {
    qualityRef.current = quality;
  }, [quality]);

  useEffect(() => {
    mutedRef.current = isMuted;
  }, [isMuted]);

  // Body scroll lock
  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Escape to close (ignore when browser fullscreen handles Escape first)
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  // Track fullscreen state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  // Mount / destroy Ruffle player cleanly
  useEffect(() => {
    if (!isOpen) return undefined;

    let cancelled = false;
    const container = stageRef.current;

    const cleanupPlayer = () => {
      if (playerRef.current) {
        try {
          playerRef.current.pause?.();
          playerRef.current.remove();
        } catch {}
        playerRef.current = null;
      }
      if (container) {
        container.innerHTML = "";
      }
    };

    const init = async () => {
      setStatus("loading");
      setErrorMsg("");
      cleanupPlayer();

      try {
        const ruffle = await loadRuffleScript();
        if (cancelled || !container) return;

        const player = ruffle.createPlayer();
        player.style.width = "100%";
        player.style.height = "100%";
        player.style.display = "block";
        container.appendChild(player);
        playerRef.current = player;

        await player.load({
          url: SWF_URL,
          autoplay: "on",
          unmuteOverlay: "hidden",
          backgroundColor: "#0d1024",
          letterbox: "on",
          scale: "showAll",
          quality: qualityRef.current,
          allowScriptAccess: false,
          openUrlMode: "confirm",
          maxExecutionDuration: 15,
          preloader: true,
        });

        if (cancelled) {
          cleanupPlayer();
          return;
        }

        if (mutedRef.current && "volume" in player) {
          player.volume = 0;
        }

        setStatus("ready");
      } catch (err) {
        if (cancelled) return;
        cleanupPlayer();
        setErrorMsg(
          err?.message ||
            "Could not start Flash emulator. Check your internet connection."
        );
        setStatus("error");
      }
    };

    init();

    return () => {
      cancelled = true;
      cleanupPlayer();
    };
  }, [isOpen, instanceKey]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (playerRef.current && "volume" in playerRef.current) {
        playerRef.current.volume = next ? 0 : 1;
      }
      return next;
    });
  }, []);

  const handleCycleQuality = useCallback(() => {
    const order = ["high", "medium", "low"];
    setQuality((prev) => {
      const next = order[(order.indexOf(prev) + 1) % order.length];
      setInstanceKey((k) => k + 1);
      return next;
    });
  }, []);

  const handleRestart = useCallback(() => {
    setInstanceKey((k) => k + 1);
  }, []);

  const handleToggleFullscreen = useCallback(() => {
    const el = stageRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  if (!isOpen) return null;

  const badgeLabel =
    status === "ready" ? "RUNNING" : status === "error" ? "ERROR" : "LOADING";
  const badgeAccent =
    status === "ready" ? "mint" : status === "error" ? "pink" : "yellow";

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/75 flex items-center justify-center p-2 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Papa's Hot Doggeria Flash Game"
    >
      <div
        ref={windowRef}
        tabIndex={-1}
        data-win-accent="peach"
        onClick={(e) => e.stopPropagation()}
        className="retro-window retro-window-lg w-full max-w-[760px] max-h-[94vh] flex flex-col overflow-hidden bg-[var(--card)] text-foreground outline-none"
      >
        {/* Classic Retro Title Bar */}
        <div className="retro-titlebar flex items-center justify-between gap-2 px-2.5 sm:px-3 py-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PixelGamepad className="w-4 h-4" />
            <span className="font-pixel text-[10px] sm:text-xs tracking-wide truncate">
              PAPAS_HOTDOGGERIA.SWF
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span
              data-win-accent={badgeAccent}
              className="hidden sm:inline-flex font-pixel text-[8px] px-1.5 py-0.5 border border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)]"
            >
              {badgeLabel}
            </span>
            <span className="retro-win-ctrl hidden sm:inline-flex" aria-hidden="true">
              <span className="block w-2 h-[2px] bg-current translate-y-[3px]" />
            </span>
            <span className="retro-win-ctrl hidden sm:inline-flex" aria-hidden="true">
              <span className="block w-2 h-2 border-[1.5px] border-t-[2.5px] border-current" />
            </span>
            <button
              onClick={onClose}
              type="button"
              className="retro-win-ctrl retro-win-ctrl-close font-bold text-[10px] retro-focus"
              aria-label="Close game window"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 4:3 Ruffle Stage */}
        <div className="p-2 sm:p-2.5 bg-[var(--surface-sunken)] border-b-2 border-[var(--border)] flex-1 min-h-0 flex items-center justify-center">
          <div className="relative w-full aspect-[4/3] max-h-[68vh] bg-[#0d1024] border-2 border-[var(--border)] overflow-hidden">
            <div ref={stageRef} className="w-full h-full" />

            {status === "loading" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4 bg-[#0d1024] text-[#f3f1ff] text-center pointer-events-none">
                <PixelGamepad className="w-8 h-8 text-[#3cf0d5]" />
                <p className="font-pixel text-xs text-[#3cf0d5] tracking-wider">
                  LOADING FLASH EMULATOR...
                </p>
                <p className="font-mono text-[11px] text-[#b8bce0] max-w-xs">
                  Streaming Papa&apos;s Hot Doggeria (8.3 MB) via Ruffle. Cached after first play.
                </p>
              </div>
            )}

            {status === "error" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 bg-[#0d1024] text-[#f3f1ff] text-center">
                <AlertCircle className="w-8 h-8 text-[#ff8bd2]" aria-hidden="true" />
                <p className="font-pixel text-xs text-[#ff8bd2] tracking-wider">
                  EMULATOR LOAD FAILED
                </p>
                <p className="font-mono text-xs text-[#b8bce0] max-w-sm leading-relaxed">
                  {errorMsg}
                </p>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="retro-btn retro-btn-primary px-4 py-2 text-xs min-h-[40px] retro-focus"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Retro Controls Status Bar */}
        <div className="retro-statusbar px-2.5 sm:px-3 py-2 flex items-center justify-between gap-2 flex-wrap shrink-0">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleMute}
              className="retro-btn px-2 py-1 text-[10px] min-h-[32px] retro-focus"
              aria-label={isMuted ? "Unmute game audio" : "Mute game audio"}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[var(--destructive)]" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">{isMuted ? "MUTED" : "AUDIO"}</span>
            </button>

            <button
              type="button"
              onClick={handleCycleQuality}
              className="retro-btn px-2 py-1 text-[10px] min-h-[32px] retro-focus"
              title="Lower quality for better FPS on older devices (restarts game)"
            >
              <span className="font-pixel text-[8px]">
                QUAL: {quality.toUpperCase()}
              </span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="retro-btn px-2 py-1 text-[10px] min-h-[32px] retro-focus"
              aria-label="Restart game"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">RESTART</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline font-mono text-[10px] text-muted-foreground">
              RUFFLE WASM // MOUSE PLAY
            </span>
            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="retro-btn px-2 py-1 text-[10px] min-h-[32px] retro-focus"
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullscreen ? "EXIT" : "FULL"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
