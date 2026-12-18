"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { INITIAL_PLAYER, INITIAL_ENEMIES, COMMANDS } from "./gameData";
import BattleLog from "./BattleLog";
import GameControls from "./GameControls";

// ── Helpers ──────────────────────────────────────────────────────────────────

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function hpBar(current, max, segments = 8) {
  const filled = Math.round((Math.max(0, current) / max) * segments);
  return "█".repeat(filled) + "░".repeat(segments - filled);
}

function mpBar(current, max, segments = 5) {
  const filled = Math.round((Math.max(0, current) / max) * segments);
  return "◈".repeat(filled) + "░".repeat(segments - filled);
}

// ── BattleScreen ─────────────────────────────────────────────────────────────

export default function BattleScreen({ onVictory, onDefeat, onClose }) {
  const [player, setPlayer] = useState(() => ({ ...INITIAL_PLAYER }));
  const [enemies, setEnemies] = useState(() =>
    INITIAL_ENEMIES.map((e) => ({ ...e, currentHp: e.hp }))
  );
  const [logs, setLogs] = useState([
    { text: "── BATTLE START ──", type: "system" },
    { text: "Three challengers stand before you.", type: "system" },
    { text: "Choose your command.", type: "system" },
  ]);
  const [gamePhase, setGamePhase] = useState("player_turn");
  const [selectedCommandIdx, setSelectedCommandIdx] = useState(0);
  const [isTargetMode, setIsTargetMode] = useState(false);
  const [selectedTargetIdx, setSelectedTargetIdx] = useState(0);

  const isBusyRef = useRef(false);
  const evasionActiveRef = useRef(false);
  const turnCountRef = useRef(0);

  const addLog = useCallback((text, type = "system") => {
    setLogs((prev) => [...prev, { text, type }]);
  }, []);

  const getLiving = useCallback(
    (enemyArr) => enemyArr.filter((e) => e.currentHp > 0),
    []
  );

  // ── Enemy Turn ────────────────────────────────────────────────────────────

  const executeEnemyTurn = useCallback(
    (currentPlayer, currentEnemies) => {
      setGamePhase("enemy_turn");

      setTimeout(() => {
        addLog("── ENEMY PHASE ──", "system");

        let updatedPlayer = { ...currentPlayer };
        const living = currentEnemies.filter((e) => e.currentHp > 0);

        living.forEach((enemy) => {
          const rawDmg = randInt(enemy.minDmg, enemy.maxDmg);
          const dmg = evasionActiveRef.current
            ? Math.max(1, Math.round(rawDmg * 0.35))
            : rawDmg;

          // enemy.flavor is an array in gameData
          const flavorArr = enemy.flavor || [];
          const flavor =
            flavorArr.length > 0
              ? flavorArr[Math.floor(Math.random() * flavorArr.length)]
              : "attacks!";

          const prevHp = updatedPlayer.hp;
          updatedPlayer = {
            ...updatedPlayer,
            hp: Math.max(0, updatedPlayer.hp - dmg),
          };

          addLog(`${enemy.name}: "${flavor}"`, "enemy");
          addLog(
            `  ${enemy.name} hits${evasionActiveRef.current ? " (evaded!)" : ""}! −${dmg} → Player HP: ${prevHp} → ${updatedPlayer.hp}`,
            "enemy"
          );
        });

        evasionActiveRef.current = false;
        setPlayer(updatedPlayer);

        if (updatedPlayer.hp <= 0) {
          addLog("── YOU HAVE FALLEN ──", "warn");
          setGamePhase("done");
          isBusyRef.current = false;
          onDefeat(turnCountRef.current);
          return;
        }

        addLog("── YOUR TURN ──", "system");
        setGamePhase("player_turn");
        isBusyRef.current = false;
      }, 800);
    },
    [addLog, onDefeat]
  );

  // ── Player Turn ───────────────────────────────────────────────────────────

  const executePlayerTurn = useCallback(
    (commandId, targetEnemyId, currentPlayer, currentEnemies) => {
      if (isBusyRef.current) return;
      isBusyRef.current = true;

      turnCountRef.current += 1;
      const cmd = COMMANDS[commandId];
      let updatedPlayer = { ...currentPlayer };
      let updatedEnemies = currentEnemies.map((e) => ({ ...e }));

      // MP check
      if (cmd.mpCost > 0 && updatedPlayer.mp < cmd.mpCost) {
        addLog(`✖ Not enough MP for ${cmd.name}! Need ${cmd.mpCost} MP.`, "warn");
        isBusyRef.current = false;
        return;
      }

      // Vibe Shift once-only
      if (commandId === 4 && updatedPlayer.vibeShiftUsed) {
        addLog("✖ VIBE SHIFT already used this battle.", "warn");
        isBusyRef.current = false;
        return;
      }

      updatedPlayer = { ...updatedPlayer, mp: Math.max(0, updatedPlayer.mp - cmd.mpCost) };

      if (commandId === 1) {
        // Evade
        evasionActiveRef.current = true;
        addLog("▶ PLAYER USED EVADE — Bracing for impact...", "player");
        addLog("  Incoming damage reduced by ~65%.", "system");
      } else if (commandId === 4) {
        // Vibe Shift
        const prevHp = updatedPlayer.hp;
        const prevMp = updatedPlayer.mp;
        updatedPlayer = {
          ...updatedPlayer,
          vibeShiftUsed: true,
          hp: Math.min(INITIAL_PLAYER.hp, updatedPlayer.hp + (cmd.healHp ?? 25)),
          mp: Math.min(INITIAL_PLAYER.mp, updatedPlayer.mp + (cmd.healMp ?? 8)),
        };
        addLog("▶ PLAYER USED VIBE SHIFT.", "player");
        addLog(
          `  HP: ${prevHp} → ${updatedPlayer.hp}  |  MP: ${prevMp} → ${updatedPlayer.mp}`,
          "heal"
        );
      } else {
        // Damage commands
        const targetIdx = updatedEnemies.findIndex((e) => e.id === targetEnemyId);
        if (targetIdx === -1) {
          addLog("✖ Invalid target.", "warn");
          isBusyRef.current = false;
          return;
        }
        const target = updatedEnemies[targetIdx];
        const dmg = randInt(cmd.minDmg, cmd.maxDmg);
        const prevHp = target.currentHp;
        updatedEnemies[targetIdx] = {
          ...target,
          currentHp: Math.max(0, target.currentHp - dmg),
        };

        addLog(`▶ PLAYER USED ${cmd.name} ON ${target.name}.`, "player");
        addLog(
          `  ${target.name} HP: ${prevHp} → ${updatedEnemies[targetIdx].currentHp}`,
          "system"
        );

        if (updatedEnemies[targetIdx].currentHp <= 0) {
          addLog(`  ✓ ${target.name} has been DEFEATED.`, "heal");
        }
      }

      setPlayer(updatedPlayer);
      setEnemies(updatedEnemies);

      // Check victory
      const stillAlive = updatedEnemies.filter((e) => e.currentHp > 0);
      if (stillAlive.length === 0) {
        addLog("── ALL OPPONENTS DEFEATED ──", "heal");
        setGamePhase("done");
        isBusyRef.current = false;
        onVictory(turnCountRef.current, updatedPlayer.hp, updatedPlayer.mp);
        return;
      }

      executeEnemyTurn(updatedPlayer, updatedEnemies);
    },
    [addLog, onVictory, executeEnemyTurn]
  );

  // ── Confirm (D-pad OK / Enter) ────────────────────────────────────────────

  const confirmCommand = useCallback(() => {
    if (gamePhase !== "player_turn" || isBusyRef.current) return;

    const cmd = COMMANDS[selectedCommandIdx];

    if (cmd.needsTarget) {
      const living = enemies.filter((e) => e.currentHp > 0);
      if (!isTargetMode) {
        if (living.length === 1) {
          executePlayerTurn(selectedCommandIdx, living[0].id, player, enemies);
        } else {
          setIsTargetMode(true);
          setSelectedTargetIdx(0);
          addLog(`Select a target for ${cmd.name}. Use ◀ ▶ to choose.`, "system");
        }
      } else {
        const target = living[selectedTargetIdx] ?? living[0];
        setIsTargetMode(false);
        executePlayerTurn(selectedCommandIdx, target.id, player, enemies);
      }
    } else {
      executePlayerTurn(selectedCommandIdx, null, player, enemies);
    }
  }, [gamePhase, selectedCommandIdx, isTargetMode, selectedTargetIdx, enemies, player, addLog, executePlayerTurn]);

  const cancelTargetMode = useCallback(() => {
    if (isTargetMode) {
      setIsTargetMode(false);
      addLog("Target selection cancelled.", "system");
    }
  }, [isTargetMode, addLog]);

  // ── Text command input ────────────────────────────────────────────────────

  const handleSubmitCommand = useCallback(
    (input) => {
      if (gamePhase !== "player_turn" || isBusyRef.current) return;

      const val = input.trim().toLowerCase();

      // If in target mode, accept enemy names
      if (isTargetMode) {
        const living = enemies.filter((e) => e.currentHp > 0);
        const numParsed = parseInt(val, 10);
        let target = null;

        if (!isNaN(numParsed) && numParsed >= 1 && numParsed <= living.length) {
          target = living[numParsed - 1];
        } else {
          target = living.find((e) => e.name.toLowerCase().includes(val));
        }

        if (target) {
          setIsTargetMode(false);
          executePlayerTurn(selectedCommandIdx, target.id, player, enemies);
        } else {
          addLog(`✖ Unknown target: "${input}". Try: abdul, agung, naim`, "warn");
        }
        return;
      }

      // Map text to command index
      const cmdMap = {
        attack: 0, a: 0,
        evade: 1, e: 1, dodge: 1,
        overdrive: 2, od: 2,
        "quick circuit": 3, quickcircuit: 3, qc: 3, circuit: 3,
        "vibe shift": 4, vibeshift: 4, vs: 4, vibe: 4,
      };

      if (!(val in cmdMap)) {
        addLog(`✖ Unknown command: "${input}". Try: attack, evade, overdrive, qc, vibe`, "warn");
        return;
      }

      const cmdIdx = cmdMap[val];
      const cmd = COMMANDS[cmdIdx];
      setSelectedCommandIdx(cmdIdx);

      if (cmd.mpCost > 0 && player.mp < cmd.mpCost) {
        addLog(`✖ Not enough MP for ${cmd.name}! Need ${cmd.mpCost} MP.`, "warn");
        return;
      }
      if (cmdIdx === 4 && player.vibeShiftUsed) {
        addLog("✖ VIBE SHIFT already used.", "warn");
        return;
      }

      if (cmd.needsTarget) {
        const living = enemies.filter((e) => e.currentHp > 0);
        if (living.length === 1) {
          executePlayerTurn(cmdIdx, living[0].id, player, enemies);
        } else {
          setIsTargetMode(true);
          setSelectedTargetIdx(0);
          addLog(`Select a target for ${cmd.name}. Type name or use ◀ ▶.`, "system");
        }
      } else {
        executePlayerTurn(cmdIdx, null, player, enemies);
      }
    },
    [gamePhase, isTargetMode, enemies, player, selectedCommandIdx, addLog, executePlayerTurn]
  );

  // ── D-pad ─────────────────────────────────────────────────────────────────

  const handleUp = useCallback(() => {
    if (gamePhase !== "player_turn" || isBusyRef.current || isTargetMode) return;
    setSelectedCommandIdx((i) => (i - 1 + COMMANDS.length) % COMMANDS.length);
  }, [gamePhase, isTargetMode]);

  const handleDown = useCallback(() => {
    if (gamePhase !== "player_turn" || isBusyRef.current || isTargetMode) return;
    setSelectedCommandIdx((i) => (i + 1) % COMMANDS.length);
  }, [gamePhase, isTargetMode]);

  const handleLeft = useCallback(() => {
    if (gamePhase !== "player_turn" || isBusyRef.current || !isTargetMode) return;
    const living = enemies.filter((e) => e.currentHp > 0);
    setSelectedTargetIdx((i) => (i - 1 + living.length) % living.length);
  }, [gamePhase, isTargetMode, enemies]);

  const handleRight = useCallback(() => {
    if (gamePhase !== "player_turn" || isBusyRef.current || !isTargetMode) return;
    const living = enemies.filter((e) => e.currentHp > 0);
    setSelectedTargetIdx((i) => (i + 1) % living.length);
  }, [gamePhase, isTargetMode, enemies]);

  // ── Keyboard handler ──────────────────────────────────────────────────────

  useEffect(() => {
    const onKeyDown = (e) => {
      if (gamePhase === "done") return;
      if (e.key === "ArrowUp")    { e.preventDefault(); handleUp(); }
      else if (e.key === "ArrowDown")  { e.preventDefault(); handleDown(); }
      else if (e.key === "ArrowLeft")  { e.preventDefault(); handleLeft(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); handleRight(); }
      else if (e.key === "Enter" || e.key === " ") {
        // Only trigger if not focused on the text input
        if (document.activeElement?.tagName === "INPUT") return;
        e.preventDefault();
        confirmCommand();
      } else if (e.key === "Escape") {
        e.preventDefault();
        if (isTargetMode) cancelTargetMode();
        else onClose?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [gamePhase, handleUp, handleDown, handleLeft, handleRight, confirmCommand, isTargetMode, cancelTargetMode, onClose]);

  // ── Render ────────────────────────────────────────────────────────────────

  const living = getLiving(enemies);
  const isBusy = gamePhase === "enemy_turn";
  const isPlayerTurn = gamePhase === "player_turn";

  return (
    <div className="flex flex-col gap-3 p-3 font-mono text-sm select-none">

      {/* ── Status Row: Player LEFT | Enemies RIGHT ──────────────────────── */}
      <div className="grid grid-cols-2 gap-2">

        {/* Player */}
        <div className="border border-accent/30 rounded-lg p-2.5 bg-accent/5 flex flex-col gap-1.5">
          <p className="text-[10px] text-accent/70 tracking-widest font-bold">YOU</p>
          <div className="flex flex-col gap-1 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 w-5 shrink-0">HP</span>
              <span className="text-accent tracking-tighter leading-none">
                {hpBar(player.hp, INITIAL_PLAYER.hp)}
              </span>
              <span className="text-slate-300 text-[10px] ml-auto">{player.hp}/{INITIAL_PLAYER.hp}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-slate-400 w-5 shrink-0">MP</span>
              <span className="text-sky-400/80 tracking-tighter leading-none">
                {mpBar(player.mp, INITIAL_PLAYER.mp)}
              </span>
              <span className="text-slate-300 text-[10px] ml-auto">{player.mp}/{INITIAL_PLAYER.mp}</span>
            </div>
          </div>
        </div>

        {/* Enemies */}
        <div className="border border-slate-700/60 rounded-lg p-2.5 bg-slate-900/50 flex flex-col gap-1.5">
          <p className="text-[10px] text-slate-500 tracking-widest font-bold">OPPONENTS</p>
          <div className="flex flex-col gap-1">
            {enemies.map((enemy) => {
              const alive = enemy.currentHp > 0;
              const isTarget = isTargetMode && living[selectedTargetIdx]?.id === enemy.id;
              return (
                <div
                  key={enemy.id}
                  className={`flex items-center gap-1 text-[10px] transition-all ${
                    !alive ? "opacity-25" : isTarget ? "text-accent" : "text-slate-300"
                  }`}
                >
                  <span className="w-3 shrink-0 text-center">
                    {isTarget ? "▶" : ""}
                  </span>
                  <span className="w-10 shrink-0 font-bold truncate">
                    {enemy.name.toUpperCase()}
                  </span>
                  {alive ? (
                    <>
                      <span className="text-accent/70 tracking-tighter leading-none">
                        {hpBar(enemy.currentHp, enemy.hp)}
                      </span>
                      <span className="text-slate-500 ml-auto">{enemy.currentHp}</span>
                    </>
                  ) : (
                    <span className="text-rose-500/60 text-[9px]">DEFEATED</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Command Menu ─────────────────────────────────────────────────── */}
      <div className="border border-slate-700/60 rounded-lg p-2.5 bg-slate-900/30">
        <p className="text-[10px] text-slate-500 mb-2 tracking-widest font-bold">
          {isTargetMode ? "SELECT TARGET" : isBusy ? "ENEMY TURN..." : "COMMAND"}
        </p>

        {isTargetMode ? (
          <div className="flex flex-col gap-1 text-xs">
            {living.map((enemy, idx) => (
              <div
                key={enemy.id}
                className={`flex items-center gap-2 cursor-pointer transition-colors ${
                  idx === selectedTargetIdx ? "text-accent" : "text-slate-400 hover:text-slate-200"
                }`}
                onClick={() => {
                  setIsTargetMode(false);
                  executePlayerTurn(selectedCommandIdx, enemy.id, player, enemies);
                }}
              >
                <span>{idx === selectedTargetIdx ? "▶" : "  "}</span>
                <span className="font-bold">{enemy.name.toUpperCase()}</span>
                <span className="text-slate-500">HP {enemy.currentHp}/{enemy.hp}</span>
              </div>
            ))}
            <p className="text-slate-600 text-[10px] mt-1">[◀ ▶] cycle · [Enter] confirm · [Esc] cancel</p>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            {COMMANDS.map((cmd, idx) => {
              const insufficient = cmd.mpCost > 0 && player.mp < cmd.mpCost;
              const alreadyUsed = idx === 4 && player.vibeShiftUsed;
              const disabled = insufficient || alreadyUsed || isBusy;
              const active = selectedCommandIdx === idx && isPlayerTurn;

              return (
                <div
                  key={cmd.id}
                  className={`flex items-center gap-2 text-xs rounded px-1 py-0.5 transition-all ${
                    disabled
                      ? "opacity-30 cursor-not-allowed"
                      : active
                      ? "text-accent bg-accent/10 cursor-pointer"
                      : "text-slate-400 hover:text-slate-200 cursor-pointer"
                  }`}
                  onClick={() => {
                    if (disabled || !isPlayerTurn) return;
                    setSelectedCommandIdx(idx);
                    if (cmd.needsTarget) {
                      const liveNow = enemies.filter((e) => e.currentHp > 0);
                      if (liveNow.length === 1) {
                        executePlayerTurn(idx, liveNow[0].id, player, enemies);
                      } else {
                        setIsTargetMode(true);
                        setSelectedTargetIdx(0);
                        addLog(`Select a target for ${cmd.name}. Use ◀ ▶ or type name.`, "system");
                      }
                    } else {
                      executePlayerTurn(idx, null, player, enemies);
                    }
                  }}
                >
                  <span className={`w-5 shrink-0 text-[10px] ${active ? "text-accent" : "text-slate-600"}`}>
                    {active ? "▶" : cmd.index}
                  </span>
                  <span className="font-bold w-24 shrink-0">{cmd.name}</span>
                  <span className="text-slate-500 text-[10px] hidden sm:block">
                    {cmd.desc}
                    {alreadyUsed && " (USED)"}
                  </span>
                  {cmd.mpCost > 0 && (
                    <span className={`ml-auto text-[10px] shrink-0 ${player.mp >= cmd.mpCost ? "text-sky-400/70" : "text-rose-500/70"}`}>
                      {cmd.mpCost}MP
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Battle Log ───────────────────────────────────────────────────── */}
      <BattleLog logs={logs} />

      {/* ── Controls ─────────────────────────────────────────────────────── */}
      <GameControls
        onUp={handleUp}
        onDown={handleDown}
        onLeft={handleLeft}
        onRight={handleRight}
        onConfirm={confirmCommand}
        onCancel={isTargetMode ? cancelTargetMode : onClose}
        onSubmitCommand={handleSubmitCommand}
        isTargetMode={isTargetMode}
        disabled={isBusy || gamePhase === "done"}
      />
    </div>
  );
}
