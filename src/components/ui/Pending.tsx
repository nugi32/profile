import { cn } from "@/lib/cn";

/**
 * Clearly identifiable placeholder for missing content (links, contact
 * details, assets). Renders as a dashed mono chip — deliberately unstyled
 * as a link so it never looks like a working element.
 */
export function Pending({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-dashed border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted/80",
        className,
      )}
    >
      {label} · pending
    </span>
  );
}

/**
 * Larger dashed panel placeholder for visual slots (portrait, assets).
 */
export function PendingPanel({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex min-h-40 flex-col items-center justify-center gap-2 rounded-[4px] border border-dashed border-line bg-elevated/40 p-8 text-center",
        className,
      )}
    >
      <p className="mono-label">{label}</p>
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/60">
        Pending — awaiting content
      </p>
      {children}
    </div>
  );
}
