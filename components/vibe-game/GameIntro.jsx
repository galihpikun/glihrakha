"use client";

import { useState } from "react";
import { CAR_ASCII } from "./gameData";
import { Play, HelpCircle } from "lucide-react";

export default function GameIntro({ onStart }) {
  const [inputVal, setInputVal] = useState("");
  const [systemMessage, setSystemMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = inputVal.trim().toLowerCase();
    if (clean === "yes" || clean === "y" || clean === "start") {
      onStart();
    } else if (clean === "help") {
      setSystemMessage(
        "GUIDE: Fight 3 opponents turn-by-turn. Use Attack, Evade, Overdrive, Quick Circuit, and Vibe Shift. Type 'yes' to begin."
      );
    } else if (clean === "no") {
      setSystemMessage("STANDBY MODE ENGAGED. Type 'yes' when you are ready to engage.");
    } else {
      setSystemMessage(`UNRECOGNIZED INPUT: "${clean}". Type "yes" to begin.`);
    }
    setInputVal("");
  };

  return (
    <div className="flex flex-col gap-4 p-4 sm:p-6 text-slate-200 font-mono text-xs sm:text-sm animate-in fade-in duration-300">
      {/* ASCII Sports Car Art */}
      <div className="flex justify-center text-accent select-none overflow-x-auto py-1">
        <pre className="font-mono text-[10px] sm:text-xs leading-none tracking-tighter sm:tracking-normal text-center drop-shadow-[0_0_8px_rgba(22,196,127,0.5)]">
          {CAR_ASCII}
        </pre>
      </div>

      {/* Intro Header */}
      <div className="flex flex-col gap-1 border-y border-slate-800/80 py-2.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-accent tracking-widest uppercase">
            MIDNIGHT CIRCUIT // TERMINAL 001
          </span>
          <span className="text-[10px] text-slate-500">REV.2026</span>
        </div>
        <p className="text-[11px] text-slate-400">
          INITIALIZING VIBE SYSTEM... COMBAT PROTOCOL LOADED.
        </p>
      </div>

      {/* Challengers Roster */}
      <div className="flex flex-col gap-1 bg-slate-950/70 p-3 rounded-xl border border-slate-800/60">
        <span className="text-[10px] text-slate-400 tracking-wider uppercase font-semibold">
          TARGET RECOGNITION:
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 font-mono text-xs">
          <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-accent font-bold">[01] ABDUL</span>
            <p className="text-[10px] text-slate-400">Balanced / Tactical</p>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-accent font-bold">[02] AGUNG</span>
            <p className="text-[10px] text-slate-400">Agile / Rapid Strikes</p>
          </div>
          <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-800">
            <span className="text-accent font-bold">[03] NAIM</span>
            <p className="text-[10px] text-slate-400">Heavy Armor / Tank</p>
          </div>
        </div>
      </div>

      {/* Briefing Text */}
      <div className="space-y-1 text-xs text-slate-300 font-light leading-relaxed">
        <p>You are outnumbered. Your commands are your only advantage.</p>
        <p className="text-accent font-medium">No backup. No excuses. Make your move.</p>
      </div>

      {/* Feedback Message if any */}
      {systemMessage && (
        <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/30 text-accent text-xs">
          {systemMessage}
        </div>
      )}

      {/* Start Prompt Form & Buttons */}
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
          <span>START THE BATTLE?</span>
        </div>

        <form onSubmit={handleSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs text-accent">
              &gt;
            </span>
            <input
              type="text"
              autoFocus
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="TYPE 'YES' TO BEGIN"
              className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-accent font-mono text-xs uppercase focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent placeholder:text-slate-600"
            />
          </div>

          <button
            type="submit"
            className="px-4 py-2.5 rounded-xl bg-accent text-slate-950 font-mono text-xs font-bold hover:bg-accent/90 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(22,196,127,0.3)]">
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>START</span>
          </button>
        </form>

        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
          <span>Type &quot;yes&quot; or press Start</span>
          <span className="flex items-center gap-1">
            <HelpCircle className="w-3 h-3" /> Type &quot;help&quot; for briefing
          </span>
        </div>
      </div>
    </div>
  );
}
