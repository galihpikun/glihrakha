"use client";

import { cn } from "@/lib/utils";

/**
 * Classic decorative Windows 95/98 title bar control buttons (_, □, ×).
 * Rendered as non-interactive spans so there are no fake dead buttons.
 */
export function RetroWindowControls({ showMinMax = true, className = "" }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 shrink-0", className)}
      aria-hidden="true"
    >
      {showMinMax && (
        <>
          <span className="retro-win-ctrl">
            <span className="block w-2 h-[2px] bg-current translate-y-[3px]" />
          </span>
          <span className="retro-win-ctrl">
            <span className="block w-2 h-2 border-[1.5px] border-t-[2.5px] border-current" />
          </span>
        </>
      )}
      <span className="retro-win-ctrl retro-win-ctrl-close font-bold text-[10px]">
        ×
      </span>
    </span>
  );
}

/**
 * Reusable retro window title bar. Can be composed inside RetroWindow or
 * inside clickable <Link> project cards.
 */
export function RetroTitleBar({
  title,
  icon = null,
  right = null,
  showControls = true,
  showMinMax = true,
  compact = false,
  className = "",
}) {
  return (
    <div
      className={cn(
        "retro-titlebar flex items-center justify-between gap-2 min-w-0",
        compact ? "px-2 py-1.5" : "px-2.5 sm:px-3 py-2",
        className
      )}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {icon && <span className="shrink-0 flex items-center">{icon}</span>}
        <span
          className={cn(
            "font-pixel truncate tracking-wide leading-none",
            compact ? "text-[10px]" : "text-[11px] sm:text-xs"
          )}
        >
          {title}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {right}
        {showControls && <RetroWindowControls showMinMax={showMinMax} />}
      </div>
    </div>
  );
}

/**
 * Full beveled desktop application window.
 */
export function RetroWindow({
  accent = "lavender",
  title,
  icon = null,
  titleRight = null,
  showControls = true,
  showMinMax = true,
  compactTitle = false,
  alt = false,
  large = false,
  statusBar = null,
  className = "",
  bodyClassName = "",
  children,
}) {
  return (
    <div
      data-win-accent={accent}
      className={cn(
        alt ? "retro-window-alt" : "retro-window",
        large && "retro-window-lg",
        "flex flex-col overflow-hidden",
        className
      )}
    >
      {title && (
        <RetroTitleBar
          title={title}
          icon={icon}
          right={titleRight}
          showControls={showControls}
          showMinMax={showMinMax}
          compact={compactTitle}
        />
      )}
      <div className={cn("flex-1 min-w-0", bodyClassName)}>{children}</div>
      {statusBar && (
        <div className="retro-statusbar px-3 py-1.5 flex items-center justify-between gap-2 flex-wrap">
          {statusBar}
        </div>
      )}
    </div>
  );
}

/**
 * Consistent section eyebrow badge + retro display heading block.
 */
export function RetroSectionHeader({
  eyebrow,
  title,
  highlight,
  titleContent = null,
  description,
  rightSlot = null,
  accent = "mint",
  showBorder = true,
  className = "",
}) {
  return (
    <div
      className={cn(
        "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
        showBorder && "retro-divider pb-5",
        className
      )}
    >
      <div className="flex flex-col gap-2.5 min-w-0">
        <span
          data-win-accent={accent}
          className="inline-flex items-center gap-2 self-start px-2.5 py-1 border-2 border-[var(--border)] bg-[var(--win-tb-bg)] text-[var(--win-tb-fg)] font-pixel text-[10px] tracking-wider shadow-[2px_2px_0_var(--bevel-deep)]"
        >
          <span>{eyebrow}</span>
        </span>
        <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.02]">
          {titleContent ?? (
            <>
              {title}{" "}
              <span className="text-[var(--accent)] underline decoration-4 decoration-[var(--accent-pink)] underline-offset-4">
                {highlight}
              </span>
            </>
          )}
        </h2>
      </div>
      {rightSlot ??
        (description && (
          <p className="retro-inset px-3 py-2 font-mono text-xs text-muted-foreground max-w-xs leading-relaxed">
            {description}
          </p>
        ))}
    </div>
  );
}
