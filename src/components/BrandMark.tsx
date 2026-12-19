import { cn } from "@/lib/utils";

export default function BrandMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-9 shrink-0 items-center justify-center bg-board sm:size-10",
        className
      )}
    >
      <span className="flex size-6 items-center justify-center bg-paper font-display text-lg leading-none text-ink sm:size-7 sm:text-xl">
        H
      </span>
      <span className="absolute top-0.5 left-1/2 size-2 -translate-x-1/2 rounded-full bg-stamp" />
    </span>
  );
}
