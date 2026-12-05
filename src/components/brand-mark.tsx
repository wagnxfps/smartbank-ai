import { cn } from "@/lib/utils";

/** SmartBank AI mark: three rising bars. Also used as the assistant's avatar and the favicon. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-background",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" className="size-[62%] text-primary" fill="currentColor">
        <rect x="3" y="12" width="4.5" height="9" rx="1.6" opacity=".55" />
        <rect x="9.75" y="7.5" width="4.5" height="13.5" rx="1.6" opacity=".8" />
        <rect x="16.5" y="3" width="4.5" height="18" rx="1.6" />
      </svg>
    </span>
  );
}
