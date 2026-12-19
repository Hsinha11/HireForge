import { cn } from "@/lib/utils";

export default function CompanyMonogram({
  name,
  size = "md",
}: {
  name: string;
  size?: "md" | "lg";
}) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const initials = (
    words.length > 1 ? `${words[0][0]}${words[1][0]}` : name.trim().slice(0, 2)
  ).toUpperCase();

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 -rotate-2 items-center justify-center border-2 border-ink bg-paper-light font-display leading-none tracking-wide text-ink",
        size === "lg" ? "size-16 text-4xl" : "size-11 text-2xl"
      )}
    >
      {initials}
    </span>
  );
}
