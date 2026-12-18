"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import GameIntro from "./GameIntro";
import BattleScreen from "./BattleScreen";
import GameResult from "./GameResult";
import { INITIAL_PLAYER } from "./gameData";
import { PixelTerminal } from "@/components/retro/PixelIcons";

export default function VibeGameWindow({ isOpen, onClose }) {
  const [stage, setStage] = useState("intro");
  const [resultData, setResultData] = useState(null);
  const [battleKey, setBattleKey] = useState(0);
  const windowRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    windowRef.current?.focus();

    const handleTabTrap = (e) => {
      if (e.key !== "Tab" || !windowRef.current) return;
      const focusable = windowRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleTabTrap);
    return () => document.removeEventListener("keydown", handleTabTrap);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape" && stage !== "battle") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, stage, onClose]);

  const handleStart = useCallback(() => setStage("battle"), []);

  const handleVictory = useCallback((turns, hp, mp) => {
    setResultData({ turns, hp, mp });
    setStage("victory");
  }, []);

  const handleDefeat = useCallback((turns) => {
    setResultData({ turns, hp: 0, mp: 0 });
    setStage("defeat");
  }, []);

  const handleRestart = useCallback(() => {
    setBattleKey((k) => k + 1);
    setResultData(null);
    setStage("battle");
  }, []);

  const stageAccent = {
    intro: "lavender",
    battle: "mint",
    victory: "yellow",
    defeat: "pink",
  }[stage];

  const stageLabel = {
    intro: "STANDBY",
    battle: "ACTIVE",
    victory: "VICTORY",
    defeat: "DEFEAT",
  }[stage];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Vibe Battle Terminal"
    >
      <div
        ref={windowRef}
        tabIndex={-1}
        data-win-accent={stageAccent}
        onClick={(e) => e.stopPropagation()}
        className="dark relative w-full max-w-[700px] max-h-[88vh] bg-[#0d1024] text-[#f3f1ff] border-2 border-[#05060f] shadow-[inset_2px_2px_0_rgba(176,186,255,0.28),inset_-2px_-2px_0_rgba(4,5,14,0.6),6px_6px_0_#05060f] rounded-[2px] flex flex-col overflow-hidden outline-none"
      >
        {/* Classic Retro Title Bar */}
        <div className="retro-titlebar flex items-center justify-between gap-2 px-3 py-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <PixelTerminal className="w-4 h-4" />
            <span className="font-pixel text-[10px] sm:text-xs tracking-wide truncate">
              VIBE.EXE // BATTLE TERMINAL
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="font-pixel text-[9px] px-1.5 py-0.5 border border-[var(--border)] bg-[#0d1024] text-[#3cf0d5]">
              {stageLabel}
            </span>
            <button
              onClick={onClose}
              type="button"
              className="retro-win-ctrl retro-win-ctrl-close retro-focus"
              aria-label="Close terminal"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {stage === "intro" && <GameIntro onStart={handleStart} />}

          {stage === "battle" && (
            <BattleScreen
              key={battleKey}
              onVictory={handleVictory}
              onDefeat={handleDefeat}
              onClose={onClose}
            />
          )}

          {(stage === "victory" || stage === "defeat") && resultData && (
            <GameResult
              isVictory={stage === "victory"}
              turns={resultData.turns}
              playerHp={resultData.hp}
              maxHp={INITIAL_PLAYER.maxHp}
              playerMp={resultData.mp}
              maxMp={INITIAL_PLAYER.maxMp}
              onRestart={handleRestart}
              onClose={onClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}
