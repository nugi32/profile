import { cn } from "@/lib/cn";

type StatusBadgeProps = {
  status: string;
  className?: string;
};

/**
 * Status indicator with a breathing accent dot.
 * The status text itself is pure data — never invented by the UI.
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted",
        className,
      )}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-accent motion-safe:animate-pulse"
        aria-hidden
      />
      {status}
    </span>
  );
}
