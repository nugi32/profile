import { cn } from "@/lib/cn";

/** Monospace technology / metadata chip. */
export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[3px] border border-line bg-surface/60 px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
