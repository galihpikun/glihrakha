"use client";

import { TROPHY_ASCII, SKULL_ASCII } from "./gameData";
import { RotateCcw, X, Award, AlertTriangle } from "lucide-react";

export default function GameResult({
  isVictory,
  turns,
  playerHp,
  maxHp,
  playerMp,
  maxMp,
  onRestart,
  onClose,
}) {
  // Simple rank calculation
  let rank = "B";
  if (playerHp >= 100) rank = "S+";
  else if (playerHp >= 60) rank = "S";
  else if (playerHp >= 30) rank = "A";

  return (
    <div className="flex flex-col items-center justify-center p-5 sm:p-7 text-center font-mono gap-5 animate-in zoom-in-95 duration-300">
      {/* ASCII Art Emblem */}
      <pre className={`text-xs leading-none select-none ${isVictory ? "text-accent drop-shadow-[0_0_10px_rgba(22,196,127,0.6)]" : "text-rose-400"}`}>
        {isVictory ? TROPHY_ASCII : SKULL_ASCII}
      </pre>

      {/* Main Banner */}
      <div className="flex flex-col gap-1">
        <span className={`text-[11px] tracking-widest uppercase font-semibold ${isVictory ? "text-accent" : "text-rose-400"}`}>
          {isVictory ? "MISSION COMPLETE // THREAT ELIMINATED" : "SYSTEM OVERLOAD // ENGAGEMENT FAILED"}
        </span>
        <h2 className={`text-2xl sm:text-3xl font-black tracking-tight ${isVictory ? "text-white" : "text-rose-300"}`}>
          {isVictory ? "[ VICTORY ]" : "[ DEFEAT ]"}
        </h2>
        <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed mt-1">
          {isVictory
            ? "Outnumbered. Never outplayed. All three challengers were neutralized."
            : "Challengers broke through your circuits. Shake it off, recalibrate, and run it back."}
        </p>
      </div>

      {/* Statistics Box */}
      <div className="w-full max-w-md bg-slate-950/80 border border-slate-800 rounded-2xl p-4 text-xs font-mono space-y-2">
        <div className="flex justify-between items-center border-b border-slate-800/80 pb-2 text-slate-400">
          <span>COMBAT EVALUATION</span>
          <span className="text-accent flex items-center gap-1 font-semibold">
            {isVictory ? <Award className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
            {isVictory ? `RANK: ${rank}` : "STATUS: RETRY"}
          </span>
        </div>

        <div className="flex justify-between items-center text-slate-300 pt-1">
          <span className="text-slate-500">TURNS ELAPSED</span>
          <span className="font-bold text-white">{turns} TURNS</span>
        </div>

        <div className="flex justify-between items-center text-slate-300">
          <span className="text-slate-500">HP INTEGRITY</span>
          <span className={`font-bold ${playerHp > 0 ? "text-accent" : "text-rose-400"}`}>
            {playerHp} / {maxHp}
          </span>
        </div>

        <div className="flex justify-between items-center text-slate-300">
          <span className="text-slate-500">MP RESERVES</span>
          <span className="font-bold text-sky-400">
            {playerMp} / {maxMp}
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-md pt-2">
        <button
          onClick={onRestart}
          type="button"
          className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-accent text-slate-950 font-bold text-xs uppercase hover:bg-accent/90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(22,196,127,0.3)]">
          <RotateCcw className="w-4 h-4" />
          <span>{isVictory ? "RUN IT BACK" : "TRY AGAIN"}</span>
        </button>

        <button
          onClick={onClose}
          type="button"
          className="flex-1 min-w-[140px] py-3 px-4 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer text-xs font-semibold">
          <X className="w-4 h-4" />
          <span>CLOSE SESSION</span>
        </button>
      </div>
    </div>
  );
}
