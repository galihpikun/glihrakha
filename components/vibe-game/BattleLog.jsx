"use client";

import { useEffect, useRef } from "react";

export default function BattleLog({ logs = [] }) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto max-h-[180px] sm:max-h-[220px] p-3 rounded-xl bg-slate-950/80 border border-slate-800/80 font-mono text-xs leading-relaxed space-y-1.5 shadow-inner">
      {logs.map((log, idx) => {
        let colorClass = "text-slate-300";
        if (log.type === "player") colorClass = "text-accent font-medium";
        if (log.type === "enemy") colorClass = "text-rose-400";
        if (log.type === "system") colorClass = "text-slate-400";
        if (log.type === "heal") colorClass = "text-emerald-300 font-semibold";
        if (log.type === "warn") colorClass = "text-amber-300";

        return (
          <div key={idx} className={`${colorClass} break-words`}>
            {log.text}
          </div>
        );
      })}
      <div className="flex items-center gap-1 text-accent text-xs">
        <span className="opacity-70">&gt;</span>
        <span className="animate-pulse">_</span>
      </div>
    </div>
  );
}
