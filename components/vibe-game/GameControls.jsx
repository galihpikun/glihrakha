"use client";

import { useState } from "react";
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, CornerDownLeft, Undo2 } from "lucide-react";

export default function GameControls({
  onUp,
  onDown,
  onLeft,
  onRight,
  onConfirm,
  onCancel,
  onSubmitCommand,
  isTargetMode = false,
  disabled = false,
}) {
  const [typedInput, setTypedInput] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!typedInput.trim() || disabled) return;
    onSubmitCommand(typedInput.trim());
    setTypedInput("");
  };

  return (
    <div className="flex flex-col gap-3 pt-2 border-t border-slate-800/80">
      {/* Direct Command Line Input */}
      <form onSubmit={handleFormSubmit} className="relative flex items-center">
        <span className="absolute left-3 font-mono text-xs text-accent font-semibold select-none">
          CMD &gt;
        </span>
        <input
          type="text"
          value={typedInput}
          onChange={(e) => setTypedInput(e.target.value)}
          disabled={disabled}
          placeholder={
            isTargetMode
              ? "Type enemy name (abdul, agung, naim) or use ◄ ►"
              : "Type command (attack, evade, overdrive...) or use D-PAD"
          }
          className="w-full pl-16 pr-10 py-2 rounded-xl bg-slate-950/90 border border-slate-800 text-accent font-mono text-xs focus:outline-none focus:border-accent/80 focus:ring-1 focus:ring-accent/80 placeholder:text-slate-600 transition-all disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || !typedInput.trim()}
          className="absolute right-2 text-slate-500 hover:text-accent disabled:opacity-30 p-1 cursor-pointer transition-colors"
          aria-label="Submit command">
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* D-Pad & Action Controls Bar */}
      <div className="flex items-center justify-between gap-4">
        {/* Navigation Hint */}
        <div className="hidden sm:flex flex-col gap-1 text-[10px] font-mono text-slate-500">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              ▲ / ▼
            </span>
            <span>Select Action</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              ◄ / ►
            </span>
            <span>Choose Target</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-300">
              ENTER
            </span>
            <span>Confirm</span>
          </div>
        </div>

        {/* Action / Cancel Buttons (Mobile & Desktop) */}
        <div className="flex items-center gap-2 ml-auto">
          {isTargetMode && (
            <button
              onClick={onCancel}
              type="button"
              disabled={disabled}
              className="px-3 py-2 rounded-xl bg-slate-900/90 border border-rose-500/30 text-rose-400 hover:bg-rose-500/10 font-mono text-xs flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer disabled:opacity-40"
              aria-label="Cancel target selection">
              <Undo2 className="w-3.5 h-3.5" />
              <span>CANCEL</span>
            </button>
          )}

          <button
            onClick={onConfirm}
            type="button"
            disabled={disabled}
            className="px-4 py-2 rounded-xl bg-accent/20 border border-accent/50 text-accent hover:bg-accent hover:text-slate-950 font-mono text-xs font-semibold flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer disabled:opacity-40 shadow-sm"
            aria-label="Confirm selection">
            <span>{isTargetMode ? "EXECUTE [ACT]" : "SELECT [OK]"}</span>
          </button>
        </div>

        {/* Compact Touch D-Pad */}
        <div className="relative w-28 h-28 grid grid-cols-3 grid-rows-3 p-1 bg-slate-950 rounded-2xl border border-slate-800 shadow-md shrink-0">
          {/* UP */}
          <div className="col-start-2 row-start-1 flex items-center justify-center">
            <button
              type="button"
              onClick={onUp}
              disabled={disabled}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-accent active:text-slate-950 text-slate-300 flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 border border-slate-800"
              aria-label="D-Pad Up">
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

          {/* LEFT */}
          <div className="col-start-1 row-start-2 flex items-center justify-center">
            <button
              type="button"
              onClick={onLeft}
              disabled={disabled}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-accent active:text-slate-950 text-slate-300 flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 border border-slate-800"
              aria-label="D-Pad Left">
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          {/* CENTER OK */}
          <div className="col-start-2 row-start-2 flex items-center justify-center">
            <button
              type="button"
              onClick={onConfirm}
              disabled={disabled}
              className="w-8 h-8 rounded-lg bg-accent/30 hover:bg-accent text-accent hover:text-slate-950 active:scale-95 font-mono text-[9px] font-bold flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 border border-accent/50"
              aria-label="D-Pad Confirm">
              OK
            </button>
          </div>

          {/* RIGHT */}
          <div className="col-start-3 row-start-2 flex items-center justify-center">
            <button
              type="button"
              onClick={onRight}
              disabled={disabled}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-accent active:text-slate-950 text-slate-300 flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 border border-slate-800"
              aria-label="D-Pad Right">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* DOWN */}
          <div className="col-start-2 row-start-3 flex items-center justify-center">
            <button
              type="button"
              onClick={onDown}
              disabled={disabled}
              className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 active:bg-accent active:text-slate-950 text-slate-300 flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 border border-slate-800"
              aria-label="D-Pad Down">
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
