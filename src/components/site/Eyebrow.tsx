import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  onDark = false,
}: {
  children: string;
  onDark?: boolean;
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.22em]",
        onDark ? "text-brand-deep-foreground/75" : "text-primary"
      )}
    >
      {children}
    </p>
  );
}
