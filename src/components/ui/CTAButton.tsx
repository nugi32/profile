import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

type CTAButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  /** Show the trailing arrow that shifts on hover. */
  arrow?: boolean;
};

/**
 * Primary and outline call-to-action buttons.
 * Sharp editorial corners, 150–220ms hover feedback.
 */
export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
  arrow = true,
}: CTAButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-11 items-center justify-center gap-2.5 rounded-[3px] px-6 text-sm font-medium tracking-wide transition-all duration-200",
        variant === "primary" &&
          "bg-accent text-white hover:bg-accent/85 active:scale-[0.98]",
        variant === "outline" &&
          "border border-line bg-transparent text-ink hover:border-muted hover:bg-elevated active:scale-[0.98]",
        className,
      )}
    >
      {children}
      {arrow ? (
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden
        />
      ) : null}
    </Link>
  );
}
